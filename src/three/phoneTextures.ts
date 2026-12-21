import * as THREE from 'three';
import {
  PHONE_NAV_TABS,
  SCREEN_H,
  SCREEN_W,
  type MobileGraphState,
  type PhoneGraphTab,
} from '../utils/androidAppState';
import {
  APP_BUNDLE_SEGMENTS,
  computeBuildTasks,
  sampleComputeLoad,
  sampleConfusionMatrix,
  sampleFpsSeries,
  sampleLayerLatencies,
  sampleMlTrainingCurves,
  sampleRocCurve,
} from '../utils/appSim';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/projects';
import type { DeviceFinishDef } from '../utils/mobileConfig';

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

/** Deterministic brushed metal roughness/bump map for anodized blue rails. */
export function createTitaniumBrushTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y++) {
    const n = Math.sin(y * 12.9898) * 43758.5453;
    const f = n - Math.floor(n);
    const v = Math.floor(110 + f * 36);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, size, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 4);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/**
 * Embossed brushed-metal "BKN" flagship rear logo badge texture (blue accent).
 * Mounted on the rear matte blue glass panel facing -Z so it reads left-to-right cleanly.
 */
export function createBkdLogoTexture(maxAnisotropy: number, accentHex: string): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  const metalGrad = ctx.createLinearGradient(0, 60, 0, 195);
  metalGrad.addColorStop(0, '#f8fbff');
  metalGrad.addColorStop(0.48, '#cbd9ec');
  metalGrad.addColorStop(0.78, '#e2edfc');
  metalGrad.addColorStop(1, '#93adc9');

  ctx.fillStyle = accentHex;
  roundRectPath(ctx, w / 2 - 42, h - 72, 84, 4, 2);
  ctx.fill();

  ctx.font = '800 108px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(0, 8, 22, 0.5)';
  ctx.fillText('BKN', w / 2 + 2, h / 2 - 3);

  ctx.fillStyle = metalGrad;
  ctx.fillText('BKN', w / 2, h / 2 - 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/** Subtle micro-engraved footer text for lower rear glass. */
export function createBkdFooterTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 512;
  const h = 96;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(191, 219, 254, 0.58)';
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('DESIGNED BY BKN · 5G', w / 2, h / 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/** Deep sapphire-blue Android logic board texture. */
export function createPcbTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 512;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#091a33';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(96, 165, 250, 0.36)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 28; i++) {
    const x = 28 + i * 16.5;
    ctx.beginPath();
    ctx.moveTo(x, 36);
    ctx.lineTo(x, 190 + (i % 6) * 34);
    ctx.lineTo(x + (i % 2 === 0 ? 16 : -16), 240 + (i % 6) * 34);
    ctx.lineTo(x + (i % 2 === 0 ? 16 : -16), h - 48);
    ctx.stroke();
  }

  for (let r = 0; r < 18; r++) {
    for (let c = 0; c < 10; c++) {
      if ((r * 7 + c * 3) % 5 !== 0) continue;
      ctx.fillStyle = '#1e3a5f';
      ctx.fillRect(42 + c * 42, 60 + r * 36, 12, 6);
      ctx.fillStyle = '#bfdbfe';
      ctx.fillRect(40 + c * 42, 60 + r * 36, 3, 6);
      ctx.fillRect(53 + c * 42, 60 + r * 36, 3, 6);
    }
  }

  ctx.strokeStyle = 'rgba(191, 219, 254, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(20, 20, w - 40, h - 40);
  ctx.strokeRect(52, 128, 210, 190);
  ctx.strokeRect(284, 104, 176, 230);

  ctx.fillStyle = '#60a5fa';
  for (let r = 0; r < 15; r++) {
    for (let c = 0; c < 8; c++) {
      if ((r + c) % 2 === 0) continue;
      ctx.beginPath();
      ctx.arc(46 + c * 58, 52 + r * 48, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.fillStyle = 'rgba(226, 238, 255, 0.78)';
  ctx.font = '600 17px "JetBrains Mono", monospace';
  ctx.fillText('BKN NPU · 4NM', 64, 114);
  ctx.fillText('LPDDR5X / UFS4', 292, 92);
  ctx.fillText('ANDROID BOARD · API 35', 52, h - 62);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/** Dual-cell flagship Android battery pack texture (blue palette). */
export function createBatteryTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 512;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0e192b';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#152540';
  ctx.fillRect(28, 28, w - 56, h - 56);
  ctx.fillStyle = 'rgba(147,197,253,0.12)';
  ctx.fillRect(w / 2 - 2, 28, 4, h - 56);

  ctx.strokeStyle = 'rgba(59, 130, 246, 0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, w - 72, h - 72);

  ctx.fillStyle = 'rgba(239,246,255,0.92)';
  ctx.font = '700 32px "Outfit", sans-serif';
  ctx.fillText('BKN Power Cell', 58, 128);

  ctx.fillStyle = 'rgba(147,197,253,0.86)';
  ctx.font = '500 24px "JetBrains Mono", monospace';
  ctx.fillText('5,050 mAh · 19.6 Wh', 58, 174);
  ctx.fillText('3.88 V  HIGH-RATE', 58, 214);

  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  roundRectPath(ctx, 58, 260, w - 116, 28, 8);
  ctx.fill();
  ctx.fillStyle = 'rgba(59, 130, 246, 0.78)';
  roundRectPath(ctx, 58, 260, (w - 116) * 0.86, 28, 8);
  ctx.fill();

  ctx.fillStyle = 'rgba(191,219,254,0.48)';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillText('45W FAST CHARGE · PULL ▲', 58, h - 68);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/** Subtle matte obsidian-espresso plinth texture with no glowing borders. */
export function createDockPlinthTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;

  const grad = ctx.createRadialGradient(cx, cx, 18, cx, cx, cx);
  grad.addColorStop(0, '#221c17');
  grad.addColorStop(0.68, '#1a1511');
  grad.addColorStop(1, '#17130f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/**
 * Live blue-only OLED screen renderer for Machine Learning & Android Build graph tools.
 */
export const PHONE_CYCLE_SECONDS = 3.8;

/** Single source of truth mapping phone animation time to the visible project index. */
export function getActivePhoneProjectIndex(elapsed: number): number {
  const total = PORTFOLIO_PROJECTS.length;
  const rawTime = Math.max(0, elapsed - 0.5);
  const cyclePos = (rawTime % (PHONE_CYCLE_SECONDS * total)) / PHONE_CYCLE_SECONDS;
  return Math.floor(cyclePos) % total;
}

export class PhoneScreenRenderer {
  public readonly canvas: HTMLCanvasElement;
  public readonly texture: THREE.CanvasTexture;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly w = SCREEN_W;
  private readonly h = SCREEN_H;
  private lastDrawAt = -999;

  private readonly previewImages = new Map<string, HTMLImageElement>();
  private readonly cycleSeconds = PHONE_CYCLE_SECONDS;

  constructor(maxAnisotropy: number, initialFinish: DeviceFinishDef, initialApp: MobileGraphState) {
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.w;
    this.canvas.height = this.h;
    this.ctx = this.canvas.getContext('2d')!;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = maxAnisotropy;
    this.texture.minFilter = THREE.LinearFilter;
    this.texture.magFilter = THREE.LinearFilter;
    this.draw(initialFinish, initialApp, 0.5);
  }

  // Load only the project preview currently shown on the phone. Other previews
  // are requested when their slide becomes active instead of downloading all at startup.
  private getOrLoadProjectImage(project: PortfolioProject): HTMLImageElement | null {
    if (typeof Image === 'undefined') return null;

    const existingImage = this.previewImages.get(project.id);
    if (existingImage) return existingImage;

    const image = new Image();
    image.decoding = 'async';
    image.onload = () => {
      this.lastDrawAt = -999; // redraw after the preview is ready
    };
    image.src = project.phonePreviewImage;
    this.previewImages.set(project.id, image);
    return image;
  }

  public update(
    finish: DeviceFinishDef,
    app: MobileGraphState,
    elapsed: number,
    isLowPowerDevice: boolean,
    force = false
  ): void {
    const interval = isLowPowerDevice ? 0.55 : 0.032;
    if (!force && elapsed - this.lastDrawAt < interval) return;
    this.lastDrawAt = elapsed;
    this.draw(finish, app, elapsed);
  }

  private wrapLines(text: string, maxWidth: number, maxLines: number): string[] {
    const { ctx } = this;
    const words = text.split(' ');
    const lines: string[] = [];
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
        if (lines.length === maxLines - 1) break;
      }
    }
    if (current && lines.length < maxLines) {
      const usedWords = lines.join(' ').split(' ').filter(Boolean).length;
      const remaining = words.slice(usedWords).join(' ');
      let last = remaining;
      while (last.length > 3 && ctx.measureText(`${last}...`).width > maxWidth && remaining !== last) {
        last = last.slice(0, -1).trim();
      }
      if (ctx.measureText(last).width > maxWidth) {
        while (last.length > 3 && ctx.measureText(`${last}...`).width > maxWidth) {
          last = last.slice(0, -1).trim();
        }
        last = `${last}...`;
      }
      lines.push(last);
    }
    return lines;
  }

  private drawProjectSlide(
    project: PortfolioProject,
    index: number,
    total: number,
    progress: number,
    alpha: number,
    offsetY = 0
  ): void {
    const { ctx, w } = this;
    const accent = project.tint;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(0, offsetY);

    // Subtle top ambient wash matching current project's brand color on pure AMOLED black
    const glow = ctx.createRadialGradient(w / 2, 260, 20, w / 2, 260, 340);
    glow.addColorStop(0, `${accent}36`);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, 620);

    // Header row: MY WORK + 01 / 05 counter
    ctx.fillStyle = 'rgba(240, 233, 221, 0.65)';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText('MY WORK', 30, 88);

    ctx.fillStyle = accent;
    ctx.textAlign = 'right';
    ctx.font = '700 14px "JetBrains Mono", monospace';
    ctx.fillText(`0${index + 1} / 0${total}`, w - 30, 88);
    ctx.textAlign = 'left';

    // Real preview / screenshot frame (y: 112..620)
    const fx = 28;
    const fy = 112;
    const fw = w - 56;
    const fh = 508;

    ctx.save();
    roundRectPath(ctx, fx, fy, fw, fh, 28);
    ctx.fillStyle = project.photoBg;
    ctx.fill();
    ctx.clip();

    const img = this.getOrLoadProjectImage(project);
    if (img && img.complete && img.naturalWidth > 0) {
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (project.phonePreviewFit === 'contain') {
        const pad = 10;
        const scale = Math.min((fw - pad * 2) / iw, (fh - pad * 2) / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        ctx.drawImage(img, fx + (fw - dw) / 2, fy + (fh - dh) / 2, dw, dh);
      } else {
        const scale = Math.max(fw / iw, fh / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        ctx.drawImage(img, fx + (fw - dw) / 2, fy + (fh - dh) / 2, dw, dh);
      }
    } else {
      // Fallback branded splash before image finishes loading
      ctx.fillStyle = `${accent}26`;
      ctx.fillRect(fx, fy, fw, fh);
      ctx.fillStyle = '#fbf7f2';
      ctx.font = '800 84px "Outfit", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(project.monogram, fx + fw / 2, fy + fh / 2);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
    }
    ctx.restore();

    // Subtle crisp edge around screenshot card
    ctx.strokeStyle = `${accent}66`;
    ctx.lineWidth = 2;
    roundRectPath(ctx, fx, fy, fw, fh, 28);
    ctx.stroke();

    // Category tag pill
    ctx.fillStyle = `${accent}28`;
    ctx.font = '700 13px "JetBrains Mono", monospace';
    const tagW = ctx.measureText(project.phoneTag).width + 26;
    roundRectPath(ctx, 28, 650, tagW, 30, 8);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.fillText(project.phoneTag, 41, 670);

    // Project Title (auto-fits cleanly for long names)
    ctx.fillStyle = '#fbf7f2';
    const titleSize = project.title.length > 16 ? 34 : 40;
    ctx.font = `700 ${titleSize}px "Outfit", sans-serif`;
    ctx.fillText(project.title, 28, 728);

    // Concise 2-line description
    ctx.fillStyle = 'rgba(240, 233, 221, 0.78)';
    ctx.font = '400 17px "DM Sans", sans-serif';
    const descLines = this.wrapLines(project.description, w - 56, 3);
    descLines.forEach((line, li) => {
      ctx.fillText(line, 28, 766 + li * 25);
    });

    // Clean tool boxes row
    let tx = 28;
    const ty = 860;
    ctx.font = '600 14px "JetBrains Mono", monospace';
    for (const tool of project.tools) {
      const label = tool === 'JavaScript' ? 'JS' : tool;
      const cw = ctx.measureText(label).width + 22;
      if (tx + cw > w - 28) break;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      roundRectPath(ctx, tx, ty, cw, 34, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = '#f5efe6';
      ctx.fillText(label, tx + 11, ty + 22);
      tx += cw + 8;
    }

    // Animated cycle progress bar
    const barY = 936;
    const barW = w - 56;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    roundRectPath(ctx, 28, barY, barW, 5, 2.5);
    ctx.fill();
    ctx.fillStyle = accent;
    roundRectPath(ctx, 28, barY, Math.max(8, barW * progress), 5, 2.5);
    ctx.fill();

    // 5 indicator dots below progress bar
    const dotGap = 24;
    const startX = w / 2 - ((total - 1) * dotGap) / 2;
    for (let i = 0; i < total; i++) {
      const active = i === index;
      ctx.fillStyle = active ? accent : 'rgba(255, 255, 255, 0.25)';
      if (active) {
        roundRectPath(ctx, startX + i * dotGap - 11, 968, 22, 8, 4);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(startX + i * dotGap, 972, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Subtle interactive hint beneath indicator dots
    ctx.fillStyle = 'rgba(240, 233, 221, 0.52)';
    ctx.font = '500 12.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('TAP TO OPEN LINK ↗', w / 2, 1006);
    ctx.textAlign = 'left';

    ctx.restore();
  }

  private draw(_finish: DeviceFinishDef, _app: MobileGraphState, elapsed: number): void {
    const { ctx, w, h } = this;
    const total = PORTFOLIO_PROJECTS.length;
    const rawTime = Math.max(0, elapsed - 0.5);
    const cyclePos = (rawTime % (this.cycleSeconds * total)) / this.cycleSeconds;
    const index = Math.floor(cyclePos) % total;
    const progress = cyclePos - Math.floor(cyclePos);
    const project = PORTFOLIO_PROJECTS[index];

    // Smooth easeOutCubic fade & gentle vertical settle between slides
    const enterWindow = 0.14;
    const exitWindow = 0.11;
    let alpha = 1;
    let offsetY = 0;
    if (progress < enterWindow) {
      const t = progress / enterWindow;
      const eased = 1 - Math.pow(1 - t, 3);
      alpha = eased;
      offsetY = (1 - eased) * 18;
    } else if (progress > 1 - exitWindow) {
      const t = (1 - progress) / exitWindow;
      alpha = Math.pow(t, 2);
      offsetY = -(1 - t) * 12;
    }

    ctx.save();
    roundRectPath(ctx, 0, 0, w, h, 50);
    ctx.clip();

    // True pure-black AMOLED display surface so every project color pops cleanly
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);

    this.drawProjectSlide(project, index, total, progress, alpha, offsetY);

    // Status bar + punch-hole front camera
    this.drawStatusBar(project.tint);

    // Subtle gesture indicator bar
    ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
    roundRectPath(ctx, w / 2 - 74, h - 24, 148, 6, 3);
    ctx.fill();

    ctx.restore();
    this.texture.needsUpdate = true;
  }

  private drawStatusBar(accentSky: string): void {
    const { ctx, w } = this;
    ctx.fillStyle = '#eff6ff';
    ctx.font = '600 18px "DM Sans", sans-serif';
    ctx.fillText('12:00', 34, 43);

    // Subtle live telemetry blue dot
    ctx.fillStyle = accentSky;
    ctx.beginPath();
    ctx.arc(92, 37, 4, 0, Math.PI * 2);
    ctx.fill();

    // Punch-hole camera lens
    ctx.fillStyle = '#02060d';
    ctx.beginPath();
    ctx.arc(w / 2, 36, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#10294a';
    ctx.beginPath();
    ctx.arc(w / 2 - 2, 34, 4, 0, Math.PI * 2);
    ctx.fill();

    // 5G + signal bars + battery
    ctx.fillStyle = '#dbeafe';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText('5G', 384, 42);
    for (let i = 0; i < 4; i++) {
      const bh = 6 + i * 3;
      ctx.fillStyle = '#dbeafe';
      ctx.fillRect(414 + i * 6, 42 - bh, 4, bh);
    }
    ctx.strokeStyle = 'rgba(219, 234, 254, 0.85)';
    ctx.lineWidth = 1.6;
    roundRectPath(ctx, 444, 29, 30, 15, 3);
    ctx.stroke();
    ctx.fillStyle = accentSky;
    ctx.fillRect(447, 32, 22, 9);
    ctx.fillStyle = '#dbeafe';
    ctx.fillRect(475, 33, 2.5, 7);
  }

  private drawScreenHeader(title: string, badge: string, accent: string): void {
    const { ctx, w } = this;
    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillText('BKN · ML & ANDROID LAB', 30, 92);

    ctx.fillStyle = '#f8fbff';
    ctx.font = '700 32px "Outfit", sans-serif';
    ctx.fillText(title, 30, 130);

    // Compact blue status badge
    ctx.fillStyle = 'rgba(59, 130, 246, 0.22)';
    roundRectPath(ctx, w - 134, 96, 104, 34, 17);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#dbeafe';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(badge, w - 82, 118);
    ctx.textAlign = 'left';
  }

  /** Default tab: Shows all 3 essential ML & Android Build graphs at a glance! */
  private drawOverviewTab(
    app: MobileGraphState,
    bluePrimary: string,
    blueBright: string,
    blueSky: string,
    blueIce: string,
    cardBg: string,
    cardBorder: string,
    elapsed: number
  ): void {
    const { ctx } = this;
    const mlPts = sampleMlTrainingCurves(app.epoch, elapsed, 18);
    const lastMl = mlPts[mlPts.length - 1];
    const layers = sampleLayerLatencies(elapsed);
    const totalLatency = layers.reduce((s, l) => s + l.ms, 0).toFixed(1);

    this.drawScreenHeader('Graph Tools', `EP ${app.epoch}`, blueBright);

    // --- Card 1: ML Training Loss & Accuracy Graph (y: 158..436) ---
    ctx.fillStyle = cardBg;
    roundRectPath(ctx, 26, 158, 460, 278, 26);
    ctx.fill();
    ctx.strokeStyle = cardBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText('ML TRAINING · LOSS & ACCURACY', 48, 192);
    ctx.fillStyle = blueSky;
    ctx.textAlign = 'right';
    ctx.fillText('OPEN ↗', 464, 192);
    ctx.textAlign = 'left';

    // Readout metrics
    ctx.fillStyle = '#f8fbff';
    ctx.font = '700 38px "Outfit", sans-serif';
    ctx.fillText(`${(lastMl.accuracy * 100).toFixed(1)}%`, 48, 238);
    ctx.fillStyle = blueBright;
    ctx.font = '500 14px "JetBrains Mono", monospace';
    ctx.fillText(`ACC`, 168, 236);

    ctx.fillStyle = '#dbeafe';
    ctx.font = '700 32px "Outfit", sans-serif';
    ctx.fillText(lastMl.loss.toFixed(3), 268, 238);
    ctx.fillStyle = blueIce;
    ctx.font = '500 14px "JetBrains Mono", monospace';
    ctx.fillText('LOSS', 362, 236);

    // Dual-line chart plot box
    this.drawDualMlPlot(48, 262, 416, 134, mlPts, bluePrimary, blueSky);

    ctx.fillStyle = 'rgba(147,197,253,0.7)';
    ctx.font = '500 12px "JetBrains Mono", monospace';
    ctx.fillText('— Accuracy (solid)', 48, 418);
    ctx.fillText('-- Loss (dashed)', 220, 418);

    // --- Card 2: TFLite On-Device Layer Latency Bars (y: 452..666) ---
    ctx.fillStyle = cardBg;
    roundRectPath(ctx, 26, 452, 460, 214, 26);
    ctx.fill();
    ctx.strokeStyle = cardBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText('TFLITE INT8 · LAYER LATENCY', 48, 486);
    ctx.fillStyle = '#f8fbff';
    ctx.textAlign = 'right';
    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillText(`${totalLatency} ms`, 464, 488);
    ctx.textAlign = 'left';

    const barStartX = 56;
    const barGap = 82;
    const barBaseY = 618;
    const maxBarH = 104;
    const rgbBarColors: ReadonlyArray<[string, string]> = [
      ['#fb7185', '#f43f5e'],
      ['#fbbf24', '#f59e0b'],
      ['#34d399', '#10b981'],
      ['#38bdf8', '#2563eb'],
      ['#c084fc', '#9333ea'],
    ];
    layers.forEach((item, idx) => {
      const bx = barStartX + idx * barGap;
      const bh = Math.max(12, item.ratio * maxBarH);
      // Track slot
      ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
      roundRectPath(ctx, bx, barBaseY - maxBarH, 48, maxBarH, 10);
      ctx.fill();
      // Vivid RGB bar gradient
      const [topC, botC] = rgbBarColors[idx % rgbBarColors.length];
      const bg = ctx.createLinearGradient(bx, barBaseY - bh, bx, barBaseY);
      bg.addColorStop(0, topC);
      bg.addColorStop(1, botC);
      ctx.fillStyle = bg;
      roundRectPath(ctx, bx, barBaseY - bh, 48, bh, 10);
      ctx.fill();

      ctx.fillStyle = '#e0f2fe';
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${item.ms.toFixed(1)}`, bx + 24, barBaseY - bh - 8);
      ctx.fillStyle = '#93c5fd';
      ctx.font = '600 13px "DM Sans", sans-serif';
      ctx.fillText(item.layer, bx + 24, barBaseY + 22);
    });
    ctx.textAlign = 'left';

    // --- Card 3: Android APK Size & Build Pipeline (y: 682..886) ---
    ctx.fillStyle = cardBg;
    roundRectPath(ctx, 26, 682, 460, 204, 26);
    ctx.fill();
    ctx.strokeStyle = cardBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText(`ANDROID BUILD #${app.buildNumber}`, 48, 716);
    ctx.fillStyle = '#dbeafe';
    ctx.textAlign = 'right';
    ctx.fillText(`${(app.lastBuildMs / 1000).toFixed(2)}s`, 464, 716);
    ctx.textAlign = 'left';

    // Stacked RGB APK bar
    const totalMb = APP_BUNDLE_SEGMENTS.reduce((s, b) => s + b.mb, 0);
    const segColors = ['#22d3ee', '#10b981', '#a855f7', '#f43f5e'];
    let sx = 48;
    const sw = 416;
    ctx.save();
    roundRectPath(ctx, sx, 738, sw, 26, 13);
    ctx.clip();
    APP_BUNDLE_SEGMENTS.forEach((seg, i) => {
      const wSeg = seg.ratio * sw;
      ctx.fillStyle = segColors[i % segColors.length];
      ctx.fillRect(sx, 738, wSeg + 1, 26);
      sx += wSeg;
    });
    ctx.restore();

    // Compact legend
    APP_BUNDLE_SEGMENTS.forEach((seg, i) => {
      const lx = 48 + i * 106;
      ctx.fillStyle = segColors[i % segColors.length];
      ctx.fillRect(lx, 782, 10, 10);
      ctx.fillStyle = '#bfdbfe';
      ctx.font = '500 13px "JetBrains Mono", monospace';
      ctx.fillText(seg.label, lx + 15, 792);
    });

    // Total size readout + quick Build APK button
    ctx.fillStyle = '#f8fbff';
    ctx.font = '700 32px "Outfit", sans-serif';
    ctx.fillText(`${totalMb.toFixed(1)} MB`, 48, 854);
    ctx.fillStyle = '#93c5fd';
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText('AAB RELEASE · R8', 176, 850);

    // Clickable blue Build APK button (x: 320, y: 818, w: 146, h: 52)
    const activePress = app.activeControlId === 'btn-quick-build' && elapsed < app.activeControlUntil;
    ctx.fillStyle = activePress ? blueSky : bluePrimary;
    roundRectPath(ctx, 320, 818, 146, 52, 26);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 16px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Build APK', 393, 850);
    ctx.textAlign = 'left';
  }

  /** Deep ML Graph tab: interactive Loss/Acc, ROC Curve, and 3x3 Confusion Matrix. */
  private drawMlTab(
    app: MobileGraphState,
    bluePrimary: string,
    blueBright: string,
    blueSky: string,
    blueIce: string,
    cardBg: string,
    cardBorder: string,
    elapsed: number
  ): void {
    const { ctx } = this;
    const mlPts = sampleMlTrainingCurves(app.epoch, elapsed, 22);
    const last = mlPts[mlPts.length - 1];
    const auc = Math.min(0.996, 0.942 + app.epoch * 0.0009);

    this.drawScreenHeader('ML Analytics', `EP ${app.epoch}`, blueBright);

    // 3 interactive chart switcher pills
    const pills: Array<{ id: 'loss' | 'roc' | 'matrix'; label: string; x: number }> = [
      { id: 'loss', label: 'Loss / Acc', x: 26 },
      { id: 'roc', label: 'ROC Curve', x: 184 },
      { id: 'matrix', label: 'Confusion', x: 342 },
    ];
    for (const p of pills) {
      const selected = app.mlChart === p.id;
      ctx.fillStyle = selected ? bluePrimary : 'rgba(13, 30, 56, 0.9)';
      roundRectPath(ctx, p.x, 158, 144, 50, 25);
      ctx.fill();
      ctx.strokeStyle = selected ? blueSky : cardBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = selected ? '#ffffff' : blueIce;
      ctx.font = '600 16px "DM Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(p.label, p.x + 72, 189);
    }
    ctx.textAlign = 'left';

    // Large Main Graph Container
    ctx.fillStyle = cardBg;
    roundRectPath(ctx, 26, 228, 460, 420, 28);
    ctx.fill();
    ctx.strokeStyle = cardBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    if (app.mlChart === 'loss') {
      ctx.fillStyle = '#93c5fd';
      ctx.font = '600 14px "JetBrains Mono", monospace';
      ctx.fillText('TRAINING CONVERGENCE · ADAMW', 50, 266);
      this.drawDualMlPlot(50, 294, 412, 296, mlPts, bluePrimary, blueSky);
      ctx.fillStyle = blueIce;
      ctx.font = '500 14px "JetBrains Mono", monospace';
      ctx.fillText(`Epoch 1`, 50, 622);
      ctx.textAlign = 'right';
      ctx.fillText(`Epoch ${app.epoch}`, 462, 622);
      ctx.textAlign = 'left';
    } else if (app.mlChart === 'roc') {
      ctx.fillStyle = '#93c5fd';
      ctx.font = '600 14px "JetBrains Mono", monospace';
      ctx.fillText(`RECEIVER OPERATING · AUC ${auc.toFixed(3)}`, 50, 266);
      const roc = sampleRocCurve(app.epoch, 20);
      const px = 64;
      const py = 300;
      const pw = 384;
      const ph = 290;

      // Grid lines
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.16)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const gy = py + (ph / 4) * i;
        ctx.beginPath();
        ctx.moveTo(px, gy);
        ctx.lineTo(px + pw, gy);
        ctx.stroke();
        const gx = px + (pw / 4) * i;
        ctx.beginPath();
        ctx.moveTo(gx, py);
        ctx.lineTo(gx, py + ph);
        ctx.stroke();
      }

      // Random diagonal dashed baseline
      ctx.setLineDash([8, 8]);
      ctx.strokeStyle = 'rgba(191, 219, 254, 0.42)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, py + ph);
      ctx.lineTo(px + pw, py);
      ctx.stroke();
      ctx.setLineDash([]);

      // Blue AUC fill area
      const areaGrad = ctx.createLinearGradient(0, py, 0, py + ph);
      areaGrad.addColorStop(0, 'rgba(56, 189, 248, 0.42)');
      areaGrad.addColorStop(1, 'rgba(59, 130, 246, 0.04)');
      ctx.fillStyle = areaGrad;
      ctx.beginPath();
      ctx.moveTo(px, py + ph);
      roc.forEach((pt) => ctx.lineTo(px + pt.fpr * pw, py + (1 - pt.tpr) * ph));
      ctx.lineTo(px + pw, py + ph);
      ctx.closePath();
      ctx.fill();

      // Solid blue ROC curve
      ctx.strokeStyle = blueSky;
      ctx.lineWidth = 4;
      ctx.beginPath();
      roc.forEach((pt, idx) => {
        const x = px + pt.fpr * pw;
        const y = py + (1 - pt.tpr) * ph;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      ctx.fillStyle = blueIce;
      ctx.font = '500 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('False Positive Rate →', px + pw / 2, py + ph + 32);
      ctx.textAlign = 'left';
    } else {
      ctx.fillStyle = '#93c5fd';
      ctx.font = '600 14px "JetBrains Mono", monospace';
      ctx.fillText('CONFUSION MATRIX · NORMALIZED', 50, 266);
      const matrix = sampleConfusionMatrix(app.epoch);
      const labels = ['Class A', 'Class B', 'Class C'];
      const cellW = 104;
      const cellH = 92;
      const startX = 114;
      const startY = 310;

      for (let r = 0; r < 3; r++) {
        ctx.fillStyle = blueIce;
        ctx.font = '600 14px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText(labels[r], startX - 14, startY + r * (cellH + 8) + cellH / 2 + 5);

        for (let c = 0; c < 3; c++) {
          const val = matrix[r][c];
          const cx = startX + c * (cellW + 8);
          const cy = startY + r * (cellH + 8);
          ctx.fillStyle = `rgba(59, 130, 246, ${(0.12 + val * 0.78).toFixed(2)})`;
          roundRectPath(ctx, cx, cy, cellW, cellH, 14);
          ctx.fill();
          ctx.strokeStyle = 'rgba(147, 197, 253, 0.28)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.fillStyle = '#f8fbff';
          ctx.font = '700 22px "Outfit", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`${Math.round(val * 100)}%`, cx + cellW / 2, cy + cellH / 2 + 7);
        }
      }
      ctx.fillStyle = blueIce;
      ctx.font = '600 13px "JetBrains Mono", monospace';
      for (let c = 0; c < 3; c++) {
        ctx.fillText(labels[c], startX + c * (cellW + 8) + cellW / 2, startY + 3 * (cellH + 8) + 18);
      }
      ctx.textAlign = 'left';
    }

    // Hyperparameter KPI row (3 blue cards)
    const kpis = [
      { k: 'ACC', v: `${(last.accuracy * 100).toFixed(1)}%` },
      { k: 'LOSS', v: last.loss.toFixed(3) },
      { k: 'QUANT', v: 'INT8' },
    ];
    kpis.forEach((item, i) => {
      const kx = 26 + i * 158;
      ctx.fillStyle = cardBg;
      roundRectPath(ctx, kx, 672, 144, 114, 22);
      ctx.fill();
      ctx.strokeStyle = cardBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#93c5fd';
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.fillText(item.k, kx + 18, 708);
      ctx.fillStyle = '#f8fbff';
      ctx.font = '700 28px "Outfit", sans-serif';
      ctx.fillText(item.v, kx + 18, 756);
    });

    // Clickable Step Epoch button
    const pressed = app.activeControlId === 'btn-step-epoch' && elapsed < app.activeControlUntil;
    ctx.fillStyle = pressed ? blueSky : bluePrimary;
    roundRectPath(ctx, 26, 814, 460, 66, 33);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 22px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`+ Train Epoch ${app.epoch + 1}`, 256, 855);
    ctx.textAlign = 'left';
  }

  /** Android Build tab: APK Size Breakdown & Gradle Task Waterfall Gantt Graph. */
  private drawBuildTab(
    app: MobileGraphState,
    bluePrimary: string,
    blueBright: string,
    blueSky: string,
    blueIce: string,
    cardBg: string,
    cardBorder: string
  ): void {
    const { ctx } = this;
    const tasks = computeBuildTasks(app.buildNumber);
    const totalMb = APP_BUNDLE_SEGMENTS.reduce((s, b) => s + b.mb, 0);

    this.drawScreenHeader('Build Graphs', `#${app.buildNumber}`, blueBright);

    // Card 1: APK Size Breakdown (y: 158..372)
    ctx.fillStyle = cardBg;
    roundRectPath(ctx, 26, 158, 460, 214, 26);
    ctx.fill();
    ctx.strokeStyle = cardBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText('APK / AAB SIZE BREAKDOWN', 48, 194);
    ctx.fillStyle = '#f8fbff';
    ctx.font = '700 22px "Outfit", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${totalMb.toFixed(1)} MB`, 464, 196);
    ctx.textAlign = 'left';

    const segColors = ['#22d3ee', '#10b981', '#a855f7', '#f43f5e'];
    let sx = 48;
    const sw = 416;
    ctx.save();
    roundRectPath(ctx, sx, 220, sw, 36, 18);
    ctx.clip();
    APP_BUNDLE_SEGMENTS.forEach((seg, i) => {
      const wSeg = seg.ratio * sw;
      ctx.fillStyle = segColors[i % segColors.length];
      ctx.fillRect(sx, 220, wSeg + 1, 36);
      sx += wSeg;
    });
    ctx.restore();

    APP_BUNDLE_SEGMENTS.forEach((seg, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const lx = 48 + col * 214;
      const ly = 286 + row * 40;
      ctx.fillStyle = segColors[i % segColors.length];
      roundRectPath(ctx, lx, ly - 10, 14, 14, 4);
      ctx.fill();
      ctx.fillStyle = '#f8fbff';
      ctx.font = '600 15px "DM Sans", sans-serif';
      ctx.fillText(seg.label, lx + 22, ly + 2);
      ctx.fillStyle = blueIce;
      ctx.font = '500 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${seg.mb.toFixed(1)}MB (${Math.round(seg.ratio * 100)}%)`, lx + 200, ly + 2);
      ctx.textAlign = 'left';
    });

    // Card 2: Gradle Task Waterfall Graph (y: 392..712)
    ctx.fillStyle = cardBg;
    roundRectPath(ctx, 26, 392, 460, 318, 26);
    ctx.fill();
    ctx.strokeStyle = cardBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText('GRADLE TASK WATERFALL', 48, 428);
    ctx.textAlign = 'right';
    ctx.fillStyle = blueSky;
    ctx.fillText(`${(app.lastBuildMs / 1000).toFixed(2)}s TOTAL`, 464, 428);
    ctx.textAlign = 'left';

    const trackX = 166;
    const trackW = 294;
    // Vertical grid guidelines
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const gx = trackX + (trackW / 4) * i;
      ctx.beginPath();
      ctx.moveTo(gx, 452);
      ctx.lineTo(gx, 680);
      ctx.stroke();
    }

    const taskPalette: ReadonlyArray<[string, string]> = [
      ['#22d3ee', '#0284c7'],
      ['#a855f7', '#6d28d9'],
      ['#34d399', '#059669'],
      ['#fbbf24', '#d97706'],
      ['#fb7185', '#e11d48'],
      ['#60a5fa', '#2563eb'],
    ];
    tasks.forEach((task, i) => {
      const ty = 468 + i * 37;
      ctx.fillStyle = '#dbeafe';
      ctx.font = '500 14px "JetBrains Mono", monospace';
      ctx.fillText(task.name, 46, ty + 14);

      const bx = trackX + task.startRatio * trackW;
      const bw = Math.max(24, task.widthRatio * trackW);
      const [c1, c2] = taskPalette[i % taskPalette.length];
      const barGrad = ctx.createLinearGradient(bx, ty, bx + bw, ty);
      barGrad.addColorStop(0, c1);
      barGrad.addColorStop(1, c2);
      ctx.fillStyle = barGrad;
      roundRectPath(ctx, bx, ty, bw, 20, 6);
      ctx.fill();

      ctx.fillStyle = '#f8fbff';
      ctx.font = '600 12px "JetBrains Mono", monospace';
      if (bw > 56) {
        ctx.fillText(`${task.ms}ms`, bx + 8, ty + 14);
      } else {
        ctx.fillText(`${task.ms}ms`, Math.min(420, bx - 44), ty + 14);
      }
    });

    // Build Cache Hit Bar (y: 728..796)
    ctx.fillStyle = cardBg;
    roundRectPath(ctx, 26, 728, 460, 68, 20);
    ctx.fill();
    ctx.strokeStyle = cardBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText('BUILD CACHE HIT RATE', 48, 756);
    ctx.fillStyle = '#f8fbff';
    ctx.textAlign = 'right';
    ctx.fillText('89%', 464, 756);
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(59, 130, 246, 0.18)';
    roundRectPath(ctx, 48, 768, 416, 12, 6);
    ctx.fill();
    ctx.fillStyle = blueSky;
    roundRectPath(ctx, 48, 768, 416 * 0.89, 12, 6);
    ctx.fill();

    // Run Gradle Build Button
    ctx.fillStyle = bluePrimary;
    roundRectPath(ctx, 26, 814, 460, 66, 33);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 22px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('▶ Run Gradle Build', 256, 855);
    ctx.textAlign = 'left';
  }

  /** Perf tab: 120 Hz Frame Pacing, NPU/GPU/CPU Bars, Heap Memory + Force GC. */
  private drawPerfTab(
    app: MobileGraphState,
    bluePrimary: string,
    blueBright: string,
    blueSky: string,
    blueIce: string,
    cardBg: string,
    cardBorder: string,
    elapsed: number
  ): void {
    const { ctx } = this;
    const fpsPts = sampleFpsSeries(elapsed, 26);
    const cur = fpsPts[fpsPts.length - 1];
    const loads = sampleComputeLoad(elapsed);

    this.drawScreenHeader('Profiler', `${cur.fps.toFixed(0)} FPS`, blueBright);

    // Card 1: 120 Hz Frame Time Graph (y: 158..436)
    ctx.fillStyle = cardBg;
    roundRectPath(ctx, 26, 158, 460, 278, 26);
    ctx.fill();
    ctx.strokeStyle = cardBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText('FRAME PACING · 120 HZ TARGET', 48, 194);
    ctx.fillStyle = '#f8fbff';
    ctx.font = '700 38px "Outfit", sans-serif';
    ctx.fillText(`${cur.frameMs.toFixed(2)} ms`, 48, 240);
    ctx.fillStyle = blueSky;
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText('BUDGET 8.33ms', 238, 236);

    const gx = 48;
    const gy = 266;
    const gw = 416;
    const gh = 144;
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.16)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 3; i++) {
      const ly = gy + (gh / 3) * i;
      ctx.beginPath();
      ctx.moveTo(gx, ly);
      ctx.lineTo(gx + gw, ly);
      ctx.stroke();
    }

    // Blue area under FPS frame curve
    const grad = ctx.createLinearGradient(0, gy, 0, gy + gh);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.36)');
    grad.addColorStop(1, 'rgba(59, 130, 246, 0.02)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(gx, gy + gh);
    fpsPts.forEach((pt, i) => {
      const x = gx + (i / (fpsPts.length - 1)) * gw;
      const norm = (pt.fps - 94) / 28;
      const y = gy + gh - Math.max(0.08, Math.min(0.95, norm)) * gh;
      ctx.lineTo(x, y);
    });
    ctx.lineTo(gx + gw, gy + gh);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = blueSky;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    fpsPts.forEach((pt, i) => {
      const x = gx + (i / (fpsPts.length - 1)) * gw;
      const norm = (pt.fps - 94) / 28;
      const y = gy + gh - Math.max(0.08, Math.min(0.95, norm)) * gh;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Card 2: NPU / GPU / CPU / DSP Utilization Bars (y: 456..718)
    ctx.fillStyle = cardBg;
    roundRectPath(ctx, 26, 456, 460, 260, 26);
    ctx.fill();
    ctx.strokeStyle = cardBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText('COMPUTE UTILIZATION · ON-DEVICE ML', 48, 494);

    const computeColors: ReadonlyArray<[string, string]> = [
      ['#c084fc', '#7c3aed'],
      ['#22d3ee', '#0284c7'],
      ['#34d399', '#059669'],
      ['#fbbf24', '#d97706'],
    ];
    loads.forEach((u, i) => {
      const bx = 66 + i * 102;
      const base = 666;
      const maxH = 136;
      const bh = (u.pct / 100) * maxH;
      ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
      roundRectPath(ctx, bx, base - maxH, 58, maxH, 12);
      ctx.fill();

      const [c1, c2] = computeColors[i % computeColors.length];
      const bg = ctx.createLinearGradient(bx, base - bh, bx, base);
      bg.addColorStop(0, c1);
      bg.addColorStop(1, c2);
      ctx.fillStyle = bg;
      roundRectPath(ctx, bx, base - bh, 58, bh, 12);
      ctx.fill();

      ctx.fillStyle = '#f8fbff';
      ctx.font = '700 16px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${u.pct}%`, bx + 29, base - bh - 10);
      ctx.fillStyle = blueIce;
      ctx.font = '600 15px "DM Sans", sans-serif';
      ctx.fillText(u.unit, bx + 29, base + 26);
    });
    ctx.textAlign = 'left';

    // Memory Heap Card + Force GC button (y: 740..872)
    ctx.fillStyle = cardBg;
    roundRectPath(ctx, 26, 740, 460, 132, 24);
    ctx.fill();
    ctx.strokeStyle = cardBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText('RAM / HEAP ALLOCATION', 48, 774);
    ctx.fillStyle = '#f8fbff';
    ctx.font = '700 34px "Outfit", sans-serif';
    ctx.fillText(`${app.heapMb} MB`, 48, 824);
    ctx.fillStyle = blueIce;
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText('LIMIT 512 MB', 48, 850);

    // Clickable Force GC Button (x: 292, y: 786, w: 194, h: 64)
    ctx.fillStyle = bluePrimary;
    roundRectPath(ctx, 292, 786, 174, 64, 32);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 19px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Force GC', 379, 825);
    ctx.textAlign = 'left';
  }

  /** Shared dual-line ML Training Accuracy (solid) & Loss (dashed) plot. */
  private drawDualMlPlot(
    x: number,
    y: number,
    w: number,
    h: number,
    pts: Array<{ loss: number; accuracy: number }>,
    bluePrimary: string,
    blueSky: string
  ): void {
    const { ctx } = this;
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.16)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 3; i++) {
      const gy = y + (h / 3) * i;
      ctx.beginPath();
      ctx.moveTo(x, gy);
      ctx.lineTo(x + w, gy);
      ctx.stroke();
    }

    // RGB area fill under Accuracy curve (cyan -> emerald -> transparent)
    const grad = ctx.createLinearGradient(0, y, 0, y + h);
    grad.addColorStop(0, 'rgba(34, 211, 238, 0.36)');
    grad.addColorStop(0.55, 'rgba(16, 185, 129, 0.14)');
    grad.addColorStop(1, 'rgba(16, 185, 129, 0.02)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    pts.forEach((pt, i) => {
      const px = x + (i / (pts.length - 1)) * w;
      const py = y + h - pt.accuracy * h;
      ctx.lineTo(px, py);
    });
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.fill();

    // Accuracy solid vibrant cyan-emerald curve
    const accGrad = ctx.createLinearGradient(x, 0, x + w, 0);
    accGrad.addColorStop(0, blueSky);
    accGrad.addColorStop(1, '#34d399');
    ctx.strokeStyle = accGrad;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    pts.forEach((pt, i) => {
      const px = x + (i / (pts.length - 1)) * w;
      const py = y + h - pt.accuracy * h;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    // Loss dashed vibrant magenta-red curve
    ctx.save();
    ctx.setLineDash([7, 6]);
    const lossGrad = ctx.createLinearGradient(x, 0, x + w, 0);
    lossGrad.addColorStop(0, '#f43f5e');
    lossGrad.addColorStop(1, '#fbbf24');
    ctx.strokeStyle = lossGrad;
    ctx.lineWidth = 3;
    ctx.beginPath();
    pts.forEach((pt, i) => {
      const px = x + (i / (pts.length - 1)) * w;
      const py = y + h - pt.loss * h;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.restore();
    void bluePrimary;
  }

  private drawBottomNav(activeTab: PhoneGraphTab, bluePrimary: string, blueBright: string): void {
    const { ctx, w } = this;
    ctx.fillStyle = 'rgba(4, 5, 8, 0.96)';
    ctx.fillRect(0, 938, w, 122);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.10)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 938);
    ctx.lineTo(w, 938);
    ctx.stroke();

    PHONE_NAV_TABS.forEach((tab, idx) => {
      const tx = 20 + idx * 118;
      const cx = tx + 59;
      const isActive = activeTab === tab.id;

      if (isActive) {
        ctx.fillStyle = 'rgba(59, 130, 246, 0.28)';
        roundRectPath(ctx, cx - 38, 952, 76, 34, 17);
        ctx.fill();
        ctx.strokeStyle = blueBright;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // Simple crisp vector glyph inside nav pill
      ctx.strokeStyle = isActive ? '#e0f2fe' : 'rgba(147, 197, 253, 0.56)';
      ctx.fillStyle = isActive ? '#e0f2fe' : 'rgba(147, 197, 253, 0.56)';
      ctx.lineWidth = 2.2;
      if (tab.id === 'graphs') {
        ctx.fillRect(cx - 10, 969, 4, 8);
        ctx.fillRect(cx - 2, 961, 4, 16);
        ctx.fillRect(cx + 6, 965, 4, 12);
      } else if (tab.id === 'ml') {
        ctx.beginPath();
        ctx.moveTo(cx - 11, 975);
        ctx.lineTo(cx - 3, 966);
        ctx.lineTo(cx + 3, 971);
        ctx.lineTo(cx + 11, 961);
        ctx.stroke();
      } else if (tab.id === 'build') {
        ctx.fillRect(cx - 11, 962, 16, 4);
        ctx.fillRect(cx - 7, 968, 18, 4);
        ctx.fillRect(cx - 2, 974, 12, 4);
      } else {
        ctx.beginPath();
        ctx.arc(cx, 969, 9, Math.PI * 0.85, Math.PI * 0.15, false);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, 969);
        ctx.lineTo(cx + 5, 963);
        ctx.stroke();
      }

      ctx.fillStyle = isActive ? bluePrimary === '#3b82f6' ? '#f8fbff' : blueBright : 'rgba(147, 197, 253, 0.65)';
      ctx.font = isActive ? '700 15px "DM Sans", sans-serif' : '500 15px "DM Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(tab.label, cx, 1009);
    });
    ctx.textAlign = 'left';
  }

  public dispose(): void {
    this.texture.dispose();
  }
}

/** Soft radial contact shadow under the sapphire anodized dock. */
export function createContactShadowTex(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 16, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(0, 6, 18, 0.72)');
  grad.addColorStop(0.55, 'rgba(0, 6, 18, 0.34)');
  grad.addColorStop(1, 'rgba(0, 6, 18, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
