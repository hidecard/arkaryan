'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User, ArrowLeft, ExternalLink, Eye } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/navigation';
import ShareButton from '@/components/ui/share-button';
import ReadingProgress from '@/components/ui/reading-progress';
import ReactMarkdown from 'react-markdown';

// API Configuration
const BLOGS_ENDPOINT = '/api/blogs';

interface BlogPost {
  id: number;
  title: string;
  content: string;
  category: string;
  image_url?: string;
  excerpt?: string;
  author?: string;
  date?: string;
  readTime?: string;
  featured?: boolean;
}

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
      <div className="min-h-screen overflow-x-clip bg-[#050B1E] font-sans text-[#F4F7FF]">
        <Navigation />
        <div className="pt-20">
          <div className="mx-auto w-full max-w-4xl px-[clamp(20px,5vw,64px)] py-12">
            <p className="preview-label mb-5 text-[#60A5FA]">Writing</p>
            <div
              className="overflow-hidden rounded-3xl border border-white/[0.13] bg-[#0A1633]"
              aria-busy="true"
              aria-label="Loading blog post"
              role="status"
            >
              <div className="h-64 animate-pulse bg-white/[0.06] md:h-96" aria-hidden="true" />
              <div className="space-y-4 p-6 md:p-8" aria-hidden="true">
                <div className="h-6 w-24 animate-pulse rounded-full bg-white/[0.06]" />
                <div className="h-10 w-full animate-pulse rounded bg-white/[0.06]" />
                <div className="h-10 w-2/3 animate-pulse rounded bg-white/[0.06]" />
                <div className="h-4 w-1/3 animate-pulse rounded bg-white/[0.06]" />
                <div className="h-4 w-full animate-pulse rounded bg-white/[0.06]" />
                <div className="h-4 w-full animate-pulse rounded bg-white/[0.06]" />
                <div className="h-4 w-5/6 animate-pulse rounded bg-white/[0.06]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen overflow-x-clip bg-[#050B1E] font-sans text-[#F4F7FF]">
        <Navigation />
        <div className="pt-28 pb-12">
        <div className="mx-auto max-w-4xl px-[clamp(20px,5vw,64px)] text-center">
          <div className="mb-8">
            <p className="preview-label mb-5 text-[#60A5FA]">Writing</p>
            <h1 className="mb-4 font-sans text-4xl font-extrabold tracking-[-0.03em] text-[#F4F7FF] md:text-5xl">Blog Post Not Found</h1>
            <p className="mb-8 text-lg leading-relaxed text-[#9FB0CC]">
              The blog post you are looking for could not be found.
            </p>
            <Link
              href="/blog"
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#2563EB] px-7 py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050B1E] font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Browse All Posts
            </Link>
          </div>
        </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#050B1E] font-sans text-[#F4F7FF]">
      <ReadingProgress targetId="article-content" height={3} />
      <Navigation />
      <div className="pt-20">
        <div className="mx-auto w-full max-w-4xl px-[clamp(20px,5vw,64px)] py-12">
        {/* Back Button */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="mb-4 inline-flex min-h-[44px] items-center gap-2 font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050B1E] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9FB0CC] transition-colors hover:text-[#60A5FA]"
          >
            <ArrowLeft className="h-4 w-4 text-[#60A5FA]" />
            Back to Blog
          </Link>
        </div>

        {/* Blog Post Content */}
        <article id="article-content" className="overflow-hidden rounded-3xl border border-white/[0.13] bg-[#0A1633]">
          {post.image_url && (
            <div className="h-64 md:h-96 relative overflow-hidden">
              <img 
                src={post.image_url} 
                alt={post.title}
                className="h-full w-full bg-[#0A1633] object-contain"
              />
            </div>
          )}

          <div className="p-6 md:p-8">
            {/* Article Header */}
            <header className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="mb-2 rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
                    {post.category}
                  </Badge>
                  {post.featured && (
                    <Badge variant="default" className="ml-2 rounded-full border-transparent bg-[#2563EB] px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                      Featured
                    </Badge>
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
              
              <h1 className="mb-5 font-sans text-3xl font-extrabold leading-[1.02] tracking-[-0.03em] text-[#F4F7FF] md:text-5xl">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-xs text-[#9FB0CC]">
                {post.author?.trim() && (
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                )}
                {post.date?.trim() && (
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                )}
                {post.readTime?.trim() && (
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>{post.readTime}</span>
                  </div>
                )}
                <div className="flex items-center space-x-2">
                  <Eye className="h-4 w-4" />
                  <span>{viewCount.toLocaleString()} views</span>
                </div>
              </div>
            </header>

            {/* Article Content */}
            <div className="prose prose-lg prose-invert max-w-none text-[#9FB0CC] prose-headings:font-sans prose-headings:text-[#F4F7FF] prose-p:text-[#9FB0CC] prose-strong:text-[#F4F7FF] prose-a:text-[#60A5FA] prose-code:text-[#F4F7FF] prose-pre:bg-[#050B1E] prose-blockquote:border-l-[#60A5FA] prose-blockquote:text-[#9FB0CC] prose-li:text-[#9FB0CC] prose-hr:border-white/[0.13]">
              <ReactMarkdown
                components={{
                  h1: ({children}) => <h1 className="mb-4 font-sans text-3xl font-extrabold tracking-[-0.02em] text-[#F4F7FF]">{children}</h1>,
                  h2: ({children}) => <h2 className="mb-3 font-sans text-2xl font-bold tracking-[-0.02em] text-[#F4F7FF]">{children}</h2>,
                  h3: ({children}) => <h3 className="mb-2 font-sans text-xl font-bold tracking-[-0.02em] text-[#F4F7FF]">{children}</h3>,
                  p: ({children}) => <p className="mb-4 leading-relaxed text-[#9FB0CC]">{children}</p>,
                  ul: ({children}) => <ul className="mb-4 list-inside list-disc text-[#9FB0CC]">{children}</ul>,
                  ol: ({children}) => <ol className="mb-4 list-inside list-decimal text-[#9FB0CC]">{children}</ol>,
                  li: ({children}) => <li className="mb-2 text-[#9FB0CC]">{children}</li>,
                  blockquote: ({children}) => <blockquote className="my-4 border-l-4 border-[#60A5FA] pl-4 italic text-[#9FB0CC]">{children}</blockquote>,
                  code: ({node, children}) => {
                    const isInline = node?.position?.start?.line === node?.position?.end?.line;
                    return isInline 
                      ? <code className="rounded border border-white/[0.13] bg-[#050B1E] px-2 py-1 font-mono text-sm text-[#60A5FA]">{children}</code>
                      : <pre className="mb-4 overflow-x-auto rounded-3xl border border-white/[0.13] bg-[#050B1E] p-4 font-mono text-sm text-[#F4F7FF]"><code>{children}</code></pre>;
                  },
                  a: ({href, children}) => <a href={href} className="text-[#60A5FA] underline underline-offset-4 transition-colors hover:text-[#60A5FA]" target="_blank" rel="noopener noreferrer">{children}</a>,
                  img: ({src, alt}) => <img src={src} alt={alt} className="my-4 h-auto max-w-full rounded-3xl border border-white/[0.13]" />,
                  hr: () => <hr className="my-6 border-white/[0.13]" />,
                }}
              >
                {post.content}
              </ReactMarkdown>
            </div>

            {/* Share Section */}
            <div className="mt-8 border-t border-white/[0.13] pt-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="mb-2 font-sans text-lg font-bold text-[#F4F7FF]">
                    Share this article
                  </h3>
                  <p className="text-sm leading-relaxed text-[#9FB0CC]">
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
          </div>
        </article>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-6 font-sans text-2xl font-extrabold tracking-[-0.02em] text-[#F4F7FF] md:text-3xl">Related Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Card key={relatedPost.id} className="group relative overflow-hidden rounded-3xl border-white/[0.13] bg-[#0A1633] py-0 text-[#F4F7FF] shadow-none transition-colors duration-300 hover:border-[#60A5FA]/50">
                  {relatedPost.image_url && (
                    <div className="h-48 relative overflow-hidden">
                      <img 
                        src={relatedPost.image_url} 
                        alt={relatedPost.title}
                        className="h-full w-full bg-[#0A1633] object-contain"
                      />
                    </div>
                  )}
                  <CardHeader className="pt-6">
                    <div className="flex items-start justify-between">
                      <Badge variant="outline" className="mb-2 rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
                        {relatedPost.category}
                      </Badge>
                      {relatedPost.featured && (
                        <Badge variant="default" className="ml-2 rounded-full border-transparent bg-[#2563EB] px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                          Featured
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="line-clamp-2 font-sans text-xl font-bold tracking-[-0.02em] text-[#F4F7FF] transition-colors group-hover:text-[#60A5FA]">
                      <Link
                        href={`/blog/${relatedPost.id}`}
                        aria-label={`Read: ${relatedPost.title}`}
                        className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[#60A5FA]"
                      >
                        {relatedPost.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pb-6">
                    <CardDescription className="mb-4 line-clamp-3 leading-relaxed text-[#9FB0CC]">
                      {relatedPost.excerpt}
                    </CardDescription>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-white/[0.13] px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F4F7FF] transition-colors group-hover:border-[#60A5FA] group-hover:text-[#60A5FA]" aria-hidden="true">
                        Read More
                        <ExternalLink className="h-4 w-4 text-[#60A5FA]" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
