'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  activeSection?: string;
  onSectionClick?: (section: string) => void;
  showScrollNavigation?: boolean;
}

const menuItems = [
  { number: '02', name: 'about', label: 'About' },
  { number: '03', name: 'projects', label: 'Selected work' },
  { number: '04', name: 'services', label: 'Services' },
  { number: '05', name: 'experience', label: 'Experience' },
  { number: '06', name: 'skills', label: 'Skills' },
  { number: '07', name: 'contact', label: 'Contact' },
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

export default function Navigation({ onSectionClick }: NavigationProps) {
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

  const goToSection = (sectionId: string) => {
    closeMenu();
    if (onSectionClick) {
      onSectionClick(sectionId);
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `/#${sectionId}`;
    }
  };

  return (
    <>
      <header className="sticky top-0 z-[100] border-b border-white/[0.13] bg-[#141412]/85 backdrop-blur-xl">
        <div className="preview-wrap flex h-[76px] items-center justify-between gap-6">
          <Link
            href="/"
            onClick={closeMenu}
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

          <div className="flex shrink-0 items-center gap-5 sm:gap-7">
            <YangonClock />
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              aria-controls="site-menu"
              className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#e8262d] text-white transition-colors hover:bg-[#c4141a]"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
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
          className="fixed inset-0 z-[90] overflow-y-auto bg-[#101010] pt-[76px] text-[#f4f2ec]"
        >
          <nav className="preview-wrap flex min-h-full flex-col justify-center py-12" aria-label="Homepage sections">
            <p className="preview-label mb-8 text-[#e8262d]">Menu</p>
            <ul className="divide-y divide-white/[0.13] border-y border-white/[0.13]">
              {menuItems.map((item) => (
                <li key={item.name}>
                  <button
                    type="button"
                    onClick={() => goToSection(item.name)}
                    className="group flex w-full items-baseline gap-5 py-4 text-left sm:gap-8 sm:py-5"
                  >
                    <span className="font-mono text-sm font-semibold tracking-[0.18em] text-[#e8262d]">
                      {item.number}
                    </span>
                    <span className="font-heading text-[clamp(38px,8vw,84px)] font-extrabold leading-none tracking-[-0.04em] transition-colors group-hover:text-[#f2b33d] group-focus-visible:text-[#f2b33d]">
                      {item.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}
