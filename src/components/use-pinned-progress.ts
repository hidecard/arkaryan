'use client';

import { useEffect, type RefObject } from 'react';
import { useMotionValue, type MotionValue } from 'framer-motion';

/**
 * Scroll progress (0..1) through a tall pinned section: 0 when the
 * section top hits the viewport top, 1 when its bottom hits the
 * viewport bottom. Measured directly on scroll/resize — framer-motion's
 * useScroll target measurement fell back to whole-page progress for the
 * hero/giant sections in this layout, which made scrub animations crawl.
 */
export function usePinnedProgress(
  ref: RefObject<HTMLElement | null>,
): MotionValue<number> {
  const progress = useMotionValue(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) {
        progress.set(0);
        return;
      }
      const top = el.getBoundingClientRect().top;
      progress.set(Math.min(1, Math.max(0, -top / total)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ref, progress]);

  return progress;
}
