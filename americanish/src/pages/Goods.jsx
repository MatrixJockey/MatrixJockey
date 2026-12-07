import { useState } from 'react'
import PageTitle from '../components/PageTitle.jsx'
import Polaroid from '../components/Polaroid.jsx'
import { goods } from '../content.js'

const tilts = [-2, 1, -1, 2, -1, 1]

export default function Goods() {
  const [cat, setCat] = useState('All')
  const items = cat === 'All' ? goods.items : goods.items.filter((i) => i.category === cat)

  return (
    <>
      <PageTitle kicker="The menu" sub="Comfort food and drinks. These are sample items and prices. Merch is in the online shop.">
        Comfort, served
      </PageTitle>

      <section className="section">
        <div className="tabs" role="tablist" aria-label="Filter the goods">
          {goods.categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              className={`tab ${cat === c ? 'is-active' : ''}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="goods-grid">
          {items.map((item, i) => (
            <article key={item.name} className="good">
              {item.tag && <span className="good__tag">{item.tag}</span>}
              <Polaroid scene={item.scene} photo={item.photo} caption={item.caption} tilt={tilts[i % tilts.length]} />
              <div className="good__meta">
                <h2>{item.name}</h2>
                <span className="good__price">{item.price}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
