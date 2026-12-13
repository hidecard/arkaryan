'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { getDetailPath, projects, type Project } from '@/data/projects';

/** Blue/navy gradient pairs cycled across the motif art. */
const artGradients: Array<[string, string, string]> = [
  ['#0A1633', '#123a8f', '#2563EB'],
  ['#2563EB', '#0A1633', '#38BDF8'],
  ['#050B1E', '#1D4ED8', '#60A5FA'],
  ['#123a8f', '#050B1E', '#2563EB'],
  ['#0A1633', '#2563EB', '#93C5FD'],
];

function ProjectArt({ project, index }: { project: Project; index: number }) {
  const [from, mid, to] = artGradients[index % artGradients.length];
  const gradientId = `project-art-${project.slug}`;
  const patternId = `project-grid-${project.slug}`;

  return (
    <svg
      viewBox="0 0 640 376"
      role="img"
      aria-label={`${project.title} project artwork`}
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="58%" stopColor={mid} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
        <pattern id={patternId} width="42" height="42" patternUnits="userSpaceOnUse">
          <path d="M42 0H0V42" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="376" fill={`url(#${gradientId})`} />
      <rect width="640" height="376" fill={`url(#${patternId})`} />
      <circle cx="520" cy="72" r="118" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <circle cx="520" cy="72" r="72" fill="none" stroke="rgba(147,197,253,0.65)" strokeWidth="2" />
      <path
        d="M54 292 C170 214 250 330 366 246 S548 150 610 196"
        fill="none"
        stroke="#BFDBFE"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <text
        x="42"
        y="330"
        fill="rgba(244,247,255,0.78)"
        fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
        fontSize="30"
        fontWeight="800"
        letterSpacing="4"
      >
        {String(index + 1).padStart(2, '0')}
      </text>
    </svg>
  );
}

export default function ProjectsSection() {
  const pathname = usePathname();
  const isStandalone = pathname === '/selected-work';
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start start'],
  });
  const headingScale = useTransform(scrollYProgress, [0, 1], [0.72, 1]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.55, 1], [0.35, 1, 1]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((project) => project.category)))],
    [],
  );
  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set('All', projects.length);
    projects.forEach((project) => {
      counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
    });
    return counts;
  }, []);

  const [activeCategory, setActiveCategory] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'All'
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [activeCategory],
  );

  const syncTrackState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const firstCard = track.querySelector<HTMLElement>('[data-project-card]');
    const step = firstCard ? firstCard.offsetWidth + 20 : track.clientWidth;
    const index =
      step > 0 ? Math.round(track.scrollLeft / step) : 0;
    setCurrentIndex(Math.max(0, Math.min(index, filteredProjects.length - 1)));
    setProgress(maxScroll > 0 ? track.scrollLeft / maxScroll : 1);
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft < maxScroll - 4);
  }, [filteredProjects.length]);

  // Filtering resets the track, counter and progress bar.
  useEffect(() => {
    const track = trackRef.current;
    if (track) track.scrollTo({ left: 0, behavior: 'auto' });
    setCurrentIndex(0);
    setProgress(0);
    setCanPrev(false);
    // Measure after the filtered cards have rendered.
    const frame = requestAnimationFrame(syncTrackState);
    return () => cancelAnimationFrame(frame);
  }, [activeCategory, syncTrackState]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector<HTMLElement>('[data-project-card]');
    const step = firstCard ? firstCard.offsetWidth + 20 : track.clientWidth;
    track.scrollBy({
      left: direction * step,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`relative overflow-x-clip bg-[#F7F9FC] font-sans text-[#0B1B3A] ${
        isStandalone ? 'pb-24 pt-36 md:pb-32 md:pt-44' : 'py-24 md:py-32'
      }`}
    >
      <div className="topo-light pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <p className="inline-flex items-center rounded-full border border-[#2563EB]/30 bg-[#2563EB]/[0.08] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1D4ED8]">
          03 — Selected work
        </p>

        {/* Giant zoom heading — decorative motion only, never intercepts input. */}
        <motion.h2
          aria-label="Selected work"
          style={
            shouldReduceMotion
              ? undefined
              : { scale: headingScale, opacity: headingOpacity, transformOrigin: '0% 50%' }
          }
          className="pointer-events-none mt-6 select-none text-[clamp(44px,10.5vw,148px)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em]"
        >
          Selected <span className="text-[#2563EB]">Work</span>
        </motion.h2>

        <p className="mt-7 text-[clamp(24px,3.4vw,38px)] font-extrabold leading-tight tracking-[-0.025em]">
          Things I&apos;ve <span className="text-[#2563EB]">made.</span>
        </p>
        <p className="mt-4 max-w-2xl text-[17px] leading-[1.75] text-[#5B6B82]">
          A selection of products, tools and experiments built across different platforms and
          problems.
        </p>

        {/* Segmented category tabs */}
        <div
          className="mt-12 inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-[#E2E8F0] bg-white p-1.5 shadow-[0_10px_30px_rgba(11,27,58,0.07)] [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] font-bold transition-colors motion-reduce:transition-none ${
                  isActive
                    ? 'bg-[#2563EB] text-white shadow-[0_8px_20px_rgba(37,99,235,0.35)]'
                    : 'text-[#5B6B82] hover:bg-[#2563EB]/[0.08] hover:text-[#1D4ED8]'
                }`}
              >
                {category}
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-[#2563EB]/[0.1] text-[#1D4ED8]'
                  }`}
                >
                  {categoryCounts.get(category) ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Horizontal scroll-snap card track */}
        <div
          ref={trackRef}
          onScroll={syncTrackState}
          aria-label={`${activeCategory} projects`}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-reduce:scroll-auto"
        >
          {filteredProjects.map((project) => {
            const projectIndex = projects.indexOf(project);
            const isArchived = project.status.toLowerCase() === 'archived';
            const isAtuThin = project.slug === 'atuthin';
            const liveUrl = isAtuThin ? 'https://www.atuthin.com/' : project.liveDemo;
            // AtuThin is live-view only: never render a source/repo link for it.
            const sourceUrl = isAtuThin ? undefined : project.source;
            return (
              <article
                key={project.slug}
                data-project-card
                className="flex w-[85vw] max-w-[380px] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white shadow-[0_18px_45px_rgba(11,27,58,0.09)] sm:w-[380px]"
              >
                <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-[#0A1633]">
                  <Link
                    href={getDetailPath(project)}
                    aria-label={`View ${project.title} details`}
                    className="block h-full w-full"
                  >
                    <ProjectArt project={project} index={projectIndex} />
                  </Link>
                  <span className="absolute left-4 top-4 max-w-[46%] truncate rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B1B3A] backdrop-blur-md">
                    {project.category}
                  </span>
                  <span className="absolute right-4 top-4 flex max-w-[50%] items-center gap-2 truncate rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B1B3A] backdrop-blur-md">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${isArchived ? 'bg-[#5B6B82]' : 'bg-[#2563EB]'}`}
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      {String(projectIndex + 1).padStart(2, '0')} · {project.status}
                    </span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[24px] font-extrabold leading-tight tracking-[-0.02em]">
                    <Link href={getDetailPath(project)} className="transition-colors hover:text-[#1D4ED8]">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-3 line-clamp-3 text-[15px] leading-[1.65] text-[#5B6B82]">
                    {project.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                    {project.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-full border border-[#2563EB]/20 bg-[#2563EB]/[0.07] px-3 py-1.5 text-[12px] font-semibold text-[#1D4ED8]"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto space-y-2.5 pt-7">
                    {liveUrl ? (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live view of ${project.title} (opens in a new tab)`}
                        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 text-[13px] font-extrabold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 motion-reduce:transition-none"
                      >
                        Live view
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                    {sourceUrl ? (
                      <a
                        href={sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Source code for ${project.title} (opens in a new tab)`}
                        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#2563EB] bg-white px-5 py-3 text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#1D4ED8] transition-colors hover:bg-[#2563EB]/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 motion-reduce:transition-none"
                      >
                        Source
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                    <Link
                      href={getDetailPath(project)}
                      aria-label={`Case study: ${project.title}`}
                      className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0A1633] px-5 py-3 text-[13px] font-extrabold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 motion-reduce:transition-none"
                    >
                      Case study
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Counter, progress and arrows */}
        <div className="mt-4 flex items-center gap-5">
          <p
            className="shrink-0 text-[13px] font-extrabold tracking-[0.14em] text-[#0B1B3A]"
            aria-live="polite"
          >
            {String(Math.min(currentIndex + 1, filteredProjects.length)).padStart(2, '0')}
            <span className="text-[#5B6B82]">
              {' / '}
              {String(filteredProjects.length).padStart(2, '0')}
            </span>
          </p>
          <div
            className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-[#E2E8F0]"
            role="progressbar"
            aria-label="Project list scroll progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
          >
            <div
              className="h-full rounded-full bg-[#2563EB] transition-[width] duration-200 motion-reduce:transition-none"
              style={{
                width: `${Math.max(
                  filteredProjects.length > 0 ? 100 / filteredProjects.length : 100,
                  progress * 100,
                )}%`,
              }}
            />
          </div>
          <div className="flex shrink-0 gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Previous projects"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0B1B3A] shadow-[0_10px_25px_rgba(11,27,58,0.08)] transition-colors hover:border-[#2563EB] hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Next projects"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-[0_10px_25px_rgba(37,99,235,0.35)] transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
