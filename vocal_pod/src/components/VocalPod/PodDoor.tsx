import { RoundedBox } from '@react-three/drei'
import { POD_CONFIG, type PodVariant } from './config'

export function PodDoor({ variant, openAngle = 0 }: { variant: PodVariant, openAngle?: number }) {
  const { doorWidth, doorHeight, glassPadding, boothDepth, wallThickness } = POD_CONFIG
  
  const frameZ = boothDepth / 2 + wallThickness / 2
  const pivotX = -doorWidth / 2

  return (
    <group position={[pivotX, 0, frameZ]} rotation={[0, openAngle, 0]}>
      <group position={[-pivotX, doorHeight / 2 + wallThickness, 0]}>
        
        <mesh position={[-doorWidth / 2 + glassPadding / 2, 0, 0]}>
          <boxGeometry args={[glassPadding, doorHeight, 0.05]} />
          <meshStandardMaterial color={POD_CONFIG.variants[variant]} roughness={0.4} />
        </mesh>
        <mesh position={[doorWidth / 2 - glassPadding / 2, 0, 0]}>
          <boxGeometry args={[glassPadding, doorHeight, 0.05]} />
          <meshStandardMaterial color={POD_CONFIG.variants[variant]} roughness={0.4} />
        </mesh>
        <mesh position={[0, doorHeight / 2 - glassPadding / 2, 0]}>
          <boxGeometry args={[doorWidth - glassPadding * 2, glassPadding, 0.05]} />
          <meshStandardMaterial color={POD_CONFIG.variants[variant]} roughness={0.4} />
        </mesh>
        <mesh position={[0, -doorHeight / 2 + glassPadding / 2, 0]}>
          <boxGeometry args={[doorWidth - glassPadding * 2, glassPadding, 0.05]} />
          <meshStandardMaterial color={POD_CONFIG.variants[variant]} roughness={0.4} />
        </mesh>

        <RoundedBox args={[doorWidth - glassPadding * 2, doorHeight - glassPadding * 2, 0.02]} radius={0.01} position={[0, 0, 0]}>
          <meshPhysicalMaterial 
            color="#e1f5fe"
            transmission={0.95} 
            opacity={1} 
            metalness={0.1} 
            roughness={0.05} 
            ior={1.5} 
            thickness={0.02} 
          />
        </RoundedBox>

        <mesh position={[doorWidth / 2 - 0.08, 0, 0.04]}>
          <cylinderGeometry args={[0.015, 0.015, 0.25]} />
          <meshStandardMaterial color="#dddddd" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </group>
  )
}
