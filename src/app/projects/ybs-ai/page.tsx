'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Play, Smartphone, MapPin, Bot, Database, Globe, Wifi, Code, Zap, Users, Clock, Navigation, Search, MessageSquare, Download, Star, Heart, Share2, BookmarkPlus } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

// Animation Hook
const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [options]);

  return { ref, isIntersecting };
};

// Animated Section Component
const AnimatedSection = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${className} ${
        isIntersecting
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// Animated Card Component
const AnimatedCard = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className} ${
        isIntersecting
          ? 'opacity-100 scale-100'
          : 'opacity-0 scale-95'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const features = [
  {
    icon: MapPin,
    title: 'Interactive Maps',
    description: 'Leaflet-powered maps with OpenStreetMap tiles, GPS location services, and route visualization',
    details: [
      'Leaflet-powered maps with OpenStreetMap tiles',
      'GPS location services to find nearby bus stops',
      'Stop markers with detailed popups across Yangon',
      'Search and jump to specific stops on the map',
      'Radius-based discovery showing stops within 1km'
    ]
  },
  {
    icon: Bot,
    title: 'AI-Powered Assistant',
    description: 'Natural language queries in Myanmar (Burmese) and English with intelligent route finding',
    details: [
      'Natural language queries in Myanmar (Burmese) and English',
      'Local NLP processing to extract stop names from conversational text',
      'Intelligent route finding using BFS graph traversal',
      'Transfer planning with up to 4 transfers supported',
      'Contextual responses with step-by-step route instructions'
    ]
  },
  {
    icon: Search,
    title: 'Advanced Search & Navigation',
    description: 'Route search between any two bus stops with BFS algorithm and comprehensive filtering',
    details: [
      'Route search between any two bus stops with BFS algorithm',
      'Stop directory with 1000+ stops organized by township',
      'Route filtering by start/end locations, route ID, or operator',
      'Direct & transfer routes with visual step indicators',
      'Favorites system to save preferred routes'
    ]
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description: 'Mobile-first design with modern UI using Tailwind CSS and yellow accent theme',
    details: [
      'Mobile-first design with bottom navigation',
      'Desktop interface with sticky header navigation',
      'Modern UI using Tailwind CSS with yellow accent theme',
      'Touch-friendly map pickers and selection modals'
    ]
  },
  {
    icon: Database,
    title: 'Offline Capabilities',
    description: 'IndexedDB storage using Dexie.js with local route data embedded in the application',
    details: [
      'IndexedDB storage using Dexie.js',
      'Local route data embedded in the application',
      'JSON route files (100+ routes) loaded dynamically',
      'Fast loading without internet dependency after initial load'
    ]
  }
];

const techStack = [
  { category: 'Frontend Framework', technology: 'React 19 + TypeScript' },
  { category: 'Build Tool', technology: 'Vite 6' },
  { category: 'Styling', technology: 'Tailwind CSS' },
  { category: 'Routing', technology: 'React Router DOM 7' },
  { category: 'Icons', technology: 'Lucide React' },
  { category: 'Database', technology: 'Dexie.js (IndexedDB wrapper)' },
  { category: 'Maps', technology: 'Leaflet (loaded dynamically) + OpenStreetMap' },
  { category: 'AI/NLP', technology: 'Custom local NLP extractor + BFS graph search' },
  { category: 'Data Format', technology: 'Local JSON files + TypeScript constants' }
];

const usageGuide = [
  {
    method: 'AI Assistant',
    steps: [
      'Navigate to the Assistant page',
      'Ask questions naturally in Myanmar or English:',
      '"မြေနီကုန်းကနေ လှည်းတန်းကို ဘယ်လိုသွားရမလဲ?"',
      '"How to go from Dagon Center to Sule?"',
      '"Show me routes from Hledan to Thingangyun"',
      'The assistant extracts stop names and returns route options with transfers'
    ]
  },
  {
    method: 'Route Search',
    steps: [
      'Go to Find Route page',
      'Enter start and end bus stops (with autocomplete)',
      'Use "Near Me" button to auto-fill nearest stop via GPS',
      'Use the map picker to select stops visually',
      'View route options with transfer information'
    ]
  },
  {
    method: 'Map Navigation',
    steps: [
      'Open the Map page',
      'Browse bus stops visually across Yangon',
      'Use GPS to find your current location',
      'Search for specific stops and jump to them'
    ]
  }
];

const projectStructure = `yangon-ybs-guide/
├── routes/                 # Bus route JSON files (100+ routes)
│   ├── route1.json
│   ├── route2.json
│   ├── route3A.json
│   └── ...
├── App.tsx                 # Main application with all components
├── index.tsx               # React entry point
├── db.ts                   # Dexie IndexedDB configuration
├── data_constants.ts       # Bus stops data & route loading utilities
├── types.ts                # TypeScript interfaces
├── vite.config.ts          # Vite configuration
├── package.json
└── README.md`;

const stats = [
  { label: 'Bus Routes', value: '100+', icon: Navigation },
  { label: 'Bus Stops', value: '1000+', icon: MapPin },
  { label: 'Languages', value: '2', icon: MessageSquare },
  { label: 'Offline Features', value: '100%', icon: Wifi },
  { label: 'AI Responses', value: 'Instant', icon: Zap }
];

export default function YBSAIDetailPage() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#141412] font-body text-[#f4f2ec]">
      {/* Hero Section */}
      <section className="border-b border-white/[0.13]">

        <div className="preview-wrap py-[clamp(48px,7vw,88px)]">
          <AnimatedSection>
            <div className="mb-8">
              <Link href="/selected-work" className="mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a8a49b] transition-colors hover:text-[#f2b33d]">
                <ArrowLeft className="h-4 w-4" />
                Back to Projects
              </Link>

              <p className="preview-label mb-6 text-[#e8262d]">Project — AI Project</p>
              <div className="mb-8 flex flex-wrap items-center gap-2.5">
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  AI Project
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7bc47f]">
                  Live Demo Available
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Open Source
                </Badge>
              </div>

              <h1 className="mb-6 font-heading text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f4f2ec]">
                Yangon YBS Guide
              </h1>

              <p className="mb-8 max-w-3xl text-xl leading-relaxed text-[#a8a49b]">
                A comprehensive bus route guide application for Yangon, Myanmar, featuring interactive maps,
                an AI-powered route assistant, and offline functionality.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <Button
                  size="lg"
                  className="rounded-full bg-[#e8262d] font-mono text-xs uppercase tracking-[0.12em] text-white hover:bg-[#c4141a]"
                  asChild
                >
                  <a
                    href="https://ybs-mm-v2.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Play className="h-4 w-4" />
                    View Live Demo
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </AnimatedSection>

          {/* Stats Section */}
          <AnimatedSection delay={200}>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] p-4 text-center transition-colors duration-300 hover:border-[#f2b33d]/60"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <stat.icon className="mx-auto mb-2 h-6 w-6 text-[#f2b33d]" />
                  <div className="font-heading text-2xl font-bold text-[#f4f2ec]">{stat.value}</div>
                  <div className="text-xs text-[#8a867e]">{stat.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="sticky top-[76px] z-40 border-b border-white/[0.13] bg-[#141412]/90 backdrop-blur">
        <div className="preview-wrap">
          <div className="flex gap-4 overflow-x-auto pr-6 pt-4 sm:gap-8">
            {['overview', 'features', 'technology', 'usage', 'architecture'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap border-b-2 pb-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors sm:text-xs ${
                  activeTab === tab
                    ? 'border-[#f2b33d] text-[#f2b33d]'
                    : 'border-transparent text-[#a8a49b] hover:text-[#f4f2ec]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-[clamp(48px,7vw,88px)]">
        <div className="preview-wrap">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">Project Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-[#a8a49b] leading-relaxed">
                      Yangon YBS Guide is a comprehensive bus route guide application designed specifically for Yangon, Myanmar's public transportation system.
                      The application combines interactive mapping technology with AI-powered natural language processing to provide users with
                      intuitive route planning and navigation assistance.
                    </p>
                    <p className="text-[#a8a49b] leading-relaxed">
                      Built with a focus on accessibility and offline functionality, the application serves as an essential tool for both
                      locals and visitors navigating Yangon's complex bus network. The AI assistant understands both Myanmar (Burmese)
                      and English, making it accessible to a wide range of users.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">🌟 Key Features</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[18px] flex items-center justify-center flex-shrink-0">
                            <feature.icon className="h-6 w-6" />
                          </div>
                          <div>
                            <h3 className="font-heading text-[#f4f2ec] font-semibold mb-2">{feature.title}</h3>
                            <p className="text-[#a8a49b] mb-2">{feature.description}</p>
                            <ul className="space-y-1 text-sm text-[#a8a49b]">
                              {feature.details.map((detail, detailIndex) => (
                                <li key={detailIndex}>• {detail}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          )}

          {/* Features Tab */}
          {activeTab === 'features' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">Detailed Features</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {features.map((feature, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none h-full hover:border-[#f2b33d]/60 transition-all duration-300">
                        <CardHeader>
                          <div className={`w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[18px] flex items-center justify-center mb-4`}>
                            <feature.icon className="h-6 w-6 text-[#f2b33d]" />
                          </div>
                          <CardTitle className="font-heading text-[#f4f2ec] text-xl">{feature.title}</CardTitle>
                          <CardDescription className="text-[#a8a49b]">{feature.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {feature.details.map((detail, detailIndex) => (
                              <li key={detailIndex} className="flex items-start gap-2 text-sm">
                                <div className="w-1.5 h-1.5 bg-[#e8262d] rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-[#a8a49b]">{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </AnimatedCard>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Technology Tab */}
          {activeTab === 'technology' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">🚀 Tech Stack</h2>
                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      {techStack.map((item, index) => (
                        <div key={index} className="flex items-center justify-between rounded-[18px] border border-white/[0.13] bg-white/[0.04] p-3">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-[#e8262d] rounded-full"></div>
                            <span className="font-medium text-[#a8a49b]">{item.category}</span>
                          </div>
                          <Badge variant="secondary" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#a8a49b]">{item.technology}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">Technical Highlights</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <h4 className="font-medium">Frontend Architecture</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• React 19 with TypeScript for type safety</li>
                          <li>• Vite 6 for fast development and building</li>
                          <li>• Tailwind CSS for responsive styling</li>
                          <li>• React Router DOM 7 for navigation</li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-medium">Data & AI</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• Dexie.js wrapper for IndexedDB</li>
                          <li>• Local NLP extractor for Myanmar text</li>
                          <li>• BFS graph traversal for route finding</li>
                          <li>• 100+ JSON route files loaded dynamically</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          )}

          {/* Usage Tab */}
          {activeTab === 'usage' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">📖 Usage Guide</h2>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">Finding Routes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-8">
                      {usageGuide.map((method, index) => (
                        <div key={index}>
                          <h3 className="font-heading text-[#f4f2ec] text-xl font-semibold mb-4">Method {index + 1}: {method.method}</h3>
                          <div className="space-y-3 ml-4">
                            {method.steps.map((step, stepIndex) => (
                              <div key={stepIndex} className="flex items-start gap-3">
                                <div className="w-6 h-6 border border-white/[0.13] bg-white/[0.04] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                  <span className="text-xs text-[#f2b33d] font-bold">{stepIndex + 1}</span>
                                </div>
                                <p className="text-[#a8a49b]">{step}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">Exploring Bus Routes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-heading text-[#f4f2ec] text-xl font-semibold mb-3">Route Directory</h3>
                        <ul className="space-y-2 text-[#a8a49b] ml-4">
                          <li>• Visit Routes page</li>
                          <li>• Browse/search all 100+ available bus routes</li>
                          <li>• Click any route to see complete stop list with visual timeline</li>
                          <li>• View route color and operator info</li>
                          <li>• Interactive stop links for navigation</li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="font-heading text-[#f4f2ec] text-xl font-semibold mb-3">Stop Information</h3>
                        <ul className="space-y-2 text-[#a8a49b] ml-4">
                          <li>• Go to Stops page</li>
                          <li>• Browse or search 1000+ stops by name or township</li>
                          <li>• Click stops to see location on embedded map</li>
                          <li>• View all passing routes and township information</li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="font-heading text-[#f4f2ec] text-xl font-semibold mb-3">Saving Favorites</h3>
                        <ul className="space-y-2 text-[#a8a49b] ml-4">
                          <li>• Click the star icon on any route card to save it</li>
                          <li>• Favorites are persisted in localStorage</li>
                          <li>• Access saved routes quickly for frequent travel</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          )}

          {/* Architecture Tab */}
          {activeTab === 'architecture' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">🏗️ Project Structure</h2>
                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">File Organization</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="border border-white/[0.13] bg-[#101010] p-4 rounded-[18px] font-mono text-sm overflow-x-auto">
                      <pre>{projectStructure}</pre>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">Key Components</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• <strong>App.tsx</strong> - Main application with all components</li>
                        <li>• <strong>db.ts</strong> - Dexie IndexedDB configuration</li>
                        <li>• <strong>data_constants.ts</strong> - Bus stops data & utilities</li>
                        <li>• <strong>types.ts</strong> - TypeScript interfaces</li>
                        <li>• <strong>routes/</strong> - 100+ JSON route files</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">Data Management</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• Local JSON files for route data</li>
                        <li>• IndexedDB for offline storage</li>
                        <li>• Dynamic route loading</li>
                        <li>• BFS algorithm for route finding</li>
                        <li>• Local NLP for text processing</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>

    </div>
  );
}
