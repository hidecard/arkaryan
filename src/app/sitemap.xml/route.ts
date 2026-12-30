import { NextResponse } from 'next/server';
import { projects } from '@/data/projects';
import { archiveProjects } from '@/data/project-details';

const PROJECT_IMAGES: Record<string, string> = {'atuthin': '/projects/atuthin.webp', 'codexa-scanner': '/projects/codexa-scanner.webp', 'css-labs': '/projects/css-labs.webp', 'db-quick-browser': '/projects/db-quick-browser.webp', 'mm-career-ai': '/projects/mm-career-ai.webp', 'mm-cut': '/projects/mm-cut.webp', 'mm-exam': '/projects/mm-exam.webp', 'mm-kids-code': '/projects/mm-kids-code.webp', 'mm-lang-exam': '/projects/mm-lang-exam.webp', 'smartzay': '/projects/smartzay.webp', 'wecare': '/projects/wecare.webp', 'ybs-ai': '/projects/ybs-ai.webp', 'zap-ai-tool': '/projects/zap-ai-tool.webp', 'zepa-lang': '/projects/zepa-lang.webp', 'zepa-studio': '/projects/zepa-studio.webp'};

export async function GET() {
  const baseUrl = 'https://arkaryan.net';
  const currentDate = new Date().toISOString();

  // Static routes
  const staticRoutes = [
    '',
    '/about',
    '/selected-work',
    '/services',
    '/experience',
    '/skills',
    '/contact',
    '/blog',
    '/projects',
  ];

  // Project routes derived from data (19 listed + archive detail pages)
  const projectRoutes = [...projects, ...archiveProjects].map(p => `/projects/${p.slug}`);

  // Fetch blog posts to get dynamic IDs
  let blogRoutes: string[] = [];
  try {
    const SHEETS_API_BASE = 'https://script.google.com/macros/s/AKfycbyhu0M0IeYOiVYHyTxafuSQ8TNau6Ij4F1DKCe2agZSjV4aYzMwoJ4gmDm8tputzMtbpg/exec';
    const BLOGS_ENDPOINT = `${SHEETS_API_BASE}?type=blogs`;
    
    const response = await fetch(BLOGS_ENDPOINT);
    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data)) {
        // Use ID instead of slug to match the actual routing logic
        blogRoutes = data.map((blog: any) => `/blog/${blog.id}`);
      }
    }
  } catch (error) {
    console.error('Error fetching blogs for sitemap:', error);
  }

  const allRoutes = [...staticRoutes, ...projectRoutes, ...blogRoutes];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
      xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
      xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
      xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
            http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${allRoutes.map(route => `
<url>
  <loc>${baseUrl}${route}</loc>
  <lastmod>${currentDate}</lastmod>
  <changefreq>${route === '' ? 'daily' : 'weekly'}</changefreq>
  <priority>${route === '' ? '1.0' : '0.8'}</priority>
</url>`).join('')}
</urlset>`;

  return new NextResponse(sitemap, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
