'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Play, Code, Database, Smartphone, Settings, GraduationCap, Rocket, Shield, Trophy, Users, Clock, Navigation, Search, MessageSquare, Download, Star, Heart, Share2, BookmarkPlus, Award, Briefcase, Target, TrendingUp, BookOpen, FileText, Video, Headphones, Globe, Zap, CheckCircle, AlertCircle, Info, Brain, Bot, Send, Package, Layers, Cpu, MousePointer, Palette, Eye, Focus, Database as DatabaseIcon, Globe2, FileCode, Terminal, Braces, Hash, ChevronRight, Sparkles, Wand2, Lock, Bug, QrCode, Map, ShieldCheck, Sword, Crosshair, Key, Fingerprint, AlertTriangle, Cpu as CpuIcon, Network, School, Medal, Crown } from 'lucide-react';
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
    icon: Database,
    title: 'SQL Injection Lab',
    description: 'Interactive lab demonstrating various SQL Injection techniques and mitigation strategies with real-time attack simulation',
    details: [
      'Union-based SQL injection attacks',
      'Boolean-based blind SQL injection',
      'Error-based SQL injection exploitation',
      'Time-based delayed SQL injection',
      'Real-time database response simulation',
      'Attack payload examples and explanations',
      'Defense strategies: input validation, parameterized queries',
      'Web application firewall implementation',
      'Real-world attack case studies',
      'Least privilege principle demonstration'
    ]
  },
  {
    icon: Globe,
    title: 'CORS Misconfiguration Lab',
    description: 'Comprehensive exploration of Cross-Origin Resource Sharing vulnerabilities and attack scenarios',
    details: [
      'Safe vs unsafe CORS configurations',
      'Wildcard CORS policy vulnerabilities',
      'Simple data theft attacks',
      'Stealing data with credentials',
      'Preflight request bypass techniques',
      'Attack scenario simulations',
      'Defense guide with best practices',
      'Real-world breach examples',
      'Implementation examples for Node.js, Nginx, Apache',
      'CORS security checklist'
    ]
  },
  {
    icon: Map,
    title: 'Cybersecurity Roadmap',
    description: 'Comprehensive step-by-step learning path from foundational to advanced cybersecurity topics',
    details: [
      'Web application security fundamentals',
      'Network security protocols and tools',
      'Cryptography basics and advanced concepts',
      'Social engineering techniques and prevention',
      'Penetration testing methodologies',
      'Incident response and forensics',
      'Cloud security best practices',
      'Difficulty level progression system',
      'Prerequisites and skill requirements',
      'Curated learning resources (articles, labs, courses, videos)'
    ]
  },
  {
    icon: Award,
    title: 'Certification System',
    description: 'Attractive and functional certification system with QR verification and shareable credentials',
    details: [
      'QR code verification for authenticity',
      'LinkedIn-friendly shareable certificates',
      'Custom certificate ID generation',
      'Bronze, Silver, Gold achievement levels',
      'Performance-based certification criteria',
      'Professional credential design',
      'Career advancement benefits for learners',
      'Employer verification system',
      'Digital badge integration',
      'Portfolio-ready certification display'
    ]
  },
  {
    icon: ShieldCheck,
    title: 'Additional Security Labs',
    description: 'Extensive suite of interactive labs covering diverse cybersecurity topics and attack vectors',
    details: [
      'Clickjacking attack simulation',
      'Cross-Site Scripting (XSS) exploitation',
      'Command injection vulnerability labs',
      'Phishing simulation and detection',
      'JWT token tampering exercises',
      'Cryptography practical applications',
      'Networking security fundamentals',
      'Programming security basics',
      'Hands-on practice environments',
      'Real-world scenario simulations'
    ]
  }
];

const techStack = [
  { category: 'Framework', technology: 'Next.js' },
  { category: 'Styling', technology: 'Tailwind CSS' },
  { category: 'UI Components', technology: 'shadcn/ui' },
  { category: 'Database & ORM', technology: 'Prisma + SQLite' },
  { category: 'Language', technology: 'TypeScript' },
  { category: 'Build Tooling', technology: 'Vite (Next.js integrated)' },
  { category: 'Deployment', technology: 'Vercel' },
  { category: 'Security', technology: 'Content Security Policy' }
];

const learningPath = [
  {
    level: 'Foundation',
    topics: ['Web App Security Basics', 'Network Security Fundamentals', 'Cryptography Introduction'],
    difficulty: 'Beginner',
    duration: '2-3 months',
    icon: BookOpen
  },
  {
    level: 'Intermediate',
    topics: ['Penetration Testing', 'Social Engineering', 'Incident Response'],
    difficulty: 'Intermediate',
    duration: '4-6 months',
    icon: Shield
  },
  {
    level: 'Advanced',
    topics: ['Cloud Security', 'Advanced Cryptography', 'Security Architecture'],
    difficulty: 'Advanced',
    duration: '6-12 months',
    icon: Crown
  }
];

const certificationLevels = [
  {
    level: 'Bronze',
    requirements: ['Complete foundation labs', 'Basic security concepts', 'Initial assessment'],
    color: 'border border-white/[0.13] bg-white/[0.04] text-[#f2b33d]',
    icon: Medal
  },
  {
    level: 'Silver',
    requirements: ['Intermediate labs completion', 'Practical skills demonstration', 'Security analysis'],
    color: 'border border-white/[0.13] bg-white/[0.04] text-[#a8a49b]',
    icon: Award
  },
  {
    level: 'Gold',
    requirements: ['Advanced mastery', 'Real-world scenarios', 'Expert-level knowledge'],
    color: 'border border-white/[0.13] bg-white/[0.04] text-[#f2b33d]',
    icon: Trophy
  }
];

const projectStructure = `security-labs/
├── src/
│   ├── app/                    # Next.js app router
│   │   ├── home/              # Home page
│   │   ├── labs/              # Security labs
│   │   │   ├── sql-injection/
│   │   │   ├── cors/
│   │   │   ├── xss/
│   │   │   └── more-labs/
│   │   ├── roadmap/           # Learning roadmap
│   │   ├── certification/     # Certification system
│   │   └── dashboard/         # User dashboard
│   ├── components/            # React components
│   │   ├── ui/               # shadcn/ui components
│   │   ├── labs/             # Lab-specific components
│   │   └── common/           # Shared components
│   ├── lib/                   # Utility functions
│   │   ├── prisma.ts         # Prisma client
│   │   ├── auth.ts           # Authentication
│   │   └── security.ts       # Security utilities
│   └── styles/               # Global styles
├── prisma/
│   ├── schema.prisma         # Database schema
│   └── migrations/           # Database migrations
├── public/
│   ├── images/               # Static images
│   └── icons/                # App icons
├── docs/                     # Documentation
├── tests/                    # Test files
├── package.json
├── next.config.js
└── README.md`;

const stats = [
  { label: 'Interactive Labs', value: '10+', icon: Shield },
  { label: 'Learning Levels', value: '3', icon: Trophy },
  { label: 'Certifications', value: '3 Levels', icon: Award },
  { label: 'Security Topics', value: '15+', icon: Lock },
  { label: 'Hands-on Practice', value: '100%', icon: Target },
  { label: 'Career Benefits', value: 'Huge', icon: Briefcase }
];

export default function SecurityLabsPage() {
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

              <p className="preview-label mb-6 text-[#e8262d]">Project — Security Education</p>
              <div className="mb-8 flex flex-wrap items-center gap-2.5">
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Security Education
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Interactive Learning
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Hands-on Labs
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7bc47f]">
                  Live Platform
                </Badge>
              </div>

              <h1 className="mb-6 font-heading text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f4f2ec]">
                Security Labs Web Platform
              </h1>

              <p className="mb-8 max-w-3xl text-xl leading-relaxed text-[#a8a49b]">
                Security Labs is a web-based interactive learning platform designed to teach practical cybersecurity concepts through hands-on labs and curated resources.
              </p>
              <p className="mb-8 max-w-3xl text-lg leading-relaxed text-[#a8a49b]">
                It offers an immersive environment where users can experiment with real-world security vulnerabilities and understand attack and defense techniques.
                The platform features interactive labs, a comprehensive cybersecurity roadmap, and an attractive certification system with QR verification.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <Button
                  size="lg"
                  className="rounded-full bg-[#e8262d] font-mono text-xs uppercase tracking-[0.12em] text-white hover:bg-[#c4141a]"
                  asChild
                >
                  <a
                    href="https://cyber-sec-lab.vercel.app/home"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Shield className="h-4 w-4" />
                    Try Security Labs
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7bc47f]">
                  Live Platform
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
            {['overview', 'features', 'roadmap', 'certification', 'technology'].map((tab) => (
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
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">Platform Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-[#a8a49b] leading-relaxed">
                      Security Labs Web Platform is a comprehensive educational platform designed to bridge the gap between theoretical cybersecurity knowledge
                      and practical, hands-on experience. Built with modern web technologies, the platform provides an interactive environment where learners
                      can safely experiment with real-world security vulnerabilities in a controlled setting.
                    </p>
                    <p className="text-[#a8a49b] leading-relaxed">
                      The platform features a structured learning approach with interactive labs covering SQL injection, CORS misconfigurations, XSS,
                      and many other security topics. Each lab provides detailed explanations, attack simulations, defense strategies, and real-world
                      examples to ensure comprehensive understanding. The certification system offers verifiable credentials that can significantly
                      boost career opportunities in the cybersecurity field.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">🎯 Key Features</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {features.slice(0, 3).map((feature, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[18px] flex items-center justify-center flex-shrink-0">
                            <feature.icon className="h-6 w-6 text-[#e8262d]" />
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
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">Comprehensive Feature Set</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {features.map((feature, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none h-full hover:border-[#f2b33d]/60 transition-all duration-300">
                        <CardHeader>
                          <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[18px] flex items-center justify-center mb-4">
                            <feature.icon className="h-6 w-6 text-[#e8262d]" />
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

          {/* Roadmap Tab */}
          {activeTab === 'roadmap' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">Cybersecurity Learning Roadmap</h2>
                <div className="space-y-6">
                  {learningPath.map((level, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-[18px] flex items-center justify-center flex-shrink-0">
                              <level.icon className="h-6 w-6 text-[#e8262d]" />
                            </div>
                            <div className="flex-grow">
                              <div className="flex items-center gap-3 mb-3">
                                <h3 className="font-heading text-[#f4f2ec] font-semibold text-lg">{level.level}</h3>
                                <Badge variant="secondary" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#a8a49b]">{level.difficulty}</Badge>
                                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#a8a49b]">{level.duration}</Badge>
                              </div>
                              <div className="space-y-2">
                                <h4 className="font-medium">Topics Covered:</h4>
                                <div className="grid md:grid-cols-3 gap-2">
                                  {level.topics.map((topic, topicIndex) => (
                                    <div key={topicIndex} className="flex items-center gap-2 rounded-[18px] border border-white/[0.13] bg-white/[0.04] p-2">
                                      <CheckCircle className="h-4 w-4 text-[#7bc47f]" />
                                      <span className="text-sm">{topic}</span>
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

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">📚 Learning Resources</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <h4 className="font-medium">Content Types</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• Interactive articles and tutorials</li>
                          <li>• Hands-on lab exercises</li>
                          <li>• Video demonstrations</li>
                          <li>• Real-world case studies</li>
                          <li>• Practice quizzes and assessments</li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-medium">Skill Development</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• Practical attack techniques</li>
                          <li>• Defense strategies implementation</li>
                          <li>• Security tool usage</li>
                          <li>• Vulnerability assessment</li>
                          <li>• Security best practices</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          )}

          {/* Certification Tab */}
          {activeTab === 'certification' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">Certification System</h2>

                <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">🏆 Professional Certification Levels</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {certificationLevels.map((cert, index) => (
                        <AnimatedCard key={index} delay={index * 100}>
                          <div className="flex items-start gap-4 rounded-[18px] border border-white/[0.13] bg-white/[0.04] p-4">
                            <div className={`w-12 h-12 ${cert.color} rounded-[18px] flex items-center justify-center flex-shrink-0`}>
                              <cert.icon className="h-6 w-6" />
                            </div>
                            <div className="flex-grow">
                              <h3 className="font-heading text-[#f4f2ec] font-semibold text-lg mb-2">{cert.level} Level</h3>
                              <div className="space-y-2">
                                <h4 className="font-medium text-sm">Requirements:</h4>
                                <ul className="space-y-1">
                                  {cert.requirements.map((req, reqIndex) => (
                                    <li key={reqIndex} className="flex items-center gap-2 text-sm text-[#a8a49b]">
                                      <CheckCircle className="h-3 w-3 text-[#7bc47f]" />
                                      <span>{req}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </AnimatedCard>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">✨ Certification Features</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        <div className="flex items-center gap-3">
                          <QrCode className="h-5 w-5 text-[#f2b33d]" />
                          <span>QR code verification for authenticity</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Share2 className="h-5 w-5 text-[#7bc47f]" />
                          <span>LinkedIn-friendly shareable certificates</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Hash className="h-5 w-5 text-[#f2b33d]" />
                          <span>Custom certificate ID generation</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Briefcase className="h-5 w-5 text-[#f2b33d]" />
                          <span>Huge career benefits for learners</span>
                        </div>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">🎯 Career Advancement</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <p className="text-[#a8a49b]">
                          Professional certifications that significantly boost career opportunities in cybersecurity:
                        </p>
                        <ul className="space-y-2">
                          <li>• Verifiable credentials for employers</li>
                          <li>• Portfolio-ready certification display</li>
                          <li>• Industry-recognized achievement levels</li>
                          <li>• Competitive advantage in job market</li>
                          <li>• Skill validation and proof of expertise</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Technology Tab */}
          {activeTab === 'technology' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(30px,4vw,44px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#f4f2ec]">🛠️ Technology Stack</h2>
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
                    <CardTitle className="font-heading text-[#f4f2ec] text-2xl mb-4">Project Architecture</CardTitle>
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
                      <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">Frontend Architecture</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• Next.js app router for modern routing</li>
                        <li>• TypeScript for type safety</li>
                        <li>• Tailwind CSS for responsive styling</li>
                        <li>• shadcn/ui for accessible components</li>
                        <li>• Vite-powered build optimization</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] rounded-[18px] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-heading text-[#f4f2ec] text-xl mb-4">Backend & Data</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• Prisma ORM for database operations</li>
                        <li>• SQLite for local development</li>
                        <li>• Server-side rendering with Next.js</li>
                        <li>• API routes for lab interactions</li>
                        <li>• Content Security Policy implementation</li>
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
