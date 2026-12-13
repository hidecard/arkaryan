'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';

import Reveal from '@/components/reveal';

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
  'min-h-[48px] w-full rounded-[16px] border border-[#E2E8F0] bg-white px-4 py-3 text-[15px] text-[#0B1B3A] outline-none transition-colors placeholder:text-[#5B6B82] focus:border-[#2563EB] focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 motion-reduce:transition-none';

const labelClassName =
  'mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-[#5B6B82]';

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
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-[#F7F9FC] font-sans text-[#0B1B3A]"
    >
      <div className="topo-light pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 pb-24 pt-16 sm:px-8 md:pb-32 md:pt-24">
        <Reveal>
          <p className="inline-flex items-center rounded-full border border-[#2563EB]/30 bg-[#2563EB]/[0.08] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1D4ED8]">
            07 — Contact
          </p>
          <h2 className="mt-7 max-w-5xl text-[clamp(40px,6vw,72px)] font-extrabold leading-[1.02] tracking-[-0.03em]">
            Let&apos;s make something <span className="text-[#2563EB]">useful.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 rounded-[32px] border border-[#E2E8F0] bg-white p-6 shadow-[0_28px_70px_rgba(11,27,58,0.1)] sm:p-8 min-[1021px]:p-10">
            <div className="grid gap-12 min-[1021px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] min-[1021px]:gap-14">
              <div className="min-w-0">
                <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
                  {contactRows.map((row) => {
                    const content = (
                      <>
                        <span className="min-w-0">
                          <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#5B6B82]">
                            {row.label}
                          </span>
                          <span className="mt-1.5 block break-words text-[clamp(19px,2.4vw,26px)] font-extrabold leading-tight tracking-[-0.02em] transition-colors group-hover:text-[#1D4ED8]">
                            {row.value}
                          </span>
                        </span>
                        {row.href ? (
                          <span
                            aria-hidden="true"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/[0.08] text-[#1D4ED8] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                          >
                            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                          </span>
                        ) : (
                          <span className="h-10 w-10 shrink-0" aria-hidden="true" />
                        )}
                      </>
                    );
                    const className =
                      'group flex min-h-[44px] items-center justify-between gap-5 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2';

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

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 motion-reduce:transition-none"
                  >
                    {copied ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                    {copied ? 'Copied' : 'Copy email'}
                  </button>
                  <span aria-live="polite" className="text-sm font-medium text-[#5B6B82]">
                    {copied
                      ? `Copied ${EMAIL}`
                      : copyFailed
                        ? `Copy failed — email is ${EMAIL}`
                        : ''}
                  </span>
                </div>
              </div>

              <div className="min-w-0 rounded-[24px] border border-[#E2E8F0] bg-[#F7F9FC] p-6 sm:p-8">
                <h3 className="text-[clamp(28px,3.4vw,40px)] font-extrabold leading-none tracking-[-0.025em]">
                  Send a message
                </h3>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#5B6B82]">
                  Tell me a little about your project. Submitting opens your email app with the
                  message addressed to {EMAIL} — nothing is sent from this page.
                </p>

                <form onSubmit={handleSubmit} className="mt-7">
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
                    className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[#2563EB] px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 motion-reduce:transition-none min-[761px]:w-auto"
                  >
                    Send via email
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
