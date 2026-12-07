import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle.jsx'
import Polaroid from '../components/Polaroid.jsx'
import { useCart } from '../shop/cart.jsx'

// Stripe sends buyers here after a successful payment.
export default function Thanks() {
  const { clear } = useCart()
  useEffect(() => clear(), []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <PageTitle kicker="Order placed" sub="Thanks for your order. A receipt is on its way to your inbox, and we’ll email you again when it ships.">
        Thank you
      </PageTitle>
      <section className="section thanks">
        <Polaroid scene="sunset" caption="See you soon" tilt={-2} size="lg" />
        <div className="btn-row">
          <Link to="/shop" className="btn">
            Back to the shop
          </Link>
          <Link to="/" className="btn btn--alt">
            Home
          </Link>
        </div>
      </section>
    </>
  )
}
