import PageTitle from '../components/PageTitle.jsx'
import Polaroid from '../components/Polaroid.jsx'
import { happenings } from '../content.js'

export default function Happenings() {
  return (
    <>
      <PageTitle kicker="Happenings" sub="Parties, pop-ups and other excuses to hang out.">
        Be there or be square
      </PageTitle>

      <section className="section events">
        {happenings.map((e, i) => (
          <article key={e.title} className="event">
            <Polaroid scene={e.scene} photo={e.photo} caption={e.caption} tilt={i % 2 ? 3 : -3} />
            <div className="event__body">
              <span className="event__date">{e.date}</span>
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
