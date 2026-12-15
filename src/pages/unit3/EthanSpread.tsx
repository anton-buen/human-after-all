import React, { useState } from 'react';
import { Camera, CheckSquare, Globe, Monitor, Square } from 'lucide-react';
import { MagazinePage } from '../../components/layout/MagazinePage';
import { ArticleHeader } from '../../components/editorial/ArticleHeader';
import { CitationLink } from '../../components/editorial/CitationLink';
import { PullQuote } from '../../components/editorial/PullQuote';
import { ReflectionBox } from '../../components/editorial/ReflectionBox';
import { HorizonStrip } from '../../components/editorial/HorizonStrip';

interface FramingCheckItem {
  id: string;
  label: string;
  detail: string;
}

const FRAMING_CHECKLIST: FramingCheckItem[] = [
  {
    id: 'camera-level',
    label: 'Camera Level',
    detail:
      'Lens positioned directly at eye level (elevate laptop on a stand or sturdy books).',
  },
  {
    id: 'framing',
    label: 'Chest-Up Framing',
    detail:
      'Head, shoulders, and upper torso visible with a clean margin of headroom.',
  },
  {
    id: 'lighting',
    label: 'Front-Facing Light',
    detail:
      'Warm primary light placed in front or diagonal to face; avoid harsh window backlighting.',
  },
  {
    id: 'background',
    label: 'Clean Environment',
    detail:
      'Physical backdrop is tidy and uncluttered, or set to a subtle professional blur.',
  },
  {
    id: 'gaze',
    label: 'Gaze Alignment',
    detail:
      'Active speaker window dragged near the top webcam lens for natural eye contact.',
  },
  {
    id: 'audio-posture',
    label: 'Audio & Open Posture',
    detail:
      'Microphone tested crisp; shoulders relaxed back and spine upright throughout call.',
  },
];

const PreCallFramingWidget: React.FC = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>({
    'camera-level': true,
    lighting: true,
  });

  const toggle = (id: string) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  const readyCount = FRAMING_CHECKLIST.filter((i) => checked[i.id]).length;

  return (
    <div className="rounded-md border border-mahogany/25 bg-[#F6EFE6] p-3">
      <div className="flex items-center justify-between border-b border-mahogany/15 pb-1.5">
        <div className="flex items-center gap-1.5">
          <Camera className="h-3.5 w-3.5 text-terracotta" />
          <span className="font-sans text-[9px] font-bold uppercase tracking-[0.15em] text-mahogany">
            Part B • Interactive Pre-Call Digital Framing Checklist
          </span>
        </div>
        <span className="rounded bg-mahogany px-2 py-0.5 font-sans text-[8.5px] font-bold text-cream print:hidden">
          Aura Readiness: {readyCount} / {FRAMING_CHECKLIST.length}
        </span>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2">
        {FRAMING_CHECKLIST.map((item) => {
          const isDone = !!checked[item.id];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className="flex items-start gap-2 rounded border border-mahogany/15 bg-white/90 p-2 text-left transition hover:border-terracotta"
            >
              <span className="mt-0.5 shrink-0 text-terracotta print:hidden">
                {isDone ? (
                  <CheckSquare className="h-3.5 w-3.5" />
                ) : (
                  <Square className="h-3.5 w-3.5" />
                )}
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 11 11"
                className="mt-0.5 hidden h-[11px] w-[11px] shrink-0 print:inline-block"
              >
                <rect
                  x="0.75"
                  y="0.75"
                  width="9.5"
                  height="9.5"
                  rx="1.5"
                  fill="white"
                  stroke="#D27D67"
                  strokeWidth="1.5"
                />
              </svg>
              <div>
                <span
                  className={`block font-sans text-[9.5px] font-bold ${
                    isDone
                      ? 'text-mahogany/60 line-through print:text-mahogany print:no-underline'
                      : 'text-mahogany'
                  }`}
                >
                  {item.label}
                </span>
                <span className="mt-0.5 block font-body text-[9.2px] leading-[1.38] text-charcoal">
                  {item.detail}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const EthanPage1: React.FC = () => (
  <MagazinePage
    pageNumber={28}
    sectionTitle="Unit 03 • Media Richness & Digital Presence"
    footerLeft="By Ethan J. Santiago • Visual Assets & Infographics Specialist"
  >
    <div className="flex h-full flex-col gap-4">
      <ArticleHeader
        unitBadge="Unit 03 • Ergonomics & Virtual Kinesics"
        title="How to Gain Digital Aura: Posture, Framing & Media Richness"
        subtitle="A technologist's field guide to counteracting laptop slouch, bridging virtual non-verbal bandwidth gaps, and projecting grounded presence."
        author="Ethan J. Santiago"
        role="Visual Assets & Infographics Specialist"
      />

      <div className="grid grid-cols-2 gap-4 font-body text-[10.8px] leading-[1.55] text-charcoal">
        <div className="space-y-2.5">
          <p>
            <span className="float-left mr-2 mt-0.5 font-display text-[33px] font-bold leading-[0.85] text-terracotta">
              T
            </span>
            ech students majoring in Computer Science or Information Technology
            spend thousands of hours in front of screens—writing code, finishing
            lab assignments, attending online classes, and gaming. Because this
            routine demands prolonged sitting, posture awareness quietly erodes.
            I often catch myself slouching or hunched over my laptop or tablet,
            and I see the exact same pattern across my fellow CS students.
            Straightening my spine requires deliberate effort because slouching
            operates on autopilot—affecting both physical health and how we
            project ourselves, or our &ldquo;aura.&rdquo;
          </p>
        </div>

        <div className="space-y-2.5">
          <p>
            When collaboration shifted from lecture halls and boardrooms to
            screens, transmitting trust fundamentally changed. Under{' '}
            <strong>Media Richness Theory</strong>{' '}
            <CitationLink
              id="daft-lengel-1986"
              label="(Daft & Lengel, 1986)"
            />
            , communication channels vary in their capacity to carry
            information-rich cues like vocal tone, micro-expressions, and
            posture. Video conferencing ranks higher on the richness continuum
            than email or chat, yet it still restricts non-verbal bandwidth
            compared to face-to-face presence—requiring intentional digital
            curation.
          </p>
        </div>
      </div>

      {/* Custom Vector Diagram: Media Richness Continuum & Bandwidth Gap */}
      <div className="rounded-md border border-mahogany/25 bg-[#F6EFE6] p-3.5">
        <div className="flex items-center justify-between border-b border-mahogany/15 pb-1.5">
          <div className="flex items-center gap-1.5">
            <Monitor className="h-3.5 w-3.5 text-terracotta" />
            <span className="font-sans text-[9px] font-bold uppercase tracking-[0.15em] text-mahogany">
              Media Richness Continuum &amp; The Virtual Bandwidth Gap (Daft
              &amp; Lengel, 1986)
            </span>
          </div>
          <span className="font-sans text-[8.5px] font-semibold text-terracotta">
            Cue Fidelity Spectrum
          </span>
        </div>

        <svg
          viewBox="0 0 660 132"
          className="mt-2 h-[132px] w-full"
          role="img"
          aria-label="Media Richness spectrum progressing from Async Text to Voice Audio, Video Conferencing Bandwidth Gap, and Face-to-Face Interaction"
        >
          <defs>
            <marker
              id="richArrow"
              markerWidth="7"
              markerHeight="7"
              refX="5.5"
              refY="3.5"
              orient="auto"
            >
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#4A2C2A" />
            </marker>
          </defs>

          {/* Axis Line */}
          <path
            d="M24 108 H632"
            stroke="#4A2C2A"
            strokeWidth="2"
            markerEnd="url(#richArrow)"
          />
          <text
            x="24"
            y="124"
            fill="#4A2C2A"
            fontSize="8.5"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            LOW CUE BANDWIDTH (TEXT ONLY)
          </text>
          <text
            x="630"
            y="124"
            textAnchor="end"
            fill="#D27D67"
            fontSize="8.5"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            MAXIMUM NON-VERBAL RICHNESS
          </text>

          {/* 4 Channel Blocks */}
          <rect
            x="20"
            y="38"
            width="136"
            height="54"
            rx="5"
            fill="#FFFFFF"
            stroke="#4A2C2A"
            strokeOpacity="0.35"
          />
          <text
            x="88"
            y="59"
            textAnchor="middle"
            fill="#4A2C2A"
            fontSize="9.5"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            1. Async Text / Docs
          </text>
          <text
            x="88"
            y="75"
            textAnchor="middle"
            fill="#222222"
            fontSize="8.8"
            fontFamily="Lora, serif"
          >
            Words &amp; syntax only
          </text>

          <rect
            x="176"
            y="30"
            width="136"
            height="62"
            rx="5"
            fill="#FFFFFF"
            stroke="#4A2C2A"
            strokeOpacity="0.55"
          />
          <text
            x="244"
            y="54"
            textAnchor="middle"
            fill="#4A2C2A"
            fontSize="9.5"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            2. Voice / Audio Call
          </text>
          <text
            x="244"
            y="71"
            textAnchor="middle"
            fill="#222222"
            fontSize="8.8"
            fontFamily="Lora, serif"
          >
            Adds vocal pace &amp; tone
          </text>

          <rect
            x="332"
            y="18"
            width="152"
            height="74"
            rx="5"
            fill="#FFFFFF"
            stroke="#D27D67"
            strokeWidth="2"
          />
          <text
            x="408"
            y="40"
            textAnchor="middle"
            fill="#D27D67"
            fontSize="9"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            3. VIDEO CONFERENCING
          </text>
          <text
            x="408"
            y="57"
            textAnchor="middle"
            fill="#4A2C2A"
            fontSize="9"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            &ldquo;Bandwidth Gap&rdquo; Zone
          </text>
          <text
            x="408"
            y="73"
            textAnchor="middle"
            fill="#222222"
            fontSize="8.5"
            fontFamily="Lora, serif"
          >
            Needs framing, light &amp; lens gaze
          </text>

          <rect x="504" y="10" width="136" height="82" rx="5" fill="#4A2C2A" />
          <text
            x="572"
            y="42"
            textAnchor="middle"
            fill="#EADDCF"
            fontSize="9.5"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            4. Face-to-Face
          </text>
          <text
            x="572"
            y="60"
            textAnchor="middle"
            fill="#D27D67"
            fontSize="8.8"
            fontFamily="Lora, serif"
          >
            Full kinesics, spatial cues
          </text>
          <text
            x="572"
            y="74"
            textAnchor="middle"
            fill="#EADDCF"
            fontSize="8.5"
            fontFamily="Lora, serif"
          >
            &amp; direct eye contact
          </text>
        </svg>
      </div>

      {/* 3 Pillars to Bridge the Bandwidth Gap */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3.5">
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            01 • Camera Elevation
          </span>
          <h3 className="mt-0.5 font-display text-[11.5px] font-bold text-mahogany">
            Eye-Level Medium Shot
          </h3>
          <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
            Looking down at a low webcam projects detachment or aggression;
            angling up projects submissiveness. Eye-level framing from chest up
            preserves natural hand gestures and balanced authority.
          </p>
        </div>

        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3.5">
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            02 • Focal Clarity
          </span>
          <h3 className="mt-0.5 font-display text-[11.5px] font-bold text-mahogany">
            Warm Front Illumination
          </h3>
          <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
            Front-facing, warm lighting eliminates harsh facial shadows and
            visual grain—allowing teammates and interviewers to read subtle
            micro-expressions with psychological safety.
          </p>
        </div>

        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3.5">
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            03 • Gaze Adaptation
          </span>
          <h3 className="mt-0.5 font-display text-[11.5px] font-bold text-mahogany">
            Direct Lens Eye Contact
          </h3>
          <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
            Staring at faces near the bottom of your monitor appears downward to
            viewers. Speak directly into the camera lens during key technical
            points to simulate warm, direct eye contact.
          </p>
        </div>
      </div>

      <div className="rounded-md border border-terracotta/40 bg-white/80 px-3 py-2.5">
        <h3 className="font-display text-[11.5px] font-bold text-mahogany">
          Build a workstation that supports the next sprint
        </h3>
        <div className="mt-1.5 grid grid-cols-3 gap-3 font-body text-[9.8px] leading-[1.45] text-charcoal">
          <p>
            <strong className="font-sans text-mahogany">Set:</strong> Raise the
            display to eye level and bring the keyboard close enough for
            relaxed shoulders and neutral wrists.
          </p>
          <p>
            <strong className="font-sans text-mahogany">Reset:</strong> At a
            natural break, stand, move gently, and recheck posture instead of
            waiting for discomfort to become intense.
          </p>
          <p>
            <strong className="font-sans text-mahogany">Prepare:</strong> Before
            a call, preview the frame, light, and background; keep the setup
            comfortable rather than theatrical.
          </p>
        </div>
      </div>
    </div>
  </MagazinePage>
);

export const EthanPage2: React.FC = () => (
  <MagazinePage
    pageNumber={29}
    sectionTitle="Unit 03 • Kinesics & Cross-Cultural Context"
    footerLeft="By Ethan J. Santiago • Visual Assets & Infographics Specialist"
  >
    <div className="flex h-full flex-col gap-4">
      {/* Expansive Postures & Thin Slicing */}
      <div>
        <h2 className="font-display text-[16.5px] font-bold text-mahogany">
          Expansive Postures, Accessibility &amp; Thin-Slicing
        </h2>
        <div className="mt-1.5 grid grid-cols-2 gap-4 font-body text-[10.8px] leading-[1.55] text-charcoal">
          <p>
            Beyond the webcam border, physical movement—or{' '}
            <em>kinesics</em>—continuously broadcasts our internal state.
            Research by{' '}
            <CitationLink
              id="carney-cuddy-yap-2010"
              label="Carney, Cuddy, and Yap (2010)"
            />{' '}
            highlights how expansive, open postures shape both observer
            perception and personal efficacy. Open postures (uncrossed limbs,
            upright spine, visible hands, open palms) signal accessibility and
            poise, whereas closed postures (crossed arms, hunched shoulders,
            guarded torso) project anxiety or defensiveness.
          </p>
          <p>
            In academic defenses and team standups, these cues trigger{' '}
            <strong>thin-slicing</strong>—lasting judgments of competence and
            trustworthiness formed in under half a second{' '}
            <CitationLink
              id="ambady-rosenthal-1992"
              label="(Ambady & Rosenthal, 1992)"
            />
            . Aligning relaxed, open posture with your spoken message prevents
            cognitive dissonance and fosters genuine collaborative warmth.
          </p>
        </div>
      </div>

      {/* Open vs. Closed Kinesics Comparison Strip */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-md border border-terracotta/45 bg-white/85 p-3.5">
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            Expansive &amp; Accessible Kinesics (Open Broadcast)
          </span>
          <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
            Upright spinal alignment, relaxed shoulders, uncrossed arms, and
            visible open-palm gestures project poise, collaborative readiness,
            and congruent verbal confidence.
          </p>
        </div>
        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3.5">
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-mahogany/75">
            Constrictive &amp; Guarded Kinesics (Closed Broadcast)
          </span>
          <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
            Hunched &ldquo;tech neck&rdquo; curvature, folded arms, hidden
            hands, and downward screen gaze trigger thin-sliced impressions of
            detachment, fatigue, or defensiveness.
          </p>
        </div>
      </div>

      {/* Vector Replacement for Ethan's ASCII Diagram #1: High vs. Low Context Culture */}
      <div className="rounded-md border border-mahogany/25 bg-[#F6EFE6] p-3.5">
        <div className="flex items-center justify-between border-b border-mahogany/15 pb-1.5">
          <div className="flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5 text-terracotta" />
            <span className="font-sans text-[9px] font-bold uppercase tracking-[0.15em] text-mahogany">
              Cross-Cultural Presence: Hall&apos;s (1976) Cultural Context
              Spectrum
            </span>
          </div>
          <span className="font-sans text-[8.5px] font-semibold text-terracotta">
            Global Remote Teams
          </span>
        </div>

        <svg
          viewBox="0 0 660 112"
          className="mt-2 h-[110px] w-full"
          role="img"
          aria-label="Comparison diagram linking High-Context Culture and Low-Context Culture across an Adaptability Axis"
        >
          {/* High-Context Box */}
          <rect
            x="10"
            y="12"
            width="244"
            height="88"
            rx="6"
            fill="#4A2C2A"
          />
          <text
            x="132"
            y="34"
            textAnchor="middle"
            fill="#D27D67"
            fontSize="10"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            HIGH-CONTEXT CULTURE
          </text>
          <text
            x="132"
            y="54"
            textAnchor="middle"
            fill="#EADDCF"
            fontSize="9.2"
            fontFamily="Lora, serif"
          >
            Relies on implicit cues, respectful silence,
          </text>
          <text
            x="132"
            y="70"
            textAnchor="middle"
            fill="#EADDCF"
            fontSize="9.2"
            fontFamily="Lora, serif"
          >
            shared history, vocal tone &amp; relational
          </text>
          <text
            x="132"
            y="86"
            textAnchor="middle"
            fill="#EADDCF"
            fontSize="9.2"
            fontFamily="Lora, serif"
          >
            harmony over blunt pushback.
          </text>

          {/* Center Adaptability Axis */}
          <line
            x1="262"
            y1="56"
            x2="398"
            y2="56"
            stroke="#D27D67"
            strokeWidth="2.2"
            strokeDasharray="4 3"
          />
          <rect
            x="278"
            y="40"
            width="104"
            height="32"
            rx="16"
            fill="#D27D67"
          />
          <text
            x="330"
            y="59"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8.8"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            ADAPTABILITY AXIS
          </text>

          {/* Low-Context Box */}
          <rect
            x="406"
            y="12"
            width="244"
            height="88"
            rx="6"
            fill="#FFFFFF"
            stroke="#4A2C2A"
            strokeWidth="1.8"
          />
          <text
            x="528"
            y="34"
            textAnchor="middle"
            fill="#4A2C2A"
            fontSize="10"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            LOW-CONTEXT CULTURE
          </text>
          <text
            x="528"
            y="54"
            textAnchor="middle"
            fill="#222222"
            fontSize="9.2"
            fontFamily="Lora, serif"
          >
            Relies on explicit verbal statements,
          </text>
          <text
            x="528"
            y="70"
            textAnchor="middle"
            fill="#222222"
            fontSize="9.2"
            fontFamily="Lora, serif"
          >
            direct eye contact, literal precision &amp;
          </text>
          <text
            x="528"
            y="86"
            textAnchor="middle"
            fill="#222222"
            fontSize="9.2"
            fontFamily="Lora, serif"
          >
            documented written agreements.
          </text>
        </svg>

        <div className="mt-2.5 grid grid-cols-2 gap-3 font-body text-[10px] leading-[1.48] text-charcoal">
          <div className="rounded border border-mahogany/15 bg-white p-3">
            <strong className="block font-sans text-[8.8px] uppercase text-mahogany">
              High-Context Adaptability{' '}
              <CitationLink id="hall-1976" label="(Hall, 1976)" />
            </strong>
            Common across East Asian, Mediterranean, and Latin American teams:
            silence signals reflection rather than awkwardness, and critique is
            softened to preserve relational trust—attend closely to pacing and
            micro-expressions.
          </div>
          <div className="rounded border border-mahogany/15 bg-white p-3">
            <strong className="block font-sans text-[8.8px] uppercase text-terracotta">
              Low-Context Adaptability{' '}
              <CitationLink id="hall-1976" label="(Hall, 1976)" />
            </strong>
            Common across North American and Northern European teams: clarity is
            anchored in direct eye contact, explicit specs, and written action
            items—state conclusions plainly without relying on unstated context.
          </div>
        </div>
      </div>

      <p className="rounded border border-mahogany/15 bg-white/80 px-3.5 py-2.5 font-body text-[10.4px] italic leading-[1.5] text-mahogany">
        Mastering visual presence is never rigid performance—it is cultivating
        flexible habits that communicate competence, warmth, and respect across
        every physical and cultural space.
      </p>

      <div className="rounded-md border border-terracotta/40 bg-white/80 px-3 py-2.5">
        <h3 className="font-display text-[11.5px] font-bold text-mahogany">
          Adapt across cultures without relying on shortcuts
        </h3>
        <div className="mt-1.5 grid grid-cols-3 gap-3 font-body text-[9.8px] leading-[1.45] text-charcoal">
          <p>
            <strong className="font-sans text-mahogany">Observe:</strong> Learn
            the team&apos;s agreed norms from repeated interaction, not a single
            person&apos;s clothing, accent, or silence.
          </p>
          <p>
            <strong className="font-sans text-mahogany">Clarify:</strong> Ask
            how colleagues prefer feedback and decisions to be shared, then
            make expectations explicit when uncertainty remains.
          </p>
          <p>
            <strong className="font-sans text-mahogany">Include:</strong> Offer
            more than one way to contribute—spoken discussion, written notes,
            or a follow-up—without ranking one style as superior.
          </p>
        </div>
        <p className="mt-2 border-t border-mahogany/15 pt-1.5 font-body text-[9.8px] leading-[1.45] text-charcoal">
          In a distributed sprint, agree on how decisions and disagreement will
          be recorded, then invite a quiet follow-up channel so context does not
          get mistaken for consensus.
        </p>
      </div>

      <p className="rounded border-l-[3px] border-terracotta bg-[#F6EFE6] px-3 py-2 font-body text-[9.8px] leading-[1.44] text-mahogany">
        Cultural context is a guide for asking better questions, not a formula
        for predicting any individual&apos;s behavior.
      </p>
    </div>
  </MagazinePage>
);

export const EthanPage3: React.FC = () => (
  <MagazinePage
    pageNumber={30}
    sectionTitle="Unit 03 • Ergonomics & Digital Framing Roadmap"
    footerLeft="By Ethan J. Santiago • Visual Assets & Infographics Specialist"
  >
    <div className="flex h-full flex-col gap-3.5">
      <div>
        <h2 className="font-display text-[16.5px] font-bold text-mahogany">
          A Roadmap on Ergonomics &amp; Digital Framing
        </h2>
        <p className="mt-0.5 font-body text-[10.7px] leading-[1.52] text-charcoal">
          For tech students logging long hours coding and collaborating online,
          workstation ergonomics and pre-call framing protect spinal health,
          cognitive stamina, and professional poise.
        </p>
      </div>

      {/* Vector Replacement for Ethan's ASCII Diagram #2: Daily Tech Routine */}
      <div className="rounded-md border border-mahogany/20 bg-white/90 px-3 py-3">
        <svg
          viewBox="0 0 660 104"
          className="h-[108px] w-full"
          role="img"
          aria-label="Daily Tech Routine branching into Physical Ergonomics and Digital Framing"
        >
          {/* Top Root Node */}
          <rect x="215" y="4" width="230" height="28" rx="5" fill="#4A2C2A" />
          <text
            x="330"
            y="22"
            textAnchor="middle"
            fill="#EADDCF"
            fontSize="10"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            DAILY TECH PRESENCE ROUTINE
          </text>

          {/* Branch Connectors */}
          <path
            d="M330 32 V44 M165 44 H495 M165 44 V54 M495 44 V54"
            stroke="#D27D67"
            strokeWidth="2"
            fill="none"
          />

          {/* Left Branch: Physical Ergonomics */}
          <rect
            x="18"
            y="54"
            width="294"
            height="46"
            rx="5"
            fill="#F6EFE6"
            stroke="#4A2C2A"
            strokeWidth="1.4"
          />
          <text
            x="165"
            y="71"
            textAnchor="middle"
            fill="#4A2C2A"
            fontSize="9.2"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            BRANCH A • PHYSICAL ERGONOMICS
          </text>
          <text
            x="165"
            y="88"
            textAnchor="middle"
            fill="#222222"
            fontSize="9"
            fontFamily="Lora, serif"
          >
            90° Joint Angles • Eye-Level Monitor • Bag &lt; 15% Body Wt
          </text>

          {/* Right Branch: Digital Framing */}
          <rect
            x="348"
            y="54"
            width="294"
            height="46"
            rx="5"
            fill="#F6EFE6"
            stroke="#D27D67"
            strokeWidth="1.6"
          />
          <text
            x="495"
            y="71"
            textAnchor="middle"
            fill="#D27D67"
            fontSize="9.2"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            BRANCH B • DIGITAL FRAMING
          </text>
          <text
            x="495"
            y="88"
            textAnchor="middle"
            fill="#222222"
            fontSize="9"
            fontFamily="Lora, serif"
          >
            Eye-Level Lens • Warm Front Light • Chest-Up Medium Shot
          </text>
        </svg>
      </div>

      {/* Part A: Ergonomic & Posture Guidelines Table */}
      <div className="overflow-hidden rounded-md border border-mahogany/25 bg-white/90">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-mahogany font-sans text-[8.5px] uppercase tracking-[0.14em] text-cream">
              <th className="w-[29%] px-3 py-1.5">
                Part A • Ergonomic Component
              </th>
              <th className="px-3 py-1.5">Operational Posture Guideline</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-mahogany/15 font-body text-[10px] leading-[1.48] text-charcoal">
            <tr>
              <td className="px-3 py-2.5 font-sans font-bold text-mahogany">
                1. Computer Workstation Setup
              </td>
              <td className="px-3 py-2.5">
                Position monitor top at or slightly below eye level; keep elbows
                and knees bent at ~90°; plant feet flat on the floor or
                footrest; maintain neutral, straight wrists while typing.
              </td>
            </tr>
            <tr className="bg-cream/35">
              <td className="px-3 py-2.5 font-sans font-bold text-mahogany">
                2. Backpack Ergonomics
              </td>
              <td className="px-3 py-2.5">
                Limit total campus backpack weight to under 15% of body weight;
                adjust padded straps so the load rests at mid-back; always wear
                both straps and engage chest/waist support.
              </td>
            </tr>
            <tr>
              <td className="px-3 py-2.5 font-sans font-bold text-mahogany">
                3. Active Posture Cues
              </td>
              <td className="px-3 py-2.5">
                Keep shoulders relaxed, pulled back, and down; prevent forward
                head lean (&ldquo;tech neck&rdquo;) over keyboards; take a
                2-minute stretch and movement reset every 30–45 minutes.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Part B: Interactive 6-Point Framing Checklist */}
      <PreCallFramingWidget />

      <HorizonStrip
        shortTerm="Elevate your laptop screen to eye level and run the 6-point Camera Preview audit before every online class or team standup this week."
        longTerm="Protect lifelong musculoskeletal health and command calm executive presence across international remote engineering teams."
      />

      <div className="rounded-md border border-terracotta/40 bg-white/80 px-3 py-2.5">
        <h3 className="font-display text-[11.5px] font-bold text-mahogany">
          Make the reset easy to repeat
        </h3>
        <div className="mt-1 grid grid-cols-2 gap-4 font-body text-[9.8px] leading-[1.45] text-charcoal">
          <p>
            Link a brief posture check to a routine you already have: after
            saving a milestone, returning from class, or before opening the
            meeting link.
          </p>
          <p>
            Adjust the setup to your space and comfort. If pain persists or
            worsens, seek appropriate professional guidance rather than
            forcing a position.
          </p>
        </div>
      </div>
    </div>
  </MagazinePage>
);

export const EthanPage4: React.FC = () => (
  <MagazinePage
    pageNumber={31}
    sectionTitle="Unit 03 • Personal Reflection & Ergonomic Habit Loop"
    footerLeft="By Ethan J. Santiago • Visual Assets & Infographics Specialist"
  >
    <div className="flex h-full flex-col gap-3.5">
      <ReflectionBox title="From Bed-Table 'Tech Neck' to Mindful Digital Framing: A Personal Reflection">
        <div className="space-y-3 text-[10.8px] leading-[1.56]">
          <p>
            When I was in senior high school during the late stages of the
            pandemic, I spent nearly two full years in front of my laptop with
            the camera turned on for online classes. While I grew used to
            recording video performance tasks and attending Zoom sessions, I
            struggled heavily with digital framing and posture because I lacked
            a proper workstation—attending classes sitting on my bed with a low
            bed table supporting my laptop.
          </p>
          <p>
            Without a proper desk and chair, my body became conditioned into a
            habitual slouch and rounded upper back, alongside forward head
            posture—&ldquo;tech neck&rdquo;—from constantly looking downward at
            screens. Those habits eroded my confidence on camera to the point
            where I started leaving my video turned off for most sessions. Things
            shifted when I moved into a new room with space for a dedicated desk
            and chair, helping me sit upright and align my head and neck with my
            torso. Opening the Camera app or Zoom video preview{' '}
            <em>before</em> joining a call also became a crucial ritual to check
            and adjust my posture before being perceived by professors and
            blockmates.
          </p>
          <p>
            Now three years into my Computer Science undergraduate degree, I
            still catch occasional slouching or tech neck during intense coding
            stretches—but pairing an ergonomic workspace with active pre-call
            mindfulness has dramatically improved both my physical comfort and
            my digital confidence.
          </p>
        </div>
      </ReflectionBox>

      <PullQuote
        quote="Opening the camera preview before joining a meeting lets me see how I carry myself and adjust my posture intentionally—turning unconscious slouching into grounded presence."
        attribution="Ethan J. Santiago • Personal Self-Analysis"
      />

      {/* 3-Stage Environmental & Habit Evolution */}
      <div className="rounded-md border border-mahogany/25 bg-white/85 p-3.5">
        <div className="flex items-center justify-between border-b border-mahogany/15 pb-1.5">
          <span className="font-sans text-[9px] font-bold uppercase tracking-[0.16em] text-mahogany">
            Environmental Design Shapes Kinesic Habits: Three Stages of Calibration
          </span>
          <span className="font-sans text-[8.5px] font-semibold text-terracotta">
            SHS Pandemic → 3CSC Junior
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-3 gap-2.5">
          <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
            <span className="font-sans text-[8.2px] font-bold uppercase tracking-wider text-mahogany/70">
              01 • Environmental Deficit
            </span>
            <h4 className="mt-0.5 font-display text-[11px] font-bold text-mahogany">
              Bed-Table Conditioning
            </h4>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              Low laptop angle forced chronic cervical flexion (&ldquo;tech
              neck&rdquo;), camera avoidance, and diminished virtual
              self-confidence.
            </p>
          </div>

          <div className="rounded border border-terracotta/50 bg-[#F6EFE6] p-2.5">
            <span className="font-sans text-[8.2px] font-bold uppercase tracking-wider text-terracotta">
              02 • Structural Upgrade
            </span>
            <h4 className="mt-0.5 font-display text-[11px] font-bold text-mahogany">
              Dedicated Desk &amp; Preview Ritual
            </h4>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              Proper seat support paired with a 15-second pre-meeting webcam
              preview established an external feedback loop for upright alignment.
            </p>
          </div>

          <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
            <span className="font-sans text-[8.2px] font-bold uppercase tracking-wider text-mahogany">
              03 • Ongoing CS Practice
            </span>
            <h4 className="mt-0.5 font-display text-[11px] font-bold text-mahogany">
              Conscious Somatic Reset
            </h4>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              Catching mid-sprint slouching early and resetting spinal posture
              sustains physical endurance and calm on-camera authority.
            </p>
          </div>
        </div>
      </div>

      {/* 45-Minute Coding Sprint Micro-Reset Strip */}
      <div className="grid grid-cols-3 gap-2.5 rounded-md border border-mahogany/20 bg-[#F6EFE6] p-3.5 font-sans">
        <div>
          <span className="text-[8.2px] font-bold uppercase tracking-wider text-terracotta">
            Reset 01 • Cervical Alignment
          </span>
          <p className="mt-0.5 font-body text-[10px] leading-[1.48] text-charcoal">
            Perform 5 gentle chin tucks every 45 minutes to reverse forward
            screen lean over your mechanical keyboard.
          </p>
        </div>
        <div className="border-l border-mahogany/15 pl-2.5">
          <span className="text-[8.2px] font-bold uppercase tracking-wider text-terracotta">
            Reset 02 • Scapular Drop
          </span>
          <p className="mt-0.5 font-body text-[10px] leading-[1.48] text-charcoal">
            Roll shoulders back and down while planting both feet flat to reopen
            chest posture and breathing depth.
          </p>
        </div>
        <div className="border-l border-mahogany/15 pl-2.5">
          <span className="text-[8.2px] font-bold uppercase tracking-wider text-terracotta">
            Reset 03 • Pre-Call Lens Check
          </span>
          <p className="mt-0.5 font-body text-[10px] leading-[1.48] text-charcoal">
            Open Zoom/Meet preview before unmuting video to verify eye-level
            framing and warm front illumination.
          </p>
        </div>
      </div>

      <div className="rounded-md border border-terracotta/40 bg-white/80 px-3 py-2.5">
        <h3 className="font-display text-[11.5px] font-bold text-mahogany">
          A repeatable desk-to-call habit loop
        </h3>
        <div className="mt-1.5 grid grid-cols-3 gap-3 font-body text-[9.8px] leading-[1.45] text-charcoal">
          <p>
            <strong className="font-sans text-mahogany">Cue:</strong> Use a
            natural transition—saving work or joining a call—to notice your
            shoulders, screen height, and comfort.
          </p>
          <p>
            <strong className="font-sans text-mahogany">Reset:</strong> Make
            one manageable adjustment, then move or stretch gently if you have
            been still for a while.
          </p>
          <p>
            <strong className="font-sans text-mahogany">Review:</strong> At the
            end of the session, keep the setup change that supported focus and
            revise the one that did not.
          </p>
        </div>
      </div>
    </div>
  </MagazinePage>
);