import type { Metadata } from 'next';
import Navigation from '@/components/navigation';
import SiteFooter from '@/components/site-footer';
import NextSectionCta from '@/components/next-section-cta';
import ExperienceSection from '@/components/sections/experience';

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Experience of Arkar Yan — building since 2014 across product engineering, teaching, cybersecurity and independent software development.',
  alternates: { canonical: 'https://arkaryan.net/experience' },
};

export default function ExperiencePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#141412] font-body text-[#f4f2ec]">
      <Navigation />
      <main>
        <ExperienceSection />
        <NextSectionCta title="Skills" href="/skills" />
      </main>
      <SiteFooter />
    </div>
  );
}
