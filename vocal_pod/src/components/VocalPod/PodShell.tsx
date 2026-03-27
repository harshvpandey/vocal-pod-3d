import { RoundedBox } from '@react-three/drei'
import { POD_CONFIG, type PodVariant } from './config'

export function PodShell({ variant }: { variant: PodVariant }) {
  const { boothWidth, boothDepth, boothHeight, wallThickness } = POD_CONFIG
  const color = POD_CONFIG.variants[variant]
  
  const innerW = boothWidth - wallThickness * 2
  const innerD = boothDepth - wallThickness * 2
  const innerH = boothHeight - wallThickness * 2

  const extMat = { color, roughness: 0.4, metalness: 0.1 }
  const foamMat = { color: '#111', roughness: 0.9, metalness: 0 }
  
  return (
    <group position={[0, boothHeight / 2, 0]}>
      <RoundedBox args={[boothWidth, wallThickness, boothDepth]} radius={0.05} smoothness={4} position={[0, innerH / 2 + wallThickness / 2, 0]}>
        <meshStandardMaterial {...extMat} />
      </RoundedBox>

      <RoundedBox args={[boothWidth, wallThickness, boothDepth]} radius={0.02} smoothness={2} position={[0, -innerH / 2 - wallThickness / 2, 0]}>
        <meshStandardMaterial color="#222" roughness={0.8} />
      </RoundedBox>

      <mesh position={[0, 0, -innerD / 2 - wallThickness / 2]}>
        <boxGeometry args={[boothWidth, innerH, wallThickness]} />
        <meshStandardMaterial {...extMat} />
      </mesh>
      <mesh position={[0, 0, -innerD / 2 + 0.01]}>
        <boxGeometry args={[innerW, innerH, 0.04]} />
        <meshStandardMaterial {...foamMat} />
      </mesh>

      <mesh position={[-innerW / 2 - wallThickness / 2, 0, 0]}>
        <boxGeometry args={[wallThickness, innerH, boothDepth]} />
        <meshStandardMaterial {...extMat} />
      </mesh>
      <mesh position={[-innerW / 2 + 0.01, 0, 0]}>
        <boxGeometry args={[0.04, innerH, innerD]} />
        <meshStandardMaterial {...foamMat} />
      </mesh>

      <mesh position={[innerW / 2 + wallThickness / 2, 0, 0]}>
        <boxGeometry args={[wallThickness, innerH, boothDepth]} />
        <meshStandardMaterial {...extMat} />
      </mesh>
      <mesh position={[innerW / 2 - 0.01, 0, 0]}>
        <boxGeometry args={[0.04, innerH, innerD]} />
        <meshStandardMaterial {...foamMat} />
      </mesh>

      <mesh position={[0, innerH / 2 - 0.05, innerD / 2 + wallThickness / 2]}>
        <boxGeometry args={[boothWidth, 0.1, wallThickness]} />
        <meshStandardMaterial {...extMat} />
      </mesh>
      
      <mesh position={[0, innerH / 2 - 0.01, 0]}>
        <boxGeometry args={[0.6, 0.02, 0.4]} />
        <meshStandardMaterial color="#fff" emissive="#ffffff" emissiveIntensity={2} toneMapped={false} />
      </mesh>
    </group>
  )
}
