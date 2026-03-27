import { RoundedBox } from '@react-three/drei'
import { POD_CONFIG } from './config'

export function PodFurniture() {
  const { boothWidth, boothDepth, wallThickness, tableWidth, tableDepth, tableHeight, benchDepth, benchHeight } = POD_CONFIG
  
  const innerW = boothWidth - wallThickness * 2
  const innerD = boothDepth - wallThickness * 2
  
  const woodMat = { color: '#b5855c', roughness: 0.3 }
  const cushionMat = { color: '#0f0f0f', roughness: 0.8 }

  return (
    <group>
      <RoundedBox 
        args={[tableWidth, 0.04, tableDepth]} 
        radius={0.01} 
        position={[-innerW / 2 + tableWidth / 2 + 0.04, tableHeight, 0]}
      >
        <meshStandardMaterial {...woodMat} />
      </RoundedBox>

      <RoundedBox 
        args={[0.25, 0.03, 0.15]} 
        radius={0.01} 
        position={[innerW / 2 - 0.15, tableHeight + 0.15, 0.1]}
      >
        <meshStandardMaterial {...woodMat} />
      </RoundedBox>

      <mesh position={[0, benchHeight / 2, -innerD / 2 + benchDepth / 2 + 0.04]}>
        <boxGeometry args={[innerW - 0.08, benchHeight, benchDepth]} />
        <meshStandardMaterial {...woodMat} />
      </mesh>

      <RoundedBox 
        args={[innerW - 0.1, 0.08, benchDepth - 0.02]} 
        radius={0.02} 
        position={[0, benchHeight + 0.04, -innerD / 2 + benchDepth / 2 + 0.04]}
      >
        <meshStandardMaterial {...cushionMat} />
      </RoundedBox>
      
      <mesh position={[-innerW / 2 + 0.041, tableHeight + 0.1, 0]}>
        <boxGeometry args={[0.01, 0.08, 0.15]} />
        <meshStandardMaterial color="#222" roughness={0.6} />
      </mesh>
    </group>
  )
}
