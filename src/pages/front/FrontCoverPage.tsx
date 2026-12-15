import React from 'react';
import { MagazinePage } from '../../components/layout/MagazinePage';

export const FrontCoverPage: React.FC = () => (
  <MagazinePage
    pageNumber={1}
    sectionTitle="Front Cover"
    variant="mahogany-bleed"
    hideChrome
  >
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-mahogany text-cream">
      <img
        alt="A botanical illustration intertwines a human profile with circuitry"
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        src="/images/cover-art.jpg"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-mahogany/65 via-transparent to-mahogany/95" />

      <header className="relative z-10 flex items-start justify-between p-[0.7in] pb-0 font-sans text-[10px] uppercase tracking-[0.2em]">
        <span className="font-semibold">Human After All</span>
        <span>Issue 01 · 2026</span>
      </header>

      <div className="relative z-10 px-[0.7in] pb-[0.72in]">
        <p className="mb-3 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-terracotta">
          A field guide to being human in a digital age
        </p>
        <h1 className="max-w-[6.5in] font-display text-[58px] font-bold leading-[1.05] tracking-tight text-cream">
          Human
          <br />
          After All
        </h1>
        <div className="mt-7 flex items-end justify-between gap-6 border-t border-cream/35 pt-4">
          <p className="max-w-[4.5in] font-body text-[15px] italic leading-relaxed text-cream/90">
            Personality, persuasion, and finding our footing alongside
            technology.
          </p>
          <span className="shrink-0 font-sans text-[9px] uppercase tracking-[0.18em] text-cream/75">
            UST College of Science · 3CSC
          </span>
        </div>
      </div>
    </div>
  </MagazinePage>
);