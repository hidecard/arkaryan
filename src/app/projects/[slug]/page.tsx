import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle, ExternalLink, Github, Play } from 'lucide-react';
import { AnimatedSection } from '@/components/shared/animated-section';
import {
  dynamicProjectSlugs,
  getProjectBySlug,
} from '@/data/projects';

// Only the projects without a static route folder under src/app/projects/
// are served here, so this never clashes with the existing detail pages.
export function generateStaticParams() {
  return dynamicProjectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Project not found' };
  }
  return {
    title: `${project.title} | Arkar Yan`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || !dynamicProjectSlugs.includes(slug)) {
    notFound();
  }

  const paragraphs = project.detailedDescription
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    // The first line of detailedDescription repeats the project title.
    .map((paragraph) =>
      paragraph.startsWith(`${project.title}\n`)
        ? paragraph.slice(project.title.length + 1).trim()
        : paragraph
    )
    .filter(Boolean)
    // Live/Source buttons already carry these links, so drop the raw
    // "Live: <url>" / "Source: <url>" label lines from the body copy.
    .map((paragraph) =>
      paragraph
        .split('\n')
        .filter((line) => !/^\s*(Live|Source):/.test(line))
        .join('\n')
        .trim()
    )
    .filter(Boolean);

  return (
    <div className="bg-[#141412] font-body text-[#f4f2ec]">
      {/* Hero Section */}
      <section className="border-b border-white/[0.13]">
        <div className="preview-wrap py-[clamp(48px,8vw,96px)]">
          <AnimatedSection>
            <Link
              href="/selected-work"
              className="mb-10 inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a8a49b] transition-colors hover:text-[#f2b33d]"
            >
              <ArrowLeft className="h-4 w-4 text-[#e8262d]" aria-hidden="true" />
              Back to selected work
            </Link>

            <p className="preview-label text-[#e8262d]">Project — {project.category}</p>

            <h1 className="mt-6 font-heading text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f4f2ec]">
              {project.title}
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-[#a8a49b] md:text-xl">
              {project.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full border border-white/[0.13] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f2b33d]">
                {project.category}
              </span>
              <span className="inline-flex items-center rounded-full border border-white/[0.13] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7bc47f]">
                {project.status}
              </span>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#e8262d] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c4141a]"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Live View
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.source && project.slug !== 'atuthin' && (
                <a
                  href={project.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-white/[0.13] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#f4f2ec] transition-colors hover:border-[#f2b33d] hover:text-[#f2b33d]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  View Source
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Details */}
      <section>
        <div className="preview-wrap py-[clamp(48px,8vw,96px)]">
          <AnimatedSection delay={200}>
            <div className="space-y-6">
              <div className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] p-6 md:p-8">
                <h2 className="mb-5 font-heading text-2xl font-bold tracking-[-0.02em] text-[#f4f2ec] md:text-3xl">
                  Project Overview
                </h2>
                <div className="space-y-4">
                  {paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 64)}
                      className="whitespace-pre-line break-words leading-relaxed text-[#a8a49b]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {project.features && project.features.length > 0 && (
                <div className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] p-6 md:p-8">
                  <h2 className="mb-5 font-heading text-2xl font-bold tracking-[-0.02em] text-[#f4f2ec] md:text-3xl">
                    What it includes
                  </h2>
                  <ul className="space-y-3">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#7bc47f]"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed text-[#a8a49b]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] p-6 md:p-8">
                <h2 className="mb-5 font-heading text-2xl font-bold tracking-[-0.02em] text-[#f4f2ec] md:text-3xl">
                  Technologies
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-full border border-white/[0.13] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#a8a49b]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] p-6 md:p-8">
                <h2 className="mb-6 font-heading text-2xl font-bold tracking-[-0.02em] text-[#f4f2ec] md:text-3xl">
                  Role &amp; Status
                </h2>
                <dl className="grid gap-6 sm:grid-cols-3">
                  <div>
                    <dt className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a867e]">
                      Role
                    </dt>
                    <dd className="font-medium text-[#f4f2ec]">{project.role}</dd>
                  </div>
                  <div>
                    <dt className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a867e]">
                      Period
                    </dt>
                    <dd className="font-medium text-[#f4f2ec]">{project.period}</dd>
                  </div>
                  <div>
                    <dt className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a867e]">
                      Status
                    </dt>
                    <dd className="font-medium text-[#f4f2ec]">{project.status}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
