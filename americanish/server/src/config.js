import { EU, STRIPE_COUNTRIES } from './countries.js'

// All settings come from environment variables so the same image runs in
// test mode on the test droplet and live mode in production.

const env = process.env
const list = (v) => (v ? v.split(',').map((s) => s.trim().toUpperCase()).filter(Boolean) : [])
const cents = (v, fallback) => (v && /^\d+$/.test(v) ? Number(v) : fallback)

// Countries we never ship to. RU and BY are under EU sanctions; ZZ is
// Stripe's "unknown country". Add more with SHIP_BLOCKED=XX,YY.
const blocked = new Set(['RU', 'BY', 'ZZ', ...list(env.SHIP_BLOCKED)])

const zone = (id, label, countries, amount, rateId) => ({
  id,
  label,
  countries: countries.filter((c) => !blocked.has(c)),
  amount, // shipping in cents, used when no Stripe shipping rate is set
  rateId, // a Shipping Rate created in the Stripe dashboard (shr_...)
})

export const config = {
  port: Number(env.PORT || 8787),
  siteUrl: (env.SITE_URL || 'http://localhost:5173').replace(/\/$/, ''),
  currency: (env.SHOP_CURRENCY || 'eur').toLowerCase(),
  stripeKey: env.STRIPE_SECRET_KEY || '',
  webhookSecret: env.STRIPE_WEBHOOK_SECRET || '',
  // Stripe Tax must be set up in the dashboard before turning this on.
  automaticTax: env.STRIPE_AUTOMATIC_TAX === 'true',
  // Requires a terms of service URL in the Stripe dashboard (Settings → Public details).
  requireTerms: env.STRIPE_REQUIRE_TERMS === 'true',
  maxQuantity: 10,
  ordersFile: env.ORDERS_FILE || '',
  zones: [
    zone('de', 'Germany', ['DE'], cents(env.SHIPPING_DE_CENTS, 490), env.SHIPPING_RATE_DE),
    zone('eu', 'European Union', EU, cents(env.SHIPPING_EU_CENTS, 990), env.SHIPPING_RATE_EU),
    zone(
      'world',
      'Rest of the world',
      STRIPE_COUNTRIES.filter((c) => c !== 'DE' && !EU.includes(c)),
      cents(env.SHIPPING_WORLD_CENTS, 1790),
      env.SHIPPING_RATE_WORLD,
    ),
  ],
}
