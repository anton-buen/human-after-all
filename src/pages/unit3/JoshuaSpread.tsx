import React, { useState } from 'react';
import { Briefcase, Clock, Sparkles, Video } from 'lucide-react';
import { MagazinePage } from '../../components/layout/MagazinePage';
import { ArticleHeader } from '../../components/editorial/ArticleHeader';
import { CitationLink } from '../../components/editorial/CitationLink';
import { PullQuote } from '../../components/editorial/PullQuote';
import { ReflectionBox } from '../../components/editorial/ReflectionBox';
import { HorizonStrip } from '../../components/editorial/HorizonStrip';

interface LookbookImageProps {
  basePath: string;
  alt: string;
  tierLabel: string;
  imageClassName?: string;
}

const LookbookImage: React.FC<LookbookImageProps> = ({
  basePath,
  alt,
  tierLabel,
  imageClassName = '',
}) => {
  const [attempt, setAttempt] = useState<'jpg' | 'jpeg' | 'fallback'>('jpg');

  const handleError = () => {
    setAttempt((prev) => (prev === 'jpg' ? 'jpeg' : 'fallback'));
  };

  return (
    <div className="h-[188px] w-full overflow-hidden rounded border border-mahogany/15">
      {attempt === 'fallback' ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#F6EFE6] p-3 text-center">
          <svg
            viewBox="0 0 120 120"
            className="h-24 w-24 text-mahogany"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M38 26 L50 18 L60 32 L70 18 L82 26 L94 46 L82 52 L78 40 V102 H42 V40 L38 52 L26 46 Z" />
            <path d="M60 32 V102" stroke="#D27D67" />
          </svg>
          <span className="mt-1 font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            {tierLabel}
          </span>
        </div>
      ) : (
        <img
          src={`${basePath}.${attempt}`}
          alt={alt}
          onError={handleError}
          className={`h-full w-full object-cover object-top ${imageClassName}`}
        />
      )}
    </div>
  );
};

interface DressScenario {
  id: string;
  label: string;
  dailyBaseline: string;
  recommendedTier: string;
  attireFormula: string;
  virtualNote: string;
}

const DRESS_SCENARIOS: DressScenario[] = [
  {
    id: 'hackathon',
    label: '01 • Startup / Lab',
    dailyBaseline: 'Casual / Smart Casual',
    recommendedTier: 'Elevated Smart Casual',
    attireFormula:
      'Tailored polo or crisp neutral button-down, dark neat denim or chinos, and clean minimal leather sneakers.',
    virtualNote:
      'Swap graphic hoodies for a structured knit or collared overshirt under warm front-facing light.',
  },
  {
    id: 'capstone',
    label: '02 • Capstone Defense',
    dailyBaseline: 'Smart Casual Campus Norm',
    recommendedTier: 'Business Casual (+1 Tier)',
    attireFormula:
      'Unstructured blazer or cardigan over a tucked collared shirt/blouse, pressed neutral trousers, and leather loafers or refined flats.',
    virtualNote:
      'Wear full tailored trousers even on Zoom/Meet calls to preserve internal Enclothed Cognition focus.',
  },
  {
    id: 'consultancy',
    label: '03 • Enterprise Tech Interview',
    dailyBaseline: 'Business Casual Office',
    recommendedTier: 'Upper Business Casual / Formal',
    attireFormula:
      'Structured dark blazer or tailored suit separates, crisp collared dress shirt or blouse, and polished closed-toe leather shoes.',
    virtualNote:
      'Check collar symmetry at eye-level camera framing to maximize <0.5s thin-slicing trustworthiness.',
  },
  {
    id: 'quant',
    label: '04 • Quant / Exec Pitch',
    dailyBaseline: 'Business Formal',
    recommendedTier: ' crisp Business Formal',
    attireFormula:
      'Full matching dark tailored suit, pressed collared shirt/blouse, conservative tie, and polished oxford shoes or closed-toe pumps.',
    virtualNote:
      'High-contrast dark tailoring against a neutral uncluttered backdrop projects immediate authority.',
  },
];

const DressContextMatcherWidget: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('capstone');
  const active =
    DRESS_SCENARIOS.find((s) => s.id === selectedId) ?? DRESS_SCENARIOS[1];

  return (
    <div className="rounded-md border border-mahogany/25 bg-[#F6EFE6] p-3.5">
      <div className="flex items-center justify-between border-b border-mahogany/15 pb-2">
        <div className="flex items-center gap-1.5">
          <Briefcase className="h-3.5 w-3.5 text-terracotta" />
          <span className="font-sans text-[9px] font-bold uppercase tracking-[0.15em] text-mahogany">
            Interactive &ldquo;One-Tier-Above&rdquo; Context Matcher (Adam &amp;
            Galinsky, 2012)
          </span>
        </div>
        <span className="font-sans text-[8.5px] font-semibold uppercase tracking-wider text-terracotta print:hidden">
          Select Setting
        </span>
      </div>

      {/* Screen Interactive Switcher */}
      <div className="mt-2.5 space-y-2.5 print:hidden">
        <div className="grid grid-cols-4 gap-1.5">
          {DRESS_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setSelectedId(sc.id)}
              className={`rounded px-2 py-1.5 font-sans text-[9px] font-semibold transition ${
                sc.id === selectedId
                  ? 'bg-mahogany text-cream shadow-sm'
                  : 'border border-mahogany/20 bg-white/90 text-mahogany hover:border-terracotta'
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-5 rounded border border-mahogany/15 bg-white p-2.5 font-sans">
            <span className="block text-[8px] font-bold uppercase tracking-wider text-mahogany/65">
              Org Daily Baseline
            </span>
            <p className="mt-0.5 text-[10px] font-semibold text-charcoal">
              {active.dailyBaseline}
            </p>
            <span className="mt-2 block text-[8px] font-bold uppercase tracking-wider text-terracotta">
              Target Presentation Tier
            </span>
            <p className="mt-0.5 font-display text-[11.5px] font-bold text-mahogany">
              {active.recommendedTier}
            </p>
          </div>

          <div className="col-span-7 rounded border border-terracotta/45 bg-white p-2.5">
            <span className="block font-sans text-[8px] font-bold uppercase tracking-wider text-terracotta">
              Recommended Wardrobe &amp; Hybrid Call Execution
            </span>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              {active.attireFormula}
            </p>
            <p className="mt-1.5 border-t border-mahogany/10 pt-1 font-body text-[9.3px] italic leading-[1.4] text-mahogany/85">
              <strong>Virtual Call Rule:</strong> {active.virtualNote}
            </p>
          </div>
        </div>
      </div>

      {/* Print Static 2x2 Grid */}
      <div className="mt-2.5 hidden grid-cols-2 gap-2 print:grid">
        {DRESS_SCENARIOS.map((sc) => (
          <div
            key={sc.id}
            className="rounded border border-mahogany/20 bg-white p-2"
          >
            <p className="font-sans text-[8.5px] font-bold uppercase text-terracotta">
              {sc.label} → {sc.recommendedTier}
            </p>
            <p className="mt-0.5 font-body text-[9.2px] leading-snug text-charcoal">
              {sc.attireFormula}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const JoshuaPage1: React.FC = () => (
  <MagazinePage
    pageNumber={24}
    sectionTitle="Unit 03 • Enclothed Cognition & Thin Slicing"
    footerLeft="By Joshua Jakob C. Roxas • Art & Layout Director"
  >
    <div className="flex h-full flex-col gap-3.5">
      <ArticleHeader
        unitBadge="Unit 03 • Visual Presence & Cognition"
        title="Dress to Impress: The Cognitive Architecture of Attire"
        subtitle="How wardrobe choices, grooming fundamentals, and half-second thin-slicing cues shape executive focus and professional credibility in tech."
        author="Joshua Jakob C. Roxas"
        role="Art & Layout Director"
      />

      <div className="grid grid-cols-2 gap-4 font-body text-[10.6px] leading-[1.52] text-charcoal">
        <div className="space-y-2.5">
          <p>
            <span className="float-left mr-2 mt-0.5 font-display text-[33px] font-bold leading-[0.85] text-terracotta">
              W
            </span>
            e often hear the phrase &ldquo;Don&apos;t judge a book by its
            cover,&rdquo; yet human perception is hardwired to do exactly that.
            What you wear and how you groom yourself actively reconfigure how
            your brain processes information, makes decisions, and performs
            under pressure. Coined by psychologists Hajo Adam and Adam D.
            Galinsky{' '}
            <CitationLink
              id="adam-galinsky-2012"
              label="(Adam & Galinsky, 2012)"
            />
            , <strong>Enclothed Cognition</strong> describes the systematic
            influence that clothing and personal grooming exert on the
            wearer&apos;s psychological processes and executive cognitive
            control.
          </p>
          <p>
            Two forces drive this effect: first, the symbolic cultural meaning
            attributed to specific attire (such as a lab coat or tailored
            blazer); second, the physical experience of wearing clean,
            well-fitted clothing paired with consistent personal hygiene and
            health fundamentals.
          </p>
        </div>

        <div className="space-y-2.5">
          <p>
            When attire aligns intentionally with one&apos;s goals, it
            reinforces positive self-evaluations, lowers social anxiety, and
            enhances sustained focus and task execution{' '}
            <CitationLink
              id="adam-galinsky-2012"
              label="(Adam & Galinsky, 2012)"
            />
            . Externally, landmark research by Nalini Ambady and Robert
            Rosenthal{' '}
            <CitationLink
              id="ambady-rosenthal-1992"
              label="(Ambady & Rosenthal, 1992)"
            />{' '}
            on <strong>Thin Slicing</strong> proves that observers form enduring
            judgments about competence, intelligence, and trustworthiness in
            exposure windows of <strong>less than half a second</strong>.
          </p>
          <p>
            Computer Science students invest hundreds of hours polishing GitHub
            portfolios to impress employers on paper—yet in live interviews and
            defenses, your attire, grooming, posture, and facial orientation
            communicate reliability before you write a single line of code.
          </p>
        </div>
      </div>

      {/* Dual-Pathway Enclothed Cognition & Thin-Slicing Schematic */}
      <div className="rounded-md border border-mahogany/25 bg-[#F6EFE6] p-3.5">
        <div className="flex items-center justify-between border-b border-mahogany/15 pb-1.5">
          <span className="font-sans text-[9px] font-bold uppercase tracking-[0.16em] text-mahogany">
            Dual-Channel Impact of Intentional Attire: Internal Cognition ×
            External Thin Slicing
          </span>
          <span className="inline-flex items-center gap-1 font-sans text-[8.5px] font-bold text-terracotta">
            <Clock className="h-3 w-3" />
            &lt; 500ms Impression Window
          </span>
        </div>

        <svg
          viewBox="0 0 660 154"
          className="mt-2 h-[142px] w-full"
          role="img"
          aria-label="Schematic linking Symbolic Meaning and Physical Experience to Internal Executive Control and External Thin-Slicing Judgments"
        >
          <defs>
            <marker
              id="attireArrow"
              markerWidth="7"
              markerHeight="7"
              refX="5.5"
              refY="3.5"
              orient="auto"
            >
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#D27D67" />
            </marker>
          </defs>

          {/* Left Inputs */}
          <rect
            x="14"
            y="14"
            width="195"
            height="52"
            rx="6"
            fill="#FFFFFF"
            stroke="#4A2C2A"
            strokeWidth="1.6"
          />
          <text
            x="111"
            y="34"
            textAnchor="middle"
            fill="#4A2C2A"
            fontSize="9.5"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            01 • SYMBOLIC ASSOCIATION
          </text>
          <text
            x="111"
            y="50"
            textAnchor="middle"
            fill="#222222"
            fontSize="9"
            fontFamily="Lora, serif"
          >
            Cultural meaning of tailored attire
          </text>

          <rect
            x="14"
            y="86"
            width="195"
            height="52"
            rx="6"
            fill="#FFFFFF"
            stroke="#D27D67"
            strokeWidth="1.6"
          />
          <text
            x="111"
            y="106"
            textAnchor="middle"
            fill="#D27D67"
            fontSize="9.5"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            02 • PHYSICAL &amp; HYGIENE FIT
          </text>
          <text
            x="111"
            y="122"
            textAnchor="middle"
            fill="#222222"
            fontSize="9"
            fontFamily="Lora, serif"
          >
            Clean, comfortable somatic feel
          </text>

          {/* Center Core */}
          <rect x="242" y="42" width="176" height="68" rx="8" fill="#4A2C2A" />
          <text
            x="330"
            y="68"
            textAnchor="middle"
            fill="#D27D67"
            fontSize="9"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            ENCLOTHED COGNITION
          </text>
          <text
            x="330"
            y="86"
            textAnchor="middle"
            fill="#EADDCF"
            fontSize="9.5"
            fontFamily="Lora, serif"
          >
            Adam &amp; Galinsky (2012)
          </text>

          {/* Right Outputs */}
          <rect
            x="451"
            y="14"
            width="195"
            height="52"
            rx="6"
            fill="#FFFFFF"
            stroke="#4A2C2A"
            strokeWidth="1.6"
          />
          <text
            x="548"
            y="34"
            textAnchor="middle"
            fill="#4A2C2A"
            fontSize="9.5"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            INTERNAL EXECUTIVE FOCUS
          </text>
          <text
            x="548"
            y="50"
            textAnchor="middle"
            fill="#222222"
            fontSize="9"
            fontFamily="Lora, serif"
          >
            Lower anxiety • Higher task control
          </text>

          <rect
            x="451"
            y="86"
            width="195"
            height="52"
            rx="6"
            fill="#FFFFFF"
            stroke="#D27D67"
            strokeWidth="1.6"
          />
          <text
            x="548"
            y="106"
            textAnchor="middle"
            fill="#D27D67"
            fontSize="9.5"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            EXTERNAL THIN SLICING (&lt;0.5s)
          </text>
          <text
            x="548"
            y="122"
            textAnchor="middle"
            fill="#222222"
            fontSize="9"
            fontFamily="Lora, serif"
          >
            Instant competence &amp; trust signal
          </text>

          {/* Connectors */}
          <path
            d="M210 42 L236 64"
            stroke="#D27D67"
            strokeWidth="2"
            markerEnd="url(#attireArrow)"
          />
          <path
            d="M210 112 L236 88"
            stroke="#D27D67"
            strokeWidth="2"
            markerEnd="url(#attireArrow)"
          />
          <path
            d="M420 64 L445 42"
            stroke="#D27D67"
            strokeWidth="2"
            markerEnd="url(#attireArrow)"
          />
          <path
            d="M420 88 L445 112"
            stroke="#D27D67"
            strokeWidth="2"
            markerEnd="url(#attireArrow)"
          />
        </svg>
      </div>

      {/* 3 Pillars Summary Strip */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            01 • Cognitive Bandwidth
          </span>
          <h3 className="mt-0.5 font-display text-[11.5px] font-bold text-mahogany">
            Eliminate Self-Doubt
          </h3>
          <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
            Removing physical discomfort and wardrobe uncertainty frees working
            memory for live algorithmic problem-solving.
          </p>
        </div>

        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            02 • Hygiene Baseline
          </span>
          <h3 className="mt-0.5 font-display text-[11.5px] font-bold text-mahogany">
            Grooming Fundamentals
          </h3>
          <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
            Clean, pressed fabrics and consistent grooming anchor positive
            self-evaluation before external evaluation even begins.
          </p>
        </div>

        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            03 • Macro-Cue Alignment
          </span>
          <h3 className="mt-0.5 font-display text-[11.5px] font-bold text-mahogany">
            Context-Matched Signal
          </h3>
          <p className="mt-1 font-body text-[9.8px] leading-[1.45] text-charcoal">
            Matching organizational expectations ensures thin-slicing cues
            reinforce—rather than distract from—your technical merit.
          </p>
        </div>
      </div>

      <div className="rounded-md border border-terracotta/40 bg-white/80 px-3 py-2.5">
        <h3 className="font-display text-[11.5px] font-bold text-mahogany">
          Dress with intention, not as a disguise
        </h3>
        <div className="mt-1.5 grid grid-cols-3 gap-3 font-body text-[9.8px] leading-[1.45] text-charcoal">
          <p>
            <strong className="font-sans text-mahogany">Match the setting:</strong>{' '}
            Check the organization&apos;s everyday norm and choose one polished
            step that suits the interview or defense.
          </p>
          <p>
            <strong className="font-sans text-mahogany">Protect comfort:</strong>{' '}
            Sit, stand, and reach in the outfit beforehand; remove avoidable
            physical distractions before the high-stakes moment.
          </p>
          <p>
            <strong className="font-sans text-mahogany">Keep your identity:</strong>{' '}
            Use fit and grooming to support focus while retaining the details
            that feel authentic to you.
          </p>
        </div>
      </div>
    </div>
  </MagazinePage>
);

export const JoshuaPage2: React.FC = () => (
  <MagazinePage
    pageNumber={25}
    sectionTitle="Unit 03 • Professional Dress Code Lookbook"
    footerLeft="By Joshua Jakob C. Roxas • Art & Layout Director"
  >
    <div className="flex h-full flex-col gap-4">
      <div>
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-[17px] font-bold text-mahogany">
            Editorial Lookbook: Navigating Professional Dress Codes
          </h2>
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-[0.16em] text-terracotta">
            Visual Presence Matrix
          </span>
        </div>
        <p className="mt-0.5 font-body text-[10.8px] leading-[1.55] text-charcoal">
          Matching your attire to the organizational setting projects competence
          while respecting workplace culture across three foundational tiers:
        </p>
      </div>

      {/* 3 Illustrated Editorial Lookbook Cards */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-md border border-mahogany/20 bg-white/90 p-3">
          <LookbookImage
            basePath="/images/lookbook-formal"
            alt="Editorial illustration of men's and women's Business Formal attire"
            tierLabel="01 • Business Formal"
            imageClassName="scale-[1.08] origin-top-left"
          />
          <div className="mt-2">
            <span className="font-sans text-[8px] font-bold uppercase tracking-wider text-terracotta">
              Authority • Stability • Tradition
            </span>
            <h3 className="font-display text-[11.5px] font-bold text-mahogany">
              1. Business Formal
            </h3>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              <strong>Men:</strong> Full matching tailored dark suits, collared
              dress shirts, matching ties, polished leather dress shoes.{' '}
              <strong>Women:</strong> Conservative dark tailored suits, collared
              blouses, closed-toe leather pumps, flats, or loafers.
            </p>
          </div>

        </div>

        <div className="rounded-md border border-mahogany/20 bg-white/90 p-3">
          <LookbookImage
            basePath="/images/lookbook-business-casual"
            alt="Editorial illustration of men's and women's Business Casual attire"
            tierLabel="02 • Business Casual"
          />
          <div className="mt-2">
            <span className="font-sans text-[8px] font-bold uppercase tracking-wider text-terracotta">
              Competence • Approachability
            </span>
            <h3 className="font-display text-[11.5px] font-bold text-mahogany">
              2. Business Casual
            </h3>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              <strong>Men:</strong> Pressed neutral trousers/chinos, tucked
              button-downs, blazers or sweaters, leather shoes.{' '}
              <strong>Women:</strong> Tailored neutral slacks/skirts, neutral
              blouses with blazers/cardigans, refined flats or pumps.
            </p>
          </div>
        </div>

        <div className="rounded-md border border-mahogany/20 bg-white/90 p-3">
          <LookbookImage
            basePath="/images/lookbook-smart-casual"
            alt="Editorial illustration of men's and women's Smart Casual attire"
            tierLabel="03 • Smart Casual"
          />
          <div className="mt-2">
            <span className="font-sans text-[8px] font-bold uppercase tracking-wider text-terracotta">
              Innovation • Modern Polish
            </span>
            <h3 className="font-display text-[11.5px] font-bold text-mahogany">
              3. Smart Casual
            </h3>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              <strong>Men:</strong> Neutral button-downs or tailored polos,
              chinos or dark trousers, suede shoes or clean minimal sneakers.{' '}
              <strong>Women:</strong> Neutral tops, neat dark denim or chinos,
              casual heels or ballet flats.
            </p>
          </div>
        </div>
      </div>

      {/* Consolidated CS Context Table (Cleaned Split-Cell Glitches) */}
      <div className="overflow-hidden rounded-md border border-mahogany/25 bg-white/90">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-mahogany font-sans text-[8.5px] uppercase tracking-[0.14em] text-cream">
              <th className="w-[20%] px-3 py-2">Dress Code</th>
              <th className="w-[44%] px-3 py-2">Core Wardrobe Specification</th>
              <th className="w-[36%] px-3 py-2">Tech &amp; Industry Context</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-mahogany/15 font-body text-[10px] leading-[1.48] text-charcoal">
            <tr>
              <td className="px-3 py-2 font-sans font-bold text-mahogany">
                Business Formal
              </td>
              <td className="px-3 py-2">
                Tailored dark suits, ties, button-down shirts, conservative
                dresses, closed-toe leather footwear.
              </td>
              <td className="px-3 py-2">
                Quantitative finance, legal tech, executive leadership, and
                high-stakes enterprise pitches.
              </td>
            </tr>
            <tr className="bg-cream/35">
              <td className="px-3 py-2 font-sans font-bold text-mahogany">
                Business Casual
              </td>
              <td className="px-3 py-2">
                Pressed trousers, chinos, blazers, collared shirts, blouses,
                loafers, modest heels.{' '}
                <em>(Avoid blue denim and graphic tees.)</em>
              </td>
              <td className="px-3 py-2">
                Software engineering capstone defenses, mid-size corporate tech
                offices, consulting, and management.
              </td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-sans font-bold text-mahogany">
                Smart Casual
              </td>
              <td className="px-3 py-2">
                Neat dark denim, tailored polo shirts, structured knitwear,
                refined flats, clean minimal sneakers.
              </td>
              <td className="px-3 py-2">
                Creative agencies, tech startups, modern hybrid workplaces,
                hackathons, and daily lab work.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Golden Rule Strip */}
      <div className="rounded-md border border-terracotta/50 bg-mahogany px-3.5 py-3 text-cream">
        <p className="font-body text-[10px] leading-[1.45] text-cream/95">
          <strong className="font-sans text-[9px] uppercase tracking-wider text-terracotta">
            The One-Tier-Above Protocol:
          </strong>{' '}
          Before any interview or defense, audit the organization&apos;s daily
          baseline and deliberately dress one tier above it—eliminating
          self-doubt so your cognitive resources stay locked on technical
          execution.
        </p>
      </div>

      <div className="rounded-md border border-mahogany/20 bg-[#F6EFE6] px-3 py-2.5">
        <h3 className="font-display text-[11.5px] font-bold text-mahogany">
          A quick context scan before you choose
        </h3>
        <div className="mt-1.5 grid grid-cols-3 gap-3 font-body text-[9.8px] leading-[1.45] text-charcoal">
          <p>
            <strong className="font-sans text-mahogany">Read the room:</strong>{' '}
            Look at the team&apos;s usual dress, client contact, and formality
            of the event rather than guessing from job titles alone.
          </p>
          <p>
            <strong className="font-sans text-mahogany">Choose one step up:</strong>{' '}
            Add structure or polish appropriate to the occasion; avoid treating
            a tier as a universal rule for every employer.
          </p>
          <p>
            <strong className="font-sans text-mahogany">Check the whole signal:</strong>{' '}
            Confirm the clothes are clean, comfortable, and consistent with
            your own professional identity.
          </p>
        </div>
        <p className="mt-2 border-t border-mahogany/15 pt-1.5 font-body text-[9.8px] leading-[1.45] text-charcoal">
          If expectations are unclear, ask the recruiter or host what people
          typically wear; use that context rather than relying on a stereotype
          about the company or role.
        </p>
      </div>
    </div>
  </MagazinePage>
);

export const JoshuaPage3: React.FC = () => (
  <MagazinePage
    pageNumber={26}
    sectionTitle="Unit 03 • The Hybrid Workplace & Wardrobe Roadmap"
    footerLeft="By Joshua Jakob C. Roxas • Art & Layout Director"
  >
    <div className="flex h-full flex-col gap-4">
      <div>
        <h2 className="font-display text-[17px] font-bold text-mahogany">
          The Hybrid Workplace &amp; Virtual Presence
        </h2>

        <div className="mt-2 grid grid-cols-2 gap-4 font-body text-[10.6px] leading-[1.52] text-charcoal">
          <p>
            In the modern hybrid workplace, your digital presence carries as
            much weight as your physical entrance. According to{' '}
            <CitationLink
              id="daft-lengel-1986"
              label="Daft and Lengel (1986)"
            />
            , effective communication requires managing{' '}
            <strong>media richness</strong>, and digital screens inherently
            compress the non-verbal cues observers rely upon to gauge
            engagement and reliability.
          </p>
          <p>
            Just as engineers select the right programming language for a
            specific system constraint, hybrid calls demand deliberate attire.
            Maintain your <strong>lower-half professional trousers</strong> on
            video calls to preserve internal Enclothed Cognition benefits{' '}
            <CitationLink
              id="adam-galinsky-2012"
              label="(Adam & Galinsky, 2012)"
            />
            , while framing your camera at eye level with front-facing lighting
            so interviewers read your competence instantaneously.
          </p>
        </div>
      </div>

      {/* 3-Step Actionable Wardrobe Selection Checklist */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
          <div className="flex items-center justify-between">
            <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              Step 01 • Audit Culture
            </span>
            <Video className="h-3.5 w-3.5 text-mahogany/60" />
          </div>
          <h3 className="mt-1 font-display text-[12px] font-bold text-mahogany">
            Identify the Basis
          </h3>
          <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
            Research the organization&apos;s daily dress norm first—whether
            quantitative finance (Business Formal), mid-size software
            consultancy (Business Casual), or agile startup (Smart
            Casual)—so your visual presence aligns with expectations.
            Compare more than one reliable signal, such as team photos and
            recruiter guidance, instead of assuming from a company logo.
          </p>
        </div>

        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
          <div className="flex items-center justify-between">
            <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              Step 02 • Signal Respect
            </span>
            <Sparkles className="h-3.5 w-3.5 text-mahogany/60" />
          </div>
          <h3 className="mt-1 font-display text-[12px] font-bold text-mahogany">
            Elevate (+1 Tier)
          </h3>
          <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
            To boost internal confidence and project high competence,
            deliberately dress one tier above the company&apos;s daily baseline
            for interviews, client demos, or capstone defenses—honoring the
            occasion without feeling out of place.
            Choose one appropriate upgrade in structure or polish rather than
            adding formality without context.
          </p>
        </div>

        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
          <div className="flex items-center justify-between">
            <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              Step 03 • Remove Friction
            </span>
            <Briefcase className="h-3.5 w-3.5 text-mahogany/60" />
          </div>
          <h3 className="mt-1 font-display text-[12px] font-bold text-mahogany">
            Execute the Fit Check
          </h3>
          <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
            Verify that every piece is clean, pressed, well-fitted, and
            physically comfortable ahead of time. Eliminating somatic
            distraction lowers social anxiety and keeps executive focus entirely
            on problem-solving.
            Test sitting, standing, and reaching before the event so fit does
            not become a last-minute distraction.
          </p>
        </div>
      </div>

      <div className="rounded-md border border-terracotta/40 bg-white/80 px-3 py-2.5">
        <h3 className="font-display text-[11.5px] font-bold text-mahogany">
          A short rehearsal for a high-stakes call
        </h3>
        <div className="mt-1.5 grid grid-cols-3 gap-3 font-body text-[9.8px] leading-[1.45] text-charcoal">
          <p>
            <strong className="font-sans text-mahogany">Before:</strong> Set the
            camera at eye level, check the background, and choose a layer that
            fits the organization&apos;s baseline.
          </p>
          <p>
            <strong className="font-sans text-mahogany">During:</strong> Keep
            the posture relaxed and let clear answers, attentive listening, and
            technical evidence carry the conversation.
          </p>
          <p>
            <strong className="font-sans text-mahogany">After:</strong> Note
            which preparation helped you feel focused and what you would change
            next time; do not score your worth by a single impression.
          </p>
        </div>
      </div>

      {/* Interactive Context Matcher */}
      <DressContextMatcherWidget />

      <HorizonStrip
        shortTerm="Assemble and press one reliable Business Casual 'capstone & interview kit' this week so high-stakes days require zero last-minute wardrobe stress."
        longTerm="Leverage intentional grooming and context-calibrated attire across hybrid tech roles to lock in cognitive focus while preserving authentic self-identity."
      />

      <p className="rounded border-l-[3px] border-terracotta bg-[#F6EFE6] px-3 py-2 font-body text-[9.8px] leading-[1.44] text-mahogany">
        A useful outfit supports your work; it does not replace preparation,
        technical skill, or an authentic way of communicating. On video, check
        lighting and eye-level framing as well as clothing so the full signal
        supports clear, comfortable communication.
      </p>
    </div>
  </MagazinePage>
);

export const JoshuaPage4: React.FC = () => (
  <MagazinePage
    pageNumber={27}
    sectionTitle="Unit 03 • Personal Reflection & Style Integration"
    footerLeft="By Joshua Jakob C. Roxas • Art & Layout Director"
  >
    <div className="flex h-full flex-col gap-4">
      <ReflectionBox title="How Changing My Attire Changed My Focus">
        <div className="space-y-3 text-[10.8px] leading-[1.56]">
          <p>
            In the circles I&apos;m a part of, the way you dress communicates a
            lot about what type of person you may be. My wardrobe has always
            been tied to personal values and subcultural identity rather than
            corporate polish. I&apos;ve always valued authenticity over putting
            on an act just to fit into a mold. Over time, though, I realized
            there is a difference between being performative for others and
            being intentional for yourself.
          </p>
          <p>
            While observers do make snap judgments in under half a second based
            on macro-cues{' '}
            <CitationLink
              id="ambady-rosenthal-1992"
              label="(Ambady & Rosenthal, 1992)"
            />
            , I realized that the more important shift happens to me internally.
            The physical experience of feeling put-together actually sharpened
            my focus and lowered my social anxiety{' '}
            <CitationLink
              id="adam-galinsky-2012"
              label="(Adam & Galinsky, 2012)"
            />
            . Now I see it more as locking in instead of faking a personality to
            be more marketable.
          </p>
          <p>
            Reflecting on this has made me much more self-aware about how I
            bridge my personal identity with professional environments.
            Developing awareness in that space has changed how I approach both
            my personal style and my work. I see intentional grooming and
            context-appropriate attire as practical tools for boosting my own
            brand. Whether I&apos;m dressing normally or stepping into a pitch
            meeting, I can stay grounded in who I am while still using what I
            wear to support how I perform.
          </p>
        </div>
      </ReflectionBox>

      <PullQuote
        quote="Over time, I realized there is a difference between being performative for others and being intentional for yourself. Now I see feeling put-together as locking in instead of faking a personality."
        attribution="Joshua Jakob C. Roxas • Personal Self-Analysis"
      />

      {/* Bridging Subcultural Authenticity & Professional Cognition */}
      <div className="rounded-md border border-mahogany/25 bg-white/85 p-3.5">
        <div className="flex items-center justify-between border-b border-mahogany/15 pb-1.5">
          <span className="font-sans text-[9px] font-bold uppercase tracking-[0.16em] text-mahogany">
            Identity Without Compromise: Reframing Professional Presentation
          </span>
          <span className="font-sans text-[8.5px] font-semibold text-terracotta">
            Authenticity × Enclothed Cognition
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-3 gap-2.5">
          <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
            <span className="font-sans text-[8.2px] font-bold uppercase tracking-wider text-mahogany/70">
              Old Assumption • Performative Act
            </span>
            <h4 className="mt-0.5 font-display text-[11px] font-bold text-mahogany">
              &ldquo;Selling Out&rdquo; Identity
            </h4>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              Viewing structured attire as an artificial corporate mask that
              erases personal values and subcultural roots.
            </p>
          </div>

          <div className="rounded border border-terracotta/50 bg-[#F6EFE6] p-2.5">
            <span className="font-sans text-[8.2px] font-bold uppercase tracking-wider text-terracotta">
              Internal Shift • Cognitive Ritual
            </span>
            <h4 className="mt-0.5 font-display text-[11px] font-bold text-mahogany">
              Intentional &ldquo;Locking In&rdquo;
            </h4>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              Using well-fitted silhouettes and clean grooming as a deliberate
              cue telling the brain it is time for high-focus execution.
            </p>
          </div>

          <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
            <span className="font-sans text-[8.2px] font-bold uppercase tracking-wider text-mahogany">
              Integrated Outcome • Personal Brand
            </span>
            <h4 className="mt-0.5 font-display text-[11px] font-bold text-mahogany">
              Grounded Adaptability
            </h4>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              Expressing authentic taste through fit, earth-toned palettes, and
              poise while commanding trust in any technical room.
            </p>
          </div>
        </div>
      </div>

      {/* Pre-Defense Quick Readiness Strip */}
      <div className="grid grid-cols-2 gap-3 rounded-md border border-mahogany/20 bg-[#F6EFE6] p-3">
        <div>
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            In-Person Defense &amp; Interview Check
          </span>
          <p className="mt-0.5 font-body text-[10px] leading-[1.48] text-charcoal">
            Test sitting, standing, and whiteboard movement in your outfit 24
            hours prior so zero physical stiffness distracts your delivery.
          </p>
        </div>
        <div className="border-l border-mahogany/15 pl-3">
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-mahogany">
            Remote Technical Screen Check
          </span>
          <p className="mt-0.5 font-body text-[10px] leading-[1.48] text-charcoal">
            Pair full Business/Smart Casual attire (including trousers) with
            solid mid-tone colors that avoid camera moiré distortion on video.
          </p>
        </div>

      </div>

      <div className="rounded-md border border-terracotta/40 bg-white/80 px-3 py-2.5">
        <h3 className="font-display text-[11.5px] font-bold text-mahogany">
          A personal style check before the next presentation
        </h3>
        <div className="mt-1.5 grid grid-cols-3 gap-3 font-body text-[9.8px] leading-[1.45] text-charcoal">
          <p>
            <strong className="font-sans text-mahogany">Authenticity:</strong>{' '}
            Which detail still feels like you while fitting the setting?
          </p>
          <p>
            <strong className="font-sans text-mahogany">Comfort:</strong> Can
            you move, sit, and focus without adjusting the outfit repeatedly?
          </p>
          <p>
            <strong className="font-sans text-mahogany">Purpose:</strong> Does
            the presentation support your message, or is it competing for your
            attention?
          </p>
        </div>
      </div>

      <p className="rounded border-l-[3px] border-terracotta bg-[#F6EFE6] px-3 py-2 font-body text-[9.8px] italic leading-[1.44] text-mahogany">
        The goal is not to imitate a single professional template; it is to
        make choices that help you show up with focus and remain recognizable
        to yourself.
      </p>
    </div>
  </MagazinePage>
);