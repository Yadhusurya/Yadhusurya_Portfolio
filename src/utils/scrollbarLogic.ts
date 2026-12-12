export interface ScrollbarMetricsInput {
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
  trackHeight: number;
  minThumbHeight?: number;
}

export interface ScrollbarMetrics {
  visible: boolean;
  thumbHeight: number;
  thumbTop: number;
  maxScrollTop: number;
  maxThumbTop: number;
  progressPercent: number;
}

export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

/**
 * Computes floating scrollbar thumb height and vertical offset.
 * Pure calculation decoupled from DOM so it stays deterministic and testable.
 */
export function computeScrollbarMetrics({
  scrollTop,
  scrollHeight,
  clientHeight,
  trackHeight,
  minThumbHeight = 44,
}: ScrollbarMetricsInput): ScrollbarMetrics {
  const maxScrollTop = Math.max(0, scrollHeight - clientHeight);
  if (maxScrollTop <= 2 || trackHeight <= 0 || clientHeight <= 0) {
    return {
      visible: false,
      thumbHeight: 0,
      thumbTop: 0,
      maxScrollTop: 0,
      maxThumbTop: 0,
      progressPercent: 0,
    };
  }

  const ratio = clientHeight / scrollHeight;
  const maxAllowedThumb = Math.max(minThumbHeight, trackHeight * 0.45);
  const rawThumbHeight = trackHeight * ratio;
  const thumbHeight = Math.round(
    clamp(rawThumbHeight, Math.min(minThumbHeight, trackHeight), maxAllowedThumb)
  );
  const maxThumbTop = Math.max(0, trackHeight - thumbHeight);
  const clampedScrollTop = clamp(scrollTop, 0, maxScrollTop);
  const progress = clampedScrollTop / maxScrollTop;
  const thumbTop = progress * maxThumbTop;

  return {
    visible: true,
    thumbHeight,
    thumbTop,
    maxScrollTop,
    maxThumbTop,
    progressPercent: Math.round(progress * 100),
  };
}

export interface DragScrollInput {
  startScrollTop: number;
  deltaY: number;
  maxScrollTop: number;
  maxThumbTop: number;
}

/**
 * Maps vertical pointer drag distance on the floating thumb to document scrollTop.
 */
export function computeScrollTopFromDrag({
  startScrollTop,
  deltaY,
  maxScrollTop,
  maxThumbTop,
}: DragScrollInput): number {
  if (maxScrollTop <= 0 || maxThumbTop <= 0) {
    return 0;
  }
  const scrollPerPixel = maxScrollTop / maxThumbTop;
  return clamp(startScrollTop + deltaY * scrollPerPixel, 0, maxScrollTop);
}

export interface TrackClickInput {
  clickY: number;
  thumbHeight: number;
  trackHeight: number;
  maxScrollTop: number;
}

/**
 * Maps a click along the transparent right-edge rail to a centered thumb scrollTop.
 */
export function computeScrollTopFromTrackClick({
  clickY,
  thumbHeight,
  trackHeight,
  maxScrollTop,
}: TrackClickInput): number {
  const maxThumbTop = Math.max(0, trackHeight - thumbHeight);
  if (maxScrollTop <= 0 || maxThumbTop <= 0) {
    return 0;
  }
  const targetThumbTop = clamp(clickY - thumbHeight / 2, 0, maxThumbTop);
  return (targetThumbTop / maxThumbTop) * maxScrollTop;
}
