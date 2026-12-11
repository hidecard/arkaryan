'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const menuItems = [
  { number: '01', href: '/', label: 'Intro' },
  { number: '02', href: '/about', label: 'About' },
  { number: '03', href: '/selected-work', label: 'Selected work' },
  { number: '04', href: '/services', label: 'Services' },
  { number: '05', href: '/experience', label: 'Experience' },
  { number: '06', href: '/skills', label: 'Skills' },
  { number: '07', href: '/contact', label: 'Contact' },
  { number: '08', href: '/blog', label: 'Blog' },
];

function YangonClock() {
  const [time, setTime] = useState('--:--:--');

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Yangon',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <p
      className="hidden font-mono text-[11px] font-medium tracking-[0.18em] text-[#a8a49b] min-[761px]:block"
      aria-label={`Current time in Yangon: ${time}`}
    >
      YANGON&nbsp;&nbsp;{time}
    </p>
  );
}

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="flex min-w-0 items-center gap-3 text-[#f4f2ec]"
      aria-label="Arkar Yan — home"
    >
      <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#e8262d] font-mono text-[13px] font-bold tracking-[0.08em] text-white">
        AY
      </span>
      <span className="truncate font-mono text-[13px] font-semibold tracking-[0.22em]">
        ARKAR YAN
      </span>
    </Link>
  );
}

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [closeMenu, isMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-[100] border-b border-white/[0.13] bg-[#141412]/85 backdrop-blur-xl">
        <div className="preview-wrap flex h-[76px] items-center justify-between gap-6">
          <Logo />

          <div className="flex shrink-0 items-center gap-5 sm:gap-7">
            <YangonClock />
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              aria-controls="site-menu"
              className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#e8262d] text-white transition-colors hover:bg-[#c4141a]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[120] overflow-y-auto bg-[#101010] text-[#f4f2ec]"
        >
          {/* Overlay's own top bar — same 76px height as the site header,
              so nothing from the page or header shows through the menu. */}
          <div className="sticky top-0 z-10 border-b border-white/[0.13] bg-[#101010]">
            <div className="preview-wrap flex h-[76px] items-center justify-between gap-6">
              <Logo onClick={closeMenu} />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#e8262d] text-white transition-colors hover:bg-[#c4141a]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <nav
            className="preview-wrap flex min-h-[calc(100dvh-76px)] flex-col justify-center py-8 min-[761px]:py-12"
            aria-label="Site sections"
          >
            <p className="preview-label mb-6 text-[#e8262d] min-[761px]:mb-8">Menu</p>
            <ul className="divide-y divide-white/[0.13] border-y border-white/[0.13]">
              {menuItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="group flex min-h-[44px] w-full items-baseline gap-5 py-3 text-left sm:gap-8 min-[761px]:py-5"
                  >
                    <span className="font-mono text-sm font-semibold tracking-[0.18em] text-[#e8262d]">
                      {item.number}
                    </span>
                    <span className="font-heading text-[clamp(38px,8vw,84px)] font-extrabold leading-none tracking-[-0.04em] transition-colors group-hover:text-[#f2b33d] group-focus-visible:text-[#f2b33d]">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#8a867e]">
              Arkar Yan — Yangon, Myanmar
            </p>
          </nav>
        </div>
      )}
    </>
  );
}
