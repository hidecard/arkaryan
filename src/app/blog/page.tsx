'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User, ArrowRight, ExternalLink, Search, Eye } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/navigation';

// API Configuration
const BLOGS_ENDPOINT = '/api/blogs';

interface BlogPost {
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

interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  enrolled: number;
  rating: number;
}

function BlogCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/[0.13] bg-[#0A1633]" aria-hidden="true">
      <div className="h-48 animate-pulse bg-white/[0.06] md:h-64" />
      <div className="space-y-4 p-6">
        <div className="h-6 w-24 animate-pulse rounded-full bg-white/[0.06]" />
        <div className="h-6 w-full animate-pulse rounded bg-white/[0.06]" />
        <div className="h-6 w-2/3 animate-pulse rounded bg-white/[0.06]" />
        <div className="h-4 w-full animate-pulse rounded bg-white/[0.06]" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-white/[0.06]" />
        <div className="h-4 w-1/3 animate-pulse rounded bg-white/[0.06]" />
      </div>
    </div>
  );
}

export default function BlogPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [filteredBlogs, setFilteredBlogs] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [viewCounts, setViewCounts] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch blogs and categories in parallel
        const [blogsResponse, categoriesResponse] = await Promise.all([
          fetch(BLOGS_ENDPOINT),
          fetch('/api/categories')
        ]);
        
        const blogsData = await blogsResponse.json();
        const categoriesData = await categoriesResponse.json();
        
        let blogsArray = Array.isArray(blogsData) ? blogsData : [];
        const categoriesArray = Array.isArray(categoriesData) ? categoriesData : ['All'];

        // Sort blogs by ID (newest/highest ID first)
        blogsArray = blogsArray.sort((a: BlogPost, b: BlogPost) => b.id - a.id);

        setBlogs(blogsArray);
        setFilteredBlogs(blogsArray);
        setCategories(categoriesArray);
        
        // Fetch view counts for all blogs
        fetchViewCounts(blogsArray);
      } catch (error) {
        console.error('Error fetching data:', error);
        // Set empty arrays on error - no fallback data
        setBlogs([]);
        setFilteredBlogs([]);
        setCategories(['All']);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Fetch view counts for blogs
  const fetchViewCounts = async (blogsList: BlogPost[]) => {
    try {
      const counts: Record<number, number> = {};
      
      await Promise.all(
        blogsList.map(async (blog) => {
          const response = await fetch(`/api/blog-views?blogId=${blog.id}`);
          if (response.ok) {
            const data = await response.json();
            counts[blog.id] = data.count;
          }
        })
      );
      
      setViewCounts(counts);
    } catch (error) {
      console.error('Error fetching view counts:', error);
    }
  };

  // Filter blogs based on search term and category
  useEffect(() => {
    let filtered = blogs;

    // Filter by category
    if (selectedCategory && selectedCategory !== 'All') {
      filtered = filtered.filter(blog => 
        blog.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(blog =>
        blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.excerpt?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredBlogs(filtered);
  }, [blogs, searchTerm, selectedCategory]);

  return (
    <div id="blog" className="min-h-screen overflow-x-clip bg-[#050B1E] font-sans text-[#F4F7FF]">
      <Navigation />
      <div className="pt-20">
        <div className="preview-wrap py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="preview-label mb-5 text-[#60A5FA]">Writing</p>
          <h1 className="mb-4 font-sans text-[clamp(44px,7vw,84px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#F4F7FF]">
            Blog
          </h1>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-[#9FB0CC]">
            Insights, tutorials, and educational content from my journey in tech
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#60A5FA]" />
            <input
              type="text"
              placeholder="Search blog posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-12 w-full rounded-full border border-white/[0.13] bg-[#0A1633] pl-11 font-sans text-sm text-[#F4F7FF] outline-none transition-colors placeholder:text-[#9FB0CC] focus:border-[#60A5FA]"
            />
          </div>

          {/* Category Tags */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[44px] rounded-full border px-4 py-2 font-sans focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050B1E]  text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  selectedCategory === category
                    ? "border-transparent bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                    : "border-white/[0.13] bg-transparent text-[#9FB0CC] hover:border-[#60A5FA] hover:text-[#60A5FA]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div
            className="grid grid-cols-1 gap-6 pb-12 md:grid-cols-2 lg:grid-cols-3"
            aria-busy="true"
            aria-label="Loading blog posts"
            role="status"
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <BlogCardSkeleton key={index} />
            ))}
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[#9FB0CC]">
              {searchTerm || selectedCategory 
                ? 'No blog posts found matching your criteria.' 
                : 'No blog posts available at the moment.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredBlogs.map((post) => (
              <Card key={post.id} className="group relative overflow-hidden rounded-3xl border-white/[0.13] bg-[#0A1633] py-0 text-[#F4F7FF] shadow-none transition-colors duration-300 hover:border-[#60A5FA]/50">
                {post.image_url && (
                  <div className="h-48 md:h-64 relative overflow-hidden">
                    <img 
                      src={post.image_url} 
                      alt={post.title}
                      className="h-full w-full bg-[#0A1633] object-contain"
                    />
                  </div>
                )}
                <CardHeader className="pt-6">
                  <div className="flex items-start justify-between">
                    <Badge variant="outline" className="mb-2 rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#60A5FA]">
                      {post.category}
                    </Badge>
                    {post.featured && (
                      <Badge variant="default" className="ml-2 rounded-full border-transparent bg-[#2563EB] px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="line-clamp-2 font-sans text-xl font-bold tracking-[-0.02em] text-[#F4F7FF] transition-colors group-hover:text-[#60A5FA]">
                    <Link
                      href={`/blog/${post.id}`}
                      aria-label={`Read: ${post.title}`}
                      className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[#60A5FA]"
                    >
                      {post.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pb-6">
                  <CardDescription className="mb-4 line-clamp-3 leading-relaxed text-[#9FB0CC]">
                    {post.excerpt || post.content?.substring(0, 150) + '...'}
                  </CardDescription>
                  <div className="flex flex-wrap items-center justify-between gap-4 font-sans text-xs text-[#9FB0CC]">
                    <div className="flex items-center space-x-4">
                      {post.author?.trim() && (
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{post.author}</span>
                        </div>
                      )}
                      {post.date?.trim() && (
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{post.date}</span>
                        </div>
                      )}
                      {post.readTime?.trim() && (
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{post.readTime}</span>
                        </div>
                      )}
                      {viewCounts[post.id] !== undefined && (
                        <div className="flex items-center space-x-1">
                          <Eye className="h-4 w-4" />
                          <span>{viewCounts[post.id].toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                    <span className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-white/[0.13] px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F4F7FF] transition-colors group-hover:border-[#60A5FA] group-hover:text-[#60A5FA]" aria-hidden="true">
                      Read More
                      <ArrowRight className="h-4 w-4 text-[#60A5FA]" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
