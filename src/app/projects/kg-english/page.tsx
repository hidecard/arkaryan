'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Play, Code, Database, Smartphone, Settings, GraduationCap, Rocket, Shield, Trophy, Users, Clock, Navigation, Search, MessageSquare, Download, Star, Heart, Share2, BookmarkPlus, Award, Briefcase, Target, TrendingUp, BookOpen, FileText, Video, Headphones, Globe, Zap, CheckCircle, AlertCircle, Info, Brain, Volume2, Mic, Gamepad2, Trophy as TrophyIcon, Sparkles } from 'lucide-react';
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
    icon: BookOpen,
    title: 'Interactive Learning Modules',
    description: 'Comprehensive English learning modules with gamified experiences and interactive exercises',
    details: [
      'Alphabet learning with phonics and pronunciation',
      'Vocabulary building with visual aids and audio',
      'Grammar lessons with interactive exercises',
      'Reading comprehension with stories and articles',
      'Writing practice with guided exercises',
      'Speaking practice with pronunciation feedback',
      'Listening skills development with audio content',
      'Progress tracking with detailed analytics'
    ]
  },
  {
    icon: Gamepad2,
    title: 'Gamified Learning Experience',
    description: 'Engaging games and challenges that make learning English fun and effective',
    details: [
      'Word matching games with visual feedback',
      'Spelling bee competitions with difficulty levels',
      'Grammar racing games with time challenges',
      'Vocabulary puzzles and crosswords',
      'Story completion games with creative writing',
      'Role-playing scenarios for conversation practice',
      'Achievement system with badges and rewards',
      'Leaderboard for competitive learning'
    ]
  },
  {
    icon: Volume2,
    title: 'Audio-Visual Learning',
    description: 'Rich multimedia content including audio pronunciations and visual learning aids',
    details: [
      'Native speaker audio recordings',
      'Pronunciation practice with speech recognition',
      'Video lessons with animations and graphics',
      'Interactive flashcards with audio support',
      'Sing-along songs for vocabulary building',
      'Visual stories with text highlighting',
      'Audio books with comprehension questions',
      'Pronunciation guides with mouth movement videos'
    ]
  },
  {
    icon: TrophyIcon,
    title: 'Progress Tracking & Rewards',
    description: 'Comprehensive progress monitoring with achievement system and parental controls',
    details: [
      'Individual progress dashboards',
      'Skill assessment tests and quizzes',
      'Daily and weekly learning goals',
      'Achievement badges and certificates',
      'Parent dashboard for monitoring',
      'Performance analytics and reports',
      'Personalized learning recommendations',
      'Study streaks and motivation systems'
    ]
  },
  {
    icon: Users,
    title: 'Multi-User Support',
    description: 'Support for multiple learners with personalized profiles and learning paths',
    details: [
      'Individual user profiles and settings',
      'Age-appropriate content filtering',
      'Personalized learning paths',
      'Different difficulty levels',
      'Separate progress tracking per user',
      'Customizable learning schedules',
      'Peer learning and collaboration features',
      'Family sharing capabilities'
    ]
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Design',
    description: 'Optimized for mobile devices with touch-friendly interface and offline capabilities',
    details: [
      'Responsive design for all screen sizes',
      'Touch-optimized interactions',
      'Offline mode for learning without internet',
      'Push notifications for learning reminders',
      'Gesture-based navigation',
      'Adaptive UI for different age groups',
      'Battery-optimized performance',
      'Quick access to favorite lessons'
    ]
  }
];

const techStack = [
  { category: 'Development Framework', technology: 'Flutter & Dart' },
  { category: 'UI/UX Design', technology: 'Material Design Components' },
  { category: 'Audio Processing', technology: 'Flutter Audio Plugins' },
  { category: 'Animation', technology: 'Lottie & Flutter Animations' },
  { category: 'Data Storage', technology: 'SQLite & Hive' },
  { category: 'State Management', technology: 'Provider & BLoC Pattern' },
  { category: 'Networking', technology: 'HTTP & REST APIs' },
  { category: 'Analytics', technology: 'Firebase Analytics' },
  { category: 'Push Notifications', technology: 'Firebase Cloud Messaging' },
  { category: 'Testing', technology: 'Flutter Test & Integration Tests' }
];

const learningModules = [
  {
    level: 'Beginner',
    modules: [
      'Alphabet & Phonics',
      'Basic Vocabulary (Colors, Numbers, Animals)',
      'Simple Sentences & Greetings',
      'Common Objects & Actions',
      'Family & Friends',
      'Food & Drinks',
      'Daily Routines',
      'Basic Questions & Answers'
    ]
  },
  {
    level: 'Intermediate',
    modules: [
      'Grammar Fundamentals',
      'Verb Tenses & Conjugations',
      'Sentence Structure & Composition',
      'Reading Comprehension',
      'Writing Skills Development',
      'Conversation Practice',
      'Idioms & Expressions',
      'Cultural Context & Usage'
    ]
  },
  {
    level: 'Advanced',
    modules: [
      'Complex Grammar Structures',
      'Academic Writing',
      'Business English',
      'Literature Analysis',
      'Public Speaking',
      'Debate & Discussion',
      'Creative Writing',
      'Professional Communication'
    ]
  }
];

const projectStructure = `kg-english/
├── lib/
│   ├── screens/           # App screens and pages
│   ├── widgets/           # Reusable UI components
│   ├── models/            # Data models and classes
│   ├── services/          # Business logic and APIs
│   ├── utils/             # Utility functions
│   └── constants/        # App constants and assets
├── assets/
│   ├── images/           # App images and icons
│   ├── audio/             # Audio files for lessons
│   ├── animations/        # Lottie animation files
│   └── fonts/             # Custom fonts
├── test/                 # Unit and integration tests
├── android/              # Android-specific code
├── ios/                  # iOS-specific code
├── pubspec.yaml          # Flutter dependencies
└── README.md`;

const stats = [
  { label: 'Learning Modules', value: '50+', icon: BookOpen },
  { label: 'Interactive Games', value: '30+', icon: Gamepad2 },
  { label: 'Audio Lessons', value: '100+', icon: Volume2 },
  { label: 'Achievement Badges', value: '25+', icon: TrophyIcon },
  { label: 'User Levels', value: '3', icon: TrendingUp },
  { label: 'Languages', value: '2', icon: Globe }
];

export default function KGEnglishPage() {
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
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7bc47f]">
                  Educational App
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Mobile First
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Gamified Learning
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Not on Play Store
                </Badge>
              </div>
              
              <p className="preview-label mb-5 text-[#e8262d]">Project — Educational App</p>
              <h1 className="mb-6 font-heading text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f4f2ec]">
                KG English
              </h1>
              
              <p className="text-xl text-[#a8a49b] mb-8 max-w-3xl leading-relaxed">
                Interactive educational mobile application designed to enhance English language learning for young students through gamified experiences.
              </p>
              <p className="text-lg text-[#a8a49b] mb-8 max-w-3xl leading-relaxed">
                Comprehensive English learning platform with interactive modules, audio-visual content, and progress tracking designed specifically for young learners. 
                Features gamified experiences, multi-user support, and offline capabilities for effective language acquisition.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <Button 
                  size="lg" 
                  className="rounded-full bg-[#e8262d] font-mono text-xs uppercase tracking-[0.12em] text-white hover:bg-[#c4141a]"
                  disabled
                >
                  <Play className="h-4 w-4 mr-2" />
                  Not Available on Play Store
                </Button>
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Development Version Only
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
                  <stat.icon className="h-6 w-6 mx-auto mb-2 text-[#7bc47f]" />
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
            {['overview', 'features', 'technology', 'curriculum', 'architecture'].map((tab) => (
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
                      KG English is a comprehensive mobile educational application designed specifically for young learners to master English language skills. 
                      The application combines proven educational methodologies with modern mobile technology to create an engaging and effective learning environment.
                    </p>
                    <p className="text-[#a8a49b] leading-relaxed">
                      Built with Flutter for cross-platform compatibility, the app features a child-friendly interface, gamified learning experiences, 
                      and comprehensive progress tracking. While not currently available on the Play Store, the development version showcases 
                      advanced features in educational technology and mobile learning design.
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
                          <div className={`w-12 h-12 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg flex items-center justify-center flex-shrink-0`}>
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
                <h2 className="mb-8 font-heading text-[clamp(32px,4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Detailed Features</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {features.map((feature, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="h-full rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none transition-colors hover:border-[#f2b33d]">
                        <CardHeader>
                          <div className={`w-12 h-12 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg flex items-center justify-center mb-4`}>
                            <feature.icon className="h-6 w-6 text-[#7bc47f]" />
                          </div>
                          <CardTitle className="font-heading text-xl text-[#f4f2ec]">{feature.title}</CardTitle>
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

          {/* Technology Tab */}
          {activeTab === 'technology' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(32px,4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">🚀 Technology Stack</h2>
                <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      {techStack.map((item, index) => (
                        <div key={index} className="flex justify-between items-center p-3 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-[#7bc47f] rounded-full"></div>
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
                    <CardTitle className="font-heading text-2xl mb-4 text-[#f4f2ec]">Technical Highlights</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <h4 className="font-heading text-[#f4f2ec] font-medium">Mobile Development</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• Flutter & Dart for cross-platform development</li>
                          <li>• Material Design components for UI</li>
                          <li>• Provider & BLoC for state management</li>
                          <li>• SQLite & Hive for local data storage</li>
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <h4 className="font-heading text-[#f4f2ec] font-medium">Educational Features</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• Audio plugins for pronunciation practice</li>
                          <li>• Lottie animations for engagement</li>
                          <li>• Firebase Analytics for progress tracking</li>
                          <li>• Push notifications for learning reminders</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          )}

          {/* Curriculum Tab */}
          {activeTab === 'curriculum' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(32px,4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">📚 Learning Curriculum</h2>
                <div className="space-y-8">
                  {learningModules.map((level, index) => (
                    <Card key={index} className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                      <CardHeader>
                        <CardTitle className="font-heading text-xl mb-2 text-[#f4f2ec]">{level.level} Level</CardTitle>
                        <CardDescription className="text-[#a8a49b]">Comprehensive modules for {level.level.toLowerCase()} learners</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 gap-4">
                          {level.modules.map((module, moduleIndex) => (
                            <div key={moduleIndex} className="flex items-center gap-3 p-3 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg">
                              <BookOpen className="h-5 w-5 text-[#7bc47f]" />
                              <span className="text-sm font-medium">{module}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Architecture Tab */}
          {activeTab === 'architecture' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(32px,4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">🏗️ Project Architecture</h2>
                <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-2xl mb-4 text-[#f4f2ec]">File Organization</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="border border-white/[0.13] bg-[#101010] text-[#f4f2ec] p-4 rounded-lg font-mono text-sm overflow-x-auto">
                      <pre>{projectStructure}</pre>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-heading text-xl mb-4 text-[#f4f2ec]">Key Components</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• <strong>Screens</strong> - App screens and navigation</li>
                        <li>• <strong>Widgets</strong> - Reusable UI components</li>
                        <li>• <strong>Models</strong> - Data models and entities</li>
                        <li>• <strong>Services</strong> - Business logic and APIs</li>
                        <li>• <strong>Utils</strong> - Helper functions</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-heading text-xl mb-4 text-[#f4f2ec]">Assets & Resources</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• <strong>Images</strong> - App icons and illustrations</li>
                        <li>• <strong>Audio</strong> - Lesson audio files</li>
                        <li>• <strong>Animations</strong> - Lottie animation files</li>
                        <li>• <strong>Fonts</strong> - Custom typography</li>
                        <li>• <strong>Tests</strong> - Unit and integration tests</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-2xl mb-4 text-[#f4f2ec]">📱 Development Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                          Development Version
                        </Badge>
                        <span className="text-[#a8a49b]">Not available on Play Store</span>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-heading text-[#f4f2ec] font-medium">Current Status</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• Core features implemented and tested</li>
                          <li>• UI/UX design completed</li>
                          <li>• Audio and video content integrated</li>
                          <li>• Progress tracking system functional</li>
                          <li>• Multi-user support implemented</li>
                          <li>• Offline capabilities developed</li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-heading text-[#f4f2ec] font-medium">Future Plans</h4>
                        <ul className="space-y-1 text-sm text-[#a8a49b]">
                          <li>• Play Store submission preparation</li>
                          <li>• Additional learning modules</li>
                          <li>• Advanced AI features</li>
                          <li>• Multi-language support expansion</li>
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
