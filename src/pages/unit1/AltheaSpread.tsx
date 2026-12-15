import React, { useState } from 'react';
import { Users } from 'lucide-react';
import { MagazinePage } from '../../components/layout/MagazinePage';
import { ArticleHeader } from '../../components/editorial/ArticleHeader';
import { CitationLink } from '../../components/editorial/CitationLink';
import { PullQuote } from '../../components/editorial/PullQuote';
import { ReflectionBox } from '../../components/editorial/ReflectionBox';
import { HorizonStrip } from '../../components/editorial/HorizonStrip';

const OCEAN_CARDS = [
  {
    letter: 'O',
    trait: 'Openness to Experience',
    persona: 'The Explorer',
    lowPole: 'Proven Routines',
    highPole: 'Novel Frameworks',
    summary:
      'Reflects curiosity, imagination, and receptivity to unfamiliar ideas versus preference for established practices.',
    techContext:
      'In design reviews, one developer experiments with a novel framework while another favors battle-tested tooling—both vital depending on project constraints.',
  },
  {
    letter: 'C',
    trait: 'Conscientiousness',
    persona: 'The Planner',
    lowPole: 'Spontaneous Agility',
    highPole: 'Structured Rigor',
    summary:
      'Concerns organization, self-discipline, dependability, and goal-directed follow-through versus spontaneous flexibility.',
    techContext:
      'Shows up in checking requirements before coding, documenting changes, and testing edge cases while remaining adaptable when specs shift.',
  },
  {
    letter: 'E',
    trait: 'Extraversion',
    persona: 'The Outward Connector',
    lowPole: 'Deep Async Focus',
    highPole: 'Live Brainstorming',
    summary:
      'Describes differences in sociability, thinking aloud in meetings, and outward engagement versus quiet reflection.',
    techContext:
      'Speaking frequently is not identical to contributing meaningfully; written specs and async updates ensure quieter teammates’ insights land.',
  },
  {
    letter: 'A',
    trait: 'Agreeableness',
    persona: 'The Considerate Collaborator',
    lowPole: 'Candid Skepticism',
    highPole: 'Warm Consensus',
    summary:
      'Reflects trust, empathy, and interpersonal cooperation versus direct skepticism and comfort with candid disagreement.',
    techContext:
      'Constructive pushback in code reviews catches critical flaws early, while consideration keeps technical critique respectful.',
  },
];

interface AudienceProfile {
  id: string;
  audience: string;
  leadAppeal: string;
  priorityFocus: string;
  adaptedMessage: string;
  balanceWorks: string;
  pitfall: string;
  guidingQuestion: string;
}

const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    id: 'teammate',
    audience: 'Technical Teammate',
    leadAppeal: 'Lead with Logos + Ethos',
    priorityFocus: 'System performance, architecture trade-offs & test coverage',
    adaptedMessage:
      'Present benchmark comparisons, security edge cases tested, and remaining architectural limitations plainly so peers can inspect the logic.',
    balanceWorks:
      'Logos makes the evidence inspectable, while Ethos signals accountability about limits and trade-offs.',
    pitfall:
      'Avoid treating dense metrics as self-explanatory or dismissing concerns that are not purely technical.',
    guidingQuestion:
      'What changes in the codebase, and what evidence proves it scales?',
  },
  {
    id: 'pm',
    audience: 'Project Manager',
    leadAppeal: 'Lead with Ethos + Logos',
    priorityFocus: 'Delivery timeline, sprint scope & team resource impact',
    adaptedMessage:
      'Translate technical debt or refactoring into concrete schedule risk, sprint velocity, and realistic mitigation milestones.',
    balanceWorks:
      'Ethos establishes that the estimate is trustworthy; Logos connects the engineering decision to delivery evidence.',
    pitfall:
      'Avoid burying scope and timing behind jargon or presenting uncertain estimates as guarantees.',
    guidingQuestion:
      'What does this decision require, and how does it protect delivery?',
  },
  {
    id: 'client',
    audience: 'Client or End-User',
    leadAppeal: 'Lead with Pathos + Ethos',
    priorityFocus: 'Operational reliability, human workflow relief & cost clarity',
    adaptedMessage:
      'Connect features to daily human stakes—like saving clinic staff from stock disruptions—while defining unfamiliar terms plainly.',
    balanceWorks:
      'Pathos makes the workflow impact concrete, while Ethos supports confidence through clear limits and costs.',
    pitfall:
      'Avoid emotional promises that outpace the evidence or obscure recurring costs and friction.',
    guidingQuestion:
      'How does this solve our real problem without hidden friction?',
  },
];

const AudienceSwitcherWidget: React.FC = () => {
  const [selected, setSelected] = useState<string>('teammate');
  const active =
    AUDIENCE_PROFILES.find((a) => a.id === selected) ?? AUDIENCE_PROFILES[0];

  return (
    <div className="space-y-2.5 rounded-md border border-mahogany/25 bg-[#F6EFE6] p-3.5">
      <div className="flex items-center justify-between border-b border-mahogany/15 pb-2">
        <div className="flex items-center gap-1.5">
          <Users className="h-3.5 w-3.5 text-terracotta" />
          <span className="font-sans text-[9px] font-bold uppercase tracking-[0.15em] text-mahogany">
            Interactive Audience Persuasion Switcher: Same Facts, Adapted Emphasis
          </span>
        </div>
        <span className="font-sans text-[8.5px] font-semibold uppercase tracking-wider text-terracotta print:hidden">
          Select Listener
        </span>
      </div>

      {/* Screen Interactive Switcher */}
      <div className="mt-2.5 space-y-2.5 print:hidden">
        <div className="grid grid-cols-3 gap-2">
          {AUDIENCE_PROFILES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item.id)}
              className={`rounded px-2.5 py-2 font-sans text-[9.5px] font-semibold transition ${
                item.id === selected
                  ? 'bg-mahogany text-cream shadow-sm'
                  : 'border border-mahogany/20 bg-white/85 text-mahogany hover:border-terracotta'
              }`}
            >
              {item.audience}
            </button>
          ))}
        </div>

        <div className="rounded border border-mahogany/15 bg-white p-3 font-sans">
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] font-bold uppercase tracking-wider text-mahogany">
              {active.audience}
            </span>
            <span className="rounded-sm bg-terracotta/15 px-2 py-0.5 text-[8.5px] font-bold uppercase text-terracotta">
              {active.leadAppeal}
            </span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <div>
              <h3 className="font-sans text-[8.8px] font-bold uppercase tracking-wider text-terracotta">
                Stakeholder Priority &amp; Adapted Framing
              </h3>
              <p className="mt-1 font-body text-[9.8px] leading-[1.42] text-charcoal">
                <strong className="font-sans text-mahogany">Priority:</strong>{' '}
                {active.priorityFocus}
              </p>
              <p className="mt-1 font-body text-[10px] leading-[1.44] text-charcoal">
                {active.adaptedMessage}
              </p>
            </div>
            <div className="border-l border-mahogany/10 pl-3">
              <h3 className="font-sans text-[8.8px] font-bold uppercase tracking-wider text-terracotta">
                Why This Rhetorical Balance Works
              </h3>
              <p className="mt-1 font-body text-[9.8px] leading-[1.42] text-charcoal">
                {active.balanceWorks}
              </p>
              <p className="mt-1 font-body text-[9.6px] leading-[1.4] text-mahogany/85">
                <strong className="font-sans">Pitfall to avoid:</strong>{' '}
                {active.pitfall}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded bg-mahogany px-3 py-1.5 font-sans text-[9.2px] text-cream">
          <strong className="uppercase tracking-wider text-terracotta">
            Pre-Meeting Check:
          </strong>{' '}
          <span className="font-body italic">&ldquo;{active.guidingQuestion}&rdquo;</span>
        </div>
      </div>

      {/* Print 3-Column View */}
      <div className="mt-2.5 hidden grid-cols-3 gap-2.5 print:grid">
        {AUDIENCE_PROFILES.map((item) => (
          <div
            key={item.id}
            className="rounded border border-mahogany/20 bg-white p-3"
          >
            <p className="font-sans text-[9px] font-bold uppercase text-mahogany">
              {item.audience}
            </p>
            <p className="mt-1 inline-block rounded-sm bg-terracotta/15 px-1.5 py-0.5 font-sans text-[8.2px] font-bold uppercase text-terracotta">
              {item.leadAppeal}
            </p>
            <p className="mt-1.5 font-body text-[9.2px] leading-[1.4] text-charcoal">
              <strong className="font-sans text-mahogany">Priority:</strong>{' '}
              {item.priorityFocus}
            </p>
            <p className="mt-1.5 font-body text-[9.4px] leading-[1.42] text-charcoal">
              {item.adaptedMessage}
            </p>
            <p className="mt-1.5 border-t border-mahogany/10 pt-1.5 font-body text-[9px] italic leading-[1.38] text-mahogany">
              <strong className="font-sans not-italic">Pre-Meeting Check:</strong>{' '}
              {item.guidingQuestion}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AltheaPage1: React.FC = () => (
  <MagazinePage
    pageNumber={8}
    sectionTitle="Unit 01 • The Big Five in Technical Teams"
    footerLeft="By Althea Kate P. Fian • Content & Copy Editor"
  >
    <div className="flex h-full flex-col gap-3 print:pb-7">
      <ArticleHeader
        unitBadge="Unit 01 • Trait Profiles & Persuasion"
        title="The Big Five, Persuasion, and the Human Side of Communicating Competence"
        subtitle="Why effective software collaboration begins with recognizing the behavioral tendencies we bring into every technical conversation."
        author="Althea Kate P. Fian"
        role="Content & Copy Editor"
      />

      <div className="grid grid-cols-2 gap-4 font-body text-[10.6px] leading-[1.52] text-charcoal">
        <p>
          We spend years learning to debug programs, design systems, and build
          technical solutions—yet we also bring our habits, assumptions, and
          communication styles to every table. Picture a team reviewing a
          proposed software change as a deadline nears: one teammate wants to
          test every consequence, another proposes an alternative design, a
          third worries about end-user impact, and someone must organize the
          remaining tasks. What determines success is how members understand
          these differences and work toward a shared goal.
        </p>
        <p>
          Associated with Paul Costa and Robert McCrae, the{' '}
          <strong>Five-Factor Model (OCEAN)</strong> maps personality across
          five continuous spectrums rather than rigid boxes{' '}
          <CitationLink id="kelland-2022" label="(Kelland, 2022;" />{' '}
          <CitationLink
            id="awc-mcgrath-nd"
            label="The American Women's College Psychology Department & McGrath, n.d.)"
          />
          . Rather than assigning permanent labels, OCEAN offers a practical
          vocabulary for appreciating how teammates think, collaborate, and
          respond to uncertainty.
        </p>
      </div>

      {/* 5-Card OCEAN Bento Grid Stretching Cleanly */}
      <div className="flex flex-1 flex-col gap-2.5">
        <div className="grid flex-1 grid-cols-2 gap-2.5">
          {OCEAN_CARDS.map((card) => (
            <div
              key={card.letter}
              className="rounded-md border border-mahogany/20 bg-white/85 p-3"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded bg-mahogany font-display text-xs font-bold text-cream">
                      {card.letter}
                    </span>
                    <div>
                      <h3 className="font-display text-[11.5px] font-bold text-mahogany">
                        {card.trait}
                      </h3>
                      <p className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
                        {card.persona}
                      </p>
                    </div>
                  </div>
                </div>
                <p className="mt-1.5 font-body text-[10px] leading-[1.44] text-charcoal">
                  {card.summary}
                </p>
                <p className="mt-1.5 font-body text-[9.6px] italic leading-[1.4] text-mahogany/85">
                  {card.techContext}
                </p>
              </div>

              <div className="mt-2 border-t border-mahogany/10 pt-1.5 font-sans text-[8.2px] font-semibold uppercase tracking-wider text-mahogany/70">
                <div className="flex items-center justify-between">
                  <span>{card.lowPole}</span>
                  <span className="mx-2 h-1 flex-1 rounded-full bg-gradient-to-r from-mahogany/30 via-terracotta/60 to-mahogany" />
                  <span className="text-terracotta">{card.highPole}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full-Width Card 5: Neuroticism + Spectrum Synthesis */}
        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-7 rounded-md border border-mahogany/20 bg-white/85 p-3">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded bg-mahogany font-display text-xs font-bold text-cream">
                N
              </span>
              <div>
                <h3 className="font-display text-[11.5px] font-bold text-mahogany">
                  Neuroticism
                </h3>
                <p className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
                  The Stress Responder
                </p>
              </div>
            </div>
            <p className="mt-1.5 font-body text-[10px] leading-[1.44] text-charcoal">
              Captures emotional sensitivity to shifting deadlines or unexpected
              system failures. Recognizing that pressure lands differently
              reminds teams to set clear expectations and offer respectful,
              psychologically safe feedback.
            </p>
          </div>

          <div className="col-span-5 flex flex-col justify-center rounded-md border border-terracotta/45 bg-[#F6EFE6] p-3">
            <p className="font-sans text-[8.5px] font-bold uppercase tracking-[0.15em] text-terracotta">
              Tendencies, Not Verdicts
            </p>
            <p className="mt-1 font-body text-[9.8px] leading-[1.44] text-charcoal">
              High or low scores are never inherently good or bad; context
              matters{' '}
              <CitationLink id="kelland-2022" label="(Kelland, 2022)" />. An
              independent thinker can still collaborate deeply, and an explorer
              can still value structure.
            </p>
          </div>
        </div>
      </div>
    </div>
  </MagazinePage>
);

export const AltheaPage2: React.FC = () => (
  <MagazinePage
    pageNumber={9}
    sectionTitle="Unit 01 • Rhetorical Appeals & Persuasion Dynamics"
    footerLeft="By Althea Kate P. Fian • Content & Copy Editor"
  >
    <div className="flex h-full flex-col gap-2.5">
      <div>
        <h2 className="font-display text-[17px] font-bold text-mahogany">
          Being Right Isn&apos;t Always Enough: Three Ways to Make Your Point
        </h2>
        <p className="mt-1.5 font-body text-[10.6px] leading-[1.5] text-charcoal">
          A technically sound feature can still go unused if its purpose is
          never clearly communicated across competing priorities—performance for
          developers, timelines for project managers, accessibility for
          designers, and cost for clients. Aristotle&apos;s rhetorical appeals—
          <em>Ethos, Pathos, and Logos</em>—illuminate how ideas earn trust and
          clarity{' '}
          <CitationLink
            id="purdue-owl-nd"
            label="(Purdue Online Writing Lab, n.d.)"
          />
          :
        </p>

        {/* 3-Column Rhetorical Triad */}
        <div className="mt-3 grid grid-cols-3 gap-3">
          <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
            <div>
              <span className="font-sans text-[8.5px] font-bold uppercase tracking-[0.16em] text-terracotta">
                01 • Credibility &amp; Trust
              </span>
              <h3 className="mt-0.5 font-display text-[14px] font-bold text-mahogany">
                Ethos
              </h3>
              <p className="mt-1.5 font-body text-[10px] leading-[1.46] text-charcoal">
                Earned through careful preparation, accountability, and
                honesty—such as recommending an authentication change by showing
                security tests conducted and acknowledging remaining limits.
              </p>
            </div>
            <p className="mt-2.5 border-t border-mahogany/15 pt-2 font-sans text-[9px] leading-snug text-mahogany/85">
              <strong>Trait Link: Conscientiousness</strong> supports
              documentation and follow-through, though anyone can build credible
              habits.
            </p>
          </div>

          <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
            <div>
              <span className="font-sans text-[8.5px] font-bold uppercase tracking-[0.16em] text-terracotta">
                02 • Human Resonance
              </span>
              <h3 className="mt-0.5 font-display text-[14px] font-bold text-mahogany">
                Pathos
              </h3>
              <p className="mt-1.5 font-body text-[10px] leading-[1.46] text-charcoal">
                Connects technical metrics to lived impact without
                manipulation—like framing a dental clinic&apos;s inventory
                feature around sparing staff daily disruption from missing
                supplies.
              </p>
            </div>
            <p className="mt-2.5 border-t border-mahogany/15 pt-2 font-sans text-[9px] leading-snug text-mahogany/85">
              <strong>Trait Link: Extraversion &amp; Agreeableness</strong> aid
              expressive warmth, yet attentive listening is a skill anyone can
              practice.
            </p>
          </div>

          <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
            <div>
              <span className="font-sans text-[8.5px] font-bold uppercase tracking-[0.16em] text-terracotta">
                03 • Visible Reasoning
              </span>
              <h3 className="mt-0.5 font-display text-[14px] font-bold text-mahogany">
                Logos
              </h3>
              <p className="mt-1.5 font-body text-[10px] leading-[1.46] text-charcoal">
                Makes evidence explicit when evaluating workflow
                automation—comparing current baselines, performance metrics, and
                test results against actual system requirements{' '}
                <CitationLink id="purdue-owl-nd" label="(Purdue OWL, n.d.)" />.
              </p>
            </div>
            <p className="mt-2.5 border-t border-mahogany/15 pt-2 font-sans text-[9px] leading-snug text-mahogany/85">
              <strong>Trait Link: Openness</strong> encourages questioning
              assumptions, while rigorous logic develops through deliberate
              practice.
            </p>
          </div>
        </div>
      </div>

      {/* Personality and persuasion work together without fixing anyone's response. */}
      <div className="rounded-md border border-mahogany/20 bg-white/80 px-3.5 py-2.5">
        <p className="font-sans text-[9px] font-bold uppercase tracking-[0.15em] text-mahogany">
          What Psychological Research Suggests: Personality Shapes, Not Dictates
        </p>
        <div className="mt-1.5 grid grid-cols-2 gap-3 font-body text-[9.8px] leading-[1.43] text-charcoal">
          <p>
            <CitationLink id="hirsh-2012" label="Hirsh et al. (2012)" /> found
            that tailored appeals can improve evaluations, while{' '}
            <CitationLink
              id="oreg-sverdlik-2014"
              label="Oreg and Sverdlik (2014)"
            />{' '}
            linked source personality to perceived persuasiveness in ways that
            depend on message involvement. Traits can shape our first
            communication defaults, but they do not prescribe how a person must
            respond or persuade.
          </p>
          <p>
            Evidence-focused developers can pair <em>Logos</em> with human
            context: explain how performance evidence affects the people using
            the system. Expressive presenters can anchor <em>Pathos</em> in
            verifiable data, and harmony-seekers can deliver candid feedback
            clearly while keeping the person separate from the problem.
          </p>
        </div>
        <div className="mt-1.5 rounded bg-mahogany px-3 py-1.5 font-sans text-[9px] leading-snug text-cream">
          <strong className="mr-1 uppercase tracking-wider text-terracotta">
            Combining All Three Appeals:
          </strong>
          establish trust with <em>Ethos</em>, connect the decision to real
          people with <em>Pathos</em>, and show the evidence with <em>Logos</em>.
        </div>
      </div>

      <AudienceSwitcherWidget />

      <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
        <h3 className="font-display text-[12px] font-bold text-mahogany">
          One Evidence Base, Three Audience Bridges
        </h3>
        <p className="mt-0.5 font-body text-[9.6px] leading-[1.42] text-charcoal">
          Adapt emphasis and vocabulary to the listener without changing the
          underlying evidence or promising more than the system can deliver.
        </p>
        <div className="mt-1.5 grid grid-cols-3 gap-3 font-body text-[9.3px] leading-[1.42] text-charcoal">
          <p>
            <strong className="font-sans text-mahogany">Technical teammate:</strong>{' '}
            Show test results, architecture trade-offs, and remaining limits.
          </p>
          <p>
            <strong className="font-sans text-mahogany">Project manager:</strong>{' '}
            Connect the decision to schedule risk, sprint scope, and a feasible
            mitigation milestone.
          </p>
          <p>
            <strong className="font-sans text-mahogany">Client or end-user:</strong>{' '}
            Lead with workflow impact and cost clarity; define unfamiliar terms
            and avoid overpromising.
          </p>
        </div>
      </div>
    </div>
  </MagazinePage>
);

export const AltheaPage3: React.FC = () => (
  <MagazinePage
    pageNumber={10}
    sectionTitle="Unit 01 • Communication Growth Roadmap"
    footerLeft="By Althea Kate P. Fian • Content & Copy Editor"
  >
    <div className="flex h-full flex-col gap-3">
      <div>
        <h2 className="font-display text-[17px] font-bold text-mahogany">
          From Self-Awareness to Adaptability: A 5-Step Growth Roadmap
        </h2>
        <p className="mt-1 font-body text-[10.5px] leading-[1.48] text-charcoal">
          Recognizing our OCEAN tendencies does not automatically produce
          change; competence grows when self-awareness turns into deliberate
          practice across real technical conversations.
        </p>
      </div>

      {/* Step 1 & Step 2 side by side */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            Step 01 • Audit Habits
          </span>
          <h3 className="mt-0.5 font-display text-[12px] font-bold text-mahogany">
            Recognize Your Default
          </h3>
          <p className="mt-1 font-body text-[10px] leading-[1.46] text-charcoal">
            Observe how you communicate when comfortable, uncertain, or
            pressured. Do you prepare a detailed outline, think aloud while
            solving, or pause before sharing an unfinished idea? When someone
            disagrees, do you ask questions, defend your first answer, or go
            quiet? The pattern is information, not a verdict.
          </p>
          <p className="mt-1.5 border-t border-mahogany/10 pt-1.5 font-body text-[9.6px] italic leading-[1.4] text-mahogany/85">
            Self-check: Which setting brings out your best contribution, and
            what small adjustment would help others hear it?
          </p>
        </div>

        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            Step 02 • Audience Fit
          </span>
          <h3 className="mt-0.5 font-display text-[12px] font-bold text-mahogany">
            Read the Room, Not Just the Spec
          </h3>
          <p className="mt-1 font-body text-[10px] leading-[1.46] text-charcoal">
            Keep technical facts intact while adapting emphasis to what matters
            to the listener{' '}
            <CitationLink id="hirsh-2012" label="(Hirsh et al., 2012)" />.
            Before a design review, learn whether the group needs a clear
            decision, a risk comparison, or time to explore options. Define
            unfamiliar terms and frame consequences in language each
            stakeholder can act upon.
          </p>
          <p className="mt-1.5 border-t border-mahogany/10 pt-1.5 font-body text-[9.6px] italic leading-[1.4] text-mahogany/85">
            Practice: Before presenting, ask what decision this listener must
            make and what evidence will help them make it.
          </p>
        </div>
      </div>

        {/* Step 3 */}
        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            Step 03 • Rhetorical Balance
          </span>
          <h3 className="mt-0.5 font-display text-[12px] font-bold text-mahogany">
            Choose the Appeal That Serves the Conversation
          </h3>
          <p className="mt-1 font-body text-[10px] leading-[1.46] text-charcoal">
            In a security review, use <em>Ethos</em> by showing the tests run and
            naming what remains unknown. In a feature demo, use <em>Pathos</em>{' '}
            to show how a clearer workflow reduces a real user&apos;s friction.
            For a performance proposal, use <em>Logos</em> to compare measured
            latency and alternatives. Combine all three when the decision needs
            trust, human context, and evidence.
          </p>
          <p className="mt-1.5 border-t border-mahogany/10 pt-1.5 font-body text-[9.6px] italic leading-[1.4] text-mahogany/85">
            Self-check: Which appeal is missing from this example, and what
            concrete fact or human consequence would strengthen it?
          </p>
        </div>

        {/* Step 4 */}
        <div className="rounded-md border border-mahogany/20 bg-[#F6EFE6] p-3">
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            Step 04 • Deliberate Field Practice
          </span>
          <h3 className="mt-0.5 font-display text-[12px] font-bold text-mahogany">
            Practice Across Real-World Technical Contexts
          </h3>
          <div className="mt-2 grid grid-cols-2 gap-2.5 font-body text-[9.8px] leading-[1.42] text-charcoal">
            <div className="rounded bg-white/85 p-2">
              <strong className="font-sans text-[8.8px] uppercase text-mahogany">
                Code Reviews:
              </strong>{' '}
              Anchor feedback in specific evidence; critique the implementation,
              never the person.
            </div>
            <div className="rounded bg-white/85 p-2">
              <strong className="font-sans text-[8.8px] uppercase text-mahogany">
                Project Meetings:
              </strong>{' '}
              Compare trade-offs, respect teammates&apos; constraints, and
              invite questions before locking decisions.
            </div>
            <div className="rounded bg-white/85 p-2">
              <strong className="font-sans text-[8.8px] uppercase text-mahogany">
                Client Demos:
              </strong>{' '}
              Open with the operational problem solved, demonstrate workflows,
              and state limitations honestly.
            </div>
            <div className="rounded bg-white/85 p-2">
              <strong className="font-sans text-[8.8px] uppercase text-mahogany">
                Disagreements:
              </strong>{' '}
              Resist treating debates as contests; ask what evidence backs other
              views and align on shared requirements.
            </div>
          </div>
        </div>

        {/* Step 5 */}
        <div className="rounded-md border border-mahogany/20 bg-white/85 p-3">
          <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            Step 05 • Human-Centered AI Aid
          </span>
          <h3 className="mt-0.5 font-display text-[12px] font-bold text-mahogany">
            Use Tools to Support Growth, Not Replace Human Judgment
          </h3>
          <p className="mt-1 font-body text-[10px] leading-[1.46] text-charcoal">
            Use AI tools to rehearse explaining an architecture to a
            non-technical listener or to check whether a draft separates
            evidence from assumptions. Verify every claim yourself, then
            reflect after the discussion: <em>Did they understand? Did I listen
            to the concern beneath the question? What will I clarify or ask
            differently next time?</em> Keep the final judgment and
            responsibility with the people in the room.
          </p>
        </div>
      <HorizonStrip
        shortTerm="Before this week's group sync or code review, identify your listener's core priority and pair your default Logos reasoning with explicit Pathos consideration."
        longTerm="Lead cross-functional software teams with rhetorical versatility—bridging engineering rigor, stakeholder empathy, and accountable technical ownership."
      />
    </div>
  </MagazinePage>
);

export const AltheaPage4: React.FC = () => (
  <MagazinePage
    pageNumber={11}
    sectionTitle="Unit 01 • Personal Reflection & Synthesis"
    footerLeft="By Althea Kate P. Fian • Content & Copy Editor"
  >
    <div className="flex h-full flex-col gap-3">
      <ReflectionBox title="When Efficiency Meets Accountability: Conscientiousness, Persuasion & Responsible AI">
        <div className="grid grid-cols-2 gap-4 text-[10.5px] leading-[1.52]">
          <div className="space-y-2">
            <p>
              When I reflect on my approach to academic work and group
              collaboration, I recognize that <strong>Conscientiousness</strong>{' '}
              strongly influences how I operate. I value organization,
              efficiency, and clear direction—breaking down requirements and
              finding practical ways to accomplish them. Consequently, I
              naturally default to <strong>Logos</strong>, explaining my ideas
              through structured reasoning and practical details.
            </p>
            <p>
              Yet having a logical explanation does not always persuade others.
              During CS group discussions, I can focus too heavily on why an
              approach is efficient without giving enough space to my
              teammates&apos; concerns or competing responsibilities. Learning
              to balance <strong>Logos</strong> with <strong>Pathos</strong>{' '}
              means listening actively to why teammates hold different views,
              while <strong>Ethos</strong> reminds me that credibility requires
              being prepared to explain and defend my work.
            </p>
          </div>

          <div className="space-y-2">
            <p>
              I see the exact same pattern in how I use artificial intelligence.
              Drawn to structure and efficiency, I use AI for brainstorming and
              organizing difficult tasks. However, that preference becomes a
              vulnerability whenever I am tempted to accept a polished output
              without verifying its accuracy or fully grasping the reasoning
              behind it.
            </p>
            <p>
              Here, the three appeals anchor my accountability:{' '}
              <strong>Logos</strong> prompts me to audit whether AI-assisted
              claims rest on valid evidence; <strong>Ethos</strong> reminds me
              that I alone answer for the accuracy of anything I submit; and{' '}
              <strong>Pathos</strong> keeps me attentive to the people affected
              by our systems. My preference for structure is an asset, provided
              I pair efficiency with critical judgment and consideration for
              others.
            </p>
          </div>
        </div>
      </ReflectionBox>

      {/* Rhetorical AI Accountability Triad Strip */}
      <div className="grid grid-cols-3 gap-2.5 font-sans">
        <div className="rounded-md border border-mahogany/20 bg-white/85 p-2.5">
          <span className="text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            Logos Check • Verify Evidence
          </span>
          <p className="mt-1 font-body text-[9.6px] leading-snug text-charcoal">
            Interrogate AI-generated explanations for valid logic, edge cases,
            and primary-source proof before trusting fluency.
          </p>
        </div>
        <div className="rounded-md border border-mahogany/20 bg-white/85 p-2.5">
          <span className="text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            Ethos Check • Own the Output
          </span>
          <p className="mt-1 font-body text-[9.6px] leading-snug text-charcoal">
            Never submit work you cannot explain, defend, and repair yourself
            without the prompt tool open in front of you.
          </p>
        </div>
        <div className="rounded-md border border-mahogany/20 bg-white/85 p-2.5">
          <span className="text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
            Pathos Check • Center People
          </span>
          <p className="mt-1 font-body text-[9.6px] leading-snug text-charcoal">
            Weigh how technical shortcuts or design choices affect teammates,
            maintainers, and real end-users.
          </p>
        </div>
      </div>

      <PullQuote
        quote="Being competent is not simply about knowing how to use technology or produce results. It also means understanding the work, communicating it responsibly, and being accountable for the decisions behind it."
        attribution="Althea Kate P. Fian • Personal Self-Analysis"
      />

      {/* Closing Feature Box */}
      <div className="rounded-md border border-mahogany/20 bg-white/85 p-3.5">
        <div>
          <h2 className="font-display text-[15.5px] font-bold text-mahogany">
            The Person We Bring Into the Room Matters
          </h2>
          <div className="mt-1 space-y-1.5 font-body text-[10.2px] leading-[1.46] text-charcoal">
            <p>
              Understanding personality offers awareness of our own habits and
              possible blind spots; it is not a prediction formula for another
              person. Persuasion gives us tools to communicate with care, not a
              guarantee that others will agree. People bring different
              priorities and experiences to a discussion, so effective
              collaboration depends on curiosity as much as preparation.
            </p>
            <p>
              Collaboration also does not require being the loudest voice in the
              room. It asks us to make space for evidence, questions, and
              quieter contributions—and to disagree clearly without diminishing
              one another. Technology is built by people, used by people, and
              ultimately experienced by people; the choices we make as
              technologists carry that responsibility with them.
            </p>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2.5 font-sans">
          <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
            <span className="block text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              01 • Self-Awareness
            </span>
            <p className="mt-0.5 font-body text-[9.6px] leading-snug text-charcoal">
              Recognize the default habits and blind spots we bring into
              teamwork.
            </p>
          </div>
          <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
            <span className="block text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              02 • Consideration
            </span>
            <p className="mt-0.5 font-body text-[9.6px] leading-snug text-charcoal">
              Make intentional space for quieter voices and diverse priorities.
            </p>
          </div>
          <div className="rounded border border-mahogany/15 bg-[#F6EFE6] p-2.5">
            <span className="block text-[8.5px] font-bold uppercase tracking-wider text-terracotta">
              03 • Ownership
            </span>
            <p className="mt-0.5 font-body text-[9.6px] leading-snug text-charcoal">
              Technology is built by and for people—answer for every line with
              care.
            </p>
          </div>
        </div>

        <HorizonStrip
          shortTerm="Choose one upcoming discussion and prepare a clear, evidence-based message that also answers the listener's most important concern."
          longTerm="Build a communication practice that combines technical clarity, trustworthy evidence, and respect for the people affected by each design."
        />
      </div>
    </div>
  </MagazinePage>
);