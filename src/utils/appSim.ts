/**
 * Pure simulation helpers for live Machine Learning & Android App Build graph tools
 * displayed on the blue BKN mobile OLED screen.
 */

export interface FpsSample {
  t: number;
  fps: number;
  frameMs: number;
}

export interface BundleSegment {
  label: string;
  mb: number;
  ratio: number;
}

export interface MlTrainingPoint {
  epoch: number;
  loss: number;
  accuracy: number;
}

export interface RocPoint {
  fpr: number;
  tpr: number;
}

export interface LayerLatencyItem {
  layer: string;
  ms: number;
  ratio: number;
}

export interface BuildTaskItem {
  name: string;
  startRatio: number;
  widthRatio: number;
  ms: number;
}

export interface ComputeLoadItem {
  unit: string;
  pct: number;
}

/** Generates smooth realistic 120 Hz mobile frame-pacing samples over time. */
export function sampleFpsSeries(elapsed: number, count = 28): FpsSample[] {
  const samples: FpsSample[] = [];
  for (let i = 0; i < count; i++) {
    const t = elapsed - (count - 1 - i) * 0.18;
    const wave =
      Math.sin(t * 1.9) * 1.6 +
      Math.cos(t * 3.4 + i * 0.35) * 1.1;
    const dip = Math.sin(t * 0.85) > 0.92 ? -5.5 : 0;
    const fps = Math.max(96, Math.min(120, Math.round((118.2 + wave + dip) * 10) / 10));
    samples.push({
      t,
      fps,
      frameMs: Math.round((1000 / fps) * 100) / 100,
    });
  }
  return samples;
}

/** Smooth normalized activity sparkline points. */
export function sampleAppChart(elapsed: number, count = 18): number[] {
  const out: number[] = [];
  for (let i = 0; i < count; i++) {
    const x = i / (count - 1);
    const v =
      0.34 +
      x * 0.42 +
      Math.sin(x * Math.PI * 2.6 + elapsed * 1.2) * 0.11 +
      Math.cos(x * Math.PI * 4.2 - elapsed * 0.7) * 0.05;
    out.push(Math.max(0.08, Math.min(0.96, v)));
  }
  return out;
}

/** Realistic ML training Loss & Accuracy trajectory up to the current epoch. */
export function sampleMlTrainingCurves(
  currentEpoch: number,
  elapsed: number,
  points = 20
): MlTrainingPoint[] {
  const e = Math.max(10, currentEpoch);
  const out: MlTrainingPoint[] = [];
  for (let i = 0; i < points; i++) {
    const frac = i / (points - 1);
    const ep = Math.max(1, Math.round(1 + frac * (e - 1)));
    const decay = Math.exp(-ep * 0.072);
    const ripple = Math.sin(i * 1.35 + elapsed * 0.9) * 0.012 * decay;
    const loss = Math.max(0.04, Math.min(1.0, 0.08 + 0.86 * decay + ripple));
    const acc = Math.max(
      0.42,
      Math.min(0.992, 0.985 - 0.52 * decay + Math.cos(i * 1.15 - elapsed * 0.6) * 0.008 * decay)
    );
    out.push({
      epoch: ep,
      loss: Math.round(loss * 1000) / 1000,
      accuracy: Math.round(acc * 1000) / 1000,
    });
  }
  return out;
}

/** Monotonic ROC curve points approaching top-left as epochs increase. */
export function sampleRocCurve(currentEpoch: number, points = 16): RocPoint[] {
  const power = Math.min(9.5, 2.2 + currentEpoch * 0.11);
  const out: RocPoint[] = [];
  for (let i = 0; i < points; i++) {
    const fpr = i / (points - 1);
    const tpr = 1 - Math.pow(1 - fpr, power);
    out.push({
      fpr: Math.round(fpr * 1000) / 1000,
      tpr: Math.round(Math.min(1, Math.max(0, tpr)) * 1000) / 1000,
    });
  }
  return out;
}

/** Normalized 3x3 confusion matrix whose diagonal strengthens with training epochs. */
export function sampleConfusionMatrix(currentEpoch: number): number[][] {
  const diag = Math.min(0.96, 0.78 + currentEpoch * 0.0038);
  const off = (1 - diag) / 2;
  return [
    [round2(diag + 0.01), round2(off * 1.1), round2(Math.max(0.01, off * 0.9 - 0.01))],
    [round2(off * 0.85), round2(diag - 0.02), round2(off * 1.15 + 0.02)],
    [round2(off * 0.75), round2(off * 1.25), round2(diag)],
  ];
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** On-device TFLite / LiteRT inference latency per network block. */
export function sampleLayerLatencies(elapsed: number): LayerLatencyItem[] {
  const raw = [
    { layer: 'Stem', base: 1.8 },
    { layer: 'Conv', base: 3.4 },
    { layer: 'Attn', base: 2.9 },
    { layer: 'MLP', base: 2.1 },
    { layer: 'Head', base: 1.2 },
  ];
  const maxMs = 4.2;
  return raw.map((item, idx) => {
    const ms = Math.round((item.base + Math.sin(elapsed * 1.7 + idx * 0.9) * 0.14) * 10) / 10;
    return {
      layer: item.layer,
      ms,
      ratio: Math.min(1, Math.max(0.12, ms / maxMs)),
    };
  });
}

/** Gradle / Android build waterfall task durations & timeline offsets. */
export function computeBuildTasks(buildNumber: number): BuildTaskItem[] {
  const jitter = (seed: number) => ((buildNumber * 37 + seed * 19) % 70) - 35;
  const tasks = [
    { name: ':compileKt', start: 0.0, len: 0.34, baseMs: 360 },
    { name: ':kspCompose', start: 0.18, len: 0.28, baseMs: 280 },
    { name: ':quantizeML', start: 0.30, len: 0.30, baseMs: 310 },
    { name: ':dexBuilder', start: 0.56, len: 0.22, baseMs: 210 },
    { name: ':r8Minify', start: 0.72, len: 0.20, baseMs: 180 },
    { name: ':signApk', start: 0.89, len: 0.11, baseMs: 95 },
  ];
  return tasks.map((t, i) => ({
    name: t.name,
    startRatio: t.start,
    widthRatio: t.len,
    ms: Math.max(60, t.baseMs + jitter(i + 1)),
  }));
}

/** Live NPU / GPU / CPU / DSP compute utilization bars. */
export function sampleComputeLoad(elapsed: number): ComputeLoadItem[] {
  const wave = (phase: number, base: number, amp: number) =>
    Math.round(Math.max(18, Math.min(96, base + Math.sin(elapsed * 2.1 + phase) * amp)));
  return [
    { unit: 'NPU', pct: wave(0.0, 74, 14) },
    { unit: 'GPU', pct: wave(1.2, 62, 16) },
    { unit: 'CPU', pct: wave(2.4, 44, 12) },
    { unit: 'DSP', pct: wave(3.6, 51, 10) },
  ];
}

export const APP_BUNDLE_SEGMENTS: readonly BundleSegment[] = [
  { label: 'ML Model', mb: 4.4, ratio: 0.34 },
  { label: 'Compose', mb: 3.5, ratio: 0.27 },
  { label: 'Kotlin', mb: 2.9, ratio: 0.22 },
  { label: 'Assets', mb: 2.2, ratio: 0.17 },
] as const;

export const MOBILE_CODE_LINES: readonly string[] = [
  'import { Stack, Card, Chart } from "@ui/kit";',
  '',
  'export function PulseScreen() {',
  '  const stats = useLiveMetrics("120hz");',
  '  const theme = useDeviceFinish();',
  '',
  '  return (',
  '    <Stack gap={16} pad={20}>',
  '      <HeroHeader',
  '        title="Studio Build"',
  '        fps={stats.fps}',
  '      />',
  '      <Card elevation={2} blur={false}>',
  '        <Chart',
  '          data={stats.series}',
  '          accent={theme.accent}',
  '          spring="snappy"',
  '        />',
  '      </Card>',
  '      <ActionRow>',
  '        <Button variant="primary">',
  '          Deploy Preview',
  '        </Button>',
  '        <Button variant="ghost">',
  '          Inspect',
  '        </Button>',
  '      </ActionRow>',
  '    </Stack>',
  '  );',
  '}',
] as const;
