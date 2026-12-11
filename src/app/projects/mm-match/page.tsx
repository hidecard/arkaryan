'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Play, Code, Database, Smartphone, Settings, GraduationCap, Rocket, Shield, Trophy, Users, Clock, Navigation, Search, MessageSquare, Download, Star, Heart, Share2, BookmarkPlus, Award, Briefcase, Target, TrendingUp, BookOpen, FileText, Video, Headphones, Globe, Zap, CheckCircle, AlertCircle, Info, Brain, Bot, Send, Heart as HeartIcon, User, MapPin, Image as ImageIcon, Edit, Settings2, HelpCircle, ChevronRight, UserCheck, UserPlus, Sparkles, Flame, Lock } from 'lucide-react';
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
    icon: UserPlus,
    title: 'Step-by-step Registration',
    description: 'Comprehensive user onboarding with 7-step registration process collecting all essential profile information',
    details: [
      'Nickname collection for display name',
      'Age verification with numeric input',
      'Location/address for geographic matching',
      'Photo upload with Telegram photo_id optimization',
      'Bio section for personal description',
      'Gender selection (Male/Female)',
      'Preference settings for matching targets'
    ]
  },
  {
    icon: HeartIcon,
    title: 'Discovery System',
    description: 'Tinder-style swipe interface with intuitive "Next" and "Like" buttons for profile browsing',
    details: [
      'Swipe right for Like, swipe left for Next',
      'Gender-based profile filtering',
      'Smooth card-based interface',
      'Instant feedback on interactions',
      'Profile preview with key information',
      'Photo-centric display design',
      'Quick decision-making interface',
      'Unlimited browsing capability'
    ]
  },
  {
    icon: UserCheck,
    title: 'Gender-based Matching',
    description: 'Smart matching system where Male users see Female profiles and Female users see Male profiles',
    details: [
      'Male users see Female profiles only',
      'Female users see Male profiles only',
      'Automatic gender filtering',
      'Privacy-focused matching system',
      'Clear preference settings',
      'Respectful user experience',
      'Safe dating environment',
      'Reduced unwanted interactions'
    ]
  },
  {
    icon: Sparkles,
    title: 'Match Notification',
    description: 'Instant notification system when two users mutually like each other with username revelation',
    details: [
      'Real-time match detection',
      'Instant notification delivery',
      'Username revelation system',
      'Direct chat initiation links',
      'Celebration messages for matches',
      'Match statistics tracking',
      'Success rate monitoring',
      'Encouraging user feedback'
    ]
  },
  {
    icon: Edit,
    title: 'Profile Editing',
    description: 'Complete profile management system allowing users to update any information anytime',
    details: [
      'Edit nickname, age, location anytime',
      'Update profile photo easily',
      'Modify bio description',
      'Change gender preferences',
      'Update looking for settings',
      'Real-time profile updates',
      'Data validation on edits',
      'Profile completion tracking'
    ]
  },
  {
    icon: Bot,
    title: 'Smart UI & Commands',
    description: 'Intelligent button-based interactions with pinned commands for seamless user experience',
    details: [
      'Button-based navigation',
      'Pinned command menu (/find, /edit, /help)',
      'Intuitive user interface',
      'Quick access to all features',
      'Help system integration',
      'User-friendly command structure',
      'Consistent interaction patterns',
      'Reduced learning curve'
    ]
  },
  {
    icon: Rocket,
    title: 'Scalable Architecture',
    description: 'Optimized for 100,000+ users with serverless architecture and edge database deployment',
    details: [
      'Vercel serverless functions',
      'Turso edge database distribution',
      'Auto-scaling capabilities',
      'Global CDN deployment',
      'Load balancing optimization',
      'Performance monitoring',
      'Resource usage optimization',
      'Cost-effective scaling'
    ]
  },
  {
    icon: Shield,
    title: 'Zero Storage Cost',
    description: 'Efficient system using Telegram photo_id instead of storing images, reducing infrastructure costs',
    details: [
      'Telegram photo_id utilization',
      'No image storage costs',
      'Efficient resource usage',
      'Fast image loading',
      'Reduced bandwidth usage',
      'Optimized performance',
      'Cost-effective architecture',
      'Sustainable scaling model'
    ]
  }
];

const techStack = [
  { category: 'Backend Runtime', technology: 'Node.js' },
  { category: 'Bot Framework', technology: 'Telegraf' },
  { category: 'Language', technology: 'JavaScript (ES Modules)' },
  { category: 'Database', technology: 'Turso (SQLite-compatible)' },
  { category: 'Database Driver', technology: 'LibSQL Client' },
  { category: 'Deployment', technology: 'Vercel' },
  { category: 'Functions', technology: 'Vercel Functions' },
  { category: 'API', technology: 'Telegram Bot API' },
  { category: 'Integration', technology: 'Webhook Integration' }
];

const commands = [
  {
    command: '/start',
    description: 'Begin registration process',
    usage: 'New users',
    icon: UserPlus
  },
  {
    command: '/find',
    description: 'Discover and browse profiles',
    usage: 'Registered users',
    icon: Search
  },
  {
    command: '/edit',
    description: 'Update profile information',
    usage: 'Registered users',
    icon: Edit
  },
  {
    command: '/update',
    description: 'Change gender preferences',
    usage: 'Registered users',
    icon: Settings2
  },
  {
    command: '/help',
    description: 'Show user guide and commands',
    usage: 'All users',
    icon: HelpCircle
  }
];

const securityFeatures = [
  {
    title: 'Input Validation',
    description: 'All user inputs are validated for security and data integrity',
    icon: Shield
  },
  {
    title: 'SQL Injection Protection',
    description: 'Parameterized queries prevent SQL injection attacks',
    icon: Database
  },
  {
    title: 'Webhook Security',
    description: 'Telegram webhook verification ensures secure communication',
    icon: Bot
  },
  {
    title: 'Data Privacy',
    description: 'Minimal data collection with privacy-focused design',
    icon: Lock
  }
];

const projectStructure = `mm-match/
├── api/
│   ├── bot.js              # Main Telegram bot logic
│   ├── handlers/           # Command handlers
│   ├── middleware/         # Security and validation
│   └── utils/              # Helper functions
├── lib/
│   ├── database.js         # Turso database connection
│   ├── telegram.js         # Telegram API utilities
│   └── validation.js       # Input validation
├── public/
│   └── index.html          # Landing page
├── vercel.json             # Vercel configuration
├── package.json            # Dependencies
└── README.md`;

const stats = [
  { label: 'User Capacity', value: '100K+', icon: Users },
  { label: 'Bot Commands', value: '5', icon: Bot },
  { label: 'Registration Steps', value: '7', icon: ChevronRight },
  { label: 'Database', value: 'Turso', icon: Database },
  { label: 'Platform', value: 'Telegram', icon: Send },
  { label: 'Deployment', value: 'Vercel', icon: Rocket }
];

export default function MMMatchPage() {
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
              
              <p className="preview-label mb-5 text-[#e8262d]">Project — Telegram Bot</p>
              <div className="flex flex-wrap items-center gap-2 mb-8">
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f2b33d]">
                  Telegram Bot
                </Badge>
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f2b33d]">
                  Dating Platform
                </Badge>
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f2b33d]">
                  Live Bot
                </Badge>
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7bc47f]">
                  Scalable
                </Badge>
              </div>
              
              <h1 className="mb-6 max-w-4xl break-words font-heading text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f4f2ec]">
                MM Match - Tinder-style Dating Bot
              </h1>
              
              <p className="mb-6 max-w-3xl text-[17px] leading-[1.75] text-[#a8a49b] sm:text-xl">
                A complete Telegram dating bot with swipe functionality, built with Vercel and Turso for scalable performance supporting up to 100,000 users.
              </p>
              <p className="mb-8 max-w-3xl text-base leading-[1.75] text-[#a8a49b] sm:text-lg">
                🤖 <strong>Bot Information:</strong> MM Match (@mmcupid_bot) - Tinder-style dating bot with comprehensive features including step-by-step registration, 
                gender-based matching, real-time notifications, and scalable architecture designed for high-volume usage.
              </p>
              
              <div className="mb-10 flex flex-wrap items-center gap-4">
                <Button 
                  size="lg" 
                  className="h-auto rounded-full bg-[#e8262d] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#c4141a]"
                  asChild
                >
                  <a 
                    href="https://t.me/mmcupid_bot" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Send className="h-4 w-4" />
                    Try Bot on Telegram
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7bc47f]">
                  @mmcupid_bot
                </Badge>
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
            {['overview', 'features', 'technology', 'commands', 'security'].map((tab) => (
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
                      MM Match is a comprehensive Telegram dating bot that brings Tinder-style swipe functionality to the Telegram platform. 
                      Built with modern serverless architecture and edge database technology, the bot is designed to scale up to 100,000 users 
                      while maintaining excellent performance and zero storage costs for images.
                    </p>
                    <p className="text-[#a8a49b] leading-relaxed">
                      The bot features a complete user journey from registration to matching, with intelligent gender-based filtering, 
                      real-time notifications, and a user-friendly interface that leverages Telegram's native capabilities. 
                      The architecture ensures high availability, low latency, and cost-effective scaling for large user bases.
                    </p>
                  </CardContent>
                </Card>

                <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="mb-4 font-heading text-2xl font-bold tracking-[-0.02em] text-[#f4f2ec]">🎯 Key Features</CardTitle>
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
                <h2 className="mb-8 font-heading text-[clamp(30px,4.5vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Detailed Features</h2>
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

          {/* Technology Tab */}
          {activeTab === 'technology' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4.5vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">🛠️ Tech Stack</h2>
                <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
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

                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                    <CardHeader>
                      <CardTitle className="mb-4 font-heading text-xl font-bold tracking-[-0.02em] text-[#f4f2ec]">Backend Architecture</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm leading-relaxed text-[#a8a49b]">
                        <li>• Node.js runtime environment</li>
                        <li>• Telegraf Telegram bot framework</li>
                        <li>• Modern JavaScript ES modules</li>
                        <li>• Vercel serverless functions</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                    <CardHeader>
                      <CardTitle className="mb-4 font-heading text-xl font-bold tracking-[-0.02em] text-[#f4f2ec]">Database & Deployment</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm leading-relaxed text-[#a8a49b]">
                        <li>• Turso edge database (SQLite-compatible)</li>
                        <li>• LibSQL official database driver</li>
                        <li>• Global CDN distribution</li>
                        <li>• Webhook-based real-time communication</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Commands Tab */}
          {activeTab === 'commands' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4.5vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">🎯 Bot Commands Reference</h2>
                <div className="space-y-4">
                  {commands.map((cmd, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[14px] flex items-center justify-center flex-shrink-0">
                              <cmd.icon className="h-6 w-6 text-[#f2b33d]" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <Badge variant="outline" className="rounded-[8px] border border-white/[0.13] bg-[#101010] px-2.5 py-1 font-mono text-[11px] text-[#f2b33d]">{cmd.command}</Badge>
                                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#a8a49b]">{cmd.usage}</Badge>
                              </div>
                              <p className="text-[#a8a49b]">{cmd.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </AnimatedCard>
                  ))}
                </div>

                <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="mb-4 font-heading text-2xl font-bold tracking-[-0.02em] text-[#f4f2ec]">📱 User Interface & Experience</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h3 className="mb-3 font-heading text-xl font-bold text-[#f4f2ec]">Welcome Screen</h3>
                        <div className="overflow-x-auto rounded-[14px] border border-white/[0.13] bg-[#101010] p-4 font-mono text-[13px] leading-relaxed text-[#f4f2ec]">
                          🎉 MM Match မှ ကြိုဆိုပါတယ်!<br/>
                          💕 Tinder-style Dating Bot<br/>
                          အရင်းအမြစ်လွယ်ကူတဲ့ ရည်းစားရှာဖွေရေး ဘော့
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="mb-3 font-heading text-xl font-bold text-[#f4f2ec]">Registration Process</h3>
                        <div className="space-y-2 text-sm text-[#a8a49b]">
                          <div>📋 မှတ်ပုံတင်လုပ်ရန် အဆင့်များ:</div>
                          <div>1️⃣ နာမည် (Nickname)</div>
                          <div>2️⃣ အသက် (Age)</div>
                          <div>3️⃣ နေရပ် (Address)</div>
                          <div>4️⃣ ပုံ (Photo)</div>
                          <div>5️⃣ ကိုယ်ရေးတင်ပြ (Bio)</div>
                          <div>6️⃣ လိင် (Gender)</div>
                          <div>7️⃣ ရှာနေသောလိင် (Looking For)</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4.5vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">🔒 Security Features</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {securityFeatures.map((feature, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[14px] flex items-center justify-center flex-shrink-0">
                              <feature.icon className="h-6 w-6 text-[#f2b33d]" />
                            </div>
                            <div>
                              <h3 className="mb-2 font-heading font-bold text-[#f4f2ec]">{feature.title}</h3>
                              <p className="text-[#a8a49b] text-sm">{feature.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </AnimatedCard>
                  ))}
                </div>

                <Card className="rounded-[18px] border border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="mb-4 font-heading text-2xl font-bold tracking-[-0.02em] text-[#f4f2ec]">🌟 Key Benefits</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <h4 className="font-heading font-bold text-[#f4f2ec]">For Users</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• Easy to Use: Simple button-based interface</li>
                          <li>• Safe & Secure: Privacy-focused matching</li>
                          <li>• Real-time: Instant notifications</li>
                          <li>• Free to Use: No charges for basic features</li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-heading font-bold text-[#f4f2ec]">For Developers</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• Scalable: Handles 100,000+ users</li>
                          <li>• Low Cost: Minimal infrastructure costs</li>
                          <li>• Modern Tech: Latest JavaScript and serverless</li>
                          <li>• Well Documented: Complete setup guides</li>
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
