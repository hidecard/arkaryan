'use client';
import { AnimatedSection, AnimatedCard } from '@/hooks/use-animations';


import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';

// Helper function to get detail path
const getDetailPath = (title: string) => {
  switch(title) {
    case 'YBS AI': return '/projects/ybs-ai';
    case 'MM Match': return '/projects/mm-match';
    case 'CSS-Labs Playground': return '/projects/css-labs';
    case 'Security Labs': return '/projects/security-labs';
    case 'OneKit Library': return '/projects/onekit';
    case 'MM Career AI': return '/projects/mm-career-ai';
    case 'KG English App': return '/projects/kg-english';
    case 'Solo VPN': return '/projects/solo-vpn';
    default: return '#';
  }
};

// Projects data — synced to the live site (arkaryan.net) 2026-12-11.
// Order, titles, descriptions, categories, statuses, roles, periods,
// technologies and links match the live Selected Work section.
const projects = [
{
    title: 'AtuThin',
    description: 'A Myanmar-language learning platform for programming and technology — 347 courses and 37,680 lessons with diagrams, quizzes and code examples, including GED and Myanmar Grade 12 courses.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    category: 'Education',
    status: 'Active',
    role: 'Founder & Creator',
    period: 'Present',
    featured: true,
    liveDemo: 'https://www.atuthin.com/',
    detailedDescription: `AtuThin
A Myanmar-language learning platform for programming and technology — 347 courses and 37,680 lessons with diagrams, quizzes and code examples, including GED and Myanmar Grade 12 courses. Built with React 19 and Vite as a static site, with Google sign-in via Firebase and a Flutter app.

Role: Founder & Creator. Status: Active.
Live: https://www.atuthin.com/`
  },
{
    title: 'ZAP Lang',
    description: 'A fast, expressive programming language and developer tool with a Rust runtime, dynamic typing and a self-hosting compiler toolchain.',
    technologies: ['Rust', 'Compiler', 'CLI', 'TypeScript'],
    category: 'Developer tools',
    status: 'Active',
    role: 'Creator & Lead Developer',
    period: '2024–Present',
    featured: true,
    liveDemo: 'https://zap-lang.hidecard1500.workers.dev',
    source: 'https://github.com/hidecard/zap',
    detailedDescription: `ZAP Lang
A fast, expressive programming language and developer tool with a Rust runtime, dynamic typing and a self-hosting compiler toolchain.

Role: Creator & Lead Developer, 2024–Present. Status: Active.
Live: https://zap-lang.hidecard1500.workers.dev
Source: https://github.com/hidecard/zap
Also published on the VS Code Marketplace.`
  },
{
    title: 'CortexEnv',
    description: 'A secure execution sandbox and Rust workspace for AI-generated code featuring Wasmtime WASM isolation and resource limits.',
    technologies: ['Rust', 'Wasmtime', 'WebAssembly', 'Security'],
    category: 'Security / AI',
    status: 'Open source',
    role: 'Creator',
    period: '2024–Present',
    featured: true,
    source: 'https://github.com/hidecard/CortexEnv',
    detailedDescription: `CortexEnv
A secure execution sandbox and Rust workspace for AI-generated code featuring Wasmtime WASM isolation and resource limits.

Role: Creator, 2024–Present. Status: Open source.
Source: https://github.com/hidecard/CortexEnv`
  },
{
    title: 'YBS AI',
    description: 'An intelligent bus route guide for Yangon with offline functionality, NFC card reading, BFS routing and Burmese voice alerts.',
    technologies: ['Flutter', 'Dart', 'Gemini AI', 'SQLite'],
    category: 'AI / Product',
    status: 'Play Store',
    role: 'Founder',
    period: '2023–Present',
    featured: true,
    liveDemo: 'https://play.google.com/store/apps/details?id=net.arkaryan.ybs_ai',
    source: 'https://github.com/hidecard/YBS-AI-App',
    detailedDescription: `YBS AI
An intelligent bus route guide for Yangon with offline functionality, NFC card reading, BFS routing and Burmese voice alerts.

Role: Founder, 2023–Present. Status: Play Store.
Live: Google Play (net.arkaryan.ybs_ai)
Source: https://github.com/hidecard/YBS-AI-App
Route data: https://github.com/hidecard/yangon-ybs-guide`
  },
{
    title: 'WeCare',
    description: 'A charitable web application built for supporting underprivileged street elders in Myanmar with transparent financial tracking.',
    technologies: ['Laravel', 'React', 'MySQL', 'Tailwind'],
    category: 'Social / Web',
    status: 'Launched',
    role: 'Full-stack Developer',
    period: '2022–2023',
    featured: true,
    liveDemo: 'https://wecare.spacetikapp.com',
    source: 'https://github.com/hidecard/WeCare_MM',
    detailedDescription: `WeCare
A charitable web application built for supporting underprivileged street elders in Myanmar with transparent financial tracking.

Role: Full-stack Developer, 2022–2023. Status: Launched.
Live: https://wecare.spacetikapp.com
Source: https://github.com/hidecard/WeCare_MM`
  },
{
    title: 'SmartZay',
    description: 'A SaaS e-commerce marketplace platform for sellers and buyers featuring custom product attributes, POS integration and P2P chat.',
    technologies: ['Laravel', 'Inertia.js', 'MySQL', 'Vue'],
    category: 'E-Commerce',
    status: 'Launched',
    role: 'Lead Developer',
    period: '2023–2024',
    featured: true,
    liveDemo: 'https://easyzaymm.com',
    detailedDescription: `SmartZay
A SaaS e-commerce marketplace platform for sellers and buyers featuring custom product attributes, POS integration and P2P chat.

Role: Lead Developer, 2023–2024. Status: Launched.
Live: https://easyzaymm.com`
  },
{
    title: 'MM Match',
    description: 'A Telegram dating bot with swipe functionality, built for reliable scale and a playful user experience.',
    technologies: ['Node.js', 'Telegram', 'Turso', 'SQLite'],
    category: 'Bot / Platform',
    status: 'Active',
    role: 'Creator',
    period: '2022–Present',
    featured: true,
    liveDemo: 'https://t.me/mmcupid_bot',
    source: 'https://github.com/hidecard/mm-match',
    detailedDescription: `MM Match
A Telegram dating bot with swipe functionality, built for reliable scale and a playful user experience.

Role: Creator, 2022–Present. Status: Active.
Live: https://t.me/mmcupid_bot
Source: https://github.com/hidecard/mm-match`
  },
{
    title: 'MM Career AI',
    description: 'A career guidance platform for Myanmar professionals with skill assessment, job matching and learning roadmaps.',
    technologies: ['TypeScript', 'AI', 'Vite', 'Tailwind'],
    category: 'AI / Product',
    status: 'Beta',
    role: 'Founder',
    period: '2024–Present',
    featured: true,
    liveDemo: 'https://mm-career-ai.vercel.app/',
    source: 'https://github.com/hidecard/mm-career-ai',
    features: [
      'Skill and interest assessment with suggested tags and personalized career matches.',
      'Multi-stage learning roadmaps, skill-gap analysis and curated learning resources.',
      'Myanmar job suggestions, AI interview practice and a resume builder with PDF export.',
      'A Burmese-language AI mentor for career and technology questions.'
    ],
    detailedDescription: `MM Career AI
A career guidance platform for Myanmar professionals with skill assessment, job matching and learning roadmaps.

The problem: Career exploration can be difficult when people have skills and interests but lack a clear way to compare possible roles, identify skill gaps, or decide what to learn next. The project focuses on making that guidance accessible in Burmese.

The approach: One guided flow connects a skills-and-interests assessment to an AI-generated career guide, learning roadmap, related job suggestions, interview practice, a resume builder and an AI mentor.

Role: Founder, 2024–Present. Status: Beta.
Live: https://mm-career-ai.vercel.app/
Source: https://github.com/hidecard/mm-career-ai`
  },
{
    title: 'Zap VS Code Ext',
    description: 'Official Visual Studio Code syntax highlighting and language extension for the ZAP programming language.',
    technologies: ['TypeScript', 'VS Code API', 'tmLanguage'],
    category: 'Developer tools',
    status: 'Published',
    role: 'Creator',
    period: '2023–Present',
    featured: true,
    detailedDescription: `Zap VS Code Ext
Official Visual Studio Code syntax highlighting and language extension for the ZAP programming language.

Role: Creator, 2023–Present. Status: Published.`
  },
{
    title: 'Code Notes Manager',
    description: 'A developer-focused VS Code extension for organizing code snippets, learning notes and documentation.',
    technologies: ['TypeScript', 'VS Code API'],
    category: 'Tool',
    status: 'Published',
    role: 'Creator',
    period: '2023–Present',
    featured: true,
    detailedDescription: `Code Notes Manager
A developer-focused VS Code extension for organizing code snippets, learning notes and documentation.

Role: Creator, 2023–Present. Status: Published.`
  },
{
    title: 'OneKit Library',
    description: 'A lightweight JavaScript library published on npm for DOM manipulation, animation, reactive state and routing.',
    technologies: ['JavaScript', 'ES Modules', 'DOM'],
    category: 'Library',
    status: 'npm',
    role: 'Creator',
    period: '2022–Present',
    featured: true,
    liveDemo: 'https://www.npmjs.com/package/onekit-js',
    source: 'https://github.com/hidecard/onekit-js',
    detailedDescription: `OneKit Library
A lightweight JavaScript library published on npm for DOM manipulation, animation, reactive state and routing.

Role: Creator, 2022–Present. Status: npm.
Live: https://www.npmjs.com/package/onekit-js
Source: https://github.com/hidecard/onekit-js`
  },
{
    title: 'CSS-Labs Playground',
    description: 'An interactive CSS learning playground with live preview, grid/flexbox visualizers and code generation.',
    technologies: ['React', 'CSS', 'Education'],
    category: 'Education',
    status: 'Free',
    role: 'Creator',
    period: '2022–Present',
    featured: true,
    liveDemo: 'https://css-labs.vercel.app/',
    detailedDescription: `CSS-Labs Playground
A live playground for learning Flexbox and Grid with preview, code generation and practical experiments.

Role: Creator, 2022–Present. Status: Free.
Live: https://css-labs.vercel.app/`
  },
{
    title: 'Solo VPN',
    description: 'A native Android VPN application focused on secure protocols, encryption and high-performance connectivity.',
    technologies: ['Java', 'OpenVPN', 'Android SDK'],
    category: 'Mobile',
    status: 'Archived',
    role: 'Android Developer',
    period: '2021–2022',
    featured: true,
    detailedDescription: `Solo VPN
A native Android VPN application focused on secure protocols, encryption and high-performance connectivity.

Role: Android Developer, 2021–2022. Status: Archived.`
  },
{
    title: 'KG English App',
    description: 'A gamified English learning app for young students with audio, animation and approachable lessons.',
    technologies: ['Flutter', 'Dart', 'SQLite'],
    category: 'Mobile',
    status: 'Archived',
    role: 'Mobile Developer',
    period: '2021–2022',
    featured: true,
    detailedDescription: `KG English App
A gamified English learning app for young students with audio, animation and approachable lessons.

Role: Mobile Developer, 2021–2022. Status: Archived.`
  },
{
    title: 'Security Labs',
    description: 'An interactive cybersecurity learning platform designed around practical labs and curated resources.',
    technologies: ['Next.js', 'Prisma', 'Security', 'PostgreSQL'],
    category: 'Education',
    status: 'Active',
    role: 'Founder & Instructor',
    period: '2020–Present',
    featured: true,
    source: 'https://github.com/hidecard/CyberSec-Lab',
    detailedDescription: `Security Labs
An interactive cybersecurity learning platform designed around practical labs and curated resources.

Role: Founder & Instructor, 2020–Present. Status: Active.
Source: https://github.com/hidecard/CyberSec-Lab`
  }
];;

export default function ProjectsSection() {
  const [currentPage, setCurrentPage] = useState(1);
  const PROJECTS_PER_PAGE = 6;

  // Pagination calculations
  const featuredProjects = projects.filter(project => project.featured);
  const totalPages = Math.ceil(featuredProjects.length / PROJECTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;
  const endIndex = startIndex + PROJECTS_PER_PAGE;
  const currentProjects = featuredProjects.slice(startIndex, endIndex);
  const shouldShowPagination = featuredProjects.length > PROJECTS_PER_PAGE;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <section id="projects" className="py-20 section-gradient">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Things I&apos;ve made.</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              A selection of products, tools and experiments built across different platforms and problems.
            </p>
          </div>
        </AnimatedSection>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentProjects.map((project, index) => (
            <AnimatedCard key={index} delay={index * 200}>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:scale-105 group flex flex-col h-full">
                {/* Header */}
                <div className="mb-4">
                  <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 w-fit">
                    {project.category}
                  </Badge>
                </div>
                
                {/* Content */}
                <div className="flex-grow space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  
                  {/* Technologies */}
                  <div>
                    <h4 className="font-medium text-sm mb-2 text-gray-900 dark:text-white">Technologies</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech, techIndex) => (
                        <Badge 
                          key={tech} 
                          variant="secondary" 
                          className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs px-2 py-1"
                        >
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 4 && (
                        <Badge 
                          variant="secondary" 
                          className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs px-2 py-1"
                        >
                          +{project.technologies.length - 4}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Buttons at bottom */}
                <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex gap-3 justify-center">
                    <Button 
  size="sm" 
  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl rounded-full px-4"
  asChild
>
  <Link href={getDetailPath(project.title)} className="flex items-center gap-2">
    <ArrowRight className="h-4 w-4" />
    <span className="font-medium">View Details</span>
  </Link>
</Button>
                    {project.liveDemo && (
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300 transform hover:scale-105 rounded-full px-4"
                        asChild
                      >
                        <a 
                          href={project.liveDemo} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span className="font-medium">Live Demo</span>
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Pagination Controls */}
        {shouldShowPagination && (
          <div className="flex justify-center items-center space-x-2 mt-8">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="px-3 py-2"
            >
              Previous
            </Button>
            
            <div className="flex space-x-1">
              {Array.from({ length: totalPages }, (_, index) => (
                <Button
                  key={index + 1}
                  variant={currentPage === index + 1 ? "default" : "outline"}
                  size="sm"
                  onClick={() => handlePageChange(index + 1)}
                  className={`w-8 h-8 p-0 ${
                    currentPage === index + 1
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
                >
                  {index + 1}
                </Button>
              ))}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="px-3 py-2"
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
