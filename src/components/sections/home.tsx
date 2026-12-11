'use client';

import { ArrowDownRight } from 'lucide-react';

interface HomeSectionProps {
  scrollToSection?: (section: string) => void;
}

export default function HomeSection({ scrollToSection }: HomeSectionProps) {
  const goTo = (section: string) => {
    if (scrollToSection) {
      scrollToSection(section);
    } else {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative overflow-hidden bg-[#141412] text-[#f4f2ec]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-0 max-w-none select-none whitespace-nowrap font-heading text-[clamp(72px,13vw,190px)] font-black leading-none tracking-[-0.05em] text-white/[0.035]"
      >
        WEB · MOBILE · AI · EDUCATION
      </div>

      <div className="preview-wrap relative grid items-center gap-14 pb-16 pt-[clamp(56px,8vw,104px)] min-[1021px]:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.72fr)]">
        <div className="min-w-0">
          <p className="preview-label flex items-center gap-3 text-[#f4f2ec]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e8262d]" aria-hidden="true" />
            Hi, I am Arkar
          </p>

          <h1 className="mt-7 font-heading text-[clamp(58px,9vw,138px)] font-black leading-[0.9] tracking-[-0.055em]">
            Built for
            <br />
            <span className="text-[#e8262d]">useful</span>
            <br />
            ideas.
          </h1>

          <p className="mt-9 font-mono text-[12px] font-semibold leading-relaxed tracking-[0.2em] text-[#a8a49b] sm:text-[13px]">
            FULL-STACK &amp; AI PRODUCT ENGINEER
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <button
              type="button"
              onClick={() => goTo('projects')}
              className="group flex items-center gap-4 font-mono text-[12px] font-bold tracking-[0.18em] text-[#f4f2ec]"
            >
              EXPLORE MY WORK
              <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#e8262d] text-white transition-colors group-hover:bg-[#c4141a]">
                <ArrowDownRight className="h-6 w-6" aria-hidden="true" />
              </span>
            </button>
            <button
              type="button"
              onClick={() => goTo('contact')}
              className="border-b border-white/30 pb-1 font-mono text-[12px] font-semibold tracking-[0.14em] text-[#a8a49b] transition-colors hover:border-[#f2b33d] hover:text-[#f2b33d]"
            >
              Start a conversation
            </button>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-[420px] min-[1021px]:max-w-none">
          <figcaption className="preview-label mb-5 text-[#6f6c64]">01 — Intro</figcaption>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-character.png"
            alt="Illustrated portrait of Arkar Yan"
            className="mx-auto h-auto w-full max-w-[420px] object-contain min-[1021px]:max-w-[520px]"
          />
        </figure>
      </div>

      <div className="preview-wrap relative">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.13] py-6 font-mono text-[11px] font-semibold tracking-[0.18em]">
          <p className="text-[#a8a49b]">BASED IN YANGON, MYANMAR</p>
          <button
            type="button"
            onClick={() => goTo('about')}
            className="text-[#e8262d] transition-colors hover:text-[#f2b33d]"
          >
            SCROLL TO EXPLORE
          </button>
        </div>
      </div>
    </section>
  );
}
