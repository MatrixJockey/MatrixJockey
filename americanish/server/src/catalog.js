// Turns Stripe's products and prices into the catalogue the shop shows.
//
// In the Stripe dashboard, each product is one shop item. Each active
// one-time price on it is one option (give it a nickname like "M" or "Black").
// Optional product metadata:
//   order   - sort position (1, 2, 3...)
//   caption - handwritten polaroid caption (defaults to the name)
//   scene   - placeholder illustration when the product has no image
//   hidden  - "true" keeps it out of the shop

const DEMO = [
  { id: 'demo_tee', name: 'Logo Tee', scene: 'boombox', caption: 'Logo tee', options: [['S', 3000], ['M', 3000], ['L', 3000], ['XL', 3000]] },
  { id: 'demo_cap', name: 'Trucker Cap', scene: 'roadtrip', caption: 'Trucker cap', options: [['One size', 2400]] },
  { id: 'demo_tape', name: 'Mixtape Vol. 1', scene: 'skyline', caption: 'Mixtape vol. 1', options: [['Cassette', 1200]] },
  { id: 'demo_tote', name: 'Tote Bag', scene: 'diner', caption: 'Tote bag', options: [['One size', 1800]] },
]

export function demoCatalog(currency) {
  return DEMO.map((p, i) => ({
    id: p.id,
    name: p.name,
    description: '',
    image: null,
    scene: p.scene,
    caption: p.caption,
    order: i,
    options: p.options.map(([label, amount], j) => ({ priceId: `${p.id}_${j}`, label, amount, currency })),
  }))
}

function toItems(prices) {
  const byProduct = new Map()
  for (const price of prices) {
    const product = price.product
    if (!product || typeof product !== 'object' || !product.active) continue
    if (price.type !== 'one_time' || price.unit_amount == null) continue
    if (product.metadata?.hidden === 'true') continue
    if (!byProduct.has(product.id)) {
      byProduct.set(product.id, {
        id: product.id,
        name: product.name,
        description: product.description ?? '',
        image: product.images?.[0] ?? null,
        scene: product.metadata?.scene ?? 'boombox',
        caption: product.metadata?.caption ?? product.name,
        order: Number(product.metadata?.order ?? 999),
        options: [],
      })
    }
    byProduct.get(product.id).options.push({
      priceId: price.id,
      label: price.nickname ?? 'Standard',
      amount: price.unit_amount,
      currency: price.currency,
    })
  }
  return [...byProduct.values()]
    .filter((p) => p.options.length)
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name))
}

// Reads the live catalogue from Stripe, cached briefly so the shop page
// doesn't call Stripe on every visit.
export function createCatalog(stripe, { currency, ttlMs = 60_000 } = {}) {
  let cache = null
  let at = 0
  return async function catalog() {
    if (cache && Date.now() - at < ttlMs) return cache
    const prices = []
    for await (const price of stripe.prices.list({ active: true, currency, expand: ['data.product'], limit: 100 })) {
      prices.push(price)
    }
    cache = toItems(prices)
    at = Date.now()
    return cache
  }
}
