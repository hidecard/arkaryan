'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ExternalLink, Play, Target, Users, Navigation, MessageSquare, BookOpen, Briefcase, Globe, Zap, CheckCircle, Brain, TrendingUp, FileText } from 'lucide-react';
import Link from 'next/link';
import { AnimatedSection, AnimatedCard } from '@/components/shared/animated-section';

const features = [
  {
    icon: Target,
    title: 'AI Career Assessment & Matching',
    description: 'Interactive form with AI-powered job matching and comprehensive career guides',
    details: [
      'Skills and interests input with suggested tags',
      'AI-generated career guide with match score (0-100%)',
      'Job summary, salary range, and market demand analysis',
      'Required experience level and skill requirements',
      'Soft skills, interview tips, and potential companies',
      'Recommended certifications and mentorship advice',
      'Long-term career goal planning',
      'LocalStorage persistence for returning users'
    ]
  },
  {
    icon: Navigation,
    title: 'Step-by-Step Career Roadmap',
    description: 'AI-generated multi-stage roadmap with detailed learning paths',
    details: [
      'Stage title, description, estimated time, and difficulty levels',
      'Skills and tools to acquire for each stage',
      'Prerequisites, project ideas, and success metrics',
      'Curated learning resources with external links',
      'Copy-to-clipboard support for each stage',
      'Print-friendly styling for offline reference'
    ]
  },
  {
    icon: FileText,
    title: 'AI-Powered Resume Builder',
    description: 'Form-based resume creation with AI suggestions and PDF export',
    details: [
      'Personal info (name, email, phone, location, LinkedIn, GitHub)',
      'Professional summary with AI suggestions',
      'Dynamic skills management with AI recommendations',
      'Experience, education, certifications, projects sections',
      'AI-powered wording suggestions and job-search keywords',
      'PDF export using jsPDF + html2canvas',
      'Auto-save to localStorage'
    ]
  },
  {
    icon: MessageSquare,
    title: 'AI Interview Preparation Coach',
    description: 'Tailored interview questions with AI evaluation and feedback',
    details: [
      '8-10 interview questions tailored to target job',
      'Question categories: Behavioral, Technical, Situational, General',
      'Difficulty levels, tips, and key points for each question',
      'Optional sample answers for reference',
      'User answer submission with AI evaluation',
      'Score (0-100%), feedback, and improvement tips',
      'Suggested best answers for comparison',
      'Progress tracking with answered count and average score'
    ]
  },
  {
    icon: Globe,
    title: 'Myanmar Job Opportunities',
    description: 'AI-powered search for real job openings in Myanmar market',
    details: [
      '5-8 real or representative job openings in Myanmar',
      'Complete job details: title, company, location, salary, type',
      'Full description, requirements, and benefits',
      'Source information and application URLs',
      'Contact information (email/phone)',
      'Match score based on user career guide'
    ]
  },
  {
    icon: BookOpen,
    title: 'Learning Resources Finder',
    description: 'Curated learning resources for each career path',
    details: [
      '6-8 learning resources per career path',
      'Multiple resource types: courses, tutorials, books, videos, certifications, workshops',
      'Complete metadata: platform, duration, level, price, rating, URL',
      'Direct external links for immediate learning access'
    ]
  },
  {
    icon: Users,
    title: 'AI Mentor Chatbot',
    description: 'Floating chat widget for real-time career advice and guidance',
    details: [
      'Floating chat widget (bottom-right) powered by Gemini AI',
      'Real-time career advice, interview tips, and technology guidance',
      'Streaming responses for natural chat experience',
      'Conversation history maintained within session'
    ]
  },
  {
    icon: TrendingUp,
    title: 'Learning Roadmap & Skill Gap Analyzer',
    description: 'Comprehensive skill gap analysis with personalized learning milestones',
    details: [
      'Gap analysis between current skills and target job requirements',
      'Skill gaps grouped by level: Beginner → Intermediate → Advanced',
      'Priority classification: Essential/Recommended/Nice-to-have',
      'Estimated learning time and curated resources',
      'Milestone generation with completion tracking',
      'Visual progress bar and total duration'
    ]
  }
];

const technologies = [
  { name: 'React 19', category: 'Frontend', level: 95 },
  { name: 'TypeScript', category: 'Frontend', level: 90 },
  { name: 'Vite', category: 'Build Tools', level: 85 },
  { name: 'Tailwind CSS', category: 'Styling', level: 95 },
  { name: 'React Router', category: 'Frontend', level: 85 },
  { name: 'jsPDF', category: 'Libraries', level: 80 },
  { name: 'html2canvas', category: 'Libraries', level: 80 },
  { name: 'Puter.js', category: 'AI Integration', level: 90 },
  { name: 'Gemini AI', category: 'AI', level: 95 }
];

const stats = [
  { label: 'AI Features', value: '14+', icon: Zap },
  { label: 'Career Paths', value: '50+', icon: Target },
  { label: 'Learning Resources', value: '1000+', icon: BookOpen },
  { label: 'Interview Questions', value: '500+', icon: MessageSquare },
  { label: 'Job Listings', value: '100+', icon: Briefcase },
  { label: 'User Languages', value: '2', icon: Globe }
];

export default function MMCareerAIPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-[#050B1E] font-sans text-[#F4F7FF]">
      {/* Hero Section */}
      <section className="border-b border-white/[0.13] bg-[#050B1E]">
        <div className="preview-wrap pb-[clamp(48px,7vw,88px)] pt-28">
          <AnimatedSection>
            <div className="mb-8">
              <Link href="/selected-work">
                <Button variant="ghost" className="mb-8 h-auto rounded-none bg-transparent px-0 font-sans text-[11px] uppercase tracking-[0.14em] text-[#9FB0CC] hover:bg-transparent hover:text-[#60A5FA]">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to selected work
                </Button>
              </Link>
              
              <p className="preview-label mb-5 text-[#60A5FA]">Project — AI / Product</p>
              <div className="flex flex-wrap items-center gap-2 mb-8">
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#60A5FA]">
                  AI / Product
                </Badge>
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#60A5FA]">
                  Beta
                </Badge>
                <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#60A5FA]">
                  Myanmar Focus
                </Badge>
              </div>
              
              <h1 className="mb-6 max-w-4xl break-words font-sans text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#F4F7FF]">
                MM Career AI
              </h1>
              
              <p className="mb-6 max-w-3xl text-[17px] leading-[1.75] text-[#9FB0CC] sm:text-xl">
                A career guidance platform for Myanmar professionals with skill assessment, job matching and learning roadmaps.
              </p>
              <p className="mb-8 max-w-3xl text-base leading-[1.75] text-[#9FB0CC] sm:text-lg">
                Career exploration can be difficult when people have skills and interests but lack a clear way to compare possible roles, identify skill gaps, or decide what to learn next. The project focuses on making that guidance accessible in Burmese.
              </p>
              
              <div className="mb-10 flex flex-wrap items-center gap-4">
                <Button 
                  size="lg" 
                  className="h-auto rounded-full bg-[#2563EB] px-6 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#1D4ED8]"
                  asChild
                >
                  <a 
                    href="https://mm-career-ai.vercel.app/" 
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
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className="rounded-3xl border border-white/[0.13] bg-[#0A1633] p-4 text-center transition-colors hover:border-[#60A5FA]"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <stat.icon className="mx-auto mb-2 h-6 w-6 text-[#60A5FA]" />
                  <div className="font-sans text-2xl font-bold tracking-[-0.02em] text-[#F4F7FF]">{stat.value}</div>
                  <div className="mt-1 font-sans text-[10px] uppercase tracking-[0.12em] text-[#9FB0CC]">{stat.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="sticky top-24 z-40 border-b border-white/[0.13] bg-[#050B1E]/90 backdrop-blur">
        <div className="preview-wrap">
          <div className="flex gap-4 overflow-x-auto pr-6 pt-4 sm:gap-8">
            {['overview', 'features', 'technology', 'usage', 'architecture'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap border-b-2 pb-3 font-sans text-[11px] uppercase tracking-[0.14em] transition-colors sm:text-xs ${
                  activeTab === tab
                    ? 'border-[#60A5FA] text-[#60A5FA]'
                    : 'border-transparent text-[#9FB0CC] hover:text-[#F4F7FF]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="bg-[#050B1E] py-[clamp(48px,7vw,88px)]">
        <div className="preview-wrap">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <Card className="rounded-3xl border border-white/[0.13] bg-[#0A1633] text-[#F4F7FF] shadow-none">
                  <CardHeader>
                    <CardTitle className="mb-4 font-sans text-2xl font-bold tracking-[-0.02em] text-[#F4F7FF]">Project Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-[#9FB0CC] leading-relaxed">
                      Career exploration can be difficult when people have skills and interests but lack a clear way to compare possible roles, identify skill gaps, or decide what to learn next. The project focuses on making that guidance accessible in Burmese.
                    </p>
                    <p className="text-[#9FB0CC] leading-relaxed">
                      One guided flow connects a skills-and-interests assessment to an AI-generated career guide, learning roadmap, related job suggestions, interview practice, a resume builder and an AI mentor.
                    </p>
                  </CardContent>
                </Card>

                <Card className="rounded-3xl border border-white/[0.13] bg-[#0A1633] text-[#F4F7FF] shadow-none">
                  <CardHeader>
                    <CardTitle className="mb-4 font-sans text-2xl font-bold tracking-[-0.02em] text-[#F4F7FF]">What it includes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#60A5FA] mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-sans font-bold text-[#F4F7FF]">Skill and interest assessment</h4>
                            <p className="text-sm text-[#9FB0CC]">Suggested tags and personalized career matches</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#60A5FA] mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-sans font-bold text-[#F4F7FF]">Learning roadmaps</h4>
                            <p className="text-sm text-[#9FB0CC]">Multi-stage learning roadmaps, skill-gap analysis and curated learning resources</p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#60A5FA] mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-sans font-bold text-[#F4F7FF]">Jobs, interview practice and resume</h4>
                            <p className="text-sm text-[#9FB0CC]">Myanmar job suggestions, AI interview practice and a resume builder with PDF export</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#60A5FA] mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-sans font-bold text-[#F4F7FF]">Burmese-language AI mentor</h4>
                            <p className="text-sm text-[#9FB0CC]">Career and technology questions answered in Burmese</p>
                          </div>
                        </div>
                      </div>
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
                <h2 className="mb-8 font-sans text-[clamp(30px,4.5vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#F4F7FF]">Core Features</h2>
                <div className="grid gap-5 md:grid-cols-2">
                  {features.map((feature, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="h-full rounded-3xl border border-white/[0.13] bg-[#0A1633] text-[#F4F7FF] shadow-none transition-colors hover:border-[#60A5FA]">
                        <CardHeader>
                          <div className={`w-12 h-12 border border-white/[0.13] bg-white/[0.04] rounded-2xl flex items-center justify-center mb-4`}>
                            <feature.icon className="h-6 w-6 text-[#60A5FA]" />
                          </div>
                          <CardTitle className="font-sans text-xl font-bold tracking-[-0.02em] text-[#F4F7FF]">{feature.title}</CardTitle>
                          <CardDescription className="leading-relaxed text-[#9FB0CC]">{feature.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {feature.details.slice(0, 3).map((detail, detailIndex) => (
                              <li key={detailIndex} className="flex items-start gap-2 text-sm leading-relaxed text-[#9FB0CC]">
                                <CheckCircle className="h-4 w-4 text-[#60A5FA] mt-0.5 flex-shrink-0" />
                                <span className="text-[#9FB0CC]">{detail}</span>
                              </li>
                            ))}
                            {feature.details.length > 3 && (
                              <li className="text-sm text-[#60A5FA] font-medium">
                                +{feature.details.length - 3} more features
                              </li>
                            )}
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
                <h2 className="mb-8 font-sans text-[clamp(30px,4.5vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#F4F7FF]">Technology Stack</h2>
                <Card className="rounded-3xl border border-white/[0.13] bg-[#0A1633] text-[#F4F7FF] shadow-none">
                  <CardContent className="pt-6">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {technologies.map((tech, index) => (
                        <div key={tech.name} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-[#F4F7FF]">{tech.name}</span>
                            <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-2.5 py-1 font-sans text-[10px] uppercase tracking-[0.1em] text-[#9FB0CC]">{tech.category}</Badge>
                          </div>
                          <div className="h-2 w-full rounded-full bg-white/10">
                            <div 
                              className="h-2 rounded-full bg-[#2563EB] transition-all duration-1000 ease-out"
                              style={{ 
                                width: `${tech.level}%`,
                                transitionDelay: `${index * 100}ms`
                              }}
                            ></div>
                          </div>
                          <span className="font-sans text-[11px] tracking-[0.12em] text-[#9FB0CC]">{tech.level}%</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="rounded-3xl border border-white/[0.13] bg-[#0A1633] text-[#F4F7FF] shadow-none">
                  <CardHeader>
                    <CardTitle className="mb-4 font-sans text-2xl font-bold tracking-[-0.02em] text-[#F4F7FF]">AI Integration</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 border border-white/[0.13] bg-white/[0.04] rounded-2xl flex items-center justify-center">
                          <Brain className="h-5 w-5 text-[#60A5FA]" />
                        </div>
                        <div>
                          <h4 className="font-sans font-bold text-[#F4F7FF]">Gemini AI Model</h4>
                          <p className="text-sm text-[#9FB0CC]">gemini-3-flash-preview via Puter.js</p>
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <h5 className="font-sans font-bold text-[#F4F7FF]">AI Capabilities</h5>
                          <ul className="space-y-1 text-sm text-[#9FB0CC]">
                            <li>• Streaming chat responses</li>
                            <li>• JSON-structured responses</li>
                            <li>• Career analysis and matching</li>
                            <li>• Resume suggestions</li>
                            <li>• Interview Q&A generation</li>
                          </ul>
                        </div>
                        <div className="space-y-2">
                          <h5 className="font-sans font-bold text-[#F4F7FF]">Technical Details</h5>
                          <ul className="space-y-1 text-sm text-[#9FB0CC]">
                            <li>• No API key required</li>
                            <li>• Puter.js "User-Pays" model</li>
                            <li>• High-performance inference</li>
                          </ul>
                        </div>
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
                <h2 className="mb-8 font-sans text-[clamp(30px,4.5vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#F4F7FF]">How It Works</h2>
                <p className="text-[#9FB0CC] leading-relaxed">
                  One guided flow connects a skills-and-interests assessment to an
                  AI-generated career guide, learning roadmap, related job
                  suggestions, interview practice, a resume builder and an AI mentor.
                </p>
                <div className="space-y-6">
                  {[
                    {
                      step: '1. Take the assessment',
                      text: 'Enter your skills and interests with suggested tags, and get an AI-generated career guide with a match score, job summary, salary range, market demand, required experience, soft skills, interview tips, potential companies, recommended certifications and mentorship advice. Your guide is kept in localStorage for returning visits.',
                    },
                    {
                      step: '2. Review your career guide and skill gaps',
                      text: 'Compare possible roles, then check the gap analysis between your current skills and the target job requirements — gaps are grouped Beginner to Advanced, classified Essential/Recommended/Nice-to-have, with estimated learning time and milestones.',
                    },
                    {
                      step: '3. Follow the learning roadmap',
                      text: 'Work through the AI-generated multi-stage roadmap: each stage lists skills and tools to acquire, prerequisites, project ideas, success metrics and curated learning resources with external links. Stages can be copied to the clipboard, and the roadmap is print-friendly for offline reference.',
                    },
                    {
                      step: '4. Explore learning resources',
                      text: 'Open the curated resources for your career path — courses, tutorials, books, videos, certifications and workshops, each with platform, duration, level, price, rating and a direct external link.',
                    },
                    {
                      step: '5. Check Myanmar job opportunities',
                      text: 'Browse job openings in the Myanmar market with title, company, location, salary, type, description, requirements, benefits, source and application links, each with a match score based on your career guide.',
                    },
                    {
                      step: '6. Practise interviews',
                      text: 'Answer interview questions tailored to your target job across Behavioral, Technical, Situational and General categories, with difficulty levels, tips and key points. Submit answers for AI evaluation with a score, feedback, improvement tips and a suggested best answer; progress tracks answered count and average score.',
                    },
                    {
                      step: '7. Build your resume',
                      text: 'Fill in personal info, summary, skills, experience, education, certifications and projects, with AI wording suggestions and job-search keywords. Export the result as a PDF (jsPDF + html2canvas); work auto-saves to localStorage.',
                    },
                    {
                      step: '8. Ask the AI mentor',
                      text: 'Use the floating chat widget (bottom-right) for real-time career advice, interview tips and technology guidance in Burmese, with streaming responses and conversation history kept within the session.',
                    },
                  ].map((item) => (
                    <Card key={item.step} className="rounded-3xl border border-white/[0.13] bg-[#0A1633] text-[#F4F7FF] shadow-none">
                      <CardHeader>
                        <CardTitle className="font-sans text-xl font-bold tracking-[-0.02em] text-[#F4F7FF]">{item.step}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-[#9FB0CC] leading-relaxed">{item.text}</p>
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
                <h2 className="mb-8 font-sans text-[clamp(30px,4.5vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#F4F7FF]">Architecture</h2>
                <div className="grid gap-5 md:grid-cols-2">
                  <Card className="rounded-3xl border border-white/[0.13] bg-[#0A1633] text-[#F4F7FF] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-sans text-xl font-bold tracking-[-0.02em] text-[#F4F7FF]">Frontend</CardTitle>
                      <CardDescription className="leading-relaxed text-[#9FB0CC]">Single-page application</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-[#9FB0CC]">
                        <li className="flex items-start gap-2 text-[#9FB0CC]"><CheckCircle className="h-4 w-4 text-[#60A5FA] mt-0.5 flex-shrink-0" /><span>React 19 with TypeScript, built with Vite</span></li>
                        <li className="flex items-start gap-2 text-[#9FB0CC]"><CheckCircle className="h-4 w-4 text-[#60A5FA] mt-0.5 flex-shrink-0" /><span>Tailwind CSS for styling</span></li>
                        <li className="flex items-start gap-2 text-[#9FB0CC]"><CheckCircle className="h-4 w-4 text-[#60A5FA] mt-0.5 flex-shrink-0" /><span>React Router for the guided flow between assessment, roadmap, jobs, interview practice and resume builder</span></li>
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className="rounded-3xl border border-white/[0.13] bg-[#0A1633] text-[#F4F7FF] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-sans text-xl font-bold tracking-[-0.02em] text-[#F4F7FF]">AI Layer</CardTitle>
                      <CardDescription className="leading-relaxed text-[#9FB0CC]">Gemini AI via Puter.js</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-[#9FB0CC]">
                        <li className="flex items-start gap-2 text-[#9FB0CC]"><CheckCircle className="h-4 w-4 text-[#60A5FA] mt-0.5 flex-shrink-0" /><span>gemini-3-flash-preview accessed through Puter.js — no API key required (Puter.js &quot;User-Pays&quot; model)</span></li>
                        <li className="flex items-start gap-2 text-[#9FB0CC]"><CheckCircle className="h-4 w-4 text-[#60A5FA] mt-0.5 flex-shrink-0" /><span>Streaming chat responses for the AI mentor</span></li>
                        <li className="flex items-start gap-2 text-[#9FB0CC]"><CheckCircle className="h-4 w-4 text-[#60A5FA] mt-0.5 flex-shrink-0" /><span>JSON-structured responses for career analysis and matching, resume suggestions and interview Q&amp;A generation</span></li>
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className="rounded-3xl border border-white/[0.13] bg-[#0A1633] text-[#F4F7FF] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-sans text-xl font-bold tracking-[-0.02em] text-[#F4F7FF]">Persistence</CardTitle>
                      <CardDescription className="leading-relaxed text-[#9FB0CC]">Browser-local storage</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-[#9FB0CC]">
                        <li className="flex items-start gap-2 text-[#9FB0CC]"><CheckCircle className="h-4 w-4 text-[#60A5FA] mt-0.5 flex-shrink-0" /><span>Career guide saved in localStorage for returning users</span></li>
                        <li className="flex items-start gap-2 text-[#9FB0CC]"><CheckCircle className="h-4 w-4 text-[#60A5FA] mt-0.5 flex-shrink-0" /><span>Resume builder auto-saves to localStorage</span></li>
                        <li className="flex items-start gap-2 text-[#9FB0CC]"><CheckCircle className="h-4 w-4 text-[#60A5FA] mt-0.5 flex-shrink-0" /><span>Mentor conversation history maintained within the session</span></li>
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className="rounded-3xl border border-white/[0.13] bg-[#0A1633] text-[#F4F7FF] shadow-none">
                    <CardHeader>
                      <CardTitle className="font-sans text-xl font-bold tracking-[-0.02em] text-[#F4F7FF]">Export</CardTitle>
                      <CardDescription className="leading-relaxed text-[#9FB0CC]">Offline copies of your results</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-[#9FB0CC]">
                        <li className="flex items-start gap-2 text-[#9FB0CC]"><CheckCircle className="h-4 w-4 text-[#60A5FA] mt-0.5 flex-shrink-0" /><span>Resume PDF export using jsPDF + html2canvas</span></li>
                        <li className="flex items-start gap-2 text-[#9FB0CC]"><CheckCircle className="h-4 w-4 text-[#60A5FA] mt-0.5 flex-shrink-0" /><span>Roadmap stages support copy-to-clipboard</span></li>
                        <li className="flex items-start gap-2 text-[#9FB0CC]"><CheckCircle className="h-4 w-4 text-[#60A5FA] mt-0.5 flex-shrink-0" /><span>Print-friendly roadmap styling for offline reference</span></li>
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
