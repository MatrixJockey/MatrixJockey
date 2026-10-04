// Big chunky page heading with a sticker-style kicker.
export default function PageTitle({ kicker, children, sub }) {
  return (
    <header className="page-title">
      {kicker && <span className="sticker">{kicker}</span>}
      <h1>{children}</h1>
      {sub && <p className="page-title__sub">{sub}</p>}
    </header>
  )
}
