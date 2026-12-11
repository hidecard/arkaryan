const experiences = [
  {
    title: 'Programming Instructor & Project Manager',
    company: 'YHA Computer',
    period: '2024 — Present',
    type: 'Full-time',
    description:
      'Leading development projects and teaching full-stack web and mobile frameworks to students and junior developers.',
    bullets: [
      'Full-stack web and mobile instruction',
      'Student project delivery and mentoring',
      'Development project leadership',
    ],
  },
  {
    title: 'Founder',
    company: 'Power Agriculture Myanmar',
    period: '2022 — 2024',
    type: 'Founder',
    description:
      'Established an agricultural brand and managed the supply chain, label design, and distribution of agricultural nutrient and pest control products.',
    bullets: [
      'Founded Power Agriculture brand',
      'Managed agricultural product supply chain',
      'Designed custom packaging and distribution networks',
    ],
  },
  {
    title: 'Cybersecurity Consultant',
    company: 'Myanmar Cyber Ghost',
    period: '2020 — Present',
    type: 'Consulting',
    description:
      'Sharing practical security knowledge and providing protection strategies for individuals and organizations.',
    bullets: [
      'Security audits for local businesses',
      'Cybersecurity curriculum design',
      'Incident response guidance',
    ],
  },
  {
    title: 'Founder & CEO',
    company: 'k Square',
    period: '2019 — Present',
    type: 'Founder',
    description:
      'Directing a software firm focused on custom enterprise solutions and SaaS architecture.',
    bullets: [
      'Founded k Square software firm',
      'Custom enterprise SaaS deliveries',
      'Team leadership and client relations',
    ],
  },
  {
    title: 'Independent Software Developer',
    company: 'Freelance',
    period: '2014 — Present',
    type: 'Freelance',
    description:
      'Building and delivering software products and client solutions since 2014, alongside teaching and mentoring.',
    bullets: [
      'Building digital products independently since 2014',
      'Selected product and client work',
      'Teaching and mentoring experience',
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="preview-section bg-[#141412] text-[#f4f2ec]">
      <div className="preview-wrap">
        <p className="preview-label text-[#e8262d]">05 — Experience</p>
        <h2 className="preview-h2 mt-7">
          Building since{' '}
          <span className="text-[#f2b33d]">2014.</span>
        </h2>

        <div className="mt-16 border-t border-white/[0.13]">
          {experiences.map((experience) => (
            <article
              key={`${experience.company}-${experience.period}`}
              className="grid gap-7 border-b border-white/[0.13] py-10 min-[1021px]:grid-cols-[220px_minmax(0,1fr)] min-[1021px]:gap-14 min-[1021px]:py-12"
            >
              <div>
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-[#a8a49b]">
                  {experience.period}
                </p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8a867e]">
                  {experience.type}
                </p>
              </div>

              <div className="min-w-0">
                <h3 className="font-heading text-[clamp(30px,4vw,50px)] font-extrabold leading-[1.02] tracking-[-0.04em]">
                  {experience.title}
                </h3>
                <p className="mt-3 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-[#f2b33d]">
                  {experience.company}
                </p>
                <p className="mt-6 max-w-3xl text-[16px] leading-[1.75] text-[#a8a49b]">
                  {experience.description}
                </p>
                <ul className="mt-6 grid gap-3 min-[761px]:grid-cols-3">
                  {experience.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-[14px] leading-[1.6] text-[#a8a49b]">
                      <span className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-[#e8262d]" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
