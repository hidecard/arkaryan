import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import Reveal from '@/components/reveal';

const services = [
  {
    number: '01',
    title: 'Product engineering',
    description:
      'From a clear brief to a dependable, responsive product that is ready to ship.',
    audience: 'Startups and product teams',
    duration: '4–12 weeks',
    bullets: [
      'Full product lifecycle — discovery, design, build and launch',
      'Responsive web and mobile frontends',
      'API design, databases and production deployment',
    ],
    tags: ['TypeScript', 'React', 'Laravel', 'Rust', 'Flutter'],
  },
  {
    number: '02',
    title: 'Web & mobile apps',
    description:
      'Thoughtful interfaces and strong technical foundations across web, Flutter and native Android.',
    audience: 'Businesses needing web + mobile',
    duration: '6–16 weeks',
    bullets: [
      'Custom web applications (React, Laravel, Inertia.js)',
      'Flutter cross-platform mobile apps',
      'Native Android (Java, OpenVPN)',
    ],
    tags: ['React', 'Laravel', 'Inertia.js', 'Flutter', 'Native Android'],
  },
  {
    number: '03',
    title: 'AI & automation',
    description:
      'Useful AI features and workflows that solve a real problem instead of adding noise.',
    audience: 'Teams adding practical AI',
    duration: '3–8 weeks',
    bullets: [
      'Gemini AI integrations and assistants',
      'AI-generated code sandboxing (Wasmtime)',
      'Routing, recommendation and voice-alert features',
    ],
    tags: ['Gemini AI', 'Wasmtime', 'Routing', 'Voice alerts'],
  },
  {
    number: '04',
    title: 'Teaching & mentoring',
    description:
      'Practical guidance for people learning to build, debug and think like developers.',
    audience: 'Students & junior developers',
    duration: 'Ongoing',
    bullets: [
      'Full-stack web & mobile bootcamps',
      '1-on-1 code reviews and debugging',
      'Cybersecurity fundamentals labs',
    ],
    tags: ['Bootcamps', 'Code reviews', 'Debugging', 'Security labs'],
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#0A1633] to-[#050B1E] font-sans text-[#F4F7FF]"
    >
      <div className="topo-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 py-24 sm:px-8 md:py-32">
        <Reveal>
          <p className="inline-flex items-center rounded-full border border-[#2563EB]/40 bg-[#2563EB]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#A9C2FF]">
            05 — What I do
          </p>
          <div className="mt-7 grid gap-8 min-[1021px]:grid-cols-[minmax(0,1fr)_minmax(280px,0.42fr)] min-[1021px]:items-end">
            <h2 className="text-[clamp(40px,6vw,72px)] font-extrabold leading-[1.02] tracking-[-0.03em]">
              From first idea to finished <span className="text-[#2563EB]">product.</span>
            </h2>
            <p className="max-w-md text-[17px] leading-[1.75] text-[#9FB0CC]">
              I work across strategy, design and engineering to make digital work feel simple and
              human.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-5 min-[1021px]:grid-cols-2">
          {services.map((service, index) => (
            <Reveal delay={index * 0.05} className="h-full min-w-0">
              <article
                key={service.number}
                className="group flex h-full min-w-0 flex-col rounded-[24px] border border-white/[0.08] bg-[#0A1633]/80 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.28)] transition-colors duration-300 hover:border-[#2563EB]/50 motion-reduce:transition-none sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#2563EB]/15 text-sm font-extrabold text-[#A9C2FF] ring-1 ring-inset ring-[#2563EB]/40">
                    {service.number}
                  </span>
                  <ArrowUpRight
                    className="h-6 w-6 shrink-0 text-[#2563EB] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 text-[clamp(28px,3.4vw,40px)] font-extrabold leading-[1.05] tracking-[-0.025em]">
                  {service.title}
                </h3>
                <p className="mt-4 text-[16px] leading-[1.7] text-[#9FB0CC]">{service.description}</p>

                <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9FB0CC]">For</dt>
                    <dd className="mt-1.5 text-[14px] font-semibold text-[#F4F7FF]">{service.audience}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9FB0CC]">Timeline</dt>
                    <dd className="mt-1.5 text-[14px] font-semibold text-[#F4F7FF]">{service.duration}</dd>
                  </div>
                </dl>

                <ul className="mt-7 space-y-3.5 border-t border-white/[0.08] pt-7">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-[15px] leading-[1.65] text-[#9FB0CC]">
                      <span className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${service.title} focus areas`}>
                  {service.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 px-3 py-1.5 text-[12px] font-semibold text-[#C7D7FF]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Link
                    href="/contact"
                    aria-label={`Discuss ${service.title}`}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9C2FF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050B1E] motion-reduce:transition-none"
                  >
                    Discuss
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-6 rounded-[24px] border border-[#2563EB]/40 bg-gradient-to-r from-[#2563EB]/25 via-[#0A1633] to-[#050B1E] p-6 sm:p-8">
            <h3 className="text-[clamp(28px,3.5vw,44px)] font-extrabold leading-none tracking-[-0.03em]">
              Have a project in mind?
            </h3>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#2563EB] px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9C2FF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050B1E] motion-reduce:transition-none"
            >
              Get in touch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
