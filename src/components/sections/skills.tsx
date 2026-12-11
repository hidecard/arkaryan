'use client';
import { AnimatedSection } from '@/hooks/use-animations';
import { useIntersectionObserver } from '@/hooks/use-animations';


import { Badge } from '@/components/ui/badge';
import { 
  Code, Database, Smartphone, Shield, Palette, Server, 
  Globe, Cpu, LineChart
} from 'lucide-react';

// Bento Grid Item Component
const BentoItem = ({ 
  children, 
  className = "", 
  delay = 0,
  colSpanMobile = 1,
  rowSpanMobile = 1,
}: { 
  children: React.ReactNode; 
  className?: string; 
  delay?: number;
  colSpan?: number;
  rowSpan?: number;
  colSpanMobile?: number;
  rowSpanMobile?: number;
}) => {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 transition-all duration-700 hover:shadow-xl hover:scale-[1.02] ${className}`}
      style={{ 
        transitionDelay: `${delay}ms`,
        opacity: isIntersecting ? 1 : 0,
        transform: isIntersecting ? 'scale(1)' : 'scale(0.95)',
        gridColumn: `span ${colSpanMobile}`,
        gridRow: `span ${rowSpanMobile}`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-gray-100/50 dark:to-gray-700/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative h-full">
        {children}
      </div>
    </div>
  );
};

// Skill Badge Component
const SkillBadge = ({ name, level }: { name: string; level: 'expert' | 'advanced' | 'intermediate' }) => {
  const levelStyles = {
    expert: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800',
    advanced: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border-purple-200 dark:border-purple-800',
    intermediate: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border ${levelStyles[level]} transition-all duration-300 hover:scale-105 cursor-default`}>
      {name}
    </span>
  );
};

// Skills data organized for Bento Grid — synced to the live site
// (arkaryan.net) 2026-12-11. Live groups skills by discipline with no
// proficiency levels; levels below are kept from the repo where the skill
// already existed, and default to 'intermediate' for new skills (see DIFF.md).
const skillClusters = {
  core: {
    title: 'Programming Languages & Core Tech',
    icon: Code,
    color: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'JavaScript', level: 'expert' as const },
      { name: 'TypeScript', level: 'expert' as const },
      { name: 'PHP', level: 'expert' as const },
      { name: 'Python', level: 'advanced' as const },
      { name: 'C#', level: 'advanced' as const },
      { name: 'Rust', level: 'intermediate' as const },
      { name: 'Dart', level: 'advanced' as const },
      { name: 'Java', level: 'advanced' as const },
      { name: 'ZAP', level: 'intermediate' as const },
      { name: 'SQL / Query Languages', level: 'intermediate' as const },
      { name: 'Next.js', level: 'expert' as const },
      { name: 'React.js', level: 'expert' as const },
      { name: 'Vue.js', level: 'advanced' as const },
      { name: 'Node.js', level: 'expert' as const },
      { name: 'Express.js', level: 'expert' as const },
      { name: 'Laravel', level: 'advanced' as const },
      { name: 'Inertia.js', level: 'intermediate' as const },
      { name: 'Flutter & Dart', level: 'expert' as const },
      { name: 'Bootstrap', level: 'intermediate' as const },
      { name: 'Tailwind CSS', level: 'expert' as const },
      { name: 'OneKit (Custom JS Library)', level: 'intermediate' as const },
      { name: 'MongoDB', level: 'expert' as const },
      { name: 'MySQL', level: 'advanced' as const },
      { name: 'Turso LibSQL', level: 'intermediate' as const },
      { name: 'Supabase', level: 'intermediate' as const },
      { name: 'Firebase', level: 'intermediate' as const },
      { name: 'Prisma', level: 'intermediate' as const },
      { name: 'Drizzle ORM', level: 'intermediate' as const },
      { name: 'SQLite', level: 'intermediate' as const },
    ],
    description: 'Languages and frameworks I build with daily.'
  },
  devops: {
    title: 'System Administration, DevOps & Tools',
    icon: Server,
    color: 'from-cyan-500 to-blue-600',
    skills: [
      { name: 'Linux (Ubuntu, Parrot OS Security Edition)', level: 'advanced' as const },
      { name: 'Windows (UEFI boot, Advanced configuration)', level: 'intermediate' as const },
      { name: 'Bash / Shell Scripting (bash, sh)', level: 'intermediate' as const },
      { name: 'System automation and server deployment scripts', level: 'intermediate' as const },
      { name: 'AWS', level: 'advanced' as const },
      { name: 'Vercel', level: 'intermediate' as const },
      { name: 'Hostinger', level: 'intermediate' as const },
      { name: 'Cloudflare Workers', level: 'intermediate' as const },
      { name: 'Git & Advanced Branching Workflows', level: 'advanced' as const },
      { name: 'GitHub', level: 'advanced' as const },
      { name: 'pnpm / npm', level: 'intermediate' as const },
      { name: 'Docker', level: 'advanced' as const },
      { name: 'GitHub Actions (Automated testing & building)', level: 'advanced' as const },
      { name: 'Automated npm Package Publishing (onekit-js)', level: 'intermediate' as const },
      { name: 'VS Code Marketplace Extensions Deployment', level: 'intermediate' as const },
      { name: 'Vercel Continuous Deployment (CD)', level: 'intermediate' as const },
    ],
    description: 'Servers, cloud edge and the tools that ship code.'
  },
  security: {
    title: 'Cybersecurity & Ethical Hacking',
    icon: Shield,
    color: 'from-red-500 to-rose-600',
    skills: [
      { name: 'Burp Suite', level: 'intermediate' as const },
      { name: 'Nmap', level: 'intermediate' as const },
      { name: 'Proxychains', level: 'intermediate' as const },
      { name: 'UFW', level: 'intermediate' as const },
      { name: 'Wireshark', level: 'intermediate' as const },
      { name: 'Wasmtime (WASM Sandbox isolation)', level: 'intermediate' as const },
      { name: 'Network Engineering', level: 'advanced' as const },
      { name: 'CCNA', level: 'intermediate' as const },
      { name: 'Linux System Administration', level: 'advanced' as const },
      { name: 'Vulnerability Research', level: 'advanced' as const },
    ],
    description: 'Defensive security, sandboxing and vulnerability research.'
  },
  mobile: {
    title: 'Mobile & Cross-Platform Development',
    icon: Smartphone,
    color: 'from-orange-500 to-red-500',
    skills: [
      { name: 'Flutter (Android/iOS)', level: 'expert' as const },
      { name: 'Native Android (Java)', level: 'advanced' as const },
      { name: 'NFC Card Reading (APDU ISO 7816 protocols)', level: 'intermediate' as const },
      { name: 'POS Integration', level: 'intermediate' as const },
      { name: 'Push notifications (Pusher)', level: 'intermediate' as const },
    ],
    description: 'Native and cross-platform mobile with hardware integration.'
  },
  teaching: {
    title: 'Teaching, Management & Content Creation',
    icon: Palette,
    color: 'from-pink-500 to-rose-500',
    skills: [
      { name: 'Full-stack Web & Mobile Development teaching', level: 'intermediate' as const },
      { name: 'Curriculum design', level: 'intermediate' as const },
      { name: 'Student mentoring (YHA Computer & Freelance)', level: 'intermediate' as const },
      { name: 'Figma', level: 'advanced' as const },
      { name: 'Adobe XD', level: 'intermediate' as const },
      { name: 'Graphic Design', level: 'advanced' as const },
      { name: 'Motion Video Editing', level: 'advanced' as const },
      { name: 'Social Media Page Management', level: 'intermediate' as const },
      { name: 'Technical Writing — "Flutter: From Basic to Advance"', level: 'intermediate' as const },
      { name: 'VS Code Extensions Development', level: 'intermediate' as const },
    ],
    description: 'Mentoring, curriculum design and technical publishing.'
  },
  business: {
    title: 'Business Ventures, Supply Chain & Architecture',
    icon: LineChart,
    color: 'from-violet-500 to-fuchsia-500',
    skills: [
      { name: 'Agricultural Product Branding & Label Design', level: 'intermediate' as const },
      { name: 'Supply Chain & Distribution Management', level: 'intermediate' as const },
      { name: 'Agricultural Nutrient & Pest Control Packaging', level: 'intermediate' as const },
      { name: 'Burmese (Native)', level: 'intermediate' as const },
      { name: 'English', level: 'intermediate' as const },
    ],
    description: 'Agricultural branding, supply chain management and software architecture.'
  }
};

export default function SkillsSection() {
  const clusters = Object.values(skillClusters);
  
  return (
    <section id="skills" className="py-20 section-white">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <div className="mb-12 text-center">
           
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Tools I work with.
            </h2>
            <p className="font-body text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Programming, systems, security, mobile and teaching — grouped by discipline so you can see what fits your project.
            </p>
          </div>
        </AnimatedSection>
        
        {/* Bento Grid Layout - Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 auto-rows-min">
          {/* Large Featured Item - Frontend */}
          <BentoItem delay={100} colSpanMobile={1} rowSpanMobile={1} className="p-4 sm:p-6 sm:col-span-2 sm:row-span-2">
            <div className="flex flex-col h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shrink-0">
                  <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-gray-900 dark:text-white break-words">
                    {clusters[0].title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-gray-500 dark:text-gray-400 hidden sm:block">
                    {clusters[0].description}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-auto">
                {clusters[0].skills.map((skill) => (
                  <SkillBadge key={skill.name} name={skill.name} level={skill.level} />
                ))}
              </div>
            </div>
          </BentoItem>

          {/* Medium Items - Backend & Languages */}
          {clusters.slice(1, 3).map((cluster, idx) => {
            const Icon = cluster.icon;
            return (
              <BentoItem key={cluster.title} delay={200 + idx * 100} colSpanMobile={1} rowSpanMobile={1} className="p-4 sm:p-5 sm:col-span-2">
                <div className="flex items-center gap-3 mb-2 sm:mb-3">
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br ${cluster.color} flex items-center justify-center shrink-0`}>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <h3 className="font-heading text-base sm:text-lg font-bold text-gray-900 dark:text-white break-words">
                    {cluster.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cluster.skills.map((skill) => (
                    <SkillBadge key={skill.name} name={skill.name} level={skill.level} />
                  ))}
                </div>
              </BentoItem>
            );
          })}

          {/* Small Items - Mobile, Security, Data, Design, Infrastructure */}
          {clusters.slice(3).map((cluster, idx) => {
            const Icon = cluster.icon;
            return (
              <BentoItem key={cluster.title} delay={400 + idx * 100} colSpanMobile={1} rowSpanMobile={1} className="p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-2 sm:mb-3">
                  <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br ${cluster.color} flex items-center justify-center shrink-0`}>
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                  </div>
                  <h3 className="font-heading text-sm sm:text-base font-bold text-gray-900 dark:text-white break-words">
                    {cluster.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1 sm:gap-1.5">
                  {cluster.skills.map((skill) => (
                    <SkillBadge key={skill.name} name={skill.name} level={skill.level} />
                  ))}
                </div>
              </BentoItem>
            );
          })}
        </div>

        {/* Stats Summary */}
        <AnimatedSection delay={800}>
          <div className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { label: 'Technologies', value: '45+' },
              { label: 'Expert Level', value: '12' },
              { label: 'Years Coding', value: '10+' },
              { label: 'Domains', value: '6' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-3 sm:p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300">
                <div className="font-heading text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                <div className="font-body text-xs sm:text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
