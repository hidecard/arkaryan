'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/selected-work', label: 'Work' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

/**
 * Active-pill rules:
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

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5 sm:px-6">
      <nav
        aria-label="Primary"
        className="pointer-events-auto flex max-w-full items-center gap-0.5 rounded-full border border-white/10 bg-[#050B1E]/60 p-1.5 shadow-[0_12px_40px_rgba(5,11,30,0.45)] backdrop-blur-xl sm:gap-1 sm:p-2"
      >
        {links.map((link) => {
          const active = isActive(pathname, link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? 'page' : undefined}
              className={`inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full px-3 text-[13px] font-semibold transition-colors sm:px-5 sm:text-sm ${
                active
                  ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                  : 'text-[#F4F7FF]/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
