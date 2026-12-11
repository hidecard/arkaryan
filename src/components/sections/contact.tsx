import { ArrowUpRight } from 'lucide-react';

interface ContactRow {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

const contactRows: ContactRow[] = [
  {
    label: 'Email',
    value: 'info@arkaryan.net',
    href: 'mailto:info@arkaryan.net',
  },
  {
    label: 'Phone',
    value: '+95 975 843 0371',
    href: 'tel:+959758430371',
  },
  {
    label: 'Based in',
    value: 'Yangon, Myanmar',
  },
  {
    label: 'GitHub',
    value: 'github.com/hidecard',
    href: 'https://github.com/hidecard',
    external: true,
  },
  {
    label: 'Telegram',
    value: '@hidecard1',
    href: 'https://t.me/hidecard1',
    external: true,
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="preview-section bg-[#141412] pb-[clamp(72px,10vw,130px)] text-[#f4f2ec]">
      <div className="preview-wrap">
        <p className="preview-label text-[#e8262d]">07 — Contact</p>
        <h2 className="preview-h2 mt-7 max-w-5xl">
          Let&apos;s make something <span className="text-[#e8262d]">useful.</span>
        </h2>

        <div className="mt-16 border-t border-white/[0.13]">
          {contactRows.map((row) => {
            const content = (
              <>
                <span className="col-span-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6f6c64] min-[761px]:col-span-1">
                  {row.label}
                </span>
                <span className="min-w-0 break-words font-heading text-[clamp(28px,4.5vw,56px)] font-extrabold leading-none tracking-[-0.04em] transition-colors group-hover:text-[#f2b33d]">
                  {row.value}
                </span>
                {row.href ? (
                  <ArrowUpRight
                    className="h-7 w-7 shrink-0 text-[#e8262d] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                ) : (
                  <span className="h-7 w-7 shrink-0" aria-hidden="true" />
                )}
              </>
            );
            const className =
              'group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 border-b border-white/[0.13] py-7 min-[761px]:grid-cols-[180px_minmax(0,1fr)_auto] min-[761px]:py-8';

            return row.href ? (
              <a
                key={row.label}
                href={row.href}
                {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={className}
              >
                {content}
              </a>
            ) : (
              <div key={row.label} className={className}>
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
