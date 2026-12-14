'use client';

import Link from 'next/link';
import { ArrowRight, Calendar, Clock, Eye } from 'lucide-react';

export interface BlogPost {
  id: number;
  title: string;
  excerpt?: string;
  content: string;
  category: string;
  image_url?: string;
  author?: string;
  date?: string;
  readTime?: string;
  featured?: boolean;
}

/** Read time from the stored value, else computed from body word count. */
export function blogReadTime(post: BlogPost): string | null {
  if (post.readTime?.trim()) return post.readTime.trim();
  const words = post.content?.trim().split(/\s+/).filter(Boolean).length ?? 0;
  if (!words) return null;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

/**
 * Light eka-style blog card: white, radius-24, soft shadow, whole card
 * clickable via a stretched title link. Used on the homepage Latest
 * Blog section, /blog list and related articles.
 */
export default function BlogCard({
  post,
  viewCount,
}: {
  post: BlogPost;
  viewCount?: number;
}) {
  const readTime = blogReadTime(post);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white text-[#0B1B3A] shadow-[0_18px_45px_rgba(11,27,58,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_60px_rgba(11,27,58,0.14)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative aspect-video overflow-hidden bg-[#E8EEF9]">
        {post.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.image_url}
            alt={post.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div
            aria-hidden="true"
            className="topo-light flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0A1633] to-[#2563EB] px-6 text-center text-sm font-bold uppercase tracking-[0.18em] text-white/85"
          >
            {post.category}
          </div>
        )}
        {post.featured && (
          <span className="absolute right-4 top-4 rounded-full bg-[#2563EB] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#5B6B82]">
          <span className="rounded-full bg-[#2563EB]/[0.08] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1D4ED8]">
            {post.category}
          </span>
          {post.date?.trim() && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {post.date}
            </span>
          )}
          {readTime && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {readTime}
            </span>
          )}
          {viewCount !== undefined && (
            <span className="inline-flex items-center gap-1.5">
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              {viewCount.toLocaleString()}
            </span>
          )}
        </div>

        <h3 className="mt-4 line-clamp-2 text-xl font-extrabold leading-snug tracking-[-0.02em] transition-colors group-hover:text-[#1D4ED8]">
          <Link
            href={`/blog/${post.id}`}
            aria-label={`Read: ${post.title}`}
            className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-[24px] focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[#2563EB]"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-3 line-clamp-3 flex-1 leading-relaxed text-[#5B6B82]">
          {post.excerpt || `${post.content?.substring(0, 150)}...`}
        </p>

        <span
          aria-hidden="true"
          className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] px-5 text-sm font-bold text-white transition-colors group-hover:bg-[#1D4ED8]"
        >
          Read Article
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </article>
  );
}

export function BlogCardSkeletonLight() {
  return (
    <div
      className="overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white shadow-[0_18px_45px_rgba(11,27,58,0.08)]"
      aria-hidden="true"
    >
      <div className="aspect-video animate-pulse bg-[#E8EEF9]" />
      <div className="space-y-4 p-6">
        <div className="h-6 w-24 animate-pulse rounded-full bg-[#E8EEF9]" />
        <div className="h-6 w-full animate-pulse rounded bg-[#E8EEF9]" />
        <div className="h-6 w-2/3 animate-pulse rounded bg-[#E8EEF9]" />
        <div className="h-4 w-full animate-pulse rounded bg-[#E8EEF9]" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-[#E8EEF9]" />
        <div className="h-11 w-full animate-pulse rounded-2xl bg-[#E8EEF9]" />
      </div>
    </div>
  );
}
