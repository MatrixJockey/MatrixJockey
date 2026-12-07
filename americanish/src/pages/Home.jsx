import { Suspense, lazy, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Polaroid from '../components/Polaroid.jsx'
import Window from '../components/Window.jsx'
import Wordmark from '../components/Wordmark.jsx'
import { brand, home } from '../content.js'
import { use3D } from '../three/support.js'

const HeroScene = lazy(() => import('../three/HeroScene.jsx'))

function FlatStack() {
  return home.heroPolaroids.map((p, i) => (
    <Link key={i} to={p.to} className={`hero__p hero__p--${i}`} aria-label={p.caption}>
      <Polaroid {...p} size="lg" />
    </Link>
  ))
}

export default function Home() {
  const [joined, setJoined] = useState(false)
  const has3D = use3D()
  const navigate = useNavigate()

  return (
    <>
      <section className="hero">
        <div className="hero__copy">
          <span className="eyebrow">{brand.descriptor} · {brand.city}</span>
          <h1 className="hero__title" aria-label={brand.name}>
            <Wordmark className="wm--hero" />
          </h1>
          <p className="hero__tagline">{brand.tagline}</p>
          <div className="btn-row">
            <Link to="/goods" className="btn">See the goods</Link>
            <Link to="/happenings" className="btn btn--alt">Upcoming events</Link>
          </div>
        </div>
        <div className={`hero__stack ${has3D ? 'hero__stack--3d' : ''}`}>
          {has3D ? (
            <Suspense fallback={<FlatStack />}>
              <HeroScene items={home.heroPolaroids} onSelect={(i) => navigate(home.heroPolaroids[i].to)} />
              <p className="hint">Drag to turn · click a photo</p>
            </Suspense>
          ) : (
            <FlatStack />
          )}
        </div>
      </section>

      <section className="band band--ink">
        <p className="band__text">{home.intro}</p>
      </section>

      <section className="section">
        <h2 className="section__title">Inside American-ish</h2>
        <div className="corkboard">
          {home.highlights.map((h) => (
            <Link key={h.to} to={h.to} className="corkboard__item">
              <Polaroid scene={h.scene} caption={h.caption} tilt={h.tilt} />
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section--split">
        <Window title="Opening hours">
          <table className="hours">
            <tbody>
              {brand.hours.map(([d, h]) => (
                <tr key={d}>
                  <th scope="row">{d}</th>
                  <td>{h}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {brand.hoursNote && <p className="fine">{brand.hoursNote}</p>}
        </Window>
        <Window title="Newsletter">
          {joined ? (
            <p className="form-done">Thanks, you’re on the list. Look out for our next email.</p>
          ) : (
            <form
              className="form"
              onSubmit={(e) => {
                e.preventDefault()
                setJoined(true)
              }}
            >
              <label htmlFor="nl-email">Events and new drops, about once a month.</label>
              <div className="form__inline">
                <input id="nl-email" type="email" required placeholder="you@example.com" />
                <button className="btn btn--small" type="submit">Sign up</button>
              </div>
            </form>
          )}
        </Window>
      </section>
    </>
  )
}
