// A simple labelled panel, used for info boxes and forms.
export default function Window({ title, children, className = '' }) {
  return (
    <section className={`panel ${className}`}>
      <h2 className="panel__label">{title}</h2>
      <div className="panel__body">{children}</div>
    </section>
  )
}
