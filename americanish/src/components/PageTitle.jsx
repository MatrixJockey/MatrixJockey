// Page heading with a small label above it.
export default function PageTitle({ kicker, children, sub }) {
  return (
    <header className="page-title">
      {kicker && <span className="eyebrow">{kicker}</span>}
      <h1>{children}</h1>
      {sub && <p className="page-title__sub">{sub}</p>}
    </header>
  )
}
