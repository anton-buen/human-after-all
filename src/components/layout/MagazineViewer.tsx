import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Disc3,
  ExternalLink,
  FileText,
  List,
  Maximize2,
  Minimize2,
  Minus,
  Music,
  Plus,
  Printer,
  RefreshCw,
  Shuffle,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { SHUFFLE_TRACK_URIS } from '../../data/soundtrackData';
import { MagazinePageSpec } from '../../types/magazine';

interface MagazineViewerProps {
  pages: MagazinePageSpec[];
  totalPlannedPages?: number;
}

const PAGE_WIDTH_PX = 816; // 8.5in at 96dpi
const PAGE_HEIGHT_PX = 1056; // 11in at 96dpi
const DEFAULT_DESKTOP_ZOOM = 0.9; // 90% default scale on desktop browsers

const SPOTIFY_PLAYLIST_ID = '35Bwn7Kd5pcwqrowHkzWPw';
const SPOTIFY_PLAYLIST_URI = 'spotify:playlist:35Bwn7Kd5pcwqrowHkzWPw';
const SPOTIFY_EMBED_API_URL = 'https://open.spotify.com/embed/iframe-api/v1';
const SPOTIFY_PLAYLIST_URL =
  'https://open.spotify.com/playlist/35Bwn7Kd5pcwqrowHkzWPw?si=e3288bfcc4064e26';
const SPOTIFY_EMBED_SRC = `https://open.spotify.com/embed/playlist/${SPOTIFY_PLAYLIST_ID}?utm_source=generator&theme=0`;
const HOVER_TICK_SELECTOR =
  '.magazine-page div[class*="border"][class*="rounded"]:not(.pointer-events-none):not([role="dialog"]), .magazine-page section[class*="border"], .magazine-page blockquote, .magazine-page tbody tr, nav button, header button, .magazine-page button, .magazine-page a';

interface SpotifyPlaybackUpdate {
  data: {
    isPaused: boolean;
    position: number;
    duration: number;
  };
}

interface SpotifyEmbedController {
  addListener(event: 'ready', listener: () => void): void;
  addListener(
    event: 'playback_update',
    listener: (event: SpotifyPlaybackUpdate) => void
  ): void;
  destroy?: () => void;
  loadUri: (uri: string) => void;
  play: () => void;
  pause: () => void;
  resume: () => void;
}

interface SpotifyIframeAPI {
  createController(
    mount: HTMLElement,
    options: { uri: string },
    callback: (controller: SpotifyEmbedController) => void
  ): void;
}

declare global {
  interface Window {
    SpotifyIframeAPI?: SpotifyIframeAPI;
    onSpotifyIframeApiReady?: (api: SpotifyIframeAPI) => void;
  }
}

const VINYL_SOURCES = [
  '/images/vinyl-record.png',
  '/images/vinyl-record.webp',
  '/images/vinyl-record.jpg',
  '/images/vinyl-record.jpeg',
];

const CAT_SOURCES = [
  '/images/cat-music.gif',
  '/images/cat-music.webp',
  '/images/cat-music.png',
  '/images/cat-music.jpg',
];

export const MagazineViewer: React.FC<MagazineViewerProps> = ({
  pages,
  totalPlannedPages = 35,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [spreadMode, setSpreadMode] = useState<'single' | 'spread'>('spread');
  const [isMobile, setIsMobile] = useState(false);
  const [mobileFitWidth, setMobileFitWidth] = useState(false);
  const [userZoom, setUserZoom] = useState(DEFAULT_DESKTOP_ZOOM);
  const shuffledQueue = useMemo(() => {
    const queue = [...SHUFFLE_TRACK_URIS];
    for (let i = queue.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [queue[i], queue[j]] = [queue[j], queue[i]];
    }
    return queue;
  }, []);

  const [tocOpen, setTocOpen] = useState(false);
  const [musicOpen, setMusicOpen] = useState(false);

  // Default ON (unmuted) on entry
  const [isMuted, setIsMuted] = useState(false);
  const [spotifyPlaying, setSpotifyPlaying] = useState(false);
  const [spotifyFallbackReload, setSpotifyFallbackReload] = useState(0);
  const [vinylSrcIdx, setVinylSrcIdx] = useState(0);
  const [catSrcIdx, setCatSrcIdx] = useState(0);
  const [catFrozenDataUrl, setCatFrozenDataUrl] = useState<string | null>(null);

  const [slideAnim, setSlideAnim] = useState<{
    dir: 'next' | 'prev';
    tick: number;
  } | null>(null);
  const [pageInput, setPageInput] = useState('1');
  const [baseScale, setBaseScale] = useState(0.75);

  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isMutedRef = useRef<boolean>(false);
  const spotifyPlayingRef = useRef<boolean>(false);
  const userManuallyPausedRef = useRef<boolean>(false);
  const hasStartedSpotifyRef = useRef<boolean>(false);
  const autoStartAttemptedRef = useRef<boolean>(false);
  const shuffleCursorRef = useRef<number>(0);
  const spotifyMountRef = useRef<HTMLDivElement>(null);
  const embedControllerRef = useRef<SpotifyEmbedController | null>(null);
  const lastHoveredRef = useRef<Element | null>(null);
  const lastTickTimeRef = useRef(Number.NEGATIVE_INFINITY);

  isMutedRef.current = isMuted;
  spotifyPlayingRef.current = spotifyPlaying;

  const getOrCreateAudioContext = useCallback((): AudioContext | null => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    return audioCtxRef.current;
  }, []);

  // Subtle coated-paper page-turn sound cue (140ms)
  const playPageFlipSound = useCallback(
    (dir: 'next' | 'prev') => {
      if (isMutedRef.current) return;
      const ctx = getOrCreateAudioContext();
      if (!ctx) return;

      const emitPaperTurn = () => {
        if (ctx.state !== 'running' || isMutedRef.current) return;
        const now = ctx.currentTime;
        const duration = 0.14;
        const sampleRate = ctx.sampleRate;
        const frameCount = Math.floor(sampleRate * duration);
        const buffer = ctx.createBuffer(1, frameCount, sampleRate);
        const channel = buffer.getChannelData(0);

        let lastOut = 0;
        for (let i = 0; i < frameCount; i++) {
          const white = Math.random() * 2 - 1;
          lastOut = 0.72 * lastOut + 0.28 * white;
          const progress = i / frameCount;
          const windowEnv = Math.sin(Math.PI * Math.pow(progress, 0.65));
          channel[i] = lastOut * windowEnv;
        }

        const noiseSource = ctx.createBufferSource();
        noiseSource.buffer = buffer;

        const bandpass = ctx.createBiquadFilter();
        bandpass.type = 'bandpass';
        const pitchJitter = 0.94 + Math.random() * 0.12;
        const startFreq = (dir === 'next' ? 920 : 1260) * pitchJitter;
        const peakFreq = (dir === 'next' ? 1850 : 1550) * pitchJitter;
        const endFreq = (dir === 'next' ? 1050 : 880) * pitchJitter;

        bandpass.frequency.setValueAtTime(startFreq, now);
        bandpass.frequency.exponentialRampToValueAtTime(peakFreq, now + 0.055);
        bandpass.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
        bandpass.Q.setValueAtTime(1.35, now);

        const highpass = ctx.createBiquadFilter();
        highpass.type = 'highpass';
        highpass.frequency.setValueAtTime(380, now);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.052, now + 0.024);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        noiseSource.connect(bandpass);
        bandpass.connect(highpass);
        highpass.connect(gain);
        gain.connect(ctx.destination);

        noiseSource.start(now);
        noiseSource.stop(now + duration + 0.01);
      };

      if (ctx.state === 'running') {
        emitPaperTurn();
      } else {
        ctx
          .resume()
          .then(emitPaperTurn)
          .catch(() => undefined);
      }
    },
    [getOrCreateAudioContext]
  );

  const playHoverTickSound = useCallback(() => {
    if (
      isMutedRef.current ||
      !window.matchMedia('(hover: hover)').matches
    ) {
      return;
    }

    const ctx = getOrCreateAudioContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const duration = 0.011;
    const oscillator = ctx.createOscillator();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(950, now);
    oscillator.frequency.exponentialRampToValueAtTime(320, now + duration);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1500, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.018, now + 0.0015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(now);
    oscillator.stop(now + duration);
  }, [getOrCreateAudioContext]);

  const freezeCatFrame = useCallback(
    (event: React.SyntheticEvent<HTMLImageElement>) => {
      try {
        const image = event.currentTarget;
        const canvas = document.createElement('canvas');
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Unable to create a cat-frame canvas.');
        context.drawImage(image, 0, 0);
        setCatFrozenDataUrl(canvas.toDataURL('image/png'));
      } catch (error) {
        console.warn('Unable to freeze the center-label cat frame.', error);
      }
    },
    []
  );

  // Unlock effect audio and make one Spotify play attempt on the first eligible gesture.
  useEffect(() => {
    const handleUserInteraction = (event: PointerEvent | KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest('[data-mute-toggle="true"], [data-soundtrack-drawer="true"]')
      ) {
        return;
      }
      if (isMutedRef.current) return;

      const context = getOrCreateAudioContext();
      if (context && context.state !== 'running') {
        context.resume().catch(() => undefined);
      }

      const controller = embedControllerRef.current;
      if (
        !userManuallyPausedRef.current &&
        !spotifyPlayingRef.current &&
        !autoStartAttemptedRef.current &&
        controller
      ) {
        autoStartAttemptedRef.current = true;
        controller.play();
      }
    };

    const handlePointerDown = (event: PointerEvent) =>
      handleUserInteraction(event);
    const handleKeyDown = (event: KeyboardEvent) =>
      handleUserInteraction(event);

    window.addEventListener('pointerdown', handlePointerDown, {
      passive: true,
    });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
      audioCtxRef.current?.close().catch(() => undefined);
    };
  }, [getOrCreateAudioContext]);

  const advanceShuffleTrack = useCallback(
    (startPlayback: boolean) => {
      const controller = embedControllerRef.current;
      if (!controller || shuffledQueue.length === 0 || isMutedRef.current) {
        return;
      }

      const nextIndex = (shuffleCursorRef.current + 1) % shuffledQueue.length;
      shuffleCursorRef.current = nextIndex;
      spotifyPlayingRef.current = false;
      setSpotifyPlaying(false);
      controller.loadUri(shuffledQueue[nextIndex]);
      if (startPlayback) controller.play();
    },
    [shuffledQueue]
  );

  // Create Spotify's official controller when its iframe API becomes available.
  useEffect(() => {
    let active = true;
    const mount = spotifyMountRef.current;
    const createController = (api: SpotifyIframeAPI) => {
      if (!active || !mount || embedControllerRef.current) return;
      api.createController(
        mount,
        { uri: shuffledQueue[0] ?? SPOTIFY_PLAYLIST_URI },
        (controller) => {
          if (!active) {
            controller.destroy?.();
            return;
          }
          embedControllerRef.current = controller;
          controller.addListener('ready', () => {
            if (!isMutedRef.current && !userManuallyPausedRef.current) {
              controller.play();
            }
          });
          controller.addListener('playback_update', (event) => {
            const playing = !event.data.isPaused;
            if (isMutedRef.current) {
              if (playing) controller.pause();
              spotifyPlayingRef.current = false;
              setSpotifyPlaying(false);
              return;
            }

            if (
              !playing &&
              spotifyPlayingRef.current &&
              event.data.position > 0 &&
              event.data.duration > 0 &&
              event.data.position >= event.data.duration - 1200 &&
              !isMutedRef.current &&
              !userManuallyPausedRef.current &&
              shuffledQueue.length > 0
            ) {
              advanceShuffleTrack(true);
              return;
            }

            if (
              spotifyPlayingRef.current &&
              !playing &&
              !isMutedRef.current
            ) {
              userManuallyPausedRef.current = true;
            }
            if (playing) {
              userManuallyPausedRef.current = false;
              hasStartedSpotifyRef.current = true;
            }

            spotifyPlayingRef.current = playing;
            setSpotifyPlaying(playing);
            if (playing && isMutedRef.current) controller.pause();
          });
        }
      );
    };

    const previousReady = window.onSpotifyIframeApiReady;
    const handleApiReady = (api: SpotifyIframeAPI) => {
      window.SpotifyIframeAPI = api;
      createController(api);
    };
    window.onSpotifyIframeApiReady = handleApiReady;

    if (window.SpotifyIframeAPI) {
      createController(window.SpotifyIframeAPI);
    } else if (
      !document.querySelector(`script[src="${SPOTIFY_EMBED_API_URL}"]`)
    ) {
      const script = document.createElement('script');
      script.src = SPOTIFY_EMBED_API_URL;
      script.async = true;
      document.body.appendChild(script);
    }

    return () => {
      active = false;
      if (window.onSpotifyIframeApiReady === handleApiReady) {
        window.onSpotifyIframeApiReady = previousReady;
      }
      embedControllerRef.current?.destroy?.();
      embedControllerRef.current = null;
    };
  }, [advanceShuffleTrack, shuffledQueue]);

  const toggleMute = useCallback(() => {
    const currentlyMuted = isMutedRef.current;
    const controller = embedControllerRef.current;

    if (!currentlyMuted) {
      isMutedRef.current = true;
      setIsMuted(true);
      userManuallyPausedRef.current = true;
      if (controller) {
        controller.pause();
      } else {
        // Reload the fallback iframe to stop playback before the API controller is ready.
        setSpotifyFallbackReload((key) => key + 1);
      }
      spotifyPlayingRef.current = false;
      setSpotifyPlaying(false);
      if (audioCtxRef.current?.state === 'running') {
        audioCtxRef.current.suspend().catch(() => undefined);
      }
      return;
    }

    isMutedRef.current = false;
    setIsMuted(false);
    userManuallyPausedRef.current = false;

    const context = getOrCreateAudioContext();
    if (context && context.state !== 'running') {
      context.resume().catch(() => undefined);
    }

    if (controller) {
      if (hasStartedSpotifyRef.current) controller.resume();
      else controller.play();
    }
  }, [getOrCreateAudioContext]);

  // Responsive viewport & mobile detection
  useEffect(() => {
    const handleViewportMode = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      if (window.innerWidth < 1024) {
        setSpreadMode('single');
      }
    };
    handleViewportMode();
    window.addEventListener('resize', handleViewportMode);
    return () => window.removeEventListener('resize', handleViewportMode);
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
    const mobile = window.innerWidth < 640;
    const horizontalPadding = mobile ? 16 : 64;
    const verticalChrome = mobile ? 104 : 112;
    const availW = Math.max(280, window.innerWidth - horizontalPadding);
    const availH = Math.max(280, window.innerHeight - verticalChrome);

    const activeCount = visibleIndices.length;
    const targetW = activeCount === 2 ? PAGE_WIDTH_PX * 2 + 16 : PAGE_WIDTH_PX;
    const targetH = PAGE_HEIGHT_PX;

    if (mobile && mobileFitWidth) {
      setBaseScale(Number(Math.min(1, availW / PAGE_WIDTH_PX).toFixed(3)));
      return;
    }

    const fitScale = Math.min(availW / targetW, availH / targetH, 1.05);
    setBaseScale(Number(Math.max(0.3, fitScale).toFixed(3)));
  }, [mobileFitWidth, visibleIndices.length]);

  useEffect(() => {
    recomputeScale();
    window.addEventListener('resize', recomputeScale);
    return () => window.removeEventListener('resize', recomputeScale);
  }, [recomputeScale]);

  const effectiveScale = useMemo(() => {
    const factor = isMobile ? 1 : userZoom;
    return Number(Math.max(0.28, baseScale * factor).toFixed(3));
  }, [baseScale, isMobile, userZoom]);

  const navigateWithTransition = useCallback(
    (nextIdx: number, dir: 'next' | 'prev') => {
      if (nextIdx === currentIndex) return;
      playPageFlipSound(dir);
      setCurrentIndex(nextIdx);
      setSlideAnim((prev) => ({ dir, tick: (prev?.tick ?? 0) + 1 }));
    },
    [currentIndex, playPageFlipSound]
  );

  const navigateToPageNumber = useCallback(
    (targetPageNumber: number) => {
      const idx = pages.findIndex((p) => p.pageNumber === targetPageNumber);
      if (idx !== -1) {
        setTocOpen(false);
        navigateWithTransition(idx, idx >= currentIndex ? 'next' : 'prev');
      }
    },
    [currentIndex, navigateWithTransition, pages]
  );

  const goPrev = useCallback(() => {
    if (currentIndex <= 0) return;
    let nextIdx = currentIndex - 1;
    if (spreadMode === 'spread' && pages.length > 2) {
      if (currentIndex <= 2) nextIdx = 0;
      else {
        const step = currentIndex % 2 === 1 ? 2 : 1;
        nextIdx = Math.max(0, currentIndex - step);
      }
    }
    navigateWithTransition(nextIdx, 'prev');
  }, [currentIndex, navigateWithTransition, pages.length, spreadMode]);

  const goNext = useCallback(() => {
    const maxIdx = pages.length - 1;
    if (currentIndex >= maxIdx) return;
    let nextIdx = currentIndex + 1;
    if (spreadMode === 'spread' && pages.length > 2) {
      if (currentIndex === 0) nextIdx = 1;
      else {
        const leftIdx = currentIndex % 2 === 1 ? currentIndex : currentIndex - 1;
        nextIdx = Math.min(maxIdx, leftIdx + 2);
      }
    }
    navigateWithTransition(nextIdx, 'next');
  }, [currentIndex, navigateWithTransition, pages.length, spreadMode]);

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

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;

    if (userZoom > 1.0 || mobileFitWidth) return;

    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const progressPercent =
    pages.length <= 1
      ? 100
      : ((Math.max(...visibleIndices) + 1) / pages.length) * 100;

  const isTwoUp = visibleIndices.length === 2;
  const stageWidth =
    (isTwoUp ? PAGE_WIDTH_PX * 2 + 16 : PAGE_WIDTH_PX) * effectiveScale;
  const stageHeight = PAGE_HEIGHT_PX * effectiveScale;

  const atStart = visibleIndices[0] === 0;
  const atEnd = visibleIndices[visibleIndices.length - 1] >= pages.length - 1;

  const isTurntableSpinning = spotifyPlaying && !isMuted;
  const handlePointerOver = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const target = event.target;
      const matched =
        target instanceof Element ? target.closest(HOVER_TICK_SELECTOR) : null;
      if (!matched) {
        lastHoveredRef.current = null;
        return;
      }

      const now = performance.now();
      const shouldPlay =
        matched !== lastHoveredRef.current &&
        now - lastTickTimeRef.current > 55;
      lastHoveredRef.current = matched;
      if (shouldPlay) {
        lastTickTimeRef.current = now;
        playHoverTickSound();
      }
    },
    [playHoverTickSound]
  );

  return (
    <div
      className="viewer-root relative h-[100dvh] w-screen overflow-hidden bg-desk text-cream selection:bg-terracotta/30"
      onPointerOver={handlePointerOver}
    >
      {/* Synced Spinning Vinyl Record + Cat GIF Center Label Backdrop (Right Side, Screen Only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 right-[-170px] z-0 flex items-center justify-center select-none sm:right-[-210px] print:hidden"
      >
        <div className="relative flex h-[360px] w-[360px] items-center justify-center opacity-20 transition-opacity duration-500 sm:h-[640px] sm:w-[640px] sm:opacity-[0.28]">
          <div
            className={`relative flex h-full w-full items-center justify-center rounded-full ${
              isTurntableSpinning
                ? 'vinyl-turntable-spin'
                : 'vinyl-turntable-paused'
            }`}
          >
            {vinylSrcIdx < VINYL_SOURCES.length ? (
              <img
                src={VINYL_SOURCES[vinylSrcIdx]}
                alt=""
                onError={() => setVinylSrcIdx((i) => i + 1)}
                className="h-full w-full rounded-full object-contain brightness-75 contrast-105 saturate-75 drop-shadow-[0_0_70px_rgba(0,0,0,0.95)]"
              />
            ) : (
              <div className="h-full w-full rounded-full border border-cream/15 bg-[#110D0C] shadow-2xl" />
            )}

            <svg
              viewBox="0 0 400 400"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient
                  id="vinylSheen"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#EADDCF" stopOpacity="0" />
                  <stop offset="46%" stopColor="#EADDCF" stopOpacity="0" />
                  <stop offset="50%" stopColor="#EADDCF" stopOpacity="0.16" />
                  <stop offset="54%" stopColor="#EADDCF" stopOpacity="0" />
                  <stop offset="100%" stopColor="#EADDCF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle cx="200" cy="200" r="190" fill="url(#vinylSheen)" />
              <circle
                cx="200"
                cy="200"
                r="172"
                fill="none"
                stroke="#EADDCF"
                strokeOpacity="0.08"
                strokeWidth="1"
                strokeDasharray="18 10"
              />
              <circle
                cx="200"
                cy="200"
                r="142"
                fill="none"
                stroke="#D27D67"
                strokeOpacity="0.14"
                strokeWidth="1"
                strokeDasharray="28 16"
              />
              <circle
                cx="200"
                cy="200"
                r="112"
                fill="none"
                stroke="#EADDCF"
                strokeOpacity="0.09"
                strokeWidth="1"
              />
            </svg>

            <div className="absolute flex h-[31%] w-[31%] items-center justify-center overflow-hidden rounded-full border-[3px] border-[#1A1716] bg-mahogany shadow-inner">
              {catSrcIdx < CAT_SOURCES.length ? (
                isTurntableSpinning || !catFrozenDataUrl ? (
                  <img
                    src={CAT_SOURCES[catSrcIdx]}
                    alt=""
                    onLoad={freezeCatFrame}
                    onError={() => setCatSrcIdx((i) => i + 1)}
                    className="h-full w-full object-cover brightness-85"
                  />
                ) : (
                  <img
                    src={catFrozenDataUrl}
                    alt=""
                    className="h-full w-full object-cover brightness-85"
                  />
                )
              ) : (
                <div className="flex flex-col items-center justify-center text-center">
                  <span className="font-sans text-[8px] font-bold uppercase tracking-widest text-terracotta">
                    3CSC
                  </span>
                  <span className="font-display text-[10px] font-bold text-cream">
                    Side A
                  </span>
                </div>
              )}
              <span className="absolute h-3.5 w-3.5 rounded-full bg-desk ring-2 ring-cream/30" />
            </div>
          </div>

          <div
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(26,23,22,0) 48%, rgba(26,23,22,0.78) 100%)',
            }}
          />
        </div>
      </div>

      {/* Top Reading Progress Bar */}
      <div className="fixed left-0 right-0 top-0 z-50 h-1 bg-mahogany/50 print:hidden">
        <div
          className="h-full bg-terracotta transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Top Info Ribbon + Sound Toggle + Spotify Drawer Toggle */}
      <header className="fixed left-0 right-0 top-1 z-40 pointer-events-none flex w-full items-center justify-between gap-2 px-3 py-2 font-sans text-xs text-cream/75 sm:px-5 print:hidden">
        <div className="pointer-events-auto flex min-w-0 items-center gap-2 rounded-full border border-cream/10 bg-[#1A1716]/75 px-3 py-1 backdrop-blur-md">
          <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-terracotta" />
          <span className="truncate font-semibold uppercase tracking-wider text-cream">
            Human After All
          </span>
          <span className="hidden text-cream/35 md:inline">|</span>
          <span className="hidden truncate text-cream/60 md:inline">
            UST CICS • 3CSC
          </span>
        </div>

        <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleMute}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
              !isMuted
                ? 'border-terracotta bg-terracotta/20 text-cream'
                : 'border-cream/20 bg-[#261D1C]/90 text-cream/80 hover:border-terracotta/60'
            }`}
            aria-pressed={!isMuted}
            data-mute-toggle="true"
            title={
              isMuted
                ? 'Unmute Spotify & page-flip SFX'
                : 'Mute Spotify & page-flip SFX'
            }
          >
            {!isMuted ? (
              <>
                <Volume2 className="h-3.5 w-3.5 text-terracotta" />
                <span className="hidden sm:inline">
                  {spotifyPlaying ? 'Playing' : 'Sound On'}
                </span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 text-cream/65" />
                <span className="hidden sm:inline">Muted</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMusicOpen((o) => !o)}
            className="inline-flex items-center gap-1.5 rounded-full border border-terracotta/45 bg-[#261D1C]/90 px-2.5 py-1 text-[11px] font-medium text-cream transition hover:border-terracotta hover:bg-mahogany/80"
            title="Open 3CSC Spotify Playlist"
          >
            <Disc3
              className={`h-3.5 w-3.5 text-terracotta ${
                isTurntableSpinning ? 'animate-spin' : ''
              }`}
              style={{ animationDuration: '5s' }}
            />
            <span className="hidden sm:inline">Playlist</span>
          </button>

          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileFitWidth((v) => !v)}
              className="inline-flex items-center gap-1 rounded-full border border-cream/20 bg-[#261D1C]/90 px-2.5 py-1 text-[11px] font-medium text-cream"
              title="Toggle full-page view vs. scrollable width view"
            >
              {mobileFitWidth ? (
                <>
                  <Minimize2 className="h-3 w-3 text-terracotta" />
                  <span>Fit</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3 w-3 text-terracotta" />
                  <span>Zoom</span>
                </>
              )}
            </button>
          )}
        </div>
      </header>

      {/* Persistent Spotify drawer remains mounted so the cross-origin player can stay active. */}
      <div
        data-soundtrack-drawer="true"
        className={`fixed right-3 top-14 z-50 w-80 max-w-[calc(100vw-1.5rem)] rounded-xl border border-terracotta/40 bg-[#231918]/95 p-3.5 font-sans text-cream shadow-2xl backdrop-blur-md transition-all duration-200 sm:right-5 print:hidden ${
          musicOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
      >
        <div className="flex items-center justify-between border-b border-cream/15 pb-2">
          <div className="flex items-center gap-1.5">
            <Music className="h-3.5 w-3.5 text-terracotta" />
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta">
              3CSC Spotify Soundtrack
            </span>
          </div>
          <div className="flex items-center gap-1">
            {shuffledQueue.length > 0 && (
              <button
                type="button"
                onClick={() => advanceShuffleTrack(true)}
                title="Play the next shuffled track"
                className="inline-flex items-center gap-1 rounded border border-cream/15 px-1.5 py-0.5 text-[9px] font-semibold text-cream/80 hover:border-terracotta hover:text-cream"
              >
                <Shuffle className="h-2.5 w-2.5 text-terracotta" />
                <span>Shuffle</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (embedControllerRef.current) {
                  embedControllerRef.current.loadUri(SPOTIFY_PLAYLIST_URI);
                } else {
                  setSpotifyFallbackReload((key) => key + 1);
                }
              }}
              title="Reload latest Spotify playlist tracks"
              className="inline-flex items-center gap-1 rounded border border-cream/15 px-1.5 py-0.5 text-[9px] font-semibold text-cream/80 hover:border-terracotta hover:text-cream"
            >
              <RefreshCw className="h-2.5 w-2.5 text-terracotta" />
              <span>Sync</span>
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

        <div ref={spotifyMountRef} className="mt-2.5">
          <iframe
            key={spotifyFallbackReload}
            src={SPOTIFY_EMBED_SRC}
            title="Human After All Spotify Playlist"
            width="100%"
            height="152"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="eager"
            className="rounded-lg border-0"
          />
        </div>

        <div className="mt-2 flex items-center justify-between text-[9.5px] text-cream/65">
          <span>Playlist ID: {SPOTIFY_PLAYLIST_ID.slice(0, 8)}…</span>
          <a
            href={SPOTIFY_PLAYLIST_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-terracotta hover:underline"
          >
            <span>Open in Spotify</span>
            <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>
      </div>

      {/* Magazine Stage */}
      <main
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="viewer-stage relative z-10 h-full w-full overflow-auto"
      >
        <div className="flex min-h-full min-w-full w-max items-center justify-center px-6 pb-20 pt-16 sm:px-12 sm:pb-24 sm:pt-16 print:!block print:!min-h-0 print:!min-w-0 print:!w-auto print:!p-0">
          <div
            className="flex items-center justify-center print:!h-auto print:!w-auto"
            style={{
              width: `${stageWidth}px`,
              height: `${stageHeight}px`,
            }}
          >
            <div
              className="scale-stage relative flex items-center justify-center gap-4"
              style={{ '--stage-scale': effectiveScale } as React.CSSProperties}
            >
              {isTwoUp && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-20 w-8 -translate-x-1/2 print:hidden"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(20,12,11,0.34) 50%, rgba(0,0,0,0) 100%)',
                  }}
                />
              )}

              {pages.map((spec, idx) => {
                const isVisible = visibleIndices.includes(idx);
                const animClass =
                  isVisible && slideAnim
                    ? slideAnim.dir === 'next'
                      ? 'page-transition-next'
                      : 'page-transition-prev'
                    : '';

                return (
                  <div
                    key={
                      isVisible && slideAnim
                        ? `${spec.id}-${slideAnim.tick}`
                        : spec.id
                    }
                    className={`magazine-page-wrapper ${animClass} ${
                      isVisible ? '' : 'is-inactive-page'
                    }`}
                  >
                    {spec.render(navigateToPageNumber)}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Floating Control Dock */}
      <nav
        aria-label="Magazine controls"
        className="fixed bottom-3 left-1/2 z-50 -translate-x-1/2 flex max-w-[calc(100vw-1rem)] items-center justify-center gap-1 rounded-full border border-cream/15 bg-[#261D1C]/95 px-2.5 py-1.5 font-sans text-xs text-cream shadow-2xl backdrop-blur-md sm:gap-2 sm:px-3.5 sm:py-2 print:hidden"
      >
        <button
          type="button"
          onClick={() => setTocOpen(true)}
          className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 font-medium text-cream/90 transition hover:bg-cream/10"
          title="Open Table of Contents"
        >
          <List className="h-3.5 w-3.5 text-terracotta" />
          <span className="hidden sm:inline">Contents</span>
        </button>

        <div className="h-4 w-px bg-cream/15" />

        <button
          type="button"
          onClick={goPrev}
          disabled={atStart}
          className="flex items-center gap-1 rounded-full px-2 py-1.5 transition hover:bg-cream/10 disabled:opacity-35 sm:px-2.5"
          title="Previous Page (Left Arrow or Swipe Right)"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden md:inline">Prev</span>
        </button>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const num = parseInt(pageInput, 10);
            if (!Number.isNaN(num)) navigateToPageNumber(num);
          }}
          className="flex items-center gap-1 px-0.5 sm:gap-1.5 sm:px-1"
        >
          <input
            type="text"
            inputMode="numeric"
            value={pageInput}
            onChange={(e) => setPageInput(e.target.value)}
            aria-label="Jump to page number"
            className="w-8 rounded bg-desk/90 px-1 py-0.5 text-center text-xs font-semibold text-cream ring-1 ring-cream/20 focus:outline-none focus:ring-terracotta sm:w-9"
          />
          <span className="text-[11px] text-cream/60">/ {pages.length}</span>
        </form>

        <button
          type="button"
          onClick={goNext}
          disabled={atEnd}
          className="flex items-center gap-1 rounded-full px-2 py-1.5 transition hover:bg-cream/10 disabled:opacity-35 sm:px-2.5"
          title="Next Page (Right Arrow or Swipe Left)"
        >
          <span className="hidden md:inline">Next</span>
          <ChevronRight className="h-4 w-4" />
        </button>

        <div className="hidden h-4 w-px bg-cream/15 lg:block" />
        <div className="hidden items-center gap-1 lg:flex">
          <button
            type="button"
            onClick={() =>
              setUserZoom((z) => Number(Math.max(0.65, z - 0.1).toFixed(2)))
            }
            className="rounded-full p-1 text-cream/75 hover:bg-cream/10 hover:text-cream"
            title="Zoom Out"
          >
            <Minus className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={() => setUserZoom(DEFAULT_DESKTOP_ZOOM)}
            className="min-w-[38px] rounded px-1 py-0.5 text-center text-[10.5px] font-semibold text-cream/85 hover:bg-cream/10"
            title="Reset to default 90% zoom"
          >
            {Math.round(userZoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() =>
              setUserZoom((z) => Number(Math.min(1.8, z + 0.1).toFixed(2)))
            }
            className="rounded-full p-1 text-cream/75 hover:bg-cream/10 hover:text-cream"
            title="Zoom In"
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>

        <div className="hidden h-4 w-px bg-cream/15 lg:block" />

        <button
          type="button"
          onClick={() =>
            setSpreadMode((m) => (m === 'spread' ? 'single' : 'spread'))
          }
          className="hidden items-center gap-1.5 rounded-full px-2.5 py-1.5 font-medium text-cream/90 transition hover:bg-cream/10 lg:flex"
          title="Toggle Single Page vs. Two-Page Spread"
        >
          {spreadMode === 'spread' ? (
            <>
              <FileText className="h-3.5 w-3.5 text-terracotta" />
              <span>Single</span>
            </>
          ) : (
            <>
              <BookOpen className="h-3.5 w-3.5 text-terracotta" />
              <span>Spread</span>
            </>
          )}
        </button>

        <div className="h-4 w-px bg-cream/15" />

        <button
          type="button"
          onClick={() => window.print()}
          className="flex items-center gap-1.5 rounded-full bg-terracotta px-2.5 py-1.5 font-semibold text-white shadow-sm transition hover:bg-terracotta/90 sm:px-3.5"
          title="Save as Vector PDF (Enable Background Graphics in Chrome/Edge Print)"
        >
          <Printer className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Export PDF</span>
        </button>
      </nav>

      {/* Table of Contents Slide-Over Drawer */}
      {tocOpen && (
        <div className="fixed inset-0 z-50 flex justify-start bg-black/60 backdrop-blur-xs print:hidden">
          <aside className="flex h-full w-[88vw] max-w-md flex-col border-r border-cream/15 bg-[#231918] p-5 text-cream shadow-2xl sm:p-6">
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
              <em>Export PDF</em>, select <strong>Save as PDF</strong>, Paper
              Size <strong>Letter</strong>, Margins <strong>None</strong>, and
              check <strong>Background graphics</strong>.
            </div>
          </aside>
          <div className="flex-1" onClick={() => setTocOpen(false)} />
        </div>
      )}
    </div>
  );
};