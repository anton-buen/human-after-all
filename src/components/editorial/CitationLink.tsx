import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink } from 'lucide-react';
import { CITATIONS } from '../../data/citations';

interface CitationLinkProps {
  id: string;
  label?: string;
}

interface PopoverPosition {
  left: number;
  maxWidth: number;
  top: number;
  below: boolean;
}

export const CitationLink: React.FC<CitationLinkProps> = ({ id, label }) => {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<PopoverPosition | null>(null);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const entry = CITATIONS[id];
  const displayText = label ?? `(${entry?.shortLabel ?? id})`;

  const updatePosition = useCallback(() => {
    const trigger = triggerBtnRef.current;
    const page = trigger?.closest('.magazine-page');
    if (!trigger || !page) return;

    const triggerRect = trigger.getBoundingClientRect();
    const pageRect = page.getBoundingClientRect();
    const popoverWidth = Math.min(
      popoverRef.current?.getBoundingClientRect().width ?? 288,
      window.innerWidth - 24,
      Math.max(0, pageRect.width - 28)
    );
    const centeredLeft =
      triggerRect.left + triggerRect.width / 2 - popoverWidth / 2;
    const minLeft = Math.max(12, pageRect.left + 14);
    const maxLeft = Math.min(
      window.innerWidth - popoverWidth - 12,
      pageRect.right - popoverWidth - 14
    );
    const below =
      triggerRect.top - pageRect.top < 165 || triggerRect.top < 175;

    setPosition({
      left: Math.max(minLeft, Math.min(centeredLeft, maxLeft)),
      maxWidth: popoverWidth,
      top: below ? triggerRect.bottom + 8 : triggerRect.top - 8,
      below,
    });
  }, []);

  useLayoutEffect(() => {
    if (!open) {
      setPosition(null);
      return;
    }

    updatePosition();
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        wrapperRef.current?.contains(target) ||
        popoverRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (!entry) {
    return <span>{displayText}</span>;
  }

  return (
    <span ref={wrapperRef} className="relative inline-block print:inline">
      <button
        ref={triggerBtnRef}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="cursor-pointer border-b border-dotted border-terracotta font-medium text-mahogany transition hover:bg-terracotta/15 print:hidden"
        title="Click to view APA 7th citation"
      >
        {displayText}
      </button>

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

      {open &&
        createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-label={`APA citation for ${entry.shortLabel}`}
            className="fixed z-[100] w-72 max-w-[calc(100vw-1.5rem)] rounded-md border border-terracotta/50 bg-mahogany p-2.5 text-left font-sans text-[10.5px] leading-snug text-cream shadow-2xl print:hidden"
            style={{
              left: position?.left ?? -10000,
              maxWidth: position?.maxWidth,
              top: position?.top ?? -10000,
              transform: position?.below ? undefined : 'translateY(-100%)',
            }}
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
          </div>,
          document.body
        )}
    </span>
  );
};
