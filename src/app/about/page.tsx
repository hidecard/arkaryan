import type { Metadata } from 'next';
import Navigation from '@/components/navigation';
import SiteFooter from '@/components/site-footer';
import NextSectionCta from '@/components/next-section-cta';
import AboutSection from '@/components/sections/about';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Arkar Yan — product engineer in Yangon, Myanmar building practical web and mobile products, developer tools and AI-powered features since 2014.',
  alternates: { canonical: 'https://arkaryan.net/about' },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#141412] font-body text-[#f4f2ec]">
      <Navigation />
      <main>
        <AboutSection />
        <NextSectionCta title="Selected work" href="/selected-work" />
      </main>
      <SiteFooter />
    </div>
  );
}
