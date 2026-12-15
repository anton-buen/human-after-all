import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Disc3,
  ExternalLink,
  FileText,
  List,
  Music,
  Pause,
  Play,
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

const SPOTIFY_PLAYLIST_URL =
  'https://open.spotify.com/playlist/0mgTCInsvHTpGmT0BqD115?si=lSMeNfaLThehMrmOkJZICQ';
const SPOTIFY_EMBED_SRC =
  'https://open.spotify.com/embed/playlist/0mgTCInsvHTpGmT0BqD115?utm_source=generator&theme=0';

export const MagazineViewer: React.FC<MagazineViewerProps> = ({
  pages,
  totalPlannedPages = 35,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [spreadMode, setSpreadMode] = useState<'single' | 'spread'>('spread');
  const [tocOpen, setTocOpen] = useState(false);
  const [musicOpen, setMusicOpen] = useState(false);
  const [isVinylSpinning, setIsVinylSpinning] = useState(true);
  const [vinylImgFailed, setVinylImgFailed] = useState(false);
  const [catMediaFailed, setCatMediaFailed] = useState(false);
  const [turnAnim, setTurnAnim] = useState<{
    dir: 'next' | 'prev';
    key: number;
  } | null>(null);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [pageInput, setPageInput] = useState('1');
  const [scale, setScale] = useState(0.75);

  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const pendingIndexRef = useRef<number | null>(null);
  const swapTimerRef = useRef<number | null>(null);
  const clearTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (window.innerWidth < 1100) {
      setSpreadMode('single');
    }
    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      if (clearTimerRef.current) window.clearTimeout(clearTimerRef.current);
    };
  }, []);

  const visibleIndices = useMemo(() => {
    if (spreadMode === 'single' || pages.length <= 1) {
      return [currentIndex];
    }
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

  // Midpoint-synced 3D page flip: swaps spread right as the turning sheet passes 90deg vertical
  const commitNavigation = useCallback(
    (computeNextIndex: (baseIdx: number) => number, dir: 'next' | 'prev') => {
      const base = pendingIndexRef.current ?? currentIndex;
      const targetIdx = computeNextIndex(base);
      if (targetIdx === base) return;

      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      if (clearTimerRef.current) window.clearTimeout(clearTimerRef.current);

      if (pendingIndexRef.current !== null) {
        setCurrentIndex(pendingIndexRef.current);
      }

      pendingIndexRef.current = targetIdx;
      setTurnAnim({ dir, key: Date.now() });

      swapTimerRef.current = window.setTimeout(() => {
        setCurrentIndex(targetIdx);
        pendingIndexRef.current = null;
      }, 190);

      clearTimerRef.current = window.setTimeout(() => {
        setTurnAnim(null);
      }, 560);
    },
    [currentIndex]
  );

  const navigateToPageNumber = useCallback(
    (targetPageNumber: number) => {
      const idx = pages.findIndex((p) => p.pageNumber === targetPageNumber);
      if (idx !== -1) {
        const base = pendingIndexRef.current ?? currentIndex;
        setTocOpen(false);
        commitNavigation(() => idx, idx >= base ? 'next' : 'prev');
      }
    },
    [commitNavigation, currentIndex, pages]
  );

  const goPrev = useCallback(() => {
    commitNavigation((prev) => {
      if (prev <= 0) return 0;
      if (spreadMode === 'single' || pages.length === 2) return prev - 1;
      if (prev <= 2) return 0;
      const step = prev % 2 === 1 ? 2 : 1;
      return Math.max(0, prev - step);
    }, 'prev');
  }, [commitNavigation, pages.length, spreadMode]);

  const goNext = useCallback(() => {
    commitNavigation((prev) => {
      const maxIdx = pages.length - 1;
      if (prev >= maxIdx) return maxIdx;
      if (spreadMode === 'single') return prev + 1;
      if (pages.length === 2) return maxIdx;
      if (prev === 0) return 1;
      const leftIdx = prev % 2 === 1 ? prev : prev - 1;
      return Math.min(maxIdx, leftIdx + 2);
    }, 'next');
  }, [commitNavigation, pages.length, spreadMode]);

  useEffect(() => {
    setPageInput(String(pages[currentIndex]?.pageNumber ?? 1));
  }, [currentIndex, pages]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'Escape') {
        setTocOpen(false);
        setMusicOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  // Interactive Mouse / Touch Swipe Handlers (skips interactive page controls)
  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (
      target.closest(
        'button, a, input, textarea, select, iframe, label, [role="dialog"]'
      )
    ) {
      swipeStartRef.current = null;
      return;
    }
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    if (Math.abs(dx) > Math.abs(dy)) {
      setDragOffsetPx(Math.max(-36, Math.min(36, dx * 0.18)));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;
    setDragOffsetPx(0);

    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handlePointerCancel = () => {
    swipeStartRef.current = null;
    setDragOffsetPx(0);
  };

  const progressPercent =
    pages.length <= 1
      ? 100
      : ((Math.max(...visibleIndices) + 1) / pages.length) * 100;

  const isTwoUp = visibleIndices.length === 2;
  const stageWidth =
    (isTwoUp ? PAGE_WIDTH_PX * 2 + 16 : PAGE_WIDTH_PX) * scale;
  const stageHeight = PAGE_HEIGHT_PX * scale;

  const atStart = visibleIndices[0] === 0;
  const atEnd = visibleIndices[visibleIndices.length - 1] >= pages.length - 1;

  return (
    <div className="viewer-root relative flex min-h-screen w-full flex-col items-center justify-between overflow-x-clip bg-desk text-cream selection:bg-terracotta/30">
      {/* Subtle Darkened Spinning Vinyl Record Backdrop (Off-Centered Right, Screen Only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 right-[-230px] z-0 flex items-center justify-center select-none print:hidden"
      >
        <div className="relative flex h-[660px] w-[660px] items-center justify-center opacity-[0.22] transition-opacity duration-500">
          {/* Rotating Vinyl Disc Layer */}
          <div
            className="h-full w-full"
            style={{
              animation: 'vinylSpinSlow 26s linear infinite',
              animationPlayState: isVinylSpinning ? 'running' : 'paused',
            }}
          >
            {!vinylImgFailed ? (
              <img
                src="/images/vinyl-record.png"
                alt=""
                onError={() => setVinylImgFailed(true)}
                className="h-full w-full object-contain brightness-[0.72] contrast-95 saturate-75 drop-shadow-[0_0_70px_rgba(0,0,0,0.95)]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-full border border-cream/15 bg-[#120E0D] shadow-2xl">
                <div className="h-[82%] w-[82%] rounded-full border border-cream/10" />
                <div className="absolute h-[64%] w-[64%] rounded-full border border-terracotta/20" />
                <div className="absolute h-[46%] w-[46%] rounded-full border border-cream/10" />
              </div>
            )}
          </div>

          {/* Stationary Upright Center Label (Cat GIF stays right-side-up while disc spins) */}
          {!catMediaFailed && (
            <div className="absolute flex h-[196px] w-[196px] items-center justify-center overflow-hidden rounded-full border-4 border-[#161110]/90 shadow-inner">
              <img
                src="/images/cat-music.gif"
                alt=""
                onError={() => setCatMediaFailed(true)}
                className="h-full w-full object-cover brightness-75 saturate-75"
              />
              <span className="absolute h-4 w-4 rounded-full bg-desk ring-2 ring-mahogany/70" />
            </div>
          )}

          {/* Soft Radial Edge Vignette so the record melts into #1A1716 */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(26,23,22,0) 42%, rgba(26,23,22,0.82) 100%)',
            }}
          />
        </div>
      </div>

      {/* Top Reading Progress Bar (Screen Only) */}
      <div className="fixed left-0 right-0 top-0 z-40 h-1 bg-mahogany/50 print:hidden">
        <div
          className="h-full bg-terracotta transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Top Info Ribbon + Soundtrack Toggle (Screen Only) */}
      <div className="z-30 flex w-full max-w-6xl items-center justify-between gap-3 px-5 pb-1 pt-3 font-sans text-xs text-cream/70 print:hidden">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-2 w-2 rounded-full bg-terracotta" />
          <span className="font-semibold uppercase tracking-wider text-cream">
            Human After All
          </span>
          <span className="hidden text-cream/40 sm:inline">|</span>
          <span className="hidden text-cream/60 sm:inline">
            UST College of Science • 3CSC Digital Edition
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMusicOpen((o) => !o)}
            className="inline-flex items-center gap-2 rounded-full border border-terracotta/45 bg-[#261D1C]/90 px-3 py-1 text-[11px] font-medium text-cream transition hover:border-terracotta hover:bg-mahogany/80"
            title="Open Issue Spotify Playlist"
          >
            <Disc3
              className={`h-3.5 w-3.5 text-terracotta ${
                isVinylSpinning ? 'animate-spin' : ''
              }`}
              style={{ animationDuration: '6s' }}
            />
            <span>{musicOpen ? 'Hide Soundtrack' : 'Issue Soundtrack'}</span>
          </button>

          <span className="hidden text-[11px] text-cream/60 md:inline">
            Page{' '}
            <strong className="text-cream">
              {String(pages[currentIndex]?.pageNumber ?? 1).padStart(2, '0')}
            </strong>{' '}
            / {totalPlannedPages}
          </span>
        </div>
      </div>

      {/* Persistent Collapsible Spotify Drawer (Mounted continuously so audio never resets on page flip) */}
      <div
        className={`fixed right-5 top-12 z-40 w-80 max-w-[calc(100vw-2.5rem)] rounded-xl border border-terracotta/40 bg-[#231918]/95 p-3.5 font-sans text-cream shadow-2xl backdrop-blur-md transition-all duration-200 print:hidden ${
          musicOpen
            ? 'visible translate-y-0 opacity-100'
            : 'pointer-events-none invisible -translate-y-2 opacity-0'
        }`}
      >
        <div className="flex items-center justify-between border-b border-cream/15 pb-2">
          <div className="flex items-center gap-1.5">
            <Music className="h-3.5 w-3.5 text-terracotta" />
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta">
              3CSC Reading Soundtrack
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsVinylSpinning((s) => !s)}
              className="inline-flex items-center gap-1 rounded border border-cream/20 px-2 py-0.5 text-[9px] font-semibold text-cream/85 hover:border-terracotta"
              title="Toggle background vinyl rotation"
            >
              {isVinylSpinning ? (
                <>
                  <Pause className="h-2.5 w-2.5 text-terracotta" />
                  <span>Vinyl</span>
                </>
              ) : (
                <>
                  <Play className="h-2.5 w-2.5 text-terracotta" />
                  <span>Vinyl</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMusicOpen(false)}
              aria-label="Close soundtrack drawer"
              className="rounded p-0.5 text-cream/70 hover:bg-cream/10 hover:text-cream"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <iframe
          src={SPOTIFY_EMBED_SRC}
          title="Human After All Spotify Playlist"
          width="100%"
          height="152"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          className="mt-2.5 rounded-lg border-0"
        />

        <div className="mt-2 flex items-center justify-between text-[9.5px] text-cream/65">
          <span>Music keeps playing while you flip pages</span>
          <a
            href={SPOTIFY_PLAYLIST_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-terracotta hover:underline"
          >
            <span>Spotify</span>
            <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>
      </div>

      {/* 3D Book-Spine Flipbook Stage with Swipe Gesture Support */}
      <main
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className="viewer-stage relative z-10 flex w-full flex-1 cursor-grab touch-pan-y items-center justify-center overflow-hidden py-2 active:cursor-grabbing"
      >
        <div
          className="flex items-center justify-center print:!h-auto print:!w-auto"
          style={{
            width: `${stageWidth}px`,
            height: `${stageHeight}px`,
          }}
        >
          <div
            className="scale-stage relative flex items-center justify-center gap-4"
            style={
              {
                '--stage-scale': scale,
                perspective: '2600px',
                transform:
                  dragOffsetPx !== 0
                    ? `scale(${scale}) translateX(${dragOffsetPx}px)`
                    : undefined,
              } as React.CSSProperties
            }
          >
            {/* Center Book-Binding Spine Shadow (Two-Page Spreads Only, Screen Only) */}
            {isTwoUp && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 top-0 left-1/2 z-20 w-10 -translate-x-1/2 print:hidden"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(20,12,11,0.38) 48%, rgba(20,12,11,0.38) 52%, rgba(0,0,0,0) 100%)',
                }}
              />
            )}

            {/* Physical 3D Turning Page Leaf Overlay (Screen Only) */}
            {turnAnim && (
              <div
                key={turnAnim.key}
                aria-hidden="true"
                className={`pointer-events-none absolute top-0 bottom-0 z-30 print:hidden ${
                  isTwoUp
                    ? 'left-[calc(50%+8px)] w-[calc(50%-8px)] origin-left'
                    : 'inset-0 origin-left'
                } ${
                  isTwoUp
                    ? turnAnim.dir === 'next'
                      ? ' flip-leaf-spread-next'
                      : ' flip-leaf-spread-prev'
                    : turnAnim.dir === 'next'
                    ? ' flip-leaf-single-next'
                    : ' flip-leaf-single-prev'
                }`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front Face of Turning Sheet */}
                <div
                  className="absolute inset-0 rounded-r-xs border border-mahogany/20 bg-[#EADDCF] shadow-2xl"
                  style={{
                    backfaceVisibility: 'hidden',
                    backgroundImage:
                      'linear-gradient(90deg, rgba(74,44,42,0.22) 0%, rgba(234,221,207,0.98) 14%, rgba(246,239,230,1) 65%, rgba(74,44,42,0.12) 100%)',
                  }}
                />
                {/* Back Face of Turning Sheet */}
                <div
                  className="absolute inset-0 rounded-l-xs border border-mahogany/20 bg-[#E6D7C7] shadow-2xl"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    backgroundImage:
                      'linear-gradient(270deg, rgba(74,44,42,0.24) 0%, rgba(234,221,207,0.98) 15%, rgba(246,239,230,1) 70%, rgba(74,44,42,0.1) 100%)',
                  }}
                />
              </div>
            )}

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
          title="Previous Page (Left Arrow or Swipe Right)"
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
          title="Next Page (Right Arrow or Swipe Left)"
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