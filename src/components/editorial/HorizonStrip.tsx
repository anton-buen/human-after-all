import React from 'react';

interface HorizonStripProps {
  shortTerm: string;
  longTerm: string;
  shortLabel?: string;
  longLabel?: string;
}

export const HorizonStrip: React.FC<HorizonStripProps> = ({
  shortTerm,
  longTerm,
  shortLabel = 'Short-Term Horizon (This Week)',
  longLabel = 'Long-Term Horizon (Degree & Tech Career)',
}) => {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-md border border-mahogany/25 bg-white/80 font-sans">
      <div className="border-r border-mahogany/15 p-2.5">
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-terracotta" />
          <span className="text-[8.5px] font-bold uppercase tracking-[0.15em] text-terracotta">
            {shortLabel}
          </span>
        </div>
        <p className="mt-1 font-body text-[10.5px] leading-[1.42] text-charcoal">
          {shortTerm}
        </p>
      </div>

      <div className="bg-mahogany/[0.04] p-2.5">
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-mahogany" />
          <span className="text-[8.5px] font-bold uppercase tracking-[0.15em] text-mahogany">
            {longLabel}
          </span>
        </div>
        <p className="mt-1 font-body text-[10.5px] leading-[1.42] text-charcoal">
          {longTerm}
        </p>
      </div>
    </div>
  );
};