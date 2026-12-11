import type { Metadata } from 'next';
import Navigation from '@/components/navigation';
import SiteFooter from '@/components/site-footer';
import NextSectionCta from '@/components/next-section-cta';
import ServicesSection from '@/components/sections/services';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Services by Arkar Yan — product engineering, web and mobile apps, AI and automation, teaching and mentoring.',
  alternates: { canonical: 'https://arkaryan.net/services' },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#141412] font-body text-[#f4f2ec]">
      <Navigation />
      <main>
        <ServicesSection />
        <NextSectionCta title="Experience" href="/experience" />
      </main>
      <SiteFooter />
    </div>
  );
}
