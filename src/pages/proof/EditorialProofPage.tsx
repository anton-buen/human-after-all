import React from 'react';
import { MagazinePage } from '../../components/layout/MagazinePage';
import { ArticleHeader } from '../../components/editorial/ArticleHeader';
import { CitationLink } from '../../components/editorial/CitationLink';
import { PullQuote } from '../../components/editorial/PullQuote';
import { ReflectionBox } from '../../components/editorial/ReflectionBox';
import { HorizonStrip } from '../../components/editorial/HorizonStrip';

export const EditorialProofPage: React.FC = () => {
  return (
    <MagazinePage
      pageNumber={2}
      sectionTitle="Unit 01 • Personality Architecture (Design System Proof)"
      footerLeft="By Antonio III B. Buenafe • Editor-in-Chief"
    >
      <div className="flex h-full flex-col justify-between">
        <div>
          <ArticleHeader
            unitBadge="Unit 01 • Personality"
            title="The Core of Who We Are in a Digital Age"
            subtitle="Exploring the psychological source code of personality, behavioral genetics, and how daily interactions with modern algorithms shape the developing self."
            author="Antonio III B. Buenafe"
            role="Editor-in-Chief"
          />

          {/* Two-Column Magazine Prose + Interactive Citations */}
          <div className="grid grid-cols-2 gap-5 font-body text-[11.2px] leading-[1.58] text-charcoal">
            <div className="space-y-2.5">
              <p>
                <span className="float-left mr-2 mt-0.5 font-display text-[33px] font-bold leading-[0.85] text-terracotta">
                  C
                </span>
                omputer Science students dedicate thousands of hours to mastering
                compilers, neural networks, and algorithmic efficiency. Yet the
                most consequential information-processing system exists entirely
                outside the machine: the human mind. Etymologically rooted in the
                Latin <em>persona</em>{' '}
                <CitationLink id="allport-1937" label="(Allport, 1937)" />,
                personality is not a static list of traits—it is the dynamic
                organization of psychophysical systems governing unique
                adjustment to the environment.
              </p>
              <p>
                Through the Cognitive-Affective Personality System (CAPS),
                behavior operates via situational &ldquo;if–then&rdquo;
                signatures{' '}
                <CitationLink
                  id="mischel-shoda-1995"
                  label="(Mischel & Shoda, 1995)"
                />
                , while behavioral genetics demonstrates that 40% to 50% of trait
                variance forms our biological &ldquo;hardware&rdquo;{' '}
                <CitationLink
                  id="bouchard-loehlin-2001"
                  label="(Bouchard & Loehlin, 2001)"
                />
                .
              </p>
            </div>

            <div className="space-y-2.5">
              <p>
                The remaining environmental &ldquo;software&rdquo; interacts
                continuously through reciprocal determinism{' '}
                <CitationLink id="bandura-1986" label="(Bandura, 1986)" />. Today,
                artificial intelligence operates as a powerful proxy agent{' '}
                <CitationLink id="bandura-2006" label="(Bandura, 2006)" />. When
                developers delegate complex reasoning via cognitive offloading{' '}
                <CitationLink
                  id="risko-gilbert-2016"
                  label="(Risko & Gilbert, 2016)"
                />
                , over-reliance induces automation complacency and dulls
                metacognitive vigilance{' '}
                <CitationLink
                  id="parasuraman-manzey-2010"
                  label="(Parasuraman & Manzey, 2010)"
                />
                .
              </p>

              <PullQuote
                quote="Personality is not a static, hardcoded script; it is a continuously updating operating system."
                attribution="Redefining the Self in Computational Contexts"
              />
            </div>
          </div>
        </div>

        {/* 25-Pt Self-Awareness Primitive Proof */}
        <div className="my-2">
          <ReflectionBox title="Confusing Shipping Fast with Growing: Lessons from 'Vibe Coding' Yormetrics">
            <p>
              If I am being completely honest, my reliance on AI in personal side
              projects—like building <em>Yormetrics</em>, an experimental Next.js
              weather and class-suspension advisor—started from a
              &ldquo;minimax&rdquo; mindset of chasing maximum output with minimum
              friction. When a build broke in a way a prompt window could not
              patch, staring at files I had not manually written exposed how
              quietly automation complacency had dulled my metacognitive
              vigilance.
            </p>
            <p>
              Confronting that gap taught me that you cannot shortcut your way
              into genuine mastery. Reclaiming cognitive autonomy requires
              intentionally choosing friction and auditing the real self through
              structured frameworks{' '}
              <CitationLink id="boyatzis-2006" label="(Boyatzis, 2006)" />.
            </p>
          </ReflectionBox>
        </div>

        {/* 20-Pt Actionable Growth Horizon Primitive Proof */}
        <HorizonStrip
          shortTerm="Audit daily AI cognitive offloading using screen-time and code-review metrics; restrict LLM boilerplate generation during deep-learning sessions."
          longTerm="Cultivate an ethically resilient engineering identity capable of wielding AI tools without surrendering architectural intuition or cognitive agency."
        />
      </div>
    </MagazinePage>
  );
};