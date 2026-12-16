import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MagazinePage } from '../../components/layout/MagazinePage';
import {
  FULL_ISSUE_TOC,
  getMemberGithubUrl,
  UN_SDGS,
} from '../../data/frontMatterData';

interface EditorsNoteTocPageProps {
  onNavigate: (pageNumber: number) => void;
}

const ISSUE_METRICS = [
  { value: '07', label: '3CSC Authors' },
  { value: '35', label: 'Editorial Pages' },
  { value: '03', label: 'Course Units' },
  { value: '36', label: 'APA 7th Sources' },
];

export const EditorsNoteTocPage: React.FC<EditorsNoteTocPageProps> = ({
  onNavigate,
}) => {
  const editorGithubUrl = getMemberGithubUrl('Antonio III B. Buenafe');

  return (
    <MagazinePage
      pageNumber={2}
      sectionTitle="Front Matter • Editor's Note & Contents"
      footerLeft="Human After All • Issue 01 Overview"
    >
      <div className="grid h-full grid-cols-12 gap-5 print:pb-7">
        {/* Left Column: Editor's Note, Issue Metrics & UN SDGs */}
        <div className="col-span-5 flex h-full flex-col gap-2.5 border-r border-mahogany/15 pr-4">
          <div>
            <span className="inline-block rounded-sm bg-mahogany px-2 py-0.5 font-sans text-[8.5px] font-semibold uppercase tracking-[0.18em] text-cream">
              Editor&apos;s Note
            </span>
            <h1 className="mt-2 font-display text-[18.5px] font-bold leading-snug text-mahogany">
              Code, Character, and Collaborative Agency
            </h1>

            <div className="mt-2.5 space-y-2 font-body text-[10.3px] leading-[1.48] text-charcoal/95">
              <p>
                As Computer Science juniors at UST College of Information and
                Computing Sciences (CICS), we spend our days optimizing algorithms,
                debugging architectures, and building alongside generative AI.
                Yet the hardest system we will ever maintain is not written in
                syntax—it is our own personality, self-concept, and
                interpersonal presence.
              </p>
              <p>
                <em>Human After All</em> unites seven voices from 3CSC to
                translate empirical psychology into practical growth roadmaps
                for future technologists. Producing this issue tested our team
                dynamics firsthand: negotiating equal four-page authorship
                across all seven members, auditing one another&apos;s drafts for
                authentic vulnerability and APA 7th rigor, and combining copy
                editing, illustration, and frontend engineering into one
                cohesive publication.
              </p>
              <p>
                We view AI not as a substitute for human thought, but as a daily
                learning partner—one requiring vigilance, empathy, and ethical
                ownership.
              </p>
            </div>

            <div className="mt-3 border-l-2 border-terracotta pl-2.5 font-sans">
              <p className="text-[10.5px] font-bold text-mahogany">
                {editorGithubUrl ? (
                  <a
                    href={editorGithubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-terracotta hover:underline decoration-terracotta/70 underline-offset-2"
                  >
                    Antonio III B. Buenafe
                  </a>
                ) : (
                  'Antonio III B. Buenafe'
                )}
              </p>
              <p className="text-[9px] uppercase tracking-[0.14em] text-terracotta">
                Editor-in-Chief • 3CSC
              </p>
            </div>
          </div>

          {/* Issue Architecture Stats Grid */}
          <div className="grid grid-cols-2 gap-1.5">
            {ISSUE_METRICS.map((m) => (
              <div
                key={m.label}
                className="rounded border border-mahogany/15 bg-white/75 px-2.5 py-1 font-sans"
              >
                <span className="block font-display text-[14px] font-bold leading-none text-terracotta">
                  {m.value}
                </span>
                <span className="mt-0.5 block text-[8.5px] font-semibold uppercase tracking-wider text-mahogany/80">
                  {m.label}
                </span>
              </div>
            ))}
          </div>

          {/* UN SDGs Addressed */}
          <div className="rounded-md border border-mahogany/20 bg-[#F6EFE6] p-2.5">
            <p className="font-sans text-[8.5px] font-bold uppercase tracking-[0.18em] text-terracotta">
              UN Sustainable Development Goals
            </p>
            <div className="mt-2 space-y-1.5">
              {UN_SDGS.map((sdg) => (
                <div
                  key={sdg.code}
                  className="border-t border-mahogany/10 pt-1.5 first:border-t-0 first:pt-0"
                >
                  <p className="font-sans text-[9.8px] font-bold text-mahogany">
                    <span className="text-terracotta">{sdg.code}:</span>{' '}
                    {sdg.title}
                  </p>
                  <p className="font-body text-[9.6px] leading-[1.4] text-charcoal/85">
                    {sdg.rationale}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive 35-Page Table of Contents */}
        <div className="col-span-7 flex h-full flex-col gap-2.5">
          <div className="flex items-baseline justify-between border-b border-mahogany/20 pb-2">
            <div>
              <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                Interactive Directory
              </p>
              <h2 className="font-display text-[20px] font-bold text-mahogany">
                Table of Contents
              </h2>
            </div>
            <span className="font-sans text-[9.5px] uppercase tracking-[0.14em] text-mahogany/65">
              35 Pages • Click Any Entry
            </span>
          </div>

          <div className="space-y-1.5">
            {FULL_ISSUE_TOC.map((entry) => (
              <a
                key={entry.pageRange}
                href={`#page-${entry.startPage}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(entry.startPage);
                }}
                className="group flex items-center justify-between rounded border border-mahogany/15 bg-white/75 px-2.5 py-1.5 transition hover:border-terracotta hover:bg-white"
              >
                <div className="pr-3">
                  <div className="flex items-center gap-2">
                    <span className="font-sans text-[8.5px] font-bold uppercase tracking-[0.15em] text-terracotta">
                      {entry.category}
                    </span>
                    {entry.author && (
                      <>
                        <span className="text-mahogany/30">•</span>
                        <span className="font-sans text-[9.2px] font-medium text-mahogany/75">
                          {entry.author}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="mt-0.5 font-display text-[11.8px] font-bold leading-snug text-mahogany group-hover:text-terracotta">
                    {entry.title}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="rounded bg-mahogany px-2 py-0.5 font-sans text-[9.5px] font-semibold tracking-wider text-cream">
                    {entry.pageRange}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-terracotta opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 print:hidden" />
                </div>
              </a>
            ))}
          </div>

          <div className="rounded border border-terracotta/40 bg-mahogany px-3.5 py-2 text-cream">
            <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.16em] text-terracotta">
              How to Read This Digital Issue
            </p>
            <p className="mt-0.5 font-body text-[10.2px] leading-snug text-cream/90">
              Click any underlined APA citation to inspect its peer-reviewed
              source, interact with each article&apos;s psychological simulator,
              and test your recall on Page 32 with our{' '}
              <em>Self &amp; System</em> Connections game.
            </p>
          </div>
        </div>
      </div>
    </MagazinePage>
  );
};