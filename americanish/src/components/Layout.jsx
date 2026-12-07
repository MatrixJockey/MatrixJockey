import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { brand, nav, tickerItems } from '../content.js'
import Wordmark from './Wordmark.jsx'
import CartDrawer from '../shop/CartDrawer.jsx'
import { useCart } from '../shop/cart.jsx'
import { legalPages } from '../pages/Legal.jsx'

function Ticker() {
  const row = tickerItems.map((t) => `${t}   ·   `).join('')
  return (
    <div className="ticker" aria-label={tickerItems.join(', ')}>
      <div className="ticker__track" aria-hidden="true">
        <span>{row}</span>
        <span>{row}</span>
      </div>
    </div>
  )
}

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const cart = useCart()

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>
      <Ticker />
      <header className="masthead">
        <NavLink to="/" className="logo" aria-label={`${brand.name} home`}>
          <span className="logo__word">
            <Wordmark />
          </span>
          <span className="logo__city">{brand.city}</span>
        </NavLink>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="main-nav" className={`nav ${open ? 'is-open' : ''}`}>
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className="nav__link">
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button className="cart-btn" onClick={() => cart.setOpen(true)} aria-label={`Cart, ${cart.count} ${cart.count === 1 ? 'item' : 'items'}`}>
          Cart<span className="cart-btn__count">{cart.count}</span>
        </button>
      </header>
      <CartDrawer />

      <main id="main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer__grid">
          <div>
            <p className="footer__logo">
              <Wordmark />
            </p>
            <p>{brand.tagline}</p>
            <p className="footer__descriptor">{brand.descriptor}, {brand.city}</p>
          </div>
          <div>
            <h2>Find us</h2>
            {brand.address.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <div>
            <h2>Follow</h2>
            {brand.email && (
              <p>
                <a href={`mailto:${brand.email}`}>{brand.email}</a>
              </p>
            )}
            {brand.socials.map((s) => (
              <p key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </p>
            ))}
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {brand.name}</span>
          <nav className="footer__legal" aria-label="Legal">
            {legalPages.map((p) => (
              <Link key={p.id} to={`/legal/${p.id}`}>
                {p.title}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  )
}
