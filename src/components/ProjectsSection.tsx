import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronUp, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/resumeData';
import { paginateProjects } from '../utils/portfolioLogic';
import ProjectVisual from './ProjectVisuals';

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: `All (${PROJECTS.length})` },
  {
    id: 'ai-systems',
    label: `AI & Digital Twins (${PROJECTS.filter((p) => p.category === 'ai-systems').length})`,
  },
  {
    id: 'analytics',
    label: `Power BI & Analytics (${PROJECTS.filter((p) => p.category === 'analytics').length})`,
  },
  {
    id: 'robotics',
    label: `Robotics & IoT (${PROJECTS.filter((p) => p.category === 'robotics').length})`,
  },
];

const INITIAL_PROJECT_LIMIT = 5;

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const {
    items: visibleProjects,
    totalMatching,
    hasMore,
  } = paginateProjects(
    PROJECTS,
    activeFilter,
    showAllProjects,
    INITIAL_PROJECT_LIMIT
  );

  const handleFilterChange = (category: ProjectCategory) => {
    setActiveFilter(category);
    setShowAllProjects(false);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const gridClass =
    activeFilter === 'all'
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-6'
      : activeFilter === 'analytics' || activeFilter === 'ai-systems'
        ? 'grid-cols-1 md:grid-cols-3'
        : 'grid-cols-1 md:grid-cols-2';

  const modalNode =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 z-[60] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(event) => event.stopPropagation()}
                  className="crimson-glass-active card-scrollbar relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl shadow-[0_32px_90px_rgba(0,0,0,0.88)]"
                >
                  {/* High-contrast close button */}
                  <button
                    type="button"
                    aria-label="Close project details"
                    onClick={() => setSelectedProject(null)}
                    className="absolute right-4 top-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-black/75 text-white transition-colors hover:border-[#EF233C] hover:bg-[#EF233C]"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <div className="border-b border-white/10">
                    <ProjectVisual visualType={selectedProject.visualType} expanded />
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      <span className="font-semibold text-[#FF5266]">
                        {selectedProject.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedProject.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedProject.stack.join(' / ')}</span>
                    </div>

                    <h3
                      id="project-modal-title"
                      className="mt-2.5 font-display text-2xl font-bold text-white sm:text-[1.75rem]"
                    >
                      {selectedProject.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                      {selectedProject.summary}
                    </p>

                    {/* Metrics row */}
                    <div className="mt-5 grid grid-cols-3 gap-4 border-y border-white/10 py-3.5">
                      {selectedProject.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p className="text-[11px] text-zinc-400">{metric.label}</p>
                          <p className="mt-0.5 font-display text-base font-bold text-white">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Key deliverables */}
                    <div className="mt-5">
                      <h4 className="text-xs font-semibold tracking-[0.16em] text-zinc-400 uppercase">
                        Key Deliverables &amp; Engineering Highlights
                      </h4>
                      <ul className="mt-2.5 space-y-2">
                        {selectedProject.impactPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-200"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#EF233C]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(null)}
                        className="min-h-[42px] rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/35 hover:text-white whitespace-nowrap shrink-0"
                      >
                        Close
                      </button>
                      {selectedProject.repoUrl && (
                        <a
                          href={selectedProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${selectedProject.shortTitle} GitHub repository in a new tab`}
                          className="ios-gloss-icon inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[13px] px-5 py-2 text-xs font-semibold text-[#FF4D63] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EF233C]/55 hover:text-[#FF6B7F]"
                        >
                          <span>More Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href="#contact"
                        onClick={() => setSelectedProject(null)}
                        className="ios-gloss-icon inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[13px] px-5 py-2 text-xs font-semibold text-[#FF4D63] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EF233C]/55 hover:text-[#FF6B7F]"
                      >
                        <span>Discuss This Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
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
    <section
      id="projects"
      className="relative z-10 scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Video-matched centered heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.24em] text-[#FF3B52] uppercase lg:text-sm">
            Selected Engineering Work
          </p>
          <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            PROJECT<span className="text-[#EF233C]">S</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 lg:text-lg">
            Forensic digital twins, agentic AI &amp; cloud assurance platforms,
            interactive Power BI executive dashboards, and autonomous robotics
            systems.
          </p>

          {/* Separate curved filter tiles */}
          <div
            role="group"
            aria-label="Filter projects by discipline"
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleFilterChange(option.id)}
                  className={`min-h-[46px] rounded-2xl border px-6 py-3 text-xs font-semibold transition-all duration-200 sm:text-sm whitespace-nowrap shrink-0 ${
                    isSelected
                      ? '-translate-y-0.5 border-[#FF5266]/80 bg-gradient-to-br from-[#EF233C] to-[#D91632] text-white shadow-[0_8px_28px_rgba(239,35,60,0.48)]'
                      : 'crimson-glass border-white/12 text-zinc-300 hover:-translate-y-0.5 hover:border-[#EF233C]/55 hover:bg-[#EF233C]/12 hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 3D Perspective Fan-In Project Grid (matching 00:12–00:17 of the reference video) */}
        <div
          data-testid="projects-grid"
          className={`perspective-stage mt-12 grid gap-7 lg:mt-14 lg:gap-8 ${gridClass}`}
        >
          {visibleProjects.map((project, index) => {
            const isBalancedTwoTail =
              activeFilter === 'all' &&
              visibleProjects.length % 3 === 2 &&
              index >= visibleProjects.length - 2;
            const spanClass =
              activeFilter === 'all'
                ? isBalancedTwoTail
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2'
                : '';

            const initialRotateY = (index - (visibleProjects.length - 1) / 2) * -12;

            return (
              <motion.article
                key={`${activeFilter}-${project.id}`}
                initial={{
                  opacity: 0,
                  y: 36,
                  rotateY: initialRotateY,
                  scale: 0.92,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  rotateY: 0,
                  scale: 1,
                }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`ios-notification-glass group flex flex-col overflow-hidden rounded-[28px] transition-all duration-300 hover:-translate-y-1.5 ${spanClass}`}
              >
                {/* Subtle smoked-glass top specular edge */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent transition-opacity duration-300 group-hover:via-[#EF233C]/50"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="relative z-10 flex flex-1 w-full flex-col text-left focus-visible:outline-none"
                >
                  {/* Visual preview with crisp hover zoom */}
                  <div className="relative w-full overflow-hidden border-b border-white/[0.08]">
                    <div className="transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                      <ProjectVisual visualType={project.visualType} />
                    </div>
                  </div>

                  {/* Card body (zero-pill unboxed metadata with dot separators) */}
                  <div className="flex flex-1 flex-col justify-between p-6 pb-4 lg:p-8 lg:pb-5">
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-zinc-400 lg:text-sm">
                        <span className="font-medium text-[#FF5266]">
                          {project.categoryLabel}
                        </span>
                        <span className="font-mono text-xs text-zinc-500">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#FF5266] lg:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-400 lg:text-base">
                        {project.summary}
                      </p>
                    </div>

                    <p className="mt-5 truncate text-xs text-zinc-400 lg:text-sm">
                      {project.stack.join(' · ')}
                    </p>
                  </div>
                </button>

                {/* Separate card action footer (valid sibling controls, zero nested interactive tags) */}
                <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white/[0.07] px-6 py-4 lg:px-8">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View overview for ${project.shortTitle}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-300 transition-colors hover:text-white whitespace-nowrap shrink-0 lg:text-sm"
                  >
                    <span>Overview</span>
                  </button>

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`project-repo-link-${project.id}`}
                      aria-label={`More Details: open ${project.shortTitle} GitHub repository in a new tab`}
                      className="ios-gloss-icon inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[12px] px-3.5 py-1.5 text-xs font-semibold text-[#FF4D63] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EF233C]/55 hover:text-[#FF6B7F]"
                    >
                      <span>More Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.shortTitle} details`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors group-hover:text-[#FF5266] lg:text-sm"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {totalMatching > INITIAL_PROJECT_LIMIT && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllProjects((prev) => !prev)}
              aria-expanded={!hasMore}
              className="ios-notification-glass inline-flex min-h-[46px] items-center gap-2 overflow-hidden rounded-2xl px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span className="relative z-10 inline-flex items-center gap-2">
                <span>{hasMore ? 'View More' : 'View Less'}</span>
                {hasMore ? (
                  <ChevronDown className="h-4 w-4 text-[#FF4D63]" aria-hidden="true" />
                ) : (
                  <ChevronUp className="h-4 w-4 text-[#FF4D63]" aria-hidden="true" />
                )}
              </span>
            </button>
          </div>
        )}
      </div>

      {modalNode}
    </section>
  );
}
