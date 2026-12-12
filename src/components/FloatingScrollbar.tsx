import { useCallback, useEffect, useRef, useState } from 'react';
import {
  computeScrollbarMetrics,
  computeScrollTopFromDrag,
  computeScrollTopFromTrackClick,
} from '../utils/scrollbarLogic';

interface FloatingScrollbarProps {
  hidden?: boolean;
}

/**
 * Fully transparent-track floating pill scrollbar.
 * Renders ONLY the translucent glass scroll thumb floating directly over the live background
 * with zero grey track bar or gutter.
 */
export default function FloatingScrollbar({ hidden = false }: FloatingScrollbarProps) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const metricsRef = useRef({
    visible: false,
    thumbHeight: 56,
    thumbTop: 0,
    maxScrollTop: 0,
    maxThumbTop: 0,
    progressPercent: 0,
  });
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startY: number;
    startScrollTop: number;
  }>({
    active: false,
    pointerId: -1,
    startY: 0,
    startScrollTop: 0,
  });

  const [isVisible, setIsVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const syncThumb = useCallback(() => {
    const rail = railRef.current;
    const thumb = thumbRef.current;
    const docEl = document.documentElement;
    const trackHeight = rail ? rail.clientHeight : Math.max(0, window.innerHeight - 16);

    const next = computeScrollbarMetrics({
      scrollTop: window.scrollY || docEl.scrollTop || 0,
      scrollHeight: docEl.scrollHeight,
      clientHeight: window.innerHeight,
      trackHeight,
      minThumbHeight: 48,
    });

    const visibilityChanged = next.visible !== metricsRef.current.visible;
    metricsRef.current = next;

    if (thumb) {
      thumb.style.height = `${next.thumbHeight}px`;
      thumb.style.transform = `translate3d(0, ${next.thumbTop}px, 0)`;
    }
    if (rail) {
      rail.setAttribute('aria-valuenow', String(next.progressPercent));
    }
    if (visibilityChanged) {
      setIsVisible(next.visible);
    }
  }, []);

  const scheduleSync = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      syncThumb();
    });
  }, [syncThumb]);

  useEffect(() => {
    syncThumb();

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(scheduleSync);
      observer.observe(document.documentElement);
      if (document.body) {
        observer.observe(document.body);
      }
    }

    return () => {
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      observer?.disconnect();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [scheduleSync, syncThumb]);

  const handleThumbPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();

    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startY: event.clientY,
      startScrollTop: window.scrollY || document.documentElement.scrollTop || 0,
    };
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleThumbPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || event.pointerId !== dragRef.current.pointerId) {
      return;
    }
    const { maxScrollTop, maxThumbTop } = metricsRef.current;
    const nextScrollTop = computeScrollTopFromDrag({
      startScrollTop: dragRef.current.startScrollTop,
      deltaY: event.clientY - dragRef.current.startY,
      maxScrollTop,
      maxThumbTop,
    });
    window.scrollTo({ top: nextScrollTop, behavior: 'auto' });
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || event.pointerId !== dragRef.current.pointerId) {
      return;
    }
    dragRef.current.active = false;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleRailPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.target === thumbRef.current) return;
    const rail = railRef.current;
    if (!rail) return;

    const rect = rail.getBoundingClientRect();
    const clickY = event.clientY - rect.top;
    const { thumbHeight, maxScrollTop } = metricsRef.current;
    const targetTop = computeScrollTopFromTrackClick({
      clickY,
      thumbHeight,
      trackHeight: rect.height,
      maxScrollTop,
    });
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  return (
    <div
      ref={railRef}
      role="scrollbar"
      aria-label="Page scroll indicator"
      aria-controls="main-content"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      data-testid="floating-scrollbar-rail"
      onPointerDown={handleRailPointerDown}
      className={`group fixed bottom-2 right-1 top-2 z-[45] w-3.5 select-none bg-transparent transition-opacity duration-200 ${
        hidden || !isVisible ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div
        ref={thumbRef}
        data-testid="floating-scrollbar-thumb"
        onPointerDown={handleThumbPointerDown}
        onPointerMove={handleThumbPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`mx-auto touch-none rounded-full border backdrop-blur-md transition-[width,background-color,border-color,box-shadow] duration-150 will-change-transform ${
          isDragging
            ? 'w-[7px] cursor-grabbing border-[#FF5266]/65 bg-[#EF233C]/70 shadow-[0_0_14px_rgba(239,35,60,0.45)]'
            : 'w-[5px] cursor-grab border-white/15 bg-white/30 shadow-[0_2px_10px_rgba(0,0,0,0.45)] group-hover:w-[7px] group-hover:border-white/25 group-hover:bg-white/45'
        }`}
      />
    </div>
  );
}
