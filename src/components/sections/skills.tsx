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
  return (
    <section id="skills" className="preview-section bg-[#141412] text-[#f4f2ec]">
      <div className="preview-wrap">
        <p className="preview-label text-[#e8262d]">06 — Technical skills</p>
        <h2 className="preview-h2 mt-7">
          Tools I{' '}
          <span className="text-[#f2b33d]">work</span>{' '}
          with.
        </h2>
        <p className="mt-8 max-w-2xl text-[17px] leading-[1.75] text-[#a8a49b]">
          Programming, systems, security, mobile and teaching — grouped by discipline so you can
          see what fits your project.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-[22px] min-[1021px]:grid-cols-2">
          {skillGroups.map((group) => (
            <article
              key={group.number}
              className="min-w-0 rounded-2xl border border-white/[0.13] bg-[#1d1d1a] p-6 sm:p-8"
            >
              <p className="font-mono text-sm font-semibold tracking-[0.18em] text-[#e8262d]">
                {group.number}
              </p>
              <h3 className="mt-4 break-words font-heading text-[clamp(26px,3vw,38px)] font-extrabold leading-[1.05] tracking-[-0.035em]">
                {group.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#a8a49b]">{group.description}</p>
              <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                {[...new Set(group.skills)].map((skill) => (
                  <li
                    key={skill}
                    className="max-w-full break-words rounded-full border border-white/[0.13] px-3 py-1.5 font-mono text-[10px] font-medium uppercase leading-relaxed tracking-[0.08em] text-[#a8a49b]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
