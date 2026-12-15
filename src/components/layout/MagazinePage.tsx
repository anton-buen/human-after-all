import React, { useEffect, useRef, useState } from 'react';

interface MagazinePageProps {
  pageNumber: number;
  totalPlannedPages?: number;
  sectionTitle: string;
  footerLeft?: string;
  variant?: 'cream' | 'mahogany-bleed';
  hideChrome?: boolean;
  children: React.ReactNode;
}

export const MagazinePage: React.FC<MagazinePageProps> = ({
  pageNumber,
  totalPlannedPages = 35,
  sectionTitle,
  footerLeft = 'UST College of Science • BS Computer Science 3CSC',
  variant = 'cream',
  hideChrome = false,
  children,
}) => {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [overflowPx, setOverflowPx] = useState<number>(0);

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const el = bodyRef.current;
    if (!el) return;

    const checkOverflow = () => {
      const diff = Math.ceil(el.scrollHeight - el.clientHeight);
      setOverflowPx(diff > 2 ? diff : 0);
    };

    checkOverflow();
    const observer = new ResizeObserver(checkOverflow);
    observer.observe(el);
    return () => observer.disconnect();
  }, [children]);

  const formattedPage = String(pageNumber).padStart(2, '0');
  const formattedTotal = String(totalPlannedPages).padStart(2, '0');
  const isBleed = variant === 'mahogany-bleed';

  return (
    <article
      data-page={pageNumber}
      className={`magazine-page relative select-text overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)] ${
        isBleed ? 'bg-mahogany text-cream' : 'bg-cream text-charcoal'
      }`}
      style={{
        width: '8.5in',
        height: '11in',
      }}
    >
      {/* Subtle Paper Grain on Cream Editorial Pages (Screen Only for Pure Vector Print) */}
      {!isBleed && (
        <div
          aria-hidden="true"
          className="paper-grain pointer-events-none absolute inset-0 z-0 print:hidden"
        />
      )}

      {/* Dev-Mode Overflow Safety Badge */}
      {import.meta.env.DEV && overflowPx > 0 && (
        <div className="pointer-events-none absolute right-3 top-3 z-50 rounded bg-red-700 px-2.5 py-1 font-sans text-[11px] font-semibold tracking-wide text-white shadow-md print:hidden">
          OVERFLOW +{overflowPx}px (P.{formattedPage})
        </div>
      )}

      {isBleed || hideChrome ? (
        <div ref={bodyRef} className="relative z-10 h-full w-full overflow-hidden">
          {children}
        </div>
      ) : (
        <div
          className="relative z-10 flex h-full w-full flex-col"
          style={{ padding: '0.52in 0.55in 0.48in 0.55in' }}
        >
          {/* Running Header */}
          <header className="mb-3.5 flex shrink-0 items-center justify-between border-b border-mahogany/20 pb-2 font-sans text-[9.5px] uppercase tracking-[0.18em] text-mahogany/80">
            <span className="font-semibold text-mahogany">Human After All</span>
            <span className="text-terracotta font-semibold">{sectionTitle}</span>
          </header>

          {/* Main Safe Content Area */}
          <div ref={bodyRef} className="relative flex-1 overflow-hidden">
            {children}
          </div>

          {/* Running Footer */}
          <footer className="mt-3.5 flex shrink-0 items-center justify-between border-t border-mahogany/20 pt-2 font-sans text-[9.5px] tracking-[0.12em] text-mahogany/75">
            <span className="uppercase">{footerLeft}</span>
            <span className="font-semibold text-mahogany">
              {formattedPage}{' '}
              <span className="font-normal text-mahogany/45">/ {formattedTotal}</span>
            </span>
          </footer>
        </div>
      )}
    </article>
  );
};