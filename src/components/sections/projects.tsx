'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getDetailPath, projects, type Project } from '@/data/projects';

const hues = [4, 38, 174, 205, 142, 28, 330, 258, 190, 220, 48, 160, 210, 96, 350];

function ProjectArt({ project, index }: { project: Project; index: number }) {
  const hue = hues[index % hues.length];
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
          <stop offset="0%" stopColor={`hsl(${hue} 58% 24%)`} />
          <stop offset="58%" stopColor="#1d1d1a" />
          <stop offset="100%" stopColor={`hsl(${(hue + 42) % 360} 62% 18%)`} />
        </linearGradient>
        <pattern id={patternId} width="42" height="42" patternUnits="userSpaceOnUse">
          <path d="M42 0H0V42" fill="none" stroke="rgba(255,255,255,0.13)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="376" fill={`url(#${gradientId})`} />
      <rect width="640" height="376" fill={`url(#${patternId})`} />
      <circle cx="520" cy="72" r="118" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      <circle cx="520" cy="72" r="72" fill="none" stroke={`hsl(${hue} 82% 62% / 0.55)`} strokeWidth="2" />
      <path
        d="M54 292 C170 214 250 330 366 246 S548 150 610 196"
        fill="none"
        stroke={`hsl(${hue} 88% 66%)`}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <text
        x="42"
        y="112"
        fill="#f4f2ec"
        fontFamily="Archivo, system-ui, sans-serif"
        fontSize={project.title.length > 16 ? 34 : project.title.length > 13 ? 38 : 44}
        fontWeight="800"
        letterSpacing="-1.5"
      >
        {project.title}
      </text>
      <text
        x="44"
        y="148"
        fill="#a8a49b"
        fontFamily="'IBM Plex Mono', ui-monospace, monospace"
        fontSize="17"
        letterSpacing="3"
      >
        {project.category.toUpperCase()}
      </text>
    </svg>
  );
}

export default function ProjectsSection() {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((project) => project.category)))],
    [],
  );
  const [activeCategory, setActiveCategory] = useState('All');
  const [expanded, setExpanded] = useState(false);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);
  const visibleProjects =
    activeCategory === 'All' && !expanded ? filteredProjects.slice(0, 6) : filteredProjects;

  return (
    <section id="projects" className="preview-section overflow-hidden bg-[#141412] text-[#f4f2ec]">
      <div className="preview-wrap">
        <p className="preview-label text-[#f2b33d]">03 — Selected work</p>
        <h2 className="preview-h2 mt-7">
          Things I&apos;ve <span className="text-[#f2b33d]">made.</span>
        </h2>
        <p className="mt-8 max-w-2xl text-[17px] leading-[1.75] text-[#a8a49b]">
          A selection of products, tools and experiments built across different platforms and
          problems.
        </p>

        <div className="mt-12 flex flex-wrap gap-2.5" aria-label="Filter projects by category">
          {categories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.13em] transition-colors ${
                  isActive
                    ? 'border-[#f2b33d] bg-[#f2b33d] text-[#141412]'
                    : 'border-white/[0.13] bg-transparent text-[#a8a49b] hover:border-[#f2b33d] hover:text-[#f2b33d]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-[22px] grid grid-cols-1 gap-[22px] min-[761px]:grid-cols-2 min-[1021px]:grid-cols-3">
          {visibleProjects.map((project) => {
            const projectIndex = projects.indexOf(project);
            const isArchived = project.status.toLowerCase() === 'archived';
            return (
              <article
                key={project.title}
                className="flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-white/[0.13] bg-[#1d1d1a]"
              >
                <div className="relative aspect-[16/9.4] overflow-hidden bg-[#1d1d1a]">
                  <Link
                    href={getDetailPath(project)}
                    aria-label={`View ${project.title} details`}
                    className="block h-full w-full"
                  >
                    <ProjectArt project={project} index={projectIndex} />
                  </Link>
                  <span className="absolute left-4 top-4 max-w-[46%] truncate rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.13em] text-[#f4f2ec] backdrop-blur-md">
                    {project.category}
                  </span>
                  <span className="absolute right-4 top-4 flex max-w-[48%] items-center gap-2 truncate rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#f4f2ec] backdrop-blur-md">
                    <span
                      className={`h-2 w-2 rounded-full ${isArchived ? 'bg-[#6f6c64]' : 'bg-[#7bc47f]'}`}
                      aria-hidden="true"
                    />
                    {String(projectIndex + 1).padStart(2, '0')} · {project.status}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-2xl font-bold leading-tight tracking-[-0.025em]">
                    <Link href={getDetailPath(project)} className="transition-colors hover:text-[#f2b33d]">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-3 flex-1 text-[15px] leading-[1.65] text-[#a8a49b]">
                    {project.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                    {project.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-full border border-white/[0.13] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#a8a49b]"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>

                  {project.slug === 'atuthin' && (
                    <a
                      href="https://www.atuthin.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#f2b33d] px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#141412] transition-colors hover:bg-[#f4f2ec]"
                    >
                      Live view
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-center gap-6">
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#6f6c64]" aria-live="polite">
            SHOWING {visibleProjects.length} OF {filteredProjects.length} PROJECTS
          </p>
          {activeCategory === 'All' && !expanded && (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-label="Load more projects"
              className="border border-white/[0.13] px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#f4f2ec] transition-colors hover:border-[#f2b33d] hover:text-[#f2b33d]"
            >
              Load more projects
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
