import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeScrollbarMetrics,
  computeScrollTopFromDrag,
  computeScrollTopFromTrackClick,
} from './scrollbarLogic';

test('hides scrollbar when document does not overflow', () => {
  const metrics = computeScrollbarMetrics({
    scrollTop: 0,
    scrollHeight: 900,
    clientHeight: 900,
    trackHeight: 880,
  });
  assert.equal(metrics.visible, false);
  assert.equal(metrics.thumbHeight, 0);
});

test('computes proportional thumb size and top offset across scroll range', () => {
  const atTop = computeScrollbarMetrics({
    scrollTop: 0,
    scrollHeight: 4500,
    clientHeight: 900,
    trackHeight: 880,
  });
  assert.equal(atTop.visible, true);
  assert.equal(atTop.thumbTop, 0);
  assert.equal(atTop.progressPercent, 0);
  assert.ok(atTop.thumbHeight >= 44 && atTop.thumbHeight <= 400);

  const atHalf = computeScrollbarMetrics({
    scrollTop: 1800,
    scrollHeight: 4500,
    clientHeight: 900,
    trackHeight: 880,
  });
  assert.equal(atHalf.progressPercent, 50);
  assert.ok(Math.abs(atHalf.thumbTop - atHalf.maxThumbTop / 2) < 0.01);

  const atBottom = computeScrollbarMetrics({
    scrollTop: 3600,
    scrollHeight: 4500,
    clientHeight: 900,
    trackHeight: 880,
  });
  assert.equal(atBottom.progressPercent, 100);
  assert.ok(Math.abs(atBottom.thumbTop - atBottom.maxThumbTop) < 0.01);
});

test('enforces minimum thumb height on very long pages', () => {
  const metrics = computeScrollbarMetrics({
    scrollTop: 0,
    scrollHeight: 30000,
    clientHeight: 900,
    trackHeight: 880,
    minThumbHeight: 48,
  });
  assert.equal(metrics.visible, true);
  assert.equal(metrics.thumbHeight, 48);
});

test('maps pointer drag deltas to clamped scrollTop values', () => {
  assert.equal(
    computeScrollTopFromDrag({
      startScrollTop: 0,
      deltaY: 400,
      maxScrollTop: 3200,
      maxThumbTop: 800,
    }),
    1600
  );

  // Clamps above maxScrollTop
  assert.equal(
    computeScrollTopFromDrag({
      startScrollTop: 3000,
      deltaY: 500,
      maxScrollTop: 3200,
      maxThumbTop: 800,
    }),
    3200
  );

  // Clamps below 0
  assert.equal(
    computeScrollTopFromDrag({
      startScrollTop: 200,
      deltaY: -500,
      maxScrollTop: 3200,
      maxThumbTop: 800,
    }),
    0
  );
});

test('maps clicks on transparent rail to centered scroll position', () => {
  const topClick = computeScrollTopFromTrackClick({
    clickY: 10,
    thumbHeight: 80,
    trackHeight: 880,
    maxScrollTop: 3200,
  });
  assert.equal(topClick, 0);

  const midClick = computeScrollTopFromTrackClick({
    clickY: 440,
    thumbHeight: 80,
    trackHeight: 880,
    maxScrollTop: 3200,
  });
  assert.equal(midClick, 1600);

  const bottomClick = computeScrollTopFromTrackClick({
    clickY: 870,
    thumbHeight: 80,
    trackHeight: 880,
    maxScrollTop: 3200,
  });
  assert.equal(bottomClick, 3200);
});
