// A Windows 95-style dialog box, used for info panels.
export default function Window({ title, children, className = '' }) {
  return (
    <section className={`win ${className}`}>
      <header className="win__bar">
        <span className="win__title">{title}</span>
        <span className="win__buttons" aria-hidden="true">
          <i>_</i>
          <i>□</i>
          <i>×</i>
        </span>
      </header>
      <div className="win__body">{children}</div>
    </section>
  )
}
