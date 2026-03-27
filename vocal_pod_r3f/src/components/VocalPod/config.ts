export const POD_CONFIG = {
  boothWidth: 1.2192,
  boothDepth: 1.0668,
  boothHeight: 2.2352,
  wallThickness: 0.06,
  
  doorWidth: 0.95,
  doorHeight: 2.05,
  glassPadding: 0.08,
  
  tableWidth: 0.65,
  tableDepth: 0.35,
  tableHeight: 0.75,
  
  benchDepth: 0.45,
  benchHeight: 0.45,

  variants: {
    black: '#1a1a1a',
    orange: '#e65c00',
    red: '#b30000',
  }
}

export type PodVariant = keyof typeof POD_CONFIG.variants;

export interface VocalPodProps {
  variant?: PodVariant;
  position?: [number, number, number];
  rotation?: [number, number, number];
  doorOpenAngle?: number; 
}
