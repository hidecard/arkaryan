import type { Metadata } from 'next';
import Navigation from '@/components/navigation';
import SiteFooter from '@/components/site-footer';
import NextSectionCta from '@/components/next-section-cta';
import ProjectsSection from '@/components/sections/projects';

export const metadata: Metadata = {
  title: 'Selected Work',
  description: 'Selected work by Arkar Yan — AtuThin, ZAP Lang, CortexEnv, YBS AI, WeCare, SmartZay and more products, tools and experiments.',
  alternates: { canonical: 'https://arkaryan.net/selected-work' },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#141412] font-body text-[#f4f2ec]">
      <Navigation />
      <main>
        <ProjectsSection />
        <NextSectionCta title="Services" href="/services" />
      </main>
      <SiteFooter />
    </div>
  );
}
