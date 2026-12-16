import React from 'react';
import { MagazinePage } from '../../components/layout/MagazinePage';
import type { CitationEntry } from '../../types/magazine';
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

const formatApa = (entry: CitationEntry): React.ReactNode => {
  const dateParts = entry.fullApa.match(
    /^([\s\S]+?\((?:\d{4}[a-z]?|n\.d\.)(?:,\s[^)]*)?\)\.\s)([\s\S]+)$/
  );
  if (!dateParts) return entry.fullApa;

  const [, authorAndDate, rest] = dateParts;
  const journal = rest.match(
    /^([\s\S]+?)\.\s+([^,]+),\s+(\d+(?:\.\d+)?)(\(\d+\))?(,\s[\s\S]+)$/
  );
  if (journal) {
    return (
      <>
        {authorAndDate}
        {journal[1]}. <em>{journal[2]}</em>, <em>{journal[3]}</em>
        {journal[4]}
        {journal[5]}
      </>
    );
  }

  const proceedings = rest.match(
    /^([\s\S]+?)\.\s+(Proceedings of [\s\S]+?)\.\s+([\s\S]+)$/
  );
  if (proceedings) {
    return (
      <>
        {authorAndDate}
        {proceedings[1]}. <em>{proceedings[2]}</em>. {proceedings[3]}
      </>
    );
  }

  const editedChapter = rest.match(
    /^([\s\S]+?)\.\s+(In\s+[\s\S]+?\(Ed(?:s)?\.\),\s+)([\s\S]+)$/
  );
  if (editedChapter) {
    const book = editedChapter[3].match(
      /^([\s\S]+?)\s+\(Vol\.\s+(\d+)([\s\S]+)$/
    );
    return (
      <>
        {authorAndDate}
        {editedChapter[1]}. {editedChapter[2]}
        <em>{book ? book[1] : editedChapter[3]}</em>
        {book && (
          <>
            {' (Vol. '}
            {book[2]}
            {book[3]}
          </>
        )}
      </>
    );
  }

  const courseTextChapter = rest.match(
    /^([\s\S]+?\.\s+In\s+)([\s\S]+?)(\.\s+Bay Path University\.)$/
  );
  if (courseTextChapter) {
    return (
      <>
        {authorAndDate}
        {courseTextChapter[1]}
        <em>{courseTextChapter[2]}</em>
        {courseTextChapter[3]}
      </>
    );
  }

  const titleEnd = rest.indexOf('. ');
  if (titleEnd < 0) return <>{authorAndDate}<em>{rest}</em></>;

  return (
    <>
      {authorAndDate}
      <em>{rest.slice(0, titleEnd)}</em>
      {rest.slice(titleEnd)}
    </>
  );
};

const ReferenceList: React.FC<{
  entries: CitationEntry[];
  compact?: boolean;
}> = ({ entries, compact = false }) => (
  <ol
    className={`${compact ? 'space-y-1.5' : 'space-y-2.5'} font-body text-[10px] leading-[1.48] text-charcoal`}
  >
    {entries.map((entry) => (
      <li key={entry.id} className="hanging-indent break-words">
        {formatApa(entry)}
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
    <div className="flex h-full flex-col gap-2">
      <header className="border-b border-mahogany/20 pb-2.5">
        <p className="font-sans text-[8.5px] font-bold uppercase tracking-[0.18em] text-terracotta">
          Back Matter • 02
        </p>
        <h1 className="mt-1 font-display text-[19px] font-bold leading-tight text-mahogany">
          References, Acknowledgments &amp; Ethical AI
        </h1>
      </header>

      <ReferenceList entries={secondReferencePage} compact />

      <section className="rounded-md border border-mahogany/20 bg-white/85 p-2.5">
        <h2 className="font-display text-[11px] font-bold text-mahogany">
          Visual Assets, Infographics &amp; Interactive Media Attribution
        </h2>
        <ol className="mt-1.5 space-y-1 font-body text-[8.8px] leading-[1.38] text-charcoal">
          <li className="hanging-indent break-words">
            Ilano, D. A. E., &amp; Cupalao, A. J. E. (2026).{' '}
            <em>Self &amp; System: Interactive psychological connections game</em>{' '}
            [Web application]. Vercel.{' '}
            <a
              href="https://connections-perdev.vercel.app/connections.html"
              target="_blank"
              rel="noreferrer"
              className="text-mahogany underline decoration-terracotta/50 underline-offset-2"
            >
              https://connections-perdev.vercel.app/connections.html
            </a>
          </li>
          <li className="hanging-indent break-words">
            Pinterest. (n.d.).{' '}
            <em>Business casual professional attire inspiration</em>{' '}
            [Photograph]. Pinterest.{' '}
            <a
              href="https://www.pinterest.com/pin/956733514601974308/"
              target="_blank"
              rel="noreferrer"
              className="text-mahogany underline decoration-terracotta/50 underline-offset-2"
            >
              https://www.pinterest.com/pin/956733514601974308/
            </a>
          </li>
          <li className="hanging-indent break-words">
            Pinterest. (n.d.).{' '}
            <em>Business formal and smart casual professional attire inspiration</em>{' '}
            [Photograph]. Pinterest.{' '}
            <a
              href="https://www.pinterest.com/pin/678214025179901090/"
              target="_blank"
              rel="noreferrer"
              className="text-mahogany underline decoration-terracotta/50 underline-offset-2"
            >
              https://www.pinterest.com/pin/678214025179901090/
            </a>
          </li>
          <li className="hanging-indent break-words">
            Human After All Editorial Art Team. (2026).{' '}
            <em>
              Botanical-circuit front cover artwork and AI-assisted business
              formal lookbook figure
            </em>{' '}
            [Editorial illustrations curated by J. J. C. Roxas &amp; A. B.
            Buenafe; original vector SVG diagrams engineered by E. J. Santiago
            &amp; 3CSC Editorial Board]. University of Santo Tomas, College of
            Information and Computing Sciences.
          </li>
        </ol>
      </section>

      <section className="rounded-md border border-mahogany/20 bg-white/85 p-3">
        <h2 className="font-display text-[12px] font-bold text-mahogany">
          Acknowledgments
        </h2>
        <p className="mt-1 font-body text-[9.6px] leading-[1.42] text-charcoal">
          We thank Inst. Lowel Urian, MAEd, F-ELECK Personality Development
          &amp; SOUP Facilitator; the UST College of Information and Computing
          Sciences (Section 3CSC); and the seven-member Editorial Board
          for their guidance, collaboration, and contributions.
        </p>
      </section>

      <section className="rounded-md border border-terracotta/35 bg-[#F6EFE6] p-3">
        <h2 className="font-display text-[12px] font-bold text-mahogany">
          Technical Colophon &amp; UST CICS AI Ethics Statement
        </h2>
        <p className="mt-1 font-body text-[9.6px] leading-[1.42] text-charcoal">
          All seven feature essays, personal reflections, and growth roadmaps
          are authentically human-authored and verified against peer-reviewed
          sources. The initial Canva/Genially proposal evolved into a custom
          React, TypeScript, and Tailwind CSS web-flipbook and print-to-PDF
          engine. Generative AI was used transparently only as an assistive aid
          for layout engineering and original editorial illustrations; it did
          not author the feature writing or replace source verification and
          editorial accountability.
        </p>
      </section>
    </div>
  </MagazinePage>
);