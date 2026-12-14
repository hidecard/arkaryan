'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';

const links = [
  { href: '/', label: 'Home', target: 'home' },
  { href: '/about', label: 'About', target: 'about' },
  { href: '/selected-work', label: 'Work', target: 'projects' },
  { href: '/blog', label: 'Blog', target: null },
  { href: '/contact', label: 'Contact', target: 'contact' },
] as const;

/**
 * Homepage scroll-spy mapping, in DOM order. The folder-stats section
 * (between experience and skills) has no id, so the surrounding About
 * sections cover it. The homepage Latest Blog section (id="blog")
 * lights up Blog while in view; the Blog link itself still navigates
 * to the /blog route (target: null) rather than scrolling in place.
 */
const spySections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'About' },
  { id: 'skills', label: 'About' },
  { id: 'services', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
] as const;

/**
 * Active-pill rules off the homepage:
 * - Home: exact "/" only.
 * - Work: /selected-work and any /projects/* detail page.
 * - About/Blog/Contact: prefix match on their own route.
 * - /services, /experience, /skills intentionally show NO active pill —
 *   highlighting About for them would be misleading. Those routes stay
 *   reachable from the footer.
 */
function isActive(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  if (href === '/selected-work') {
    return (
      pathname === '/selected-work' ||
      pathname.startsWith('/selected-work/') ||
      pathname === '/projects' ||
      pathname.startsWith('/projects/')
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navigation() {
  const pathname = usePathname() ?? '/';
  const reduceMotion = useReducedMotion();
  const isHome = pathname === '/';
  const [activeSection, setActiveSection] = useState<string>('Home');

  // Scroll-spy: probe line at 45% of the viewport; the active label is
  // the last mapped section whose top has passed the probe. A plain
  // scroll listener keeps updating while pinned (sticky) hero/projects
  // sections scrub, since scrollY keeps moving even though they don't.
  useEffect(() => {
    if (!isHome) return;

    const update = () => {
      const scrollY = window.scrollY;
      // At the very bottom the contact section's top may never reach
      // the probe (short section + footer), so clamp to Contact there.
      const atBottom =
        scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        setActiveSection('Contact');
        return;
      }
      const probe = scrollY + window.innerHeight * 0.45;
      let current: string = 'Home';
      for (const section of spySections) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (top <= probe) current = section.label;
      }
      setActiveSection(current);
    };

    let ticking = false;
    const onScrollOrResize = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    update();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [isHome]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5 sm:px-6">
      <nav
        aria-label="Primary"
        className="pointer-events-auto flex max-w-full items-center gap-0.5 rounded-full border border-white/10 bg-[#050B1E]/60 p-1.5 shadow-[0_12px_40px_rgba(5,11,30,0.45)] backdrop-blur-xl sm:gap-1 sm:p-2"
      >
        {links.map((link) => {
          const active = isHome
            ? link.label === activeSection
            : isActive(pathname, link.href);
          // On the homepage, section links scroll in place so the URL
          // stays "/" — no hash ever. Blog always navigates to /blog
          // (its homepage section only drives the scroll-spy pill),
          // as does every link off the homepage.
          const scrollTarget = isHome ? link.target : null;
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? (isHome ? 'true' : 'page') : undefined}
              onClick={
                scrollTarget
                  ? (event) => {
                      event.preventDefault();
                      document
                        .getElementById(scrollTarget)
                        ?.scrollIntoView({
                          behavior: reduceMotion ? 'auto' : 'smooth',
                        });
                    }
                  : undefined
              }
              className={`group relative inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full px-2 text-[12px] font-semibold transition-colors min-[380px]:px-3 min-[380px]:text-[13px] sm:px-5 sm:text-sm ${
                active
                  ? 'text-white'
                  : 'text-[#F4F7FF]/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="nav-active-pill"
                  aria-hidden="true"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: 'spring' as const, stiffness: 420, damping: 34 }
                  }
                  className="absolute inset-0 rounded-full bg-[#2563EB] transition-colors group-hover:bg-[#1D4ED8]"
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
