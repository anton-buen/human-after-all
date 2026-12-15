import React, { useState } from 'react';
import { MagazinePage } from '../../components/layout/MagazinePage';

export const CoverProofPage: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <MagazinePage
      pageNumber={1}
      sectionTitle="Front Cover"
      variant="mahogany-bleed"
      hideChrome
    >
      {/* Background Cover Artwork from Checkpoint 0 (/public/images/cover-art.jpg) */}
      {!imgFailed ? (
        <img
          src="/images/cover-art.jpg"
          alt="Human After All editorial cover illustration blending botanical leaves and geometric circuit traces"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />
      ) : (
        /* Graceful Vector Fallback if cover-art.jpg is named .jpeg or not moved yet */
        <svg
          aria-hidden="true"
          viewBox="0 0 816 1056"
          className="absolute inset-0 h-full w-full"
          fill="none"
        >
          <circle
            cx="408"
            cy="680"
            r="230"
            stroke="#D27D67"
            strokeOpacity="0.32"
            strokeWidth="1.5"
          />
          <circle
            cx="408"
            cy="680"
            r="175"
            stroke="#EADDCF"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <path
            d="M320 850 C330 720, 350 580, 420 520 C475 475, 520 535, 515 615 C512 668, 478 712, 442 742 L442 850"
            stroke="#EADDCF"
            strokeWidth="2"
            strokeOpacity="0.7"
          />
          <path
            d="M275 680 H365 L395 650 H460"
            stroke="#D27D67"
            strokeWidth="1.75"
          />
          <circle cx="275" cy="680" r="4" fill="#D27D67" />
          <circle cx="460" cy="650" r="4" fill="#EADDCF" />
        </svg>
      )}

      {/* Subtle top gradient so masthead typography stays razor-sharp over artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#4A2C2A]/95 via-[#4A2C2A]/45 to-[#2D1918]/80"
      />

      {/* Editorial Cover Typography Layer */}
      <div
        className="relative z-10 flex h-full w-full flex-col justify-between"
        style={{ padding: '0.6in 0.65in 0.55in 0.65in' }}
      >
        {/* Top Institutional Masthead */}
        <div>
          <div className="flex items-center justify-between border-b border-cream/30 pb-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-cream/85">
            <span>University of Santo Tomas • College of Science</span>
            <span className="text-terracotta">Issue 01 • AY 2026–2027</span>
          </div>

          <p className="mt-5 font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-terracotta">
            BS Computer Science (3CSC) • F-ELECK: Personality Development
          </p>

          <h1 className="mt-2.5 font-display text-[64px] font-bold leading-[1.03] tracking-tight text-cream">
            Human
            <br />
            <span className="italic font-normal text-terracotta">After</span> All
          </h1>

          <p className="mt-4 max-w-md font-body text-[14.5px] leading-relaxed text-cream/90">
            Synthesizing psychological frameworks, cognitive agency, and
            human-centered artificial intelligence for future technologists.
          </p>
        </div>

        {/* Bottom Issue Strip */}
        <div className="border-t border-cream/30 pt-3.5">
          <div className="flex items-end justify-between gap-6">
            <div className="space-y-1 font-sans text-[10px] tracking-[0.15em] text-cream/80 uppercase">
              <p className="font-semibold text-terracotta">
                Inside This Unifying Project
              </p>
              <p>
                Personality Architecture • Big Five &amp; Persuasion •
                Psycho-Cybernetics • Enclothed Cognition • Digital Ergonomics
              </p>
            </div>
            <div className="shrink-0 border border-terracotta/60 bg-mahogany/85 px-3 py-1.5 text-right font-sans">
              <span className="block text-[8.5px] uppercase tracking-[0.2em] text-terracotta">
                SOUP Publication
              </span>
              <span className="text-[11px] font-bold tracking-wider text-cream">
                DECEMBER 2026
              </span>
            </div>
          </div>
        </div>
      </div>
    </MagazinePage>
  );
};