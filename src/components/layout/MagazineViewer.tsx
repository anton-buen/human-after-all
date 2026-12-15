import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileText,
  List,
  Printer,
  X,
} from 'lucide-react';
import { MagazinePageSpec } from '../../types/magazine';

interface MagazineViewerProps {
  pages: MagazinePageSpec[];
  totalPlannedPages?: number;
}

const PAGE_WIDTH_PX = 816; // 8.5in at 96dpi
const PAGE_HEIGHT_PX = 1056; // 11in at 96dpi

export const MagazineViewer: React.FC<MagazineViewerProps> = ({
  pages,
  totalPlannedPages = 35,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [spreadMode, setSpreadMode] = useState<'single' | 'spread'>('spread');
  const [tocOpen, setTocOpen] = useState(false);
  const [pageInput, setPageInput] = useState('1');
  const [scale, setScale] = useState(0.75);

  // Auto-switch small viewports to single-page mode
  useEffect(() => {
    if (window.innerWidth < 1100) {
      setSpreadMode('single');
    }
  }, []);

  // Determine which page indices are visible in the current spread
  const visibleIndices = useMemo(() => {
    if (spreadMode === 'single' || pages.length <= 1) {
      return [currentIndex];
    }
    // Authentic magazine spread: Page 1 (index 0) sits solo as Front Cover;
    // then pairs (1,2), (3,4), etc. (For a 2-page proof, pair (0,1) side-by-side so both proofs show together!)
    if (pages.length === 2) {
      return [0, 1];
    }
    if (currentIndex === 0) {
      return [0];
    }
    const leftIndex = currentIndex % 2 === 1 ? currentIndex : currentIndex - 1;
    const rightIndex = leftIndex + 1;
    return rightIndex < pages.length ? [leftIndex, rightIndex] : [leftIndex];
  }, [currentIndex, pages.length, spreadMode]);

  // Responsive viewport scaling so pages never clip on laptop screens
  const recomputeScale = useCallback(() => {
    const horizontalPadding = 64;
    const verticalChrome = 112;
    const availW = Math.max(320, window.innerWidth - horizontalPadding);
    const availH = Math.max(320, window.innerHeight - verticalChrome);

    const activeCount = visibleIndices.length;
    const targetW = activeCount === 2 ? PAGE_WIDTH_PX * 2 + 16 : PAGE_WIDTH_PX;
    const targetH = PAGE_HEIGHT_PX;

    const nextScale = Math.min(availW / targetW, availH / targetH, 1.05);
    setScale(Number(Math.max(0.32, nextScale).toFixed(3)));
  }, [visibleIndices.length]);

  useEffect(() => {
    recomputeScale();
    window.addEventListener('resize', recomputeScale);
    return () => window.removeEventListener('resize', recomputeScale);
  }, [recomputeScale]);

  const navigateToPageNumber = useCallback(
    (targetPageNumber: number) => {
      const idx = pages.findIndex((p) => p.pageNumber === targetPageNumber);
      if (idx !== -1) {
        setCurrentIndex(idx);
        setPageInput(String(pages[idx].pageNumber));
        setTocOpen(false);
      }
    },
    [pages]
  );

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => {
      if (prev <= 0) return 0;
      if (spreadMode === 'single' || pages.length === 2) return prev - 1;
      if (prev <= 2) return 0;
      const step = prev % 2 === 1 ? 2 : 1;
      return Math.max(0, prev - step);
    });
  }, [pages.length, spreadMode]);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => {
      const maxIdx = pages.length - 1;
      if (prev >= maxIdx) return maxIdx;
      if (spreadMode === 'single') return prev + 1;
      if (pages.length === 2) return maxIdx;
      if (prev === 0) return 1;
      const leftIdx = prev % 2 === 1 ? prev : prev - 1;
      return Math.min(maxIdx, leftIdx + 2);
    });
  }, [pages.length, spreadMode]);

  useEffect(() => {
    setPageInput(String(pages[currentIndex]?.pageNumber ?? 1));
  }, [currentIndex, pages]);

  // Left/Right keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'Escape') setTocOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  const progressPercent =
    pages.length <= 1
      ? 100
      : ((Math.max(...visibleIndices) + 1) / pages.length) * 100;

  const stageWidth =
    (visibleIndices.length === 2 ? PAGE_WIDTH_PX * 2 + 16 : PAGE_WIDTH_PX) * scale;
  const stageHeight = PAGE_HEIGHT_PX * scale;

  const atStart = visibleIndices[0] === 0;
  const atEnd = visibleIndices[visibleIndices.length - 1] >= pages.length - 1;

  return (
    <div className="viewer-root relative flex min-h-screen w-full flex-col items-center justify-between bg-desk text-cream selection:bg-terracotta/30">
      {/* Top Issue Reading Progress Bar (Screen Only) */}
      <div className="fixed left-0 right-0 top-0 z-40 h-1 bg-mahogany/50 print:hidden">
        <div
          className="h-full bg-terracotta transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Top Info Ribbon (Screen Only) */}
      <div className="z-30 flex w-full max-w-6xl items-center justify-between px-5 pb-1 pt-3 font-sans text-xs text-cream/70 print:hidden">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-2 w-2 rounded-full bg-terracotta" />
          <span className="font-semibold tracking-wider text-cream uppercase">
            Human After All
          </span>
          <span className="hidden text-cream/40 sm:inline">|</span>
          <span className="hidden text-cream/60 sm:inline">
            UST College of Science • 3CSC Digital Edition
          </span>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-cream/60">
          <span>
            Loaded: <strong className="text-cream">{pages.length}</strong> /{' '}
            {totalPlannedPages} planned pages
          </span>
        </div>
      </div>

      {/* Scaled Flipbook Desk Stage (All pages stay mounted so state carries into Print!) */}
      <main className="viewer-stage flex flex-1 w-full items-center justify-center overflow-hidden py-2">
        <div
          className=" flex items-center justify-center print:!h-auto print:!w-auto"
          style={{
            width: `${stageWidth}px`,
            height: `${stageHeight}px`,
          }}
        >
          <div
            className="scale-stage flex items-center justify-center gap-4"
            style={{ '--stage-scale': scale } as React.CSSProperties}
          >
            {pages.map((spec, idx) => {
              const isVisible = visibleIndices.includes(idx);
              return (
                <div
                  key={spec.id}
                  className={`magazine-page-wrapper ${
                    isVisible ? '' : 'is-inactive-page'
                  }`}
                >
                  {spec.render(navigateToPageNumber)}
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Floating Bottom Control Dock (Screen Only) */}
      <nav
        aria-label="Magazine controls"
        className="z-40 mb-3 flex flex-wrap items-center justify-center gap-2 rounded-full border border-cream/15 bg-[#261D1C]/95 px-3.5 py-2 font-sans text-xs text-cream shadow-2xl backdrop-blur-md print:hidden"
      >
        <button
          type="button"
          onClick={() => setTocOpen(true)}
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium text-cream/90 transition hover:bg-cream/10"
          title="Open Table of Contents"
        >
          <List className="h-3.5 w-3.5 text-terracotta" />
          <span>Contents</span>
        </button>

        <div className="h-4 w-px bg-cream/15" />

        <button
          type="button"
          onClick={goPrev}
          disabled={atStart}
          className="flex items-center gap-1 rounded-full px-2.5 py-1.5 transition hover:bg-cream/10 disabled:opacity-35"
          title="Previous Page (Left Arrow)"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Prev</span>
        </button>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const num = parseInt(pageInput, 10);
            if (!Number.isNaN(num)) navigateToPageNumber(num);
          }}
          className="flex items-center gap-1.5 px-1"
        >
          <span className="text-[11px] text-cream/60">Page</span>
          <input
            type="text"
            inputMode="numeric"
            value={pageInput}
            onChange={(e) => setPageInput(e.target.value)}
            aria-label="Jump to page number"
            className="w-9 rounded bg-desk/90 px-1.5 py-0.5 text-center text-xs font-semibold text-cream ring-1 ring-cream/20 focus:outline-none focus:ring-terracotta"
          />
          <span className="text-[11px] text-cream/60">of {pages.length}</span>
        </form>

        <button
          type="button"
          onClick={goNext}
          disabled={atEnd}
          className="flex items-center gap-1 rounded-full px-2.5 py-1.5 transition hover:bg-cream/10 disabled:opacity-35"
          title="Next Page (Right Arrow)"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="h-4 w-4" />
        </button>

        <div className="h-4 w-px bg-cream/15" />

        <button
          type="button"
          onClick={() =>
            setSpreadMode((m) => (m === 'spread' ? 'single' : 'spread'))
          }
          className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 font-medium text-cream/90 transition hover:bg-cream/10 md:flex"
          title="Toggle Single Page vs. Two-Page Spread"
        >
          {spreadMode === 'spread' ? (
            <>
              <FileText className="h-3.5 w-3.5 text-terracotta" />
              <span>Single View</span>
            </>
          ) : (
            <>
              <BookOpen className="h-3.5 w-3.5 text-terracotta" />
              <span>Spread View</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="flex items-center gap-1.5 rounded-full bg-terracotta px-3.5 py-1.5 font-semibold text-white shadow-sm transition hover:bg-terracotta/90"
          title="Save as Vector PDF (Enable Background Graphics in Chrome Print)"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>Print / Export PDF</span>
        </button>
      </nav>

      {/* Table of Contents Slide-Over Drawer (Screen Only) */}
      {tocOpen && (
        <div className="fixed inset-0 z-50 flex justify-start bg-black/60 backdrop-blur-xs print:hidden">
          <aside className="flex h-full w-full max-w-md flex-col border-r border-cream/15 bg-[#231918] p-6 text-cream shadow-2xl">
            <div className="flex items-center justify-between border-b border-cream/15 pb-4">
              <div>
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                  Issue Navigation
                </p>
                <h2 className="mt-0.5 font-display text-lg font-bold text-cream">
                  Table of Contents
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setTocOpen(false)}
                className="rounded-full p-1.5 text-cream/70 hover:bg-cream/10 hover:text-cream"
                aria-label="Close Table of Contents"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex-1 space-y-2 overflow-y-auto pr-1">
              {pages.map((p) => {
                const isCurrent = visibleIndices.includes(
                  pages.findIndex((item) => item.id === p.id)
                );
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => navigateToPageNumber(p.pageNumber)}
                    className={`flex w-full items-start justify-between rounded-lg border px-3.5 py-2.5 text-left transition ${
                      isCurrent
                        ? 'border-terracotta bg-terracotta/15 text-cream'
                        : 'border-cream/10 bg-white/5 text-cream/85 hover:border-cream/25 hover:bg-white/10'
                    }`}
                  >
                    <div>
                      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.15em] text-terracotta">
                        {p.sectionTitle}
                      </p>
                      <p className="mt-0.5 font-display text-sm font-bold">
                        {p.title}
                      </p>
                      {p.author && (
                        <p className="mt-0.5 font-sans text-[11px] text-cream/65">
                          {p.author} {p.role ? `• ${p.role}` : ''}
                        </p>
                      )}
                    </div>
                    <span className="ml-3 rounded bg-mahogany px-2 py-0.5 font-sans text-xs font-semibold text-cream">
                      {String(p.pageNumber).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-lg border border-terracotta/30 bg-mahogany/50 p-3 font-sans text-[11px] leading-relaxed text-cream/80">
              <strong className="text-terracotta">PDF Export Tip:</strong> Click{' '}
              <em>Print / Export PDF</em>, select <strong>Save as PDF</strong>,
              Paper Size <strong>Letter</strong>, Margins <strong>None</strong>,
              and check <strong>Background graphics</strong>.
            </div>
          </aside>
          <div className="flex-1" onClick={() => setTocOpen(false)} />
        </div>
      )}
    </div>
  );
};