import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import PageTitle from '../components/PageTitle.jsx'
import Polaroid from '../components/Polaroid.jsx'
import { brand, gallery } from '../content.js'
import { use3D } from '../three/support.js'

const Carousel3D = lazy(() => import('../three/Carousel3D.jsx'))

const tilts = [-2, 1, -1, 2, 0, 1, -2, 1]

export default function Gallery() {
  const [active, setActive] = useState(null)
  const has3D = use3D()
  const [view, setView] = useState('3d')
  const [front, setFront] = useState(0)
  const carousel = useRef()
  const show3D = has3D && view === '3d'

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
      <PageTitle kicker="Polaroids" sub={`Pictures from the room, once real photos are added. Tag ${brand.handle} to be featured.`}>
        From the wall
      </PageTitle>

      <section className="section">
        {has3D && (
          <div className="tabs" role="tablist" aria-label="Choose a view">
            {[
              ['3d', '3D carousel'],
              ['grid', 'Grid'],
            ].map(([id, label]) => (
              <button key={id} role="tab" aria-selected={view === id} className={`tab ${view === id ? 'is-active' : ''}`} onClick={() => setView(id)}>
                {label}
              </button>
            ))}
          </div>
        )}

        {show3D ? (
          <Suspense fallback={<div className="carousel3d carousel3d--loading">Loading 3D view…</div>}>
            <Carousel3D ref={carousel} items={gallery} onSelect={setActive} onFront={setFront} />
            <div className="carousel3d__bar">
              <button className="btn btn--small btn--alt" onClick={() => carousel.current?.turn(-1)} aria-label="Previous photo">
                ←
              </button>
              <button className="carousel3d__caption" onClick={() => setActive(front)}>
                {gallery[front].caption}
                <span>Open</span>
              </button>
              <button className="btn btn--small btn--alt" onClick={() => carousel.current?.turn(1)} aria-label="Next photo">
                →
              </button>
            </div>
            <p className="hint">Drag or swipe to spin · click a photo to open it</p>
          </Suspense>
        ) : (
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
        )}
      </section>

      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={gallery[active].caption} onClick={() => setActive(null)}>
          <div className="lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <Polaroid {...gallery[active]} size="xl" tape={false} />
            <div className="lightbox__controls">
              <button className="btn btn--small" onClick={() => setActive((active - 1 + gallery.length) % gallery.length)}>Previous</button>
              <button className="btn btn--small btn--alt" onClick={() => setActive(null)}>Close</button>
              <button className="btn btn--small" onClick={() => setActive((active + 1) % gallery.length)}>Next</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
