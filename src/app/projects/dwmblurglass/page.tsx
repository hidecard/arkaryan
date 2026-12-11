'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Play, Code, Database, Smartphone, Settings, GraduationCap, Rocket, Shield, Trophy, Users, Clock, Navigation, Search, MessageSquare, Download, Star, Heart, Share2, BookmarkPlus, Award, Briefcase, Target, TrendingUp, BookOpen, FileText, Video, Headphones, Globe, Zap, CheckCircle, AlertCircle, Info, Brain, Bot, Send, Package, Layers, Cpu, MousePointer, Palette, Eye, Focus, Database as DatabaseIcon, Globe2, FileCode, Terminal, Braces, Hash, ChevronRight, Sparkles, Wand2, Lock, Bug, QrCode, Map, ShieldCheck, Sword, Crosshair, Key, Fingerprint, AlertTriangle, Cpu as CpuIcon, Network, School, Medal, Crown, Layout, Grid3x3, Settings2, Copy, Download as DownloadIcon, Undo, Redo, Monitor, Smartphone as SmartphoneIcon, Tablet, Monitor as MonitorIcon, Code2, FileArchive, Save, Upload, RotateCcw, RotateCw, Palette as PaletteIcon, Eye as EyeIcon, Layers as LayersIcon, Lightbulb, Keyboard, Monitor as MonitorIcon2, Moon, Sun, RefreshCw, Timer, Target as TargetIcon, Zap as ZapIcon, Wind, Mail, Droplets, Palette as PaletteIcon2, Languages, DownloadCloud, Settings as SettingsIcon, Globe as GlobeIcon, Package as PackageIcon, FileText as FileTextIcon, RefreshCw as RefreshCwIcon, RotateCcw as RotateCcwIcon } from 'lucide-react';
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
    icon: Droplets,
    title: 'Custom Blur Effects',
    description: 'Apply customizable blur effects to window title bars and borders with adjustable intensity',
    details: [
      'Adjustable blur radius for global intensity control',
      'Real-time preview of blur effects',
      'Per-window customization options',
      'Border and title bar independent control',
      'Performance-optimized blur algorithms',
      'GPU-accelerated rendering',
      'Memory-efficient implementation',
      'Compatibility with modern Windows UI'
    ]
  },
  {
    icon: Monitor,
    title: 'Windows 10/11 Support',
    description: 'Full compatibility with both Windows 10 and Windows 11 operating systems',
    details: [
      'Windows 10 version 1903 and later',
      'Windows 11 all versions supported',
      'Automatic version detection',
      'OS-specific optimizations',
      'Mica effect override on Windows 11',
      'Classic Aero restoration on Windows 10',
      'System integration with DWM',
      'Future Windows update compatibility'
    ]
  },
  {
    icon: Eye,
    title: 'Aero Reflection',
    description: 'Enable classic Windows 7-style Aero reflection effects with modern enhancements',
    details: [
      'Classic Windows 7 glass reflection',
      'Modern glass effect improvements',
      'Customizable reflection intensity',
      'Color-aware reflections',
      'Dynamic lighting effects',
      'Smooth animation transitions',
      'High-resolution support',
      'Multi-monitor compatibility'
    ]
  },
  {
    icon: PaletteIcon2,
    title: 'Color Customization',
    description: 'Comprehensive color customization for light and dark modes with blend color control',
    details: [
      'Light and dark mode color schemes',
      'Custom blend colors for title bars',
      'Active/inactive window states',
      'System color integration',
      'Color palette presets',
      'Custom color picker',
      'RGB and HSL color models',
      'Color synchronization across themes'
    ]
  },
  {
    icon: Languages,
    title: 'Multi-Language Support',
    description: 'Supports 15+ languages including English, Chinese, Japanese, Korean, and European languages',
    details: [
      'English (US/UK)',
      'Chinese (Simplified/Traditional)',
      'Japanese (full localization)',
      'Korean (complete translation)',
      'German (Deutsch)',
      'French (Français)',
      'Spanish (Español)',
      'Italian, Portuguese, Russian, and more'
    ]
  },
  {
    icon: DownloadCloud,
    title: 'Symbol File Management',
    description: 'Automatic symbol file downloading and management from Microsoft servers',
    details: [
      'Auto-download from Microsoft servers',
      'Symbol file validation',
      'Version compatibility checking',
      'Automatic updates after Windows updates',
      'Manual refresh options',
      'Download progress tracking',
      'Error handling and retry logic',
      'Offline symbol file caching'
    ]
  }
];

const installationSteps = [
  {
    step: 'Download Application',
    description: 'Download the latest release from the releases page',
    icon: Download,
    details: [
      'Visit the official releases page',
      'Download the latest stable version',
      'Verify file integrity if available',
      'Choose appropriate version for your system'
    ]
  },
  {
    step: 'Extract Files',
    description: 'Extract files to a directory outside user folders',
    icon: PackageIcon,
    details: [
      'Extract to C:\\Program Files or similar',
      '⚠️ Important: Not in C:\\Users\\ or subdirectories',
      'Create dedicated folder for organization',
      'Ensure write permissions'
    ]
  },
  {
    step: 'Run as Administrator',
    description: 'Launch the application with administrator privileges',
    icon: Shield,
    details: [
      'Right-click and "Run as administrator"',
      'Grant UAC permissions when prompted',
      'Required for DWM system modifications',
      'One-time setup for system integration'
    ]
  },
  {
    step: 'Install Modifications',
    description: 'Click Install to apply DWM modifications to the system',
    icon: SettingsIcon,
    details: [
      'Click "Install" button in application',
      'Wait for installation to complete',
      'System will apply blur effects',
      'Restart may be required'
    ]
  },
  {
    step: 'Download Symbols',
    description: 'Download required symbol files from the Symbol tab if prompted',
    icon: DownloadCloud,
    details: [
      'Navigate to "Symbol" tab',
      'Click "Download Symbols" button',
      'Wait for download completion',
      'Required for proper functionality'
    ]
  }
];

const troubleshooting = [
  {
    issue: 'Installation Failed',
    icon: AlertTriangle,
    solutions: [
      'Ensure application is not in a user directory',
      'Run as administrator',
      'Check Windows version compatibility (1903+)',
      'Verify DWM service is running',
      'Disable antivirus temporarily',
      'Check system file integrity'
    ]
  },
  {
    issue: 'Symbols Invalid',
    icon: RefreshCwIcon,
    solutions: [
      'Go to Symbol tab and download fresh symbols',
      'Required after Windows updates',
      'Check internet connection for downloads',
      'Clear symbol cache and re-download',
      'Verify Windows version matches symbols',
      'Manual refresh if auto-download fails'
    ]
  },
  {
    issue: 'Effects Not Working',
    icon: Monitor,
    solutions: [
      'Verify installation status shows "Installed"',
      'Download valid symbol files',
      'Restart Windows after installation',
      'Check if DWM is enabled',
      'Verify blur radius is not set to 0',
      'Test with different applications'
    ]
  },
  {
    issue: 'MiaoUI Initialization Failed',
    icon: AlertTriangle,
    solutions: [
      'UI library error - try restarting as admin',
      'Check if all dependencies are present',
      'Verify application files are not corrupted',
      'Re-install application if problem persists',
      'Check Windows event logs for details',
      'Ensure .NET framework is installed'
    ]
  },
  {
    issue: 'DWM Authorization Isolation',
    icon: ShieldCheck,
    solutions: [
      'Move application outside user directories',
      'This is a Windows security restriction',
      'Use C:\\Program Files or similar',
      'Run from external drive if needed',
      'Create dedicated system folder',
      'Ensure proper permissions'
    ]
  }
];

const systemRequirements = [
  { requirement: 'Windows 10 version 1903 or later', supported: true },
  { requirement: 'Windows 11 (all versions)', supported: true },
  { requirement: 'Administrator privileges', supported: true },
  { requirement: 'Internet connection for symbols', supported: true },
  { requirement: 'DWM service enabled', supported: true },
  { requirement: 'GPU with DirectX support', supported: true }
];

const stats = [
  { label: 'Windows Versions', value: '10/11', icon: Monitor },
  { label: 'Languages', value: '15+', icon: Languages },
  { label: 'Blur Effects', value: 'Custom', icon: Droplets },
  { label: 'Color Modes', value: 'Light/Dark', icon: PaletteIcon2 },
  { label: 'Symbol Management', value: 'Auto', icon: DownloadCloud },
  { label: 'License', value: 'Free', icon: Heart }
];

export default function DWMBlurGlassPage() {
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
                  Windows Utility
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Open Source
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Free Software
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7bc47f]">
                  Aero Glass
                </Badge>
              </div>
              
              <p className="preview-label mb-5 text-[#e8262d]">Project — Windows Utility</p>
              <h1 className="mb-6 font-heading text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f4f2ec]">
                DWMBlurGlass
              </h1>
              
              <p className="text-xl text-[#a8a49b] mb-8 max-w-3xl leading-relaxed">
                DWMBlurGlass is a free and open-source application that enables customizable blur effects for Windows title bars and borders, 
                bringing back the classic Aero glass effect with modern enhancements.
              </p>
              <p className="text-lg text-[#a8a49b] mb-8 max-w-3xl leading-relaxed">
                This powerful utility restores the beloved Windows 7 Aero glass aesthetics while adding modern customization options, 
                multi-language support, and automatic symbol file management for seamless integration with Windows 10 and 11.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <Button 
                  size="lg" 
                  className="rounded-full bg-[#e8262d] font-mono text-xs uppercase tracking-[0.12em] text-white hover:bg-[#c4141a]"
                  asChild
                >
                  <a 
                    href="https://liquid-glass-ui-for-window.vercel.app/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <DownloadCloud className="h-4 w-4" />
                    Apply & Download
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7bc47f]">
                  Free & Open Source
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
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6f6c64]">{stat.label}</div>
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
            {['overview', 'features', 'installation', 'troubleshooting'].map((tab) => (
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
                    <CardTitle className="font-heading text-2xl mb-4 text-[#f4f2ec]">Project Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-[#a8a49b] leading-relaxed">
                      DWMBlurGlass is a revolutionary Windows utility that brings back the classic Aero glass effect from Windows 7 while adding 
                      modern enhancements and customization options. This free and open-source application works by directly modifying the 
                      Desktop Window Manager (DWM) to apply customizable blur effects to window title bars and borders.
                    </p>
                    <p className="text-[#a8a49b] leading-relaxed">
                      Built with deep integration into Windows' visual systems, DWMBlurGlass supports both Windows 10 and Windows 11, 
                      offering features like Aero reflection effects, comprehensive color customization, multi-language support, and automatic 
                      symbol file management. The application restores the beloved glass aesthetics while maintaining compatibility 
                      with modern Windows UI elements.
                    </p>
                  </CardContent>
                </Card>

                <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-2xl mb-4 text-[#f4f2ec]">🌟 Key Features</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {features.slice(0, 3).map((feature, index) => (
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

          {/* Installation Tab */}
          {activeTab === 'installation' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(32px,4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Installation Guide</h2>
                
                <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-xl mb-4 text-[#f4f2ec]">⚠️ Important Requirements</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-4 bg-[#1d1d1a]/[0.04] rounded-lg border border-white/[0.13]">
                        <AlertTriangle className="h-5 w-5 text-[#f2b33d]" />
                        <div>
                          <h4 className="font-heading font-medium text-[#f2b33d]">Directory Restriction</h4>
                          <p className="text-sm text-[#f2b33d]">
                            Due to DWM security restrictions, the application must be placed outside user directories (not in C:\Users\ or subdirectories)
                          </p>
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        {systemRequirements.map((req, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg">
                            {req.supported ? (
                              <CheckCircle className="h-5 w-5 text-[#7bc47f]" />
                            ) : (
                              <AlertCircle className="h-5 w-5 text-[#e8262d]" />
                            )}
                            <span className="text-sm">{req.requirement}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="space-y-6">
                  {installationSteps.map((step, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg flex items-center justify-center flex-shrink-0">
                              <step.icon className="h-6 w-6 text-[#f2b33d]" />
                            </div>
                            <div className="flex-grow">
                              <h3 className="font-heading text-[#f4f2ec] font-semibold text-lg mb-2">Step {index + 1}: {step.step}</h3>
                              <p className="text-[#a8a49b] mb-3">{step.description}</p>
                              <div className="space-y-2">
                                <h4 className="font-heading text-[#f4f2ec] font-medium text-sm">Details:</h4>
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

          {/* Troubleshooting Tab */}
          {activeTab === 'troubleshooting' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(32px,4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Troubleshooting Guide</h2>
                
                <div className="space-y-6">
                  {troubleshooting.map((item, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg flex items-center justify-center flex-shrink-0">
                              <item.icon className="h-6 w-6 text-[#f2b33d]" />
                            </div>
                            <div className="flex-grow">
                              <h3 className="font-heading text-[#f4f2ec] font-semibold text-lg mb-2">{item.issue}</h3>
                              <div className="space-y-2">
                                <h4 className="font-heading text-[#f4f2ec] font-medium text-sm">Solutions:</h4>
                                <ul className="space-y-1">
                                  {item.solutions.map((solution, solutionIndex) => (
                                    <li key={solutionIndex} className="flex items-center gap-2 text-sm text-[#a8a49b]">
                                      <CheckCircle className="h-3 w-3 text-[#7bc47f]" />
                                      <span>{solution}</span>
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

                <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-xl mb-4 text-[#f4f2ec]">📞 Support & Community</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-[#a8a49b]">
                        DWMBlurGlass is a free and open-source project. For support, bug reports, or feature requests, 
                        please visit the official repository or community forums.
                      </p>
                      <div className="flex items-center gap-3 p-4 bg-[#1d1d1a]/[0.04] rounded-lg border border-white/[0.13]">
                        <GlobeIcon className="h-5 w-5 text-[#f2b33d]" />
                        <span className="text-[#f2b33d]">Visit the official website for downloads and support</span>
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
