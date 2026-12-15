import React from 'react';

interface PullQuoteProps {
  quote: string;
  attribution?: string;
}

export const PullQuote: React.FC<PullQuoteProps> = ({ quote, attribution }) => {
  return (
    <blockquote className="my-2.5 border-l-[3px] border-terracotta bg-white/55 py-2 pl-3.5 pr-3">
      <p className="font-display text-[12.5px] italic leading-[1.48] text-mahogany">
        &ldquo;{quote}&rdquo;
      </p>
      {attribution && (
        <footer className="mt-1 font-sans text-[9.5px] font-medium uppercase tracking-[0.14em] text-mahogany/70">
          — {attribution}
        </footer>
      )}
    </blockquote>
  );
};