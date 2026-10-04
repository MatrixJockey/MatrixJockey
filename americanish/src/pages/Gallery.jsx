import { useEffect, useState } from 'react'
import PageTitle from '../components/PageTitle.jsx'
import Polaroid from '../components/Polaroid.jsx'
import { brand, gallery } from '../content.js'

const tilts = [-4, 3, -2, 5, -1, 2, -5, 1]

export default function Gallery() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((a) => (a + 1) % gallery.length)
      if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + gallery.length) % gallery.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <>
      <PageTitle kicker="Polaroid wall" sub={`Snaps from the crew. Tag ${brand.handle} to get on the wall.`}>
        Say cheese!
      </PageTitle>

      <section className="section">
        <div className="wall">
          {gallery.map((g, i) => (
            <Polaroid
              key={i}
              {...g}
              tilt={tilts[i % tilts.length]}
              tape={i % 3 !== 1}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </section>

      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={gallery[active].caption} onClick={() => setActive(null)}>
          <div className="lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <Polaroid {...gallery[active]} size="xl" tape={false} />
            <div className="lightbox__controls">
              <button className="btn btn--small" onClick={() => setActive((active - 1 + gallery.length) % gallery.length)}>◀ Prev</button>
              <button className="btn btn--small btn--alt" onClick={() => setActive(null)}>Close</button>
              <button className="btn btn--small" onClick={() => setActive((active + 1) % gallery.length)}>Next ▶</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
