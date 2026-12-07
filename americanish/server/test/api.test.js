// Runs against stripe-mock (https://github.com/stripe/stripe-mock), which
// checks every request against Stripe's real API spec:
//   docker run --rm -p 12111:12111 stripe/stripe-mock
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import Stripe from 'stripe'
import { createApp } from '../src/app.js'
import { createCatalog } from '../src/catalog.js'
import { config as baseConfig } from '../src/config.js'

const MOCK = { host: process.env.STRIPE_MOCK_HOST || 'localhost', port: Number(process.env.STRIPE_MOCK_PORT || 12111), protocol: 'http' }
const stripe = new Stripe('sk_test_123', MOCK)
const quiet = { info() {}, warn() {}, error() {} }
const PRICE = 'price_tee_m'
const catalog = async () => [{ id: 'prod_tee', name: 'Logo Tee', options: [{ priceId: PRICE, label: 'M', amount: 3000, currency: 'eur' }] }]

let servers = []
async function start(opts) {
  const server = createApp({ log: quiet, ...opts }).listen(0)
  await new Promise((r) => server.once('listening', r))
  servers.push(server)
  return `http://127.0.0.1:${server.address().port}`
}
const post = (url, body, headers = { 'content-type': 'application/json' }) =>
  fetch(url, { method: 'POST', headers, body: typeof body === 'string' ? body : JSON.stringify(body) })

after(() => servers.forEach((s) => s.close()))

let dir
before(async () => {
  dir = await mkdtemp(join(tmpdir(), 'americanish-'))
})

test('demo mode lists sample products and refuses checkout', async () => {
  const base = await start({ stripe: null, config: baseConfig })
  const res = await (await fetch(`${base}/api/products`)).json()
  assert.equal(res.demo, true)
  assert.ok(res.products.length >= 3)
  assert.deepEqual(res.zones.map((z) => z.id), ['de', 'eu', 'world'])
  const co = await post(`${base}/api/checkout`, { items: [{ priceId: res.products[0].options[0].priceId, quantity: 1 }], zone: 'de' })
  assert.equal(co.status, 503)
})

for (const zone of ['de', 'eu', 'world']) {
  test(`checkout session for zone "${zone}" is accepted by Stripe's API spec`, async () => {
    const base = await start({ stripe, config: baseConfig, catalog })
    const res = await post(`${base}/api/checkout`, { items: [{ priceId: PRICE, quantity: 2 }], zone })
    const body = await res.json()
    assert.equal(res.status, 200, JSON.stringify(body))
    assert.match(body.url, /^https:\/\//)
  })
}

test('checkout with dashboard shipping rates and Stripe Tax enabled', async () => {
  const config = { ...baseConfig, automaticTax: true, requireTerms: true, zones: baseConfig.zones.map((z) => ({ ...z, rateId: 'shr_123' })) }
  const base = await start({ stripe, config, catalog })
  const res = await post(`${base}/api/checkout`, { items: [{ priceId: PRICE, quantity: 1 }], zone: 'world' })
  assert.equal(res.status, 200, JSON.stringify(await res.clone().json()))
})

test('checkout rejects tampered or invalid carts', async () => {
  const base = await start({ stripe, config: baseConfig, catalog })
  const cases = [
    [{ items: [{ priceId: 'price_not_in_shop', quantity: 1 }], zone: 'de' }, 400],
    [{ items: [{ priceId: PRICE, quantity: 0 }], zone: 'de' }, 400],
    [{ items: [{ priceId: PRICE, quantity: 1.5 }], zone: 'de' }, 400],
    [{ items: [{ priceId: PRICE, quantity: 6 }, { priceId: PRICE, quantity: 6 }], zone: 'de' }, 400],
    [{ items: [], zone: 'de' }, 400],
    [{ items: [{ priceId: PRICE, quantity: 1 }], zone: 'mars' }, 400],
    [{ items: [{ priceId: PRICE, quantity: 1, amount: 1 }] }, 400],
  ]
  for (const [body, status] of cases) {
    const res = await post(`${base}/api/checkout`, body)
    assert.equal(res.status, status, JSON.stringify(body))
  }
})

test('every shipping zone excludes sanctioned and unknown countries', () => {
  for (const z of baseConfig.zones) {
    for (const c of ['RU', 'BY', 'ZZ']) assert.ok(!z.countries.includes(c), `${z.id} includes ${c}`)
  }
  assert.deepEqual(baseConfig.zones[0].countries, ['DE'])
})

test('webhook: rejects bad signatures, records paid orders', async () => {
  const ordersFile = join(dir, 'orders.jsonl')
  const config = { ...baseConfig, webhookSecret: 'whsec_test', ordersFile }
  const base = await start({ stripe, config, catalog })
  const payload = JSON.stringify({
    id: 'evt_1',
    object: 'event',
    type: 'checkout.session.completed',
    data: { object: { id: 'cs_test_1', object: 'checkout.session', payment_status: 'paid', amount_total: 6490, currency: 'eur', customer_details: { email: 'buyer@example.com' } } },
  })

  const bad = await post(`${base}/api/webhook`, payload, { 'content-type': 'application/json', 'stripe-signature': 't=1,v1=nope' })
  assert.equal(bad.status, 400)

  const header = stripe.webhooks.generateTestHeaderString({ payload, secret: 'whsec_test' })
  const ok = await post(`${base}/api/webhook`, payload, { 'content-type': 'application/json', 'stripe-signature': header })
  assert.equal(ok.status, 200)
  const order = JSON.parse((await readFile(ordersFile, 'utf8')).trim())
  assert.equal(order.session, 'cs_test_1')
  assert.equal(order.email, 'buyer@example.com')
  assert.ok(Array.isArray(order.items))
})

test('catalogue reads products and prices from Stripe', async () => {
  const items = await createCatalog(stripe, { currency: 'eur' })()
  assert.ok(Array.isArray(items))
})
