'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

import Reveal from '@/components/reveal';
import { projects } from '@/data/projects';

interface FolderItem {
  name: string;
  count?: number;
}

interface Folder {
  id: string;
  count: number;
  label: string;
  items: FolderItem[];
}

const folders: Folder[] = [
  {
    id: 'projects',
    count: projects.length,
    label: 'Projects',
    items: [
      { name: 'AtuThin' },
      { name: 'Database Engineering Studio' },
      { name: 'Mm Cut' },
      { name: 'Mm Speech' },
    ],
  },
  {
    id: 'skills',
    count: 75,
    label: 'Skills',
    items: [
      { name: 'Programming Languages & Core Tech', count: 29 },
      { name: 'System Administration, DevOps & Tools', count: 16 },
      { name: 'Cybersecurity & Ethical Hacking', count: 10 },
      { name: 'Mobile & Cross-Platform Development', count: 5 },
      { name: 'Teaching, Management & Content Creation', count: 10 },
      { name: 'Business Ventures, Supply Chain & Architecture', count: 5 },
    ],
  },
  {
    id: 'services',
    count: 4,
    label: 'Services',
    items: [
      { name: 'Product engineering' },
      { name: 'Web & mobile apps' },
      { name: 'AI & automation' },
      { name: 'Teaching & mentoring' },
    ],
  },
];

/** Rotation (deg) for each fanned mini-card, closed and open. */
function fanRotation(index: number, total: number, open: boolean): number {
  const spread = open ? 2 : 4;
  return (index - (total - 1) / 2) * spread;
}

function FolderCard({ folder }: { folder: Folder }) {
  const [open, setOpen] = useState(false);
  const panelId = `folder-stats-${folder.id}-panel`;

  return (
    <div className="relative h-full pt-4">
      {/* Folder tab */}
      <div
        aria-hidden="true"
        className="absolute left-6 top-0 h-6 w-28 rounded-t-[16px] border border-b-0 border-white/10 bg-white/[0.09] backdrop-blur-xl"
      />
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${folder.count} ${folder.label} — ${open ? 'close' : 'open'} folder`}
        onClick={() => setOpen((value) => !value)}
        className="relative block w-full rounded-[24px] border border-white/10 bg-white/[0.06] p-6 text-left shadow-[0_24px_55px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-colors duration-300 hover:border-[#2563EB]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9C2FF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050B1E] motion-reduce:transition-none sm:p-7"
      >
        {/* Fanned mini-cards */}
        <span className="relative block transition-all duration-500 motion-reduce:transition-none" style={{ height: open ? 88 + (folder.items.length - 1) * 42 : 160 }} aria-hidden="true">
          {folder.items.map((item, index) => (
            <span
              key={item.name}
              className={`absolute left-1/2 top-2 flex ${open ? 'h-20 w-[88%]' : 'h-28 w-[82%]'} items-start justify-between gap-2 rounded-[16px] border border-white/15 bg-gradient-to-br from-[#2563EB]/45 via-[#0A1633]/90 to-[#050B1E]/95 px-4 py-3 shadow-[0_14px_30px_rgba(0,0,0,0.4)] transition-all duration-500 motion-reduce:transition-none`}
              style={{
                transform: `translateX(calc(-50% + ${open ? (index - (folder.items.length - 1) / 2) * 6 : 0}px)) translateY(${open ? index * 42 : index * 3}px) rotate(${fanRotation(index, folder.items.length, open)}deg)`,
                transformOrigin: '50% 140%',
                zIndex: index,
              }}
            >
              <span className={`min-w-0 break-words text-[12px] font-bold leading-tight text-[#F4F7FF] line-clamp-2 transition-opacity duration-300 ${!open && index < folder.items.length - 1 ? 'opacity-0' : 'opacity-100'}`}>
                {item.name}
              </span>
              {typeof item.count === 'number' ? (
                <span className="shrink-0 rounded-full bg-[#2563EB] px-2 py-0.5 text-[11px] font-bold text-white">
                  {item.count}
                </span>
              ) : null}
            </span>
          ))}
        </span>

        <span className="mt-2 flex items-end justify-between gap-4">
          <span>
            <span className="block text-[56px] font-extrabold leading-none tracking-[-0.03em] text-[#F4F7FF]">
              {folder.count}
            </span>
            <span className="mt-2 block text-[13px] font-bold uppercase tracking-[0.18em] text-[#A9C2FF]">
              {folder.label}
            </span>
          </span>
          <span
            aria-hidden="true"
            className={`mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#C7D7FF] transition-transform duration-300 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
          >
            <ChevronDown className="h-5 w-5" aria-hidden="true" />
          </span>
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-label={`${folder.label} inside the folder`}
        hidden={!open}
        className="relative mt-3 rounded-[24px] border border-white/[0.08] bg-white/[0.04] p-5 backdrop-blur-xl"
      >
        <ul className="space-y-2.5">
          {folder.items.map((item) => (
            <li
              key={item.name}
              className="flex items-center justify-between gap-3 rounded-[16px] border border-[#2563EB]/25 bg-[#2563EB]/10 px-4 py-3"
            >
              <span className="min-w-0 break-words text-[14px] font-semibold text-[#F4F7FF]">
                {item.name}
              </span>
              {typeof item.count === 'number' ? (
                <span className="shrink-0 rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[12px] font-bold text-white">
                  {item.count}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function FolderStats() {
  return (
    <section
      aria-label="Projects, skills and services at a glance"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#050B1E] to-[#0A1633] font-sans text-[#F4F7FF]"
    >
      <div className="topo-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <p className="inline-flex items-center rounded-full border border-[#2563EB]/40 bg-[#2563EB]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#A9C2FF]">
            At a glance
          </p>
          <h2 className="mt-7 text-[clamp(36px,5.4vw,64px)] font-extrabold leading-[1.02] tracking-[-0.03em]">
            Everything, <span className="text-[#2563EB]">filed neatly.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-[16px] leading-[1.75] text-[#9FB0CC]">
            Tap a folder to fan it open and see what is inside.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          {folders.map((folder, index) => (
            <Reveal key={folder.id} delay={index * 0.05} className="h-full">
              <FolderCard folder={folder} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FolderStats;
