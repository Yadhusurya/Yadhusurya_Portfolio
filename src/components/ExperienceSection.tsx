import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Cpu,
  PieChart,
  Sparkles,
  X,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import {
  EXPERIENCE_AND_WORKSHOPS,
  type ExperienceItem,
} from '../data/resumeData';
import {
  computeCylinderToGridTransform,
  computeFitCardHeight,
  computeScrollTrackProgress,
  type CylinderGridLayout,
} from '../utils/portfolioLogic';

function getNotificationIcon(id: string) {
  switch (id) {
    case 'technocovai':
      return BarChart3;
    case 'placemantra':
      return Briefcase;
    case 'workshop-powerbi':
      return PieChart;
    case 'workshop-ros':
      return Cpu;
    case 'workshop-genai':
    default:
      return Sparkles;
  }
}

interface CylinderExperienceCardProps {
  item: ExperienceItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  layout: CylinderGridLayout;
  isSelected: boolean;
  onSelect: (item: ExperienceItem) => void;
}

function CylinderExperienceCard({
  item,
  index,
  total,
  progress,
  layout,
  isSelected,
  onSelect,
}: CylinderExperienceCardProps) {
  const Icon = getNotificationIcon(item.id);
  const isCompact = layout.cardHeight < 250;

  const transform = useTransform(progress, (p) => {
    const s = computeCylinderToGridTransform(index, total, p, layout);
    const orbitBoost = 1 + 0.18 * (1 - s.unfoldProgress);
    const finalScale = s.scale * orbitBoost;
    return `perspective(1760px) translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, ${s.z.toFixed(1)}px) rotateY(${s.rotateY.toFixed(2)}deg) scale(${finalScale.toFixed(3)})`;
  });

  const opacity = useTransform(progress, (p) => {
    const s = computeCylinderToGridTransform(index, total, p, layout);
    return s.opacity;
  });

  const zIndex = useTransform(progress, (p) => {
    const s = computeCylinderToGridTransform(index, total, p, layout);
    return isSelected ? s.zIndex + 200 : s.zIndex;
  });

  const pointerEvents = useTransform(progress, (p) => {
    const s = computeCylinderToGridTransform(index, total, p, layout);
    return s.opacity > 0.12 ? 'auto' : 'none';
  });

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        marginLeft: -layout.cardWidth / 2,
        marginTop: -layout.cardHeight / 2,
        width: layout.cardWidth,
        height: layout.cardHeight,
        transform,
        opacity,
        zIndex,
        pointerEvents,
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
      }}
      className={`group overflow-hidden rounded-[30px] transition-colors duration-300 will-change-transform ${
        isSelected ? 'ios-notification-glass-active' : 'ios-notification-glass'
      }`}
    >
      {/* Subtle smoked-glass top specular edge */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent ${
          isSelected ? 'via-[#EF233C]/55' : 'via-white/20 group-hover:via-[#EF233C]/45'
        } to-transparent`}
      />

      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`View details for ${item.role} at ${item.organization}`}
        onClick={() => onSelect(item)}
        className={`relative z-10 flex h-full w-full flex-col justify-between text-left focus-visible:outline-none ${
          isCompact ? 'p-4 lg:p-5' : 'p-5 lg:p-6'
        }`}
      >
        {/* Top section: icon + org + title + clean highlight */}
        <div className="min-w-0">
          <div className="flex w-full items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={`ios-gloss-icon flex shrink-0 items-center justify-center text-[#FF4D63] ${
                  isCompact
                    ? 'h-10 w-10 rounded-[13px]'
                    : 'h-12 w-12 rounded-[15px]'
                } ${isSelected ? 'border-[#EF233C]/50' : ''}`}
              >
                <Icon
                  className={isCompact ? 'h-4 w-4' : 'h-5 w-5'}
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0">
                <span className="block font-mono text-[11px] font-semibold tracking-wider text-zinc-400 tabular-nums lg:text-xs">
                  {item.index} · {item.kind}
                </span>
                <p className="truncate text-xs font-medium text-zinc-200 lg:text-sm">
                  {item.organization}
                  <span aria-hidden="true" className="text-zinc-600">
                    {' '}
                    ·{' '}
                  </span>
                  <span className="text-zinc-400">{item.location}</span>
                </p>
              </div>
            </div>

            <span
              className={`ios-gloss-chevron inline-flex shrink-0 items-center justify-center rounded-full text-zinc-300 transition-colors duration-300 group-hover:border-[#EF233C]/55 group-hover:text-white ${
                isCompact ? 'h-8 w-8' : 'h-9 w-9'
              }`}
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <h3
            className={`font-display font-bold leading-snug tracking-tight text-white transition-colors group-hover:text-[#FF5266] ${
              isCompact
                ? 'mt-2.5 text-base lg:text-lg'
                : 'mt-3.5 text-lg lg:text-xl'
            }`}
          >
            {item.role}
          </h3>

          <p
            className={`leading-relaxed font-medium text-[#FF6B7F] ${
              isCompact ? 'mt-1.5 text-xs' : 'mt-2 text-xs lg:text-sm'
            }`}
          >
            {item.highlight}
          </p>
        </div>

        {/* Clean footer cue */}
        <div
          className={`flex w-full items-center justify-between border-t border-white/[0.08] ${
            isCompact ? 'mt-2 pt-2' : 'mt-3 pt-2.5'
          }`}
        >
          <span className="text-[11px] font-medium text-zinc-400">
            {item.certificateUrl ? 'Includes certificate' : 'Full overview'}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-200 transition-colors group-hover:text-[#FF5266]">
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </button>
    </motion.div>
  );
}

export default function ExperienceSection() {
  const [selectedItem, setSelectedItem] = useState<ExperienceItem | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageWidth, setStageWidth] = useState<number>(1380);
  const [stickyHeight, setStickyHeight] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.max(460, window.innerHeight - 80) : 820
  );
  const [headerHeight, setHeaderHeight] = useState<number>(152);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  useEffect(() => {
    if (typeof ResizeObserver === 'undefined') return;

    const updateDimensions = () => {
      if (stageRef.current && stageRef.current.clientWidth > 0) {
        setStageWidth(stageRef.current.clientWidth);
      }
      if (stickyRef.current && stickyRef.current.clientHeight > 0) {
        setStickyHeight(stickyRef.current.clientHeight);
      }
      if (headerRef.current && headerRef.current.offsetHeight > 0) {
        setHeaderHeight(headerRef.current.offsetHeight);
      }
    };

    updateDimensions();
    const observer = new ResizeObserver(updateDimensions);
    if (stageRef.current) observer.observe(stageRef.current);
    if (stickyRef.current) observer.observe(stickyRef.current);
    if (headerRef.current) observer.observe(headerRef.current);
    window.addEventListener('resize', updateDimensions, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);

  const scrollYProgress = useMotionValue(0);

  useEffect(() => {
    const updateProgress = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      scrollYProgress.set(
        computeScrollTrackProgress(rect.top, el.offsetHeight, window.innerHeight)
      );
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    const bodyObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateProgress)
        : null;
    if (bodyObserver && document.body) {
      bodyObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      bodyObserver?.disconnect();
    };
  }, [scrollYProgress]);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.25,
  });

  const layout = useMemo<CylinderGridLayout>(() => {
    const cols = stageWidth >= 1024 ? 3 : 2;
    const rows = Math.ceil(EXPERIENCE_AND_WORKSHOPS.length / cols);
    const gapX = stageWidth >= 1536 ? 26 : stageWidth >= 1280 ? 22 : 18;
    const gapY =
      stickyHeight < 640
        ? 12
        : stickyHeight < 740
          ? 16
          : stageWidth >= 1536
            ? 24
            : 20;
    const maxCardWidth = cols === 3 ? 780 : 620;
    const cardWidth = Math.min(
      maxCardWidth,
      Math.max(320, Math.floor((stageWidth - gapX * (cols - 1)) / cols))
    );
    const desiredCardHeight =
      stageWidth >= 1700 ? 312 : stageWidth >= 1280 ? 282 : 256;
    const cardHeight = computeFitCardHeight(
      desiredCardHeight,
      stickyHeight,
      headerHeight,
      rows,
      gapY,
      196,
      64
    );
    const radius = Math.min(820, Math.max(340, Math.round(stageWidth * 0.4)));

    return {
      cols,
      cardWidth,
      cardHeight,
      gapX,
      gapY,
      radius,
    };
  }, [stageWidth, stickyHeight, headerHeight]);

  const stageHeight =
    layout.cols === 3
      ? layout.cardHeight * 2 + layout.gapY + 16
      : layout.cardHeight * 3 + layout.gapY * 2 + 16;

  const SelectedIcon = selectedItem ? getNotificationIcon(selectedItem.id) : null;

  const popupModal =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {selectedItem && SelectedIcon && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="experience-modal-title"
                data-testid="experience-detail-popup"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedItem(null)}
                className="fixed inset-0 z-[60] flex items-center justify-center bg-black/78 p-4 backdrop-blur-md sm:p-6"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(event) => event.stopPropagation()}
                  data-testid="experience-popup-card"
                  className="ios-notification-glass-active relative flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-[28px] shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
                >
                  {/* Specular crimson top edge */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#EF233C]/65 to-transparent"
                  />

                  <div
                    data-testid="experience-popup-scroll"
                    className="card-scrollbar relative z-10 my-4 mr-2.5 min-h-0 flex-1 overflow-y-auto py-2 pl-6 pr-3.5 sm:my-5 sm:mr-3 sm:py-2 sm:pl-7 sm:pr-4"
                  >
                    {/* Header row */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div className="ios-gloss-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] border-[#EF233C]/40 text-[#FF4D63]">
                          <SelectedIcon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <span className="block font-mono text-xs font-semibold tracking-wider text-zinc-400 tabular-nums">
                            {selectedItem.index} · {selectedItem.kind}
                          </span>
                          <p className="mt-0.5 text-sm font-semibold text-zinc-200">
                            {selectedItem.organization}
                          </p>
                          <p className="text-xs text-zinc-400">
                            {selectedItem.location}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-label="Close experience details"
                        onClick={() => setSelectedItem(null)}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/70 text-zinc-200 transition-colors hover:border-[#EF233C] hover:bg-[#EF233C] hover:text-white"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Title & highlight */}
                    <h3
                      id="experience-modal-title"
                      className="mt-5 font-display text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl"
                    >
                      {selectedItem.role}
                    </h3>

                    <p className="mt-2 text-sm font-semibold leading-relaxed text-[#FF6B7F]">
                      {selectedItem.highlight}
                    </p>

                    {/* Full details bullets */}
                    <ul className="mt-4 space-y-3 border-t border-white/12 pt-4">
                      {selectedItem.details.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-200"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#EF233C]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Footer actions */}
                    <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(null)}
                        className="min-h-[40px] rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
                      >
                        Close
                      </button>
                      {selectedItem.certificateUrl && (
                        <a
                          href={selectedItem.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${selectedItem.role} certificate in a new tab`}
                          className="ios-gloss-icon inline-flex min-h-[40px] items-center gap-1.5 rounded-[13px] px-4 py-2 text-xs font-semibold text-[#FF4D63] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EF233C]/55 hover:text-[#FF6B7F]"
                        >
                          <span>View Certificate</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <section id="experience" className="relative z-10 scroll-mt-20 py-20 sm:py-28">
      {/* Desktop: Scroll-driven 3D Cylindrical Carousel -> Unfolding Centered 3+2 Grid */}
      <div
        ref={trackRef}
        data-testid="experience-cylinder-track"
        className="relative hidden md:block md:h-[235vh]"
      >
        <div
          ref={stickyRef}
          className="sticky top-20 flex h-[calc(100vh-5rem)] flex-col justify-center overflow-x-clip py-3"
        >
          <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-8 lg:px-10 xl:px-12">
            <div ref={headerRef} className="text-center">
              <p className="text-xs font-semibold tracking-[0.24em] text-[#FF3B52] uppercase lg:text-sm">
                Industry Internships &amp; Intensive Training
              </p>
              <h2 className="mt-2 font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                EXPERIENC<span className="text-[#EF233C]">E</span>
              </h2>
              <p className="mx-auto mt-2.5 max-w-4xl text-sm leading-relaxed text-zinc-400 lg:text-base">
                Two hands-on Data Analytics internships and three intensive
                engineering workshops spanning Power BI, ROS robotics, and
                Generative AI.
              </p>
            </div>

            {/* 3D Cylindrical Stage (flat compositing + per-card perspective prevents Z-buffer slicing) */}
            <div
              ref={stageRef}
              data-testid="experience-cylinder-stage"
              style={{
                height: stageHeight,
              }}
              className="relative mt-5 w-full select-none"
            >
              <div className="relative h-full w-full">
                {EXPERIENCE_AND_WORKSHOPS.map((item, idx) => (
                  <CylinderExperienceCard
                    key={item.id}
                    item={item}
                    index={idx}
                    total={EXPERIENCE_AND_WORKSHOPS.length}
                    progress={smoothProgress}
                    layout={layout}
                    isSelected={selectedItem?.id === item.id}
                    onSelect={setSelectedItem}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile fallback: Smoked-black glossy cards opening the same compact popup */}
      <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-8 md:hidden">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#FF3B52] uppercase">
            Industry Internships &amp; Intensive Training
          </p>
          <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-white">
            EXPERIENC<span className="text-[#EF233C]">E</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Two hands-on Data Analytics internships and three intensive engineering
            workshops spanning Power BI, ROS robotics, and Generative AI.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {EXPERIENCE_AND_WORKSHOPS.map((item) => {
            const isSelected = selectedItem?.id === item.id;
            const Icon = getNotificationIcon(item.id);
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-[28px] transition-all duration-300 ${
                  isSelected
                    ? 'ios-notification-glass-active'
                    : 'ios-notification-glass'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent ${
                    isSelected ? 'via-[#EF233C]/50' : 'via-white/20'
                  } to-transparent`}
                />

                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`View details for ${item.role} at ${item.organization}`}
                  onClick={() => setSelectedItem(item)}
                  className="relative z-10 flex w-full flex-col gap-3 px-5 py-5 text-left"
                >
                  <div className="flex w-full items-center justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="ios-gloss-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] text-[#FF4D63]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono text-[11px] font-semibold tracking-wider text-zinc-400 tabular-nums">
                          {item.index} · {item.kind}
                        </span>
                        <p className="truncate text-xs text-zinc-400">
                          <span className="font-semibold text-zinc-200">
                            {item.organization}
                          </span>
                          <span aria-hidden="true" className="text-zinc-600">
                            {' '}
                            ·{' '}
                          </span>
                          <span>{item.location}</span>
                        </p>
                      </div>
                    </div>

                    <span className="ios-gloss-chevron inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-300">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-white">
                      {item.role}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#FF6B7F]">
                      {item.highlight}
                    </p>
                  </div>

                  <div className="flex w-full items-center justify-between border-t border-white/[0.08] pt-2.5">
                    <span className="text-[11px] font-medium text-zinc-400">
                      {item.certificateUrl ? 'Includes certificate' : 'Full overview'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF5266]">
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {popupModal}
    </section>
  );
}
