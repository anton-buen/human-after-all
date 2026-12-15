import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { CITATIONS } from '../../data/citations';

interface CitationLinkProps {
  id: string;
  label?: string;
}

export const CitationLink: React.FC<CitationLinkProps> = ({ id, label }) => {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const entry = CITATIONS[id];
  const displayText = label ?? `(${entry?.shortLabel ?? id})`;

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  if (!entry) {
    return <span>{displayText}</span>;
  }

  return (
    <span ref={wrapperRef} className="relative inline-block print:inline">
      {/* Screen Interactive Popover Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="cursor-pointer border-b border-dotted border-terracotta font-medium text-mahogany transition hover:bg-terracotta/15 print:hidden"
        title="Click to view APA 7th citation"
      >
        {displayText}
      </button>

      {/* Clean Inline Text / Hyperlink in Exported PDF */}
      {entry.url ? (
        <a
          href={entry.url}
          target="_blank"
          rel="noreferrer"
          className="hidden text-charcoal no-underline print:inline"
        >
          {displayText}
        </a>
      ) : (
        <span className="hidden text-charcoal print:inline">{displayText}</span>
      )}

      {/* Floating APA 7th Card (Screen Only) */}
      {open && (
        <span
          role="dialog"
          aria-label={`APA citation for ${entry.shortLabel}`}
          className="absolute bottom-full left-1/2 z-50 mb-1.5 block w-72 -translate-x-1/2 rounded-md border border-terracotta/50 bg-mahogany p-2.5 text-left font-sans text-[10.5px] leading-snug text-cream shadow-xl print:hidden"
        >
          <span className="mb-1 block text-[8.5px] font-bold uppercase tracking-[0.16em] text-terracotta">
            APA 7th Reference
          </span>
          <span className="block font-body text-[10.5px] leading-relaxed text-cream/95">
            {entry.fullApa}
          </span>
          {entry.url && (
            <a
              href={entry.url}
              target="_blank"
              rel="noreferrer"
              className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold text-terracotta underline hover:text-cream"
            >
              <span>Open DOI / Source</span>
              <ExternalLink className="h-2.5 w-2.5" />
            </a>
          )}
        </span>
      )}
    </span>
  );
};