import assert from 'node:assert/strict';
import test from 'node:test';
import {
  applyScreenAction,
  createInitialGraphState,
  getScreenHitRegions,
  hitTestScreenUV,
  PHONE_NAV_TABS,
  SCREEN_H,
  SCREEN_W,
  type MobileGraphState,
} from './androidAppState';

test('all graph hit regions fit cleanly inside screen bounds across every tab', () => {
  for (const tab of PHONE_NAV_TABS) {
    const regions = getScreenHitRegions(tab.id);
    assert.ok(regions.length >= 4);
    for (const r of regions) {
      assert.ok(r.x >= 0 && r.y >= 0, `${tab.id}/${r.id} negative origin`);
      assert.ok(r.x + r.w <= SCREEN_W, `${tab.id}/${r.id} exceeds width`);
      assert.ok(r.y + r.h <= SCREEN_H, `${tab.id}/${r.id} exceeds height`);
    }
  }
});

test('navigating bottom tabs switches between Graphs, ML, Build, and Perf', () => {
  let state = createInitialGraphState();
  assert.equal(state.tab, 'graphs');
  for (const t of ['ml', 'build', 'perf', 'graphs'] as const) {
    const nav = getScreenHitRegions(state.tab).find((r) => r.id === `nav-${t}`)!;
    assert.ok(nav, `missing nav-${t}`);
    const u = (nav.x + nav.w / 2) / SCREEN_W;
    const v = 1 - (nav.y + nav.h / 2) / SCREEN_H;
    const hit = hitTestScreenUV(state.tab, u, v);
    assert.ok(hit && hit.id === `nav-${t}`);
    state = applyScreenAction(state, hit, 1.0);
    assert.equal(state.tab, t);
  }
});

test('ML chart switcher and Step Epoch action update training state', () => {
  let state: MobileGraphState = { ...createInitialGraphState(), tab: 'ml' };
  const roc = getScreenHitRegions('ml').find((r) => r.id === 'ml-roc')!;
  state = applyScreenAction(state, roc, 2.0);
  assert.equal(state.mlChart, 'roc');

  const matrix = getScreenHitRegions('ml').find((r) => r.id === 'ml-matrix')!;
  state = applyScreenAction(state, matrix, 2.2);
  assert.equal(state.mlChart, 'matrix');

  const step = getScreenHitRegions('ml').find((r) => r.id === 'btn-step-epoch')!;
  state = applyScreenAction(state, step, 2.5);
  assert.equal(state.epoch, 43);
  assert.ok(state.toastText?.includes('Epoch 43'));
});

test('Build and Force GC buttons update build number and heap MB', () => {
  let buildState: MobileGraphState = { ...createInitialGraphState(), tab: 'build' };
  const runBuild = getScreenHitRegions('build').find((r) => r.id === 'btn-run-build')!;
  buildState = applyScreenAction(buildState, runBuild, 3.0);
  assert.equal(buildState.buildNumber, 129);
  assert.ok(buildState.toastText?.includes('Build #129'));

  let perfState: MobileGraphState = { ...createInitialGraphState(), tab: 'perf' };
  const gc = getScreenHitRegions('perf').find((r) => r.id === 'btn-gc')!;
  perfState = applyScreenAction(perfState, gc, 3.2);
  assert.equal(perfState.heapMb, 142);
});
