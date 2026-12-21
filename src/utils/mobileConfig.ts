export type AppModeId = 'graphs' | 'ml' | 'build' | 'perf';
export type DeviceFinishId = 'blue';
export type PhoneCameraId = 'hero' | 'rear';

export type PhonePartId =
  | 'screen'
  | 'pcb'
  | 'battery'
  | 'coil'
  | 'frame'
  | 'camera'
  | 'glassBack'
  | 'stand';

export interface DeviceFinishDef {
  id: DeviceFinishId;
  label: string;
  swatchHex: string;
  frameHex: string;
  frameRoughness: number;
  frameMetalness: number;
  backGlassHex: string;
  backGlassRoughness: number;
  accentHex: string;
  accentSoftHex: string;
  altAccentHex: string;
  screenBgHex: string;
}

export interface PhoneCameraDef {
  id: PhoneCameraId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export interface PartDetailInfo {
  title: string;
  subtitle: string;
  summary: string;
}

export const PHONE_CENTER_Y = 2.02;

/** Single blue flagship palette requested by the user. */
export const BLUE_FINISH: DeviceFinishDef = {
  id: 'blue',
  label: 'Sapphire Titanium',
  swatchHex: '#2563eb',
  frameHex: '#1c2430',
  frameRoughness: 0.22,
  frameMetalness: 0.94,
  backGlassHex: '#0d1522',
  backGlassRoughness: 0.56,
  accentHex: '#3b82f6',
  accentSoftHex: '#93c5fd',
  altAccentHex: '#38bdf8',
  screenBgHex: '#000000',
};

export const DEVICE_FINISHES: readonly DeviceFinishDef[] = [BLUE_FINISH] as const;

export const PHONE_CAMERAS: readonly PhoneCameraDef[] = [
  {
    id: 'hero',
    label: 'Hero',
    position: [1.38, 2.18, 5.42],
    target: [0, 1.98, 0],
  },
  {
    id: 'rear',
    label: 'Rear',
    position: [-1.85, 2.22, -5.48],
    target: [0, 1.96, 0],
  },
] as const;

export const PHONE_PART_DETAILS: Record<PhonePartId, PartDetailInfo> = {
  screen: {
    title: 'LTPO AMOLED Graph Display',
    subtitle: '120 Hz · Blue Telemetry Suite',
    summary:
      'Interactive Android touch panel running live ML training curves, ROC/confusion matrices, Gradle build waterfalls, and NPU profiler graphs.',
  },
  pcb: {
    title: 'Android NPU Logic Board',
    subtitle: 'ARM SoC · LPDDR5X · UFS 4.0',
    summary:
      'Sapphire-mask PCB with chamfered SoC heat spreader, copper vapor chamber strip, memory packages, and RF shields.',
  },
  battery: {
    title: 'Dual-Cell Li-Ion Pack',
    subtitle: '5,050 mAh · Flex Ribbon',
    summary:
      'Contoured flagship battery engineered for on-device ML training runs and sustained Android emulator testing.',
  },
  coil: {
    title: 'Qi2 Induction Coil',
    subtitle: 'Copper Winding · Magnet Ring',
    summary:
      'Concentric copper power coil paired with alignment magnets for wireless charging and developer dock accessories.',
  },
  frame: {
    title: 'Anodized Blue Rail',
    subtitle: 'CNC Frame · SIM Tray · USB-C',
    summary:
      'Flat-edge anodized ice-blue aluminum chassis with antenna breaks, side keys, bottom USB-C cavity, and speaker grilles.',
  },
  camera: {
    title: 'Quad-Optic Camera Bar',
    subtitle: '50MP Wide · 5× Periscope · Laser AF',
    summary:
      'Horizontal raised blue-anodized visor housing wide, ultrawide, rectangular periscope telephoto optics, laser AF, and LED flash.',
  },
  glassBack: {
    title: 'Sapphire Matte Glass Back',
    subtitle: 'BKN Edition · Gorilla-Class',
    summary:
      'Micro-etched deep blue rear glass featuring an embossed brushed-metal BKN logo and satin specular roll-off.',
  },
  stand: {
    title: 'Sapphire Desk Dock',
    subtitle: 'Weighted Anodized Plinth',
    summary:
      'Precision studio base ringed with subtle blue accent illumination keeping the phone framed for 360-degree inspection.',
  },
};

export function getDeviceFinish(): DeviceFinishDef {
  return BLUE_FINISH;
}

export function getPhoneCamera(id: PhoneCameraId): PhoneCameraDef {
  return PHONE_CAMERAS.find((c) => c.id === id) ?? PHONE_CAMERAS[0];
}

/**
 * Pure Z-offset calculation preserving strict monotonic front-to-back layer ordering.
 */
export function computeLayerZOffsets(explode: number): Record<
  'glassBack' | 'coil' | 'battery' | 'pcb' | 'frame' | 'screen' | 'frontGlass' | 'uiBase' | 'uiTop',
  number
> {
  const e = Math.min(1, Math.max(0, explode));
  return {
    glassBack: -0.115 - e * 1.18,
    coil: -0.078 - e * 0.84,
    battery: -0.032 - e * 0.50,
    pcb: -0.015 - e * 0.22,
    frame: 0,
    screen: 0.088 + e * 0.30,
    frontGlass: 0.106 + e * 0.52,
    uiBase: 0.14 + e * 0.72,
    uiTop: 0.18 + e * 0.98,
  };
}
