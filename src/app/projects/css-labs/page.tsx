'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Play, Code, Database, Smartphone, Settings, GraduationCap, Rocket, Shield, Trophy, Users, Clock, Navigation, Search, MessageSquare, Download, Star, Heart, Share2, BookmarkPlus, Award, Briefcase, Target, TrendingUp, BookOpen, FileText, Video, Headphones, Globe, Zap, CheckCircle, AlertCircle, Info, Brain, Bot, Send, Package, Layers, Cpu, MousePointer, Palette, Eye, Focus, Database as DatabaseIcon, Globe2, FileCode, Terminal, Braces, Hash, ChevronRight, Sparkles, Wand2, Lock, Bug, QrCode, Map, ShieldCheck, Sword, Crosshair, Key, Fingerprint, AlertTriangle, Cpu as CpuIcon, Network, School, Medal, Crown, Layout, Grid3x3, Settings2, Copy, Download as DownloadIcon, Undo, Redo, Monitor, Smartphone as SmartphoneIcon, Tablet, Monitor as MonitorIcon, Code2, FileArchive, Save, Upload, RotateCcw, RotateCw, Palette as PaletteIcon, Eye as EyeIcon, Layers as LayersIcon, Lightbulb } from 'lucide-react';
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
    icon: Layout,
    title: 'Interactive Layout Preview',
    description: 'Visualize Flexbox or Grid layouts with real-time updates and instant visual feedback',
    details: [
      'Live preview of layout changes as you adjust properties',
      'Support for both Flexbox and CSS Grid layouts',
      'Real-time rendering of CSS properties',
      'Visual feedback for all configuration changes',
      'Responsive viewport simulation',
      'Interactive box manipulation',
      'Dynamic layout switching',
      'Performance-optimized rendering'
    ]
  },
  {
    icon: Settings2,
    title: 'Configurable Properties',
    description: 'Comprehensive settings panel for adjusting display, gaps, alignment, and styling properties',
    details: [
      'Display mode switching (Flex, Grid, Block)',
      'Gap and spacing controls (gap, rowGap, colGap)',
      'Alignment properties (justify, align items)',
      'Item spans and grid positioning',
      'Box styling (border radius, shadows, backgrounds)',
      'Advanced flexbox controls (wrap, direction, flow)',
      'Grid configuration (columns, rows, auto sizing)',
      'Custom styling options per item'
    ]
  },
  {
    icon: Code2,
    title: 'Code Generation',
    description: 'Automatically generates HTML, CSS, and Tailwind CSS code based on configured layouts',
    details: [
      'Clean HTML structure generation',
      'Optimized CSS code output',
      'Tailwind CSS class generation',
      'Syntax highlighting for all code blocks',
      'Copy-to-clipboard functionality',
      'Combined HTML+CSS export',
      'Minified code options',
      'Code validation and formatting'
    ]
  },
  {
    icon: DownloadIcon,
    title: 'Export Options',
    description: 'Multiple export formats including CodePen, JSFiddle, and downloadable ZIP files',
    details: [
      'Direct export to CodePen with pre-filled code',
      'JSFiddle integration for online testing',
      'ZIP file download with HTML and CSS',
      'JSON configuration export/import',
      'Shareable configuration links',
      'Batch export capabilities',
      'Custom export templates',
      'Version control support'
    ]
  },
  {
    icon: RotateCcw,
    title: 'Undo/Redo System',
    description: 'Complete history tracking with up to 50 states for easy experimentation',
    details: [
      '50-state history stack',
      'Keyboard shortcuts (Ctrl+Z, Ctrl+Y)',
      'Visual history timeline',
      'State comparison tools',
      'Branch history support',
      'Auto-save checkpoints',
      'History export/import',
      'Selective state restoration'
    ]
  },
  {
    icon: Monitor,
    title: 'Responsive Preview',
    description: 'Simulate different viewport sizes for testing responsive design behavior',
    details: [
      'Auto viewport sizing',
      'Mobile phone simulation',
      'Tablet preview mode',
      'Desktop display testing',
      'Custom viewport dimensions',
      'Breakpoint indicators',
      'Orientation switching',
      'Pixel-perfect measurements'
    ]
  },
  {
    icon: Eye,
    title: 'Accessibility Features',
    description: 'Built-in accessibility support with ARIA attributes and keyboard navigation',
    details: [
      'ARIA attribute generation',
      'Skip to main content links',
      'Keyboard navigation support',
      'Screen reader compatibility',
      'Focus management',
      'Color contrast checking',
      'Accessibility validation',
      'WCAG compliance indicators'
    ]
  },
  {
    icon: Layers,
    title: 'Presets System',
    description: 'Predefined layouts for quick experimentation and learning',
    details: [
      'Common layout patterns',
      'Flexbox presets (holy grail, sidebar, etc.)',
      'Grid templates (masonry, card layouts)',
      'Custom preset creation',
      'Preset sharing functionality',
      'Community preset library',
      'Preset categorization',
      'Search and filter presets'
    ]
  }
];

const components = [
  {
    name: 'IconBase',
    description: 'Reusable SVG icon component with customizable styling',
    props: ['children', 'className'],
    features: ['SVG rendering', 'Custom styling', 'Icon library base'],
    usage: `<CopyIcon className="w-4 h-4 text-[#e8262d]" />`
  },
  {
    name: 'Section',
    description: 'Styled container for grouping related controls with gradient headers',
    props: ['title', 'children', 'icon', 'className'],
    features: ['Card-like container', 'Gradient header', 'Shadow effects', 'Decorative underline'],
    usage: `<Section title="Live Preview" icon={LayoutIcon}>{/* Content */}</Section>`
  },
  {
    name: 'Toggle',
    description: 'Radio-button-like component for selecting one option from a list',
    props: ['options', 'value', 'onChange'],
    features: ['Active/inactive states', 'ARIA attributes', 'Hover effects', 'Transitions'],
    usage: `<Toggle value={display} onChange={setDisplay} options={[{ label: 'Flex', value: 'flex' }]} />`
  },
  {
    name: 'Slider',
    description: 'Range input with custom-styled thumb and gradient track',
    props: ['label', 'value', 'min', 'max', 'step', 'onChange', 'suffix', 'id'],
    features: ['Custom thumb styling', 'Gradient track', 'Value display', 'Hover effects'],
    usage: `<Slider id="items-slider" label="Number of Items" value={items} min={1} max={12} />`
  },
  {
    name: 'NumberField',
    description: 'Numeric input field for precise value entry with validation',
    props: ['label', 'value', 'min', 'max', 'step', 'suffix', 'id', 'onChange'],
    features: ['Input validation', 'Suffix display', 'Monospace font', 'Accessibility'],
    usage: `<NumberField id="gap-input" label="Gap" value={gap} min={0} max={64} suffix="px" />`
  },
  {
    name: 'Select',
    description: 'Dropdown menu for selecting options with focus and hover effects',
    props: ['label', 'value', 'onChange', 'id', 'options'],
    features: ['Styled dropdown', 'ARIA attributes', 'Focus management', 'Hover states'],
    usage: `<Select id="justify-content-select" label="Justify Content" value={justifyContent} options={[{ label: 'Start', value: 'flex-start' }]} />`
  },
  {
    name: 'CodeBlock',
    description: 'Displays generated code with copy and export options',
    props: ['htmlCode', 'cssCode', 'tailwindHtml', 'onExportCodePen', 'onExportJSFiddle', 'onDownloadZip'],
    features: ['Syntax highlighting', 'Copy functionality', 'Export platforms', 'ZIP generation'],
    usage: `<CodeBlock htmlCode={htmlCode} cssCode={cssCode} onExportCodePen={exportToCodePen} />`
  }
];

const techStack = [
  { category: 'Frontend Framework', technology: 'React' },
  { category: 'Rendering', technology: 'React DOM (createRoot)' },
  { category: 'Styling', technology: 'Bootstrap CSS' },
  { category: 'UI Components', technology: 'Custom React Components' },
  { category: 'File Generation', technology: 'JSZip (dynamic)' },
  { category: 'Icons', technology: 'Custom SVG Icons' },
  { category: 'State Management', technology: 'React Hooks' },
  { category: 'Storage', technology: 'localStorage' }
];

const fileStructure = `css-labs/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── IconBase.js      # SVG icon base component
│   │   ├── Section.js        # Container component
│   │   ├── Toggle.js         # Radio button component
│   │   ├── Slider.js         # Range input component
│   │   ├── NumberField.js    # Numeric input component
│   │   ├── Select.js         # Dropdown component
│   │   ├── CodeBlock.js      # Code display component
│   │   └── DisplayLab.js     # Main application component
│   ├── styles/
│   │   ├── custom.css        # Custom slider styles
│   │   └── main.css          # Main application styles
│   ├── utils/
│   │   ├── export.js         # Export functionality
│   │   ├── storage.js        # localStorage utilities
│   │   └── validation.js     # Input validation
│   └── assets/
│       ├── icons/            # SVG icon definitions
│       └── images/           # Static images
├── public/
│   ├── index.html            # Main HTML file
│   └── bootstrap.min.css     # Bootstrap CSS
├── package.json
└── README.md`;

const stats = [
  { label: 'Layout Types', value: 'Flex/Grid', icon: Layout },
  { label: 'Components', value: '8+', icon: Layers },
  { label: 'Export Options', value: 'Multiple', icon: DownloadIcon },
  { label: 'History States', value: '50', icon: RotateCcw },
  { label: 'Viewports', value: '4', icon: Monitor },
  { label: 'Presets', value: 'Built-in', icon: Settings2 }
];

export default function CssLabsPage() {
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
                <Button variant="ghost" className="mb-8 h-auto bg-transparent px-0 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a8a49b] hover:bg-transparent hover:text-[#f2b33d]">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Projects
                </Button>
              </Link>
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  CSS Tool
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Interactive Learning
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Developer Tool
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7bc47f]">
                  Live Platform
                </Badge>
              </div>
              
              <p className="preview-label mb-5 text-[#e8262d]">Project — CSS Tool</p>
              <h1 className="mb-6 font-heading text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f4f2ec]">
                CSS-Labs
              </h1>
              
              <p className="text-xl text-[#a8a49b] mb-8 max-w-3xl leading-relaxed">
                CSS-Labs is a web-based tool designed to help developers learn and experiment with CSS layouts (Flexbox and Grid).
              </p>
              <p className="text-lg text-[#a8a49b] mb-8 max-w-3xl leading-relaxed">
                It provides a live preview of layout changes, a settings panel to adjust properties, and options to export code to platforms like CodePen, JSFiddle, or as a ZIP file. 
                The application uses React for the UI, Bootstrap for basic styling, and custom CSS for enhanced visuals.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <Button 
                  size="lg" 
                  className="rounded-full bg-[#e8262d] font-mono text-xs uppercase tracking-[0.12em] text-white hover:bg-[#c4141a]"
                  asChild
                >
                  <a 
                    href="https://css-labs.vercel.app/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Layout className="h-4 w-4" />
                    Try CSS-Labs
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7bc47f]">
                  Live Demo
                </Badge>
              </div>
            </div>
          </AnimatedSection>
          
          {/* Stats Section */}
          <AnimatedSection delay={200}>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] p-4 text-center transition-transform duration-300 hover:scale-105"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <stat.icon className="h-6 w-6 mx-auto mb-2 text-[#f2b33d]" />
                  <div className="font-heading text-2xl font-extrabold text-[#f4f2ec]">{stat.value}</div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8a867e]">{stat.label}</div>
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
            {['overview', 'features', 'components', 'architecture', 'usage'].map((tab) => (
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
                <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-2xl mb-4 text-[#f4f2ec]">Platform Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-[#a8a49b] leading-relaxed">
                      CSS-Labs is a comprehensive web-based tool designed specifically for developers to learn and experiment with CSS layouts, 
                      particularly focusing on Flexbox and CSS Grid. The application provides an intuitive interface with live preview capabilities, 
                      allowing users to see their layout changes in real-time as they adjust various CSS properties.
                    </p>
                    <p className="text-[#a8a49b] leading-relaxed">
                      Built with React for a responsive user interface and Bootstrap for baseline styling, CSS-Labs offers a complete learning environment 
                      with features like code generation, multiple export options, undo/redo functionality, and responsive preview modes. 
                      The tool is perfect for both beginners learning CSS layouts and experienced developers prototyping complex layouts.
                    </p>
                  </CardContent>
                </Card>

                <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-2xl mb-4 text-[#f4f2ec]">🎯 Key Features</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {features.slice(0, 4).map((feature, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className="w-12 h-12 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg flex items-center justify-center flex-shrink-0">
                            <feature.icon className="h-6 w-6 text-[#f2b33d]" />
                          </div>
                          <div>
                            <h3 className="font-heading text-[#f4f2ec] font-semibold mb-2">{feature.title}</h3>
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
                <h2 className="mb-8 font-heading text-[clamp(32px,4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Complete Feature Set</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {features.map((feature, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="h-full rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none transition-colors hover:border-[#f2b33d]">
                        <CardHeader>
                          <div className="w-12 h-12 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg flex items-center justify-center mb-4">
                            <feature.icon className="h-6 w-6 text-[#f2b33d]" />
                          </div>
                          <CardTitle className="font-heading text-xl text-[#f4f2ec]">{feature.title}</CardTitle>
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

          {/* Components Tab */}
          {activeTab === 'components' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(32px,4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Component Architecture</h2>
                <div className="space-y-6">
                  {components.map((component, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg flex items-center justify-center flex-shrink-0">
                              <Code2 className="h-6 w-6 text-[#f2b33d]" />
                            </div>
                            <div className="flex-grow">
                              <h3 className="font-heading text-[#f4f2ec] font-semibold text-lg mb-2">{component.name}</h3>
                              <p className="text-[#a8a49b] mb-3">{component.description}</p>
                              <div className="space-y-2">
                                <h4 className="font-heading text-[#f4f2ec] font-medium text-sm">Props:</h4>
                                <div className="flex flex-wrap gap-2">
                                  {component.props.map((prop, propIndex) => (
                                    <Badge key={propIndex} variant="secondary" className="text-xs">
                                      {prop}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              <div className="space-y-2 mt-3">
                                <h4 className="font-heading text-[#f4f2ec] font-medium text-sm">Features:</h4>
                                <ul className="space-y-1">
                                  {component.features.map((feature, featureIndex) => (
                                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-[#a8a49b]">
                                      <CheckCircle className="h-3 w-3 text-[#7bc47f]" />
                                      <span>{feature}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="mt-3">
                                <h4 className="font-heading text-[#f4f2ec] font-medium text-sm mb-1">Usage Example:</h4>
                                <div className="border border-white/[0.13] bg-[#101010] text-[#f4f2ec] p-2 rounded text-xs font-mono overflow-x-auto">
                                  {component.usage}
                                </div>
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

          {/* Architecture Tab */}
          {activeTab === 'architecture' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(32px,4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Architecture & Tech Stack</h2>
                
                <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-xl mb-4 text-[#f4f2ec]">🛠️ Technology Stack</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {techStack.map((item, index) => (
                        <div key={index} className="flex justify-between items-center p-3 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-[#e8262d] rounded-full"></div>
                            <span className="font-medium text-[#a8a49b]">{item.category}</span>
                          </div>
                          <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">{item.technology}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-2xl mb-4 text-[#f4f2ec]">📁 File Structure</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="border border-white/[0.13] bg-[#101010] text-[#f4f2ec] p-4 rounded-lg font-mono text-sm overflow-x-auto">
                      <pre>{fileStructure}</pre>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-heading text-xl mb-4 text-[#f4f2ec]">🧩 Component System</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• <strong>IconBase:</strong> Reusable SVG icon foundation</li>
                        <li>• <strong>Section:</strong> Styled container components</li>
                        <li>• <strong>Toggle:</strong> Radio button selection component</li>
                        <li>• <strong>Slider:</strong> Custom range input with styling</li>
                        <li>• <strong>NumberField:</strong> Numeric input with validation</li>
                        <li>• <strong>Select:</strong> Dropdown menu component</li>
                        <li>• <strong>CodeBlock:</strong> Code display with export options</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-heading text-xl mb-4 text-[#f4f2ec]">⚙️ Core Features</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• <strong>State Management:</strong> React hooks with localStorage</li>
                        <li>• <strong>History System:</strong> 50-state undo/redo stack</li>
                        <li>• <strong>Code Generation:</strong> HTML, CSS, and Tailwind output</li>
                        <li>• <strong>Export System:</strong> Multiple platform integrations</li>
                        <li>• <strong>Responsive Preview:</strong> Viewport simulation</li>
                        <li>• <strong>Accessibility:</strong> ARIA attributes and keyboard nav</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Usage Tab */}
          {activeTab === 'usage' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(32px,4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">How to Use CSS-Labs</h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-heading text-xl mb-4 text-[#f4f2ec]">🚀 Getting Started</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-[#f2b33d] font-bold text-xs">1</span>
                          </div>
                          <div>
                            <h4 className="font-heading text-[#f4f2ec] font-medium">Open the Application</h4>
                            <p className="text-sm text-[#a8a49b]">
                              Navigate to the CSS-Labs platform and start experimenting immediately
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-[#f2b33d] font-bold text-xs">2</span>
                          </div>
                          <div>
                            <h4 className="font-heading text-[#f4f2ec] font-medium">Configure Layout</h4>
                            <p className="text-sm text-[#a8a49b]">
                              Use the Quick Controls sidebar for basic settings or open Settings for advanced options
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-[#f2b33d] font-bold text-xs">3</span>
                          </div>
                          <div>
                            <h4 className="font-heading text-[#f4f2ec] font-medium">Preview & Export</h4>
                            <p className="text-sm text-[#a8a49b]">
                              See live changes, test responsiveness, and export your code in multiple formats
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-heading text-xl mb-4 text-[#f4f2ec]">💡 Pro Tips</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <Lightbulb className="h-5 w-5 text-[#f2b33d] mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-heading text-[#f4f2ec] font-medium">Use Presets</h4>
                            <p className="text-sm text-[#a8a49b]">
                              Start with built-in layouts to understand common patterns
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-3">
                          <Lightbulb className="h-5 w-5 text-[#f2b33d] mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-heading text-[#f4f2ec] font-medium">Experiment Freely</h4>
                            <p className="text-sm text-[#a8a49b]">
                              Use undo/redo to try different configurations without losing progress
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-3">
                          <Lightbulb className="h-5 w-5 text-[#f2b33d] mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-heading text-[#f4f2ec] font-medium">Test Responsiveness</h4>
                            <p className="text-sm text-[#a8a49b]">
                              Switch between viewport sizes to ensure your layout works on all devices
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-xl mb-4 text-[#f4f2ec]">🔧 Advanced Features</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <h4 className="font-heading text-[#f4f2ec] font-medium">Code Generation</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• Clean HTML structure generation</li>
                          <li>• Optimized CSS code output</li>
                          <li>• Tailwind CSS class generation</li>
                          <li>• Syntax highlighting</li>
                        </ul>
                      </div>
                      
                      <div className="space-y-3">
                        <h4 className="font-heading text-[#f4f2ec] font-medium">Export Options</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• CodePen integration</li>
                          <li>• JSFiddle submission</li>
                          <li>• ZIP file download</li>
                          <li>• JSON configuration export</li>
                        </ul>
                      </div>
                      
                      <div className="space-y-3">
                        <h4 className="font-heading text-[#f4f2ec] font-medium">State Management</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• 50-state history stack</li>
                          <li>• localStorage persistence</li>
                          <li>• Configuration import/export</li>
                          <li>• Auto-save functionality</li>
                        </ul>
                      </div>
                      
                      <div className="space-y-3">
                        <h4 className="font-heading text-[#f4f2ec] font-medium">Accessibility</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• ARIA attribute generation</li>
                          <li>• Keyboard navigation</li>
                          <li>• Screen reader support</li>
                          <li>• Focus management</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>
    </div>
  );
}
