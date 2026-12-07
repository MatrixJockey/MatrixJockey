import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle.jsx'
import Polaroid from '../components/Polaroid.jsx'
import { money } from '../shop/api.js'
import { useCart } from '../shop/cart.jsx'
import { useShop } from '../shop/useShop.js'

const tilts = [-2, 1, -1, 2]

function Product({ product, tilt }) {
  const cart = useCart()
  const [choice, setChoice] = useState(product.options[0].priceId)
  const option = product.options.find((o) => o.priceId === choice)
  const several = product.options.length > 1

  return (
    <article className="product">
      <Polaroid photo={product.image} scene={product.scene} caption={product.caption} alt={product.name} tilt={tilt} />
      <div className="product__meta">
        <h2>{product.name}</h2>
        <span className="good__price">{money(option.amount, option.currency)}</span>
      </div>
      {product.description && <p className="product__desc">{product.description}</p>}
      {several && (
        <div className="chips" role="radiogroup" aria-label={`${product.name} options`}>
          {product.options.map((o) => (
            <button key={o.priceId} role="radio" aria-checked={o.priceId === choice} className={`chip ${o.priceId === choice ? 'is-active' : ''}`} onClick={() => setChoice(o.priceId)}>
              {o.label}
            </button>
          ))}
        </div>
      )}
      <button
        className="btn btn--block"
        onClick={() =>
          cart.add({
            priceId: option.priceId,
            productId: product.id,
            name: product.name,
            label: option.label,
            amount: option.amount,
            currency: option.currency,
          })
        }
      >
        Add to cart{several ? ` · ${option.label}` : ''}
      </button>
    </article>
  )
}

export default function Shop() {
  const { loading, error, data } = useShop()

  return (
    <>
      <PageTitle kicker="Shop" sub="Merch from Americanish, shipped from Berlin to wherever you are.">
        Take it home
      </PageTitle>

      <section className="section">
        {data?.demo && (
          <p className="notice" role="status">
            Preview: these are sample products and checkout isn’t connected to payments yet.
          </p>
        )}
        {loading && <p className="notice">Loading the shop…</p>}
        {error && (
          <p className="notice notice--error" role="alert">
            {error}
          </p>
        )}
        {data && (
          <div className="goods-grid">
            {data.products.map((p, i) => (
              <Product key={p.id} product={p} tilt={tilts[i % tilts.length]} />
            ))}
          </div>
        )}
        <p className="fine shop-fine">
          Prices include VAT, plus shipping. See <Link to="/legal/shipping">Shipping &amp; payment</Link>, <Link to="/legal/returns">Returns</Link> and{' '}
          <Link to="/legal/terms">Terms</Link>.
        </p>
      </section>
    </>
  )
}
