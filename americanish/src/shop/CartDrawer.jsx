import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { money, startCheckout } from './api.js'
import { useCart } from './cart.jsx'
import { useShop } from './useShop.js'

export default function CartDrawer() {
  const cart = useCart()
  const { data } = useShop()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const panel = useRef(null)

  useEffect(() => {
    if (!cart.open) return
    setError(null)
    panel.current?.focus()
    const onKey = (e) => e.key === 'Escape' && cart.setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cart.open]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!cart.open) return null

  const zones = data?.zones ?? []
  const zone = zones.find((z) => z.id === cart.zone) ?? zones[0]
  const shipping = zone?.amount ?? null

  const checkout = async () => {
    setBusy(true)
    setError(null)
    try {
      const { url } = await startCheckout(cart.items, zone.id)
      window.location.assign(url)
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <div className="drawer" role="presentation" onClick={() => cart.setOpen(false)}>
      <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label="Your cart" tabIndex={-1} ref={panel} onClick={(e) => e.stopPropagation()}>
        <header className="drawer__head">
          <h2>Your cart</h2>
          <button className="drawer__close" onClick={() => cart.setOpen(false)} aria-label="Close cart">
            Close
          </button>
        </header>

        {cart.items.length === 0 ? (
          <div className="drawer__empty">
            <p>Your cart is empty.</p>
            <Link to="/shop" className="btn btn--small" onClick={() => cart.setOpen(false)}>
              Browse the shop
            </Link>
          </div>
        ) : (
          <>
            <ul className="cart-lines">
              {cart.items.map((i) => (
                <li key={i.priceId} className="cart-line">
                  <div>
                    <p className="cart-line__name">{i.name}</p>
                    <p className="cart-line__option">{i.label}</p>
                  </div>
                  <div className="qty" role="group" aria-label={`Quantity of ${i.name}, ${i.label}`}>
                    <button onClick={() => cart.setQuantity(i.priceId, i.quantity - 1)} aria-label="One fewer">
                      −
                    </button>
                    <span aria-live="polite">{i.quantity}</span>
                    <button onClick={() => cart.setQuantity(i.priceId, i.quantity + 1)} disabled={i.quantity >= 10} aria-label="One more">
                      +
                    </button>
                  </div>
                  <p className="cart-line__price">{money(i.amount * i.quantity, i.currency)}</p>
                </li>
              ))}
            </ul>

            <div className="drawer__foot">
              {zones.length > 0 && (
                <label className="ship-to">
                  <span>Ship to</span>
                  <select value={zone.id} onChange={(e) => cart.setZone(e.target.value)}>
                    {zones.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.label}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <dl className="totals">
                <dt>Subtotal</dt>
                <dd>{money(cart.subtotal, cart.currency)}</dd>
                <dt>Shipping</dt>
                <dd>{shipping == null ? 'At checkout' : money(shipping, cart.currency)}</dd>
                <dt className="totals__sum">Total</dt>
                <dd className="totals__sum">{money(cart.subtotal + (shipping ?? 0), cart.currency)}</dd>
              </dl>
              <p className="fine">Prices include VAT. You’ll enter your address and pay on Stripe’s secure checkout page.</p>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              <button className="btn btn--block" onClick={checkout} disabled={busy || !zone || data?.demo}>
                {data?.demo ? 'Checkout not connected yet' : busy ? 'Opening checkout…' : 'Go to checkout'}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
