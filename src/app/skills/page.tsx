import type { Metadata } from 'next';
import Navigation from '@/components/navigation';
import SiteFooter from '@/components/site-footer';
import NextSectionCta from '@/components/next-section-cta';
import SkillsSection from '@/components/sections/skills';

export const metadata: Metadata = {
  title: 'Technical Skills',
  description: 'Technical skills of Arkar Yan — programming languages, frameworks, DevOps, cybersecurity, mobile development, teaching and business operations.',
  alternates: { canonical: 'https://arkaryan.net/skills' },
};

export default function SkillsPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#141412] font-body text-[#f4f2ec]">
      <Navigation />
      <main>
        <SkillsSection />
        <NextSectionCta title="Contact" href="/contact" />
      </main>
      <SiteFooter />
    </div>
  );
}
