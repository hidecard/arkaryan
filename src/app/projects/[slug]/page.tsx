import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle, ExternalLink, Github, Play } from 'lucide-react';
import { AnimatedSection } from '@/components/shared/animated-section';
import {
  dynamicProjectSlugs,
  getProjectBySlug,
} from '@/data/projects';
import {
  archiveDetailExtras,
  archiveProjects,
  projectDetailExtras,
} from '@/data/project-details';

const allDetailSlugs = [
  ...dynamicProjectSlugs,
  ...archiveProjects.map((project) => project.slug),
];

function findProject(slug: string) {
  return (
    getProjectBySlug(slug) ??
    archiveProjects.find((project) => project.slug === slug)
  );
}

// Only the projects without a static route folder under src/app/projects/
// are served here, so this never clashes with the existing detail pages.
export function generateStaticParams() {
  return allDetailSlugs.map((slug) => ({ slug }));
}

const PROJECT_OG_IMAGES: Record<string, string> = {'atuthin': '/projects/atuthin.webp', 'codexa-scanner': '/projects/codexa-scanner.webp', 'css-labs': '/projects/css-labs.webp', 'db-quick-browser': '/projects/db-quick-browser.webp', 'mm-career-ai': '/projects/mm-career-ai.webp', 'mm-cut': '/projects/mm-cut.webp', 'mm-exam': '/projects/mm-exam.webp', 'mm-kids-code': '/projects/mm-kids-code.webp', 'mm-lang-exam': '/projects/mm-lang-exam.webp', 'smartzay': '/projects/smartzay.webp', 'wecare': '/projects/wecare.webp', 'ybs-ai': '/projects/ybs-ai.webp', 'zap-ai-tool': '/projects/zap-ai-tool.webp', 'zepa-lang': '/projects/zepa-lang.webp', 'zepa-studio': '/projects/zepa-studio.webp'};
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return { title: 'Project Not Found', robots: { index: false, follow: false } };
  const url = `https://www.arkaryan.net/projects/${project.slug}`;
  const image = PROJECT_OG_IMAGES[project.slug] ?? '/og-image.webp';
  return {
    title: project.title,
    description: project.description,
    keywords: [project.title, project.category, ...project.technologies, 'Arkar Yan', 'Myanmar AI'],
    authors: [{ name: 'Arkar Yan', url: 'https://www.arkaryan.net' }],
    alternates: { canonical: url },
    openGraph: { title: `${project.title} | Arkar Yan`, description: project.description, url, siteName: 'Arkar Yan', locale: 'en_US', type: 'article', images: [{ url: image, alt: project.title }] },
    twitter: { card: 'summary_large_image', title: `${project.title} | Arkar Yan`, description: project.description, images: [image] },
    robots: { index: true, follow: true },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project || !allDetailSlugs.includes(slug)) {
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

  const extra =
    projectDetailExtras[slug] ?? archiveDetailExtras[slug];
  const overviewParagraphs = extra?.overview?.length
    ? extra.overview
    : paragraphs;
  const featureList = project.features?.length
    ? project.features
    : extra?.features;

  return (
    <div className="bg-[#050B1E] font-sans text-[#F4F7FF]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'CreativeWork', name: project.title, description: project.description, url: `https://www.arkaryan.net/projects/${project.slug}`, image: `https://www.arkaryan.net${PROJECT_OG_IMAGES[project.slug] ?? '/og-image.webp'}`, keywords: project.technologies.join(', '), author: { '@type': 'Person', name: 'Arkar Yan', url: 'https://www.arkaryan.net' } }) }} />
      {/* Hero Section */}
      <section className="border-b border-white/[0.13]">
        <div className="preview-wrap pb-[clamp(48px,8vw,96px)] pt-28">
          <AnimatedSection>
            <Link
              href="/selected-work"
              className="mb-10 inline-flex min-h-[44px] items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9FB0CC] transition-colors hover:text-[#60A5FA]"
            >
              <ArrowLeft className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              Back to selected work
            </Link>

            <p className="preview-label text-[#60A5FA]">Project — {project.category}</p>

            <h1 className="mt-6 font-sans text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#F4F7FF]">
              {project.title}
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-[#9FB0CC] md:text-xl">
              {project.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full border border-white/[0.13] px-3.5 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
                {project.category}
              </span>
              <span className="inline-flex items-center rounded-full border border-white/[0.13] px-3.5 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
                {project.status}
              </span>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#2563EB] px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#1D4ED8]"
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
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-white/[0.13] px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F7FF] transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA]"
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
              <div className="rounded-3xl border border-white/[0.13] bg-[#0A1633] p-6 md:p-8">
                <h2 className="mb-5 font-sans text-2xl font-bold tracking-[-0.02em] text-[#F4F7FF] md:text-3xl">
                  Project Overview
                </h2>
                <div className="space-y-4">
                  {overviewParagraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 64)}
                      className="whitespace-pre-line break-words leading-relaxed text-[#9FB0CC]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {featureList && featureList.length > 0 && (
                <div className="rounded-3xl border border-white/[0.13] bg-[#0A1633] p-6 md:p-8">
                  <h2 className="mb-5 font-sans text-2xl font-bold tracking-[-0.02em] text-[#F4F7FF] md:text-3xl">
                    What it includes
                  </h2>
                  <ul className="space-y-3">
                    {featureList.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed text-[#9FB0CC]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {extra?.stats && extra.stats.length > 0 && (
                <div className="rounded-3xl border border-white/[0.13] bg-[#0A1633] p-6 md:p-8">
                  <h2 className="mb-5 font-sans text-2xl font-bold tracking-[-0.02em] text-[#F4F7FF] md:text-3xl">
                    At a glance
                  </h2>
                  <dl className="grid grid-cols-2 gap-5 sm:grid-cols-3">
                    {extra.stats.map((stat) => (
                      <div key={stat.label}>
                        <dd className="font-sans text-2xl font-extrabold tracking-[-0.02em] text-[#F4F7FF]">
                          {stat.value}
                        </dd>
                        <dt className="mt-1 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9FB0CC]">
                          {stat.label}
                        </dt>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <div className="rounded-3xl border border-white/[0.13] bg-[#0A1633] p-6 md:p-8">
                <h2 className="mb-5 font-sans text-2xl font-bold tracking-[-0.02em] text-[#F4F7FF] md:text-3xl">
                  Technologies
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-full border border-white/[0.13] px-3.5 py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[#9FB0CC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/[0.13] bg-[#0A1633] p-6 md:p-8">
                <h2 className="mb-6 font-sans text-2xl font-bold tracking-[-0.02em] text-[#F4F7FF] md:text-3xl">
                  Role &amp; Status
                </h2>
                <dl className="grid gap-6 sm:grid-cols-3">
                  <div>
                    <dt className="mb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9FB0CC]">
                      Role
                    </dt>
                    <dd className="font-medium text-[#F4F7FF]">{project.role}</dd>
                  </div>
                  <div>
                    <dt className="mb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9FB0CC]">
                      Period
                    </dt>
                    <dd className="font-medium text-[#F4F7FF]">{project.period}</dd>
                  </div>
                  <div>
                    <dt className="mb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9FB0CC]">
                      Status
                    </dt>
                    <dd className="font-medium text-[#F4F7FF]">{project.status}</dd>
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
