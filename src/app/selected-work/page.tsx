import type { Metadata } from 'next';
import Navigation from '@/components/navigation';
import SiteFooter from '@/components/site-footer';
import NextSectionCta from '@/components/next-section-cta';
import ProjectsSection from '@/components/sections/projects';

export const metadata: Metadata = {
  title: 'Selected Work',
  description: 'Selected work by Arkar Yan, Yangon, Myanmar - 32 projects: AI products, Burmese language technology, fintech, and open-source tools including AtuThin, Mm NayNan, Mm Freefall, ShotVerdict, Flutter UI Peek, Zepa Skills + MCP, Zepa Studio, Mm Speech, and SmartZay.',
  keywords: ['Arkar Yan selected work', 'AI projects Myanmar', 'Burmese language AI', 'open source Myanmar', 'AtuThin', 'Mm NayNan', 'Mm Freefall', 'ShotVerdict', 'Flutter UI Peek', 'Zepa Skills', 'Zepa MCP', 'Zepa Studio', 'SmartZay'],
  alternates: { canonical: 'https://www.arkaryan.net/selected-work' },
  openGraph: { title: 'Selected Work | Arkar Yan', description: 'Selected work by Arkar Yan, Yangon, Myanmar - 32 projects: AI products, Burmese language technology, fintech, and open-source tools.', url: 'https://www.arkaryan.net/selected-work', siteName: 'Arkar Yan', locale: 'en_US', type: 'website', images: [{ url: '/og-image.webp', alt: 'Selected work by Arkar Yan' }] },
  twitter: { card: 'summary_large_image', title: 'Selected Work | Arkar Yan', description: 'Selected work by Arkar Yan, Yangon, Myanmar - 32 projects: AI products, Burmese language technology, fintech, and open-source tools.', images: ['/og-image.webp'] },
  robots: { index: true, follow: true },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7F9FC] font-sans text-[#0B1B3A]">
      <Navigation />
      <main>
        <ProjectsSection />
        <NextSectionCta title="Services" href="/services" />
      </main>
      <SiteFooter />
    </div>
  );
}
