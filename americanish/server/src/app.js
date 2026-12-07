import { appendFile } from 'node:fs/promises'
import express from 'express'
import { createCatalog, demoCatalog } from './catalog.js'

// The shop API. The browser never sends prices: it sends price IDs and
// quantities, and every ID is checked against the live catalogue here.
export function createApp({ stripe, config, log = console, catalog: catalogOverride }) {
  const app = express()
  app.disable('x-powered-by')
  const live = !!stripe
  const catalog =
    catalogOverride ?? (live ? createCatalog(stripe, { currency: config.currency }) : async () => demoCatalog(config.currency))

  // Stripe signs the raw body, so the webhook must come before express.json().
  app.post('/api/webhook', express.raw({ type: 'application/json', limit: '1mb' }), async (req, res) => {
    if (!live || !config.webhookSecret) return res.status(503).json({ error: 'Webhooks are not configured.' })
    let event
    try {
      event = stripe.webhooks.constructEvent(req.body, req.headers['stripe-signature'], config.webhookSecret)
    } catch (err) {
      log.warn(`webhook: bad signature (${err.message})`)
      return res.status(400).json({ error: 'Invalid signature.' })
    }

    if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
      const session = event.data.object
      if (session.payment_status === 'paid') await recordOrder(session)
    }
    res.json({ received: true })
  })

  // Paid orders are logged and, if ORDERS_FILE is set, appended as JSON
  // lines. This is where a print-on-demand or email integration plugs in.
  async function recordOrder(session) {
    const items = await stripe.checkout.sessions.listLineItems(session.id, { limit: 100 })
    const order = {
      at: new Date().toISOString(),
      session: session.id,
      email: session.customer_details?.email ?? null,
      total: session.amount_total,
      currency: session.currency,
      shipping: session.collected_information?.shipping_details ?? session.shipping_details ?? null,
      items: items.data.map((li) => ({ price: li.price?.id, description: li.description, quantity: li.quantity })),
    }
    log.info(`order paid: ${order.session} ${order.total} ${order.currency} (${order.items.length} lines)`)
    if (config.ordersFile) await appendFile(config.ordersFile, JSON.stringify(order) + '\n')
  }

  app.use(express.json({ limit: '20kb' }))

  app.get('/api/health', (_req, res) => res.json({ ok: true, stripe: live ? 'connected' : 'demo' }))

  app.get('/api/products', async (_req, res) => {
    try {
      res.set('Cache-Control', 'public, max-age=60')
      res.json({
        demo: !live,
        currency: config.currency,
        zones: config.zones.map(({ id, label, amount, rateId }) => ({ id, label, amount: rateId ? null : amount })),
        products: await catalog(),
      })
    } catch (err) {
      log.error(`products: ${err.message}`)
      res.status(502).json({ error: 'The shop is unavailable right now. Please try again in a minute.' })
    }
  })

  app.post('/api/checkout', async (req, res) => {
    if (!live) return res.status(503).json({ error: 'The shop isn’t connected to payments yet, so orders can’t be placed.' })

    const { items, zone: zoneId } = req.body ?? {}
    const zone = config.zones.find((z) => z.id === zoneId)
    if (!zone) return res.status(400).json({ error: 'Choose where the order ships to.' })
    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
      return res.status(400).json({ error: 'Your cart is empty.' })
    }

    let known
    try {
      known = new Set((await catalog()).flatMap((p) => p.options.map((o) => o.priceId)))
    } catch (err) {
      log.error(`checkout catalogue: ${err.message}`)
      return res.status(502).json({ error: 'The shop is unavailable right now. Please try again in a minute.' })
    }

    const quantities = new Map()
    for (const item of items) {
      const qty = Number(item?.quantity)
      if (typeof item?.priceId !== 'string' || !known.has(item.priceId) || !Number.isInteger(qty) || qty < 1) {
        return res.status(400).json({ error: 'Something in your cart is no longer available. Please remove it and try again.' })
      }
      quantities.set(item.priceId, (quantities.get(item.priceId) ?? 0) + qty)
    }
    for (const qty of quantities.values()) {
      if (qty > config.maxQuantity) return res.status(400).json({ error: `You can order up to ${config.maxQuantity} of each item.` })
    }

    const shipping = zone.rateId
      ? { shipping_rate: zone.rateId }
      : {
          shipping_rate_data: {
            display_name: `Shipping – ${zone.label}`,
            type: 'fixed_amount',
            fixed_amount: { amount: zone.amount, currency: config.currency },
            ...(config.automaticTax ? { tax_behavior: 'inclusive' } : {}),
          },
        }

    try {
      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        line_items: [...quantities].map(([price, quantity]) => ({ price, quantity })),
        shipping_address_collection: { allowed_countries: zone.countries },
        shipping_options: [shipping],
        phone_number_collection: { enabled: true },
        allow_promotion_codes: true,
        billing_address_collection: 'auto',
        automatic_tax: { enabled: config.automaticTax },
        ...(config.requireTerms ? { consent_collection: { terms_of_service: 'required' } } : {}),
        metadata: { shipping_zone: zone.id },
        success_url: `${config.siteUrl}/#/shop/thanks?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${config.siteUrl}/#/shop`,
      })
      res.json({ url: session.url })
    } catch (err) {
      log.error(`checkout: ${err.message}`)
      res.status(502).json({ error: 'We couldn’t start the checkout. Please try again in a minute.' })
    }
  })

  app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found.' }))
  return app
}
