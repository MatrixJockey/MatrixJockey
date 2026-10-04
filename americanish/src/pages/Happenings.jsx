import PageTitle from '../components/PageTitle.jsx'
import Polaroid from '../components/Polaroid.jsx'
import { happenings } from '../content.js'

export default function Happenings() {
  return (
    <>
      <PageTitle kicker="Events" sub="Parties, screenings and pop-ups at Americanish.">
        What’s on
      </PageTitle>

      <section className="section events">
        {happenings.map((e, i) => (
          <article key={e.title} className="event">
            <Polaroid scene={e.scene} photo={e.photo} caption={e.caption} tilt={i % 2 ? 2 : -2} />
            <div className="event__body">
              <span className="event__date">
                {e.date} · {e.time}
              </span>
              <h2>{e.title}</h2>
              <p>{e.text}</p>
              <button className="btn btn--small" type="button">RSVP</button>
            </div>
          </article>
        ))}
      </section>
    </>
  )
}
