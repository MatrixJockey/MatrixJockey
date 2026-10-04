import { Link } from 'react-router-dom'
import Polaroid from '../components/Polaroid.jsx'
import Window from '../components/Window.jsx'
import { brand, home } from '../content.js'
import { useState } from 'react'

export default function Home() {
  const [joined, setJoined] = useState(false)

  return (
    <>
      <section className="hero">
        <div className="hero__copy">
          <span className="sticker sticker--yellow">Est. Berlin</span>
          <h1 className="hero__title">
            <span>American</span>
            <span className="hero__ish">-ish</span>
          </h1>
          <p className="hero__tagline">{brand.tagline}</p>
          <div className="btn-row">
            <Link to="/goods" className="btn">See the goods</Link>
            <Link to="/happenings" className="btn btn--alt">What’s on</Link>
          </div>
        </div>
        <div className="hero__stack">
          {home.heroPolaroids.map((p, i) => (
            <Polaroid key={i} {...p} size="lg" className={`hero__p hero__p--${i}`} />
          ))}
        </div>
      </section>

      <section className="band band--pink">
        <p className="band__text">{home.intro}</p>
      </section>

      <section className="section">
        <h2 className="section__title">Pick a polaroid, any polaroid</h2>
        <div className="corkboard">
          {home.highlights.map((h) => (
            <Link key={h.to} to={h.to} className="corkboard__item">
              <Polaroid scene={h.scene} caption={h.caption} tilt={h.tilt} />
              <h3>{h.title}</h3>
              <p>{h.text} →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section--split">
        <Window title="hours.txt">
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
        </Window>
        <Window title="mailing_list.exe">
          {joined ? (
            <p className="win__done">✔ You’re on the list! Check your inbox, dude.</p>
          ) : (
            <form
              className="form"
              onSubmit={(e) => {
                e.preventDefault()
                setJoined(true)
              }}
            >
              <label htmlFor="nl-email">Get the newsletter. No spam, only rad stuff.</label>
              <div className="form__inline">
                <input id="nl-email" type="email" required placeholder="you@aol.com" />
                <button className="btn btn--small" type="submit">Join</button>
              </div>
            </form>
          )}
        </Window>
      </section>
    </>
  )
}
