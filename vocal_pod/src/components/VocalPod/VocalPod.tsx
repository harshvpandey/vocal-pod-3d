import type { VocalPodProps } from './config'
import { PodShell } from './PodShell'
import { PodFurniture } from './PodFurniture'
import { PodDoor } from './PodDoor'

export function VocalPod({ variant = 'black', position = [0, 0, 0], rotation = [0, 0, 0], doorOpenAngle = 0 }: VocalPodProps) {
  return (
    <group position={position} rotation={rotation} dispose={null}>
      <PodShell variant={variant} />
      <PodFurniture />
      <PodDoor variant={variant} openAngle={doorOpenAngle} />
    </group>
  )
}
