import { useState } from 'react'
import PageTitle from '../components/PageTitle.jsx'
import Polaroid from '../components/Polaroid.jsx'
import Window from '../components/Window.jsx'
import { brand } from '../content.js'

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <>
      <PageTitle kicker="Contact" sub="Bookings, collaborations, press or just hello. The quickest way to reach us is Instagram.">
        Get in touch
      </PageTitle>

      <section className="section section--split">
        <Window title="Send a message">
          {sent ? (
            <p className="form-done">Thanks, we’ve got your message and will reply within two working days.</p>
          ) : (
            <form
              className="form"
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
            >
              <label htmlFor="c-name">Name</label>
              <input id="c-name" required />
              <label htmlFor="c-email">Email</label>
              <input id="c-email" type="email" required />
              <label htmlFor="c-topic">Topic</label>
              <select id="c-topic" defaultValue="General">
                <option>General</option>
                <option>Private event / booking</option>
                <option>Collaboration / press</option>
                <option>Jobs</option>
              </select>
              <label htmlFor="c-msg">Message</label>
              <textarea id="c-msg" rows="5" required />
              <button className="btn" type="submit">Send message</button>
            </form>
          )}
        </Window>

        <div className="contact-side">
          <Polaroid scene="skyline" caption="Find us" tilt={2} size="lg" />
          <address>
            {brand.address.map((l) => (
              <span key={l}>{l}</span>
            ))}
            {brand.email && <a href={`mailto:${brand.email}`}>{brand.email}</a>}
            {brand.socials.slice(0, 3).map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </address>
        </div>
      </section>
    </>
  )
}
