import { useEffect, useRef, useState } from 'react'
import Scene from './Scene.jsx'

// A polaroid frame for marketing content. Pass `photo` for a real image or
// `scene` for an illustrated placeholder. The picture "develops" (fades in
// from dark grey) the first time it scrolls into view.
export default function Polaroid({
  photo,
  scene,
  caption,
  alt,
  tilt = 0,
  tape = true,
  size = 'md',
  onClick,
  className = '',
}) {
  const ref = useRef(null)
  const [developed, setDeveloped] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) {
      setDeveloped(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDeveloped(true)
          io.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const Tag = onClick ? 'button' : 'figure'

  return (
    <Tag
      ref={ref}
      type={onClick ? 'button' : undefined}
      className={`polaroid polaroid--${size} ${developed ? 'is-developed' : ''} ${className}`}
      style={{ '--tilt': `${tilt}deg` }}
      onClick={onClick}
      aria-label={onClick ? `Open photo: ${caption}` : undefined}
    >
      {tape && <span className="polaroid__tape" aria-hidden="true" />}
      <div className="polaroid__photo">
        {photo ? <img src={photo} alt={alt ?? caption ?? ''} loading="lazy" /> : <Scene name={scene} label={alt ?? caption} />}
      </div>
      {caption && <figcaption className="polaroid__caption">{caption}</figcaption>}
    </Tag>
  )
}
