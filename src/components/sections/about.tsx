const facts = [
  { value: '2014', label: 'Building independently since' },
  { value: 'Web · Mobile · AI · Developer Tools', label: 'Areas of work' },
  { value: 'Yangon', label: 'Myanmar' },
];

export default function AboutSection() {
  return (
    <section id="about" className="preview-section bg-[#141412] text-[#f4f2ec]">
      <div className="preview-wrap">
        <p className="preview-label text-[#e8262d]">02 — About</p>
        <h2 className="preview-h2 mt-7 max-w-5xl">
          Ideas are only useful when they become{' '}
          <span className="text-[#f2b33d]">real.</span>
        </h2>

        <div className="mt-12 grid gap-8 text-[17px] leading-[1.75] text-[#a8a49b] min-[1021px]:grid-cols-2 min-[1021px]:gap-16">
          <p>
            I&apos;m Arkar Yan — a product engineer based in Yangon, Myanmar. I build practical
            web and mobile products, AI features, and developer tools with a focus on useful,
            dependable software.
          </p>
          <p>
            My work is shaped by teaching: I break problems down until the solution is clear,
            then build it to last.
          </p>
        </div>

        <dl className="mt-16 grid border-y border-white/[0.13] min-[761px]:grid-cols-3">
          {facts.map((fact, index) => (
            <div
              key={fact.value}
              className={`py-8 min-[761px]:px-8 min-[761px]:first:pl-0 ${
                index > 0 ? 'border-t border-white/[0.13] min-[761px]:border-l min-[761px]:border-t-0' : ''
              }`}
            >
              <dt className="font-heading text-[clamp(30px,4vw,48px)] font-extrabold leading-none tracking-[-0.035em]">
                {fact.value}
              </dt>
              <dd className="mt-3 font-mono text-[11px] font-medium uppercase leading-relaxed tracking-[0.16em] text-[#8a867e]">
                {fact.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
