import { useState } from 'react'
import PageTitle from '../components/PageTitle.jsx'
import Polaroid from '../components/Polaroid.jsx'
import Window from '../components/Window.jsx'
import { brand } from '../content.js'

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <>
      <PageTitle kicker="Holla" sub="Bookings, collabs, love letters. We read everything.">
        Gimme a call
      </PageTitle>

      <section className="section section--split">
        <Window title="new_message.txt">
          {sent ? (
            <p className="win__done">✔ Message sent! We’ll get back to you faster than a 56k modem.</p>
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
              <label htmlFor="c-topic">What’s up?</label>
              <select id="c-topic" defaultValue="General hello">
                <option>General hello</option>
                <option>Private event / booking</option>
                <option>Collab / press</option>
                <option>Jobs</option>
              </select>
              <label htmlFor="c-msg">Message</label>
              <textarea id="c-msg" rows="5" required />
              <button className="btn" type="submit">Send it</button>
            </form>
          )}
        </Window>

        <div className="contact-side">
          <Polaroid scene="skyline" caption="Come find us!" tilt={4} size="lg" />
          <address>
            {brand.address.map((l) => (
              <span key={l}>{l}</span>
            ))}
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
            <a href={brand.instagram} target="_blank" rel="noreferrer">
              {brand.handle}
            </a>
          </address>
        </div>
      </section>
    </>
  )
}
