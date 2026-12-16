'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { getDetailPath, projects } from '@/data/projects';

/**
 * End-of-detail strip rendered below every /projects/* page, above the
 * footer. For the 19 projects in @/data/projects it links onward to the
 * next project (wrapping from the last back to the first); legacy static
 * slugs (photobooth, yha-ai, …) get the contact CTA only.
 */
export default function ProjectEndStrip() {
  const pathname = usePathname();
  const segments = (pathname ?? '').split('/').filter(Boolean);
  const slug = segments[0] === 'projects' ? segments[1] : undefined;
  const currentIndex = slug ? projects.findIndex((project) => project.slug === slug) : -1;
  const nextProject =
    currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : null;

  return (
    <section
      aria-label="More projects and contact"
      className="border-t border-white/[0.13] bg-[#050B1E] text-[#F4F7FF]"
    >
      <div className="preview-wrap py-[clamp(48px,7vw,88px)]">
        {nextProject && (
          <div className="border-b border-white/[0.13] pb-[clamp(36px,5vw,56px)]">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
              Next project
            </p>
            <Link
              href={getDetailPath(nextProject)}
              aria-label={`Next project: ${nextProject.title}`}
              className="group mt-4 inline-flex min-h-[44px] max-w-full items-start gap-3 font-sans text-[clamp(40px,7vw,84px)] font-extrabold leading-[0.98] tracking-[-0.04em] transition-colors hover:text-[#60A5FA]"
            >
              <span className="min-w-0 break-words">{nextProject.title}</span>
              <ArrowUpRight
                className="mt-[0.12em] h-[0.55em] w-[0.55em] shrink-0 text-[#60A5FA] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </Link>
            <p className="mt-4 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#9FB0CC]">
              {`${nextProject.category} · ${nextProject.status}`}
            </p>
          </div>
        )}

        <div className={nextProject ? 'pt-[clamp(36px,5vw,56px)]' : ''}>
          <Link
            href="/contact"
            className="group inline-flex min-h-[44px] max-w-full items-center gap-3 rounded-full border border-[#60A5FA] px-7 py-3.5 font-sans text-[clamp(22px,3.4vw,36px)] font-extrabold leading-tight tracking-[-0.02em] text-[#60A5FA] transition-colors hover:bg-[#2563EB] hover:text-white"
          >
            <span>Have a project in mind?</span>
            <ArrowUpRight
              className="h-[0.8em] w-[0.8em] shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
