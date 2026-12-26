import type { Metadata } from 'next';
import Navigation from '@/components/navigation';
import SiteFooter from '@/components/site-footer';
import NextSectionCta from '@/components/next-section-cta';
import ProjectsSection from '@/components/sections/projects';

export const metadata: Metadata = {
  title: 'Selected Work',
  description: 'Selected work by Arkar Yan — AtuThin, Database Engineering Studio, Mm Cut, Mm Speech, Mm AI Train Engine, Zepa, CortexEnv, Mm Exam, Mm Lang Exam, Mm Code, Mm Kids Code, Mm Shop POS, Zepa Studio, Codexa Scanner, Zap Ai Tool, YBS AI and more products, tools and experiments.',
  alternates: { canonical: 'https://arkaryan.net/selected-work' },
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
