import React, { useState } from 'react';
import { CheckSquare, Gamepad2, Sparkles, Square } from 'lucide-react';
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

const YET_REFRAMES = [
  {
    id: 'leadership',
    fixed: '"I am not a natural leader; that is simply not my personality."',
    growth:
      '"I am not confident taking charge of technical teams yet—leadership is a trainable skill I am actively practicing."',
    mechanism: 'Converts static identity verdict into an open developmental trajectory (Dweck, 2006).',
  },
  {
    id: 'speaking',
    fixed: '"I am bad at public speaking and defending architectures live."',
    growth:
      '"I am still developing my public speaking and technical presentation rhythm—each defense calibrates my poise."',
    mechanism: 'Replaces shame-driven avoidance with self-kindness and common humanity (Neff, 2003b).',
  },
  {
    id: 'criticism',
    fixed: '"Harsh feedback on my draft proves I am falling behind my peers."',
    growth:
      '"This critique highlights what my implementation has not solved yet while my core commitment to learning stays intact."',
    mechanism: 'Buffers ego threat via core-value self-affirmation (Steele, 1988).',
  },
];

const YetReframerWidget: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('leadership');
  const current =
    YET_REFRAMES.find((item) => item.id === selectedId) ?? YET_REFRAMES[0];

  return (
    <div className="rounded-md border border-mahogany/25 bg-[#F6EFE6] p-3.5">
      <div className="flex items-center justify-between border-b border-mahogany/15 pb-1.5">
        <div className="flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-terracotta" />
          <span className="font-sans text-[9px] font-bold uppercase tracking-[0.15em] text-mahogany">
            Interactive &ldquo;Yet&rdquo; Cognitive Reframer (Dweck, 2006 ×
            Neff, 2003b × Steele, 1988)
          </span>
        </div>
        <span className="font-sans text-[8.5px] font-semibold uppercase tracking-wider text-terracotta print:hidden">
          Click Statement to Refactor
        </span>
      </div>

      {/* Screen Interactive Reframer */}
      <div className="mt-2 print:hidden">
        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedId('leadership')}
            className={`rounded px-2 py-1.5 font-sans text-[9px] font-semibold transition ${
              selectedId === 'leadership'
                ? 'bg-mahogany text-cream'
                : 'border border-mahogany/20 bg-white text-mahogany hover:border-terracotta'
            }`}
          >
            01 • Team Leadership
          </button>
          <button
            type="button"
            onClick={() => setSelectedId('speaking')}
            className={`rounded px-2 py-1.5 font-sans text-[9px] font-semibold transition ${
              selectedId === 'speaking'
                ? 'bg-mahogany text-cream'
                : 'border border-mahogany/20 bg-white text-mahogany hover:border-terracotta'
            }`}
          >
            02 • Speaking Up
          </button>
          <button
            type="button"
            onClick={() => setSelectedId('criticism')}
            className={`rounded px-2 py-1.5 font-sans text-[9px] font-semibold transition ${
              selectedId === 'criticism'
                ? 'bg-mahogany text-cream'
                : 'border border-mahogany/20 bg-white text-mahogany hover:border-terracotta'
            }`}
          >
            03 • Receiving Critique
          </button>
        </div>

        <div className="mt-2 grid grid-cols-2 gap-2.5">
          <div className="rounded border border-mahogany/15 bg-white p-2">
            <span className="font-sans text-[8px] font-bold uppercase tracking-wider text-mahogany/70">
              Fixed-Mindset Verdict (Before)
            </span>
            <p className="mt-0.5 font-body text-[10px] italic leading-[1.46] text-charcoal">
              {current.fixed}
            </p>
          </div>
          <div className="rounded border border-terracotta/55 bg-white p-2">
            <span className="font-sans text-[8px] font-bold uppercase tracking-wider text-terracotta">
              &ldquo;Yet&rdquo; Trajectory Upgrade (After)
            </span>
            <p className="mt-0.5 font-body text-[10px] font-medium leading-[1.46] text-mahogany">
              {current.growth}
            </p>
          </div>
        </div>
        <p className="mt-1.5 font-sans text-[8.8px] text-mahogany/80">
          <strong>Active Mechanism:</strong> {current.mechanism}
        </p>
      </div>

      {/* Print Static Reframe Table */}
      <div className="mt-2 hidden space-y-1.5 print:block">
        {YET_REFRAMES.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-2 gap-2 rounded border border-mahogany/15 bg-white p-1.5 font-body text-[9px]"
          >
            <span className="italic text-charcoal/85">{item.fixed}</span>
            <span className="font-medium text-mahogany">{item.growth}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

interface PracticeCheckItemProps {
  id: string;
  checked: boolean;
  onToggle: (id: string) => void;
  badge: string;
  title: string;
  stackBadge?: boolean;
  children: React.ReactNode;
}

const PracticeCheckItem: React.FC<PracticeCheckItemProps> = ({
  id,
  checked,
  onToggle,
  badge,
  title,
  stackBadge = false,
  children,
}) => (
  <div className="rounded border border-mahogany/15 bg-white/90 p-3">
    <button
      type="button"
      onClick={() => onToggle(id)}
      className="flex w-full items-start gap-2 text-left"
    >
      <span className="mt-0.5 shrink-0 text-terracotta print:hidden">
        {checked ? (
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
      <div className="flex-1">
        <div
          className={
            stackBadge
              ? 'flex flex-col items-start gap-0.5'
              : 'flex items-center gap-1.5'
          }
        >
          <span className="font-sans text-[8.3px] font-bold uppercase tracking-wider text-terracotta">
            {badge}
          </span>
          {!stackBadge && <span className="text-mahogany/30">•</span>}
          <span
            className={`font-display text-[11.5px] font-bold ${
              checked ? 'line-through text-mahogany/60 print:no-underline print:text-mahogany' : 'text-mahogany'
            }`}
          >
            {title}
          </span>
        </div>
        <div className="mt-1 font-body text-[10px] leading-[1.48] text-charcoal">
          {children}
        </div>
      </div>
    </button>
  </div>
);

export const DwaynePage1: React.FC = () => (
  <MagazinePage
    pageNumber={20}
    sectionTitle="Unit 02 • Mindset, Compassion & Affirmation"
    footerLeft="By Dwayne Anthony E. Ilano • Interactive Content & Ethics Coordinator"
  >
    <div className="flex h-full flex-col gap-3">
      <ArticleHeader
        unitBadge="Unit 02 • Cognitive Reprogramming"
        title="The Mindset Update"
        subtitle="Coordinating Carol Dweck's growth mindset, Kristin Neff's self-compassion, and Claude Steele's self-affirmation theory into a sustainable system for transformation."
        author="Dwayne Anthony E. Ilano"
        role="Interactive Content & Ethics Coordinator"
      />

      <div className="grid grid-cols-2 gap-4 font-body text-[10.8px] leading-[1.55] text-charcoal">
        <div className="space-y-2">
          <p>
            <span className="float-left mr-2 mt-0.5 font-display text-[31px] font-bold leading-[0.85] text-terracotta">
              C
            </span>
            omputer Science students understand that a system&apos;s output
            depends entirely on the instructions it runs: a flawed algorithm
            produces flawed results, and a corrupted data structure leads to
            corrupted queries. Yet the most consequential processing system in
            any technologist&apos;s toolkit operates on a different kind of
            code: the beliefs individuals hold about their own capabilities.
            Modern self-concept psychology reveals that these beliefs are not
            passive reflections of reality—they are active programs shaping how
            individuals interpret challenges, process failure, and allocate
            cognitive resources toward growth or self-protection.
          </p>

          <h2 className="pt-0.5 font-display text-[13px] font-bold text-mahogany">
            The Fixed vs. Growth Mindset Divide
          </h2>
          <p>
            <CitationLink id="dweck-2006" label="Carol Dweck's (2006)" />{' '}
            research distinguishes two operating frameworks governing
            development. The <strong>fixed mindset</strong> treats intelligence,
            talent, and personality as static traits hardcoded at birth;
            difficulty becomes proof of inadequacy, prompting individuals to
            avoid challenges, disengage when frustrated, and view others&apos;
            success as a threat{' '}
            <CitationLink id="dweck-2006" label="(Dweck, 2006)" />. The{' '}
            <strong>growth mindset</strong> treats abilities as developable
            through strategy, effort, and feedback—recognizing that potential is
            always in development, never fully compiled.
          </p>
          <p>
            Dweck&apos;s most practical intervention is deceptively simple:
            appending <strong>&ldquo;yet&rdquo;</strong> when catching oneself
            thinking <em>&ldquo;I cannot do this.&rdquo;</em> Saying{' '}
            <em>&ldquo;I cannot do this yet&rdquo;</em> preserves future
            capability and shifts cognitive framing from fixed verdict to
            developmental trajectory{' '}
            <CitationLink id="dweck-2006" label="(Dweck, 2006)" />.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="font-display text-[13px] font-bold text-mahogany">
            Self-Compassion: Sustaining Growth Without Hostility
          </h2>
          <p>
            Growth mindset alone does not resolve the emotional turbulence of
            development.{' '}
            <CitationLink id="neff-2003b" label="Kristin Neff's (2003b)" />{' '}
            tripartite model provides complementary resilience:{' '}
            <strong>self-kindness versus self-judgment</strong> (treating
            oneself with the warmth offered to a struggling peer),{' '}
            <strong>common humanity versus isolation</strong> (reframing
            struggle as a shared human experience rather than solitary shame),
            and <strong>mindfulness versus over-identification</strong> (holding
            painful states in balanced awareness without being consumed by them){' '}
            <CitationLink id="neff-2003b" label="(Neff, 2003b)" />.
            Self-compassion never lowers standards; it creates the emotional
            stability required to meet them.
          </p>

          <h2 className="pt-0.5 font-display text-[13px] font-bold text-mahogany">
            Protecting the Self: Affirmation Theory
          </h2>
          <p>
            <CitationLink id="steele-1988" label="Claude Steele (1988)" />{' '}
            discovered that when failure, criticism, or stereotyping threatens
            self-concept, individuals naturally defend their integrity—often
            triggering avoidance. However, deliberately affirming core personal
            values (creativity, kindness, family, or learning) interrupts the
            defensive spiral and restores capacity to engage constructively with
            feedback <CitationLink id="steele-1988" label="(Steele, 1988)" />.
          </p>

          <h2 className="pt-0.5 font-display text-[13px] font-bold text-mahogany">
            Connecting the Concepts
          </h2>
          <p>
            Dweck, Neff, and Steele converge on a single truth: self-image is an
            evolving conversation. Approaching limitations with curiosity,
            adding &ldquo;yet,&rdquo; and anchoring in core values establishes
            the psychological conditions for genuine transformation.
          </p>
        </div>
      </div>

      {/* Coordinated 3-Framework Convergence Bar */}
      <div className="grid grid-cols-3 gap-2.5 rounded-md border border-mahogany/25 bg-[#F6EFE6] p-2 font-sans">
        <div className="rounded border border-mahogany/15 bg-white p-2">
          <span className="text-[8.2px] font-bold uppercase tracking-wider text-terracotta">
            01 • Cognitive Trajectory
          </span>
          <p className="mt-0.5 font-display text-[11px] font-bold text-mahogany">
            Growth Mindset (Dweck, 2006)
          </p>
          <p className="mt-0.5 font-body text-[10px] leading-[1.45] text-charcoal">
            Replaces static aptitude verdicts with effort, strategy, and the
            linguistic power of &ldquo;yet.&rdquo;
          </p>
        </div>
        <div className="rounded border border-mahogany/15 bg-white p-2">
          <span className="text-[8.2px] font-bold uppercase tracking-wider text-terracotta">
            02 • Emotional Resilience
          </span>
          <p className="mt-0.5 font-display text-[11px] font-bold text-mahogany">
            Self-Compassion (Neff, 2003b)
          </p>
          <p className="mt-0.5 font-body text-[10px] leading-[1.45] text-charcoal">
            Eliminates self-directed hostility via warmth, shared humanity, and
            balanced mindfulness.
          </p>
        </div>
        <div className="rounded border border-mahogany/15 bg-white p-2">
          <span className="text-[8.2px] font-bold uppercase tracking-wider text-terracotta">
            03 • Integrity Anchor
          </span>
          <p className="mt-0.5 font-display text-[11px] font-bold text-mahogany">
            Self-Affirmation (Steele, 1988)
          </p>
          <p className="mt-0.5 font-body text-[10px] leading-[1.45] text-charcoal">
            Grounds identity in enduring values so harsh critique fuels
            calibration instead of defensiveness.
          </p>
        </div>
      </div>

      <div className="rounded-md border border-terracotta/35 bg-white/80 px-3 py-2.5">
        <h3 className="font-display text-[11.5px] font-bold text-mahogany">
          When a difficult moment arrives
        </h3>
        <div className="mt-1 grid grid-cols-2 gap-4 font-body text-[10px] leading-[1.46] text-charcoal">
          <p>
            Add <strong>&ldquo;yet&rdquo;</strong> to keep the learning goal
            open, then name one concrete next step. Offer yourself the same
            patience you would give a teammate working through a hard bug.
          </p>
          <p>
            If criticism threatens your confidence, recall a value that remains
            true beyond this result. From that steadier ground, the feedback can
            be examined for what is useful without turning it into a verdict.
          </p>
        </div>
      </div>
    </div>
  </MagazinePage>
);

export const DwaynePage2: React.FC = () => (
  <MagazinePage
    pageNumber={21}
    sectionTitle="Unit 02 • Personal Feature & Analysis"
    footerLeft="By Dwayne Anthony E. Ilano • Interactive Content & Ethics Coordinator"
  >
    <div className="flex h-full flex-col gap-3">
      <ReflectionBox title="Quit, Don't Quit 'Yet'... Noodles, Don't Noodles 'Yet': A Personal Reflection on Growth">
        <div className="grid grid-cols-2 gap-3.5 text-[10.7px] leading-[1.54]">
          <div className="space-y-2.5">
            <p>
              There was a time when I believed my limitations were permanent.{' '}
              <em>I am not a natural leader,</em> I would tell myself.{' '}
              <em>I just do not have the personality for it.</em> I would watch
              classmates confidently take charge of group projects or speak up
              in discussions and think: that is simply not me. I had accepted a
              fixed verdict about myself without questioning who had written it
              or whether it could be revised.
            </p>
            <p>
              Reading <CitationLink id="dweck-2006" label="Dweck's (2006)" />{' '}
              work on mindset felt like discovering a bug in my own operating
              system. Every time I said <em>&ldquo;I am not good at this,&rdquo;</em>{' '}
              I was actively constructing a wall between myself and growth.
              Experimenting with <em>&ldquo;I am not confident speaking up
              yet&rdquo;</em> or <em>&ldquo;I am not good at managing time
              yet&rdquo;</em> radically redefined my relationship with
              difficulty—framing struggles as points along a trajectory rather
              than the end of the line.
            </p>
            <p>
              <CitationLink id="neff-2003b" label="Neff's (2003b)" /> work on
              self-compassion challenged my internalized belief that being hard
              on myself was necessary to avoid complacency. When I stopped
              attacking myself for every mistake, I actually became{' '}
              <em>more</em> willing to try difficult things; failure lost its
              terror once I stopped equating mistakes with personal inadequacy.
            </p>
          </div>

          <div className="space-y-2.5">
            <p>
              Common humanity has been especially freeing. Whenever my internal
              critic whispers that everyone else is managing effortlessly while
              I barely keep up, remembering that vulnerability is universal
              makes self-doubt far easier to bear{' '}
              <CitationLink id="neff-2003b" label="(Neff, 2003b)" />.
            </p>
            <p>
              Meanwhile,{' '}
              <CitationLink id="steele-1988" label="Steele's (1988)" />{' '}
              self-affirmation theory illuminated my instinct to protect my
              self-image when receiving criticism. Pausing to remind myself of
              my core values—my commitment to learning and my care for
              others—does not make valid criticism disappear; it makes me
              capable of truly hearing it.
            </p>
            <p>
              This journey is never linear. Some days I still slide back into
              fixed-mindset thinking. Yet awareness gives me the tools to
              interrupt those loops: building the capacity to return to growth
              when I stumble. I have learned to quit the fixed mindset without
              quitting on myself—and to stop noodling on limitations without
              abandoning the process of becoming.
            </p>
          </div>
        </div>
      </ReflectionBox>

      <PullQuote
        quote="I have learned to quit the fixed mindset without quitting on myself. I have learned to stop noodling on limitations without abandoning the process of becoming."
        attribution="Dwayne Anthony E. Ilano • Personal Self-Analysis"
      />

      <YetReframerWidget />

      <div className="rounded-md border border-terracotta/40 bg-white/80 px-3 py-2.5">
        <h3 className="font-display text-[11.5px] font-bold text-mahogany">
          Turn the reframe into a small experiment
        </h3>
        <div className="mt-1.5 grid grid-cols-3 gap-3 font-body text-[9.8px] leading-[1.45] text-charcoal">
          <p>
            <strong className="font-sans text-mahogany">Choose one moment:</strong>{' '}
            Pick a real task where the fixed verdict tends to appear, rather
            than trying to change every habit at once.
          </p>
          <p>
            <strong className="font-sans text-mahogany">Define practice:</strong>{' '}
            Decide what observable action would count as progress, even if the
            result is imperfect or uncomfortable.
          </p>
          <p>
            <strong className="font-sans text-mahogany">Review kindly:</strong>{' '}
            Ask what the attempt taught you and what support, strategy, or
            repetition could help next time.
          </p>
        </div>
      </div>

    </div>
  </MagazinePage>
);

export const DwaynePage3: React.FC = () => {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({
    w1p: true,
  });

  const toggle = (id: string) =>
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <MagazinePage
      pageNumber={22}
      sectionTitle="Unit 02 • Your Mindset Upgrade (Weeks 1–3)"
      footerLeft="By Dwayne Anthony E. Ilano • Interactive Content & Ethics Coordinator"
    >
      <div className="flex h-full flex-col gap-3.5">
        <div className="flex items-end justify-between border-b border-mahogany/20 pb-1.5">
          <div>
            <span className="font-sans text-[8.5px] font-bold uppercase tracking-[0.18em] text-terracotta">
              4-Week Actionable Workbook (Part 1 of 2)
            </span>
            <h2 className="font-display text-[17px] font-bold text-mahogany">
              Your Mindset Upgrade: Daily Practices for Weeks 1–3
            </h2>
          </div>
          <span className="font-sans text-[8.5px] font-semibold uppercase tracking-wider text-mahogany/70 print:hidden">
            Interactive Checkboxes
          </span>
        </div>

        <p className="font-body text-[10.6px] leading-[1.52] text-charcoal">
          This progressive roadmap translates self-concept psychology into
          immediate daily habits—each step small enough to practice today yet
          structured to compound into lasting change.
        </p>

        {/* Week 1 */}
        <div className="rounded-md border border-mahogany/20 bg-[#F6EFE6] p-3">
          <h3 className="font-display text-[12px] font-bold text-mahogany">
            Week 1: Cultivating Awareness (Dweck, 2006)
          </h3>
          <div className="mt-1.5 grid grid-cols-2 gap-2.5">
            <PracticeCheckItem
              id="w1p"
              checked={!!checkedMap.w1p}
              onToggle={toggle}
              badge="Daily Practice"
              title="Mindset Check-In"
            >
              Each evening, log one struggle and note whether you gave up,
              avoided, or made excuses (fixed) versus persisted, sought help, or
              tested a new strategy (growth)—aiming for awareness without
              self-judgment.
            </PracticeCheckItem>
            <PracticeCheckItem
              id="w1r"
              checked={!!checkedMap.w1r}
              onToggle={toggle}
              badge="Reflection Prompt"
              title='The "Yet" Journal'
            >
              Catch every <em>&ldquo;I can&apos;t&rdquo;</em> statement this
              week, write it down, and append <strong>&ldquo;yet.&rdquo;</strong>{' '}
              Track how often fixed language fires automatically and how one
              word reopens possibility.
            </PracticeCheckItem>
          </div>
        </div>

        {/* Week 2 */}
        <div className="rounded-md border border-mahogany/20 bg-[#F6EFE6] p-3">
          <h3 className="font-display text-[12px] font-bold text-mahogany">
            Week 2: Building Self-Compassion (Neff, 2003b)
          </h3>
          <div className="mt-1.5 grid grid-cols-2 gap-2.5">
            <PracticeCheckItem
              id="w2p"
              checked={!!checkedMap.w2p}
              onToggle={toggle}
              badge="3× Daily (1 Min)"
              title="Self-Compassion Break"
            >
              Morning, midday, and evening, pause through Neff&apos;s triad:{' '}
              <strong>Mindfulness</strong> (<em>&ldquo;This is hard&rdquo;</em>),{' '}
              <strong>Common Humanity</strong> (
              <em>&ldquo;Everyone struggles sometimes&rdquo;</em>), and{' '}
              <strong>Self-Kindness</strong> (
              <em>&ldquo;May I be kind to myself right now&rdquo;</em>).
            </PracticeCheckItem>
            <PracticeCheckItem
              id="w2r"
              checked={!!checkedMap.w2r}
              onToggle={toggle}
              badge="Reflection Prompt"
              title="The Friend Test"
            >
              When self-criticism strikes, ask:{' '}
              <em>&ldquo;Would I say this to a friend I care about?&rdquo;</em>{' '}
              Rewrite the internal remark with the fairness and warmth you extend
              to people you love.
            </PracticeCheckItem>
          </div>
        </div>

        {/* Week 3 */}
        <div className="rounded-md border border-terracotta/55 bg-[#F6EFE6] p-3">
          <h3 className="font-display text-[12px] font-bold text-mahogany">
            Week 3: Practicing Self-Affirmation (Steele, 1988)
          </h3>
          <div className="mt-1.5 grid grid-cols-3 gap-2.5">
            <PracticeCheckItem
              id="w3p1"
              checked={!!checkedMap.w3p1}
              onToggle={toggle}
              badge="5-Min Daily"
              title="Values Reminder"
              stackBadge
            >
              Select 3 core personal values (creativity, kindness, curiosity,
              connection, integrity) and spend 5 minutes daily writing why one
              matters beyond immediate threats.
            </PracticeCheckItem>
            <PracticeCheckItem
              id="w3r"
              checked={!!checkedMap.w3r}
              onToggle={toggle}
              badge="Reflection"
              title="Affirmation in Action"
              stackBadge
            >
              When receiving criticism, pause before defending or withdrawing;
              anchor in your core value first, then engage and observe how your
              openness shifts.
            </PracticeCheckItem>
            <PracticeCheckItem
              id="w3p2"
              checked={!!checkedMap.w3p2}
              onToggle={toggle}
              badge="Daily Check"
              title="Common Humanity"
              stackBadge
            >
              Whenever feeling isolated in difficulty, write one sentence
              acknowledging that peers share similar struggles—dissolving shame
              into connection.
            </PracticeCheckItem>
          </div>
        </div>

        <div className="rounded-md border border-terracotta/40 bg-white/80 px-3 py-2.5">
          <h3 className="font-display text-[11.5px] font-bold text-mahogany">
            End-of-week review: notice, keep, adjust
          </h3>
          <div className="mt-1.5 grid grid-cols-3 gap-3 font-body text-[9.8px] leading-[1.45] text-charcoal">
            <p>
              <strong className="font-sans text-mahogany">Notice:</strong>{' '}
              Which fixed script appeared most often, and what situation
              tended to bring it forward?
            </p>
            <p>
              <strong className="font-sans text-mahogany">Keep:</strong> Which
              practice felt supportive enough to repeat during a busy class or
              project week?
            </p>
            <p>
              <strong className="font-sans text-mahogany">Adjust:</strong>{' '}
              What smaller cue or reminder would make the next attempt easier
              to begin?
            </p>
          </div>
        </div>

        <div className="rounded border-l-[3px] border-terracotta bg-white/80 px-3 py-2">
          <p className="font-sans text-[8.5px] font-bold uppercase tracking-[0.14em] text-terracotta">
            A five-minute routine
          </p>
          <p className="mt-0.5 font-body text-[9.8px] leading-[1.42] text-charcoal">
            Name the challenge, write one fixed thought and its &ldquo;yet&rdquo;
            revision, choose one value to carry into the task, then record what
            you learned without grading yourself as a person.
          </p>
        </div>
      </div>
    </MagazinePage>
  );
};

export const DwaynePage4: React.FC<SpreadNavProps> = ({ onNavigate }) => {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const toggle = (id: string) =>
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <MagazinePage
      pageNumber={23}
      sectionTitle="Unit 02 • Integration, Principles & Puzzle Bridge"
      footerLeft="By Dwayne Anthony E. Ilano • Interactive Content & Ethics Coordinator"
    >
      <div className="flex h-full flex-col gap-3.5">
        {/* Week 4 */}
        <div className="rounded-md border border-mahogany/20 bg-[#F6EFE6] p-3.5">
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-[0.16em] text-terracotta">
            4-Week Actionable Workbook (Part 2 of 2)
          </span>
          <h2 className="mt-0.5 font-display text-[15px] font-bold text-mahogany">
            Week 4: Integration and Long-Term Growth
          </h2>

          <div className="mt-2 grid grid-cols-2 gap-2.5">
            <PracticeCheckItem
              id="w4p"
              checked={!!checkedMap.w4p}
              onToggle={toggle}
              badge="Daily Practice"
              title="Challenge the Fixed Narrative"
            >
              Identify one lingering fixed-mindset belief each day and rewrite
              it into developmental language—turning{' '}
              <em>&ldquo;I am bad at public speaking&rdquo;</em> into{' '}
              <em>&ldquo;I am still developing my public speaking skills.&rdquo;</em>
            </PracticeCheckItem>

            <PracticeCheckItem
              id="w4r"
              checked={!!checkedMap.w4r}
              onToggle={toggle}
              badge="End-of-Month Audit"
              title="What I Have Learned"
            >
              Reflect on four synthesis questions: (1) What changed in your
              self-talk? (2) Where do you still struggle? (3) Which habits feel
              most sustainable? (4) How did mindset, compassion, and affirmation
              reinforce one another?
            </PracticeCheckItem>
          </div>
        </div>

        {/* 5 Ongoing Resources */}
        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3.5">
          <h3 className="font-display text-[13.5px] font-bold text-mahogany">
            Five Ongoing Principles for Sustainable Self-Image
          </h3>
          <div className="mt-2 grid grid-cols-5 gap-2.5 font-sans">
            <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
              <span className="text-[8.3px] font-bold uppercase text-terracotta">
                01 • Remember &ldquo;Yet&rdquo;
              </span>
              <p className="mt-1 font-body text-[9.8px] leading-[1.46] text-charcoal">
                Append one word to every self-limiting statement to keep growth
                open.
              </p>
            </div>
            <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
              <span className="text-[8.3px] font-bold uppercase text-terracotta">
                02 • Compassion First
              </span>
              <p className="mt-1 font-body text-[9.8px] leading-[1.46] text-charcoal">
                Ensure you are never punishing yourself for your current
                starting point.
              </p>
            </div>
            <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
              <span className="text-[8.3px] font-bold uppercase text-terracotta">
                03 • Values Anchor
              </span>
              <p className="mt-1 font-body text-[9.8px] leading-[1.46] text-charcoal">
                Recall core values under threat to stay receptive to hard
                feedback.
              </p>
            </div>
            <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
              <span className="text-[8.3px] font-bold uppercase text-terracotta">
                04 • Community
              </span>
              <p className="mt-1 font-body text-[9.8px] leading-[1.46] text-charcoal">
                Share your growth goals with trusted peers; connection beats
                isolation.
              </p>
            </div>
            <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
              <span className="text-[8.3px] font-bold uppercase text-terracotta">
                05 • Never Quit Self
              </span>
              <p className="mt-1 font-body text-[9.8px] leading-[1.46] text-charcoal">
                Interrupt self-limiting scripts without abandoning your capacity
                to grow.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-md border border-terracotta/40 bg-white/80 px-3 py-2.5">
          <h3 className="font-display text-[11.5px] font-bold text-mahogany">
            Review, keep, and adapt the four-week system
          </h3>
          <div className="mt-1.5 grid grid-cols-3 gap-3 font-body text-[9.8px] leading-[1.46] text-charcoal">
            <p>
              <strong className="font-sans text-mahogany">Review:</strong>{' '}
              Which phrase or situation most reliably brought a fixed
              self-judgment into focus? Describe the cue, not just the outcome.
            </p>
            <p>
              <strong className="font-sans text-mahogany">Keep:</strong> Which
              of the four practices helped you stay engaged with challenge
              without lowering a meaningful standard?
            </p>
            <p>
              <strong className="font-sans text-mahogany">Adapt:</strong>{' '}
              Choose a realistic frequency for the next month and identify one
              person who can support the habit when motivation dips.
            </p>
          </div>
        </div>

        <div className="rounded border-l-[3px] border-terracotta bg-[#F6EFE6] px-3 py-2">
          <p className="font-sans text-[8.5px] font-bold uppercase tracking-[0.14em] text-terracotta">
            A sustainable next step
          </p>
          <p className="mt-0.5 font-body text-[10px] leading-[1.45] text-charcoal">
            Keep the practices small enough to repeat and flexible enough to
            survive a demanding semester. If a routine slips, restart with the
            next available moment rather than turning a missed day into a new
            identity verdict.
          </p>
        </div>

        <div className="rounded border border-mahogany/15 bg-white/75 px-3 py-2">
          <div className="grid grid-cols-2 gap-4 font-body text-[9.8px] leading-[1.42] text-charcoal">
            <p>
              <strong className="font-sans text-mahogany">When routine slips:</strong>{' '}
              Restart with one phrase or one minute of reflection; a missed
              practice is a cue to adjust, not evidence that growth has stopped.
            </p>
            <p>
              <strong className="font-sans text-mahogany">When progress feels slow:</strong>{' '}
              Look for process evidence—asking for help, staying present with
              feedback, or returning to a hard task after a pause.
            </p>
          </div>
        </div>

        <HorizonStrip
          shortTerm="Complete Week 1's Mindset Check-In and 'Yet' Journal every evening for seven consecutive days without self-judgment."
          longTerm="Sustain an adaptable technologist identity where leadership challenges, public defenses, and critical code reviews become catalysts rather than verdicts."
        />

        {/* Interactive Puzzle Bridge Callout -> Page 32 */}
        <div className="rounded-md border border-terracotta/60 bg-mahogany p-3.5 text-cream">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-1.5">
                <Gamepad2 className="h-4 w-4 text-terracotta" />
                <span className="font-sans text-[9px] font-bold uppercase tracking-[0.18em] text-terracotta">
                  Interactive Synthesis Challenge • Page 32
                </span>
              </div>
              <h3 className="mt-1 font-display text-[14px] font-bold text-cream">
                Put Your Mindset Update Into Play: &ldquo;Self &amp;
                System&rdquo; Connections Puzzle
              </h3>
              <p className="mt-1 font-body text-[10.4px] leading-[1.5] text-cream/90">
                Test how growth mindset, self-compassion, and self-affirmation
                connect across the Big Five personality traits, Emotional
                Intelligence, AI Ethics, and the Johari Window in our custom
                4×4 word-grouping challenge.
              </p>
            </div>
            <div className="shrink-0 self-center">
              <CrossLink page={32} onNavigate={onNavigate}>
                <span className="inline-block rounded bg-terracotta px-3 py-1.5 font-sans text-[9.5px] font-bold uppercase tracking-wider text-white shadow-sm hover:bg-terracotta/90">
                  Jump to Page 32 →
                </span>
              </CrossLink>
            </div>
          </div>
        </div>
      </div>
    </MagazinePage>
  );
};