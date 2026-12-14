'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/reveal';
import BlogCard, { BlogCardSkeletonLight, type BlogPost } from '@/components/blog-card';

/**
 * Homepage Latest Blog section (07 — Writing), light continuation after
 * Selected Work. Fetches the same /api/blogs feed as /blog, newest first,
 * shows 3. Skeleton while loading; hides itself entirely if the feed is
 * empty or fails — no broken empty band, no fake posts.
 */
export default function LatestBlogSection() {
  const [posts, setPosts] = useState<BlogPost[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const response = await fetch('/api/blogs');
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        const list: BlogPost[] = Array.isArray(data) ? data : [];
        list.sort((a, b) => b.id - a.id);
        if (!cancelled) setPosts(list.slice(0, 3));
      } catch (error) {
        console.error('Error fetching latest blog posts:', error);
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (failed || (posts !== null && posts.length === 0)) return null;

  return (
    <section
      id="blog"
      className="relative scroll-mt-24 overflow-hidden bg-[#F7F9FC] font-sans text-[#0B1B3A]"
    >
      <div className="topo-light pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 pb-20 pt-4 sm:px-8 md:pb-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="min-w-0">
              <p className="inline-flex items-center rounded-full border border-[#2563EB]/30 bg-[#2563EB]/[0.08] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1D4ED8]">
                07 — Writing
              </p>
              <h2 className="mt-7 max-w-3xl text-[clamp(36px,5.5vw,64px)] font-extrabold leading-[1.02] tracking-[-0.03em]">
                Latest from the <span className="text-[#2563EB]">blog.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#5B6B82]">
                Insights, tutorials, and educational content from my journey in tech.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              View all articles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {posts === null ? (
          <div
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            aria-busy="true"
            aria-label="Loading latest blog posts"
            role="status"
          >
            {Array.from({ length: 3 }).map((_, index) => (
              <BlogCardSkeletonLight key={index} />
            ))}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal key={post.id} delay={index * 0.08} className="h-full">
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
