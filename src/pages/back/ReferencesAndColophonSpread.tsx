import React from 'react';
import { MagazinePage } from '../../components/layout/MagazinePage';
import { CitationEntry } from '../../types/magazine';
import { SORTED_APA_LIST } from '../../data/citations';

const withoutLeadingArticle = (text: string) => text.replace(/^The\s+/i, '');

const referenceInitial = (entry: CitationEntry) =>
  withoutLeadingArticle(entry.fullApa).trim().charAt(0).toUpperCase();

const sortReferences = (entries: CitationEntry[]) =>
  [...entries].sort((a, b) =>
    withoutLeadingArticle(a.fullApa).localeCompare(
      withoutLeadingArticle(b.fullApa)
    )
  );

const firstReferencePage = sortReferences(
  SORTED_APA_LIST.filter((entry) => {
    const initial = referenceInitial(entry);
    return initial >= 'A' && initial <= 'L';
  })
);

const secondReferencePage = sortReferences(
  SORTED_APA_LIST.filter((entry) => {
    const initial = referenceInitial(entry);
    return initial >= 'M' && initial <= 'W';
  })
);

const ReferenceList: React.FC<{ entries: CitationEntry[] }> = ({ entries }) => (
  <ol className="space-y-2.5 font-body text-[10px] leading-[1.48] text-charcoal">
    {entries.map((entry) => (
      <li key={entry.id} className="break-words pl-4 -indent-4">
        {entry.fullApa}
        {entry.url && (
          <>
            {' '}
            <a
              href={entry.url}
              target="_blank"
              rel="noreferrer"
              className="text-mahogany underline decoration-terracotta/50 underline-offset-2"
            >
              {entry.url}
            </a>
          </>
        )}
      </li>
    ))}
  </ol>
);

export const ReferencesPage1: React.FC = () => (
  <MagazinePage
    pageNumber={33}
    sectionTitle="Back Matter • Master Bibliography"
    footerLeft="APA 7th Edition References • A–L"
  >
    <div className="flex h-full flex-col gap-3">
      <header className="border-b border-mahogany/20 pb-2.5">
        <p className="font-sans text-[8.5px] font-bold uppercase tracking-[0.18em] text-terracotta">
          Back Matter • 01
        </p>
        <h1 className="mt-1 font-display text-[20px] font-bold leading-tight text-mahogany">
          Master References
        </h1>
        <p className="mt-0.5 font-body text-[10px] leading-[1.45] text-charcoal/80">
          APA 7th edition sources, alphabetized by author. Entries continue on
          the following page.
        </p>
      </header>

      <ReferenceList entries={firstReferencePage} />
    </div>
  </MagazinePage>
);

export const ReferencesPage2: React.FC = () => (
  <MagazinePage
    pageNumber={34}
    sectionTitle="Back Matter • Credits & Ethics"
    footerLeft="APA 7th Edition References • M–W"
  >
    <div className="flex h-full flex-col gap-3">
      <header className="border-b border-mahogany/20 pb-2.5">
        <p className="font-sans text-[8.5px] font-bold uppercase tracking-[0.18em] text-terracotta">
          Back Matter • 02
        </p>
        <h1 className="mt-1 font-display text-[19px] font-bold leading-tight text-mahogany">
          References, Acknowledgments &amp; Ethical AI
        </h1>
      </header>

      <ReferenceList entries={secondReferencePage} />

      <section className="rounded-md border border-mahogany/20 bg-white/85 p-3">
        <h2 className="font-display text-[12px] font-bold text-mahogany">
          Acknowledgments
        </h2>
        <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
          This issue is a collaborative work by the seven student contributors
          credited in the masthead. We recognize the research, reflection,
          writing, visual design, and production that each role brought to the
          shared project.
        </p>
      </section>

      <section className="rounded-md border border-terracotta/35 bg-[#F6EFE6] p-3">
        <h2 className="font-display text-[12px] font-bold text-mahogany">
          Ethical AI Colophon
        </h2>
        <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
          AI tools, where used for ideation or drafting, are aids rather than
          authors or evidence. Contributors remain responsible for checking
          claims against cited sources, protecting personal information, and
          reviewing generated material for accuracy, bias, and clarity. Any
          material assistance should be disclosed in accordance with course
          guidance; generated text is not a substitute for firsthand reflection
          or source verification.
        </p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          <div className="rounded border border-mahogany/10 bg-white/75 p-2">
            <h3 className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              Verify
            </h3>
            <p className="mt-0.5 font-body text-[9px] leading-[1.4] text-charcoal">
              Check claims against the cited research and correct errors.
            </p>
          </div>
          <div className="rounded border border-mahogany/10 bg-white/75 p-2">
            <h3 className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              Protect
            </h3>
            <p className="mt-0.5 font-body text-[9px] leading-[1.4] text-charcoal">
              Keep private or identifying information out of prompts.
            </p>
          </div>
          <div className="rounded border border-mahogany/10 bg-white/75 p-2">
            <h3 className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              Own
            </h3>
            <p className="mt-0.5 font-body text-[9px] leading-[1.4] text-charcoal">
              Review and stand behind every published contribution.
            </p>
          </div>
        </div>
      </section>
    </div>
  </MagazinePage>
);