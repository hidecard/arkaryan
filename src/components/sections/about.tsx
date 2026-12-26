import Link from 'next/link';
import Image from 'next/image';
import Reveal from '@/components/reveal';

const facts = [
  { value: '2014', label: 'Building independently since' },
  { value: 'Web · Mobile · AI · Developer Tools', label: 'Areas of work' },
  { value: 'Yangon', label: 'Myanmar' },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-[#050B1E] pb-[clamp(72px,10vw,130px)] pt-28 text-[#F4F7FF] sm:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_15%_10%,#0A1633_0%,#050B1E_65%)]"
      />
      <div aria-hidden="true" className="topo-dark pointer-events-none absolute inset-0 opacity-60" />

      <div className="preview-wrap relative grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <figure className="relative mx-auto w-full max-w-[440px] lg:mx-0">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[32px] sm:-inset-6 bg-[#2563EB]/15 blur-3xl"
            />
            <div className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-[#0A1633]">
              <Image
                src="/profile.jpg"
                alt="Portrait of Arkar Yan"
                width={1219}
                height={1659}
                sizes="(max-width: 1024px) 440px, 440px"
                className="aspect-[4/5] w-full object-cover [mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B1E]/70 via-transparent to-transparent"
              />
              <figcaption className="absolute bottom-5 left-5 inline-flex min-h-[36px] items-center rounded-full border border-white/10 bg-[#050B1E]/60 px-4 text-[11px] font-bold tracking-[0.16em] text-[#F4F7FF] backdrop-blur-md">
                YANGON, MYANMAR
              </figcaption>
            </div>
          </figure>
        </Reveal>

        <Reveal delay={0.1} className="min-w-0">
          <p className="inline-flex min-h-[36px] items-center rounded-full border border-white/10 bg-white/[0.06] px-4 text-[11px] font-bold tracking-[0.18em] text-[#9FB0CC]">
            02 — ABOUT
          </p>

          <h2 className="mt-6 font-heading text-[clamp(56px,8vw,104px)] font-extrabold leading-[0.98] tracking-[-0.03em]">
            <span className="text-[#2563EB]">Arkar</span> Yan
          </h2>

          <p className="mt-5 max-w-xl text-[clamp(24px,3vw,36px)] font-bold leading-[1.15] tracking-[-0.02em]">
            Ideas are only useful when they become{' '}
            <span className="text-[#60A5FA]">real.</span>
          </p>

          <div className="mt-7 grid max-w-2xl gap-5 text-[17px] leading-[1.75] text-[#9FB0CC]">
            <p>
              I&apos;m Arkar Yan — a product engineer based in Yangon, Myanmar. I build practical
              web and mobile products, AI features, and developer tools with a focus on useful,
              dependable software.
            </p>
            <p>
              My work is shaped by teaching: I break problems down until the solution is clear,
              then build it to last.
            </p>
          </div>

          <dl className="mt-10 grid border-y border-white/[0.08] sm:grid-cols-3">
            {facts.map((fact, index) => (
              <div
                key={fact.value}
                className={`py-6 sm:px-6 sm:first:pl-0 ${
                  index > 0 ? 'border-t border-white/[0.08] sm:border-l sm:border-t-0' : ''
                }`}
              >
                <dt className="font-heading text-[clamp(22px,2.6vw,32px)] font-extrabold leading-[1.1] tracking-[-0.02em]">
                  {fact.value}
                </dt>
                <dd className="mt-2 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-[#9FB0CC]">
                  {fact.label}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/selected-work"
              className="inline-flex min-h-[48px] items-center rounded-full bg-[#2563EB] px-6 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center rounded-full border border-white/25 bg-white/[0.04] px-6 text-sm font-semibold text-[#F4F7FF] transition-colors hover:border-[#2563EB] hover:text-white"
            >
              Start a conversation
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
