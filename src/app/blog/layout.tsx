import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// src/app/blog/page.tsx is a client component, so it cannot export
// metadata itself; this layout supplies it. Individual posts under
// blog/[slug] override title/description via generateMetadata there.
// Copy is taken from the existing blog page heading/intro.
export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Insights, tutorials, and educational content from my journey in tech',
};

export default function BlogLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
