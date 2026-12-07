import { useEffect, useState } from 'react'

// 3D is an enhancement: use it only where WebGL works and the viewer hasn't
// asked for reduced motion. Everything has a flat fallback.
function check() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export function use3D() {
  const [ok, setOk] = useState(false)
  useEffect(() => setOk(check()), [])
  return ok
}
