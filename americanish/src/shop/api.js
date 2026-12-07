// Talks to the shop API (server/). In development Vite proxies /api to it.

async function call(path, options) {
  let res
  try {
    res = await fetch(path, options)
  } catch {
    throw new Error('Can’t reach the shop. Check your connection and try again.')
  }
  const body = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(body.error || 'Something went wrong. Please try again.')
  return body
}

export const fetchShop = () => call('api/products')

export const startCheckout = (items, zone) =>
  call('api/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ zone, items: items.map(({ priceId, quantity }) => ({ priceId, quantity })) }),
  })

export function money(amount, currency = 'eur') {
  return new Intl.NumberFormat('en-IE', { style: 'currency', currency: currency.toUpperCase() }).format(amount / 100)
}
