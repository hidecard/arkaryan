import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface NextSectionCtaProps {
  title: string;
  href: string;
}

export default function NextSectionCta({ title, href }: NextSectionCtaProps) {
  return (
    <section aria-label={`Next: ${title}`} className="bg-[#141412] text-[#f4f2ec]">
      <div className="preview-wrap pb-[clamp(72px,10vw,130px)]">
        <div className="border-t border-white/[0.13] pt-10 min-[761px]:pt-14">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a867e]">
            Next
          </p>
          <Link
            href={href}
            aria-label={`Next: ${title}`}
            className="group mt-4 inline-flex min-h-[44px] items-center gap-4 font-heading text-[clamp(40px,7vw,84px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f4f2ec] transition-colors hover:text-[#f2b33d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b33d] focus-visible:ring-offset-4 focus-visible:ring-offset-[#141412]"
          >
            {title}
            <ArrowUpRight
              className="h-[0.7em] w-[0.7em] shrink-0 text-[#e8262d] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
