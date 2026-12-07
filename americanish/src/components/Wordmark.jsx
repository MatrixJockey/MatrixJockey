// The American-ish wordmark as live text. Per the brand guide the dash
// expands and contracts with the application: it stretches across the hero
// and on hover. Swap for the official logo SVGs when they are added.
export default function Wordmark({ className = '' }) {
  return (
    <span className={`wm ${className}`} aria-hidden="true">
      American<i />ish
    </span>
  )
}
