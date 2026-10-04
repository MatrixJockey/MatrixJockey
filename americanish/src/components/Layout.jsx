import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { brand, nav, tickerItems } from '../content.js'

function useVisitorCount() {
  const [count, setCount] = useState(1996)
  useEffect(() => {
    try {
      const n = Number(localStorage.getItem('ai-visits') || 1995) + 1
      localStorage.setItem('ai-visits', String(n))
      setCount(n)
    } catch {
      /* storage unavailable: keep the default */
    }
  }, [])
  return String(count).padStart(7, '0')
}

function Ticker() {
  const row = tickerItems.map((t) => `★ ${t} `).join('')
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
  const visits = useVisitorCount()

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
          <span className="logo__word">American</span>
          <span className="logo__ish">ish</span>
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
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer__grid">
          <div>
            <p className="footer__logo">
              American<span>ish</span>
            </p>
            <p>{brand.tagline}</p>
          </div>
          <div>
            <h2>Find us</h2>
            {brand.address.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <div>
            <h2>Say hi</h2>
            <p>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </p>
            <p>
              <a href={brand.instagram} target="_blank" rel="noreferrer">
                {brand.handle}
              </a>
            </p>
          </div>
        </div>
        <div className="footer__bottom">
          <span className="counter" aria-label={`Visitor number ${Number(visits)}`}>
            YOU ARE VISITOR #{visits}
          </span>
          <span>© {new Date().getFullYear()} {brand.name} · Made with love (and Geocities energy) in Berlin</span>
        </div>
      </footer>
    </div>
  )
}
