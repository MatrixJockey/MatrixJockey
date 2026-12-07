import { useEffect, useRef, useState } from 'react'
import Scene from './Scene.jsx'

// A polaroid frame for marketing content. Pass `photo` for a real image or
// `scene` for an illustrated placeholder. The picture "develops" (fades in
// from dark grey) the first time it scrolls into view, and tilts in 3D
// towards a mouse pointer.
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

  // Tilt follows the mouse; written straight to CSS variables so it never
  // re-renders. Touch and pen are left alone so scrolling stays smooth.
  const tiltTo = (e) => {
    if (e.pointerType !== 'mouse') return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--ry', `${(x - 0.5) * 16}deg`)
    el.style.setProperty('--rx', `${(0.5 - y) * 16}deg`)
    el.style.setProperty('--gx', `${x * 100}%`)
    el.style.setProperty('--gy', `${y * 100}%`)
    el.classList.add('is-tilting')
  }
  const reset = () => {
    const el = ref.current
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.classList.remove('is-tilting')
  }

  const Tag = onClick ? 'button' : 'figure'

  return (
    <Tag
      ref={ref}
      type={onClick ? 'button' : undefined}
      className={`polaroid polaroid--${size} ${developed ? 'is-developed' : ''} ${className}`}
      style={{ '--tilt': `${tilt}deg` }}
      onClick={onClick}
      onPointerMove={tiltTo}
      onPointerLeave={reset}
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
