'use client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, MapPin as LocationIcon } from 'lucide-react';
import { AnimatedSection, AnimatedCard } from '@/hooks/use-animations';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ideas are only useful when they become real.</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              A product engineer based in Yangon, Myanmar
            </p>
          </div>
        </AnimatedSection>
        
        <div className="grid md:grid-cols-2 gap-12">
          <AnimatedCard delay={200}>
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Arkar Yan</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                  I&apos;m Arkar Yan — a product engineer based in Yangon, Myanmar. I build practical web and mobile products, AI features, and developer tools with a focus on useful, dependable software.
                </p>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  My work is shaped by teaching: I break problems down until the solution is clear, then build it to last.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">2014</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Building independently since</div>
                </div>
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">Yangon</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Myanmar</div>
                </div>
              </div>
            </div>
          </AnimatedCard>
          
          <div className="space-y-6">
            <AnimatedCard delay={400}>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  Contact Information
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded transition-colors">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">info@arkaryan.net</span>
                  </div>
                  <div className="flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded transition-colors">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">+95 975 843 0371</span>
                  </div>
                  <div className="flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded transition-colors">
                    <LocationIcon className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">Yangon, Myanmar</span>
                  </div>
                </div>
              </div>
            </AnimatedCard>
            
            <AnimatedCard delay={600}>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300">
                <h3 className="text-lg font-semibold mb-4">Core Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {['Frontend', 'Backend', 'Mobile', 'DevOps', 'Database', 'API Design'].map((skill, index) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:scale-110 transition-transform duration-300"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </div>
    </section>
  );
}
