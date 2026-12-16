import React from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { GAME_GITHUB_URL, getMemberGithubUrl } from '../../data/frontMatterData';
import { MagazinePage } from '../../components/layout/MagazinePage';
import { GAME_VERCEL_URL } from './GamePage';

interface BackCoverPageProps {
  onNavigate: (pageNumber: number) => void;
}

const CONTRIBUTORS = [
  { name: 'Antonio III B. Buenafe', role: 'Editor-in-Chief' },
  { name: 'Althea Kate P. Fian', role: 'Content & Copy Editor' },
  { name: 'Marc Stephen S. Pangan', role: 'Proposal & Logistics Manager' },
  {
    name: 'Andrei Jonathan E. Cupalao',
    role: 'Production & Media Coordinator',
  },
  {
    name: 'Dwayne Anthony E. Ilano',
    role: 'Interactive Content & Ethics Coordinator',
  },
  { name: 'Joshua Jakob C. Roxas', role: 'Art & Layout Director' },
  {
    name: 'Ethan J. Santiago',
    role: 'Visual Assets & Infographics Specialist',
  },
];

export const BackCoverPage: React.FC<BackCoverPageProps> = ({ onNavigate }) => {
  return (
    <MagazinePage
      pageNumber={35}
      sectionTitle="Back Cover"
      variant="mahogany-bleed"
      hideChrome
    >
      {/* Subtle Botanical + Circuit Line Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 816 1056"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        fill="none"
      >
        <circle
          cx="408"
          cy="528"
          r="255"
          stroke="#D27D67"
          strokeWidth="1.2"
        />
        <circle
          cx="408"
          cy="528"
          r="195"
          stroke="#EADDCF"
          strokeWidth="0.9"
          strokeDasharray="5 5"
        />
        <path
          d="M270 528 H365 L395 498 H465 M408 273 V360 M408 696 V783"
          stroke="#D27D67"
          strokeWidth="1.5"
        />
        <circle cx="270" cy="528" r="4" fill="#D27D67" />
        <circle cx="465" cy="498" r="4" fill="#EADDCF" />
        <circle cx="408" cy="273" r="4" fill="#EADDCF" />
        <circle cx="408" cy="783" r="4" fill="#D27D67" />
      </svg>

      <div
        className="relative z-10 flex h-full w-full flex-col justify-between"
        style={{ padding: '0.65in 0.7in 0.6in 0.7in' }}
      >
        {/* Top Institutional Header */}
        <div className="flex items-center justify-between border-b border-cream/25 pb-3 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-cream/80">
          <span>Human After All • Closing Colophon</span>
          <span className="text-terracotta">Issue 01 • December 2026</span>
        </div>

        {/* Center Editorial Synthesis & Contributors */}
        <div className="mx-auto max-w-lg text-center">
          <p className="font-sans text-[10.5px] font-bold uppercase tracking-[0.26em] text-terracotta">
            Code Systems • Cultivate Character
          </p>

          <h2 className="mt-3 font-display text-[40px] font-bold leading-[1.1] text-cream">
            Human <span className="font-normal italic text-terracotta">After</span>{' '}
            All
          </h2>

          <p className="mt-4 font-body text-[13.5px] italic leading-relaxed text-cream/90">
            &ldquo;The ultimate task for those building the digital future is
            not merely to write optimal code for machines, but to architect
            habits, teams, and environments that honor the developing human
            mind.&rdquo;
          </p>

          <div className="mx-auto my-6 h-px w-24 bg-terracotta/60" />

          {/* 7-Member Editorial Board Roster */}
          <div className="rounded-md border border-cream/20 bg-black/15 px-5 py-4 backdrop-blur-2xs">
            <p className="font-sans text-[9px] font-bold uppercase tracking-[0.22em] text-terracotta">
              3CSC Editorial Collective
            </p>
            <ul className="mt-2.5 space-y-1 font-sans text-[10px] tracking-wide text-cream/90">
              {CONTRIBUTORS.map(({ name, role }) => {
                const githubUrl = getMemberGithubUrl(name);
                return (
                  <li key={name}>
                    {githubUrl ? (
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="transition hover:text-terracotta underline-offset-2 hover:underline"
                      >
                        {name}
                      </a>
                    ) : (
                      name
                    )}{' '}
                    • {role}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Interactive Navigation Actions */}
          <div className="mt-6 flex items-center justify-center gap-3 font-sans text-[10px]">
            <a
              href="#page-2"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(2);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-cream/35 bg-white/10 px-4 py-2 font-semibold uppercase tracking-wider text-cream transition hover:border-terracotta hover:bg-terracotta"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Contents</span>
            </a>

            <a
              href={GAME_VERCEL_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-4 py-2 font-semibold uppercase tracking-wider text-white transition hover:bg-terracotta/90"
            >
              <span>Play Self &amp; System</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <a
              href={GAME_GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-cream/35 bg-white/10 px-4 py-2 font-semibold uppercase tracking-wider text-cream transition hover:border-terracotta hover:bg-terracotta"
            >
              <span>Game Source</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Official UST CICS Colophon */}
        <div className="border-t border-cream/25 pt-3.5 text-center font-sans">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-cream">
            University of Santo Tomas • College of Information and Computing
            Sciences
          </p>
          <p className="mt-0.5 text-[9.5px] tracking-[0.14em] text-cream/75 uppercase">
            Department of Computer Science • BS Computer Science (Section 3CSC)
            • AY 2026–2027
          </p>
          <p className="mt-0.5 text-[9px] tracking-[0.14em] text-terracotta uppercase">
            Science Outcomes-Based Unifying Project (SOUP) • F-ELECK:
            Personality Development
          </p>
        </div>
      </div>
    </MagazinePage>
  );
};