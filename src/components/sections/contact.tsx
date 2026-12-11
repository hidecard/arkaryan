'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';

interface ContactRow {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

const EMAIL = 'info@arkaryan.net';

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
    label: 'LinkedIn',
    value: 'linkedin.com/in/arkar-yan-6128a0291',
    href: 'https://www.linkedin.com/in/arkar-yan-6128a0291',
    external: true,
  },
  {
    label: 'Telegram',
    value: '@hidecard1',
    href: 'https://t.me/hidecard1',
    external: true,
  },
];

const projectTypes = [
  'Product engineering',
  'Web & mobile apps',
  'AI & automation',
  'Teaching & mentoring',
  'Other',
];

const inputClassName =
  'min-h-[44px] w-full rounded-[12px] border border-white/[0.13] bg-[#1d1d1a] px-4 py-3 text-[15px] text-[#f4f2ec] outline-none transition-colors placeholder:text-[#8a867e] focus:border-[#f2b33d] focus-visible:ring-2 focus-visible:ring-[#f2b33d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141412]';

const labelClassName =
  'mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a867e]';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [message, setMessage] = useState('');
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => {
      setCopied(false);
      setCopyFailed(false);
    }, 2000);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = `Project enquiry — ${projectType}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Project type: ${projectType}`,
      '',
      message,
    ].join('\n');
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="preview-section bg-[#141412] pb-[clamp(72px,10vw,130px)] text-[#f4f2ec]">
      <div className="preview-wrap">
        <p className="preview-label text-[#e8262d]">07 — Contact</p>
        <h2 className="preview-h2 mt-7 max-w-5xl">
          Let&apos;s make something{' '}
          <span className="text-[#e8262d]">useful.</span>
        </h2>

        <div className="mt-16 border-t border-white/[0.13]">
          {contactRows.map((row) => {
            const content = (
              <>
                <span className="col-span-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a867e] min-[761px]:col-span-1">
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
              'group grid min-h-[44px] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 border-b border-white/[0.13] py-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b33d] focus-visible:ring-offset-4 focus-visible:ring-offset-[#141412] min-[761px]:grid-cols-[180px_minmax(0,1fr)_auto] min-[761px]:py-8';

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

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.13] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f4f2ec] transition-colors hover:border-[#f2b33d] hover:text-[#f2b33d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b33d] focus-visible:ring-offset-4 focus-visible:ring-offset-[#141412]"
          >
            {copied ? (
              <Check className="h-4 w-4 text-[#f2b33d]" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 text-[#e8262d]" aria-hidden="true" />
            )}
            {copied ? 'Copied' : 'Copy email'}
          </button>
          <span aria-live="polite" className="font-mono text-xs text-[#a8a49b]">
            {copied
              ? `Copied ${EMAIL}`
              : copyFailed
                ? `Copy failed — email is ${EMAIL}`
                : ''}
          </span>
        </div>

        <div className="mt-16 grid gap-10 min-[1021px]:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] min-[1021px]:gap-16">
          <div>
            <h3 className="font-heading text-[clamp(32px,4vw,52px)] font-extrabold leading-none tracking-[-0.04em]">
              Send a message
            </h3>
            <p className="mt-5 max-w-md text-[16px] leading-[1.7] text-[#a8a49b]">
              Tell me a little about your project. Submitting opens your email app with the
              message addressed to {EMAIL} — nothing is sent from this page.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] p-6 min-[761px]:p-8">
            <div className="grid gap-5 min-[761px]:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className={labelClassName}>
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your name"
                  className={inputClassName}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className={labelClassName}>
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className={inputClassName}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-project-type" className={labelClassName}>
                Project type
              </label>
              <select
                id="contact-project-type"
                name="projectType"
                value={projectType}
                onChange={(event) => setProjectType(event.target.value)}
                className={inputClassName}
              >
                {projectTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className={labelClassName}>
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={6}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="What are you building?"
                className={`${inputClassName} resize-y leading-relaxed`}
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#e8262d] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c4141a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b33d] focus-visible:ring-offset-4 focus-visible:ring-offset-[#1d1d1a]"
            >
              Send via email
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
