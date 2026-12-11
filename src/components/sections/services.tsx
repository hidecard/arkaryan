import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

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
    <section id="services" className="preview-section bg-[#141412] text-[#f4f2ec]">
      <div className="preview-wrap">
        <p className="preview-label text-[#e8262d]">04 — What I do</p>
        <div className="mt-7 grid gap-8 min-[1021px]:grid-cols-[minmax(0,1fr)_minmax(280px,0.42fr)] min-[1021px]:items-end">
          <h2 className="preview-h2">
            From first idea to finished{' '}
            <span className="text-[#f2b33d]">product.</span>
          </h2>
          <p className="max-w-md text-[17px] leading-[1.75] text-[#a8a49b]">
            I work across strategy, design and engineering to make digital work feel simple and
            human.
          </p>
        </div>

        <div className="mt-16 border-t border-white/[0.13]">
          {services.map((service) => (
            <article
              key={service.number}
              className="group grid gap-9 border-b border-white/[0.13] py-10 transition-colors hover:bg-[#1d1d1a] min-[761px]:-mx-4 min-[761px]:px-4 min-[1021px]:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] min-[1021px]:gap-16 min-[1021px]:py-12"
            >
              <div>
                <p className="font-mono text-sm font-semibold tracking-[0.18em] text-[#e8262d]">
                  {service.number}
                </p>
                <h3 className="mt-4 font-heading text-[clamp(32px,4vw,52px)] font-extrabold leading-none tracking-[-0.04em]">
                  {service.title}
                </h3>
                <p className="mt-5 max-w-xl text-[16px] leading-[1.7] text-[#a8a49b]">
                  {service.description}
                </p>
                <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4 font-mono text-[11px] uppercase tracking-[0.14em]">
                  <div>
                    <dt className="text-[#8a867e]">For</dt>
                    <dd className="mt-1.5 text-[#f4f2ec]">{service.audience}</dd>
                  </div>
                  <div>
                    <dt className="text-[#8a867e]">Timeline</dt>
                    <dd className="mt-1.5 text-[#f4f2ec]">{service.duration}</dd>
                  </div>
                </dl>
              </div>

              <div className="flex gap-6">
                <div className="min-w-0 flex-1">
                  <ul className="space-y-4">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-[15px] leading-[1.65] text-[#a8a49b]">
                        <span className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-[#f2b33d]" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${service.title} focus areas`}>
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/[0.13] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#a8a49b]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    aria-label={`Discuss ${service.title}`}
                    className="mt-7 inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f4f2ec] transition-colors hover:text-[#f2b33d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b33d] focus-visible:ring-offset-4 focus-visible:ring-offset-[#141412]"
                  >
                    Discuss
                    <ArrowRight className="h-4 w-4 text-[#e8262d] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
                <ArrowUpRight className="h-7 w-7 shrink-0 text-[#e8262d] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] p-6 min-[761px]:p-8">
          <h3 className="font-heading text-[clamp(28px,3.5vw,44px)] font-extrabold leading-none tracking-[-0.04em]">
            Have a project in mind?
          </h3>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#e8262d] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c4141a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b33d] focus-visible:ring-offset-4 focus-visible:ring-offset-[#1d1d1a]"
          >
            Get in touch
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
