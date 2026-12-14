'use client';

import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import Navigation from '@/components/navigation';
import SiteFooter from '@/components/site-footer';
import Reveal from '@/components/reveal';
import BlogCard, { BlogCardSkeletonLight, type BlogPost } from '@/components/blog-card';

// API Configuration
const BLOGS_ENDPOINT = '/api/blogs';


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
    <div id="blog" className="min-h-screen overflow-x-clip bg-[#F7F9FC] font-sans text-[#0B1B3A]">
      <Navigation />

      {/* Navy hero header */}
      <header className="relative overflow-hidden bg-[#050B1E] text-[#F4F7FF]">
        <div className="topo-dark pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(37,99,235,0.35),transparent_70%)]"
          aria-hidden="true"
        />
        <div className="preview-wrap relative pb-14 pt-32 text-center sm:pt-36">
          <p className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9FB0CC]">
            Writing
          </p>
          <h1 className="mt-6 text-[clamp(44px,7vw,84px)] font-extrabold leading-[0.98] tracking-[-0.04em]">
            The <span className="text-[#60A5FA]">Blog</span>
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-[#9FB0CC]">
            Insights, tutorials, and educational content from my journey in tech
          </p>

          {/* Search Bar */}
          <div className="relative mx-auto mt-10 max-w-2xl">
            <Search className="absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#60A5FA]" aria-hidden="true" />
            <input
              type="text"
              placeholder="Search blog posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search blog posts"
              className="h-[52px] w-full rounded-full border border-white/[0.13] bg-white/[0.06] pl-12 pr-5 text-sm text-[#F4F7FF] outline-none backdrop-blur transition-colors placeholder:text-[#9FB0CC] focus:border-[#60A5FA]"
            />
          </div>

          {/* Category Tags */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
                className={`min-h-[44px] rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050B1E] ${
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
      </header>

      {/* Light card area */}
      <main className="relative">
        <div className="topo-light pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="preview-wrap relative py-14 sm:py-16">
          {loading ? (
            <div
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              aria-busy="true"
              aria-label="Loading blog posts"
              role="status"
            >
              {Array.from({ length: 6 }).map((_, index) => (
                <BlogCardSkeletonLight key={index} />
              ))}
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-[#5B6B82]">
                {searchTerm || selectedCategory
                  ? 'No blog posts found matching your criteria.'
                  : 'No blog posts available at the moment.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredBlogs.map((post, index) => (
                <Reveal key={post.id} delay={Math.min(index, 5) * 0.06} className="h-full">
                  <BlogCard post={post} viewCount={viewCounts[post.id]} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
