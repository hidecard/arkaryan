'use client';

import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
} from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import Reveal from '@/components/reveal';
import { usePinnedProgress } from '@/components/use-pinned-progress';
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

/**
 * One project card. Memoised so the pinned track's per-scroll progress
 * updates (counter / progress bar) never re-render the 19 SVG cards.
 * `index` is the position in the full catalogue (art + number badge),
 * `position` is the position within the active filter (focus scrolling).
 */
const ProjectCard = memo(function ProjectCard({
  project,
  index,
  position,
}: {
  project: Project;
  index: number;
  position: number;
}) {
  const isArchived = project.status.toLowerCase() === 'archived';
  const isAtuThin = project.slug === 'atuthin';
  const liveUrl = isAtuThin ? 'https://www.atuthin.com/' : project.liveDemo;
  // AtuThin is live-view only: never render a source/repo link for it.
  const sourceUrl = isAtuThin ? undefined : project.source;
  const hasLiveAndSource = Boolean(liveUrl && sourceUrl);

  return (
    <article
      data-project-card
      data-position={position}
      className="flex w-[85vw] max-w-[360px] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white shadow-[0_18px_45px_rgba(11,27,58,0.09)] sm:w-[380px] sm:max-w-none"
    >
      {/* Fixed art height (not aspect) so header + tabs + card + controls
          fit inside the pinned 100svh stage on short viewports. */}
      <div className="relative h-[clamp(110px,18svh,150px)] shrink-0 overflow-hidden bg-[#0A1633] sm:h-[clamp(130px,20svh,190px)] lg:h-[clamp(120px,18svh,195px)] [@media(max-height:900px)]:h-[clamp(104px,15svh,148px)] [@media(max-height:700px)]:h-[92px] [@media(max-height:520px)]:h-[30px]">
        <Link
          href={getDetailPath(project)}
          aria-label={`View ${project.title} details`}
          className="block h-full w-full"
        >
          {project.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              width={1280}
              height={800}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <ProjectArt project={project} index={index} />
          )}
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
            {String(index + 1).padStart(2, '0')} · {project.status}
          </span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-5 [@media(max-height:820px)]:p-4 [@media(max-height:520px)]:p-4">
        <h4 className="text-[22px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[24px] [@media(max-height:820px)]:text-[21px] [@media(max-height:520px)]:text-[19px]">
          <Link href={getDetailPath(project)} className="transition-colors hover:text-[#1D4ED8]">
            {project.title}
          </Link>
        </h4>
        <p className="mt-2 line-clamp-2 text-[15px] leading-[1.6] text-[#5B6B82] [@media(min-height:901px)]:sm:line-clamp-3 [@media(max-height:820px)]:mt-1.5 [@media(max-height:820px)]:text-[14px] [@media(max-height:820px)]:leading-[1.5] [@media(max-height:520px)]:hidden">
          {project.description}
        </p>

        {/* Single tech row, fade-masked where it overflows. */}
        <ul
          className="mt-3 flex flex-nowrap gap-2 overflow-hidden [mask-image:linear-gradient(to_right,black_88%,transparent)] [@media(max-height:820px)]:hidden"
          aria-label={`${project.title} technologies`}
        >
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="shrink-0 whitespace-nowrap rounded-full border border-[#2563EB]/20 bg-[#2563EB]/[0.07] px-3 py-1.5 text-[12px] font-semibold text-[#1D4ED8]"
            >
              {technology}
            </li>
          ))}
        </ul>

        {/* Live / Source share a row so three buttons cost two rows of height. */}
        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-4 [@media(max-height:820px)]:gap-2 [@media(max-height:820px)]:pt-3 [@media(max-height:520px)]:pt-3">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live view of ${project.title} (opens in a new tab)`}
              className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#2563EB] px-3 py-2.5 [@media(max-height:820px)]:min-h-[40px] [@media(max-height:820px)]:py-2 [@media(max-height:520px)]:min-h-[34px] [@media(max-height:520px)]:py-2 text-[12px] font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 motion-reduce:transition-none ${
                hasLiveAndSource ? '' : 'col-span-2'
              }`}
            >
              Live view
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          ) : null}
          {sourceUrl ? (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Source code for ${project.title} (opens in a new tab)`}
              className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border-2 [@media(max-height:820px)]:min-h-[40px] [@media(max-height:820px)]:py-2 [@media(max-height:520px)]:min-h-[34px] [@media(max-height:520px)]:py-2 border-[#2563EB] bg-white px-3 py-2.5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#1D4ED8] transition-colors hover:bg-[#2563EB]/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 motion-reduce:transition-none ${
                hasLiveAndSource ? '' : 'col-span-2'
              }`}
            >
              Source
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          ) : null}
          <Link
            href={getDetailPath(project)}
            aria-label={`Case study: ${project.title}`}
            className="col-span-2 flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0A1633] px-5 py-2.5 [@media(max-height:820px)]:min-h-[40px] [@media(max-height:820px)]:py-2 [@media(max-height:520px)]:min-h-[34px] [@media(max-height:520px)]:py-2 text-[12px] font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            Case study
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
});

export default function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const zoomRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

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
  // Horizontal overflow of the track in px. The pinned stage is exactly
  // 100svh + overflow tall, so vertical scroll maps 1:1 onto the track.
  // The initial estimate (19 cards) keeps the page height near-final
  // before the first measurement lands.
  const [overflowPx, setOverflowPx] = useState(5200);
  const overflowRef = useRef(5200);

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'All'
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [activeCategory],
  );
  const countRef = useRef(filteredProjects.length);
  useEffect(() => {
    countRef.current = filteredProjects.length;
  }, [filteredProjects.length]);

  /* --- A) Giant-word zoom ------------------------------------------------ */
  const zoomProgress = usePinnedProgress(zoomRef);
  // Slow swell, then rush through the counter of the O in WORK
  // (transformOrigin 79% ≈ O centre across "SELECTED WORK").
  const zoomScale = useTransform(zoomProgress, [0, 0.55, 0.85, 1], [1, 2.2, 6, 16]);
  const zoomOpacity = useTransform(zoomProgress, [0, 0.85, 1], [1, 1, 0]);
  const eyebrowOpacity = useTransform(zoomProgress, [0, 0.18], [1, 0]);
  const whiteOpacity = useTransform(zoomProgress, [0.8, 1], [0, 1]);

  /* --- B) Scroll-driven horizontal track --------------------------------- */
  const pinProgress = usePinnedProgress(pinRef);
  const trackX = useTransform(pinProgress, [0, 1], [0, -overflowPx]);

  useMotionValueEvent(pinProgress, 'change', (value) => {
    if (shouldReduceMotion || overflowRef.current <= 0) return;
    const count = countRef.current;
    const clamped = Math.min(1, Math.max(0, value));
    // Rounded so React bails out between meaningful progress steps.
    setProgress(Math.round(clamped * 1000) / 1000);
    setCurrentIndex(count > 1 ? Math.round(clamped * (count - 1)) : 0);
    setCanPrev(clamped > 0.001);
    setCanNext(clamped < 0.999);
  });

  const measureOverflow = useCallback(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;
    // offsetWidth ignores the x transform, so this is the true content width.
    const next = Math.max(0, track.offsetWidth - viewport.clientWidth);
    overflowRef.current = next;
    setOverflowPx((previous) => (Math.abs(previous - next) > 1 ? next : previous));
    if (next <= 0) {
      // Everything fits: no travel, counter pinned to the first card.
      setProgress(0);
      setCurrentIndex(0);
      setCanPrev(false);
      setCanNext(false);
    } else {
      const value = pinProgress.get();
      setCanPrev(value > 0.001);
      setCanNext(value < 0.999);
    }
  }, [pinProgress]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    measureOverflow();
    const track = trackRef.current;
    const viewport = viewportRef.current;
    const observer = new ResizeObserver(measureOverflow);
    if (track) observer.observe(track);
    if (viewport) observer.observe(viewport);
    window.addEventListener('resize', measureOverflow);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measureOverflow);
    };
    // activeCategory: re-measure once the filtered cards have rendered
    // (the ResizeObserver on the w-max track catches it too).
  }, [shouldReduceMotion, activeCategory, measureOverflow]);

  /* --- Reduced-motion fallback: native horizontal scroll-snap ------------ */
  const syncReducedTrack = useCallback(() => {
    const track = scrollRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const firstCard = track.querySelector<HTMLElement>('[data-project-card]');
    const step = firstCard ? firstCard.offsetWidth + 20 : track.clientWidth;
    const index = step > 0 ? Math.round(track.scrollLeft / step) : 0;
    setCurrentIndex(Math.max(0, Math.min(index, filteredProjects.length - 1)));
    setProgress(maxScroll > 0 ? track.scrollLeft / maxScroll : 1);
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft < maxScroll - 4);
  }, [filteredProjects.length]);

  useEffect(() => {
    if (!shouldReduceMotion) return;
    scrollRef.current?.scrollTo({ left: 0, behavior: 'instant' });
    const frame = requestAnimationFrame(syncReducedTrack);
    return () => cancelAnimationFrame(frame);
  }, [shouldReduceMotion, activeCategory, syncReducedTrack]);

  const handleCategoryChange = (category: string) => {
    if (category === activeCategory) return;
    if (!shouldReduceMotion) {
      // Jump back to the start of the pinned stage (instant, so the
      // global smooth scroll-behavior does not animate through the pin),
      // then swap the filter underneath the sticky stage.
      const pin = pinRef.current;
      if (pin) {
        window.scrollTo({
          top: pin.getBoundingClientRect().top + window.scrollY,
          behavior: 'instant',
        });
      }
    }
    setActiveCategory(category);
    setCurrentIndex(0);
    setProgress(0);
    setCanPrev(false);
    setCanNext(true);
  };

  const scrollByCard = (direction: 1 | -1) => {
    if (shouldReduceMotion) {
      const track = scrollRef.current;
      if (!track) return;
      const firstCard = track.querySelector<HTMLElement>('[data-project-card]');
      const step = firstCard ? firstCard.offsetWidth + 20 : track.clientWidth;
      track.scrollBy({ left: direction * step, behavior: 'auto' });
      return;
    }
    // Arrows scroll the page; the pinned track follows 1:1.
    const count = filteredProjects.length;
    if (count < 2 || overflowPx <= 0) return;
    window.scrollBy({ top: direction * (overflowPx / (count - 1)), behavior: 'smooth' });
  };

  // Keyboard users tabbing into an off-screen card: scroll the page to the
  // matching pin progress so the focused card is actually on screen.
  // Mouse focus is ignored (:focus-visible) so clicks never jump.
  const handleTrackFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || overflowPx <= 0) return;
    const target = event.target as HTMLElement;
    if (!target.matches(':focus-visible')) return;
    const card = target.closest<HTMLElement>('[data-project-card]');
    const pin = pinRef.current;
    if (!card || !pin) return;
    const position = Number(card.dataset.position ?? 0);
    const count = filteredProjects.length;
    if (count < 2) return;
    window.scrollTo({
      top:
        pin.getBoundingClientRect().top +
        window.scrollY +
        (position / (count - 1)) * overflowPx,
      behavior: 'instant',
    });
  };

  const cards = filteredProjects.map((project, position) => (
    <ProjectCard
      key={project.slug}
      project={project}
      index={projects.indexOf(project)}
      position={position}
    />
  ));

  // Track edges align with the 1240px container's content box.
  const trackPadding =
    'pl-[max(1.25rem,calc((100vw-1240px)/2+2rem))] pr-[max(1.25rem,calc((100vw-1240px)/2+2rem))] sm:pl-[max(2rem,calc((100vw-1240px)/2+2rem))] sm:pr-[max(2rem,calc((100vw-1240px)/2+2rem))]';

  return (
    <section id="projects" className="relative font-sans text-[#0B1B3A]">
      {/* A) Giant-word zoom transition (dark band before the light stage).
          id="projects" sits on the wrapper, so nav scroll-spy activates
          as the zoom band enters. */}
      <div
        ref={zoomRef}
        className={shouldReduceMotion ? 'relative bg-[#050B1E]' : 'relative h-[170svh]'}
      >
        <div
          className={
            shouldReduceMotion
              ? 'relative overflow-hidden bg-[#050B1E] px-5 py-24 text-center'
              : 'sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden bg-[#050B1E]'
          }
        >
          <div className="topo-dark pointer-events-none absolute inset-0" aria-hidden="true" />
          <h2 className="sr-only">Selected work</h2>
          {shouldReduceMotion ? (
            <>
              <p className="relative inline-flex items-center rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9FB0CC]">
                06 — Selected work
              </p>
              <p
                aria-hidden="true"
                className="relative mt-6 select-none text-[clamp(40px,9vw,120px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-[#F4F7FF]"
              >
                Selected{' '}
                <span className="bg-gradient-to-r from-[#2563EB] to-[#38BDF8] bg-clip-text text-transparent">
                  Work
                </span>
              </p>
            </>
          ) : (
            <>
              <motion.p
                aria-hidden="true"
                style={{ opacity: eyebrowOpacity, x: '-50%' }}
                className="pointer-events-none absolute left-1/2 top-[15svh] z-10 inline-flex items-center whitespace-nowrap rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9FB0CC]"
              >
                06 — Selected work
              </motion.p>
              <motion.p
                aria-hidden="true"
                style={{
                  scale: zoomScale,
                  opacity: zoomOpacity,
                  transformOrigin: '79% 50%',
                }}
                className="pointer-events-none relative z-10 select-none whitespace-nowrap text-[11.5vw] font-extrabold uppercase leading-none tracking-[-0.03em] text-[#F4F7FF]"
              >
                Selected{' '}
                <span className="bg-gradient-to-r from-[#2563EB] to-[#38BDF8] bg-clip-text text-transparent">
                  Work
                </span>
              </motion.p>
              {/* Fade the dark band into the light stage colour. */}
              <motion.div
                aria-hidden="true"
                style={{ opacity: whiteOpacity }}
                className="pointer-events-none absolute inset-0 z-20 bg-[#F7F9FC]"
              />
            </>
          )}
        </div>
      </div>

      {/* B) Light stage: pinned while vertical scroll drives the track. */}
      <div
        ref={pinRef}
        className="relative bg-[#F7F9FC]"
        style={
          shouldReduceMotion ? undefined : { height: `calc(100svh + ${overflowPx}px)` }
        }
      >
        <div
          className={
            shouldReduceMotion
              ? 'relative overflow-hidden py-20 md:py-24'
              : 'sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pb-6 pt-[76px] sm:pt-20 lg:pb-4 lg:pt-[84px] [@media(max-height:820px)]:pb-3 [@media(max-height:820px)]:pt-[76px] [@media(max-height:520px)]:pb-2 [@media(max-height:520px)]:pt-[80px]'
          }
        >
          <div
            className="topo-light pointer-events-none absolute inset-0 opacity-70"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <Reveal>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
                <h3 className="shrink-0 text-3xl [@media(max-height:520px)]:hidden font-extrabold leading-tight tracking-[-0.025em] sm:text-[clamp(28px,3.4vw,38px)] [@media(max-height:820px)]:text-[28px] [@media(max-height:520px)]:text-2xl">
                  Things I&apos;ve <span className="text-[#2563EB]">made.</span>
                </h3>
                <p className="line-clamp-2 max-w-2xl text-sm leading-[1.65] text-[#5B6B82] sm:max-w-md sm:text-[15px] [@media(max-height:820px)]:hidden">
                  A selection of products, tools and experiments built across different
                  platforms and problems.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              {/* Segmented category tabs */}
              <div
                className="mt-5 inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-[#E2E8F0] bg-white p-1.5 shadow-[0_10px_30px_rgba(11,27,58,0.07)] [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [@media(max-height:820px)]:mt-4 [@media(max-height:520px)]:mt-2"
                aria-label="Filter projects by category"
              >
                {categories.map((category) => {
                  const isActive = category === activeCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleCategoryChange(category)}
                      className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] [@media(max-height:820px)]:min-h-[40px] [@media(max-height:820px)]:py-2 [@media(max-height:520px)]:min-h-[38px] [@media(max-height:520px)]:py-1.5 font-bold transition-colors motion-reduce:transition-none ${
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
            </Reveal>
          </div>

          {/* Card track */}
          {shouldReduceMotion ? (
            <div
              ref={scrollRef}
              onScroll={syncReducedTrack}
              aria-label={`${activeCategory} projects`}
              className="relative z-10 mt-8 snap-x snap-mandatory overflow-x-auto pb-4 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <div className={`flex w-max gap-5 ${trackPadding}`}>{cards}</div>
            </div>
          ) : (
            <div
              ref={viewportRef}
              onFocusCapture={handleTrackFocus}
              aria-label={`${activeCategory} projects`}
              className="relative z-10 mt-6 overflow-hidden [@media(max-height:820px)]:mt-4 [@media(max-height:520px)]:mt-2.5"
            >
              <motion.div
                ref={trackRef}
                style={{ x: trackX }}
                className={`flex w-max gap-5 will-change-transform ${trackPadding}`}
              >
                {cards}
              </motion.div>
            </div>
          )}

          {/* Counter, progress and arrows */}
          <div className="relative z-10 mx-auto mt-4 flex w-full max-w-[1240px] items-center gap-5 px-5 sm:px-8 lg:px-10 [@media(max-height:820px)]:mt-3 [@media(max-height:520px)]:mt-2.5">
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
                className="flex h-12 w-12 items-center justify-center rounded-full border [@media(max-height:820px)]:h-10 [@media(max-height:820px)]:w-10 [@media(max-height:520px)]:h-10 [@media(max-height:520px)]:w-10 border-[#E2E8F0] bg-white text-[#0B1B3A] shadow-[0_10px_25px_rgba(11,27,58,0.08)] transition-colors hover:border-[#2563EB] hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label="Next projects"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB] [@media(max-height:820px)]:h-10 [@media(max-height:820px)]:w-10 [@media(max-height:520px)]:h-10 [@media(max-height:520px)]:w-10 text-white shadow-[0_10px_25px_rgba(37,99,235,0.35)] transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
