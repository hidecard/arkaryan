'use client';

import Link from 'next/link';
import { ArrowUp } from 'lucide-react';

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/selected-work', label: 'Selected work' },
  { href: '/services', label: 'Services' },
  { href: '/experience', label: 'Experience' },
  { href: '/skills', label: 'Skills' },
  { href: '/contact', label: 'Contact' },
  { href: '/blog', label: 'Blog' },
];

const socialLinks = [
  { href: 'https://github.com/hidecard', label: 'GitHub' },
  { href: 'https://t.me/hidecard1', label: 'Telegram' },
  { href: 'https://www.linkedin.com/in/arkar-yan-6128a0291', label: 'LinkedIn' },
  { href: 'mailto:info@arkaryan.net', label: 'Email' },
];

const linkClassName =
  'inline-flex min-h-[44px] items-center transition-colors hover:text-[#f2b33d]';

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.13] bg-[#141412] text-[#a8a49b]">
      <div className="preview-wrap py-8 font-mono text-[11px] font-medium uppercase tracking-[0.14em]">
        <div className="flex flex-col gap-2 min-[761px]:flex-row min-[761px]:items-start min-[761px]:justify-between min-[761px]:gap-10">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} aria-label={link.label} className={linkClassName}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Social links">
            <ul className="flex flex-wrap gap-x-6">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-label={link.label}
                    {...(link.href.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className={linkClassName}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-4 flex flex-col gap-5 border-t border-white/[0.13] pt-6 min-[761px]:flex-row min-[761px]:items-center min-[761px]:justify-between">
          <p>© 2026 Arkar Yan. All rights reserved.</p>
          <p className="text-[#8a867e]">Full-Stack &amp; AI Product Engineer</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="flex min-h-[44px] w-fit items-center gap-2 font-semibold text-[#f4f2ec] transition-colors hover:text-[#f2b33d]"
          >
            Back to top
            <ArrowUp className="h-4 w-4 text-[#e8262d]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
