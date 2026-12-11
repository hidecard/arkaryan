'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/navigation';
import SiteFooter from '@/components/site-footer';
import HomeSection from '@/components/sections/home';
import AboutSection from '@/components/sections/about';
import ProjectsSection from '@/components/sections/projects';
import ServicesSection from '@/components/sections/services';
import ExperienceSection from '@/components/sections/experience';
import SkillsSection from '@/components/sections/skills';
import ContactSection from '@/components/sections/contact';

// Old shared links used /#section hashes; section navigation now uses
// clean routes, so redirect legacy hashes to their route with no hash.
const legacyHashRoutes: Record<string, string> = {
  '#home': '/',
  '#about': '/about',
  '#projects': '/selected-work',
  '#services': '/services',
  '#experience': '/experience',
  '#skills': '/skills',
  '#contact': '/contact',
};

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const redirectLegacyHash = () => {
      const target = legacyHashRoutes[window.location.hash];
      if (target && target !== '/') {
        router.replace(target);
      } else if (target === '/') {
        window.history.replaceState(null, '', '/');
      }
    };
    redirectLegacyHash();
    window.addEventListener('hashchange', redirectLegacyHash);
    return () => window.removeEventListener('hashchange', redirectLegacyHash);
  }, [router]);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#141412] font-body text-[#f4f2ec]">
      <Navigation />

      <main>
        <HomeSection />
        <AboutSection />
        <ProjectsSection />
        <ServicesSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  );
}
