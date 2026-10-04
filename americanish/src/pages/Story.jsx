import PageTitle from '../components/PageTitle.jsx'
import Polaroid from '../components/Polaroid.jsx'
import { story } from '../content.js'

export default function Story() {
  return (
    <>
      <PageTitle kicker="Our story" sub="From a VHS player in the 90s to a room of our own in Berlin.">
        How we got here
      </PageTitle>

      <section className="section timeline">
        {story.chapters.map((c, i) => (
          <article key={c.year} className={`chapter ${i % 2 ? 'chapter--flip' : ''}`}>
            <Polaroid scene={c.scene} caption={c.caption} tilt={i % 2 ? 2 : -2} size="lg" />
            <div className="chapter__copy">
              <span className="chapter__year">{c.year}</span>
              <h2>{c.title}</h2>
              <p>{c.text}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="band">
        <h2 className="section__title">What we’re about</h2>
        <ul className="values">
          {story.values.map(([t, d]) => (
            <li key={t}>
              <strong>{t}</strong>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
