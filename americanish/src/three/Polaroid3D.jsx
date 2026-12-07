import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { useCursor } from '@react-three/drei'
import * as THREE from 'three'
import { CARD_ASPECT, getPolaroidTexture } from './polaroidTexture.js'

const PAPER = '#fbf9f4'
const damp = THREE.MathUtils.damp

// A polaroid as a thin card in 3D space. Hovering lifts it towards the
// viewer and straightens it; clicking calls onSelect.
export default function Polaroid3D({ item, position = [0, 0, 0], rotation = [0, 0, 0], width = 1, tape = true, onSelect, isDragging }) {
  const ref = useRef()
  const [map, setMap] = useState(null)
  const [hovered, setHovered] = useState(false)
  useCursor(hovered && !!onSelect)

  useEffect(() => {
    let alive = true
    getPolaroidTexture(item).then((t) => alive && setMap(t))
    return () => {
      alive = false
    }
  }, [item])

  useFrame((_, dt) => {
    const g = ref.current
    if (!g) return
    const on = hovered ? 1 : 0
    g.position.z = damp(g.position.z, on * 0.25, 8, dt)
    g.rotation.z = damp(g.rotation.z, rotation[2] * (1 - on), 8, dt)
    g.scale.setScalar(damp(g.scale.x, 1 + on * 0.04, 8, dt))
  })

  const h = width * CARD_ASPECT

  // The outer group holds the resting pose; the inner group is animated so
  // re-renders never reset it.
  return (
    <group position={position} rotation={[rotation[0], rotation[1], 0]}>
      <group
      ref={ref}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation()
        if (isDragging?.()) return
        onSelect?.()
      }}
    >
      <mesh castShadow>
        <boxGeometry args={[width, h, 0.012]} />
        {/* box faces: +x, -x, +y, -y, front, back */}
        <meshStandardMaterial attach="material-0" color={PAPER} roughness={0.9} />
        <meshStandardMaterial attach="material-1" color={PAPER} roughness={0.9} />
        <meshStandardMaterial attach="material-2" color={PAPER} roughness={0.9} />
        <meshStandardMaterial attach="material-3" color={PAPER} roughness={0.9} />
        {/* keyed so a fresh material (and shader) is built once the texture arrives */}
        <meshStandardMaterial key={map ? 'photo' : 'blank'} attach="material-4" map={map} color={map ? '#ffffff' : PAPER} roughness={0.75} />
        <meshStandardMaterial attach="material-5" color="#efeae0" roughness={0.95} />
      </mesh>
      {tape && (
        <mesh position={[0, h / 2 - 0.01, 0.008]} rotation={[0, 0, -0.04]}>
          <planeGeometry args={[width * 0.28, width * 0.085]} />
          <meshStandardMaterial color="#ded6c4" transparent opacity={0.8} roughness={1} />
        </mesh>
      )}
    </group>
    </group>
  )
}
