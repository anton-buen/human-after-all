import React, { useState } from 'react';
import { Cpu, ShieldCheck } from 'lucide-react';
import { MagazinePage } from '../../components/layout/MagazinePage';
import { ArticleHeader } from '../../components/editorial/ArticleHeader';
import { CitationLink } from '../../components/editorial/CitationLink';
import { PullQuote } from '../../components/editorial/PullQuote';
import { ReflectionBox } from '../../components/editorial/ReflectionBox';
import { HorizonStrip } from '../../components/editorial/HorizonStrip';

interface CapsScenario {
  id: string;
  triggerLabel: string;
  ifCondition: string;
  cognitiveUnit: string;
  affectiveUnit: string;
  thenSignature: string;
  agencyTip: string;
}

const CAPS_SCENARIOS: CapsScenario[] = [
  {
    id: 'code-review',
    triggerLabel: '01 • Harsh Code Review',
    ifCondition: 'IF architecture is publicly challenged during a PR review...',
    cognitiveUnit: 'Perceived threat to technical competence & peer standing',
    affectiveUnit: 'Spike in defensive anxiety & evaluative stress',
    thenSignature:
      'THEN responds with rigid justification or silence unless reframed as collaborative system calibration.',
    agencyTip: 'Separate code critique from identity; ask clarifying trade-off questions.',
  },
  {
    id: 'solo-debug',
    triggerLabel: '02 • Solo Deep Debugging',
    ifCondition: 'IF isolating a deterministic runtime bug alone at night...',
    cognitiveUnit: 'High perceived control & clear diagnostic expectancy',
    affectiveUnit: 'Calm intrinsic curiosity & absorbed flow state',
    thenSignature:
      'THEN exhibits deep conscientiousness, methodical hypothesis testing, and high frustration tolerance.',
    agencyTip: 'Log root-cause notes manually to reinforce long-term schema retention.',
  },
  {
    id: 'ai-offload',
    triggerLabel: '03 • Deadline + AI Prompt',
    ifCondition: 'IF facing boilerplate friction with an LLM tab open...',
    cognitiveUnit: '"Minimax" efficiency heuristic activates proxy agency',
    affectiveUnit: 'Immediate relief via reduced cognitive friction',
    thenSignature:
      'THEN delegates synthesis via cognitive offloading—risking automation complacency over repeated loops.',
    agencyTip: 'Enforce desirable difficulty: draft core logic before prompting.',
  },
];

const TESSERA_NODES = [
  {
    step: '01',
    label: 'Triggering Situation',
    detail: 'Algorithmic prompt or coding friction appears',
  },
  {
    step: '02',
    label: 'Expectancy',
    detail: 'Anticipating instant relief via AI proxy output',
  },
  {
    step: '03',
    label: 'State Expression',
    detail: 'Short-term drop in frustration tolerance',
  },
  {
    step: '04',
    label: 'ReAction',
    detail: 'Habitual cognitive offloading logged',
  },
  {
    step: '05',
    label: 'Trait Shift',
    detail: 'Micro-episodes crystallize into enduring habits',
  },
];

const CapsSimulatorWidget: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('code-review');
  const active =
    CAPS_SCENARIOS.find((s) => s.id === activeId) ?? CAPS_SCENARIOS[0];

  return (
    <div className="space-y-2.5 rounded-md border border-mahogany/25 bg-[#F6EFE6] p-3.5">
      <div className="flex items-center justify-between border-b border-mahogany/15 pb-2">
        <div className="flex items-center gap-1.5">
          <Cpu className="h-3.5 w-3.5 text-terracotta" />
          <span className="font-sans text-[9px] font-bold uppercase tracking-[0.16em] text-mahogany">
            Interactive CAPS &ldquo;If–Then&rdquo; Signature Simulator (Mischel
            &amp; Shoda, 1995)
          </span>
        </div>
        <span className="font-sans text-[8.5px] font-semibold uppercase tracking-wider text-terracotta print:hidden">
          Click a Situational Trigger
        </span>
      </div>

      {/* Screen Interactive Mode */}
      <div className="mt-2.5 space-y-2.5 print:hidden">
        <div className="grid grid-cols-3 gap-2">
          {CAPS_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setActiveId(sc.id)}
              className={`rounded px-2.5 py-2 font-sans text-[9.5px] font-semibold transition ${
                sc.id === activeId
                  ? 'bg-mahogany text-cream shadow-sm'
                  : 'border border-mahogany/20 bg-white/85 text-mahogany hover:border-terracotta'
              }`}
            >
              {sc.triggerLabel}
            </button>
          ))}
        </div>

        <div className="my-2.5 grid grid-cols-3 gap-2.5 font-sans">
          <div className="rounded border border-mahogany/15 bg-white p-2.5">
            <span className="block text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              Situational Input (IF)
            </span>
            <p className="mt-1 font-body text-[10.2px] leading-snug text-charcoal">
              {active.ifCondition}
            </p>
          </div>
          <div className="rounded border border-mahogany/15 bg-white p-2.5">
            <span className="block text-[8.5px] font-bold uppercase tracking-wider text-mahogany">
              Cognitive-Affective Units
            </span>
            <p className="mt-1 font-body text-[10px] leading-snug text-charcoal">
              <strong>Cognition:</strong> {active.cognitiveUnit}
              <br />
              <strong>Affect:</strong> {active.affectiveUnit}
            </p>
          </div>
          <div className="rounded border border-terracotta/45 bg-mahogany/[0.04] p-2.5">
            <span className="block text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              Behavioral Output (THEN)
            </span>
            <p className="mt-1 font-body text-[10.2px] leading-snug text-charcoal">
              {active.thenSignature}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between rounded bg-mahogany px-3 py-1.5 font-sans text-[9.2px] text-cream">
          <span className="font-bold uppercase tracking-wider text-terracotta">
            Self-Regulatory Override:
          </span>
          <span className="font-body italic text-cream/95">
            {active.agencyTip}
          </span>
        </div>
      </div>

      {/* Static All-Scenarios Matrix in Print/PDF */}
      <div className="mt-2.5 hidden grid-cols-3 gap-2.5 print:grid">
        {CAPS_SCENARIOS.map((sc) => (
          <div
            key={sc.id}
            className="rounded border border-mahogany/20 bg-white p-2.5"
          >
            <p className="font-sans text-[8.5px] font-bold uppercase text-terracotta">
              {sc.triggerLabel}
            </p>
            <p className="mt-1 font-body text-[9.5px] leading-snug text-charcoal">
              <strong>{sc.ifCondition}</strong> {sc.thenSignature}
            </p>
            <p className="mt-1 border-t border-mahogany/10 pt-1 font-sans text-[8.5px] font-medium text-mahogany">
              Override: {sc.agencyTip}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AntonPage1: React.FC = () => (
  <MagazinePage
    pageNumber={4}
    sectionTitle="Unit 01 • Personality Systems"
    footerLeft="By Antonio III B. Buenafe • Editor-in-Chief"
  >
    <div className="flex h-full flex-col gap-3.5">
      <ArticleHeader
        unitBadge="Unit 01 • Personality"
        title="The Core of Who We Are in a Digital Age"
        subtitle="Exploring the psychological architecture of personality, its genetic and environmental programming, and how daily interactions with modern algorithms shape the developing self."
        author="Antonio III B. Buenafe"
        role="Editor-in-Chief"
      />

      <div className="grid grid-cols-2 gap-4 font-body text-[10.8px] leading-[1.56] text-charcoal">
        <div className="space-y-2.5">
          <p>
            <span className="float-left mr-2 mt-0.5 font-display text-[34px] font-bold leading-[0.85] text-terracotta">
              C
            </span>
            omputer Science students dedicate thousands of hours to mastering
            compilers, neural networks, and algorithmic efficiency. Yet, the
            most complex and consequential information processing system exists
            entirely outside the machine: the human mind. As artificial
            intelligence and digital environments become deeply entangled with
            daily life, understanding the psychological frameworks that govern
            human behavior is no longer solely the domain of the social
            sciences. To build human-centered digital tools—and to maintain
            cognitive agency while using them—the technologists of tomorrow must
            first understand the foundational &ldquo;source code&rdquo; of human
            psychology.
          </p>

          <h2 className="pt-1 font-display text-[13.5px] font-bold leading-snug text-mahogany">
            The Operating System of the Self: Redefining Personality
          </h2>
          <p>
            In colloquial terms, personality is often reduced to a static list
            of descriptive adjectives, like a fixed character class in a
            role-playing game. The etymological origin of the term even
            reinforces this superficial view; it traces back to the Latin word{' '}
            <em>persona</em>, which referred to the theatrical mask worn by
            Roman actors{' '}
            <CitationLink id="allport-1937" label="(Allport, 1937)" />.
            Historically, this implied that personality was merely the
            outward-facing interface presented to the social world{' '}
            <CitationLink
              id="brisbane-riker-1965"
              label="(Brisbane & Riker, 1965)"
            />
            .
          </p>
        </div>

        <div className="space-y-2.5">
          <p>
            Modern psychology, however, conceptualizes personality as a highly
            sophisticated, adaptive system. The foundational paradigm shift
            occurred when Gordon Allport formally defined personality as
            &ldquo;the dynamic organization within the individual of those
            psychophysical systems that determine his unique adjustment to the
            environment&rdquo;{' '}
            <CitationLink id="allport-1937" label="(Allport, 1937)" />. The
            critical phrase here is <em>dynamic organization</em>. Personality
            is not a static, hardcoded script; it is a continuously updating
            operating system.
          </p>
          <p>
            For those versed in computational logic, the Cognitive-Affective
            Personality System (CAPS) offers a highly resonant framework.
            Developed by Walter Mischel and Yuichi Shoda, CAPS posits that a
            person is not just a set of average traits, but rather a complex
            network of cognitive and emotional units that fire in specific
            patterns based on situational inputs{' '}
            <CitationLink
              id="mischel-shoda-1995"
              label="(Mischel & Shoda, 1995)"
            />
            . Just as a machine learning model refines its weights based on new
            training data, a healthy personality maintains core consistency
            while dynamically reorganizing itself to adapt to external stimuli.
          </p>
        </div>
      </div>

      {/* Paradigm Shift Comparison Strip */}
      <div className="grid grid-cols-2 gap-3 rounded-md border border-mahogany/20 bg-white/80 p-2.5 font-sans">
        <div className="border-r border-mahogany/15 pr-2.5">
          <span className="text-[8.5px] font-bold uppercase tracking-wider text-mahogany/65">
            Classical View • Static Mask (Persona)
          </span>
          <p className="mt-0.5 font-body text-[10px] leading-snug text-charcoal">
            Treats traits as fixed, context-blind labels—an unchanging surface
            interface presented passively to observers.
          </p>
        </div>
        <div className="pl-0.5">
          <span className="text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            Modern Systems View • Dynamic Organization (Allport / CAPS)
          </span>
          <p className="mt-0.5 font-body text-[10px] leading-snug text-charcoal">
            Operates as an adaptive psychophysical network executing
            context-sensitive &ldquo;if–then&rdquo; signatures across changing
            environments.
          </p>
        </div>
      </div>

      <CapsSimulatorWidget />
    </div>
  </MagazinePage>
);

export const AntonPage2: React.FC = () => (
  <MagazinePage
    pageNumber={5}
    sectionTitle="Unit 01 • Nature, Nurture & Reciprocal Determinism"
    footerLeft="By Antonio III B. Buenafe • Editor-in-Chief"
  >
    <div className="flex h-full flex-col gap-3.5 print:pb-7">
      {/* Section 1: Hardware vs. Software */}
      <div>
        <h2 className="font-display text-[16px] font-bold text-mahogany">
          Hardware vs. Software: The Nature and Nurture of Traits
        </h2>

        <div className="mt-2 grid grid-cols-2 gap-4 font-body text-[10.8px] leading-[1.56] text-charcoal">
          <p>
            In any computational system, overall performance is dictated by the
            interaction between underlying hardware architecture and installed
            software. Decades of behavioral genetics research demonstrate a
            robust biological foundation: genetic factors account for{' '}
            <strong>40% to 50%</strong> of the variance in human personality
            traits across populations{' '}
            <CitationLink
              id="bouchard-loehlin-2001"
              label="(Bouchard & Loehlin, 2001)"
            />
            . Across the Big Five domains—extraversion, agreeableness,
            conscientiousness, neuroticism, and openness—data consistently
            reflects this 40% to 50% heritability baseline{' '}
            <CitationLink
              id="bouchard-loehlin-2001"
              label="(Bouchard & Loehlin, 2001;"
            />{' '}
            <CitationLink id="loehlin-1998" label="Loehlin et al., 1998)" />,
            acting as psychological &ldquo;hardware&rdquo; constraining how we
            process emotional and social data{' '}
            <CitationLink
              id="penke-jokela-2016"
              label="(Penke & Jokela, 2016)"
            />
            .
          </p>

          <p>
            The remaining 50% is largely attributed to non-shared environmental
            factors{' '}
            <CitationLink
              id="bouchard-loehlin-2001"
              label="(Bouchard & Loehlin, 2001)"
            />
            —the environmental &ldquo;software&rdquo; where digital spaces now
            play a disproportionate role. Through{' '}
            <em>active gene-environment correlation</em>, individuals possess
            heritable inclinations to actively select their environmental
            exposures{' '}
            <CitationLink id="plomin-1977" label="(Plomin et al., 1977)" />. A
            student predisposed toward high introversion and high openness may
            actively seek niche digital communities, immersive virtual spaces,
            or solitary algorithmic problem-solving—where selected digital
            software reinforces the hardware&apos;s default configurations.
          </p>
        </div>

        {/* Expanded Behavioral Genetics + Active rGE Breakdown Card */}
        <div className="mt-3 rounded-md border border-mahogany/20 bg-white/85 p-3 font-sans">
          <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-wider">
            <span className="text-mahogany">
              Biological Hardware (40%–50% Genetic Heritability)
            </span>
            <span className="text-terracotta">
              Environmental &amp; Digital Software (50%–60% Non-Shared Inputs)
            </span>
          </div>
          <div className="mt-1.5 flex h-5 w-full overflow-hidden rounded-sm">
            <div className="flex w-[45%] items-center justify-center bg-mahogany text-[8.5px] font-bold tracking-wider text-cream">
              TEMPERAMENT &amp; TRAIT BASELINE
            </div>
            <div className="flex w-[55%] items-center justify-center bg-terracotta text-[8.5px] font-bold tracking-wider text-white">
              CULTURE, INTERFACES &amp; ALGORITHMIC HABITS
            </div>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-2.5 border-t border-mahogany/10 pt-2">
            <div>
              <span className="text-[8.5px] font-bold uppercase text-mahogany">
                1. Innate Predisposition
              </span>
              <p className="mt-0.5 font-body text-[9.6px] leading-snug text-charcoal/90">
                Sets baseline arousal thresholds, emotional reactivity, and
                processing tendencies.
              </p>
            </div>
            <div>
              <span className="text-[8.5px] font-bold uppercase text-terracotta">
                2. Active Niche Selection
              </span>
              <p className="mt-0.5 font-body text-[9.6px] leading-snug text-charcoal/90">
                Heritable traits steer which digital forums, tools, and coding
                workflows we gravitate toward.
              </p>
            </div>
            <div>
              <span className="text-[8.5px] font-bold uppercase text-mahogany">
                3. Software Reinforcement
              </span>
              <p className="mt-0.5 font-body text-[9.6px] leading-snug text-charcoal/90">
                Chosen digital environments feed back to amplify or recalibrate
                those baseline dispositions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Algorithmic Feedback Loop + Expanded Centerpiece SVG */}
      <div className="flex flex-1 flex-col gap-2.5 border-t border-mahogany/15 pt-3">
        <h2 className="font-display text-[16px] font-bold text-mahogany">
          The Algorithmic Feedback Loop: Reciprocal Determinism in a Tech World
        </h2>

        <div className="grid grid-cols-2 gap-4 font-body text-[10.8px] leading-[1.56] text-charcoal">
          <p>
            As digital workspaces and human-centered AI become dominant
            environments for modern knowledge workers, these tools actively
            shape psychological traits. Through Social Learning Theory,{' '}
            <em>reciprocal determinism</em> asserts that human behavior,
            internal personal factors (cognition and self-efficacy), and
            environmental stimuli interact in a continuous bidirectional loop{' '}
            <CitationLink id="bandura-1986" label="(Bandura, 1986)" />.
          </p>
          <p>
            Today, that loop includes large language models and AI assistants.
            Bandura&apos;s concept of <em>proxy agency</em> describes acting
            through external agents who possess the resources or computational
            power to achieve desired outcomes{' '}
            <CitationLink id="bandura-2001" label="(Bandura, 2001)" />—making
            artificial intelligence the ultimate proxy agent in modern software
            engineering{' '}
            <CitationLink id="bandura-2006" label="(Bandura, 2006)" />.
          </p>
        </div>

        {/* Centerpiece Architectural SVG + Direct vs Proxy Agency Footer */}
        <div className="space-y-2 rounded-md border border-mahogany/25 bg-[#F6EFE6] px-4 py-3">
          <p className="text-center font-sans text-[9px] font-bold uppercase tracking-[0.18em] text-terracotta">
            Triadic Reciprocal Determinism in AI-Mediated Engineering (Bandura,
            1986, 2006)
          </p>

          <svg
            viewBox="0 0 660 198"
            className="mx-auto my-1 h-[178px] w-full"
            role="img"
            aria-label="Triadic Reciprocal Determinism loop connecting Internal Personal Factors, Digital AI Environment, and Developer Behavior"
          >
            <defs>
              <marker
                id="arrowTerracotta"
                markerWidth="7"
                markerHeight="7"
                refX="5.5"
                refY="3.5"
                orient="auto"
              >
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#D27D67" />
              </marker>
              <marker
                id="arrowMahogany"
                markerWidth="7"
                markerHeight="7"
                refX="5.5"
                refY="3.5"
                orient="auto"
              >
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#4A2C2A" />
              </marker>
            </defs>

            {/* Top Node: Personal Factors */}
            <rect x="200" y="6" width="260" height="54" rx="6" fill="#4A2C2A" />
            <text
              x="330"
              y="26"
              textAnchor="middle"
              fill="#EADDCF"
              fontSize="10.5"
              fontWeight="bold"
              fontFamily="Inter, sans-serif"
            >
              INTERNAL PERSONAL FACTORS (P)
            </text>
            <text
              x="330"
              y="44"
              textAnchor="middle"
              fill="#EADDCF"
              fontSize="9.5"
              fontFamily="Lora, serif"
            >
              Self-Efficacy • Cognitive Agency • Vigilance
            </text>

            {/* Bottom-Left Node: Environment */}
            <rect
              x="14"
              y="132"
              width="246"
              height="56"
              rx="6"
              fill="#FFFFFF"
              stroke="#D27D67"
              strokeWidth="1.8"
            />
            <text
              x="137"
              y="153"
              textAnchor="middle"
              fill="#4A2C2A"
              fontSize="10.5"
              fontWeight="bold"
              fontFamily="Inter, sans-serif"
            >
              DIGITAL ENVIRONMENT STIMULI (E)
            </text>
            <text
              x="137"
              y="171"
              textAnchor="middle"
              fill="#222222"
              fontSize="9.5"
              fontFamily="Lora, serif"
            >
              LLMs • AI Proxy Agents • Automated Code
            </text>

            {/* Bottom-Right Node: Behavior */}
            <rect
              x="400"
              y="132"
              width="246"
              height="56"
              rx="6"
              fill="#FFFFFF"
              stroke="#4A2C2A"
              strokeWidth="1.8"
            />
            <text
              x="523"
              y="153"
              textAnchor="middle"
              fill="#4A2C2A"
              fontSize="10.5"
              fontWeight="bold"
              fontFamily="Inter, sans-serif"
            >
              COGNITIVE &amp; CODING BEHAVIOR (B)
            </text>
            <text
              x="523"
              y="171"
              textAnchor="middle"
              fill="#222222"
              fontSize="9.5"
              fontFamily="Lora, serif"
            >
              Cognitive Offloading vs. Deep Synthesis
            </text>

            {/* Bidirectional Edges & Path Labels */}
            <path
              d="M235 64 L150 126"
              stroke="#D27D67"
              strokeWidth="2"
              markerEnd="url(#arrowTerracotta)"
            />
            <text
              x="162"
              y="88"
              textAnchor="end"
              fill="#4A2C2A"
              fontSize="8.5"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              Prompt Reliance
            </text>

            <path
              d="M425 64 L510 126"
              stroke="#D27D67"
              strokeWidth="2"
              markerEnd="url(#arrowTerracotta)"
            />
            <text
              x="498"
              y="88"
              textAnchor="start"
              fill="#4A2C2A"
              fontSize="8.5"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              Reshapes Self-Efficacy
            </text>

            <path
              d="M268 160 H390"
              stroke="#4A2C2A"
              strokeWidth="2"
              strokeDasharray="5 3"
              markerEnd="url(#arrowMahogany)"
            />
            <text
              x="330"
              y="151"
              textAnchor="middle"
              fill="#D27D67"
              fontSize="8.5"
              fontWeight="bold"
              fontFamily="Inter, sans-serif"
            >
              Proxy Feedback Loop
            </text>

            <rect
              x="288"
              y="93"
              width="84"
              height="26"
              rx="13"
              fill="#D27D67"
            />
            <text
              x="330"
              y="109"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8.5"
              fontWeight="bold"
              fontFamily="Inter, sans-serif"
            >
              P ↔ E ↔ B
            </text>
          </svg>

          <div className="grid grid-cols-2 gap-3 border-t border-mahogany/15 pt-2 font-sans text-[9.2px]">
            <div>
              <strong className="uppercase text-mahogany">Direct Agency:</strong>{' '}
              <span className="font-body text-charcoal/90">
                Using AI as a sparring partner while retaining first-principles
                architectural comprehension.
              </span>
            </div>
            <div>
              <strong className="uppercase text-terracotta">
                Unchecked Proxy Agency:
              </strong>{' '}
              <span className="font-body text-charcoal/90">
                Outsourcing core reasoning until metacognitive vigilance and
                self-efficacy atrophy.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </MagazinePage>
);

export const AntonPage3: React.FC = () => (
  <MagazinePage
    pageNumber={6}
    sectionTitle="Unit 01 • Cognitive Offloading & Personal Disclosure"
    footerLeft="By Antonio III B. Buenafe • Editor-in-Chief"
  >
    <div className="flex h-full flex-col gap-3.5 print:pb-7">
      <div className="grid grid-cols-2 gap-4 font-body text-[10.8px] leading-[1.56] text-charcoal">
        <p>
          When technology users delegate complex problem-solving or code
          generation to artificial intelligence, they engage in{' '}
          <em>cognitive offloading</em>—transferring processing demands to an
          external digital resource to free up internal working memory{' '}
          <CitationLink
            id="risko-gilbert-2016"
            label="(Risko & Gilbert, 2016)"
          />
          . While efficient in the short term, excessive offloading alters the
          environmental stimuli in the reciprocal determinism loop. Relying too
          heavily on automated feedback triggers{' '}
          <em>automation complacency</em>, over-trusting system outputs while
          reducing metacognitive vigilance{' '}
          <CitationLink
            id="parasuraman-manzey-2010"
            label="(Parasuraman & Manzey, 2010)"
          />
          , which subsequently reshapes internal self-efficacy and cognitive
          agency <CitationLink id="bandura-1997" label="(Bandura, 1997)" />.
        </p>

        <p>
          This micro-level interaction scales to macro-level trait change. The{' '}
          <strong>TESSERA</strong> framework (<em>Triggering situations,
          Expectancy, States/State expressions, and ReActions</em>) explains how
          long-term personality development emerges from repeated situational
          episodes{' '}
          <CitationLink
            id="wrzus-roberts-2017"
            label="(Wrzus & Roberts, 2017)"
          />
          . Every time an algorithm triggers immediate gratification, lowered
          frustration tolerance, or delegated critical thought, that reaction is
          logged in the psychological system—crystallizing over repeated
          micro-transactions into enduring traits{' '}
          <CitationLink
            id="wrzus-roberts-2017"
            label="(Wrzus & Roberts, 2017)"
          />
          .
        </p>
      </div>

      {/* 5-Node TESSERA Micro-to-Macro Trait Pipeline */}
      <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
        <div className="flex items-center justify-between">
          <span className="font-sans text-[8.8px] font-bold uppercase tracking-[0.16em] text-mahogany">
            TESSERA Micro-to-Macro Personality Crystallization Pipeline
          </span>
          <span className="font-sans text-[8.5px] font-semibold text-terracotta">
            Wrzus &amp; Roberts (2017)
          </span>
        </div>
        <div className="mt-2 grid grid-cols-5 gap-2">
          {TESSERA_NODES.map((node) => (
            <div
              key={node.step}
              className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2"
            >
              <span className="font-sans text-[8.5px] font-bold text-terracotta">
                STEP {node.step}
              </span>
              <p className="mt-0.5 font-display text-[10px] font-bold leading-tight text-mahogany">
                {node.label}
              </p>
              <p className="mt-1 font-body text-[9px] leading-snug text-charcoal/90">
                {node.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      <PullQuote
        quote="By systematically engineering away the tedious parts of self-teaching, I had also engineered away the exact struggle that builds real intuition."
        attribution="Antonio III B. Buenafe • Personal Self-Analysis"
      />

      <div className="flex-1">
        <ReflectionBox title="Confusing Shipping Fast with Actually Growing: My Wake-Up Call with 'Vibe Coding'">
          <p className="text-[10.8px] leading-[1.55]">
            If I am being completely honest, my reliance on AI in my personal
            life didn&apos;t start out as some grand, calculated engineering
            strategy—it started because I naturally look for the path of least
            resistance. Outside of my coursework, I like to protect my free
            time. Whether I am playing table tennis, hanging out with my family,
            or just resting, I have always operated on a &ldquo;minimax&rdquo;
            mindset: getting the maximum possible output with the minimum amount
            of friction. In my self-teaching and personal side projects, like
            building <em>Yormetrics</em>, an experimental Next.js weather and
            class-suspension advisor, this turned into a habit of &ldquo;vibe
            coding.&rdquo; Instead of wrestling with every line of syntax
            myself, I would describe what I wanted to an AI, let it generate the
            heavy boilerplate, and just steer the ship from a high level. For a
            long time, I convinced myself this was just smart, modern resource
            management.
          </p>
          <p className="text-[10.8px] leading-[1.55]">
            The wake-up call hit when one of my personal builds broke in a way
            that a prompt window couldn&apos;t easily patch. Sitting there
            staring at my own screen, trying to trace a bug through files I
            hadn&apos;t manually written, I realized I didn&apos;t actually
            understand the underlying mechanics of my own project. I had fallen
            straight into automation complacency—getting so comfortable letting
            a tool do the heavy lifting that I stopped paying attention to how
            things actually worked under the hood. Even worse, my metacognitive
            vigilance—my ability to actively monitor my own thinking and catch
            gaps in my knowledge—had quietly dulled. By systematically
            engineering away the tedious parts of self-teaching, I had also
            engineered away the exact struggle that builds real intuition.
          </p>
          <p className="text-[10.8px] leading-[1.55]">
            That moment forced me to confront an uncomfortable truth about
            myself: I was confusing shipping fast with actually growing. My
            instinct to control my environment and optimize for comfort was
            costing me genuine mastery. Realizing that you cannot shortcut your
            way into competence, and that sometimes you have to intentionally
            choose the friction, is what makes self-awareness so difficult. You
            can&apos;t just rely on willpower to fix a habit like that; you have
            to audit your real self honestly, which is why moving toward
            intentional growth requires a structured framework like
            Boyatzis&apos; roadmap.
          </p>
        </ReflectionBox>
      </div>
    </div>
  </MagazinePage>
);

export const AntonPage4: React.FC = () => (
  <MagazinePage
    pageNumber={7}
    sectionTitle="Unit 01 • Actionable Growth Roadmap"
    footerLeft="By Antonio III B. Buenafe • Editor-in-Chief"
  >
    <div className="flex h-full flex-col gap-3">
      <div>
        <h2 className="font-display text-[17px] font-bold text-mahogany">
          Actionable Growth Roadmap: Debugging and Upgrading the Self
        </h2>
        <p className="mt-1 font-body text-[10.6px] leading-[1.5] text-charcoal">
          Because personality is a dynamic system, individuals can volitionally
          modify traits over time using targeted self-regulatory strategies{' '}
          <CitationLink id="hennecke-2014" label="(Hennecke et al., 2014)" />.
          Integrating Intentional Change Theory{' '}
          <CitationLink id="boyatzis-2006" label="(Boyatzis, 2006)" /> with
          volitional trait modification provides a five-stage architecture for
          reclaiming cognitive autonomy:
        </p>

        {/* 5-Stage Roadmap Table with Spacious Editorial Padding */}
        <div className="mt-2.5 overflow-hidden rounded-md border border-mahogany/25 bg-white/90">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-mahogany font-sans text-[8.8px] uppercase tracking-[0.14em] text-cream">
                <th className="w-[23%] px-3 py-2">Development Stage</th>
                <th className="w-[24%] px-3 py-2">Psychological Mechanism</th>
                <th className="px-3 py-2">
                  Description &amp; Digital Application
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-mahogany/15 font-body text-[10.2px] leading-[1.52] text-charcoal [&_td]:py-3.5">
              <tr>
                <td className="px-3 py-2.5 font-sans font-bold text-mahogany">
                  <span className="mr-1.5 inline-block rounded bg-terracotta/15 px-1.5 py-0.5 text-[8.5px] text-terracotta">
                    01
                  </span>
                  Understanding an Ideal
                </td>
                <td className="px-3 py-2.5 font-medium text-terracotta">
                  Discovering the Ideal Self{' '}
                  <CitationLink id="boyatzis-2006" label="(Boyatzis, 2006)" />
                </td>
                <td className="px-3 py-2.5">
                  Envision a future state aligned with core values and long-term
                  aspirations—designing an optimal identity as an ethically
                  resilient software architect who wields AI without losing
                  cognitive autonomy.
                </td>
              </tr>
              <tr className="bg-cream/35">
                <td className="px-3 py-2.5 font-sans font-bold text-mahogany">
                  <span className="mr-1.5 inline-block rounded bg-terracotta/15 px-1.5 py-0.5 text-[8.5px] text-terracotta">
                    02
                  </span>
                  Self-Awareness
                </td>
                <td className="px-3 py-2.5 font-medium text-terracotta">
                  Auditing the Real Self{' '}
                  <CitationLink id="boyatzis-2006" label="(Boyatzis, 2006)" />
                </td>
                <td className="px-3 py-2.5">
                  Conduct an objective audit of baseline traits and gaps using
                  concrete behavioral metrics (screen-time analytics, PR code
                  review feedback, and attention-span logs) to spot automation
                  complacency.
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2.5 font-sans font-bold text-mahogany">
                  <span className="mr-1.5 inline-block rounded bg-terracotta/15 px-1.5 py-0.5 text-[8.5px] text-terracotta">
                    03
                  </span>
                  Self-Realization
                </td>
                <td className="px-3 py-2.5 font-medium text-terracotta">
                  Creating a Learning Agenda{' '}
                  <CitationLink id="boyatzis-2006" label="(Boyatzis, 2006)" />
                </td>
                <td className="px-3 py-2.5">
                  Curate digital workspaces to enforce &ldquo;desirable
                  difficulty&rdquo;—deliberately restricting AI code generation
                  during deep-learning phases to stimulate metacognitive growth
                  and intellectual endurance.
                </td>
              </tr>
              <tr className="bg-cream/35">
                <td className="px-3 py-2.5 font-sans font-bold text-mahogany">
                  <span className="mr-1.5 inline-block rounded bg-terracotta/15 px-1.5 py-0.5 text-[8.5px] text-terracotta">
                    04
                  </span>
                  Decision to Change
                </td>
                <td className="px-3 py-2.5 font-medium text-terracotta">
                  Establishing Perceived Feasibility{' '}
                  <CitationLink
                    id="hennecke-2014"
                    label="(Hennecke et al., 2014)"
                  />
                </td>
                <td className="px-3 py-2.5">
                  Actively believe trait modification is feasible; recognizing
                  neuroplasticity as a core human capability provides the
                  catalyst to override default digital shortcuts and embrace
                  productive friction.
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2.5 font-sans font-bold text-mahogany">
                  <span className="mr-1.5 inline-block rounded bg-terracotta/15 px-1.5 py-0.5 text-[8.5px] text-terracotta">
                    05
                  </span>
                  Actualizing the Change
                </td>
                <td className="px-3 py-2.5 font-medium text-terracotta">
                  Triggering &amp; ReAction{' '}
                  <CitationLink
                    id="wrzus-roberts-2017"
                    label="(Wrzus & Roberts, 2017)"
                  />
                </td>
                <td className="px-3 py-2.5">
                  Experiment with new habits alongside human mentorship{' '}
                  <CitationLink id="boyatzis-2006" label="(Boyatzis, 2006)" />{' '}
                  so repeated, conscious technical practice hardens temporary
                  states into enduring conscientious traits.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 3 Operational Guardrails Strip */}
      <div className="grid grid-cols-3 gap-2.5 font-sans">
        <div className="rounded-md border border-mahogany/20 bg-white/80 p-2.5">
          <div className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Guardrail 01 • Friction First</span>
          </div>
          <p className="mt-1 font-body text-[9.6px] leading-snug text-charcoal">
            Spend 20 uninterrupted minutes tracing stack traces and docs before
            delegating syntax to an AI assistant.
          </p>
        </div>
        <div className="rounded-md border border-mahogany/20 bg-white/80 p-2.5">
          <div className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Guardrail 02 • Line Ownership</span>
          </div>
          <p className="mt-1 font-body text-[9.6px] leading-snug text-charcoal">
            Never commit generated boilerplate you cannot diagram, trace line by
            line, and patch offline under pressure.
          </p>
        </div>
        <div className="rounded-md border border-mahogany/20 bg-white/80 p-2.5">
          <div className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Guardrail 03 • Weekly Audit</span>
          </div>
          <p className="mt-1 font-body text-[9.6px] leading-snug text-charcoal">
            Review PR feedback and focus metrics weekly to spot creeping
            cognitive offloading before habits harden.
          </p>
        </div>
      </div>

      <HorizonStrip
        shortTerm="Enforce a 'manual-first' rule on core algorithms this week—tracing documentation and writing logic before consulting any LLM prompt window."
        longTerm="Graduate and enter software engineering as an autonomous systems thinker who leverages AI for scale while retaining deep architectural mastery."
      />

      {/* Compiling the Future Closing */}
      <div className="rounded-md border border-mahogany/25 bg-[#F6EFE6] px-4 py-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-[14px] font-bold text-mahogany">
            Compiling the Future
          </h3>
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-[0.16em] text-terracotta">
            Editorial Synthesis
          </span>
        </div>
        <p className="mt-1.5 font-body text-[10.5px] leading-[1.52] text-charcoal">
          The integration of traditional psychological frameworks into modern
          digital ecosystems reveals a profound truth: humans are highly
          programmable entities. While genetic hardware establishes 40% to 50%
          of our baseline parameters, the remaining environmental variance is
          actively shaped by the interfaces and algorithms we inhabit daily. By
          treating personality as a dynamic organization—and governing
          reciprocal determinism, proxy agency, and cognitive offloading—future
          technologists can build tools that elevate, rather than erode, the
          human mind.
        </p>
      </div>
    </div>
  </MagazinePage>
);