import * as THREE from 'three';
import type { MobileGraphState } from '../utils/androidAppState';
import {
  computeLayerZOffsets,
  PHONE_CENTER_Y,
  type DeviceFinishDef,
  type PhonePartId,
} from '../utils/mobileConfig';
import {
  createBatteryTexture,
  createBkdFooterTexture,
  createBkdLogoTexture,
  createContactShadowTex,
  createDockPlinthTexture,
  createPcbTexture,
  createTitaniumBrushTexture,
  PhoneScreenRenderer,
} from './phoneTextures';

const PHONE_W = 1.48;
const PHONE_H = 3.06;
const CORNER_R = 0.16; // Sleek crisp Android flagship corner radius

export interface MobileDeviceRig {
  root: THREE.Group;
  applyFinish: (finish: DeviceFinishDef) => void;
  update: (
    elapsed: number,
    delta: number,
    finish: DeviceFinishDef,
    appState: MobileGraphState,
    explodeTarget: number,
    isLowPowerDevice: boolean,
    forceScreen?: boolean
  ) => void;
  dispose: () => void;
}

function makeRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const hw = w / 2;
  const hh = h / 2;
  const rad = Math.min(r, hw, hh);
  const s = new THREE.Shape();
  s.moveTo(-hw + rad, -hh);
  s.lineTo(hw - rad, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + rad);
  s.lineTo(hw, hh - rad);
  s.quadraticCurveTo(hw, hh, hw - rad, hh);
  s.lineTo(-hw + rad, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - rad);
  s.lineTo(-hw, -hh + rad);
  s.quadraticCurveTo(-hw, -hh, -hw + rad, -hh);
  return s;
}

function makeRoundedRectPath(w: number, h: number, r: number): THREE.Path {
  const hw = w / 2;
  const hh = h / 2;
  const rad = Math.min(r, hw, hh);
  const p = new THREE.Path();
  p.moveTo(-hw + rad, -hh);
  p.lineTo(hw - rad, -hh);
  p.quadraticCurveTo(hw, -hh, hw, -hh + rad);
  p.lineTo(hw, hh - rad);
  p.quadraticCurveTo(hw, hh, hw - rad, hh);
  p.lineTo(-hw + rad, hh);
  p.quadraticCurveTo(-hw, hh, -hw, hh - rad);
  p.lineTo(-hw, -hh + rad);
  p.quadraticCurveTo(-hw, -hh, -hw + rad, -hh);
  return p;
}

function normalizePlanarUVs(geo: THREE.BufferGeometry, w: number, h: number): void {
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) + w / 2) / w;
    uv[i * 2 + 1] = (pos.getY(i) + h / 2) / h;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

function tagPart(obj: THREE.Object3D, partId: PhonePartId): void {
  obj.userData.partId = partId;
  obj.traverse((c) => {
    c.userData.partId = partId;
  });
}

export function buildMobileDevice(
  initialFinish: DeviceFinishDef,
  initialAppState: MobileGraphState,
  maxAnisotropy: number
): MobileDeviceRig {
  const root = new THREE.Group();
  root.name = 'AndroidDeveloperStudio';

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // Textures
  const screenRenderer = new PhoneScreenRenderer(maxAnisotropy, initialFinish, initialAppState);
  const brushTex = createTitaniumBrushTexture(maxAnisotropy);
  const pcbTex = createPcbTexture(maxAnisotropy);
  const batteryTex = createBatteryTexture(maxAnisotropy);
  const dockTex = createDockPlinthTexture(maxAnisotropy);
  const shadowTex = createContactShadowTex();
  let bkdLogoTex = createBkdLogoTexture(maxAnisotropy, initialFinish.accentHex);
  let bkdLogoAccent = initialFinish.accentHex;
  const bkdFooterTex = createBkdFooterTexture(maxAnisotropy);

  // Core PBR Materials
  const frameMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialFinish.frameHex),
      metalness: initialFinish.frameMetalness,
      roughness: initialFinish.frameRoughness,
      bumpMap: brushTex,
      bumpScale: 0.004,
    })
  );

  const backGlassMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialFinish.backGlassHex),
      metalness: 0.24,
      roughness: initialFinish.backGlassRoughness,
    })
  );

  const visorMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialFinish.frameHex).multiplyScalar(0.82),
      metalness: 0.9,
      roughness: 0.24,
      bumpMap: brushTex,
      bumpScale: 0.003,
    })
  );

  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x151b22,
      metalness: 0.82,
      roughness: 0.36,
    })
  );

  const lensGlassMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x040810,
      metalness: 0.92,
      roughness: 0.05,
    })
  );

  const accentMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#273140'),
      emissive: new THREE.Color('#101722'),
      emissiveIntensity: 0.12,
      metalness: 0.9,
      roughness: 0.24,
    })
  );

  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd08149,
      metalness: 0.92,
      roughness: 0.24,
    })
  );

  const goldMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xdab44b,
      metalness: 0.9,
      roughness: 0.28,
    })
  );

  const pcbMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: pcbTex,
      metalness: 0.22,
      roughness: 0.65,
    })
  );

  const batteryMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: batteryTex,
      metalness: 0.35,
      roughness: 0.48,
    })
  );

  const oledMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: screenRenderer.texture,
      toneMapped: false,
    })
  );

  const frontGlassMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x05080d,
      metalness: 0.0,
      roughness: 0.04,
      envMapIntensity: 0.18,
      transparent: true,
      opacity: 0.06,
      depthWrite: false,
    })
  );

  const bezelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x04060a,
      metalness: 0.2,
      roughness: 0.28,
    })
  );

  const uiCardMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0f2544,
      metalness: 0.18,
      roughness: 0.34,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
    })
  );

  const uiEdgeMat = trackMat(
    new THREE.LineBasicMaterial({
      color: 0x3b4859,
      transparent: true,
      opacity: 0.0,
    })
  );

  const dockTopMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: dockTex,
      metalness: 0.25,
      roughness: 0.74,
    })
  );

  // ---------------------------------------------------------------------------
  // 1. Minimalist Anodized Android Desk Dock (grounded flush on y = -0.26)
  // ---------------------------------------------------------------------------
  const standGroup = new THREE.Group();
  const standProfile = [
    new THREE.Vector2(0, -0.26),
    new THREE.Vector2(1.82, -0.26),
    new THREE.Vector2(1.86, -0.22),
    new THREE.Vector2(1.86, -0.10),
    new THREE.Vector2(1.74, -0.04),
    new THREE.Vector2(0, -0.04),
  ];
  const standBody = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(standProfile, 64)), darkMetalMat);
  standBody.receiveShadow = true;
  standBody.castShadow = true;
  standGroup.add(standBody);

  const standCapGeo = trackGeo(new THREE.CircleGeometry(1.72, 64));
  standCapGeo.rotateX(-Math.PI / 2);
  const standCap = new THREE.Mesh(standCapGeo, dockTopMat);
  standCap.position.y = -0.038;
  standCap.receiveShadow = true;
  standGroup.add(standCap);

  const dockRimGeo = trackGeo(new THREE.TorusGeometry(1.18, 0.008, 10, 96));
  dockRimGeo.rotateX(Math.PI / 2);
  const dockRim = new THREE.Mesh(dockRimGeo, darkMetalMat);
  dockRim.position.y = -0.036;
  standGroup.add(dockRim);

  const shadowPlaneGeo = trackGeo(new THREE.PlaneGeometry(5.2, 5.2));
  shadowPlaneGeo.rotateX(-Math.PI / 2);
  const shadowPlane = new THREE.Mesh(
    shadowPlaneGeo,
    trackMat(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      })
    )
  );
  shadowPlane.position.y = -0.258;
  standGroup.add(shadowPlane);

  tagPart(standGroup, 'stand');
  root.add(standGroup);

  // ---------------------------------------------------------------------------
  // 2. Floating Android Flagship Smartphone Pivot
  // ---------------------------------------------------------------------------
  const phonePivot = new THREE.Group();
  phonePivot.name = 'AndroidFlagshipDevice';
  phonePivot.position.set(0, PHONE_CENTER_Y, 0);
  phonePivot.rotation.set(-0.06, -0.14, 0);
  root.add(phonePivot);

  // --- Layer A: CNC Anodized Frame + Side Keys + SIM Tray + USB-C + Screws ---
  const frameGroup = new THREE.Group();
  const outerShape = makeRoundedRectShape(PHONE_W, PHONE_H, CORNER_R);
  outerShape.holes.push(makeRoundedRectPath(PHONE_W - 0.068, PHONE_H - 0.068, CORNER_R - 0.028));
  const frameGeo = trackGeo(
    new THREE.ExtrudeGeometry(outerShape, {
      depth: 0.148,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.008,
      bevelSegments: 5,
      curveSegments: 22,
    })
  );
  frameGeo.translate(0, 0, -0.074);
  const frameMesh = new THREE.Mesh(frameGeo, frameMat);
  frameMesh.castShadow = true;
  frameMesh.receiveShadow = true;
  frameGroup.add(frameMesh);

  // Internal mid-frame plate + 4 corner brass screw bosses
  const midPlateShape = makeRoundedRectShape(PHONE_W - 0.1, PHONE_H - 0.1, CORNER_R - 0.04);
  const midPlateGeo = trackGeo(
    new THREE.ExtrudeGeometry(midPlateShape, { depth: 0.032, bevelEnabled: false, curveSegments: 14 })
  );
  midPlateGeo.translate(0, 0, -0.016);
  frameGroup.add(new THREE.Mesh(midPlateGeo, darkMetalMat));

  const screwGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 12));
  screwGeo.rotateX(Math.PI / 2);
  for (const [sx, sy] of [
    [-0.58, 1.32], [0.58, 1.32],
    [-0.58, -1.32], [0.58, -1.32],
  ]) {
    const screw = new THREE.Mesh(screwGeo, goldMat);
    screw.position.set(sx, sy, -0.02);
    frameGroup.add(screw);
  }

  // Right-side Android layout: Power button above Volume rocker!
  const addKey = (x: number, y: number, h: number) => {
    const key = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.032, h, 0.056)), frameMat);
    key.position.set(x, y, 0);
    key.castShadow = true;
    frameGroup.add(key);
  };
  addKey(PHONE_W / 2 + 0.016, 0.72, 0.24); // Power button
  addKey(PHONE_W / 2 + 0.016, 0.24, 0.44); // Unified volume rocker

  // Flush antenna seam breaks
  const bandMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.65, metalness: 0.1 }));
  for (const [bx, by] of [
    [-PHONE_W / 2 - 0.008, 1.18],
    [PHONE_W / 2 + 0.008, 1.18],
    [-PHONE_W / 2 - 0.008, -1.18],
    [PHONE_W / 2 + 0.008, -1.18],
  ]) {
    const b = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.014, 0.022, 0.16)), bandMat);
    b.position.set(bx, by, 0);
    frameGroup.add(b);
  }

  // Top microphone + mmWave antenna cap
  const topMic = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.014, 0.014, 0.016, 10)), bezelMat);
  topMic.position.set(0.32, PHONE_H / 2 + 0.009, 0);
  const mmWave = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.012, 0.056)), bezelMat);
  mmWave.position.set(-0.26, PHONE_H / 2 + 0.008, 0);
  frameGroup.add(topMic, mmWave);

  // Bottom USB-C cavity + speaker slots + SIM card tray with pinhole
  const usbShell = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.015, 0.072)), bezelMat);
  usbShell.position.set(0, -PHONE_H / 2 - 0.008, 0);
  const usbTongue = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.16, 0.012, 0.016)), frameMat);
  usbTongue.position.set(0, -PHONE_H / 2 - 0.01, 0);
  const simTray = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.012, 0.048)), bandMat);
  simTray.position.set(-0.42, -PHONE_H / 2 - 0.008, 0);
  const simPin = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.009, 0.009, 0.016, 8)), bezelMat);
  simPin.position.set(-0.52, -PHONE_H / 2 - 0.009, 0);
  frameGroup.add(usbShell, usbTongue, simTray, simPin);

  const slotGeo = trackGeo(new THREE.BoxGeometry(0.05, 0.016, 0.036));
  for (let i = 0; i < 4; i++) {
    const slot = new THREE.Mesh(slotGeo, bezelMat);
    slot.position.set(0.24 + i * 0.075, -PHONE_H / 2 - 0.008, 0);
    frameGroup.add(slot);
  }

  tagPart(frameGroup, 'frame');
  phonePivot.add(frameGroup);

  // --- Layer B: Android Logic Board (PCB) + SoC + Copper Vapor Chamber ---
  const pcbGroup = new THREE.Group();
  const pcbMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.24, 1.12, 0.022)), pcbMat);
  pcbMesh.position.set(0, 0.72, 0);
  pcbGroup.add(pcbMesh);

  // ARM SoC heat spreader + LPDDR5X + UFS 4.0 + RF shield
  const socBase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.32, 0.03)), darkMetalMat);
  socBase.position.set(-0.22, 0.80, -0.022);
  const socCap = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.24, 0.016)), frameMat);
  socCap.position.set(-0.22, 0.80, -0.038);
  const memChip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.36, 0.024)), darkMetalMat);
  memChip.position.set(0.26, 0.84, -0.02);
  const rfShield = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.46, 0.26, 0.022)), frameMat);
  rfShield.position.set(0.18, 0.38, -0.02);
  // Real 3D copper vapor-chamber heatpipe strip routing heat from SoC downward
  const heatPipe = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 1.18, 0.018)), copperMat);
  heatPipe.position.set(-0.32, 0.16, -0.026);
  // Gold flex ribbon connector bridging PCB to battery
  const flexRibbon = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.28, 0.01)), goldMat);
  flexRibbon.position.set(0.06, 0.12, -0.028);
  pcbGroup.add(socBase, socCap, memChip, rfShield, heatPipe, flexRibbon);

  // Haptic linear resonant actuator at bottom
  const haptic = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.74, 0.26, 0.038)), darkMetalMat);
  haptic.position.set(-0.10, -1.16, 0);
  pcbGroup.add(haptic);

  tagPart(pcbGroup, 'pcb');
  phonePivot.add(pcbGroup);

  // --- Layer C: Dual-Cell 5,050 mAh Li-Ion Battery Pack ---
  const batteryGroup = new THREE.Group();
  const battMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.18, 1.32, 0.056)), batteryMat);
  battMesh.position.set(-0.01, -0.26, 0);
  batteryGroup.add(battMesh);
  tagPart(batteryGroup, 'battery');
  phonePivot.add(batteryGroup);

  // --- Layer D: Qi2 Copper Induction Coil & Magnet Ring ---
  const coilGroup = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const r = 0.25 + i * 0.03;
    const turn = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(r, 0.009, 8, 64)), copperMat);
    turn.position.set(0, -0.10, 0);
    coilGroup.add(turn);
  }
  const magRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.46, 0.018, 10, 64)), frameMat);
  magRing.position.set(0, -0.10, -0.008);
  const magBar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.05, 0.24, 0.018)), frameMat);
  magBar.position.set(0, -0.76, -0.008);
  coilGroup.add(magRing, magBar);
  tagPart(coilGroup, 'coil');
  phonePivot.add(coilGroup);

  // --- Layer E: Satin Matte Rear Glass + Signature Android Horizontal Quad-Optic Camera Bar ---
  const backGroup = new THREE.Group();
  const backShape = makeRoundedRectShape(PHONE_W - 0.072, PHONE_H - 0.072, CORNER_R - 0.025);
  const backGeo = trackGeo(
    new THREE.ExtrudeGeometry(backShape, {
      depth: 0.022,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.006,
      bevelSegments: 2,
      curveSegments: 16,
    })
  );
  backGeo.translate(0, 0, -0.011);
  const backMesh = new THREE.Mesh(backGeo, backGlassMat);
  backMesh.castShadow = true;
  backMesh.receiveShadow = true;
  backGroup.add(backMesh);

  // Embossed brushed-metal "BKN" flagship logo centered on rear matte glass
  const bkdLogoMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: bkdLogoTex,
      transparent: true,
      depthWrite: false,
    })
  );
  const bkdLogoGeo = trackGeo(new THREE.PlaneGeometry(0.68, 0.34));
  const bkdLogoMesh = new THREE.Mesh(bkdLogoGeo, bkdLogoMat);
  bkdLogoMesh.position.set(0, -0.06, -0.022);
  bkdLogoMesh.rotation.y = Math.PI; // Facing -Z so "BKN" reads left-to-right from rear camera
  backGroup.add(bkdLogoMesh);

  // Subtle micro-engraved footer text near bottom rear glass
  const bkdFooterMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: bkdFooterTex,
      transparent: true,
      depthWrite: false,
    })
  );
  const bkdFooterGeo = trackGeo(new THREE.PlaneGeometry(0.76, 0.14));
  const bkdFooterMesh = new THREE.Mesh(bkdFooterGeo, bkdFooterMat);
  bkdFooterMesh.position.set(0, -1.16, -0.022);
  bkdFooterMesh.rotation.y = Math.PI;
  backGroup.add(bkdFooterMesh);

  tagPart(backGroup, 'glassBack');

  // Signature Horizontal Raised Anodized Android Camera Visor Bar
  const camGroup = new THREE.Group();
  const visorShape = makeRoundedRectShape(1.26, 0.44, 0.18);
  const visorGeo = trackGeo(
    new THREE.ExtrudeGeometry(visorShape, {
      depth: 0.068,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.014,
      bevelSegments: 3,
      curveSegments: 18,
    })
  );
  visorGeo.translate(0, 0.94, -0.082);
  const visorMesh = new THREE.Mesh(visorGeo, visorMat);
  visorMesh.castShadow = true;
  camGroup.add(visorMesh);

  // Dark glass optical window inset inside visor
  const windowShape = makeRoundedRectShape(1.12, 0.30, 0.12);
  const windowGeo = trackGeo(new THREE.ShapeGeometry(windowShape, 20));
  windowGeo.rotateY(Math.PI);
  windowGeo.translate(0, 0.94, -0.099);
  camGroup.add(new THREE.Mesh(windowGeo, bezelMat));

  // Main 50MP Wide & Ultrawide circular optics
  const roundLens = (lx: number, r: number) => {
    const ring = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(r, r + 0.006, 0.026, 28)),
      frameMat
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(lx, 0.94, -0.098);

    const glass = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(r * 0.78, 24)), lensGlassMat);
    glass.rotation.y = Math.PI;
    glass.position.set(lx, 0.94, -0.112);

    const iris = new THREE.Mesh(
      trackGeo(new THREE.RingGeometry(r * 0.24, r * 0.36, 18)),
      trackMat(new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide }))
    );
    iris.rotation.y = Math.PI;
    iris.position.set(lx, 0.94, -0.113);

    camGroup.add(ring, glass, iris);
  };
  roundLens(0.36, 0.112); // 50MP Primary Wide
  roundLens(0.08, 0.094); // 48MP Ultrawide

  // Authentic rectangular 5x Periscope Telephoto Prism optic!
  const periOuter = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.18, 0.16, 0.026)), frameMat);
  periOuter.position.set(-0.20, 0.94, -0.098);
  const periGlass = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.135, 0.115, 0.014)), lensGlassMat);
  periGlass.position.set(-0.20, 0.94, -0.11);
  camGroup.add(periOuter, periGlass);

  // Dual LED flash pill + Laser Autofocus sensor on left side of visor
  const flashPill = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.044, 0.044, 0.012, 20)),
    trackMat(new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xfde68a, emissiveIntensity: 0.45, roughness: 0.2 }))
  );
  flashPill.rotation.x = Math.PI / 2;
  flashPill.position.set(-0.44, 0.99, -0.10);
  const laserAf = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.032, 0.032, 0.012, 16)), lensGlassMat);
  laserAf.rotation.x = Math.PI / 2;
  laserAf.position.set(-0.44, 0.89, -0.10);
  camGroup.add(flashPill, laserAf);

  tagPart(camGroup, 'camera');
  backGroup.add(camGroup);
  phonePivot.add(backGroup);

  // --- Layer F: Front LTPO AMOLED Display (exact UV tagged for direct clicking!) ---
  const screenGroup = new THREE.Group();
  const bezelShape = makeRoundedRectShape(PHONE_W - 0.056, PHONE_H - 0.056, CORNER_R - 0.022);
  const bezelMesh = new THREE.Mesh(trackGeo(new THREE.ShapeGeometry(bezelShape, 20)), bezelMat);
  bezelMesh.position.z = -0.002;
  screenGroup.add(bezelMesh);

  const oledW = PHONE_W - 0.125;
  const oledH = PHONE_H - 0.125;
  const oledShape = makeRoundedRectShape(oledW, oledH, CORNER_R - 0.045);
  const oledGeo = trackGeo(new THREE.ShapeGeometry(oledShape, 20));
  normalizePlanarUVs(oledGeo, oledW, oledH);
  const oledMesh = new THREE.Mesh(oledGeo, oledMat);
  oledMesh.position.z = 0.004;
  oledMesh.userData.isScreen = true;
  oledMesh.userData.partId = 'screen';
  screenGroup.add(oledMesh);

  bezelMesh.userData.partId = 'screen';
  phonePivot.add(screenGroup);

  // --- Layer G: Protective Front Glass Sheet ---
  const frontGlassShape = makeRoundedRectShape(PHONE_W - 0.058, PHONE_H - 0.058, CORNER_R - 0.024);
  const frontGlassMesh = new THREE.Mesh(trackGeo(new THREE.ShapeGeometry(frontGlassShape, 18)), frontGlassMat);
  frontGlassMesh.raycast = () => {}; // Let clicks pass cleanly through glass onto OLED screen UV!
  phonePivot.add(frontGlassMesh);

  // --- Layer H: Floating 3D Jetpack Compose Layer Stack ---
  const uiStackGroup = new THREE.Group();
  uiStackGroup.name = 'ComposeUILayers';

  const makeFloatingCard = (w: number, h: number, y: number, zLocal: number, r = 0.07) => {
    const g = new THREE.Group();
    const shape = makeRoundedRectShape(w, h, r);
    const fillMesh = new THREE.Mesh(trackGeo(new THREE.ShapeGeometry(shape, 16)), uiCardMat);
    fillMesh.position.set(0, y, zLocal);
    g.add(fillMesh);
    const edges = new THREE.LineLoop(
      trackGeo(new THREE.BufferGeometry().setFromPoints(shape.getPoints(20).map((p) => new THREE.Vector3(p.x, p.y, 0)))),
      uiEdgeMat
    );
    edges.position.set(0, y, zLocal + 0.002);
    g.add(edges);
    return g;
  };

  const navCard = makeFloatingCard(1.16, 0.26, 1.02, 0.0);
  const heroCard = makeFloatingCard(1.16, 0.78, 0.34, 0.08);
  for (let i = 0; i < 6; i++) {
    const bh = 0.14 + (i % 3 === 0 ? 0.24 : i * 0.06);
    const bar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.095, bh, 0.028)), accentMat);
    bar.position.set(-0.34 + i * 0.136, 0.10 + bh / 2, 0.105);
    heroCard.add(bar);
  }
  const controlsCard = makeFloatingCard(1.16, 0.44, -0.44, 0.04);
  for (let i = 0; i < 3; i++) {
    const pill = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.92, 0.07, 0.02)), i === 0 ? accentMat : frameMat);
    pill.position.set(0, -0.32 - i * 0.12, 0.06);
    controlsCard.add(pill);
  }
  const tabCard = makeFloatingCard(1.16, 0.22, -1.04, 0.0);
  for (let i = 0; i < 4; i++) {
    const dot = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 0.022, 16)),
      i === 0 ? accentMat : frameMat
    );
    dot.rotation.x = Math.PI / 2;
    dot.position.set(-0.36 + i * 0.24, -1.04, 0.02);
    tabCard.add(dot);
  }

  const railPts: THREE.Vector3[] = [];
  for (const [rx, ry] of [
    [-0.58, 1.14],
    [0.58, 1.14],
    [-0.58, -1.14],
    [0.58, -1.14],
  ]) {
    railPts.push(new THREE.Vector3(rx, ry, 0), new THREE.Vector3(rx, ry, -1));
  }
  const rails = new THREE.LineSegments(trackGeo(new THREE.BufferGeometry().setFromPoints(railPts)), uiEdgeMat);

  uiStackGroup.add(navCard, heroCard, controlsCard, tabCard, rails);
  tagPart(uiStackGroup, 'screen');
  phonePivot.add(uiStackGroup);

  let currentExplode = 0;
  let stackReveal = 0;

  const applyFinish = (finish: DeviceFinishDef) => {
    frameMat.color.set(finish.frameHex);
    frameMat.roughness = finish.frameRoughness;
    frameMat.metalness = finish.frameMetalness;
    backGlassMat.color.set(finish.backGlassHex);
    backGlassMat.roughness = finish.backGlassRoughness;
    visorMat.color.set(finish.frameHex).multiplyScalar(0.82);
    accentMat.color.set(finish.accentHex);
    accentMat.emissive.set(finish.accentHex);
    uiEdgeMat.color.set(finish.accentHex);
    if (bkdLogoAccent !== finish.accentHex) {
      const nextLogo = createBkdLogoTexture(maxAnisotropy, finish.accentHex);
      bkdLogoMat.map = nextLogo;
      bkdLogoMat.needsUpdate = true;
      bkdLogoTex.dispose();
      bkdLogoTex = nextLogo;
      bkdLogoAccent = finish.accentHex;
    }
  };

  const update = (
    elapsed: number,
    delta: number,
    finish: DeviceFinishDef,
    appState: MobileGraphState,
    explodeTarget: number,
    isLowPowerDevice: boolean,
    forceScreen = false
  ) => {
    const damp = isLowPowerDevice ? 1 : 1 - Math.exp(-delta * 6.5);
    currentExplode += (explodeTarget - currentExplode) * damp;
    const wantStack = currentExplode > 0.2 ? Math.min(1, (currentExplode - 0.15) * 1.4) : 0;
    stackReveal += (wantStack - stackReveal) * damp;

    phonePivot.position.y = PHONE_CENTER_Y + Math.sin(elapsed * 1.15) * 0.04;

    const z = computeLayerZOffsets(currentExplode);
    backGroup.position.z = z.glassBack;
    coilGroup.position.z = z.coil;
    batteryGroup.position.z = z.battery;
    pcbGroup.position.z = z.pcb;
    frameGroup.position.z = z.frame;
    screenGroup.position.z = z.screen;
    frontGlassMesh.position.z = z.frontGlass;

    uiStackGroup.visible = stackReveal > 0.02;
    if (uiStackGroup.visible) {
      const uiZ = z.uiBase + stackReveal * 0.34;
      uiStackGroup.position.z = uiZ;
      heroCard.position.z = 0.08 + stackReveal * 0.16;
      controlsCard.position.z = 0.04 + stackReveal * 0.08;
      uiCardMat.opacity = 0.15 + stackReveal * 0.72;
      uiEdgeMat.opacity = 0.0;
      rails.scale.z = Math.max(0.05, uiZ - z.screen);
    }

    screenRenderer.update(finish, appState, elapsed, isLowPowerDevice, forceScreen);
  };

  const dispose = () => {
    screenRenderer.dispose();
    brushTex.dispose();
    pcbTex.dispose();
    batteryTex.dispose();
    dockTex.dispose();
    shadowTex.dispose();
    bkdLogoTex.dispose();
    bkdFooterTex.dispose();
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
  };

  return { root, applyFinish, update, dispose };
}
