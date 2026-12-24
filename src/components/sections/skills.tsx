import Reveal from '@/components/reveal';
import { skillBrandIcons } from '@/components/skill-brand-icons';
import {
  Atom, Award, Bell, BookOpen, Box, Braces, BrickWall, Bug, Clapperboard, Cloud, CloudCog,
  Code2, Coffee, Cog, Container, CreditCard, Database, DatabaseZap, Droplets, Figma,
  FileCode2, Flame, GitBranch, Github, Globe, GraduationCap, HardDrive, Hash, Hexagon,
  Languages, Layers, Layers3, LayoutGrid, Leaf, Link2, Monitor, MonitorSmartphone, Network,
  Nfc, Package, PackageCheck, Palette, PenLine, PenTool, Play, Puzzle, Radar,
  Rocket, Route, ScanSearch, Server, ServerCog, Share2, Shield, Smartphone,
  Sparkles, Sprout, Target, Terminal, Triangle, Truck, Users, Video, Waves, Wheat, Wind,
  Workflow, Zap, type LucideIcon,
} from 'lucide-react';

const skillIcons: Record<string, LucideIcon> = {
  // Programming Languages & Core Tech
  'JavaScript': Braces, 'TypeScript': FileCode2, 'PHP': Code2, 'Python': Terminal,
  'C#': Hash, 'Rust': Cog, 'Dart': Target, 'Java': Coffee, 'Zepa': Zap,
  'SQL / Query Languages': Database, 'Next.js': Triangle, 'React.js': Atom,
  'Vue.js': Layers, 'Node.js': Hexagon, 'Express.js': Route, 'Laravel': Layers3,
  'Inertia.js': Link2, 'Flutter & Dart': Smartphone, 'Bootstrap': LayoutGrid,
  'Tailwind CSS': Wind, 'OneKit (Custom JS Library)': Package, 'MongoDB': Leaf,
  'MySQL': Database, 'Turso LibSQL': DatabaseZap, 'Supabase': Database,
  'Firebase': Flame, 'Prisma': Layers3, 'Drizzle ORM': Droplets, 'SQLite': HardDrive,
  // System Administration, DevOps & Tools
  'Linux (Ubuntu, Parrot OS Security Edition)': Terminal,
  'Windows (UEFI boot, Advanced configuration)': Monitor,
  'Bash / Shell Scripting (bash, sh)': Terminal,
  'System automation and server deployment scripts': Cog,
  'AWS': Cloud, 'Vercel': Triangle, 'Hostinger': Server, 'Cloudflare Workers': CloudCog,
  'Git & Advanced Branching Workflows': GitBranch, 'GitHub': Github, 'pnpm / npm': Package,
  'Docker': Container, 'GitHub Actions (Automated testing & building)': Play,
  'Automated npm Package Publishing (onekit-js)': PackageCheck,
  'VS Code Marketplace Extensions Deployment': Puzzle,
  'Vercel Continuous Deployment (CD)': Rocket,
  // Cybersecurity & Ethical Hacking
  'Burp Suite': Shield, 'Nmap': Radar, 'Proxychains': Network, 'UFW': BrickWall,
  'Wireshark': Waves, 'Wasmtime (WASM Sandbox isolation)': Box,
  'Network Engineering': Network, 'CCNA': Award, 'Linux System Administration': ServerCog,
  'Vulnerability Research': ScanSearch,
  // Mobile & Cross-Platform Development
  'Flutter (Android/iOS)': Smartphone, 'Native Android (Java)': MonitorSmartphone,
  'NFC Card Reading (APDU ISO 7816 protocols)': Nfc, 'POS Integration': CreditCard,
  'Push notifications (Pusher)': Bell,
  // Teaching, Management & Content Creation
  'Full-stack Web & Mobile Development teaching': GraduationCap,
  'Curriculum design': BookOpen, 'Student mentoring (YHA Computer & Freelance)': Users,
  'Figma': Figma, 'Adobe XD': PenTool, 'Graphic Design': Palette,
  'Motion Video Editing': Clapperboard, 'Social Media Page Management': Share2,
  'Technical Writing — "Flutter: From Basic to Advance"': PenLine,
  'VS Code Extensions Development': Puzzle,
  // Business Ventures, Supply Chain & Architecture
  'Agricultural Product Branding & Label Design': Sprout,
  'Supply Chain & Distribution Management': Truck,
  'Agricultural Nutrient & Pest Control Packaging': Wheat,
  'Burmese (Native)': Languages, 'English': Globe,
};

const skillGroups = [
  {
    number: '01',
    title: "Programming Languages & Core Tech",
    description: "Languages and frameworks I build with daily.",
    skills: [
      "JavaScript",
      "TypeScript",
      "PHP",
      "Python",
      "C#",
      "Rust",
      "Dart",
      "Java",
      "Zepa",
      "SQL / Query Languages",
      "Next.js",
      "React.js",
      "Vue.js",
      "Node.js",
      "Express.js",
      "Laravel",
      "Inertia.js",
      "Flutter & Dart",
      "Bootstrap",
      "Tailwind CSS",
      "OneKit (Custom JS Library)",
      "MongoDB",
      "MySQL",
      "Turso LibSQL",
      "Supabase",
      "Firebase",
      "Prisma",
      "Drizzle ORM",
      "SQLite",
    ],
  },  {
    number: '02',
    title: "System Administration, DevOps & Tools",
    description: "Servers, cloud edge and the tools that ship code.",
    skills: [
      "Linux (Ubuntu, Parrot OS Security Edition)",
      "Windows (UEFI boot, Advanced configuration)",
      "Bash / Shell Scripting (bash, sh)",
      "System automation and server deployment scripts",
      "AWS",
      "Vercel",
      "Hostinger",
      "Cloudflare Workers",
      "Git & Advanced Branching Workflows",
      "GitHub",
      "pnpm / npm",
      "Docker",
      "GitHub Actions (Automated testing & building)",
      "Automated npm Package Publishing (onekit-js)",
      "VS Code Marketplace Extensions Deployment",
      "Vercel Continuous Deployment (CD)",
    ],
  },  {
    number: '03',
    title: "Cybersecurity & Ethical Hacking",
    description: "Defensive security, sandboxing and vulnerability research.",
    skills: [
      "Burp Suite",
      "Nmap",
      "Proxychains",
      "UFW",
      "Wireshark",
      "Wasmtime (WASM Sandbox isolation)",
      "Network Engineering",
      "CCNA",
      "Linux System Administration",
      "Vulnerability Research",
    ],
  },  {
    number: '04',
    title: "Mobile & Cross-Platform Development",
    description: "Native and cross-platform mobile with hardware integration.",
    skills: [
      "Flutter (Android/iOS)",
      "Native Android (Java)",
      "NFC Card Reading (APDU ISO 7816 protocols)",
      "POS Integration",
      "Push notifications (Pusher)",
    ],
  },  {
    number: '05',
    title: "Teaching, Management & Content Creation",
    description: "Mentoring, curriculum design and technical publishing.",
    skills: [
      "Full-stack Web & Mobile Development teaching",
      "Curriculum design",
      "Student mentoring (YHA Computer & Freelance)",
      "Figma",
      "Adobe XD",
      "Graphic Design",
      "Motion Video Editing",
      "Social Media Page Management",
      "Technical Writing — \"Flutter: From Basic to Advance\"",
      "VS Code Extensions Development",
    ],
  },  {
    number: '06',
    title: "Business Ventures, Supply Chain & Architecture",
    description: "Agricultural branding, supply chain management and software architecture.",
    skills: [
      "Agricultural Product Branding & Label Design",
      "Supply Chain & Distribution Management",
      "Agricultural Nutrient & Pest Control Packaging",
      "Burmese (Native)",
      "English",
    ],
  },
];

// Brand colors that are too dark on the navy pill render in a light tint.
function brandColor(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.22 ? '#E8EEFC' : hex;
}

export default function SkillsSection() {
  const totalSkills = skillGroups.reduce(
    (sum, group) => sum + new Set(group.skills).size,
    0,
  );

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#050B1E] to-[#0A1633] font-sans text-[#F4F7FF]"
    >
      <div className="topo-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 py-24 sm:px-8 md:py-32">
        <Reveal>
          <p className="inline-flex items-center rounded-full border border-[#2563EB]/40 bg-[#2563EB]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#A9C2FF]">
            04 — Technical skills
          </p>
          <h2 className="mt-7 text-[clamp(40px,6vw,72px)] font-extrabold leading-[1.02] tracking-[-0.03em]">
            Tools I <span className="text-[#2563EB]">work</span> with.
          </h2>
          <p className="mt-8 max-w-2xl text-[17px] leading-[1.75] text-[#9FB0CC]">
            Programming, systems, security, mobile and teaching — grouped by discipline so you can
            see what fits your project.
          </p>
          <p className="mt-6 inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-[13px] font-bold text-[#C7D7FF]">
            {totalSkills} skills · {skillGroups.length} groups
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 min-[1021px]:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal delay={index * 0.05} className="h-full min-w-0">
              <article
                key={group.number}
                className="h-full min-w-0 rounded-[24px] border border-white/[0.08] bg-[#0A1633]/80 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.28)] transition-colors duration-300 hover:border-[#2563EB]/50 motion-reduce:transition-none sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#2563EB]/15 text-sm font-extrabold text-[#A9C2FF] ring-1 ring-inset ring-[#2563EB]/40">
                    {group.number}
                  </span>
                  <span className="rounded-full bg-[#2563EB] px-3 py-1 text-[12px] font-bold text-white">
                    {new Set(group.skills).size}
                  </span>
                </div>
                <h3 className="mt-6 break-words text-[clamp(24px,3vw,34px)] font-extrabold leading-[1.12] tracking-[-0.025em]">
                  {group.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#9FB0CC]">{group.description}</p>
                <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                  {[...new Set(group.skills)].map((skill) => {
                    const brand = skillBrandIcons[skill];
                    const Icon = skillIcons[skill] ?? Sparkles;
                    return (
                      <li
                        key={skill}
                        className="inline-flex max-w-full items-center gap-1.5 break-words rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 px-3 py-1.5 text-[13px] font-medium leading-relaxed text-[#C7D7FF] transition-colors duration-200 hover:border-[#2563EB]/60 hover:bg-[#2563EB]/20 motion-reduce:transition-none"
                      >
                        {brand ? (
                          <svg
                            viewBox="0 0 24 24"
                            className="h-[15px] w-[15px] shrink-0"
                            fill={brandColor(brand.hex)}
                            aria-hidden="true"
                          >
                            <path d={brand.path} />
                          </svg>
                        ) : (
                          <Icon className="h-[15px] w-[15px] shrink-0 text-[#7FA8FF]" strokeWidth={2} aria-hidden="true" />
                        )}
                        <span className="min-w-0">{skill}</span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
