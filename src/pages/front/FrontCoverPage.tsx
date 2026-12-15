import React from 'react';
import { MagazinePage } from '../../components/layout/MagazinePage';

export const FrontCoverPage: React.FC = () => (
  <MagazinePage
    pageNumber={1}
    sectionTitle="Front Cover"
    variant="mahogany-bleed"
    hideChrome
  >
    <div className="relative h-full w-full overflow-hidden bg-mahogany text-cream">
      <img
        alt="A botanical illustration intertwines a human profile with circuitry"
        className="absolute inset-0 h-full w-full object-cover object-bottom"
        src="/images/cover-art.jpg"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#4A2C2A]/95 via-[#4A2C2A]/35 to-[#2D1918]/75" />

      <div
        className="relative z-10 flex h-full w-full flex-col justify-between"
        style={{ padding: '0.6in 0.65in 0.55in 0.65in' }}
      >
        <div>
          <div className="flex items-center justify-between border-b border-cream/30 pb-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-cream/85">
            <span>UNIVERSITY OF SANTO TOMAS • COLLEGE OF SCIENCE</span>
            <span className="text-terracotta">ISSUE 01 • AY 2026–2027</span>
          </div>
          <p className="mt-5 font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-terracotta">
            BS COMPUTER SCIENCE (3CSC) • F-ELECK: PERSONALITY DEVELOPMENT
          </p>
          <h1 className="mt-2.5 font-display text-[64px] font-bold leading-[1.03] tracking-tight text-cream">
            Human
            <br />
            <span className="font-normal italic text-terracotta">After</span>{' '}
            All
          </h1>
          <p className="mt-4 max-w-md font-body text-[14.5px] leading-relaxed text-cream/90">
            Synthesizing psychological frameworks, cognitive agency, and
            human-centered artificial intelligence for future technologists.
          </p>
        </div>

        <div className="flex items-end justify-between gap-6 border-t border-cream/30 pt-3.5">
          <div className="space-y-1 font-sans text-[10px] uppercase tracking-[0.15em] text-cream/80">
            <p className="font-semibold text-terracotta">
              INSIDE THIS UNIFYING PROJECT
            </p>
            <p>
              PERSONALITY ARCHITECTURE • BIG FIVE &amp; PERSUASION •
              PSYCHO-CYBERNETICS • ENCLOTHED COGNITION • DIGITAL ERGONOMICS
            </p>
          </div>
          <div className="shrink-0 border border-terracotta/60 bg-mahogany/85 px-3 py-1.5 text-right font-sans">
            <p className="text-[8.5px] text-terracotta">SOUP PUBLICATION</p>
            <p className="text-[11px] font-bold text-cream">DECEMBER 2026</p>
          </div>
        </div>
      </div>
    </div>
  </MagazinePage>
);