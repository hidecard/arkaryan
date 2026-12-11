'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Play, Code, Database, Smartphone, Settings, GraduationCap, Rocket, Shield, Trophy, Users, Clock, Navigation, Search, MessageSquare, Download, Star, Heart, Share2, BookmarkPlus, Award, Briefcase, Target, TrendingUp, BookOpen, FileText, Video, Headphones, Globe, Zap, CheckCircle, AlertCircle, Info, Brain, Bot, Send, Package, Layers, Cpu, MousePointer, Palette, Eye, Focus, Database as DatabaseIcon, Globe2, FileCode, Terminal, Braces, Hash, ChevronRight, Sparkles, Wand2 } from 'lucide-react';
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
    icon: Layers,
    title: 'DOM Manipulation',
    description: 'jQuery-like API for element selection and manipulation with modern JavaScript performance',
    details: [
      'Chainable method syntax for fluent programming',
      'CSS selector engine with advanced filtering',
      'Element creation and manipulation',
      'Attribute and CSS property management',
      'Class and visibility controls',
      'DOM structure modification (append, prepend, clone, remove)',
      'Event delegation for dynamic content',
      'Cross-browser compatibility'
    ]
  },
  {
    icon: Sparkles,
    title: 'Animations',
    description: 'Smooth CSS animations and transitions with built-in effects and custom animation support',
    details: [
      'Built-in animations: fade_in, fade_out, slide_up, slide_down',
      'Advanced animations: scaleIn, scaleOut, rotateIn, rotateOut',
      'Custom animations with animate() method',
      'Bounce and shake effects',
      'Easing functions and duration controls',
      'Animation callbacks and promises',
      'Hardware acceleration support',
      'Performance-optimized animations'
    ]
  },
  {
    icon: Brain,
    title: 'Reactive State',
    description: 'Automatic UI updates with reactive data binding and state management system',
    details: [
      'Reactive objects with automatic change detection',
      'Watch functions for state changes',
      'Two-way data binding with form elements',
      'Computed properties and derived state',
      'State persistence and restoration',
      'Batch updates for performance',
      'Deep reactivity for nested objects',
      'Integration with component system'
    ]
  },
  {
    icon: Navigation,
    title: 'Router',
    description: 'Client-side routing with history API support and dynamic route handling',
    details: [
      'History API integration for clean URLs',
      'Route parameters and query string parsing',
      'Route guards and middleware',
      'Lazy loading of route components',
      '404 and error handling',
      'Browser back/forward navigation',
      'Anchor scroll positioning',
      'Programmatic navigation methods'
    ]
  },
  {
    icon: Globe,
    title: 'HTTP Client',
    description: 'Complete AJAX requests, WebSocket support, and file upload capabilities',
    details: [
      'GET, POST, PUT, DELETE HTTP methods',
      'Promise-based API with async/await support',
      'Request/response interceptors',
      'File upload with progress tracking',
      'WebSocket connections with reconnection',
      'Request timeout and retry logic',
      'Response caching and cache control',
      'Error handling and status code management'
    ]
  },
  {
    icon: MousePointer,
    title: 'Gestures',
    description: 'Touch and gesture support for mobile devices with swipe, tap, and pinch events',
    details: [
      'Touch event abstraction for cross-platform support',
      'Swipe gestures (left, right, up, down)',
      'Tap and long press detection',
      'Pinch zoom gestures',
      'Gesture velocity and distance calculation',
      'Multi-touch support',
      'Gesture prevention and conflict resolution',
      'Mobile-optimized performance'
    ]
  },
  {
    icon: Package,
    title: 'Components',
    description: 'Reusable component system with lifecycle hooks and template rendering',
    details: [
      'Component registration and creation',
      'Template rendering with data binding',
      'Lifecycle hooks (created, mounted, destroyed)',
      'Props and state management',
      'Component communication and events',
      'Dynamic component loading',
      'Component nesting and composition',
      'Performance optimization with virtual DOM concepts'
    ]
  },
  {
    icon: Palette,
    title: 'Themes',
    description: 'Built-in theming system with dark mode support and CSS custom properties',
    details: [
      'Theme application and switching',
      'Dark mode toggle and detection',
      'CSS custom properties integration',
      'Theme persistence in localStorage',
      'Dynamic theme updates',
      'Color palette management',
      'Responsive theme breakpoints',
      'Accessibility considerations for themes'
    ]
  },
  {
    icon: Eye,
    title: 'Accessibility',
    description: 'Screen reader support and focus management for inclusive web applications',
    details: [
      'Screen reader announcements',
      'Focus trapping and management',
      'ARIA attribute management',
      'Keyboard navigation support',
      'High contrast mode detection',
      'Reduced motion preferences',
      'Focus visible indicators',
      'Semantic HTML integration'
    ]
  },
  {
    icon: DatabaseIcon,
    title: 'Storage',
    description: 'Local and session storage utilities with serialization and expiration support',
    details: [
      'localStorage and sessionStorage wrappers',
      'JSON serialization and deserialization',
      'Data expiration and TTL support',
      'Storage quota management',
      'Cross-tab synchronization',
      'Encryption and security options',
      'Fallback mechanisms for older browsers',
      'Storage event handling'
    ]
  }
];

const coreAPI = [
  {
    category: 'Selection & Manipulation',
    examples: [
      "ok('.my-class').css('color', 'blue');",
      "ok('.button').class('active').text('Click me!').on('click', () => console.log('Clicked'));"
    ],
    icon: Layers
  },
  {
    category: 'Reactive State',
    examples: [
      "const state = ok.reactive.reactive({ count: 0, name: 'OneKit' });",
      "ok.reactive.watch('count', (newVal, oldVal) => console.log(`Count: ${oldVal} → ${newVal}`));"
    ],
    icon: Brain
  },
  {
    category: 'HTTP Requests',
    examples: [
      "ok.http.get('/api/users').then(users => console.log(users));",
      "ok.http.post('/api/users', { name: 'John' }).then(user => console.log('Created:', user));"
    ],
    icon: Globe
  },
  {
    category: 'Animations',
    examples: [
      "ok('.element').fade_in(500);",
      "ok('.element').animate({ opacity: 0.5, transform: 'scale(1.2)' }, 400);"
    ],
    icon: Sparkles
  }
];

const techStack = [
  { category: 'Language', technology: 'Vanilla JavaScript (ES6+)' },
  { category: 'Build Tool', technology: 'Rollup/Webpack' },
  { category: 'Testing', technology: 'Jest/QUnit' },
  { category: 'Documentation', technology: 'JSDoc' },
  { category: 'Package Manager', technology: 'npm/yarn' },
  { category: 'Browser Support', technology: 'Modern Browsers' },
  { category: 'Module System', technology: 'ES Modules/CommonJS' },
  { category: 'API Design', technology: 'Fluent Interface Pattern' }
];

const browserSupport = [
  { browser: 'Chrome', version: 'latest', supported: true },
  { browser: 'Firefox', version: 'latest', supported: true },
  { browser: 'Safari', version: 'latest', supported: true },
  { browser: 'Edge', version: 'latest', supported: true },
  { browser: 'IE', version: '11', supported: false }
];

const quickStart = `<!DOCTYPE html>
<html>
<head>
    <title>My OneKit App</title>
</head>
<body>
    <div id="app">
        <h1>Hello OneKit!</h1>
        <button class="btn">Click me</button>
    </div>

    <script src="onekit.js"></script>
    <script>
        // DOM manipulation
        ok('.btn').click(() => {
            ok('#app').append('<p>Button clicked!</p>');
        });

        // Animations
        ok('.btn').fade_in();
    </script>
</body>
</html>`;

const projectStructure = `onekit/
├── src/
│   ├── core/
│   │   ├── onekit.js           # Main library entry point
│   │   ├── dom.js              # DOM manipulation methods
│   │   ├── events.js           # Event handling system
│   │   ├── animations.js       # Animation engine
│   │   ├── reactive.js         # State management
│   │   ├── router.js           # Client-side routing
│   │   ├── http.js             # HTTP client
│   │   ├── gestures.js         # Touch/gesture support
│   │   ├── components.js       # Component system
│   │   ├── themes.js           # Theme management
│   │   ├── accessibility.js   # A11y features
│   │   └── storage.js          # Storage utilities
│   ├── plugins/
│   │   ├── jquery-compat.js    # jQuery compatibility layer
│   │   └── utils.js            # Utility functions
│   └── tests/
│       ├── unit/               # Unit tests
│       ├── integration/        # Integration tests
│       └── e2e/                # End-to-end tests
├── docs/
│   ├── api/                   # API documentation
│   ├── examples/              # Code examples
│   └── guides/                # User guides
├── dist/
│   ├── onekit.js             # Production build
│   └── onekit.min.js         # Minified version
├── examples/
│   ├── basic/                # Basic usage examples
│   ├── router/               # Router examples
│   └── components/           # Component examples
├── package.json
├── rollup.config.js
└── README.md`;

const stats = [
  { label: 'Core Features', value: '10+', icon: Package },
  { label: 'API Methods', value: '100+', icon: Code },
  { label: 'File Size', value: '25KB', icon: FileCode },
  { label: 'Browser Support', value: 'Modern', icon: Globe2 },
  { label: 'Dependencies', value: '0', icon: Hash },
  { label: 'License', value: 'MIT', icon: Shield }
];

export default function OneKitPage() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#141412] font-body text-[#f4f2ec]">
      {/* Hero Section */}
      <section className="border-b border-white/[0.13] bg-[#141412]">
        <div className="preview-wrap py-[clamp(48px,7vw,88px)]">
          <AnimatedSection>
            <div className="mb-8">
              <Link href="/selected-work">
                <Button variant="ghost" className="mb-8 h-auto rounded-none bg-transparent px-0 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a8a49b] hover:bg-transparent hover:text-[#f2b33d]">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Projects
                </Button>
              </Link>
              
              <p className="preview-label mb-5 text-[#e8262d]">Project — JavaScript Library</p>
              <div className="flex flex-wrap items-center gap-2 mb-8">
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f2b33d]">
                  JavaScript Library
                </Badge>
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f2b33d]">
                  Modern Web Dev
                </Badge>
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f2b33d]">
                  Zero Dependencies
                </Badge>
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7bc47f]">
                  Open Source
                </Badge>
              </div>
              
              <h1 className="mb-6 max-w-4xl break-words font-heading text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f4f2ec]">
                OneKit - Modern JavaScript Library
              </h1>
              
              <p className="mb-6 max-w-3xl text-[17px] leading-[1.75] text-[#a8a49b] sm:text-xl">
                OneKit is a lightweight, powerful JavaScript library that provides everything you need for modern web development: DOM manipulation, animations, reactive state management, routing, API integration, and more.
              </p>
              
              <div className="mb-10 flex flex-wrap items-center gap-4">
                <Button 
                  size="lg" 
                  className="h-auto rounded-full bg-[#e8262d] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#c4141a]"
                  asChild
                >
                  <a 
                    href="https://www.npmjs.com/package/onekit-js" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Package className="h-4 w-4" />
                    npm install onekit-js
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </AnimatedSection>
          
          {/* Stats Section */}
          <AnimatedSection delay={200}>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] p-4 text-center transition-colors hover:border-[#f2b33d]"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <stat.icon className="mx-auto mb-2 h-6 w-6 text-[#f2b33d]" />
                  <div className="font-heading text-2xl font-bold tracking-[-0.02em] text-[#f4f2ec]">{stat.value}</div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6f6c64]">{stat.label}</div>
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
            {['overview', 'features', 'api', 'installation', 'browser'].map((tab) => (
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
      <section className="bg-[#141412] py-[clamp(48px,7vw,88px)]">
        <div className="preview-wrap">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="mb-4 font-heading text-2xl font-bold tracking-[-0.02em] text-[#f4f2ec]">Project Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-[#a8a49b] leading-relaxed">
                      OneKit is a comprehensive JavaScript library designed to simplify modern web development by providing a unified API for common tasks. 
                      With zero dependencies and a tiny footprint (25KB minified), OneKit offers everything developers need in one package: 
                      DOM manipulation, animations, reactive state management, routing, HTTP client, gesture support, and more.
                    </p>
                    <p className="text-[#a8a49b] leading-relaxed">
                      Built with modern JavaScript best practices and inspired by popular libraries like jQuery and React, OneKit provides a familiar 
                      yet powerful API that works seamlessly across all modern browsers. The library emphasizes performance, accessibility, 
                      and developer experience while maintaining backward compatibility and extensive documentation.
                    </p>
                  </CardContent>
                </Card>

                <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="mb-4 font-heading text-2xl font-bold tracking-[-0.02em] text-[#f4f2ec]">🚀 Key Features</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {features.slice(0, 4).map((feature, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[14px] flex items-center justify-center flex-shrink-0">
                            <feature.icon className="h-6 w-6 text-[#f2b33d]" />
                          </div>
                          <div>
                            <h3 className="mb-2 font-heading font-bold text-[#f4f2ec]">{feature.title}</h3>
                            <p className="text-[#a8a49b] mb-2">{feature.description}</p>
                            <ul className="space-y-1 text-sm text-[#a8a49b]">
                              {feature.details.slice(0, 3).map((detail, detailIndex) => (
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
                <h2 className="mb-8 font-heading text-[clamp(30px,4.5vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Complete Feature Set</h2>
                <div className="grid gap-5 md:grid-cols-2">
                  {features.map((feature, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="h-full rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none transition-colors hover:border-[#f2b33d]">
                        <CardHeader>
                          <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[14px] flex items-center justify-center mb-4">
                            <feature.icon className="h-6 w-6 text-[#f2b33d]" />
                          </div>
                          <CardTitle className="font-heading text-xl font-bold tracking-[-0.02em] text-[#f4f2ec]">{feature.title}</CardTitle>
                          <CardDescription className="leading-relaxed text-[#a8a49b]">{feature.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {feature.details.map((detail, detailIndex) => (
                              <li key={detailIndex} className="flex items-start gap-2 text-sm leading-relaxed text-[#a8a49b]">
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

          {/* API Tab */}
          {activeTab === 'api' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4.5vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Core API</h2>
                <div className="space-y-6">
                  {coreAPI.map((api, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[14px] flex items-center justify-center flex-shrink-0">
                              <api.icon className="h-6 w-6 text-[#f2b33d]" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h3 className="mb-3 font-heading font-bold text-[#f4f2ec]">{api.category}</h3>
                              <div className="space-y-2">
                                {api.examples.map((example, exampleIndex) => (
                                  <div key={exampleIndex} className="overflow-x-auto rounded-[14px] border border-white/[0.13] bg-[#101010] p-3 font-mono text-[13px] leading-relaxed text-[#f4f2ec]">
                                    {example}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </AnimatedCard>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Installation Tab */}
          {activeTab === 'installation' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4.5vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Quick Start</h2>
                
                <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="mb-4 font-heading text-xl font-bold tracking-[-0.02em] text-[#f4f2ec]">Installation Methods</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h3 className="mb-2 font-heading font-bold text-[#f4f2ec]">CDN Include</h3>
                        <div className="overflow-x-auto rounded-[14px] border border-white/[0.13] bg-[#101010] p-4 font-mono text-[13px] leading-relaxed text-[#f4f2ec]">
                          &lt;script src="onekit.js"&gt;&lt;/script&gt;
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="mb-2 font-heading font-bold text-[#f4f2ec]">npm Install</h3>
                        <div className="overflow-x-auto rounded-[14px] border border-white/[0.13] bg-[#101010] p-4 font-mono text-[13px] leading-relaxed text-[#f4f2ec]">
                          npm i onekit-js
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="mb-4 font-heading text-xl font-bold tracking-[-0.02em] text-[#f4f2ec]">Basic Usage Example</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto rounded-[14px] border border-white/[0.13] bg-[#101010] p-4 font-mono text-[13px] leading-relaxed text-[#f4f2ec]">
                      <pre>{quickStart}</pre>
                    </div>
                  </CardContent>
                </Card>

                <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="mb-4 font-heading text-xl font-bold tracking-[-0.02em] text-[#f4f2ec]">Project Structure</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto rounded-[14px] border border-white/[0.13] bg-[#101010] p-4 font-mono text-[13px] leading-relaxed text-[#f4f2ec]">
                      <pre>{projectStructure}</pre>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          )}

          {/* Browser Tab */}
          {activeTab === 'browser' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4.5vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Browser Support</h2>
                
                <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="mb-4 font-heading text-xl font-bold tracking-[-0.02em] text-[#f4f2ec]">Supported Browsers</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {browserSupport.map((browser, index) => (
                        <div key={index} className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-white/[0.13] bg-white/[0.04] p-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${browser.supported ? 'bg-[#7bc47f]' : 'bg-[#e8262d]'}`}></div>
                            <span className="font-medium text-[#f4f2ec]">{browser.browser}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-[#a8a49b]">{browser.version}</span>
                            <Badge variant="outline" className={`rounded-full border border-white/[0.13] bg-transparent px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] ${browser.supported ? 'text-[#7bc47f]' : 'text-[#e8262d]'}`}>
                              {browser.supported ? 'Supported' : 'Not Supported'}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                    <CardHeader>
                      <CardTitle className="mb-4 font-heading text-xl font-bold tracking-[-0.02em] text-[#f4f2ec]">🛠️ Tech Stack</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {techStack.map((item, index) => (
                          <div key={index} className="flex items-center justify-between gap-4 rounded-[14px] border border-white/[0.13] bg-white/[0.04] p-3">
                            <div className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-[#e8262d] rounded-full"></div>
                              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6f6c64]">{item.category}</span>
                            </div>
                            <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#a8a49b]">{item.technology}</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                    <CardHeader>
                      <CardTitle className="mb-4 font-heading text-xl font-bold tracking-[-0.02em] text-[#f4f2ec]">🌟 Key Benefits</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#7bc47f] mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-heading font-bold text-[#f4f2ec]">Zero Dependencies</h4>
                            <p className="text-sm text-[#a8a49b]">No external dependencies required</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#7bc47f] mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-heading font-bold text-[#f4f2ec]">Modern JavaScript</h4>
                            <p className="text-sm text-[#a8a49b]">Built with ES6+ and modern practices</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#7bc47f] mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-heading font-bold text-[#f4f2ec]">Comprehensive API</h4>
                            <p className="text-sm text-[#a8a49b]">Everything you need in one library</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#7bc47f] mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-heading font-bold text-[#f4f2ec]">Developer Friendly</h4>
                            <p className="text-sm text-[#a8a49b]">Familiar API with excellent documentation</p>
                          </div>
                        </div>
                      </div>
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
