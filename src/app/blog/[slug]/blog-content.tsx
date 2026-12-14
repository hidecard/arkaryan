'use client';

import { useState, useEffect } from 'react';
import { Calendar, Clock, ArrowLeft, Eye } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/navigation';
import SiteFooter from '@/components/site-footer';
import ShareButton from '@/components/ui/share-button';
import ReadingProgress from '@/components/ui/reading-progress';
import BlogCard, { blogReadTime, type BlogPost } from '@/components/blog-card';
import ReactMarkdown from 'react-markdown';

// API Configuration
const BLOGS_ENDPOINT = '/api/blogs';

interface BlogContentProps {
  slug: string;
}

export default function BlogContent({ slug }: BlogContentProps) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [viewCount, setViewCount] = useState<number>(0);

  useEffect(() => {
    const fetchBlogPost = async () => {
      try {
        // Fetch blog data from API
        const response = await fetch(BLOGS_ENDPOINT);
        const blogData = await response.json();

        // Ensure blogData is an array
        const blogsArray = Array.isArray(blogData) ? blogData : [];

        // Find the blog post with matching ID
        const foundPost = blogsArray.find((p: BlogPost) => p.id === parseInt(slug));

        if (foundPost) {
          setPost(foundPost);
          // Set related posts (same category, excluding current)
          const related = blogsArray.filter((p: BlogPost) =>
            p.category === foundPost.category && p.id !== foundPost.id
          ).slice(0, 3);
          setRelatedPosts(related);

          // Fetch and track view count
          await fetchViewCount(foundPost.id);
          await trackView(foundPost.id);
        } else {
          // No post found - set post to null to show "not found" state
          setPost(null);
          setRelatedPosts([]);
        }
      } catch (error) {
        console.error('Error fetching blog post:', error);
        // On error, set post to null to show error state
        setPost(null);
        setRelatedPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPost();
  }, [slug]);

  // Fetch current view count
  const fetchViewCount = async (blogId: number) => {
    try {
      const response = await fetch(`/api/blog-views?blogId=${blogId}`);
      if (response.ok) {
        const data = await response.json();
        setViewCount(data.count);
      }
    } catch (error) {
      console.error('Error fetching view count:', error);
    }
  };

  // Track a new view
  const trackView = async (blogId: number) => {
    try {
      // Check if already viewed in this session
      const viewedKey = `blog_viewed_${blogId}`;
      if (sessionStorage.getItem(viewedKey)) {
        return; // Don't count duplicate views in same session
      }

      const response = await fetch('/api/blog-views', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ blogId })
      });

      if (response.ok) {
        const data = await response.json();
        setViewCount(data.count);
        sessionStorage.setItem(viewedKey, 'true');
      }
    } catch (error) {
      console.error('Error tracking view:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen overflow-x-clip bg-[#F7F9FC] font-sans text-[#0B1B3A]">
        <Navigation />
        <header className="relative overflow-hidden bg-[#050B1E] text-[#F4F7FF]">
          <div className="topo-dark pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-4xl px-[clamp(20px,5vw,64px)] pb-16 pt-32">
            <p className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9FB0CC]">
              Writing
            </p>
            <div className="mt-8 space-y-4" aria-busy="true" aria-label="Loading blog post" role="status">
              <div className="h-10 w-full animate-pulse rounded bg-white/[0.08]" aria-hidden="true" />
              <div className="h-10 w-2/3 animate-pulse rounded bg-white/[0.08]" aria-hidden="true" />
              <div className="h-4 w-1/3 animate-pulse rounded bg-white/[0.08]" aria-hidden="true" />
            </div>
          </div>
        </header>
        <div className="mx-auto w-full max-w-4xl px-[clamp(20px,5vw,64px)] py-12" aria-hidden="true">
          <div className="aspect-video animate-pulse rounded-[24px] bg-[#E8EEF9]" />
          <div className="mt-8 space-y-4">
            <div className="h-4 w-full animate-pulse rounded bg-[#E8EEF9]" />
            <div className="h-4 w-full animate-pulse rounded bg-[#E8EEF9]" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-[#E8EEF9]" />
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen overflow-x-clip bg-[#F7F9FC] font-sans text-[#0B1B3A]">
        <Navigation />
        <header className="relative overflow-hidden bg-[#050B1E] text-[#F4F7FF]">
          <div className="topo-dark pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl px-[clamp(20px,5vw,64px)] pb-20 pt-36 text-center">
            <p className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9FB0CC]">
              Writing
            </p>
            <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.03em] md:text-5xl">Blog Post Not Found</h1>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-[#9FB0CC]">
              The blog post you are looking for could not be found.
            </p>
            <Link
              href="/blog"
              className="mt-8 inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#2563EB] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050B1E]"
            >
              Browse All Posts
            </Link>
          </div>
        </header>
        <SiteFooter />
      </div>
    );
  }

  const readTime = blogReadTime(post);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7F9FC] font-sans text-[#0B1B3A]">
      <ReadingProgress targetId="article-content" height={3} />
      <Navigation />

      {/* Navy header band */}
      <header className="relative overflow-hidden bg-[#050B1E] text-[#F4F7FF]">
        <div className="topo-dark pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(37,99,235,0.35),transparent_70%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto w-full max-w-4xl px-[clamp(20px,5vw,64px)] pb-14 pt-28 sm:pt-32">
          <Link
            href="/blog"
            className="inline-flex min-h-[44px] items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9FB0CC] transition-colors hover:text-[#60A5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050B1E]"
          >
            <ArrowLeft className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
            Back to Blog
          </Link>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#2563EB] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                {post.category}
              </span>
              {post.featured && (
                <span className="rounded-full border border-white/25 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#9FB0CC]">
                  Featured
                </span>
              )}
            </div>
            <ShareButton
              url={`/blog/${post.id}`}
              title={post.title}
              description={post.excerpt || ''}
              size="sm"
              variant="outline"
            />
          </div>

          <h1 className="mt-6 text-[clamp(32px,5.5vw,56px)] font-extrabold leading-[1.05] tracking-[-0.03em]">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#9FB0CC]">
            {post.date?.trim() && (
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {post.date}
              </span>
            )}
            {readTime && (
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {readTime}
              </span>
            )}
            <span className="inline-flex items-center gap-2">
              <Eye className="h-4 w-4" aria-hidden="true" />
              {viewCount.toLocaleString()} views
            </span>
          </div>
        </div>
      </header>

      {/* Light body area */}
      <main className="relative">
        <div className="topo-light pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-4xl px-[clamp(20px,5vw,64px)] py-12 sm:py-14">
          <article id="article-content">
            {post.image_url && (
              <div className="relative aspect-video overflow-hidden rounded-[24px] bg-[#E8EEF9] shadow-[0_24px_60px_rgba(11,27,58,0.14)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image_url}
                  alt={post.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="prose prose-lg mt-10 max-w-none text-[#33456B] prose-headings:font-sans prose-headings:text-[#0B1B3A] prose-p:text-[#33456B] prose-strong:text-[#0B1B3A] prose-a:text-[#1D4ED8] prose-code:text-[#1D4ED8] prose-pre:bg-[#050B1E] prose-blockquote:border-l-[#2563EB] prose-blockquote:text-[#5B6B82] prose-li:text-[#33456B] prose-hr:border-[#E2E8F0]">
              <ReactMarkdown
                components={{
                  h1: ({children}) => <h1 className="mb-4 mt-10 font-sans text-3xl font-extrabold tracking-[-0.02em] text-[#0B1B3A]">{children}</h1>,
                  h2: ({children}) => <h2 className="mb-3 mt-9 font-sans text-2xl font-bold tracking-[-0.02em] text-[#0B1B3A]">{children}</h2>,
                  h3: ({children}) => <h3 className="mb-2 mt-7 font-sans text-xl font-bold tracking-[-0.02em] text-[#0B1B3A]">{children}</h3>,
                  p: ({children}) => <p className="mb-4 leading-[1.75] text-[#33456B]">{children}</p>,
                  ul: ({children}) => <ul className="mb-4 list-inside list-disc text-[#33456B]">{children}</ul>,
                  ol: ({children}) => <ol className="mb-4 list-inside list-decimal text-[#33456B]">{children}</ol>,
                  li: ({children}) => <li className="mb-2 leading-[1.7] text-[#33456B]">{children}</li>,
                  blockquote: ({children}) => <blockquote className="my-5 rounded-r-2xl border-l-4 border-[#2563EB] bg-[#2563EB]/[0.06] py-3 pl-5 pr-4 italic text-[#5B6B82]">{children}</blockquote>,
                  code: ({node, children}) => {
                    const isInline = node?.position?.start?.line === node?.position?.end?.line;
                    return isInline
                      ? <code className="rounded-md border border-[#E2E8F0] bg-white px-1.5 py-0.5 font-mono text-sm text-[#1D4ED8]">{children}</code>
                      : <pre className="mb-4 overflow-x-auto rounded-[20px] bg-[#050B1E] p-5 font-mono text-sm leading-relaxed text-[#F4F7FF]"><code>{children}</code></pre>;
                  },
                  a: ({href, children}) => <a href={href} className="font-semibold text-[#1D4ED8] underline underline-offset-4 transition-colors hover:text-[#2563EB]" target="_blank" rel="noopener noreferrer">{children}</a>,
                  img: ({src, alt}) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={src} alt={alt} loading="lazy" decoding="async" className="my-5 h-auto max-w-full rounded-[20px] border border-[#E2E8F0]" />
                  ),
                  hr: () => <hr className="my-8 border-[#E2E8F0]" />,
                }}
              >
                {post.content}
              </ReactMarkdown>
            </div>

            {/* Share Section */}
            <div className="mt-12 rounded-[24px] border border-[#E2E8F0] bg-white p-6 shadow-[0_18px_45px_rgba(11,27,58,0.08)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-5">
                <div className="min-w-0">
                  <h3 className="mb-1.5 text-lg font-extrabold tracking-[-0.01em] text-[#0B1B3A]">
                    Share this article
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5B6B82]">
                    Help others discover this content by sharing it on your favorite platforms
                  </p>
                </div>
                <ShareButton
                  url={`/blog/${post.id}`}
                  title={post.title}
                  description={post.excerpt || ''}
                  size="default"
                  variant="default"
                />
              </div>
            </div>
          </article>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className="mt-14" aria-label="Related articles">
              <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-[#0B1B3A] md:text-3xl">
                Related <span className="text-[#2563EB]">Articles</span>
              </h2>
              <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.map((relatedPost) => (
                  <BlogCard key={relatedPost.id} post={relatedPost} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
