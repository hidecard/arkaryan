'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ExternalLink, Play, Github, FileText, Monitor, Lock, Printer, ShieldCheck, FileQuestion, FileSpreadsheet, ChevronLeft, DownloadCloud, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { AnimatedSection, AnimatedCard } from '@/components/shared/animated-section';

const features = [
  {
    icon: FileQuestion,
    title: 'Question Display',
    description: 'Fetches and displays questions from a Google Sheet based on Exam ID with real-time data retrieval',
    details: [
      'Dynamic question fetching from Google Sheets API',
      'Exam ID-based question filtering',
      'Real-time data synchronization',
      'Question metadata validation',
      'Error handling for missing questions',
      'Caching for improved performance',
      'Support for multiple question types',
      'Automatic question numbering'
    ]
  },
  {
    icon: FileText,
    title: 'PDF Rendering',
    description: 'Renders all pages of PDF files using pdf.js with comprehensive page navigation and zoom controls',
    details: [
      'Complete PDF rendering with pdf.js library',
      'Multi-page PDF support with navigation',
      'Zoom in/out functionality',
      'Page thumbnail generation',
      'PDF loading progress indicators',
      'Error handling for corrupted PDFs',
      'Responsive PDF viewer design',
      'Touch gesture support for mobile'
    ]
  },
  {
    icon: DownloadCloud,
    title: 'Resource Download',
    description: 'Provides secure download links for resource files with validation and access control',
    details: [
      'Secure resource file downloads',
      'GitHub raw link integration',
      'File validation before download',
      'Download progress tracking',
      'Multiple file format support',
      'Access control and permissions',
      'Download history tracking',
      'Batch download capabilities'
    ]
  },
  {
    icon: ShieldCheck,
    title: 'Security Features',
    description: 'Comprehensive security measures including disabled right-click, text selection, and print/screenshot protection',
    details: [
      'Right-click context menu disabled',
      'Text selection prevention',
      'Print functionality blocked',
      'Screenshot protection alerts',
      'Copy-paste restrictions',
      'Developer tools access control',
      'Content protection mechanisms',
      'Session-based security'
    ]
  },
  {
    icon: ChevronLeft,
    title: 'Navigation System',
    description: 'Intuitive navigation between questions with Previous/Next buttons and progress tracking',
    details: [
      'Previous/Next question navigation',
      'Progress bar for exam completion',
      'Question jump functionality',
      'Bookmark important questions',
      'Navigation history tracking',
      'Keyboard shortcuts support',
      'Mobile-friendly navigation',
      'Auto-save progress'
    ]
  },
  {
    icon: FileSpreadsheet,
    title: 'Google Sheets Integration',
    description: 'Seamless integration with Google Sheets for data management and real-time updates',
    details: [
      'Google Sheets API integration',
      'Real-time data synchronization',
      'Multiple sheet support',
      'Data validation and sanitization',
      'Automatic data refresh',
      'Backup and recovery options',
      'Collaborative editing support',
      'Version control integration'
    ]
  }
];

const systemComponents = [
  {
    title: 'Google Sheets',
    description: 'Stores exam questions and metadata in structured format',
    icon: FileSpreadsheet,
    features: [
      'Questions sheet with exam data',
      'Exams sheet with metadata',
      'Structured data organization',
      'Real-time collaboration',
      'Version history tracking',
      'Data validation rules',
      'Import/export capabilities',
      'Access permission management'
    ]
  },
  {
    title: 'Google Apps Script',
    description: 'Backend API for fetching data from Google Sheets with validation',
    icon: FileText,
    features: [
      'RESTful API endpoints',
      'Data validation and sanitization',
      'Link validation for PDF and resources',
      'Error handling and logging',
      'Rate limiting and security',
      'Authentication and authorization',
      'Caching optimization',
      'API documentation'
    ]
  },
  {
    title: 'Frontend Application',
    description: 'User interface with Bootstrap styling and pdf.js integration',
    icon: Monitor,
    features: [
      'Responsive Bootstrap design',
      'pdf.js PDF rendering',
      'Interactive question display',
      'Navigation controls',
      'Security implementation',
      'Mobile optimization',
      'Accessibility features',
      'Performance optimization'
    ]
  },
  {
    title: 'GitHub Repository',
    description: 'Hosts PDF files and resources with raw link access',
    icon: Github,
    features: [
      'YHA-Center/exam repository',
      'Raw file serving',
      'Version control for resources',
      'Automatic deployment',
      'CDN integration',
      'File organization',
      'Access control',
      'Backup and redundancy'
    ]
  }
];

const techStack = [
  { category: 'Frontend', technology: 'HTML5', purpose: 'Structure and semantic markup' },
  { category: 'Styling', technology: 'Bootstrap', purpose: 'Responsive design and UI components' },
  { category: 'JavaScript', technology: 'Vanilla JS', purpose: 'Core functionality and API calls' },
  { category: 'PDF Rendering', technology: 'pdf.js', purpose: 'PDF display and navigation' },
  { category: 'Backend', technology: 'Google Apps Script', purpose: 'API and data processing' },
  { category: 'Database', technology: 'Google Sheets', purpose: 'Data storage and management' },
  { category: 'File Hosting', technology: 'GitHub', purpose: 'Resource file hosting' },
  { category: 'Security', technology: 'Custom JS', purpose: 'Content protection' }
];

const securityFeatures = [
  {
    title: 'Content Protection',
    description: 'Prevents unauthorized copying and distribution of exam content',
    icon: Lock,
    features: [
      'Right-click context menu disabled',
      'Text selection and copy blocked',
      'Keyboard shortcuts prevented',
      'Drag and drop disabled'
    ]
  },
  {
    title: 'Print Protection',
    description: 'Blocks printing and screenshot capabilities',
    icon: Printer,
    features: [
      'Print dialog blocked',
      'Screenshot prevention',
      'Screen recording detection',
      'Print preview disabled'
    ]
  },
  {
    title: 'Access Control',
    description: 'Manages user access and session security',
    icon: ShieldCheck,
    features: [
      'Session-based authentication',
      'Access timeout management',
      'Activity monitoring',
      'Security event logging'
    ]
  }
];

const stats = [
  { label: 'Data Source', value: 'Google Sheets', icon: FileSpreadsheet },
  { label: 'PDF Engine', value: 'pdf.js', icon: FileText },
  { label: 'Security Level', value: 'High', icon: ShieldCheck },
  { label: 'File Hosting', value: 'GitHub', icon: Github },
  { label: 'Navigation', value: 'Multi-Question', icon: ChevronLeft },
  { label: 'Protection', value: 'Content Lock', icon: Lock }
];

export default function ExamSystemPage() {
  const [activeTab, setActiveTab] = useState('overview');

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
                  Educational Platform
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7bc47f]">
                  Exam System
                </Badge>
                <Badge className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">
                  Secure Content
                </Badge>
              </div>
              
              <p className="preview-label mb-5 text-[#e8262d]">Project — Educational Platform</p>
              <h1 className="mb-6 font-heading text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#f4f2ec]">
                Secure Exam System — Educational Platform
              </h1>
              
              <p className="text-xl text-[#a8a49b] mb-8 max-w-3xl leading-relaxed">
                A robust and secure online examination platform with real-time question management and content protection.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <Button 
                  size="lg" 
                  className="rounded-full bg-[#e8262d] font-mono text-xs uppercase tracking-[0.12em] text-white hover:bg-[#c4141a]"
                  asChild
                >
                  <a 
                    href="https://yha-center.github.io/exam/" 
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
            {['overview', 'features', 'technology', 'architecture', 'security'].map((tab) => (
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
                      The Secure Exam System is a specialized educational platform designed to deliver online examinations with high security and reliability. 
                      It integrates Google Sheets as a dynamic backend for question management and utilizes pdf.js for high-quality document rendering.
                    </p>
                    <p className="text-[#a8a49b] leading-relaxed">
                      The platform is specifically engineered to protect educational content by preventing unauthorized copying, printing, or distribution of exam materials.
                    </p>
                  </CardContent>
                </Card>

                <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardHeader>
                    <CardTitle className="font-heading text-2xl mb-4 text-[#f4f2ec]">Key Objectives</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#7bc47f] mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-heading text-[#f4f2ec] font-medium">Secure Content Delivery</h4>
                            <p className="text-sm text-[#a8a49b]">Protect exam materials from unauthorized access and copying</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#7bc47f] mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-heading text-[#f4f2ec] font-medium">Dynamic Question Management</h4>
                            <p className="text-sm text-[#a8a49b]">Easy updates via Google Sheets without code changes</p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#7bc47f] mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-heading text-[#f4f2ec] font-medium">High-Quality Rendering</h4>
                            <p className="text-sm text-[#a8a49b]">Clear PDF rendering for complex exam documents</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#7bc47f] mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-heading text-[#f4f2ec] font-medium">Mobile Accessibility</h4>
                            <p className="text-sm text-[#a8a49b]">Fully responsive design for students on any device</p>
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
                <h2 className="mb-8 font-heading text-[clamp(32px,4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Core Features</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {features.map((feature, index) => (
                    <AnimatedCard key={index} delay={index * 100}>
                      <Card className="h-full rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none transition-colors hover:border-[#f2b33d]">
                        <CardHeader>
                          <div className={`w-12 h-12 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg flex items-center justify-center mb-4`}>
                            <feature.icon className="h-6 w-6 text-[#f2b33d]" />
                          </div>
                          <CardTitle className="font-heading text-xl text-[#f4f2ec]">{feature.title}</CardTitle>
                          <CardDescription className="text-[#a8a49b]">{feature.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {feature.details.slice(0, 3).map((detail, detailIndex) => (
                              <li key={detailIndex} className="flex items-start gap-2 text-sm">
                                <CheckCircle className="h-4 w-4 text-[#7bc47f] mt-0.5 flex-shrink-0" />
                                <span className="text-[#a8a49b]">{detail}</span>
                              </li>
                            ))}
                            {feature.details.length > 3 && (
                              <li className="text-sm text-[#f2b33d] font-medium">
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
                <h2 className="mb-8 font-heading text-[clamp(32px,4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Technology Stack</h2>
                <Card className="rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none">
                  <CardContent className="pt-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      {techStack.map((item) => (
                        <div key={`${item.category}-${item.technology}`} className="space-y-1">
                          <div className="flex justify-between items-center gap-3">
                            <span className="font-medium">{item.technology}</span>
                            <Badge variant="outline" className="rounded-full border border-white/[0.13] bg-transparent px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2b33d]">{item.category}</Badge>
                          </div>
                          <p className="text-sm text-[#a8a49b]">{item.purpose}</p>
                        </div>
                      ))}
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
                <h2 className="mb-8 font-heading text-[clamp(32px,4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">System Architecture</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {systemComponents.map((component) => (
                    <Card key={component.title} className="h-full rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none transition-colors hover:border-[#f2b33d]">
                      <CardHeader>
                        <div className="w-12 h-12 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg flex items-center justify-center mb-4">
                          <component.icon className="h-6 w-6 text-[#f2b33d]" />
                        </div>
                        <CardTitle className="font-heading text-xl text-[#f4f2ec]">{component.title}</CardTitle>
                        <CardDescription className="text-[#a8a49b]">{component.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {component.features.slice(0, 4).map((feature) => (
                            <li key={feature} className="flex items-start gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-[#7bc47f] mt-0.5 flex-shrink-0" />
                              <span className="text-[#a8a49b]">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <AnimatedSection delay={400}>
              <div className="space-y-8">
                <h2 className="mb-8 font-heading text-[clamp(32px,4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#f4f2ec]">Security</h2>
                <div className="grid md:grid-cols-3 gap-8">
                  {securityFeatures.map((item) => (
                    <Card key={item.title} className="h-full rounded-[18px] border-white/[0.13] bg-[#1d1d1a] text-[#f4f2ec] shadow-none transition-colors hover:border-[#f2b33d]">
                      <CardHeader>
                        <div className="w-12 h-12 border border-white/[0.13] bg-[#1d1d1a]/[0.04] rounded-lg flex items-center justify-center mb-4">
                          <item.icon className="h-6 w-6 text-[#f2b33d]" />
                        </div>
                        <CardTitle className="font-heading text-xl text-[#f4f2ec]">{item.title}</CardTitle>
                        <CardDescription className="text-[#a8a49b]">{item.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {item.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-[#7bc47f] mt-0.5 flex-shrink-0" />
                              <span className="text-[#a8a49b]">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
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
