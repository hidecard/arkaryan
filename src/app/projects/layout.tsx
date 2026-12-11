import type { ReactNode } from 'react';
import Navigation from '@/components/navigation';
import SiteFooter from '@/components/site-footer';

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#141412] font-body text-[#f4f2ec]">
      <Navigation />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
