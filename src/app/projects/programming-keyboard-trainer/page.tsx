'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Play, Code, Database, Smartphone, Settings, GraduationCap, Rocket, Shield, Trophy, Users, Clock, Navigation, Search, MessageSquare, Download, Star, Heart, Share2, BookmarkPlus, Award, Briefcase, Target, TrendingUp, BookOpen, FileText, Video, Headphones, Globe, Zap, CheckCircle, AlertCircle, Info, Brain, Bot, Send, Package, Layers, Cpu, MousePointer, Palette, Eye, Focus, Database as DatabaseIcon, Globe2, FileCode, Terminal, Braces, Hash, ChevronRight, Sparkles, Wand2, Lock, Bug, QrCode, Map, ShieldCheck, Sword, Crosshair, Key, Fingerprint, AlertTriangle, Cpu as CpuIcon, Network, School, Medal, Crown, Layout, Grid3x3, Settings2, Copy, Download as DownloadIcon, Undo, Redo, Monitor, Smartphone as SmartphoneIcon, Tablet, Monitor as MonitorIcon, Code2, FileArchive, Save, Upload, RotateCcw, RotateCw, Palette as PaletteIcon, Eye as EyeIcon, Layers as LayersIcon, Lightbulb, Keyboard, Monitor as MonitorIcon2, Moon, Sun, RefreshCw, Timer, Target as TargetIcon, Zap as ZapIcon, Wind, Mail } from 'lucide-react';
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
    icon: Keyboard,
    title: 'HomePage Interface',
    description: 'Beautiful landing page with language selection and modern UI design',
    details: [
      'Language Selection: Choose between HTML, CSS, and JavaScript',
      'Dark Mode Toggle: Switch between light and dark themes',
      'Modern UI: Clean, responsive design with Material Design',
      'Start Practice Button: Navigate to the practice session',
      'Gradient Background: Beautiful visual appeal',
      'Material Design 3: Modern UI components',
      'Responsive Design: Works on different screen sizes',
      'Language Icons: Visual representation for each language'
    ]
  },
  {
    icon: Code2,
    title: 'PracticePage Features',
    description: 'Comprehensive typing practice with syntax highlighting and real-time metrics',
    details: [
      'Syntax Highlighting: Code snippets with proper syntax highlighting',
      'Real-time Metrics: Typing speed (WPM) and accuracy percentage',
      'Progress Tracking: Characters typed vs total progress',
      'Timer: Practice session timing',
      'Split View: Target code on left, typing area on right',
      'Virtual Keyboard: Visual keyboard representation',
      'Reset Functionality: Restart practice sessions',
      'Monospace Font: Enhanced code readability'
    ]
  },
  {
    icon: TargetIcon,
    title: 'Real-time Performance Tracking',
    description: 'Advanced metrics system for monitoring typing performance and progress',
    details: [
      'WPM Calculation: Words Per Minute measurement',
      'Accuracy Tracking: Precision percentage monitoring',
      'Progress Visualization: Visual progress indicators',
      'Time Management: Session timing controls',
      'Performance Analytics: Detailed performance insights',
      'Error Tracking: Mistake identification and counting',
      'Speed Graphs: Visual representation of typing speed',
      'Accuracy Trends: Progress over time visualization'
    ]
  },
  {
    icon: Monitor,
    title: 'Multi-Platform Support',
    description: 'Cross-platform compatibility with Flutter for Windows Desktop, Web, and Android',
    details: [
      'Windows Desktop: Native Windows application',
      'Web Support: Chrome and Edge browser compatibility',
      'Android App: Mobile application for practice on the go',
      'Responsive Design: Adaptive UI for all platforms',
      'Cross-Platform Sync: Consistent experience across devices',
      'Platform-Specific Optimizations: Native performance',
      'Touch Support: Mobile-friendly interactions',
      'Desktop Shortcuts: Keyboard shortcuts for efficiency'
    ]
  },
  {
    icon: Moon,
    title: 'Theme System',
    description: 'Complete dark/light theme support with smooth transitions',
    details: [
      'Dark Mode Toggle: Easy theme switching',
      'Light Mode: Bright theme for daytime use',
      'Smooth Transitions: Animated theme changes',
      'Persistent Settings: Theme preference saved',
      'System Integration: Follows system theme preferences',
      'Accessibility: High contrast options',
      'Eye Comfort: Reduced eye strain options',
      'Custom Themes: Potential for user customization'
    ]
  },
  {
    icon: Code,
    title: 'Code Snippets Library',
    description: 'Comprehensive collection of HTML, CSS, and JavaScript code examples',
    details: [
      'HTML Snippets: Complete HTML5 document structures',
      'CSS Examples: Styling with gradients and responsive layouts',
      'JavaScript Functions: Utility functions and DOM manipulation',
      'Progressive Difficulty: From basic to advanced examples',
      'Real-world Code: Practical, industry-relevant examples',
      'Syntax Validation: Proper code formatting and structure',
      'Educational Content: Learning-focused code selection',
      'Regular Updates: New snippets added regularly'
    ]
  }
];

const codeSnippets = [
  {
    language: 'HTML',
    icon: Code,
    description: 'Complete HTML5 document structure with semantic elements',
    examples: [
      'Document structure with DOCTYPE',
      'Header with navigation elements',
      'Main content sections and articles',
      'Footer with copyright information',
      'Semantic HTML5 elements',
      'Meta tags and SEO optimization',
      'Responsive viewport settings',
      'Accessibility attributes'
    ]
  },
  {
    language: 'CSS',
    icon: Palette,
    description: 'Modern CSS styling with gradients, flexbox, and responsive design',
    examples: [
      'Reset and base styles',
      'Header styling with gradients',
      'Navigation menu styling',
      'Responsive layout with flexbox',
      'Footer styling and positioning',
      'Media queries for responsiveness',
      'CSS animations and transitions',
      'Custom properties and variables'
    ]
  },
  {
    language: 'JavaScript',
    icon: ZapIcon,
    description: 'Essential JavaScript functions for DOM manipulation and utilities',
    examples: [
      'Utility functions (debounce, throttle)',
      'DOM manipulation and event handling',
      'Form validation and error handling',
      'Email validation functions',
      'Notification system implementation',
      'Local storage management',
      'API integration patterns',
      'Error handling and logging'
    ]
  }
];

const techStack = [
  { category: 'Framework', technology: 'Flutter SDK (3.8.1+)' },
  { category: 'Language', technology: 'Dart SDK' },
  { category: 'Desktop', technology: 'Visual Studio with C++ workload' },
  { category: 'Web', technology: 'Chrome/Edge browsers' },
  { category: 'Mobile', technology: 'Android Studio & SDK' },
  { category: 'Syntax Highlighting', technology: 'flutter_highlight ^0.7.0' },
  { category: 'Typing Analysis', technology: 'flutter_typeahead ^5.2.0' },
  { category: 'State Management', technology: 'provider ^6.1.1' }
];

const installationSteps = [
  {
    step: 'Clone Repository',
    command: 'git clone <repository-url>',
    description: 'Download the project source code from the repository'
  },
  {
    step: 'Navigate to Project',
    command: 'cd programming_keyboard_trainer',
    description: 'Change to the project directory'
  },
  {
    step: 'Install Dependencies',
    command: 'flutter pub get',
    description: 'Download and install all required Flutter packages'
  },
  {
    step: 'Run Application',
    command: 'flutter run -d chrome',
    description: 'Launch the application in Chrome browser'
  }
];

const troubleshooting = [
  {
    issue: 'Windows Desktop Toolchain Error',
    solution: 'Install Visual Studio Community with "Desktop development with C++" workload',
    details: [
      'Download Visual Studio Community (free)',
      'During installation, select "Desktop development with C++"',
      'Include Windows 10/11 SDK and CMake tools',
      'Restart Flutter and run again'
    ]
  },
  {
    issue: 'Web Development Setup',
    solution: 'Use Chrome browser for web development',
    details: [
      'Ensure Chrome or Edge is installed',
      'Run: flutter run -d chrome',
      'Web version is recommended for quick testing',
      'No additional setup required'
    ]
  },
  {
    issue: 'Android Development Setup',
    solution: 'Configure Android Studio and emulator',
    details: [
      'Install Android Studio',
      'Set up Android SDK',
      'Create an Android emulator',
      'Run: flutter run -d android'
    ]
  }
];

const futureEnhancements = [
  'More programming languages (Python, Java, C++)',
  'Custom code snippets creation',
  'User accounts and progress tracking',
  'Advanced virtual keyboard implementation',
  'Sound effects for typing feedback',
  'Export practice results and statistics',
  'Difficulty levels and adaptive learning',
  'Multiplayer mode for competitive practice'
];

const stats = [
  { label: 'Programming Languages', value: '3', icon: Code },
  { label: 'Platform Support', value: 'Multi', icon: Monitor },
  { label: 'Code Snippets', value: '20+', icon: FileCode },
  { label: 'Real-time Metrics', value: '5', icon: TargetIcon },
  { label: 'Theme Options', value: '2', icon: Moon },
  { label: 'Practice Modes', value: 'Progressive', icon: TrendingUp }
];

export default function ProgrammingKeyboardTrainerPage() {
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

              <p className="preview-label mb-6 text-[#e8262d]">Project — Flutter Desktop</p>
              <div className="mb-8 flex flex-wrap items-center gap-2.5">
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7bc47f]">
                  Flutter Desktop
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Educational Tool
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Typing Practice
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Contact Required
                </Badge>
              </div>

              <h1 className="mb-6 font-heading text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f4f2ec]">
                Programming Keyboard Trainer
              </h1>

              <p className="mb-8 max-w-3xl text-xl leading-relaxed text-[#a8a49b]">
                A Flutter Windows Desktop Application that helps beginners practice typing and learn HTML, CSS, and JavaScript syntax.
              </p>
              <p className="mb-8 max-w-3xl text-lg leading-relaxed text-[#a8a49b]">
                This educational tool features syntax highlighting, real-time metrics, and a modern Material Design interface.
                Perfect for beginners learning programming syntax through interactive typing practice with comprehensive code examples.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <Button
                  size="lg"
                  className="rounded-full bg-[#e8262d] font-mono text-xs uppercase tracking-[0.12em] text-white hover:bg-[#c4141a]"
                  disabled
                >
                  <Keyboard className="h-4 w-4 mr-2" />
                  No Demo Available
                </Button>
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Contact for Demo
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
                  <div className="text-xs text-[#6f6c64]">{stat.label}</div>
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
            {['overview', 'features', 'snippets', 'installation', 'troubleshooting'].map((tab) => (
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
                      Programming Keyboard Trainer is a comprehensive Flutter desktop application designed specifically for beginners learning programming syntax.
                      The application provides an interactive environment where users can practice typing HTML, CSS, and JavaScript code with real-time feedback
                      and performance metrics.
                    </p>
                    <p className="text-[#a8a49b] leading-relaxed">
                      Built with Flutter for cross-platform compatibility, the app features a modern Material Design interface with dark/light theme support,
                      syntax highlighting for code snippets, and comprehensive typing analytics. The split-screen layout allows users to see target code
                      while typing, with real-time WPM and accuracy tracking to monitor progress.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">🚀 Key Features</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {features.slice(0, 3).map((feature, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[18px] flex items-center justify-center flex-shrink-0">
                            <feature.icon className="h-6 w-6 text-[#7bc47f]" />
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
                            <feature.icon className="h-6 w-6 text-[#7bc47f]" />
                          </div>
                          <CardTitle className="font-heading text-[#f4f2ec] text-xl">{feature.title}</CardTitle>
                          <CardDescription className="text-[#a8a49b]">{feature.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {feature.details.map((detail, detailIndex) => (
                              <li key={detailIndex} className="flex items-start gap-2 text-sm">
                                <div className="w-1.5 h-1.5 bg-[#7bc47f] rounded-full mt-2 flex-shrink-0"></div>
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

          {/* Snippets Tab */}
          {activeTab === 'snippets' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">Code Snippets Library</h2>
                <div className="space-y-6">
                  {codeSnippets.map((snippet, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[18px] flex items-center justify-center flex-shrink-0">
                              <snippet.icon className="h-6 w-6 text-[#7bc47f]" />
                            </div>
                            <div className="flex-grow">
                              <h3 className="font-heading text-[#f4f2ec] font-semibold text-lg mb-2">{snippet.language} Snippets</h3>
                              <p className="text-[#a8a49b] mb-3">{snippet.description}</p>
                              <div className="space-y-2">
                                <h4 className="font-medium text-sm">Included Examples:</h4>
                                <div className="grid md:grid-cols-2 gap-2">
                                  {snippet.examples.map((example, exampleIndex) => (
                                    <div key={exampleIndex} className="flex items-center gap-2 rounded-[18px] border border-white/[0.13] bg-white/[0.04] p-2">
                                      <CheckCircle className="h-4 w-4 text-[#7bc47f]" />
                                      <span className="text-sm">{example}</span>
                                    </div>
                                  ))}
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

          {/* Installation Tab */}
          {activeTab === 'installation' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">Installation & Setup</h2>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">📋 Prerequisites</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <h4 className="font-medium">Required Software</h4>
                        <ul className="space-y-2 text-sm text-[#a8a49b]">
                          <li>• Flutter SDK (3.8.1 or higher)</li>
                          <li>• Dart SDK</li>
                          <li>• Visual Studio (for Windows Desktop)</li>
                          <li>• Chrome or Edge (for Web)</li>
                          <li>• Android Studio (for Android)</li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-medium">Platform Requirements</h4>
                        <ul className="space-y-2 text-sm text-[#a8a49b]">
                          <li>• Windows 10/11 (Desktop)</li>
                          <li>• Modern web browser (Web)</li>
                          <li>• Android 5.0+ (Mobile)</li>
                          <li>• 4GB RAM minimum</li>
                          <li>• 2GB storage space</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">🛠️ Installation Steps</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {installationSteps.map((step, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className="w-8 h-8 border border-white/[0.13] bg-white/[0.04] rounded-[18px] flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-[#7bc47f] font-bold text-xs">{index + 1}</span>
                          </div>
                          <div className="flex-grow">
                            <h4 className="font-medium mb-1">{step.step}</h4>
                            <div className="border border-white/[0.13] bg-[#101010] p-2 rounded font-mono text-sm mb-2">
                              {step.command}
                            </div>
                            <p className="text-sm text-[#a8a49b]">{step.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">📦 Dependencies</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {techStack.slice(6).map((dep, index) => (
                        <div key={index} className="flex items-center justify-between rounded-[18px] border border-white/[0.13] bg-white/[0.04] p-3">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-[#7bc47f] rounded-full"></div>
                            <span className="font-medium text-[#a8a49b]">{dep.category}</span>
                          </div>
                          <Badge variant="secondary" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#a8a49b]">{dep.technology}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          )}

          {/* Troubleshooting Tab */}
          {activeTab === 'troubleshooting' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">🔧 Troubleshooting & Support</h2>

                <div className="space-y-6">
                  {troubleshooting.map((item, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[18px] flex items-center justify-center flex-shrink-0">
                              <AlertTriangle className="h-6 w-6 text-[#f2b33d]" />
                            </div>
                            <div className="flex-grow">
                              <h3 className="font-heading text-[#f4f2ec] font-semibold text-lg mb-2">{item.issue}</h3>
                              <p className="text-[#a8a49b] mb-3">{item.solution}</p>
                              <div className="space-y-2">
                                <h4 className="font-medium text-sm">Steps to Resolve:</h4>
                                <ul className="space-y-1">
                                  {item.details.map((detail, detailIndex) => (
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

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">🚀 Future Enhancements</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {futureEnhancements.map((enhancement, index) => (
                        <div key={index} className="flex items-center gap-3 rounded-[18px] border border-white/[0.13] bg-white/[0.04] p-3">
                          <Sparkles className="h-5 w-5 text-[#f2b33d]" />
                          <span className="text-sm">{enhancement}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">📞 Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-[#a8a49b]">
                        Currently, there is no public demo version available. If you're interested in trying the Programming Keyboard Trainer
                        or would like more information about the application, please contact the developer directly.
                      </p>
                      <div className="flex items-center gap-3 p-4 border border-white/[0.13] bg-white/[0.04] rounded-[18px]">
                        <Mail className="h-5 w-5 text-[#f2b33d]" />
                        <span className="text-[#f2b33d]">Contact for demo access and inquiries</span>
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
