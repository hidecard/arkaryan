import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface NextSectionCtaProps {
  title: string;
  href: string;
}

export default function NextSectionCta({ title, href }: NextSectionCtaProps) {
  return (
    <section aria-label={`Next: ${title}`} className="relative overflow-hidden bg-[#050B1E] text-[#F4F7FF]">
      <div aria-hidden="true" className="topo-dark pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_50%_110%,#0A1633_0%,transparent_70%)]"
      />
      <div className="preview-wrap relative pb-[clamp(72px,10vw,130px)]">
        <div className="border-t border-white/[0.08] pt-10 min-[761px]:pt-14">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9FB0CC]">
            Next
          </p>
          <Link
            href={href}
            aria-label={`Next: ${title}`}
            className="group mt-4 inline-flex min-h-[44px] items-center gap-4 font-heading text-[clamp(40px,7vw,84px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#F4F7FF] transition-colors hover:text-[#60A5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050B1E]"
          >
            {title}
            <span className="flex h-[0.85em] w-[0.85em] shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white transition-colors group-hover:bg-[#1D4ED8]">
              <ArrowUpRight
                className="h-[0.45em] w-[0.45em] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
