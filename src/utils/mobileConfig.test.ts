import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BLUE_FINISH,
  computeLayerZOffsets,
  DEVICE_FINISHES,
  getDeviceFinish,
  getPhoneCamera,
  PHONE_CAMERAS,
  PHONE_PART_DETAILS,
} from './mobileConfig';

test('DEVICE_FINISHES is locked exclusively to blue theme with matte-vs-metal contrast', () => {
  assert.equal(DEVICE_FINISHES.length, 1);
  assert.equal(DEVICE_FINISHES[0].id, 'blue');
  assert.equal(getDeviceFinish().id, 'blue');
  assert.ok(BLUE_FINISH.backGlassRoughness > BLUE_FINISH.frameRoughness);
  assert.ok(BLUE_FINISH.frameMetalness >= 0.85);
});

test('computeLayerZOffsets preserves strict monotonic back-to-front ordering', () => {
  for (const explode of [0, 0.25, 0.5, 1]) {
    const z = computeLayerZOffsets(explode);
    assert.ok(z.glassBack < z.coil);
    assert.ok(z.coil < z.battery);
    assert.ok(z.battery < z.pcb);
    assert.ok(z.pcb < z.frame);
    assert.ok(z.frame < z.screen);
    assert.ok(z.screen < z.frontGlass);
    assert.ok(z.frontGlass < z.uiBase);
    assert.ok(z.uiBase < z.uiTop);
  }
});

test('camera presets and part details cover blue BKN phone hardware', () => {
  assert.equal(getPhoneCamera('rear').id, 'rear');
  assert.ok(PHONE_CAMERAS.length >= 2);
  assert.ok(Object.keys(PHONE_PART_DETAILS).length >= 8);
});
