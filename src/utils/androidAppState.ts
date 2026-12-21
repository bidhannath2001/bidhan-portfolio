/**
 * Pure interactive state and UV hit-testing for the BKN mobile phone's
 * Machine Learning & Android Build Graph Tools (blue-only theme).
 */

export type PhoneGraphTab = 'graphs' | 'ml' | 'build' | 'perf';
export type MlChartMode = 'loss' | 'roc' | 'matrix';

export interface MobileGraphState {
  tab: PhoneGraphTab;
  mlChart: MlChartMode;
  epoch: number;
  buildNumber: number;
  lastBuildMs: number;
  heapMb: number;
  toastText: string | null;
  toastUntil: number;
  activeControlId: string | null;
  activeControlUntil: number;
}

export interface ScreenActionRegion {
  id: string;
  action:
    | { type: 'tab'; tab: PhoneGraphTab }
    | { type: 'mlChart'; mode: MlChartMode }
    | { type: 'stepEpoch' }
    | { type: 'runBuild' }
    | { type: 'gcCollect' };
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

export const SCREEN_W = 512;
export const SCREEN_H = 1060;

export const PHONE_NAV_TABS: ReadonlyArray<{ id: PhoneGraphTab; label: string }> = [
  { id: 'graphs', label: 'Graphs' },
  { id: 'ml', label: 'ML' },
  { id: 'build', label: 'Build' },
  { id: 'perf', label: 'Perf' },
] as const;

export function createInitialGraphState(): MobileGraphState {
  return {
    tab: 'graphs',
    mlChart: 'loss',
    epoch: 42,
    buildNumber: 128,
    lastBuildMs: 1380,
    heapMb: 174,
    toastText: null,
    toastUntil: 0,
    activeControlId: null,
    activeControlUntil: 0,
  };
}

/**
 * Exact clickable regions matching PhoneScreenRenderer coordinates (512 x 1060).
 */
export function getScreenHitRegions(tab: PhoneGraphTab): ScreenActionRegion[] {
  const navRegions: ScreenActionRegion[] = PHONE_NAV_TABS.map((t, idx) => ({
    id: `nav-${t.id}`,
    action: { type: 'tab', tab: t.id },
    x: 20 + idx * 118,
    y: 940,
    w: 118,
    h: 82,
    label: t.label,
  }));

  if (tab === 'graphs') {
    return [
      { id: 'card-ml', action: { type: 'tab', tab: 'ml' }, x: 26, y: 158, w: 460, h: 278, label: 'Open ML Graphs' },
      { id: 'card-latency', action: { type: 'tab', tab: 'perf' }, x: 26, y: 452, w: 460, h: 214, label: 'Open Perf Graphs' },
      { id: 'btn-quick-build', action: { type: 'runBuild' }, x: 320, y: 818, w: 146, h: 52, label: 'Build APK' },
      { id: 'card-build', action: { type: 'tab', tab: 'build' }, x: 26, y: 682, w: 460, h: 204, label: 'Open Build Graphs' },
      ...navRegions,
    ];
  }

  if (tab === 'ml') {
    return [
      { id: 'ml-loss', action: { type: 'mlChart', mode: 'loss' }, x: 26, y: 158, w: 144, h: 50, label: 'Loss / Acc' },
      { id: 'ml-roc', action: { type: 'mlChart', mode: 'roc' }, x: 184, y: 158, w: 144, h: 50, label: 'ROC Curve' },
      { id: 'ml-matrix', action: { type: 'mlChart', mode: 'matrix' }, x: 342, y: 158, w: 144, h: 50, label: 'Confusion' },
      { id: 'btn-step-epoch', action: { type: 'stepEpoch' }, x: 26, y: 814, w: 460, h: 66, label: 'Train Next Epoch' },
      ...navRegions,
    ];
  }

  if (tab === 'build') {
    return [
      { id: 'btn-run-build', action: { type: 'runBuild' }, x: 26, y: 814, w: 460, h: 66, label: 'Run Gradle Build' },
      ...navRegions,
    ];
  }

  // perf tab
  return [
    { id: 'btn-gc', action: { type: 'gcCollect' }, x: 292, y: 786, w: 194, h: 64, label: 'Force GC' },
    ...navRegions,
  ];
}

export function hitTestScreenUV(
  tab: PhoneGraphTab,
  u: number,
  v: number
): ScreenActionRegion | null {
  if (u < 0 || u > 1 || v < 0 || v > 1) return null;
  const px = u * SCREEN_W;
  const py = (1 - v) * SCREEN_H;
  const regions = getScreenHitRegions(tab);
  for (const r of regions) {
    if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) {
      return r;
    }
  }
  return null;
}

export function applyScreenAction(
  prev: MobileGraphState,
  region: ScreenActionRegion,
  elapsed: number
): MobileGraphState {
  const next: MobileGraphState = {
    ...prev,
    activeControlId: region.id,
    activeControlUntil: elapsed + 0.35,
  };
  const act = region.action;
  switch (act.type) {
    case 'tab':
      next.tab = act.tab;
      break;
    case 'mlChart':
      next.mlChart = act.mode;
      break;
    case 'stepEpoch':
      next.epoch = prev.epoch + 1;
      next.toastText = `Epoch ${next.epoch} complete`;
      next.toastUntil = elapsed + 2.2;
      break;
    case 'runBuild':
      next.buildNumber = prev.buildNumber + 1;
      next.lastBuildMs = 1140 + ((prev.buildNumber * 73) % 440);
      next.toastText = `Build #${next.buildNumber} · ${(next.lastBuildMs / 1000).toFixed(2)}s`;
      next.toastUntil = elapsed + 2.6;
      break;
    case 'gcCollect':
      next.heapMb = prev.heapMb > 132 ? prev.heapMb - 32 : 186;
      next.toastText = `GC Complete · ${next.heapMb} MB`;
      next.toastUntil = elapsed + 2.2;
      break;
  }
  return next;
}
