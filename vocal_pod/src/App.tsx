import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import { useState } from 'react'
import { VocalPod } from './components/VocalPod/VocalPod'
import type { PodVariant } from './components/VocalPod/config'

export default function App() {
  const [variant, setVariant] = useState<PodVariant>('black')
  const [doorOpen, setDoorOpen] = useState(false)

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#e0e0e0', position: 'relative' }}>
      
      <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10, display: 'flex', gap: '10px' }}>
        <button onClick={() => setVariant('black')}>Black</button>
        <button onClick={() => setVariant('orange')}>Orange</button>
        <button onClick={() => setVariant('red')}>Red</button>
        <button onClick={() => setDoorOpen(!doorOpen)}>Toggle Door</button>
      </div>

      <Canvas camera={{ position: [3, 2, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        
        <VocalPod 
          variant={variant} 
          doorOpenAngle={doorOpen ? 2 : 0} 
        />

        <ContactShadows resolution={1024} scale={10} blur={2} opacity={0.5} far={10} />
        
        <Environment preset="city" />
        
        <OrbitControls target={[0, 1.1, 0]} minPolarAngle={0} maxPolarAngle={Math.PI / 2 + 0.1} />
      </Canvas>
    </div>
  )
}
