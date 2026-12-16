import React, { useState } from 'react';
import { ExternalLink, Gamepad2, QrCode, RefreshCw } from 'lucide-react';
import { MagazinePage } from '../../components/layout/MagazinePage';
import { CitationLink } from '../../components/editorial/CitationLink';
import {
  GAME_GITHUB_URL,
  getMemberGithubUrl,
} from '../../data/frontMatterData';

export const GAME_VERCEL_URL =
  'https://connections-perdev.vercel.app/connections.html';

const PRINT_PUZZLE_WORDS = [
  ['Bias', 'Empathy', 'Hidden', 'Extraversion'],
  ['Open', 'Privacy', 'Openness', 'Regulation'],
  ['Blind', 'Motivation', 'Agreeableness', 'Transparency'],
  ['Self-Awareness', 'Unknown', 'Accountability', 'Conscientiousness'],
];

const GameQrBadge: React.FC<{ sizeClass?: string }> = ({
  sizeClass = 'h-16 w-16',
}) => {
  const [attempt, setAttempt] = useState<'png' | 'jpg' | 'fallback'>('png');

  if (attempt === 'fallback') {
    return (
      <div
        className={`flex ${sizeClass} shrink-0 flex-col items-center justify-center rounded border border-mahogany/25 bg-white p-1.5 text-center`}
      >
        <QrCode className="h-7 w-7 text-mahogany" />
        <span className="mt-0.5 font-sans text-[7px] font-bold uppercase tracking-wider text-terracotta">
          Live Link
        </span>
      </div>
    );
  }

  return (
    <img
      src={`/images/game-qr.${attempt}`}
      alt="QR Code to launch Self & System interactive Connections puzzle"
      onError={() =>
        setAttempt((prev) => (prev === 'png' ? 'jpg' : 'fallback'))
      }
      className={`${sizeClass} shrink-0 rounded border border-mahogany/20 bg-white object-contain p-1`}
    />
  );
};

export const GamePage: React.FC = () => {
  const [iframeKey, setIframeKey] = useState<number>(0);
  const dwayneGithubUrl = getMemberGithubUrl('Dwayne Anthony E. Ilano');
  const andreiGithubUrl = getMemberGithubUrl('Andrei Jonathan E. Cupalao');

  return (
    <MagazinePage
      pageNumber={32}
      sectionTitle="Interactive Feature • Synthesis Challenge"
      footerLeft="Designed by Dwayne Anthony E. Ilano & Andrei Jonathan E. Cupalao"
    >
      <div className="flex h-full flex-col gap-3 pb-7">
        {/* Compact Feature Header */}
        <header className="border-b border-mahogany/20 pb-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-sm bg-mahogany px-2 py-0.5 font-sans text-[8.5px] font-semibold uppercase tracking-[0.18em] text-cream">
              <Gamepad2 className="h-3 w-3 text-terracotta" />
              Interactive Synthesis Puzzle
            </span>
            <span className="font-sans text-[9px] font-semibold text-mahogany/75">
              By{' '}
              <strong>
                <a
                  href={dwayneGithubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-terracotta hover:underline underline-offset-2"
                >
                  Dwayne Anthony E. Ilano
                </a>
              </strong>{' '}
              &amp;{' '}
              <strong>
                <a
                  href={andreiGithubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-terracotta hover:underline underline-offset-2"
                >
                  Andrei Jonathan E. Cupalao
                </a>
              </strong>
            </span>
          </div>
          <div className="mt-1.5 flex items-baseline justify-between gap-4">
            <h1 className="font-display text-[22px] font-bold leading-tight text-mahogany">
              Self &amp; System: The Connections Challenge
            </h1>
            <div className="inline-flex shrink-0 items-center gap-2 print:hidden">
              <a
                href={GAME_VERCEL_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1 font-sans text-[9.5px] font-bold text-terracotta underline decoration-dotted underline-offset-2 hover:text-mahogany"
              >
                <span>Open Fullscreen Game</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={GAME_GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1 font-sans text-[9.5px] font-bold text-terracotta underline decoration-dotted underline-offset-2 hover:text-mahogany"
              >
                <span>GitHub Repo</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </header>

        {/* Frameworks at a Glance Decoder Box (Bridges Proposal Objectives to Game) */}
        <div className="grid grid-cols-12 gap-2.5 rounded-md border border-mahogany/20 bg-[#F6EFE6] p-2.5">
          <div className="col-span-5 rounded border border-mahogany/15 bg-white/90 p-2.5">
            <span className="font-sans text-[8px] font-bold uppercase tracking-wider text-terracotta">
              Framework Decoder 01 • Interpersonal Awareness
            </span>
            <h2 className="mt-0.5 font-display text-[11px] font-bold text-mahogany">
              The Johari Window{' '}
              <CitationLink
                id="luft-ingham-1955"
                label="(Luft & Ingham, 1955)"
              />
            </h2>
            <p className="mt-0.5 font-body text-[9.3px] leading-[1.4] text-charcoal">
              Maps self-awareness across four quadrants—<strong>Open</strong>{' '}
              (known to self &amp; peers), <strong>Blind</strong> (seen by peers
              only), <strong>Hidden</strong> (private to self), and{' '}
              <strong>Unknown</strong>—guiding CS teams to widen trust via
              feedback and disclosure.
            </p>
          </div>

          <div className="col-span-5 rounded border border-mahogany/15 bg-white/90 p-2.5">
            <span className="font-sans text-[8px] font-bold uppercase tracking-wider text-terracotta">
              Framework Decoder 02 • Affective Leadership
            </span>
            <h2 className="mt-0.5 font-display text-[11px] font-bold text-mahogany">
              Emotional Intelligence{' '}
              <CitationLink id="goleman-1995" label="(Goleman, 1995)" />
            </h2>
            <p className="mt-0.5 font-body text-[9.3px] leading-[1.4] text-charcoal">
              Pairs technical IQ with four core capacities—
              <strong>Self-Awareness</strong>, <strong>Regulation</strong>,{' '}
              <strong>Motivation</strong>, and <strong>Empathy</strong>—so
              engineers navigate pressure and code reviews constructively.
            </p>
          </div>

          <div className="col-span-2 flex flex-col justify-center rounded border border-terracotta/45 bg-mahogany p-2 text-cream">
            <span className="font-sans text-[7.8px] font-bold uppercase tracking-wider text-terracotta">
              Decoy Alert
            </span>
            <p className="mt-0.5 font-body text-[8.8px] leading-snug text-cream/95">
              Watch out for <em>&ldquo;Open&rdquo;</em> vs.{' '}
              <em>&ldquo;Openness&rdquo;</em> across Big Five &amp; AI Ethics!
            </p>
          </div>
        </div>

        {/* SCREEN VIEW: Live Embedded Vercel Game Arena */}
        <div className="flex flex-1 flex-col overflow-hidden rounded-md border border-mahogany/30 bg-white shadow-xs print:hidden">
          <div className="flex items-center justify-between border-b border-mahogany/15 bg-mahogany px-3 py-1.5 font-sans text-[9px] text-cream">
            <span className="truncate text-cream/85">
              Live Interactive Embed •{' '}
              <strong className="text-terracotta">{GAME_VERCEL_URL}</strong>
            </span>
            <button
              type="button"
              onClick={() => setIframeKey((k) => k + 1)}
              className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-0.5 text-[8.5px] font-semibold text-cream transition hover:bg-terracotta"
            >
              <RefreshCw className="h-2.5 w-2.5" />
              <span>Reload</span>
            </button>
          </div>

          <iframe
            key={iframeKey}
            src={GAME_VERCEL_URL}
            title="Self & System Interactive Connections Game"
            className="h-full min-h-[485px] w-full flex-1 border-0 bg-[#FAF6F0]"
            loading="lazy"
          />
        </div>

        {/* Screen Footer Strip with Mobile QR & Direct URL */}
        <div className="flex items-center justify-between gap-3 rounded-md border border-mahogany/20 bg-white/85 px-3 py-2 print:hidden">
          <div className="flex items-center gap-2.5">
            <GameQrBadge sizeClass="h-11 w-11" />
            <div>
              <p className="font-sans text-[8.8px] font-bold uppercase tracking-wider text-mahogany">
                Play on Mobile or External Browser
              </p>
              <p className="font-body text-[9.5px] text-charcoal/85">
                Group 16 terms into 4 hidden psychological &amp; ethical
                systems before exhausting 4 mistakes.
              </p>
            </div>
          </div>
          <a
            href={GAME_VERCEL_URL}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded bg-terracotta px-3 py-1.5 font-sans text-[9px] font-bold uppercase tracking-wider text-white hover:bg-mahogany"
          >
            Launch Tab ↗
          </a>
        </div>

        {/* PRINT / PDF VIEW: High-Resolution Playable 4x4 Grid + QR Code + Upside-Down Key */}
        <div className="hidden flex-1 flex-col justify-between rounded-md border border-mahogany/30 bg-white/95 p-4 print:flex">
          <div className="flex items-center justify-between gap-4 rounded-md border border-terracotta/45 bg-[#F6EFE6] p-3">
            <div className="space-y-1">
              <span className="font-sans text-[8.5px] font-bold uppercase tracking-[0.16em] text-terracotta">
                Play the Live Digital Version Online
              </span>
              <h3 className="font-display text-[13px] font-bold text-mahogany">
                Scan the QR Code or Click the Live Vercel Link
              </h3>
              <div className="flex items-center gap-1.5 whitespace-nowrap font-sans text-[10px] font-semibold text-mahogany">
                <a href={GAME_VERCEL_URL} className="underline">
                  {GAME_VERCEL_URL}
                </a>
                <span>• Source:</span>
                <a href={GAME_GITHUB_URL} className="underline">
                  github.com/dwun03/connections-perdev
                </a>
              </div>
            </div>
            <GameQrBadge sizeClass="h-20 w-20" />
          </div>

          <div>
            <p className="mb-2 text-center font-sans text-[9px] font-bold uppercase tracking-[0.16em] text-mahogany">
              Print Playable Grid • Find Four Groups of Four Connected Concepts
            </p>
            <div className="grid grid-cols-4 gap-2.5">
              {PRINT_PUZZLE_WORDS.flat().map((word) => (
                <div
                  key={word}
                  className="flex h-16 items-center justify-center rounded-md border border-mahogany/25 bg-[#F6EFE6] px-2 text-center font-sans text-[10.5px] font-bold uppercase tracking-wider text-mahogany"
                >
                  {word}
                </div>
              ))}
            </div>
          </div>

          {/* Difficulty Legend + Upside-Down Print Answer Key */}
          <div className="space-y-2 border-t border-mahogany/15 pt-2.5">
            <div className="grid grid-cols-4 gap-2 text-center font-sans text-[8.2px] font-bold uppercase">
              <span className="rounded bg-amber-200/80 py-1 text-mahogany">
                Yellow • Straightforward
              </span>
              <span className="rounded bg-emerald-200/80 py-1 text-mahogany">
                Green • Moderate
              </span>
              <span className="rounded bg-sky-200/80 py-1 text-mahogany">
                Blue • Conceptual
              </span>
              <span className="rounded bg-purple-200/80 py-1 text-mahogany">
                Purple • Decoy Overlap
              </span>
            </div>

            <div className="rotate-180 rounded border border-dashed border-mahogany/25 bg-cream/40 px-3 py-1.5 text-center font-sans text-[7.8px] leading-snug text-mahogany/80">
              <strong>ANSWER KEY (UPSIDE DOWN):</strong>{' '}
              <em>Big Five Traits:</em> Openness, Conscientiousness,
              Extraversion, Agreeableness • <em>Emotional Intelligence:</em>{' '}
              Self-Awareness, Regulation, Motivation, Empathy •{' '}
              <em>Human-Centered AI Ethics:</em> Bias, Privacy, Transparency,
              Accountability • <em>Johari Window:</em> Open, Blind, Hidden,
              Unknown.
            </div>
          </div>
        </div>
      </div>
    </MagazinePage>
  );
};