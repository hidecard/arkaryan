import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/components/navigation';
import SiteFooter from '@/components/site-footer';

export const metadata: Metadata = {
  title: 'Page not found',
};

const links = [
  { href: '/', label: 'Home' },
  { href: '/selected-work', label: 'Selected work' },
  { href: '/contact', label: 'Contact' },
];

export default function NotFound() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#050B1E] font-sans text-[#F4F7FF]">
      <Navigation />
      <main className="preview-wrap pb-16 pt-32 min-[761px]:pb-24 min-[761px]:pt-36">
        <p className="preview-label text-[#60A5FA]">Error — 404</p>
        <h1 className="mt-6 font-sans text-[clamp(96px,20vw,240px)] font-black leading-[0.9] tracking-[-0.055em]">
          404
        </h1>
        <p className="mt-8 font-sans text-[12px] font-semibold uppercase leading-relaxed tracking-[0.2em] text-[#9FB0CC]">
          Page not found
        </p>
        <nav aria-label="Helpful links" className="mt-10">
          <ul className="flex flex-wrap gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-label={link.label}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/40 px-6 py-2.5 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F4F7FF] transition-colors hover:border-[#60A5FA] hover:text-[#60A5FA]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <SiteFooter />
    </div>
  );
}
