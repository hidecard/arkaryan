'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { motion, useReducedMotion, useTransform } from 'framer-motion';
import { usePinnedProgress } from '@/components/use-pinned-progress';

/* Deterministic star field (no Math.random → no hydration mismatch). */
const stars = [
  [6, 12], [14, 30], [22, 8], [31, 22], [40, 14], [48, 32], [57, 10],
  [65, 26], [73, 16], [82, 34], [90, 12], [95, 28], [11, 44], [86, 46],
  [36, 40], [61, 42],
] as const;

/* Pine silhouettes along the foreground ridge: [x, height] in a 1440-wide viewBox. */
const pines = [
  [30, 90], [95, 130], [170, 80], [250, 115], [340, 70], [430, 100],
  [980, 85], [1070, 125], [1160, 75], [1250, 110], [1330, 85], [1405, 120],
] as const;

/**
 * Pinned hero: the outer section is 200svh tall and the inner stage is
 * sticky at 100svh, so scrolling through the second viewport scrubs the
 * parallax layers in place (reference-style) before the stage releases
 * and scrolls away. Reduced motion drops the pin entirely — auto
 * height, static layers, content never hidden.
 */
export default function HomeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const scrollYProgress = usePinnedProgress(sectionRef);

  // Foreground ridge rushes down past the camera and fades out early.
  const frontRidgeY = useTransform(scrollYProgress, [0, 1], [0, 240]);
  const frontRidgeScale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
  const frontRidgeOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  // Headline drifts up and grows slightly, holding full opacity until
  // late in the pin, then easing back.
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const headlineScale = useTransform(scrollYProgress, [0, 1], [0.94, 1.08]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 1, 0.25]);
  // Figure pushes in gently; moon rises away; back ridge sinks slowly.
  const figureScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const figureY = useTransform(scrollYProgress, [0, 1], [0, 30]);
  const moonY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const backRidgeY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  // Role pill is a load-time detail; it clears out first.
  const rolePillOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className={`relative bg-[#050B1E] text-[#F4F7FF] ${
        reduceMotion ? '' : 'h-[200svh]'
      }`}
    >
      <div
        className={`flex flex-col overflow-hidden bg-[#050B1E] ${
          reduceMotion
            ? 'relative min-h-[100svh]'
            : 'sticky top-0 h-[100svh]'
        }`}
      >
        {/* Radial blue glow + topographic texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_65%_at_50%_18%,#0A1633_0%,#050B1E_68%)]"
        />
        <div aria-hidden="true" className="topo-dark pointer-events-none absolute inset-0 opacity-70" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[16%] h-[420px] w-[720px] max-w-[120vw] -translate-x-1/2 rounded-full bg-[#2563EB]/20 blur-[120px]"
        />

        {/* Stars */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[55%] w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {stars.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 0.28 : 0.16} fill="#F4F7FF" opacity={0.35 + (i % 4) * 0.15} />
          ))}
        </svg>

        {/* Moon */}
        <motion.div
          aria-hidden="true"
          style={reduceMotion ? undefined : { y: moonY }}
          className="pointer-events-none absolute right-[8%] top-[16%] z-[1] sm:right-[12%]"
        >
          <div className="h-11 w-11 rounded-full bg-[radial-gradient(circle_at_35%_35%,#FFFFFF_0%,#DCE8FF_55%,#A9C2F5_100%)] opacity-80 shadow-[0_0_36px_10px_rgba(147,183,255,0.28)] sm:h-16 sm:w-16 lg:h-[72px] lg:w-[72px]" />
        </motion.div>

        {/* Back mountain ridge (behind headline + figure) */}
        <motion.svg
          aria-hidden="true"
          style={reduceMotion ? undefined : { y: backRidgeY }}
          className="pointer-events-none absolute bottom-0 left-0 z-[2] h-[240px] w-full sm:h-[340px] lg:h-[400px]"
          viewBox="0 0 1440 340"
          preserveAspectRatio="none"
        >
          <path
            d="M0 340 L0 210 L150 120 L300 195 L470 80 L640 180 L810 95 L980 190 L1140 105 L1290 185 L1440 120 L1440 340 Z"
            fill="#0A1633"
            opacity="0.85"
          />
          <path
            d="M0 340 L0 265 L190 185 L380 255 L560 160 L760 250 L950 170 L1150 255 L1320 190 L1440 240 L1440 340 Z"
            fill="#07122B"
            opacity="0.9"
          />
        </motion.svg>

        {/* Role pill (top padding clears the floating nav) */}
        <motion.div
          style={reduceMotion ? undefined : { opacity: rolePillOpacity }}
          className="relative z-30 flex justify-center px-4 pt-24 sm:pt-28 lg:pt-[84px] [@media(max-height:520px)]:pt-[76px]"
        >
          <p className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-white/10 bg-[#0A1633]/80 px-4 py-2 text-center text-[10px] font-bold tracking-[0.16em] text-[#F4F7FF] backdrop-blur-md sm:px-5 sm:text-[11px] sm:tracking-[0.2em]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
            FULL-STACK &amp; AI PRODUCT ENGINEER · YANGON
          </p>
        </motion.div>

        {/* Stage: giant headline behind the figure */}
        <div
          className={`relative z-10 mx-auto w-full max-w-[1240px] flex-1 px-5 lg:max-w-[1600px] ${
            reduceMotion ? 'min-h-[500px]' : 'min-h-0'
          }`}
        >
          {/* Outer node: scroll scrub (y/scale). The name line lives
              here, outside every opacity animation, so it is visible
              immediately on load and stays opacity 1 for the whole
              pin. Headline opacity scrubs on the wrapper below it;
              the inner h1 owns the load reveal. Splitting the nodes
              avoids style-MotionValue vs animate fighting over `y`. */}
          <motion.div
            style={
              reduceMotion
                ? undefined
                : { y: headlineY, scale: headlineScale }
            }
            className="absolute inset-x-0 top-[2%] z-[3]"
          >
            <p
              aria-hidden="true"
              className="mb-3 text-center text-[11px] font-bold tracking-[0.35em] text-[#A9C2FF] sm:mb-4 sm:text-[13px] lg:mb-2 lg:text-[15px] lg:tracking-[0.9em] lg:[text-indent:0.9em] [@media(max-height:520px)]:mb-1.5"
            >
              ARKAR YAN
            </p>
            <motion.div
              style={reduceMotion ? undefined : { opacity: headlineOpacity }}
            >
              <motion.h1
                initial={reduceMotion ? false : { opacity: 0, y: 48 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="text-center font-heading text-[clamp(34px,min(9.5vw,12.5svh),148px)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] lg:text-[clamp(72px,min(11vw,16svh),184px)] lg:tracking-[0em]"
              >
                <span className="sr-only">Arkar Yan — </span>
                Built for
                <br />
                <span className="bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                  Useful Ideas
                </span>
              </motion.h1>
            </motion.div>
          </motion.div>

          {/* Centering wrapper: framer-motion owns transform on the figure,
              so Tailwind -translate-x-1/2 must not live on the motion node.
              Bottom-anchored so the face stays clear of the headline. */}
          <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center">
            <motion.div
              style={
                reduceMotion
                  ? undefined
                  : { y: figureY, scale: figureScale }
              }
              className="origin-bottom"
            >
              <motion.figure
                initial={reduceMotion ? false : { opacity: 0, y: 64 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src="/hero-character-web.webp"
                  alt="Illustrated portrait of Arkar Yan"
                  width={900}
                  height={1482}
                  priority
                  fetchPriority="high"
                  className="h-[min(52svh,600px)] w-auto max-w-[86vw] object-contain lg:h-[min(62svh,680px)] [@media(max-height:700px)]:lg:h-[min(56svh,680px)] [@media(max-height:520px)]:h-[min(40svh,600px)] drop-shadow-[0_24px_60px_rgba(37,99,235,0.35)]"
                />
              </motion.figure>
            </motion.div>
          </div>
        </div>

        {/* Foreground ridge + pine forest (overlaps the figure's feet) */}
        <motion.svg
          aria-hidden="true"
          style={
            reduceMotion
              ? undefined
              : {
                  y: frontRidgeY,
                  scale: frontRidgeScale,
                  opacity: frontRidgeOpacity,
                }
          }
          className="pointer-events-none absolute bottom-0 left-0 z-20 h-[150px] w-full origin-bottom sm:h-[210px] lg:h-[250px]"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            d="M0 320 L0 235 L210 180 L430 240 L660 190 L900 245 L1120 195 L1300 240 L1440 205 L1440 320 Z"
            fill="#03081A"
          />
          {pines.map(([x, h], i) => (
            <path
              key={i}
              d={`M${x} 320 L${x + 16} ${320 - h} L${x + 32} 320 Z M${x + 5} ${320 - h * 0.45} L${x + 16} ${320 - h * 1.18} L${x + 27} ${320 - h * 0.45} Z`}
              fill="#03081A"
            />
          ))}
        </motion.svg>

        {/* Bottom bar: scroll hint above the foreground silhouette.
            A button (not a link) so the URL stays "/" — no hash. */}
        <div className="relative z-30 px-5 pb-8 pt-2 sm:pb-10 lg:pb-8 [@media(max-height:520px)]:pb-3">
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById('about')
                  ?.scrollIntoView({
                    behavior: reduceMotion ? 'auto' : 'smooth',
                  })
              }
              className="inline-flex min-h-[44px] items-center gap-2.5 text-[11px] font-bold tracking-[0.2em] text-[#9FB0CC] transition-colors hover:text-white"
            >
              <motion.span
                aria-hidden="true"
                animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F4F7FF]"
              >
                <ArrowDown className="h-4 w-4" />
              </motion.span>
              SCROLL TO EXPLORE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
