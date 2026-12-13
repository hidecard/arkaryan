import type { ReactNode } from 'react';
import Navigation from '@/components/navigation';
import SiteFooter from '@/components/site-footer';
import ProjectEndStrip from '@/components/project-end-strip';

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#050B1E] font-sans text-[#F4F7FF]">
      <Navigation />
      <main>{children}</main>
      <ProjectEndStrip />
      <SiteFooter />
    </div>
  );
}
