import Reveal from '@/components/reveal';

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
      "ZAP",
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
                  {[...new Set(group.skills)].map((skill) => (
                    <li
                      key={skill}
                      className="max-w-full break-words rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 px-3 py-1.5 text-[13px] font-medium leading-relaxed text-[#C7D7FF]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
