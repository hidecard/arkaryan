'use client';

import { useEffect, useRef, useState } from 'react';

import Reveal from '@/components/reveal';

const experiences = [
  {
    title: 'Founder & Creator',
    company: 'AtuThin',
    period: '2026 — Present',
    type: 'Founder',
    description:
      'Founded AtuThin (atuthin.com), a free self-study education platform with 396 courses and 40,133 lessons covering programming, languages, GED and Grade 12.',
    bullets: [
      '396 courses / 40,133 lessons published',
      'Step-by-step self-study lesson design',
      'Web platform and learner experience',
    ],
  },
  {
    title: 'Founder & Creator',
    company: 'YBS AI',
    period: '2025 — Present',
    type: 'Founder',
    description:
      'Founded YBS AI, an intelligent bus route guide for Yangon with offline functionality, NFC card reading, BFS routing and Burmese voice alerts, published on Google Play.',
    bullets: [
      'Yangon bus route guidance with BFS routing',
      'Offline functionality and NFC card reading',
      'Burmese voice alerts',
    ],
  },
  {
    title: 'Programming Instructor & Project Manager',
    company: 'YHA Computer',
    period: '2024 — Present',
    type: 'Full-time',
    description:
      'Leading development projects and teaching full-stack web and mobile frameworks to students and junior developers.',
    bullets: [
      'Full-stack web and mobile instruction',
      'Student project delivery and mentoring',
      'Development project leadership',
    ],
  },
  {
    title: 'Founder',
    company: 'Power Agriculture Myanmar',
    period: '2022 — 2024',
    type: 'Founder',
    description:
      'Established an agricultural brand and managed the supply chain, label design, and distribution of agricultural nutrient and pest control products.',
    bullets: [
      'Founded Power Agriculture brand',
      'Managed agricultural product supply chain',
      'Designed custom packaging and distribution networks',
    ],
  },
  {
    title: 'Cybersecurity Consultant',
    company: 'Myanmar Cyber Ghost',
    period: '2020 — Present',
    type: 'Consulting',
    description:
      'Sharing practical security knowledge and providing protection strategies for individuals and organizations.',
    bullets: [
      'Security audits for local businesses',
      'Cybersecurity curriculum design',
      'Incident response guidance',
    ],
  },
  {
    title: 'Founder & CEO',
    company: 'k Square',
    period: '2019 — Present',
    type: 'Founder',
    description:
      'Directing a software firm focused on custom enterprise solutions and SaaS architecture.',
    bullets: [
      'Founded k Square software firm',
      'Custom enterprise SaaS deliveries',
      'Team leadership and client relations',
    ],
  },
  {
    title: 'Independent Software Developer',
    company: 'Freelance',
    period: '2014 — Present',
    type: 'Freelance',
    description:
      'Building and delivering software products and client solutions since 2014, alongside teaching and mentoring.',
    bullets: [
      'Building digital products independently since 2014',
      'Selected product and client work',
      'Teaching and mentoring experience',
    ],
  },
];

export default function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const entryRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const entries = entryRefs.current.filter(
      (entry): entry is HTMLElement => entry !== null,
    );
    if (entries.length === 0) return;

    // Start with the entry closest to the middle of the viewport so an
    // anchor jump or a short page never leaves everything dimmed.
    const mid = window.innerHeight / 2;
    let closest = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    entries.forEach((entry, index) => {
      const rect = entry.getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height / 2 - mid);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = index;
      }
    });
    setActiveIndex(closest);

    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (observed) => {
        observed.forEach((item) => {
          if (item.isIntersecting) {
            const index = entries.indexOf(item.target as HTMLElement);
            if (index >= 0) setActiveIndex(index);
          }
        });
      },
      // A narrow band around the vertical middle of the viewport: an entry
      // brightens as it passes through the centre of the screen.
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );
    entries.forEach((entry) => observer.observe(entry));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#050B1E] to-[#0A1633] font-sans text-[#F4F7FF]"
    >
      <div className="topo-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 py-24 sm:px-8 md:py-32">
        <Reveal>
          <p className="inline-flex items-center rounded-full border border-[#2563EB]/40 bg-[#2563EB]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#A9C2FF]">
            03 — Experience
          </p>
          <h2 className="mt-7 text-[clamp(40px,6vw,72px)] font-extrabold leading-[1.02] tracking-[-0.03em]">
            Building since <span className="text-[#2563EB]">2014.</span>
          </h2>
        </Reveal>

        <div className="relative mt-16">
          {/* Vertical rail */}
          <div
            className="absolute bottom-6 left-[19px] top-6 w-px bg-gradient-to-b from-[#2563EB]/70 via-white/10 to-white/[0.04] sm:left-[23px]"
            aria-hidden="true"
          />
          <ol className="space-y-6">
            {experiences.map((experience, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={`${experience.company}-${experience.period}`} className="relative pl-14 sm:pl-20">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-7 flex h-10 w-10 items-center justify-center rounded-full border text-[13px] font-extrabold transition-all duration-500 motion-reduce:transition-none sm:h-12 sm:w-12 sm:text-sm ${
                      isActive
                        ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-[0_0_28px_rgba(37,99,235,0.65)]'
                        : 'border-white/15 bg-[#0A1633] text-[#9FB0CC]'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <Reveal delay={index * 0.05}>
                    <article
                      ref={(node) => {
                        entryRefs.current[index] = node;
                      }}
                      className={`rounded-[24px] border bg-white/[0.03] p-6 transition-all duration-500 motion-reduce:transition-none sm:p-8 ${
                        isActive
                          ? 'border-[#2563EB]/50 opacity-100 shadow-[0_0_44px_rgba(37,99,235,0.28)]'
                          : 'border-white/[0.08] opacity-[0.55]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center rounded-full bg-[#2563EB] px-3.5 py-1.5 text-[12px] font-bold tracking-wide text-white">
                          {experience.period}
                        </span>
                        <span className="inline-flex items-center rounded-full border border-white/15 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#9FB0CC]">
                          {experience.type}
                        </span>
                      </div>

                      <h3 className="mt-5 text-[clamp(26px,3.6vw,42px)] font-extrabold leading-[1.08] tracking-[-0.025em]">
                        {experience.title}
                      </h3>
                      <p className="mt-2.5 text-[13px] font-bold uppercase tracking-[0.16em] text-[#A9C2FF]">
                        {experience.company}
                      </p>
                      <p className="mt-5 max-w-3xl text-[16px] leading-[1.75] text-[#9FB0CC]">
                        {experience.description}
                      </p>
                      <ul className="mt-6 grid gap-3 min-[761px]:grid-cols-3">
                        {experience.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-3 text-[14px] leading-[1.6] text-[#9FB0CC]">
                            <span className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
