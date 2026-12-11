'use client';

import { ArrowUp } from 'lucide-react';
import Navigation from '@/components/navigation';
import HomeSection from '@/components/sections/home';
import AboutSection from '@/components/sections/about';
import ProjectsSection from '@/components/sections/projects';
import ServicesSection from '@/components/sections/services';
import ExperienceSection from '@/components/sections/experience';
import SkillsSection from '@/components/sections/skills';
import ContactSection from '@/components/sections/contact';

export default function Home() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#141412] font-body text-[#f4f2ec]">
      <Navigation onSectionClick={scrollToSection} />

      <main>
        <HomeSection scrollToSection={scrollToSection} />
        <AboutSection />
        <ProjectsSection />
        <ServicesSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-white/[0.13] bg-[#141412] text-[#a8a49b]">
        <div className="preview-wrap flex flex-col gap-5 py-8 font-mono text-[11px] font-medium uppercase tracking-[0.14em] min-[761px]:flex-row min-[761px]:items-center min-[761px]:justify-between">
          <p>© 2026 Arkar Yan. All rights reserved.</p>
          <p className="text-[#6f6c64]">Full-Stack &amp; AI Product Engineer</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex w-fit items-center gap-2 font-semibold text-[#f4f2ec] transition-colors hover:text-[#f2b33d]"
          >
            Back to top
            <ArrowUp className="h-4 w-4 text-[#e8262d]" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </div>
  );
}
