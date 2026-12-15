import React, { useState } from 'react';
import { Activity, RefreshCw } from 'lucide-react';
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

interface ProphecyPhase {
  step: number;
  phaseTitle: string;
  subtitle: string;
  trapMechanism: string;
  breakerAction: string;
}

const PROPHECY_PHASES: ProphecyPhase[] = [
  {
    step: 1,
    phaseTitle: '1. Our Beliefs',
    subtitle: 'Distorted Self-Image',
    trapMechanism:
      'False definition of the situation takes root: "I am awkward, uninteresting, and don\'t belong here compared to my peers." Internalized insecurity distorts perception.',
    breakerAction:
      'Reality-Check Protocol: Separate objective digital delay from Mind-Reading narratives before assuming contempt.',
  },
  {
    step: 2,
    phaseTitle: '2. Our Actions',
    subtitle: 'Protective Behaviors',
    trapMechanism:
      'Evokes self-protective armor in group spaces: withdrawing into silence, crossing arms, avoiding eye contact, or sending flat one-word updates.',
    breakerAction:
      'Opposite-Action Experiment: Approach rather than isolate—share an engaged question, warm reply, or genuine compliment.',
  },
  {
    step: 3,
    phaseTitle: "3. Others' Beliefs",
    subtitle: 'External Perception',
    trapMechanism:
      'Peers observe guarded silence and misinterpret defensive posture as cold indifference, disinterest, or unapproachable arrogance.',
    breakerAction:
      'Signal Transparency: Replace guarded brevity with open, human responsiveness so peers never have to guess your intent.',
  },
  {
    step: 4,
    phaseTitle: "4. Others' Actions",
    subtitle: 'Social Response (Closes Loop)',
    trapMechanism:
      'Peers hesitate to engage and omit the individual from plans. Witnessing exclusion triggers false vindication: "I was right—nobody accepts me."',
    breakerAction:
      'Self-Compassion Pivot (Neff, 2003b): Anchor in common humanity rather than treating social lag as permanent tribal exile.',
  },
];

const ProphecyBreakerWidget: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const current =
    PROPHECY_PHASES.find((p) => p.step === activeStep) ?? PROPHECY_PHASES[0];

  return (
    <div className="rounded-md border border-mahogany/25 bg-[#F6EFE6] p-3.5">
      <div className="flex items-center justify-between border-b border-mahogany/15 pb-1.5">
        <div className="flex items-center gap-1.5">
          <RefreshCw className="h-3.5 w-3.5 text-terracotta" />
          <span className="font-sans text-[9px] font-bold uppercase tracking-[0.15em] text-mahogany">
            Interactive Self-Fulfilling Prophecy Loop &amp; Circuit-Breaker
            (Merton, 1948)
          </span>
        </div>
        <span className="font-sans text-[8.5px] font-semibold uppercase tracking-wider text-terracotta print:hidden">
          Click Any Phase (1–4)
        </span>
      </div>

      {/* Screen Interactive 4-Step Selector */}
      <div className="mt-2 print:hidden">
        <div className="grid grid-cols-4 gap-1.5">
          {PROPHECY_PHASES.map((p) => (
            <button
              key={p.step}
              type="button"
              onClick={() => setActiveStep(p.step)}
              className={`rounded px-2 py-1.5 text-left font-sans transition ${
                p.step === activeStep
                  ? 'bg-mahogany text-cream shadow-sm'
                  : 'border border-mahogany/20 bg-white/85 text-mahogany hover:border-terracotta'
              }`}
            >
              <span className="block text-[9.5px] font-bold">{p.phaseTitle}</span>
              <span
                className={`block text-[8px] ${
                  p.step === activeStep ? 'text-terracotta' : 'text-mahogany/65'
                }`}
              >
                {p.subtitle}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-2 gap-2.5">
          <div className="rounded border border-mahogany/15 bg-white p-3">
            <span className="font-sans text-[8.2px] font-bold uppercase tracking-wider text-mahogany">
              Cyclical Trap Mechanism
            </span>
            <p className="mt-1 font-body text-[10.2px] leading-[1.5] text-charcoal">
              {current.trapMechanism}
            </p>
          </div>
          <div className="rounded border border-terracotta/50 bg-white p-3">
            <span className="font-sans text-[8.2px] font-bold uppercase tracking-wider text-terracotta">
              Prophecy Interruption Protocol
            </span>
            <p className="mt-1 font-body text-[10.2px] leading-[1.5] text-charcoal">
              {current.breakerAction}
            </p>
          </div>
        </div>
      </div>

      {/* Static Print/PDF Complete 4-Stage Cycle Grid */}
      <div className="mt-2 hidden grid-cols-2 gap-2 print:grid">
        {PROPHECY_PHASES.map((p) => (
          <div
            key={p.step}
            className="rounded border border-mahogany/20 bg-white p-2"
          >
            <p className="font-sans text-[8.5px] font-bold uppercase text-mahogany">
              {p.phaseTitle} ({p.subtitle})
            </p>
            <p className="mt-0.5 font-body text-[9px] leading-snug text-charcoal">
              {p.trapMechanism}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AndreiPage1: React.FC = () => (
  <MagazinePage
    pageNumber={16}
    sectionTitle="Unit 02 • Algorithmic Self-Image"
    footerLeft="By Andrei Jonathan E. Cupalao • Production & Media Coordinator"
  >
    <div className="flex h-full flex-col gap-3.5">
      <ArticleHeader
        unitBadge="Unit 02 • Digital Sociometer"
        title="The Digital Hall of Mirrors: Chasing Shadows in the Feed"
        subtitle="How hyper-curated peer networks distort Carl Rogers' self-concept pillars, miscalibrate evolutionary belonging gauges, and author self-fulfilling isolation."
        author="Andrei Jonathan E. Cupalao"
        role="Production & Media Coordinator"
      />

      <div className="grid grid-cols-2 gap-4 font-body text-[10.8px] leading-[1.56] text-charcoal">
        <div className="space-y-2.5">
          <p>
            <span className="float-left mr-2 mt-0.5 font-display text-[33px] font-bold leading-[0.85] text-terracotta">
              W
            </span>
            e carry our entire social universes in the palms of our hands,
            scrolling through illuminated glass that reflects not who we are,
            but who we think we ought to be. Every notification bell,
            double-tap, and unread indicator pulses like an immediate verdict on
            our personal acceptability. In an era hyper-saturated by digital
            connection, our <em>self-image</em>—the internal mental portrait,
            collection of beliefs, and subjective perceptions we harbor about
            ourselves—has become entangled with the approval of algorithms and
            online audiences.
          </p>
          <p>
            <CitationLink id="rogers-1959" label="Carl Rogers (1959)" /> posited
            that self-concept rests upon three interdependent pillars:{' '}
            <strong>self-image</strong> (our subjective self-lens, which
            frequently departs from objective reality),{' '}
            <strong>self-esteem or self-worth</strong> (the emotional value we
            assign to our personhood), and the <strong>ideal self</strong> (the
            aspirational identity we strive to embody).
          </p>
        </div>

        <div className="space-y-2.5">
          <p>
            Rogers warned that psychological distress stems from{' '}
            <strong>incongruence</strong>—a wide, distressing gulf between
            one&apos;s perceived self-image and idealized self. When we spend
            hours consuming the curated highlights of peer networks, our ideal
            self morphs into an impossible composite of digital perfection:
            effortless aesthetics, relentless productivity, and universal
            popularity.
          </p>
          <p>
            Against this artificial benchmark, day-to-day reality inevitably
            falls short. This mismatch breeds chronic incongruence, manifesting
            as defensiveness, anxiety, and a persistent sensation of inadequacy.
            Rather than grounding self-worth in genuine lived experiences, we
            inadvertently delegate our emotional stability to the volatile court
            of public perception, treating every digital interaction as an audit
            of our right to belong.
          </p>
        </div>
      </div>

      {/* Editorial Visual Diagram: Distortion Across Rogers' Three Pillars */}
      <div className="rounded-md border border-mahogany/25 bg-[#F6EFE6] p-3">
        <div className="flex items-center justify-between border-b border-mahogany/15 pb-1.5">
          <span className="font-sans text-[9px] font-bold uppercase tracking-[0.16em] text-mahogany">
            Anatomy of Digital Incongruence: How Curated Feeds Warp Rogers&apos;
            (1959) Self-Concept
          </span>
          <span className="font-sans text-[8.5px] font-semibold text-terracotta">
            The Hall of Mirrors Effect
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-3 gap-2.5">
          <div className="rounded border border-mahogany/15 bg-white p-3">
            <span className="font-sans text-[8.2px] font-bold uppercase tracking-wider text-mahogany">
              Pillar 01 • Perceived Self-Image
            </span>
            <p className="mt-0.5 font-display text-[11.5px] font-bold text-mahogany">
              Unfiltered Behind-the-Scenes
            </p>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              Experiences normal human fatigue, quiet weekends, and messy
              work-in-progress drafts—yet judges them harshly against polished
              feeds.
            </p>
          </div>

          <div className="rounded border border-terracotta/55 bg-white p-3">
            <span className="font-sans text-[8.2px] font-bold uppercase tracking-wider text-terracotta">
              Pillar 02 • Contingent Self-Worth
            </span>
            <p className="mt-0.5 font-display text-[11.5px] font-bold text-mahogany">
              Outsourced to Metrics
            </p>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              Emotional stability rises and crashes on view counts, read
              receipts, and reaction tallies rather than intrinsic values or
              lived character.
            </p>
          </div>

          <div className="rounded border border-mahogany/15 bg-white p-3">
            <span className="font-sans text-[8.2px] font-bold uppercase tracking-wider text-mahogany">
              Pillar 03 • Synthetic Ideal Self
            </span>
            <p className="mt-0.5 font-display text-[11.5px] font-bold text-mahogany">
              Composite Highlight Reel
            </p>
            <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
              Aggregates hundreds of peers&apos; peak moments into one
              unattainable persona—guaranteeing chronic incongruence.
            </p>
          </div>
        </div>
      </div>

      <PullQuote
        quote="Rather than grounding self-worth in genuine lived experiences, we inadvertently delegate our emotional stability to the volatile court of public perception, treating every digital interaction as an audit of our right to belong."
        attribution="Andrei Jonathan E. Cupalao • Feature Analysis"
      />

      <div className="rounded border-l-[3px] border-terracotta bg-white/80 px-3 py-2.5">
        <h3 className="font-display text-[11.5px] font-bold text-mahogany">
          Put the comparison back in context
        </h3>
        <div className="mt-1 grid grid-cols-2 gap-4 font-body text-[10px] leading-[1.48] text-charcoal">
          <p>
            A feed shows selected outcomes, not the effort, uncertainty, or
            ordinary downtime surrounding them. Before turning a highlight into
            a personal standard, identify what the post leaves outside the
            frame.
          </p>
          <p>
            Then choose a measure you can influence: a question asked, a draft
            completed, or a genuine conversation started. Those actions provide
            more useful feedback than a public metric alone.
          </p>
        </div>
      </div>
    </div>
  </MagazinePage>
);

export const AndreiPage2: React.FC = () => (
  <MagazinePage
    pageNumber={17}
    sectionTitle="Unit 02 • The Sociometer & Self-Fulfilling Prophecies"
    footerLeft="By Andrei Jonathan E. Cupalao • Production & Media Coordinator"
  >
    <div className="flex h-full flex-col gap-3.5">
      <div>
        <h2 className="font-display text-[16px] font-bold text-mahogany">
          The Feedback Loop: Decentering the Sociometer and Disrupting
          Prophecies
        </h2>

        <div className="mt-1.5 grid grid-cols-2 gap-4 font-body text-[10.8px] leading-[1.55] text-charcoal">
          <p>
            To understand why digital validation exerts such a grip on
            self-image, we must examine evolutionary psychology.{' '}
            <CitationLink id="leary-1995" label="Leary et al. (1995)" />{' '}
            introduced the <strong>Sociometer Theory of Self-Esteem</strong>,
            proposing that self-esteem is not a static internal reservoir, but
            an evolutionary alarm system monitoring relational value—tracking
            whether we are accepted or marginalized by the tribe, where exile
            once meant mortal peril.
          </p>
          <p>
            In digital spaces, this ancient gauge is fundamentally
            miscalibrated. Platforms weaponize our dread of exclusion into view
            counts, follower tallies, and read receipts. When an upload
            underperforms or a message goes unanswered, our sociometer mistakes
            digital quiet for ostracism—reshaping behavior into{' '}
            <CitationLink id="merton-1948" label="Robert K. Merton's (1948)" />{' '}
            <strong>Self-Fulfilling Prophecy</strong>, where a false belief
            evokes defensive actions that make the feared rejection come true.
          </p>
        </div>
      </div>

      {/* Evolutionary Ancestry vs. The Modern Feed Comparison Table */}
      <div className="overflow-hidden rounded-md border border-mahogany/25 bg-white/90">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-mahogany font-sans text-[8.5px] uppercase tracking-[0.15em] text-cream">
              <th className="w-1/2 border-r border-cream/15 px-3 py-1.5">
                Evolutionary Ancestry (Leary et al., 1995)
              </th>
              <th className="w-1/2 px-3 py-1.5 text-terracotta">
                The Modern Algorithmic Feed
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-mahogany/15 font-body text-[10px] leading-[1.48] text-charcoal">
            <tr>
              <td className="border-r border-mahogany/15 px-3 py-2">
                <strong className="block font-sans text-[9.5px] text-mahogany">
                  Tribe Inclusion = Physical Survival
                </strong>
                Ancestral humans depended on immediate group acceptance for
                food, shelter, and defense against predators.
              </td>
              <td className="px-3 py-2">
                <strong className="block font-sans text-[9.5px] text-terracotta">
                  Algorithmic Metrics = Perceived Belonging
                </strong>
                Likes, views, followers, and instant replies become artificial
                proxies for tribal acceptance.
              </td>
            </tr>
            <tr className="bg-cream/35">
              <td className="border-r border-mahogany/15 px-3 py-2">
                <strong className="block font-sans text-[9.5px] text-mahogany">
                  Low Esteem = Adaptive Warning Alarm
                </strong>
                A drop in self-worth acted as a calibrated signal to repair
                tangible social bonds before exile occurred.
              </td>
              <td className="px-3 py-2">
                <strong className="block font-sans text-[9.5px] text-terracotta">
                  Notification Deficit = Panic &amp; Dread
                </strong>
                Algorithms miscalibrate the gauge, treating momentary digital
                silence or latency as existential rejection.
              </td>
            </tr>
            <tr>
              <td className="border-r border-mahogany/15 px-3 py-2.5">
                <strong className="block font-sans text-[9.8px] text-mahogany">
                  Social Feedback = Contextual Evidence
                </strong>
                In-person cues can be clarified through conversation and
                repeated interaction rather than a single moment.
              </td>
              <td className="px-3 py-2.5">
                A delayed reply has many possible causes—workload, timing, or
                notification habits—and cannot by itself establish rejection.
              </td>
            </tr>
            <tr className="bg-cream/35">
              <td className="border-r border-mahogany/15 px-3 py-2.5">
                <strong className="block font-sans text-[9.8px] text-mahogany">
                  Calibrated Response = Repair
                </strong>
                When a relationship needs attention, a direct, respectful
                question can test the interpretation and reopen connection.
              </td>
              <td className="px-3 py-2.5">
                Pause before withdrawing; check the facts, then send a clear
                follow-up or invite a conversation without demanding instant
                reassurance.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Interactive 4-Step Prophecy Breaker Widget */}
      <ProphecyBreakerWidget />

      <p className="rounded border border-mahogany/15 bg-white/75 px-3 py-2 font-body text-[9.9px] italic leading-[1.44] text-mahogany">
        Mistaking sociometric noise for genuine social reality constructs false
        prophecies that stunt interpersonal trust; breaking the cycle requires
        recalibrating our gauge from external scorekeeping to autonomous internal
        worth.
      </p>

      <div className="rounded-md border border-terracotta/35 bg-[#F6EFE6] px-3 py-2.5">
        <h3 className="font-display text-[11.5px] font-bold text-mahogany">
          Two questions before the next scroll
        </h3>
        <div className="mt-1 grid grid-cols-2 gap-4 font-body text-[10px] leading-[1.46] text-charcoal">
          <p>
            <strong>What do I know?</strong> Separate observable facts—such as
            the message and its timing—from the story that silence must mean
            disapproval.
          </p>
          <p>
            <strong>What can I do?</strong> Choose one proportionate action:
            wait, check in directly, or return attention to the task already in
            front of me.
          </p>
        </div>
      </div>

      <p className="rounded border-l-[3px] border-terracotta bg-white/80 px-3 py-2 font-body text-[9.8px] leading-[1.42] text-mahogany">
        Keep the interpretation provisional until you can check it against
        broader context; one quiet interval is not a complete account of a
        relationship.
      </p>
    </div>
  </MagazinePage>
);

export const AndreiPage3: React.FC<SpreadNavProps> = ({ onNavigate }) => (
  <MagazinePage
    pageNumber={18}
    sectionTitle="Unit 02 • 3-Tier Sociometer Recalibration Roadmap"
    footerLeft="By Andrei Jonathan E. Cupalao • Production & Media Coordinator"
  >
    <div className="flex h-full flex-col gap-3.5">
      <div>
        <h2 className="font-display text-[16.5px] font-bold text-mahogany">
          Recalibrating the Gauge: Cultivating Autonomous Self-Worth
        </h2>
        <p className="mt-0.5 font-body text-[10.7px] leading-[1.52] text-charcoal">
          Liberating self-image from volatile external approval requires
          transitioning from sociometric-dependent esteem{' '}
          <CitationLink id="leary-1995" label="(Leary et al., 1995)" /> to
          self-directed worth across a structured three-phase cognitive roadmap:
        </p>
      </div>

      {/* Phase 1 */}
      <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
        <div className="flex items-center justify-between border-b border-mahogany/10 pb-1">
          <span className="font-sans text-[8.8px] font-bold uppercase tracking-[0.14em] text-terracotta">
            Phase 01 • Cognitive Auditing &amp; Prophecy Interruption
          </span>
          <span className="font-sans text-[8.5px] font-semibold text-mahogany/75">
            Objective: Halt withdrawal before it conditions peers
          </span>
        </div>
        <div className="mt-1.5 grid grid-cols-3 gap-2.5 font-body text-[10px] leading-[1.48] text-charcoal">
          <div className="rounded bg-[#F6EFE6] p-2.5">
            <strong className="block font-sans text-[8.8px] uppercase text-mahogany">
              Metric Fasting
            </strong>
            Designate feed-free daily windows (first and last hour of the day)
            to mute artificial sociometric alarms. Use the pause to notice
            whether checking has become automatic.
          </div>
          <div className="rounded bg-[#F6EFE6] p-2.5">
            <strong className="block font-sans text-[8.8px] uppercase text-mahogany">
              Reality-Check Protocol
            </strong>
            Document objective facts on paper vs. insecure narratives:{' '}
            <em>&ldquo;Is this concrete rejection or a false definition?&rdquo;</em>{' '}
            If the evidence is incomplete, leave the conclusion open.
          </div>
          <div className="rounded bg-[#F6EFE6] p-2.5">
            <strong className="block font-sans text-[8.8px] uppercase text-mahogany">
              Opposite-Action Testing
            </strong>
            Counter isolation impulses by offering a genuine compliment, engaged
            question, or idea in group spaces. Treat the response as an
            experiment, not a test of personal worth.
          </div>
        </div>
      </div>

      {/* Phase 2 */}
      <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
        <div className="flex items-center justify-between border-b border-mahogany/10 pb-1">
          <span className="font-sans text-[8.8px] font-bold uppercase tracking-[0.14em] text-terracotta">
            Phase 02 • Self-Compassion Pivot Over Contingent Esteem
          </span>
          <span className="font-sans text-[8.5px] font-semibold text-mahogany/75">
            Anchor:{' '}
            <CitationLink id="neff-2003b" label="Neff's (2003b)" /> Tripartite
            Model
          </span>
        </div>
        <p className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
          Rather than chasing fragile performance-based esteem, stabilize your
          internal gauge using the tripartite model explored in Dwayne&apos;s{' '}
          <CrossLink page={20} onNavigate={onNavigate}>
            <em>The Mindset Update</em> (p. 20)
          </CrossLink>
          :
        </p>
        <div className="mt-1.5 grid grid-cols-3 gap-2.5 font-body text-[10px] leading-[1.48] text-charcoal">
          <div className="rounded bg-[#F6EFE6] p-2.5">
            <strong className="block font-sans text-[8.8px] uppercase text-mahogany">
              Self-Kindness
            </strong>
            Rephrase harsh internal critique during social setbacks with the
            warmth reserved for a close friend. Kindness makes room for repair
            without excusing harm.
          </div>
          <div className="rounded bg-[#F6EFE6] p-2.5">
            <strong className="block font-sans text-[8.8px] uppercase text-mahogany">
              Common Humanity
            </strong>
            Recognize awkwardness and inadequacy as universal human conditions,
            never isolated personal defects. Shared struggle can invite support
            rather than comparison.
          </div>
          <div className="rounded bg-[#F6EFE6] p-2.5">
            <strong className="block font-sans text-[8.8px] uppercase text-mahogany">
              Mindfulness
            </strong>
            Hold jealousy or fear of rejection in balanced awareness without
            amplifying them into verdicts on total worth. Name the feeling, then
            choose a response deliberately.
          </div>
        </div>
      </div>

      {/* Phase 3 */}
      <div className="rounded-md border border-mahogany/20 bg-[#F6EFE6] p-3">
        <div className="flex items-center justify-between border-b border-mahogany/15 pb-1">
          <span className="font-sans text-[8.8px] font-bold uppercase tracking-[0.14em] text-terracotta">
            Phase 03 • Values-Anchored Core &amp; Semantic Growth
          </span>
          <span className="font-sans text-[8.5px] font-semibold text-mahogany/75">
            Objective: Self-integrity independent of social metrics
          </span>
        </div>
        <div className="mt-1.5 grid grid-cols-2 gap-2.5 font-body text-[10px] leading-[1.48] text-charcoal">
          <div className="rounded bg-white/90 p-2.5">
            <strong className="font-sans text-[8.8px] uppercase text-mahogany">
              Steele&apos;s <CitationLink id="steele-1988" label="(1988)" />{' '}
              Self-Affirmation:
            </strong>{' '}
            When online validation dips, practice Dwayne&apos;s 2-minute{' '}
            <CrossLink page={22} onNavigate={onNavigate}>
              <em>Values Reminder</em> (p. 22)
            </CrossLink>{' '}
            on a core trait (integrity, curiosity, empathy) outside peer
            scoring. Return to this value when a reaction count starts to feel
            like a measure of belonging.
          </div>
          <div className="rounded bg-white/90 p-2.5">
            <strong className="font-sans text-[8.8px] uppercase text-mahogany">
              Dweck&apos;s <CitationLink id="dweck-2006" label="(2006)" />{' '}
              &ldquo;Yet&rdquo; Shift:
            </strong>{' '}
            Replace static verdicts (<em>&ldquo;I am socially inept&rdquo;</em>)
            using Dwayne&apos;s{' '}
            <CrossLink page={22} onNavigate={onNavigate}>
              <em>&ldquo;Yet&rdquo; Journal</em> (p. 22)
            </CrossLink>
            :{' '}
            <em>
              &ldquo;I have not found my conversational rhythm in this setting
              yet.&rdquo; Let the word signal practice still in progress.
            </em>
          </div>
        </div>
      </div>

      <div className="rounded-md border border-terracotta/35 bg-white/80 px-3 py-2.5">
        <h3 className="font-display text-[11.5px] font-bold text-mahogany">
          A one-day calibration routine
        </h3>
        <div className="mt-1.5 grid grid-cols-3 gap-3 font-body text-[9.8px] leading-[1.45] text-charcoal">
          <p>
            <strong className="font-sans text-mahogany">Morning:</strong> Set a
            short metric-free window and decide what meaningful work or
            connection deserves attention first.
          </p>
          <p>
            <strong className="font-sans text-mahogany">In the moment:</strong>{' '}
            When a post or message stirs comparison, write the observable cue
            beside the interpretation it triggered.
          </p>
          <p>
            <strong className="font-sans text-mahogany">Evening:</strong>{' '}
            Recall one value-led action and one moment when you stayed open to
            uncertainty instead of withdrawing.
          </p>
        </div>
      </div>

      <HorizonStrip
        shortTerm="Enforce a 60-minute morning/night metric fast this week, and execute one Opposite-Action message whenever group-chat silence triggers withdrawal."
        longTerm="Cultivate autonomous self-worth anchored in personal values and authentic offline presence rather than algorithmic validation loops."
      />

      <p className="rounded border-l-[3px] border-terracotta bg-white/80 px-3 py-2 font-body text-[9.8px] leading-[1.42] text-mahogany">
        At day&apos;s end, note one moment when you checked the evidence, met
        yourself with compassion, or acted from a chosen value instead of a
        metric.
      </p>
    </div>
  </MagazinePage>
);

export const AndreiPage4: React.FC = () => (
  <MagazinePage
    pageNumber={19}
    sectionTitle="Unit 02 • Personal Reflection on the Digital Sociometer"
    footerLeft="By Andrei Jonathan E. Cupalao • Production & Media Coordinator"
  >
    <div className="flex h-full flex-col gap-3">
      <ReflectionBox title="The Echo Chamber in My Head: A Personal Reflection on the Digital Sociometer">
        <div className="grid grid-cols-2 gap-4 text-[10.8px] leading-[1.56]">
          <div className="space-y-2.5">
            <p>
              For a long time, my phone felt less like a communication tool and
              more like a live broadcast of my social ranking. Whenever I sent a
              message in a group chat proposing a hangout and was met with
              non-serious answers or mere &ldquo;read&rdquo; receipts without a
              reply, my internal sociometer did not simply tick downward—it
              triggered a full-scale panic. In those quiet gaps, my mind
              instinctively filled the vacuum with worst-case narratives:{' '}
              <em>
                They think my ideas are subpar; they find me overbearing; I am
                an outsider trying too hard to belong.
              </em>{' '}
              In retrospect, as{' '}
              <CitationLink id="leary-1995" label="Leary et al. (1995)" />{' '}
              theorized, my brain was mistaking digital lag for tribal exile,
              treating delayed typing bubbles as an existential eviction from
              the group.
            </p>
            <p>
              That miscalibrated alarm predictably authored the very reality I
              dreaded through{' '}
              <CitationLink id="merton-1948" label="Merton's (1948)" />{' '}
              self-fulfilling prophecy. Convinced that my peers harbored
              unspoken contempt, I adopted protective armor: I stopped
              contributing to brainstorming threads and gave short, formal
              one-word updates.
            </p>
          </div>

          <div className="space-y-2.5">
            <p>
              Naturally, my peers read my guarded posture and flat tone as cold
              indifference or arrogant aloofness. Assuming I preferred to work
              strictly in isolation, they began bypassing me on creative
              decisions and stopped inviting me to informal hangouts. When I saw
              their group photos online without me, my immediate thought was
              bitter vindication:{' '}
              <em>&ldquo;I knew they never really wanted me around.&rdquo;</em>{' '}
              In reality, I had weaponized my own insecurity against myself,
              manufacturing the exact exclusion I was terrified of facing.
            </p>
            <p>
              Unpacking{' '}
              <CitationLink id="rogers-1959" label="Carl Rogers' (1959)" />{' '}
              concept of incongruence helped me see that this exhausting cycle
              was fueled by a chronic war between my actual self-image and an
              impossible persona: the effortless, universally validated leader
              whose contributions are instantly celebrated online. Learning to
              catch my sociometer when it misfires over delayed replies—and
              choosing presence over protective retreat—has taught me that true
              belonging is built on the courage to stay open even when uncertain.
            </p>
          </div>
        </div>
      </ReflectionBox>

      <PullQuote
        quote="Disrupting that prophecy means choosing presence over protective retreat, recognizing that true belonging is not built on instant notifications, but on the courage to remain open even when feeling uncertain."
        attribution="Andrei Jonathan E. Cupalao • Personal Self-Analysis"
      />

      {/* Sociometer Signal vs. Noise Diagnostic Card */}
      <div className="rounded-md border border-mahogany/25 bg-white/85 p-3.5">
        <div className="flex items-center justify-between border-b border-mahogany/15 pb-1.5">
          <div className="flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-terracotta" />
            <span className="font-sans text-[9px] font-bold uppercase tracking-[0.15em] text-mahogany">
              Field Calibration Guide: Auditing Miscalibrated Sociometer Alarms
            </span>
          </div>
          <span className="font-sans text-[8.5px] font-semibold text-terracotta">
            Presence Over Retreat
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-3 gap-2.5 font-sans">
          <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
            <span className="text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              01 • Ambiguous Digital Cue
            </span>
            <p className="mt-1 font-body text-[10px] leading-[1.45] text-charcoal">
              Unanswered group-chat proposal, delayed read receipts, or quiet
              reaction metrics on a shared creative draft.
            </p>
          </div>

          <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
            <span className="text-[8.5px] font-bold uppercase tracking-wider text-mahogany">
              02 • False Prophecy Script
            </span>
            <p className="mt-1 font-body text-[10px] leading-[1.45] text-charcoal">
              Sociometer equates latency with exile; defensive one-word replies
              accidentally broadcast cold disinterest to teammates.
            </p>
          </div>

          <div className="rounded border border-terracotta/50 bg-[#F6EFE6] p-2.5">
            <span className="text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              03 • Grounded Recalibration
            </span>
            <p className="mt-1 font-body text-[10px] leading-[1.45] text-charcoal">
              Account for peers&apos; busy bandwidth, affirm intrinsic values,
              and stay warmly engaged in the next team thread.
            </p>
          </div>
        </div>

        <div className="mt-2.5 rounded-md border border-terracotta/35 bg-[#F6EFE6] px-3 py-2.5">
          <h3 className="font-display text-[11.5px] font-bold text-mahogany">
            From signal to a steadier response
          </h3>
          <div className="mt-1.5 grid grid-cols-3 gap-3 font-body text-[9.8px] leading-[1.46] text-charcoal">
            <p>
              <strong className="font-sans text-mahogany">Notice:</strong> What
              happened, in observable terms, and what meaning did I attach to
              it?
            </p>
            <p>
              <strong className="font-sans text-mahogany">Widen:</strong> What
              other explanations fit the facts, including ordinary limits on
              attention or time?
            </p>
            <p>
              <strong className="font-sans text-mahogany">Choose:</strong> What
              respectful action keeps me connected while leaving room for an
              honest answer?
            </p>
          </div>
        </div>

        <p className="mt-2 rounded border-l-[3px] border-terracotta bg-white/80 px-3 py-1.5 font-body text-[10px] italic leading-[1.46] text-mahogany">
          A delayed response is information about timing; a pattern of care and
          communication is stronger evidence about belonging. Give both the
          relationship and yourself enough context to be understood.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3 rounded-md border border-mahogany/20 bg-white/80 px-3 py-2 font-body text-[9.6px] leading-[1.44] text-charcoal">
        <p>
          <strong className="font-sans text-mahogany">Signal:</strong> Name the
          observable event before deciding what it means.
        </p>
        <p>
          <strong className="font-sans text-mahogany">Context:</strong> Leave
          room for workload, timing, and communication differences.
        </p>
        <p>
          <strong className="font-sans text-mahogany">Response:</strong> Choose
          one direct, respectful action that protects connection.
        </p>
      </div>
    </div>
  </MagazinePage>
);