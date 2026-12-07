import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, PresentationControls } from '@react-three/drei'
import * as THREE from 'three'
import Polaroid3D from './Polaroid3D.jsx'

const deg = THREE.MathUtils.degToRad

// The camera drifts with the pointer, so the stack has real depth.
function Rig() {
  useFrame(({ camera, pointer }, dt) => {
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.5, 3, dt)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.35, 3, dt)
    camera.lookAt(0, 0, 0)
  })
  return null
}

const LAYOUT = [
  { position: [-0.85, 0.3, -0.25], spin: -10 },
  { position: [0.9, 0.5, -0.5], spin: 8 },
  { position: [0.05, -0.45, 0.35], spin: -4 },
]

// Three polaroids floating in space. Drag to turn the stack, hover to lift
// a photo, click to open the page it stands for.
export default function HeroScene({ items, onSelect }) {
  return (
    <Canvas
      className="scene3d"
      flat
      dpr={[1, 2]}
      shadows
      camera={{ position: [0, 0, 5.2], fov: 35 }}
      gl={{ alpha: true, antialias: true }}
      aria-label="Three polaroids floating in 3D. Drag to turn them, click one to open it."
    >
      <ambientLight intensity={1.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
      <PresentationControls global={false} snap polar={[-0.25, 0.25]} azimuth={[-0.6, 0.6]} speed={1.4}>
        {items.map((item, i) => {
          const { position, spin } = LAYOUT[i % LAYOUT.length]
          return (
            <Float key={i} speed={1.4} rotationIntensity={0.25} floatIntensity={0.5}>
              <Polaroid3D
                item={item}
                width={1.35}
                position={position}
                rotation={[0, deg(spin * 0.8), deg(item.tilt ?? spin * 0.4)]}
                onSelect={() => onSelect?.(i)}
              />
            </Float>
          )
        })}
      </PresentationControls>
      <ContactShadows position={[0, -1.55, 0]} opacity={0.22} scale={7} blur={2.6} far={3} />
      <Rig />
    </Canvas>
  )
}
