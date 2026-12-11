'use client';
import { AnimatedSection, AnimatedCard } from '@/hooks/use-animations';


import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Code, Settings, Briefcase, Calendar } from 'lucide-react';

// Experience data — synced to the live site (arkaryan.net) 2026-12-11.
// Live lists bullets per role; the repo renders the `technologies` array,
// so the live bullets are stored there (see DIFF.md).
const experiences = [
  {
    title: 'Programming Instructor & Project Manager',
    company: 'YHA Computer',
    period: '2024 — Present',
    type: 'Full-time',
    description: 'Leading development projects and teaching full-stack web and mobile frameworks to students and junior developers.',
    technologies: ['Full-stack web and mobile instruction', 'Student project delivery and mentoring', 'Development project leadership'],
  },
  {
    title: 'Founder',
    company: 'Power Agriculture Myanmar',
    period: '2022 — 2024',
    type: 'Founder',
    description: 'Established an agricultural brand and managed the supply chain, label design, and distribution of agricultural nutrient and pest control products.',
    technologies: ['Founded Power Agriculture brand', 'Managed agricultural product supply chain', 'Designed custom packaging and distribution networks'],
  },
  {
    title: 'Cybersecurity Consultant',
    company: 'Myanmar Cyber Ghost',
    period: '2020 — Present',
    type: 'Consulting',
    description: 'Sharing practical security knowledge and providing protection strategies for individuals and organizations.',
    technologies: ['Security audits for local businesses', 'Cybersecurity curriculum design', 'Incident response guidance'],
  },
  {
    title: 'Founder & CEO',
    company: 'k Square',
    period: '2019 — Present',
    type: 'Founder',
    description: 'Directing a software firm focused on custom enterprise solutions and SaaS architecture.',
    technologies: ['Founded k Square software firm', 'Custom enterprise SaaS deliveries', 'Team leadership and client relations'],
  },
  {
    title: 'Independent Software Developer',
    company: 'Freelance',
    period: '2014 — Present',
    type: 'Freelance',
    description: 'Building and delivering software products and client solutions since 2014, alongside teaching and mentoring.',
    technologies: ['Building digital products independently since 2014', 'Selected product and client work', 'Teaching and mentoring experience'],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Building since 2014.</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              My professional journey and achievements
            </p>
          </div>
        </AnimatedSection>
        
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <AnimatedCard key={index} delay={index * 200}>
              <div className="relative">
                {/* Timeline Line */}
                {index < experiences.length - 1 && (
                  <div className="absolute left-8 top-24 w-0.5 h-full bg-gray-300 dark:bg-gray-700"></div>
                )}
                
                <div className="flex gap-8">
                  {/* Timeline Dot with Animation */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-white dark:bg-gray-800 border-4 border-gray-300 dark:border-gray-700 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 hover:border-blue-500 dark:hover:border-blue-400">
                      {exp.type === 'Founder' ? (
                        <Award className="h-6 w-6 text-gray-600 dark:text-gray-400" />
                      ) : exp.title.includes('Teacher') ? (
                        <Code className="h-6 w-6 text-gray-600 dark:text-gray-400" />
                      ) : exp.title.includes('Security') ? (
                        <Settings className="h-6 w-6 text-gray-600 dark:text-gray-400" />
                      ) : (
                        <Briefcase className="h-6 w-6 text-gray-600 dark:text-gray-400" />
                      )}
                    </div>
                  </div>
                  
                  {/* Content with Hover Effects */}
                  <div className="flex-grow bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <h3 className="text-xl font-semibold">{exp.title}</h3>
                      <Badge variant="outline" className="text-xs hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
                        {exp.type}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                      <span className="font-medium">{exp.company}</span>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{exp.period}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      {exp.description}
                    </p>
                    
                    <div>
                      <h4 className="font-medium mb-3">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <Badge 
                            key={tech} 
                            variant="secondary" 
                            className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:scale-110 transition-transform duration-300"
                            style={{ animationDelay: `${techIndex * 50}ms` }}
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
