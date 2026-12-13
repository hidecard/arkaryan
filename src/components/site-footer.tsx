'use client';

import Link from 'next/link';
import { ArrowUp } from 'lucide-react';

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/selected-work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/experience', label: 'Experience' },
  { href: '/skills', label: 'Skills' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

const socialLinks = [
  { href: 'https://github.com/hidecard', label: 'GitHub' },
  { href: 'https://t.me/hidecard1', label: 'Telegram' },
  { href: 'https://www.linkedin.com/in/arkar-yan-6128a0291', label: 'LinkedIn' },
  { href: 'mailto:info@arkaryan.net', label: 'Email' },
];

const linkClassName =
  'inline-flex min-h-[44px] items-center rounded-full px-2 text-sm font-medium text-[#9FB0CC] transition-colors hover:text-white';

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#050B1E] text-[#F4F7FF]">
      <div aria-hidden="true" className="topo-dark pointer-events-none absolute inset-0" />
      <div className="preview-wrap relative py-10 sm:py-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-3">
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
            <ul className="flex flex-wrap gap-x-3">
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

        <div className="mt-6 flex flex-col gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#9FB0CC]">© 2026 Arkar Yan</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border border-white/10 px-4 text-sm font-semibold text-[#F4F7FF] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
          >
            Back to top
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
