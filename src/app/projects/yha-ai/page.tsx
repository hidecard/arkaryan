'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Play, Code, Database, Smartphone, Settings, GraduationCap, Rocket, Shield, Trophy, Users, Clock, Navigation, Search, MessageSquare, Download, Star, Heart, Share2, BookmarkPlus, Award, Briefcase, Target, TrendingUp, BookOpen, FileText, Video, Headphones, Globe, Zap, CheckCircle, AlertCircle, Info, Brain, Bot, Send, Package, Layers, Cpu, MousePointer, Palette, Eye, Focus, Database as DatabaseIcon, Globe2, FileCode, Terminal, Braces, Hash, ChevronRight, Sparkles, Wand2, Lock, Bug, QrCode, Map, ShieldCheck, Sword, Crosshair, Key, Fingerprint, AlertTriangle, Cpu as CpuIcon, Network, School, Medal, Crown, Layout, Grid3x3, Settings2, Copy, Download as DownloadIcon, Undo, Redo, Monitor, Smartphone as SmartphoneIcon, Tablet, Monitor as MonitorIcon, Code2, FileArchive, Save, Upload, RotateCcw, RotateCw, Palette as PaletteIcon, Eye as EyeIcon, Layers as LayersIcon, Lightbulb, Keyboard, Monitor as MonitorIcon2, Moon, Sun, RefreshCw, Timer, Target as TargetIcon, Zap as ZapIcon, Wind, Mail, Droplets, Palette as PaletteIcon2, Languages, DownloadCloud, Settings as SettingsIcon, Globe as GlobeIcon, Package as PackageIcon, FileText as FileTextIcon, RefreshCw as RefreshCwIcon, RotateCcw as RotateCcwIcon, MessageCircle, History, Edit, Upload as UploadIcon, LogOut, Menu, X, Sun as SunIcon, Moon as MoonIcon, Copy as CopyIcon, FileText as FileTextIcon2, Code as CodeIcon, User, Lock as LockIcon, Mail as MailIcon, ChevronLeft as ChevronLeftIcon, ChevronRight as ChevronRightIcon, Plus, Trash2, LogOut as LogOutIcon } from 'lucide-react';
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
    icon: MessageCircle,
    title: 'Dynamic Chat Interface',
    description: 'Engage with an AI model to ask questions, debug code, or dive into AI concepts with a smooth, conversational flow',
    details: [
      'Real-time AI conversations with natural language processing',
      'Smooth message flow with typing indicators',
      'Context-aware responses for better understanding',
      'Multi-turn conversation support',
      'Message history tracking',
      'Quick response suggestions',
      'Conversation context preservation',
      'Intelligent query processing'
    ]
  },
  {
    icon: History,
    title: 'Chat History Management',
    description: 'Save, search, edit, or clear conversations, stored locally in the browser for quick access',
    details: [
      'Local browser storage for conversation persistence',
      'Search functionality across chat history',
      'Edit conversation titles for better organization',
      'Delete individual conversations or clear all history',
      'Export chat history for backup',
      'Conversation categorization',
      'Quick access to recent conversations',
      'Privacy-focused local storage'
    ]
  },
  {
    icon: MoonIcon,
    title: 'Dark Mode Toggle',
    description: 'Switch between light and dark themes with a visually appealing transition for enhanced readability',
    details: [
      'Smooth theme transition animations',
      'High contrast dark mode for reduced eye strain',
      'System preference detection and auto-switch',
      'Theme persistence across sessions',
      'Custom color schemes for different themes',
      'Accessibility-focused color contrast',
      'Readability optimization for both modes',
      'Visual comfort for extended usage'
    ]
  },
  {
    icon: CodeIcon,
    title: 'Code Syntax Highlighting',
    description: 'Display code snippets with vibrant, language-specific highlighting using Prism.js',
    details: [
      'Multi-language syntax highlighting support',
      'Vibrant color schemes for code readability',
      'Line numbers for code reference',
      'Copy code functionality with one click',
      'Expandable code blocks for long snippets',
      'Language auto-detection',
      'Syntax error highlighting',
      'Code formatting and indentation'
    ]
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description: 'Optimized for all devices with a fluid layout, powered by Bootstrap 5',
    details: [
      'Mobile-first responsive design approach',
      'Bootstrap 5 grid system for layout',
      'Touch-friendly interface elements',
      'Adaptive typography and spacing',
      'Cross-browser compatibility',
      'Performance optimization for mobile',
      'Gesture support for mobile interactions',
      'Viewport-based layout adjustments'
    ]
  },
  {
    icon: CopyIcon,
    title: 'Copy Functionality',
    description: 'Easily copy message text or code blocks with a single click',
    details: [
      'One-click copy for message content',
      'Code block copying with syntax preservation',
      'Visual feedback for copy actions',
      'Clipboard API integration',
      'Copy confirmation notifications',
      'Selective text copying',
      'Keyboard shortcuts for power users',
      'Cross-platform clipboard support'
    ]
  },
  {
    icon: Menu,
    title: 'Collapsible Sidebar',
    description: 'A stylish sidebar for chat history and settings, with smooth animations and mobile-friendly toggling',
    details: [
      'Smooth sidebar animations and transitions',
      'Mobile-friendly hamburger menu toggle',
      'Chat history sidebar with search',
      'Settings panel integration',
      'Responsive sidebar behavior',
      'Keyboard navigation support',
      'Customizable sidebar width',
      'State persistence across sessions'
    ]
  },
  {
    icon: Brain,
    title: 'AI Integration',
    description: 'Connects to the Gemini 1.5 Flash API for intelligent, real-time responses',
    details: [
      'Gemini 1.5 Flash API integration',
      'Real-time AI response generation',
      'Intelligent context understanding',
      'Multi-turn conversation support',
      'Error handling for API failures',
      'Response optimization for speed',
      'Custom AI model configuration',
      'Advanced prompt engineering'
    ]
  }
];

const techStack = [
  { category: 'Frontend', technology: 'HTML5', purpose: 'Structure of the application' },
  { category: 'Styling', technology: 'CSS3 (Custom with CSS Variables)', purpose: 'Theming, responsiveness, and animations' },
  { category: 'Framework', technology: 'Bootstrap 5', purpose: 'Responsive layout and UI components' },
  { category: 'Language', technology: 'JavaScript (ES6)', purpose: 'Interactivity, API calls, and local storage' },
  { category: 'Syntax Highlighting', technology: 'Prism.js', purpose: 'Code formatting for multiple languages' },
  { category: 'Typography', technology: 'Google Fonts (Inter, Fira Code)', purpose: 'Clean and readable fonts for UI and code' },
  { category: 'Icons', technology: 'Bootstrap Icons', purpose: 'Lightweight, scalable icons for UI elements' },
  { category: 'API', technology: 'Gemini 1.5 Flash API', purpose: 'Powers AI-driven chat responses' },
  { category: 'Storage', technology: 'Local Storage (Browser API)', purpose: 'Persistent storage for conversations' },
  { category: 'Theming', technology: 'CSS Variables (Dark/Light Mode)', purpose: 'Dynamic theme switching' }
];

const uiHighlights = [
  {
    title: 'Modern Aesthetic',
    description: 'Clean typography with Google Fonts (Inter and Fira Code) and a vibrant orange accent color (#f97316) for a professional yet approachable look.',
    icon: Palette
  },
  {
    title: 'Smooth Animations',
    description: 'Subtle slide-in effects for messages and a collapsible sidebar with fluid transitions.',
    icon: Zap
  },
  {
    title: 'Interactive Elements',
    description: 'Hover effects for buttons, copy icons, and chat history items enhance user engagement.',
    icon: MousePointer
  },
  {
    title: 'Accessible Design',
    description: 'High-contrast themes and ARIA labels ensure accessibility for all users.',
    icon: Eye
  },
  {
    title: 'Code Blocks',
    description: 'Scrollable, expandable code blocks with line numbers and copy buttons for a polished coding experience.',
    icon: Code2
  },
  {
    title: 'Responsive Layout',
    description: 'Fluid layout that adapts seamlessly to different screen sizes and devices.',
    icon: Monitor
  }
];

const usageSteps = [
  {
    step: 'Access the Application',
    description: 'Open the application in a web browser.',
    icon: Globe,
    details: [
      'Navigate to the application URL',
      'Compatible with modern browsers',
      'No installation required',
      'Instant web-based access'
    ]
  },
  {
    step: 'Authentication',
    description: 'Register or log in using an email and password.',
    icon: User,
    details: [
      'Create new account with email and password',
      'Login with existing credentials',
      'Secure authentication system',
      'Session management'
    ]
  },
  {
    step: 'Chat Interface',
    description: 'Start a new chat by clicking the "New Chat" button and interact with AI.',
    icon: MessageCircle,
    details: [
      'Click "New Chat" button in sidebar',
      'Type messages or upload files',
      'Submit to receive AI responses',
      'Use sidebar for conversation management'
    ]
  },
  {
    step: 'File Uploads',
    description: 'Upload text or image files via the file input button.',
    icon: UploadIcon,
    details: [
      'Upload text or image files',
      'Preview uploaded files',
      'Remove files if needed',
      'Support for multiple file types'
    ]
  },
  {
    step: 'Chat History',
    description: 'View, search, or edit past conversations in the sidebar.',
    icon: History,
    details: [
      'View all conversations in sidebar',
      'Search conversations using search bar',
      'Edit conversation titles with pencil icon',
      'Manage conversation history'
    ]
  },
  {
    step: 'Theme Toggle',
    description: 'Switch between light and dark modes using the theme toggle button.',
    icon: MoonIcon,
    details: [
      'Toggle between light and dark themes',
      'Smooth theme transitions',
      'Theme preference saved locally',
      'Enhanced readability options'
    ]
  },
  {
    step: 'Logout',
    description: 'Click the "Logout" button to sign out and clear local data.',
    icon: LogOutIcon,
    details: [
      'Click "Logout" button in sidebar',
      'Sign out from application',
      'Clear local data',
      'Secure session termination'
    ]
  }
];

const stats = [
  { label: 'AI Model', value: 'Gemini 1.5', icon: Brain },
  { label: 'Themes', value: 'Light/Dark', icon: MoonIcon },
  { label: 'Code Languages', value: 'Multiple', icon: CodeIcon },
  { label: 'Storage', value: 'Local', icon: Database },
  { label: 'Responsive', value: 'All Devices', icon: Smartphone },
  { label: 'Framework', value: 'Bootstrap 5', icon: Layers }
];

export default function YhaAiPage() {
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

              <p className="preview-label mb-6 text-[#e8262d]">Project — AI Chat Application</p>
              <div className="mb-8 flex flex-wrap items-center gap-2.5">
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  AI Chat Application
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Modern UI
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Responsive Design
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7bc47f]">
                  Live Platform
                </Badge>
              </div>

              <h1 className="mb-6 font-heading text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f4f2ec]">
                YHA - AI
              </h1>

              <p className="mb-8 max-w-3xl text-xl leading-relaxed text-[#a8a49b]">
                YHA - AI is a sleek, modern, and responsive AI-powered chat application designed to empower users to explore AI, coding, and computer science concepts.
              </p>
              <p className="mb-8 max-w-3xl text-lg leading-relaxed text-[#a8a49b]">
                With a clean and intuitive UI, it offers a seamless experience for learning, debugging, and interacting with AI.
                Built with a robust tech stack, it combines performance with aesthetic appeal, supporting both desktop and mobile users.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <Button
                  size="lg"
                  className="rounded-full bg-[#e8262d] font-mono text-xs uppercase tracking-[0.12em] text-white hover:bg-[#c4141a]"
                  asChild
                >
                  <a
                    href="https://yha-ai.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Try YHA - AI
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
            {['overview', 'features', 'ui-highlights', 'tech-stack', 'usage'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap border-b-2 pb-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors sm:text-xs ${
                  activeTab === tab
                    ? 'border-[#f2b33d] text-[#f2b33d]'
                    : 'border-transparent text-[#a8a49b] hover:text-[#f4f2ec]'
                }`}
              >
                {tab.replace('-', ' ')}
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
                      YHA - AI represents the pinnacle of modern AI chat application design, combining cutting-edge technology with an intuitive user interface.
                      This sophisticated platform leverages the power of Google's Gemini 1.5 Flash API to deliver intelligent, context-aware conversations
                      while maintaining a sleek, professional appearance that appeals to both technical and non-technical users.
                    </p>
                    <p className="text-[#a8a49b] leading-relaxed">
                      Built with performance and accessibility in mind, YHA - AI features a robust architecture that includes local storage for privacy,
                      responsive design for universal device compatibility, and comprehensive theming options for user comfort. The application serves as
                      both a powerful AI assistant and an elegant demonstration of modern web development capabilities.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">🌟 Key Features</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {features.slice(0, 3).map((feature, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[18px] flex items-center justify-center flex-shrink-0">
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
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">Complete Feature Set</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {features.map((feature, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none h-full hover:border-[#f2b33d]/60 transition-all duration-300">
                        <CardHeader>
                          <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[18px] flex items-center justify-center mb-4">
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

          {/* UI Highlights Tab */}
          {activeTab === 'ui-highlights' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">UI Design Highlights</h2>
                <div className="space-y-6">
                  {uiHighlights.map((highlight, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[18px] flex items-center justify-center flex-shrink-0">
                              <highlight.icon className="h-6 w-6 text-[#f2b33d]" />
                            </div>
                            <div className="flex-grow">
                              <h3 className="font-heading text-[#f4f2ec] font-semibold text-lg mb-2">{highlight.title}</h3>
                              <p className="text-[#a8a49b]">{highlight.description}</p>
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

          {/* Tech Stack Tab */}
          {activeTab === 'tech-stack' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">Technology Stack</h2>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">🛠️ Complete Technology Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {techStack.map((tech, index) => (
                        <div key={index} className="flex items-center justify-between rounded-[18px] border border-white/[0.13] bg-white/[0.04] p-3">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-[#e8262d] rounded-full"></div>
                            <span className="font-medium text-[#a8a49b]">{tech.category}</span>
                          </div>
                          <div className="text-right">
                            <Badge variant="secondary" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#a8a49b]">{tech.technology}</Badge>
                            <p className="text-xs text-[#a8a49b] mt-1">{tech.purpose}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">🎨 Frontend Technologies</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• <strong>HTML5:</strong> Semantic markup and structure</li>
                        <li>• <strong>CSS3:</strong> Custom styling with CSS variables</li>
                        <li>• <strong>Bootstrap 5:</strong> Responsive grid and components</li>
                        <li>• <strong>JavaScript ES6:</strong> Modern interactivity</li>
                        <li>• <strong>Prism.js:</strong> Code syntax highlighting</li>
                        <li>• <strong>Google Fonts:</strong> Inter and Fira Code typography</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">⚙️ Backend & Integration</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• <strong>Gemini 1.5 Flash API:</strong> AI responses</li>
                        <li>• <strong>Local Storage:</strong> Chat persistence</li>
                        <li>• <strong>CSS Variables:</strong> Dynamic theming</li>
                        <li>• <strong>Bootstrap Icons:</strong> UI iconography</li>
                        <li>• <strong>Clipboard API:</strong> Copy functionality</li>
                        <li>• <strong>Responsive Design:</strong> Cross-device support</li>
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
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">How to Use YHA - AI</h2>

                <div className="space-y-6">
                  {usageSteps.map((step, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[18px] flex items-center justify-center flex-shrink-0">
                              <step.icon className="h-6 w-6 text-[#f2b33d]" />
                            </div>
                            <div className="flex-grow">
                              <h3 className="font-heading text-[#f4f2ec] font-semibold text-lg mb-2">Step {index + 1}: {step.step}</h3>
                              <p className="text-[#a8a49b] mb-3">{step.description}</p>
                              <div className="space-y-2">
                                <h4 className="font-medium text-sm">Details:</h4>
                                <ul className="space-y-1">
                                  {step.details.map((detail, detailIndex) => (
                                    <li key={detailIndex} className="flex items-center gap-2 text-sm text-[#a8a49b]">
                                      <ChevronRight className="h-3 w-3 text-[#f2b33d]" />
                                      <span>{detail}</span>
                                    </li>
                                  ))}
                                </ul>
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
        </div>
      </section>

    </div>
  );
}
