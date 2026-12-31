import { NextResponse } from 'next/server';
import { projects } from '@/data/projects';
import { archiveProjects } from '@/data/project-details';

// Project images come from the project data itself, so new cards are
// included automatically; cards without an image get no image entry.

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

  // Project routes derived from data (all listed projects + archive detail pages)
  const projectRoutes = [...projects, ...archiveProjects].map(p => `/projects/${p.slug}`);
  const projectImages = new Map(
    projects.filter(p => p.image).map(p => [`/projects/${p.slug}`, { image: p.image as string, title: p.title }])
  );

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
      xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
      xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
            http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${allRoutes.map(route => {
    const img = projectImages.get(route);
    return `
<url>
  <loc>${baseUrl}${route}</loc>
  <lastmod>${currentDate}</lastmod>
  <changefreq>${route === '' ? 'daily' : 'weekly'}</changefreq>
  <priority>${route === '' ? '1.0' : '0.8'}</priority>${img ? `
  <image:image>
    <image:loc>${baseUrl}${img.image}</image:loc>
    <image:caption>${img.title} by Arkar Yan, Yangon, Myanmar</image:caption>
  </image:image>` : ''}
</url>`;
  }).join('')}
</urlset>`;

  return new NextResponse(sitemap, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
