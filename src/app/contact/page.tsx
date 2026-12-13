import type { Metadata } from 'next';
import Navigation from '@/components/navigation';
import SiteFooter from '@/components/site-footer';
import NextSectionCta from '@/components/next-section-cta';
import ContactSection from '@/components/sections/contact';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Arkar Yan in Yangon, Myanmar — email, phone, GitHub and Telegram.',
  alternates: { canonical: 'https://arkaryan.net/contact' },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7F9FC] font-sans text-[#0B1B3A]">
      <Navigation />
      <main>
        <ContactSection />
        <NextSectionCta title="Blog" href="/blog" />
      </main>
      <SiteFooter />
    </div>
  );
}
