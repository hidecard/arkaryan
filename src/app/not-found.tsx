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
    <div className="min-h-screen overflow-x-clip bg-[#141412] font-body text-[#f4f2ec]">
      <Navigation />
      <main className="preview-wrap py-16 min-[761px]:py-24">
        <p className="preview-label text-[#e8262d]">Error — 404</p>
        <h1 className="mt-6 font-heading text-[clamp(96px,20vw,240px)] font-black leading-[0.9] tracking-[-0.055em]">
          404
        </h1>
        <p className="mt-8 font-mono text-[12px] font-semibold uppercase leading-relaxed tracking-[0.2em] text-[#a8a49b]">
          Page not found
        </p>
        <nav aria-label="Helpful links" className="mt-10">
          <ul className="flex flex-wrap gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-label={link.label}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/40 px-6 py-2.5 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#f4f2ec] transition-colors hover:border-[#f2b33d] hover:text-[#f2b33d]"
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
