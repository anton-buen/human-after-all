import React, { useState } from 'react';
import { Sliders, Terminal } from 'lucide-react';
import { MagazinePage } from '../../components/layout/MagazinePage';
import { ArticleHeader } from '../../components/editorial/ArticleHeader';
import { CitationLink } from '../../components/editorial/CitationLink';
import { CrossLink } from '../../components/editorial/CrossLink';
import { PullQuote } from '../../components/editorial/PullQuote';
import { ReflectionBox } from '../../components/editorial/ReflectionBox';
import { HorizonStrip } from '../../components/editorial/HorizonStrip';

interface SpreadNavProps {
  onNavigate: (pageNumber: number) => void;
}

const RogersCongruenceWidget: React.FC = () => {
  const [alignment, setAlignment] = useState<number>(36);

  // Compute SVG circle positions from alignment (0 = wide gap, 100 = nearly overlapping)
  const offset = Math.round(((100 - alignment) / 100) * 68);
  const leftCx = 160 - offset;
  const rightCx = 160 + offset;

  const diagnostic =
    alignment < 40
      ? {
          state: 'High Incongruence • Defensive Friction',
          badgeClass: 'bg-terracotta text-white',
          summary:
            'Wide gulf between perceived capability and aspirational Ideal Self. Code review critiques register as identity threats, triggering defensive neurosis or avoidance.',
        }
      : alignment < 75
      ? {
          state: 'Active Refactoring • Transitional Calibration',
          badgeClass: 'bg-mahogany/85 text-cream',
          summary:
            'Partial overlap established. Developer catches imposter scripts early, uses "yet" framing, and tolerates constructive PR feedback with decreasing defensiveness.',
        }
      : {
          state: 'Psychological Congruence • System Stability',
          badgeClass: 'bg-mahogany text-cream',
          summary:
            'Self-Image aligns realistically with Ideal Self. Architectural critiques are processed objectively as learning signals without destabilizing core self-worth.',
        };

  return (
    <div className="rounded-md border border-mahogany/25 bg-[#F6EFE6] p-3">
      <div className="flex items-center justify-between border-b border-mahogany/15 pb-1.5">
        <div className="flex items-center gap-1.5">
          <Sliders className="h-3.5 w-3.5 text-terracotta" />
          <span className="font-sans text-[9px] font-bold uppercase tracking-[0.15em] text-mahogany">
            Interactive Congruence Alignment Simulator (Rogers, 1959)
          </span>
        </div>
        <span className="font-sans text-[8.5px] font-semibold uppercase tracking-wider text-terracotta print:hidden">
          Drag Alignment Slider ({alignment}%)
        </span>
      </div>

      {/* Screen Interactive Slider + Live Venn SVG */}
      <div className="mt-2.5 grid grid-cols-12 items-center gap-3 print:hidden">
        <div className="col-span-5 rounded border border-mahogany/15 bg-white p-2">
          <svg
            viewBox="0 0 320 128"
            className="h-[108px] w-full"
            role="img"
            aria-label="Dynamic Venn diagram showing overlap between Self-Image and Ideal Self"
          >
            <circle
              cx={leftCx}
              cy="64"
              r="46"
              fill="#4A2C2A"
              fillOpacity="0.22"
              stroke="#4A2C2A"
              strokeWidth="2"
            />
            <circle
              cx={rightCx}
              cy="64"
              r="46"
              fill="#D27D67"
              fillOpacity="0.28"
              stroke="#D27D67"
              strokeWidth="2"
            />
            <text
              x={Math.max(46, leftCx - 16)}
              y="67"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="bold"
              fill="#4A2C2A"
              fontFamily="Inter, sans-serif"
            >
              SELF-IMAGE
            </text>
            <text
              x={Math.min(274, rightCx + 16)}
              y="67"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="bold"
              fill="#9E4732"
              fontFamily="Inter, sans-serif"
            >
              IDEAL SELF
            </text>
          </svg>
        </div>

        <div className="col-span-7 space-y-2 font-sans">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="congruence-range"
              className="text-[9px] font-bold uppercase tracking-wider text-mahogany"
            >
              Self-Concept Overlap:
            </label>
            <span
              className={`rounded px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-wider ${diagnostic.badgeClass}`}
            >
              {diagnostic.state}
            </span>
          </div>

          <input
            id="congruence-range"
            type="range"
            min={10}
            max={95}
            value={alignment}
            onChange={(e) => setAlignment(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer accent-terracotta"
          />

          <p className="rounded border border-mahogany/15 bg-white p-2 font-body text-[9.8px] leading-[1.44] text-charcoal">
            {diagnostic.summary}
          </p>
        </div>
      </div>

      {/* Static Print/PDF Comparison Diagram */}
      <div className="mt-2 hidden grid-cols-2 gap-3 print:grid">
        <div className="rounded border border-mahogany/20 bg-white p-2.5">
          <p className="font-sans text-[8.5px] font-bold uppercase text-terracotta">
            Incongruence (Disconnected Circles)
          </p>
          <p className="mt-1 font-body text-[9.4px] leading-snug text-charcoal">
            Wide gap between insecure local Self-Image and Ideal Self breeds
            system friction, defensive rationalization, and imposter anxiety
            during code critiques.
          </p>
        </div>
        <div className="rounded border border-mahogany/20 bg-white p-2.5">
          <p className="font-sans text-[8.5px] font-bold uppercase text-mahogany">
            Congruence (Aligned Overlap)
          </p>
          <p className="mt-1 font-body text-[9.4px] leading-snug text-charcoal">
            Close alignment between lived capability and target deployment
            stabilizes self-worth and enables open, non-defensive technical
            collaboration.
          </p>
        </div>
      </div>
    </div>
  );
};

export const MarcPage1: React.FC = () => (
  <MagazinePage
    pageNumber={12}
    sectionTitle="Unit 02 • Self-Concept Architecture"
    footerLeft="By Marc Stephen S. Pangan • Proposal & Logistics Manager"
  >
    <div className="flex h-full flex-col gap-3.5 print:gap-2.5">
      <ArticleHeader
        unitBadge="Unit 02 • Self-Image & Cybernetics"
        title="Debugging the Self: The Psychological Architecture of the Programmer"
        subtitle="Unpacking Carl Rogers' structure of self-concept, subconscious servo-mechanisms, and evidence-based refactoring protocols for technical growth."
        author="Marc Stephen S. Pangan"
        role="Proposal & Logistics Manager"
      />

      <div className="grid grid-cols-2 gap-4 font-body text-[10.8px] leading-[1.56] text-charcoal">
        <p>
          <span className="float-left mr-2 mt-0.5 font-display text-[33px] font-bold leading-[0.85] text-terracotta">
            W
          </span>
          riting clean, efficient code requires a rigorous understanding of
          logic, algorithm design, and system architecture. Programmers dedicate
          thousands of hours to mastering compilers, data structures, and
          cross-platform frameworks. Yet, the most critical and complex
          operating system a developer must manage exists entirely internally:
          the human mind. Just as a software engineer relies on debugging tools
          to resolve unexpected runtime errors or logic flaws in a codebase,
          navigating personal and professional growth requires understanding the
          core configuration files of human psychology.
        </p>
        <p>
          Central to this internal operating system is the concept of
          self-image. Far from being a static label or a fixed variable, the
          self-image actively dictates how individuals process feedback, respond
          to collaborative challenges in team projects, and ultimately, whether
          they compile their full potential. Mastering this internal
          architecture requires unpacking the mechanics of self-concept,
          cybernetic behavior, and strategic growth—translating foundational
          psychological studies into a functional roadmap for the modern
          developer.
        </p>
      </div>

      {/* Rogers' 3-Component System Architecture */}
      <div className="space-y-2">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-[15px] font-bold text-mahogany">
            The System Architecture: Rogers&apos; Structure of Self-Concept
          </h2>
          <span className="font-sans text-[8.5px] font-semibold uppercase tracking-wider text-terracotta">
            Three Core Partitions <CitationLink id="rogers-1959" label="(Rogers, 1959)" />
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
            <span className="font-sans text-[8.2px] font-bold uppercase tracking-wider text-terracotta">
              01 • Local Configuration
            </span>
            <h3 className="mt-0.5 font-display text-[12px] font-bold text-mahogany">
              Self-Image
            </h3>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              The internal mental picture and subjective perception held about
              oneself. Crucially,{' '}
              <CitationLink id="rogers-1959" label="Rogers (1959)" /> noted this
              may depart from objective reality: a skilled developer may ship
              flawless code yet view themselves as an imposter waiting to be
              exposed.
            </p>
          </div>

          <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
            <span className="font-sans text-[8.2px] font-bold uppercase tracking-wider text-terracotta">
              02 • System Health Metric
            </span>
            <h3 className="mt-0.5 font-display text-[12px] font-bold text-mahogany">
              Self-Esteem (Self-Worth)
            </h3>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              Represents the emotional regard, personal value, and overall
              evaluation an individual places upon themselves and their
              capabilities across academic, social, and engineering challenges.
            </p>
          </div>

          <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
            <span className="font-sans text-[8.2px] font-bold uppercase tracking-wider text-terracotta">
              03 • Target Deployment
            </span>
            <h3 className="mt-0.5 font-display text-[12px] font-bold text-mahogany">
              Ideal Self
            </h3>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              The aspirational architecture—the capable, composed technologist
              an individual ultimately strives to become. Stability depends on
              aligning current local configuration with this target state.
            </p>
          </div>
        </div>

        <p className="font-body text-[10.6px] leading-[1.52] text-charcoal">
          <strong>Congruence vs. Incongruence:</strong> Psychological stability
          occurs when real self-image closely matches the ideal self. When a
          wide gap opens, the system enters <em>incongruence</em>, triggering
          neurosis and defensiveness: if a programmer&apos;s ideal self is an
          open-minded collaborator, yet their self-image is deeply insecure
          about technical depth, any architectural critique triggers defensive
          friction.
        </p>
      </div>

      <RogersCongruenceWidget />

      <div className="mt-2 hidden rounded border border-mahogany/20 bg-white/80 p-2.5 print:block">
        <h3 className="font-display text-[11px] font-bold text-mahogany">
          A practical self-concept update
        </h3>
        <p className="mt-1 font-body text-[9.8px] leading-[1.42] text-charcoal">
          Compare your current self-image with evidence from completed tasks,
          choose one specific skill to practice, and update the target from
          repeated experience rather than treating one setback as a global
          judgment.
        </p>
      </div>
    </div>
  </MagazinePage>
);

export const MarcPage2: React.FC = () => (
  <MagazinePage
    pageNumber={13}
    sectionTitle="Unit 02 • Psycho-Cybernetics & Recursive Loops"
    footerLeft="By Marc Stephen S. Pangan • Proposal & Logistics Manager"
  >
    <div className="flex h-full flex-col gap-3.5">
      <div>
        <h2 className="font-display text-[16.5px] font-bold text-mahogany">
          Psycho-Cybernetics: The Mind as an Automated Servo-Mechanism
        </h2>

        <div className="mt-2 grid grid-cols-2 gap-4 font-body text-[10.8px] leading-[1.56] text-charcoal">
          <div className="space-y-2.5">
            <p>
              Why does an inaccurate self-image so stubbornly resist change,
              even when presented with contradictory evidence of success? The
              answer lies in how the subconscious mind processes targets. In
              1960, Maxwell Maltz popularized <em>Psycho-Cybernetics</em>,
              proposing that the human brain operates much like a cybernetic
              goal-seeking system. Within this framework,{' '}
              <CitationLink id="maltz-1960" label="Maltz (1960)" /> explained
              that the subconscious mind acts as an automated{' '}
              <strong>servo-mechanism</strong>.
            </p>
            <p>
              Much like a background daemon continuously executing to maintain a
              pre-programmed configuration, this psychological servo-mechanism
              steers behavior toward the target dictated by one&apos;s
              self-image.
            </p>
          </div>

          <div className="space-y-2.5">
            <p>
              If a programmer&apos;s internal self-image is configured with the
              belief, <em>&ldquo;I am not equipped to handle complex algorithmic
              challenges,&rdquo;</em> the servo-mechanism subconsciously
              orchestrates procrastination, documentation avoidance, or
              self-sabotage to ensure that reality comes to pass.
            </p>
            <p>
              This forms a feedback loop mathematically analogous to a{' '}
              <strong>self-fulfilling prophecy</strong>{' '}
              <CitationLink id="merton-1948" label="(Merton, 1948)" />, where a
              false definition of a situation evokes behaviors that make the
              false conception come true: internal beliefs drive actions toward
              peers, peer reactions mirror that posture, and the outcome
              re-validates the original limiting self-image in a recursive loop.
            </p>
          </div>
        </div>
      </div>

      {/* Custom Vector Schematic: Psycho-Cybernetics Servo Loop */}
      <div className="rounded-md border border-mahogany/25 bg-[#F6EFE6] px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="font-sans text-[9px] font-bold uppercase tracking-[0.16em] text-mahogany">
            Cybernetic Servo-Mechanism &amp; Recursive Prophecy Schematic
          </span>
          <span className="font-sans text-[8.5px] font-semibold text-terracotta">
            Maltz (1960) × Merton (1948)
          </span>
        </div>

        <svg
          viewBox="0 0 660 192"
          className="mt-1.5 h-[180px] w-full"
          role="img"
          aria-label="Closed-loop cybernetic diagram from Self-Image Setpoint to Subconscious Servo-Mechanism, Protective Execution, and Recursive Feedback"
        >
          <defs>
            <marker
              id="servoArrow"
              markerWidth="7"
              markerHeight="7"
              refX="5.5"
              refY="3.5"
              orient="auto"
            >
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#D27D67" />
            </marker>
          </defs>

          {/* Node 1: Setpoint */}
          <rect x="18" y="22" width="185" height="58" rx="6" fill="#4A2C2A" />
          <text
            x="110"
            y="43"
            textAnchor="middle"
            fill="#D27D67"
            fontSize="9"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            01 • CONFIG SETPOINT
          </text>
          <text
            x="110"
            y="61"
            textAnchor="middle"
            fill="#EADDCF"
            fontSize="9.5"
            fontFamily="Lora, serif"
          >
            Self-Image Belief Parameter
          </text>

          {/* Node 2: Servo Controller */}
          <rect
            x="238"
            y="22"
            width="185"
            height="58"
            rx="6"
            fill="#FFFFFF"
            stroke="#4A2C2A"
            strokeWidth="1.8"
          />
          <text
            x="330"
            y="43"
            textAnchor="middle"
            fill="#4A2C2A"
            fontSize="9"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            02 • SERVO-MECHANISM
          </text>
          <text
            x="330"
            y="61"
            textAnchor="middle"
            fill="#222222"
            fontSize="9.5"
            fontFamily="Lora, serif"
          >
            Subconscious Guidance Script
          </text>

          {/* Node 3: Runtime Output */}
          <rect
            x="458"
            y="22"
            width="184"
            height="58"
            rx="6"
            fill="#FFFFFF"
            stroke="#D27D67"
            strokeWidth="1.8"
          />
          <text
            x="550"
            y="43"
            textAnchor="middle"
            fill="#D27D67"
            fontSize="9"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            03 • RUNTIME BEHAVIOR
          </text>
          <text
            x="550"
            y="61"
            textAnchor="middle"
            fill="#222222"
            fontSize="9.5"
            fontFamily="Lora, serif"
          >
            Avoidance vs. Deep Execution
          </text>

          {/* Forward Arrows */}
          <path
            d="M206 51 H231"
            stroke="#D27D67"
            strokeWidth="2.2"
            markerEnd="url(#servoArrow)"
          />
          <path
            d="M426 51 H451"
            stroke="#D27D67"
            strokeWidth="2.2"
            markerEnd="url(#servoArrow)"
          />

          {/* Recursive Feedback Return Bus */}
          <rect
            x="170"
            y="122"
            width="320"
            height="48"
            rx="6"
            fill="#FFFFFF"
            stroke="#4A2C2A"
            strokeDasharray="5 3"
            strokeWidth="1.5"
          />
          <text
            x="330"
            y="142"
            textAnchor="middle"
            fill="#4A2C2A"
            fontSize="9"
            fontWeight="bold"
            fontFamily="Inter, sans-serif"
          >
            04 • SELF-FULFILLING FEEDBACK TELEMETRY (MERTON, 1948)
          </text>
          <text
            x="330"
            y="158"
            textAnchor="middle"
            fill="#222222"
            fontSize="9.2"
            fontFamily="Lora, serif"
          >
            Outcome confirms initial false conception &amp; locks original
            Self-Image
          </text>

          <path
            d="M550 82 V146 H496"
            fill="none"
            stroke="#D27D67"
            strokeWidth="2"
            markerEnd="url(#servoArrow)"
          />
          <path
            d="M170 146 H110 V87"
            fill="none"
            stroke="#D27D67"
            strokeWidth="2"
            markerEnd="url(#servoArrow)"
          />
        </svg>
      </div>

      <PullQuote
        quote="Much like an automated background script continuously executing to reach a pre-programmed state, the psychological servo-mechanism drives behavior toward the goal dictated by one's self-image."
        attribution="Translating Maltz (1960) to Software Engineering"
      />

      {/* Setpoint Execution Matrix */}
      <div className="overflow-hidden rounded-md border border-mahogany/25 bg-white/90">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-mahogany font-sans text-[8.5px] uppercase tracking-[0.14em] text-cream">
              <th className="w-[24%] px-3 py-1.5">System Dimension</th>
              <th className="w-[38%] px-3 py-1.5">
                Limiting Setpoint (Unpatched Loop)
              </th>
              <th className="w-[38%] px-3 py-1.5">
                Refactored Setpoint (Intentional Growth)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-mahogany/15 font-body text-[10px] leading-[1.46] text-charcoal">
            <tr>
              <td className="px-3 py-2 font-sans font-bold text-mahogany">
                Internal Config Belief
              </td>
              <td className="px-3 py-2">
                &ldquo;I am one complex bug away from being exposed as out of my
                depth.&rdquo;
              </td>
              <td className="px-3 py-2">
                &ldquo;I have not mastered this system architecture{' '}
                <em>yet</em>, and friction builds skill.&rdquo;
              </td>
            </tr>
            <tr className="bg-cream/35">
              <td className="px-3 py-2 font-sans font-bold text-mahogany">
                Servo-Mechanism Output
              </td>
              <td className="px-3 py-2">
                Productive procrastination, skipping docs, or outsourcing core
                logic to AI prompts.
              </td>
              <td className="px-3 py-2">
                Breaking unfamiliar specs into testable hypotheses and seeking
                early peer review.
              </td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-sans font-bold text-mahogany">
                Recursive Loop Result
              </td>
              <td className="px-3 py-2">
                Shallow comprehension validates imposter dread during
                integration failures.
              </td>
              <td className="px-3 py-2">
                Earned debugging competence updates Self-Image closer to the
                Ideal Self.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="rounded border-l-[3px] border-terracotta bg-[#F6EFE6] px-3 py-2">
        <p className="font-sans text-[8.5px] font-bold uppercase tracking-[0.14em] text-terracotta">
          A useful feedback-loop check
        </p>
        <p className="mt-0.5 font-body text-[10px] leading-[1.45] text-charcoal">
          Ask whether an outcome reflects a stable ability limit or a
          changeable strategy, preparation, or support need. That distinction
          keeps the servo-mechanism aimed at a testable next action rather than
          an old self-image.
        </p>
      </div>
    </div>
  </MagazinePage>
);

export const MarcPage3: React.FC<SpreadNavProps> = ({ onNavigate }) => (
  <MagazinePage
    pageNumber={14}
    sectionTitle="Unit 02 • Psychological Refactoring Roadmap"
    footerLeft="By Marc Stephen S. Pangan • Proposal & Logistics Manager"
  >
    <div className="flex h-full flex-col gap-3.5">
      <div>
        <h2 className="font-display text-[17px] font-bold text-mahogany">
          Actionable Growth Roadmap: Bridging the Gap
        </h2>
        <p className="mt-1 font-body text-[10.8px] leading-[1.54] text-charcoal">
          Preventing the neurosis of incongruence and transforming a
          self-limiting self-image into a functional asset requires intentional
          psychological refactoring. Developers can deploy three evidence-based
          protocols to rewrite their internal code:
        </p>
      </div>

      {/* 3 Evidence-Based Protocols with Cross-Article Hyperlinks */}
      <div className="space-y-2.5">
        {/* Protocol 1 */}
        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-sans text-[8.8px] font-bold uppercase tracking-[0.15em] text-terracotta">
              Protocol 01 • Cognitive Recompilation
            </span>
            <span className="font-sans text-[8.5px] font-semibold text-mahogany/75">
              Implicit Theories of Intelligence
            </span>
          </div>
          <h3 className="mt-0.5 font-display text-[13px] font-bold text-mahogany">
            Refactoring Mindsets: The &ldquo;Yet&rdquo; Protocol{' '}
            <CitationLink id="dweck-2006" label="(Dweck, 2006)" />
          </h3>
          <p className="mt-1 font-body text-[10.6px] leading-[1.52] text-charcoal">
            Shift away from a <em>Fixed Mindset</em>—which views traits as
            static limits—toward a <em>Growth Mindset</em>, the conviction that
            abilities develop through sustained effort, learning from bugs, and
            non-defensive feedback{' '}
            <CitationLink id="dweck-2006" label="(Dweck, 2006)" />. As explored
            in teammate Dwayne Ilano&apos;s feature,{' '}
            <CrossLink page={20} onNavigate={onNavigate}>
              <em>The Mindset Update</em> (p. 20)
            </CrossLink>
            , Dweck&apos;s most lightweight intervention appends{' '}
            <strong>&ldquo;yet&rdquo;</strong> to limiting thoughts—converting{' '}
            <em>&ldquo;I cannot do this&rdquo;</em> into{' '}
            <em>&ldquo;I cannot do this yet.&rdquo;</em> Dwayne illustrates this
            shift&apos;s personal impact in{' '}
            <CrossLink page={21} onNavigate={onNavigate}>
              <em>Quit, Don&apos;t Quit &lsquo;Yet&rsquo;</em> (p. 21)
            </CrossLink>
            , reframing terminal failure into an open developmental trajectory.
          </p>
        </div>

        {/* Protocol 2 */}
        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-sans text-[8.8px] font-bold uppercase tracking-[0.15em] text-terracotta">
              Protocol 02 • Pre-Review Integrity Buffer
            </span>
            <span className="font-sans text-[8.5px] font-semibold text-mahogany/75">
              Identity Threat Mitigation
            </span>
          </div>
          <h3 className="mt-0.5 font-display text-[13px] font-bold text-mahogany">
            Securing System Integrity: Self-Affirmation Theory{' '}
            <CitationLink id="steele-1988" label="(Steele, 1988)" />
          </h3>
          <p className="mt-1 font-body text-[10.6px] leading-[1.52] text-charcoal">
            Even with a growth mindset, harsh critique on a major build can
            trigger ego defenses.{' '}
            <CitationLink id="steele-1988" label="Steele's (1988)" />{' '}
            Self-Affirmation Theory demonstrates that people are fundamentally
            motivated to preserve global personal integrity; when a specific
            technical domain feels threatened, individuals rationalize or reject
            valid feedback. Practicing <em>flexible re-affirmation</em>—anchoring
            in an unrelated core value prior to intense code reviews or database
            debates—lowers defensiveness. See Week 3 of Dwayne&apos;s{' '}
            <CrossLink page={22} onNavigate={onNavigate}>
              <em>Your Mindset Upgrade</em> roadmap (p. 22)
            </CrossLink>{' '}
            for a daily values-anchoring exercise.
          </p>
        </div>

        {/* Protocol 3 */}
        <div className="rounded-md border border-mahogany/20 bg-[#F6EFE6] p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-sans text-[8.8px] font-bold uppercase tracking-[0.15em] text-terracotta">
              Protocol 03 • Resilient Exception Handling
            </span>
            <span className="font-sans text-[8.5px] font-semibold text-mahogany/75">
              Autonomous Worth vs. Social Gauge
            </span>
          </div>
          <h3 className="mt-0.5 font-display text-[13px] font-bold text-mahogany">
            Graceful Error Handling: Self-Compassion vs. The Sociometer{' '}
            <CitationLink id="leary-1995" label="(Leary et al., 1995;" />{' '}
            <CitationLink id="neff-2003a" label="Neff, 2003a)" />
          </h3>
          <p className="mt-1 font-body text-[10.6px] leading-[1.52] text-charcoal">
            <CitationLink id="leary-1995" label="Leary et al.'s (1995)" />{' '}
            Sociometer Theory conceptualizes self-esteem as an evolutionary
            gauge tracking social inclusion versus exclusion—making contingent
            self-esteem fragile during technical failures. Conversely,{' '}
            <CitationLink id="neff-2003a" label="Neff's (2003a)" />{' '}
            Self-Compassion framework establishes stable internal error handling
            (detailed alongside{' '}
            <CrossLink page={20} onNavigate={onNavigate}>
              Dwayne&apos;s tripartite breakdown on p. 20
            </CrossLink>
            ): extending <strong>self-kindness</strong> over harsh
            self-judgment, recognizing <strong>common humanity</strong> so bugs
            feel universal rather than isolating, and practicing{' '}
            <strong>mindfulness</strong> without over-identifying with mistakes.
          </p>
        </div>
      </div>

      <div className="rounded-md border border-terracotta/35 bg-white/80 p-3">
        <h3 className="font-display text-[12px] font-bold text-mahogany">
          Rehearse the protocol in a code review
        </h3>
        <div className="mt-2 grid grid-cols-3 gap-2.5">
          <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
            <p className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              Before
            </p>
            <p className="mt-1 font-body text-[9.8px] leading-[1.44] text-charcoal">
              Name the specific skill under pressure and recall a value that
              still matters beyond this one review.
            </p>
          </div>
          <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
            <p className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              During
            </p>
            <p className="mt-1 font-body text-[9.8px] leading-[1.44] text-charcoal">
              Separate the comment about the work from a verdict about the
              person; ask which change would make the next test clearer.
            </p>
          </div>
          <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
            <p className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              After
            </p>
            <p className="mt-1 font-body text-[9.8px] leading-[1.44] text-charcoal">
              Try one revision, note what the evidence says, and acknowledge
              effort without requiring instant mastery.
            </p>
          </div>
        </div>
      </div>

      <p className="rounded border border-mahogany/15 bg-white/75 px-3 py-2 font-body text-[10px] italic leading-[1.45] text-mahogany">
        Treating self-image not as a hardcoded restriction, but as a dynamic
        cybernetic system steered by mindful effort, bridges our current local
        configuration with our Ideal Self.
      </p>

      <HorizonStrip
        shortTerm="Before opening an intimidating repository or PR critique this week, write a 2-minute core-value affirmation and append 'yet' to every imposter thought."
        longTerm="Build an engineering career anchored in psychological congruence—welcoming architectural scrutiny and unfamiliar domains without protective self-sabotage."
      />
    </div>
  </MagazinePage>
);

export const MarcPage4: React.FC = () => (
  <MagazinePage
    pageNumber={15}
    sectionTitle="Unit 02 • Personal Reflection & Runtime Audit"
    footerLeft="By Marc Stephen S. Pangan • Proposal & Logistics Manager"
  >
    <div className="flex h-full flex-col gap-3.5">
      <ReflectionBox title="Debugging the Servo-Mechanism of Imposter Syndrome">
        <div className="grid grid-cols-2 gap-4 text-[10.8px] leading-[1.55]">
          <div className="space-y-2.5">
            <p>
              Stepping into complex software projects and transitioning toward
              specialized technical domains presents a constant tension between
              who I am and who I aim to be. My <strong>Ideal Self</strong> is a
              confident, capable developer—someone who effortlessly solves
              complex problems in the blink of an eye, instantly knowing how to
              utilize code to turn my idea into a solution. However, during
              moments of intense pressure or when stepping into unfamiliar
              technical territory, my internal <strong>Self-Image</strong> often
              tells a very different story: that of a student who is one failed
              project away from being exposed as out of my depth.
            </p>
            <p>
              This gap between my ideal trajectory and my perceived capability
              is a clear example of{' '}
              <CitationLink id="rogers-1959" label="Carl Rogers' (1959)" />{' '}
              concept of incongruence. When that gap widens, the resulting
              psychological friction triggers immediate defensiveness and
              vulnerability. Rather than facing the intimidating codebase
              head-on, my subconscious mind attempts to protect my self-image
              from potential failure, utilizing AI to create projects out of my
              current skillset, whilst trying to keep up with peers and
              competitors.
            </p>
          </div>

          <div className="space-y-2.5">
            <p>
              This is precisely where{' '}
              <CitationLink id="maltz-1960" label="Maxwell Maltz's (1960)" />{' '}
              Psycho-Cybernetics manifests in daily technical work. When my
              internal configuration is set to{' '}
              <em>&ldquo;I am not equipped to build this architecture,&rdquo;</em>{' '}
              the servo-mechanism doesn&apos;t stop me from working
              entirely—instead, it redirects my energy toward{' '}
              <strong>productive procrastination</strong> to protect me from the
              risk of failing.
            </p>
            <p>
              I experienced this firsthand while tackling an integration problem
              in a project I ideated a month ago. Facing a daunting wall of
              text, my subconscious sought a safe escape route, choosing the
              easier option of simulating competence (larping) rather than
              actually learning the process myself. Suddenly, I found myself
              addicted to creating projects with just a few words sent into the
              terminal. It felt like
              necessary effort to pivot my skills into a modern route, but in
              reality, it was my servo-mechanism executing a graceful exit from
              high-stakes work—distracting myself with low-risk vibe coding to
              avoid touching the actual codebase. Catching that defense in the
              act lets me continuously update my internal code toward genuine
              growth rather than self-protective retreat.
            </p>
          </div>
        </div>
      </ReflectionBox>

      <PullQuote
        quote="Realigning my self-image with my ideal self isn't about instant perfection; it's about continuously updating my internal code so my servo-mechanism drives me toward genuine growth rather than self-protective retreat."
        attribution="Marc Stephen S. Pangan • Personal Self-Analysis"
      />

      {/* Companion Systems Trace Box */}
      <div className="rounded-md border border-mahogany/25 bg-white/85 p-3.5">
        <div className="flex items-center justify-between border-b border-mahogany/15 pb-1.5">
          <div className="flex items-center gap-1.5">
            <Terminal className="h-3.5 w-3.5 text-terracotta" />
            <span className="font-sans text-[9px] font-bold uppercase tracking-[0.15em] text-mahogany">
              Runtime Diagnostic Trace: Catching Productive Procrastination in
              the Act
            </span>
          </div>
          <span className="font-sans text-[8.5px] font-semibold text-terracotta">
            Self-Monitoring Protocol
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-3 gap-2.5 font-sans">
          <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
            <span className="text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              01 • Threat Trigger
            </span>
            <p className="mt-1 font-body text-[10px] leading-[1.45] text-charcoal">
              <strong>Signal:</strong> Unfamiliar integration spec or dense
              documentation wall widens Rogers&apos; incongruence gap and spikes
              imposter dread.
            </p>
          </div>

          <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
            <span className="text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              02 • Decoy Escape Script
            </span>
            <p className="mt-1 font-body text-[10px] leading-[1.45] text-charcoal">
              <strong>Symptom:</strong> Servo-mechanism pivots to low-stakes
              terminal &ldquo;vibe coding&rdquo;—simulating momentum while
              avoiding the real codebase.
            </p>
          </div>

          <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
            <span className="text-[8.5px] font-bold uppercase tracking-wider text-mahogany">
              03 • Manual Override
            </span>
            <p className="mt-1 font-body text-[10px] leading-[1.45] text-charcoal">
              <strong>Patch:</strong> Pause prompt generation, isolate one small
              integration module manually, and practice self-kindness while
              debugging.
            </p>
          </div>
        </div>

        <div className="rounded border border-mahogany/15 bg-white/75 px-3 py-2">
          <div className="grid grid-cols-3 gap-3 font-body text-[9.7px] leading-[1.42] text-charcoal">
            <p>
              <strong className="font-sans text-mahogany">Pause:</strong> Notice
              the fixed verdict before acting on it.
            </p>
            <p>
              <strong className="font-sans text-mahogany">Reframe:</strong> State
              what remains to be learned, without denying the difficulty.
            </p>
            <p>
              <strong className="font-sans text-mahogany">Return:</strong> Choose
              one small attempt and review what it teaches.
            </p>
          </div>
        </div>

        <div className="rounded-md border border-terracotta/40 bg-[#F6EFE6] px-3 py-2.5">
          <h3 className="font-display text-[11.5px] font-bold text-mahogany">
            A practical re-entry after avoidance
          </h3>
          <div className="mt-1.5 grid grid-cols-3 gap-3 font-body text-[9.8px] leading-[1.45] text-charcoal">
            <p>
              <strong className="font-sans text-mahogany">Name the trigger.</strong>{' '}
              Which part of the task feels exposing: unfamiliar terminology,
              integration risk, or asking for help?
            </p>
            <p>
              <strong className="font-sans text-mahogany">Reduce the first step.</strong>{' '}
              Open one relevant file, write one question, or run one focused test
              before reaching for a shortcut.
            </p>
            <p>
              <strong className="font-sans text-mahogany">Review the evidence.</strong>{' '}
              Afterward, record what you learned and what support would make the
              next attempt more manageable. Carry one observation into the next
              work session instead of replaying the whole mistake.
            </p>
          </div>
        </div>
      </div>
    </div>
  </MagazinePage>
);