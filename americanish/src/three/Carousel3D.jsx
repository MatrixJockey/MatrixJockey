import { useEffect, useImperativeHandle, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import Polaroid3D from './Polaroid3D.jsx'

const CARD = 1
const GAP = 0.42

// Spins the ring towards the target angle, drifting slowly when idle.
function Ring({ items, state, onSelect, onFront }) {
  const ref = useRef()
  const n = items.length
  const step = (Math.PI * 2) / n
  const radius = (n * (CARD + GAP)) / (Math.PI * 2)
  const lastFront = useRef(-1)

  useFrame((_, dt) => {
    const s = state.current
    if (!s.dragging && !s.paused) s.target -= dt * 0.06
    const g = ref.current
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, s.target, 6, dt)
    const front = (((Math.round(-g.rotation.y / step) % n) + n) % n)
    if (front !== lastFront.current) {
      lastFront.current = front
      onFront(front)
    }
  })

  return (
    <group ref={ref} position={[0, 0, -radius]}>
      {items.map((item, i) => {
        const a = i * step
        return (
          <Polaroid3D
            key={i}
            item={item}
            width={CARD}
            position={[Math.sin(a) * radius, 0, Math.cos(a) * radius]}
            rotation={[0, a, 0]}
            tape={i % 3 !== 1}
            isDragging={() => state.current.moved}
            onSelect={() => onSelect(i)}
          />
        )
      })}
    </group>
  )
}

// A ring of polaroids. Drag or scroll sideways to spin it, click a photo to
// open it. The parent gets next/prev/goTo through the ref.
export default function Carousel3D({ items, onSelect, onFront, ref }) {
  const n = items.length
  const step = (Math.PI * 2) / n
  const state = useRef({ target: 0, dragging: false, moved: false, paused: false, x: 0 })
  const wrap = useRef()
  // fade the far side of the ring into the page background
  const bg = typeof document !== 'undefined' ? getComputedStyle(document.body).backgroundColor : '#f3efe7'

  useImperativeHandle(ref, () => ({
    turn(by) {
      const s = state.current
      s.paused = true
      s.target = Math.round(s.target / step) * step - by * step
    },
  }))

  useEffect(() => {
    const el = wrap.current
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return // leave vertical scrolling to the page
      e.preventDefault()
      state.current.paused = true
      state.current.target -= e.deltaX * 0.003
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  const down = (e) => {
    const s = state.current
    s.dragging = true
    s.moved = false
    s.paused = true
    s.x = e.clientX
  }
  const move = (e) => {
    const s = state.current
    if (!s.dragging) return
    const dx = e.clientX - s.x
    if (Math.abs(dx) > 4) s.moved = true
    s.x = e.clientX
    s.target += dx * 0.006
  }
  const up = () => {
    const s = state.current
    if (!s.dragging) return
    s.dragging = false
    s.target = Math.round(s.target / step) * step // settle on a photo
  }

  return (
    <div ref={wrap} className="carousel3d" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onPointerCancel={up}>
      <Canvas flat dpr={[1, 2]} camera={{ position: [0, 0.25, 2.7], fov: 40 }} onCreated={({ camera }) => camera.lookAt(0, -0.05, -0.6)} gl={{ alpha: true, antialias: true }}>
        <fog attach="fog" args={[bg, 3.2, 6.5]} />
        <ambientLight intensity={1.7} />
        <directionalLight position={[2, 3, 4]} intensity={1.3} />
        <Ring items={items} state={state} onSelect={onSelect} onFront={onFront} />
      </Canvas>
    </div>
  )
}
