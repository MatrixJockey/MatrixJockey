import PageTitle from '../components/PageTitle.jsx'
import Polaroid from '../components/Polaroid.jsx'
import { story } from '../content.js'

export default function Story() {
  return (
    <>
      <PageTitle kicker="Our story" sub="How a kid with a VHS player ended up opening a spot in Berlin.">
        Totally true story*
      </PageTitle>

      <section className="section timeline">
        {story.chapters.map((c, i) => (
          <article key={c.year} className={`chapter ${i % 2 ? 'chapter--flip' : ''}`}>
            <Polaroid scene={c.scene} caption={c.caption} tilt={i % 2 ? 3 : -3} size="lg" />
            <div className="chapter__copy">
              <span className="chapter__year">{c.year}</span>
              <h2>{c.title}</h2>
              <p>{c.text}</p>
            </div>
          </article>
        ))}
        <p className="footnote">*mostly true.</p>
      </section>

      <section className="band band--teal">
        <h2 className="section__title section__title--light">What we’re about</h2>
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
