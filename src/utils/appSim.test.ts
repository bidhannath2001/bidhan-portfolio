import assert from 'node:assert/strict';
import test from 'node:test';
import {
  APP_BUNDLE_SEGMENTS,
  computeBuildTasks,
  sampleAppChart,
  sampleComputeLoad,
  sampleConfusionMatrix,
  sampleFpsSeries,
  sampleLayerLatencies,
  sampleMlTrainingCurves,
  sampleRocCurve,
} from './appSim';

test('sampleFpsSeries returns bounded 120Hz frame pacing telemetry', () => {
  const s = sampleFpsSeries(12.4, 24);
  assert.equal(s.length, 24);
  for (const pt of s) {
    assert.ok(pt.fps >= 90 && pt.fps <= 120);
    assert.ok(pt.frameMs > 0 && pt.frameMs < 15);
  }
});

test('ML training curves converge cleanly with lower loss and higher accuracy at later epochs', () => {
  const early = sampleMlTrainingCurves(12, 1.0, 12);
  const late = sampleMlTrainingCurves(60, 1.0, 12);
  assert.ok(late[late.length - 1].loss < early[early.length - 1].loss);
  assert.ok(late[late.length - 1].accuracy > early[early.length - 1].accuracy);
});

test('ROC curve is monotonic and confusion matrix rows sum near 1.0', () => {
  const roc = sampleRocCurve(42, 16);
  assert.equal(roc[0].fpr, 0);
  assert.equal(roc[roc.length - 1].tpr, 1);
  for (let i = 1; i < roc.length; i++) {
    assert.ok(roc[i].tpr >= roc[i - 1].tpr);
  }
  const mat = sampleConfusionMatrix(42);
  assert.equal(mat.length, 3);
  for (const row of mat) {
    const sum = row.reduce((a, b) => a + b, 0);
    assert.ok(Math.abs(sum - 1.0) < 0.04);
  }
});

test('layer latencies, Gradle build waterfall, compute loads, and bundle segments are valid', () => {
  const totalRatio = APP_BUNDLE_SEGMENTS.reduce((sum, b) => sum + b.ratio, 0);
  assert.ok(Math.abs(totalRatio - 1.0) < 0.01);
  assert.equal(sampleLayerLatencies(2.0).length, 5);
  assert.equal(computeBuildTasks(128).length, 6);
  assert.equal(sampleComputeLoad(3.0).length, 4);
  assert.equal(sampleAppChart(3.2, 16).length, 16);
});
