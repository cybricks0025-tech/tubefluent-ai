import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Radio,
  Tv,
  RotateCcw,
  Gauge,
  Maximize2,
  Minimize2,
  MonitorPlay,
  PanelRightClose,
  PanelRightOpen,
  Columns,
  Rows,
  SlidersHorizontal,
  GraduationCap,
  ExternalLink,
  Eye,
  EyeOff
} from 'lucide-react';
import {
  KeywordItem,
  PlayerEngineMode,
  SubtitleDisplayMode,
  SubtitleItem
} from '../types';
import { InlineKeywordHighlighter } from './InlineKeywordHighlighter';

declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export type CinemaLayoutMode =
  | 'standard'
  | 'theater-split'
  | 'theater-bottom'
  | 'fullscreen-cinema';

interface DualEnginePlayerProps {
  videoId: string;
  title: string;
  duration: number;
  subtitles: SubtitleItem[];
  currentTime: number;
  isPlaying: boolean;
  sentenceLoop: boolean;
  engineMode: PlayerEngineMode;
  playbackRate: number;
  activeSubtitle: SubtitleItem | undefined;
  latchedSubtitle: SubtitleItem | undefined;
  savedWordSet: Set<string>;
  cinemaMode: CinemaLayoutMode;
  showSidebarInCinema: boolean;
  subtitleOffset: number;
  showSubtitleDock: boolean;
  autoPauseOnLookup: boolean;
  subtitleMode: SubtitleDisplayMode;
  subtitleFontScale: 'normal' | 'large' | 'xl';
  pinPlayerOnMobile?: boolean;
  onTogglePinPlayerOnMobile?: () => void;
  onCinemaModeChange: (mode: CinemaLayoutMode) => void;
  onToggleSidebarInCinema: () => void;
  onChangeSubtitleOffset: (offset: number) => void;
  onToggleSubtitleDock: () => void;
  onToggleAutoPauseOnLookup: () => void;
  onTimeUpdate: (time: number) => void;
  onPlayStateChange: (playing: boolean) => void;
  onToggleSentenceLoop: () => void;
  onEngineModeChange: (mode: PlayerEngineMode) => void;
  onPlaybackRateChange: (rate: number) => void;
  onSelectKeyword: (keyword: KeywordItem, sentence: SubtitleItem) => void;
  onLookupAnyWord: (word: string, sentence: SubtitleItem) => void;
  onOpenTutorDialog: (sentence: SubtitleItem) => void;
  seekRequest: { time: number; seq: number } | null;
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];
const OFFSET_PRESETS = [-0.5, -0.2, 0, 0.2, 0.5];

export const DualEnginePlayer: React.FC<DualEnginePlayerProps> = ({
  videoId,
  title,
  duration,
  subtitles,
  currentTime,
  isPlaying,
  sentenceLoop,
  engineMode,
  playbackRate,
  activeSubtitle,
  latchedSubtitle,
  savedWordSet,
  cinemaMode,
  showSidebarInCinema,
  subtitleOffset,
  showSubtitleDock,
  autoPauseOnLookup,
  subtitleMode,
  subtitleFontScale,
  pinPlayerOnMobile = true,
  onTogglePinPlayerOnMobile,
  onCinemaModeChange,
  onToggleSidebarInCinema,
  onChangeSubtitleOffset,
  onToggleSubtitleDock,
  onToggleAutoPauseOnLookup,
  onTimeUpdate,
  onPlayStateChange,
  onToggleSentenceLoop,
  onEngineModeChange,
  onPlaybackRateChange,
  onSelectKeyword,
  onLookupAnyWord,
  onOpenTutorDialog,
  seekRequest
}) => {
  const playerContainerId = useRef(`yt-player-${Math.random().toString(36).slice(2, 8)}`);
  const ytPlayerRef = useRef<any>(null);
  const [ytReady, setYtReady] = useState(false);
  const [ytDuration, setYtDuration] = useState(0);
  const [ytError, setYtError] = useState<string | null>(null);
  const [peekBlur, setPeekBlur] = useState(false);
  const lastSpokenSubIdRef = useRef<number | null>(null);
  const syncDetailsRef = useRef<HTMLDetailsElement | null>(null);

  useEffect(() => {
    setPeekBlur(false);
  }, [activeSubtitle?.id, latchedSubtitle?.id, subtitleMode]);

  // Sync & anti-drift refs
  const seekGraceRef = useRef<{ target: number; until: number } | null>(null);
  const switchingVideoRef = useRef<boolean>(false);
  const switchingTimerRef = useRef<number | null>(null);
  const loopTargetRef = useRef<SubtitleItem | null>(null);

  const currentTimeRef = useRef(currentTime);
  const activeSubtitleRef = useRef(activeSubtitle);
  const latchedSubtitleRef = useRef(latchedSubtitle);
  const sentenceLoopRef = useRef(sentenceLoop);
  const engineModeRef = useRef(engineMode);
  const playbackRateRef = useRef(playbackRate);
  const subtitlesRef = useRef(subtitles);
  const durationRef = useRef(duration);
  const subtitleOffsetRef = useRef(subtitleOffset);

  // Keep callbacks fresh inside YouTube IFrame event listeners to eliminate stale closure bugs
  const callbacksRef = useRef({
    onTimeUpdate,
    onPlayStateChange,
    onEngineModeChange,
    onPlaybackRateChange
  });
  callbacksRef.current = {
    onTimeUpdate,
    onPlayStateChange,
    onEngineModeChange,
    onPlaybackRateChange
  };

  useEffect(() => {
    currentTimeRef.current = currentTime;
  }, [currentTime]);

  useEffect(() => {
    activeSubtitleRef.current = activeSubtitle;
  }, [activeSubtitle]);

  useEffect(() => {
    latchedSubtitleRef.current = latchedSubtitle;
  }, [latchedSubtitle]);

  useEffect(() => {
    sentenceLoopRef.current = sentenceLoop;
    if (sentenceLoop) {
      loopTargetRef.current = activeSubtitleRef.current || latchedSubtitleRef.current || subtitlesRef.current[0] || null;
    } else {
      loopTargetRef.current = null;
    }
  }, [sentenceLoop]);

  useEffect(() => {
    engineModeRef.current = engineMode;
  }, [engineMode]);

  useEffect(() => {
    playbackRateRef.current = playbackRate;
  }, [playbackRate]);

  useEffect(() => {
    subtitlesRef.current = subtitles;
  }, [subtitles]);

  useEffect(() => {
    durationRef.current = duration;
  }, [duration]);

  useEffect(() => {
    subtitleOffsetRef.current = subtitleOffset;
  }, [subtitleOffset]);

  // Close compact <details> settings popover on outside click or Escape
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        syncDetailsRef.current?.open &&
        !syncDetailsRef.current.contains(e.target as Node)
      ) {
        syncDetailsRef.current.open = false;
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && syncDetailsRef.current?.open) {
        syncDetailsRef.current.open = false;
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Load YouTube IFrame API script once
  useEffect(() => {
    if (window.YT && window.YT.Player) {
      initPlayer();
      return;
    }

    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    }

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prevCallback) prevCallback();
      initPlayer();
    };
  }, []);

  // Re-initialize or cue video cleanly when videoId changes (guarding against stale old timestamps)
  useEffect(() => {
    setYtError(null);
    setYtDuration(0);
    lastSpokenSubIdRef.current = null;
    loopTargetRef.current = null;
    switchingVideoRef.current = true;
    seekGraceRef.current = { target: 0, until: Date.now() + 900 };

    if (switchingTimerRef.current) {
      window.clearTimeout(switchingTimerRef.current);
    }
    switchingTimerRef.current = window.setTimeout(() => {
      switchingVideoRef.current = false;
    }, 1200);

    if (
      ytPlayerRef.current &&
      ytReady &&
      typeof ytPlayerRef.current.cueVideoById === 'function'
    ) {
      try {
        ytPlayerRef.current.cueVideoById({ videoId, startSeconds: 0 });
      } catch {
        // ignore
      }
    } else if (window.YT && window.YT.Player) {
      initPlayer();
    }

    return () => {
      if (switchingTimerRef.current) {
        window.clearTimeout(switchingTimerRef.current);
      }
    };
  }, [videoId]);

  const initPlayer = () => {
    const el = document.getElementById(playerContainerId.current);
    if (!el || !window.YT || !window.YT.Player) return;

    if (ytPlayerRef.current && typeof ytPlayerRef.current.destroy === 'function') {
      try {
        ytPlayerRef.current.destroy();
      } catch {
        // ignore
      }
    }

    ytPlayerRef.current = new window.YT.Player(playerContainerId.current, {
      videoId,
      width: '100%',
      height: '100%',
      playerVars: {
        autoplay: 0,
        controls: 1,
        fs: 1,
        cc_load_policy: 0,
        iv_load_policy: 3,
        rel: 0,
        modestbranding: 1,
        playsinline: 1,
        origin: window.location.origin
      },
      events: {
        onReady: (event: any) => {
          setYtReady(true);
          switchingVideoRef.current = false;
          try {
            const d = event.target.getDuration?.();
            if (typeof d === 'number' && d > 0) setYtDuration(d);
            const iframe = event.target.getIframe?.();
            if (iframe) {
              iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
              iframe.setAttribute('allowfullscreen', 'true');
              iframe.setAttribute(
                'allow',
                'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen'
              );
            }
          } catch {
            // ignore
          }
        },
        onStateChange: (event: any) => {
          if (event.data === 5 || event.data === 3 || event.data === 1) {
            switchingVideoRef.current = false;
          }
          if (engineModeRef.current !== 'youtube') return;
          try {
            const d = event.target.getDuration?.();
            if (typeof d === 'number' && d > 0) setYtDuration(d);
            const t = event.target.getCurrentTime?.();
            if (typeof t === 'number' && !Number.isNaN(t)) {
              const grace = seekGraceRef.current;
              if (!(grace && Date.now() < grace.until && Math.abs(t - grace.target) > 1.5)) {
                currentTimeRef.current = t;
                callbacksRef.current.onTimeUpdate(t);
              }
            }
          } catch {
            // ignore
          }
          if (event.data === 1) {
            callbacksRef.current.onPlayStateChange(true);
          } else if (event.data === 2 || event.data === 0) {
            callbacksRef.current.onPlayStateChange(false);
          }
        },
        onPlaybackRateChange: (event: any) => {
          const newRate = Number(event?.data);
          if (newRate && !Number.isNaN(newRate) && newRate !== playbackRateRef.current) {
            callbacksRef.current.onPlaybackRateChange(newRate);
          }
        },
        onError: (event: any) => {
          switchingVideoRef.current = false;
          setYtError(
            `YouTube 內嵌播放受限 (錯誤代碼 ${event.data})，已自動切換為 AI 語音播講模式。`
          );
          callbacksRef.current.onEngineModeChange('tts-simulator');
        }
      }
    });
  };

  // Sync external isPlaying changes with YT Player
  useEffect(() => {
    if (engineMode !== 'youtube' || !ytPlayerRef.current || !ytReady) return;
    try {
      const playerState = ytPlayerRef.current.getPlayerState?.();
      if (isPlaying && playerState !== 1 && playerState !== 3) {
        ytPlayerRef.current.playVideo?.();
      } else if (!isPlaying && playerState === 1) {
        ytPlayerRef.current.pauseVideo?.();
      }
    } catch {
      // ignore
    }
  }, [isPlaying, engineMode, ytReady]);

  // Handle external seek requests (with 650ms grace window so slow buffering doesn't bounce back)
  useEffect(() => {
    if (!seekRequest) return;
    const rawSeek = Math.max(0, seekRequest.time);
    seekGraceRef.current = { target: rawSeek, until: Date.now() + 650 };
    currentTimeRef.current = rawSeek;
    callbacksRef.current.onTimeUpdate(rawSeek);
    lastSpokenSubIdRef.current = null;

    if (sentenceLoopRef.current) {
      const eff = rawSeek + subtitleOffsetRef.current;
      const targetSub =
        subtitlesRef.current.find((s) => eff >= s.start - 0.15 && eff < s.end) ||
        subtitlesRef.current.find((s) => s.start >= eff - 0.5) ||
        null;
      loopTargetRef.current = targetSub;
    }

    if (engineMode === 'youtube' && ytPlayerRef.current && ytReady) {
      try {
        ytPlayerRef.current.seekTo(rawSeek, true);
        if (isPlaying) {
          ytPlayerRef.current.playVideo?.();
        }
      } catch {
        // ignore
      }
    } else if (engineMode === 'tts-simulator') {
      window.speechSynthesis?.cancel();
    }
  }, [seekRequest]);

  // Sync playback rate to YouTube IFrame
  useEffect(() => {
    if (engineMode === 'youtube' && ytPlayerRef.current && ytReady) {
      try {
        if (ytPlayerRef.current.getPlaybackRate?.() !== playbackRate) {
          ytPlayerRef.current.setPlaybackRate(playbackRate);
        }
      } catch {
        // ignore
      }
    }
  }, [playbackRate, engineMode, ytReady]);

  // High-precision 100ms Polling Engine (also tracks native YouTube scrubber when paused)
  useEffect(() => {
    if (!isPlaying && engineMode === 'tts-simulator') {
      window.speechSynthesis?.cancel();
      return;
    }
    if (!isPlaying && (engineMode !== 'youtube' || !ytReady)) {
      return;
    }

    const pollMs = isPlaying ? 100 : 300;

    const interval = window.setInterval(() => {
      if (switchingVideoRef.current) return;

      const mode = engineModeRef.current;
      const rate = playbackRateRef.current;
      const loop = sentenceLoopRef.current;
      const offset = subtitleOffsetRef.current;
      const loopSub = loopTargetRef.current || activeSubtitleRef.current;
      const subs = subtitlesRef.current;
      let nextTime = currentTimeRef.current;

      if (mode === 'youtube' && ytPlayerRef.current && ytReady) {
        try {
          const t = ytPlayerRef.current.getCurrentTime?.();
          if (typeof t === 'number' && !Number.isNaN(t)) {
            const grace = seekGraceRef.current;
            if (grace && Date.now() < grace.until && Math.abs(t - grace.target) > 1.5) {
              return;
            }
            if (grace && Math.abs(t - grace.target) <= 0.8) {
              seekGraceRef.current = null;
            }
            nextTime = t;
          }
          const d = ytPlayerRef.current.getDuration?.();
          if (typeof d === 'number' && d > 0) {
            setYtDuration((prev) => (prev !== d ? d : prev));
          }
        } catch {
          // ignore
        }
      } else if (isPlaying) {
        nextTime = Number((nextTime + 0.1 * rate).toFixed(2));
      }

      if (isPlaying && loop && loopSub) {
        if (nextTime + offset >= loopSub.end - 0.05) {
          const seekBackSec = Math.max(0, Number((loopSub.start - offset).toFixed(2)));
          nextTime = seekBackSec;
          seekGraceRef.current = { target: seekBackSec, until: Date.now() + 650 };
          lastSpokenSubIdRef.current = null;
          if (mode === 'youtube' && ytPlayerRef.current && ytReady) {
            try {
              ytPlayerRef.current.seekTo(seekBackSec, true);
            } catch {
              // ignore
            }
          }
        }
      }

      if (isPlaying && mode === 'tts-simulator') {
        const maxSubEnd = Math.max(
          durationRef.current,
          subs[subs.length - 1]?.end || 60
        );
        if (nextTime >= maxSubEnd) {
          callbacksRef.current.onPlayStateChange(false);
          currentTimeRef.current = 0;
          callbacksRef.current.onTimeUpdate(0);
          return;
        }
      }

      if (Math.abs(nextTime - currentTimeRef.current) >= 0.03) {
        currentTimeRef.current = nextTime;
        callbacksRef.current.onTimeUpdate(nextTime);
      }
    }, pollMs);

    return () => window.clearInterval(interval);
  }, [isPlaying, engineMode, ytReady]);

  // Speak active subtitle in TTS Simulator Mode
  useEffect(() => {
    if (engineMode !== 'tts-simulator' || !isPlaying || !activeSubtitle) return;
    if (lastSpokenSubIdRef.current === activeSubtitle.id) return;

    lastSpokenSubIdRef.current = activeSubtitle.id;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(activeSubtitle.en);
      utter.lang = 'en-US';
      utter.rate = playbackRate;
      window.speechSynthesis.speak(utter);
    }
  }, [engineMode, isPlaying, activeSubtitle?.id, playbackRate]);

  const performSeek = (videoSeconds: number, autoPlay = false, lockLoopSub?: SubtitleItem | null) => {
    const safeSec = Math.max(0, Number(videoSeconds.toFixed(2)));
    seekGraceRef.current = { target: safeSec, until: Date.now() + 650 };
    lastSpokenSubIdRef.current = null;
    if (lockLoopSub !== undefined) {
      loopTargetRef.current = lockLoopSub;
    }
    currentTimeRef.current = safeSec;
    callbacksRef.current.onTimeUpdate(safeSec);
    if (engineMode === 'youtube' && ytPlayerRef.current && ytReady) {
      try {
        ytPlayerRef.current.seekTo(safeSec, true);
        if (autoPlay) ytPlayerRef.current.playVideo?.();
      } catch {
        // ignore
      }
    } else if (engineMode === 'tts-simulator') {
      window.speechSynthesis?.cancel();
    }
    if (autoPlay) callbacksRef.current.onPlayStateChange(true);
  };

  const togglePlayPause = () => {
    const nextPlaying = !isPlaying;
    callbacksRef.current.onPlayStateChange(nextPlaying);

    if (engineMode === 'youtube' && ytPlayerRef.current && ytReady) {
      try {
        if (nextPlaying) {
          ytPlayerRef.current.playVideo();
        } else {
          ytPlayerRef.current.pauseVideo();
        }
      } catch {
        // ignore
      }
    } else if (!nextPlaying) {
      window.speechSynthesis?.cancel();
    }
  };

  const jumpToPrevSentence = () => {
    if (subtitles.length === 0) return;
    const effTime = currentTime + subtitleOffset;
    const refSub = activeSubtitle || latchedSubtitle;
    const currentIdx = refSub
      ? subtitles.findIndex((s) => s.id === refSub.id)
      : subtitles.findIndex((s) => s.start >= effTime);
    const targetIdx = Math.max(
      0,
      (currentIdx === -1 ? subtitles.length - 1 : currentIdx) - 1
    );
    const target = subtitles[targetIdx];
    if (target) {
      performSeek(
        Math.max(0, target.start - subtitleOffset),
        false,
        sentenceLoop ? target : undefined
      );
    }
  };

  const jumpToNextSentence = () => {
    if (subtitles.length === 0) return;
    const effTime = currentTime + subtitleOffset;
    const refSub = activeSubtitle || latchedSubtitle;
    const currentIdx = refSub
      ? subtitles.findIndex((s) => s.id === refSub.id)
      : subtitles.findIndex((s) => s.start > effTime) - 1;
    const targetIdx = Math.min(subtitles.length - 1, Math.max(0, currentIdx + 1));
    const target = subtitles[targetIdx];
    if (target) {
      performSeek(
        Math.max(0, target.start - subtitleOffset),
        false,
        sentenceLoop ? target : undefined
      );
    }
  };

  const replayCurrentSentence = () => {
    const target = activeSubtitle || latchedSubtitle || subtitles[0];
    if (!target) return;
    performSeek(
      Math.max(0, target.start - subtitleOffset),
      true,
      sentenceLoop ? target : undefined
    );
  };

  const formatTime = (sec: number) => {
    const t = Math.max(0, Math.floor(sec));
    const h = Math.floor(t / 3600);
    const m = Math.floor((t % 3600) / 60);
    const s = t % 60;
    return h > 0
      ? `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
      : `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const maxTimeline = Math.max(
    ytDuration,
    duration,
    subtitles[subtitles.length - 1]?.end || 60
  );

  const layoutOptions: Array<{
    id: CinemaLayoutMode;
    label: string;
    title: string;
    icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' }>;
  }> = [
    { id: 'standard', label: '標準', title: '標準雙欄', icon: Columns },
    { id: 'theater-split', label: '劇院', title: '劇院模式：大螢幕 + 右側字幕 (T)', icon: MonitorPlay },
    { id: 'theater-bottom', label: '上下', title: '上下寬幕：上方影片 + 下方解析與字幕', icon: Rows },
    { id: 'fullscreen-cinema', label: '全螢幕', title: '全螢幕沉浸模式 (F)', icon: Maximize2 }
  ];

  const canToggleSidebar =
    cinemaMode === 'theater-split' || cinemaMode === 'fullscreen-cinema';

  const iconBtn =
    'p-2 sm:p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition cursor-pointer';

  const cyclePlaybackRate = () => {
    const idx = SPEED_OPTIONS.indexOf(playbackRate);
    const next = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    callbacksRef.current.onPlaybackRateChange(next);
  };

  // Determine what to display in the Cinema Bilingual Subtitle Dock right below the player
  const firstSub = subtitles[0];
  const isBeforeFirstSub =
    Boolean(firstSub) && currentTime + subtitleOffset < firstSub.start - 0.35;
  const dockSub = isBeforeFirstSub ? undefined : activeSubtitle || latchedSubtitle;
  const isBlurMode = subtitleMode === 'blind-listen' || subtitleMode === 'cloze-blur';
  const isBlurredHidden = isBlurMode && !peekBlur;

  const dockEnClass =
    subtitleFontScale === 'xl'
      ? 'text-base sm:text-xl'
      : subtitleFontScale === 'large'
        ? 'text-[15px] sm:text-lg'
        : 'text-sm sm:text-base';
  const dockZhClass =
    subtitleFontScale === 'xl'
      ? 'text-sm sm:text-base'
      : 'text-xs sm:text-sm';

  return (
    <div className="rounded-none sm:rounded-2xl border-y border-x-0 sm:border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col shrink-0">
      {/* Unobstructed Video Stage — zero overlays on top of YouTube video */}
      <div
        className={`relative w-full bg-black overflow-hidden rounded-none sm:rounded-t-2xl aspect-video ${
          cinemaMode === 'fullscreen-cinema'
            ? 'max-h-[70dvh]'
            : cinemaMode === 'standard'
              ? ''
              : 'max-h-[60dvh] mx-auto'
        }`}
      >
        <div className={`w-full h-full ${engineMode === 'youtube' ? 'block' : 'hidden'}`}>
          <div id={playerContainerId.current} className="w-full h-full" />
        </div>

        {engineMode === 'tts-simulator' && (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-950 via-indigo-950/80 to-slate-900 text-white">
            <div className="flex items-center gap-1.5 mb-3">
              {[0, 1, 2, 3, 4, 5, 6].map((bar) => (
                <span
                  key={bar}
                  className={`w-1.5 rounded-full bg-indigo-400 transition-all duration-300 ${
                    isPlaying ? 'h-8 animate-pulse' : 'h-2 opacity-40'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs uppercase tracking-widest text-indigo-300 font-semibold mb-1">
              AI 語音播講模式
            </p>
            <h2 className="text-sm sm:text-base font-bold text-slate-100 max-w-xl line-clamp-1">
              {title}
            </h2>
          </div>
        )}
      </div>

      {/* Cinema Bilingual Subtitle Dock — positioned cleanly directly below the video */}
      {showSubtitleDock && subtitles.length > 0 && (
        <div className="px-3 py-2.5 sm:px-4 sm:py-3 bg-slate-950 text-white border-t border-slate-800/90">
          {isBeforeFirstSub && firstSub ? (
            <div className="flex flex-wrap items-center justify-between gap-2 py-1 text-xs sm:text-sm text-slate-400">
              <span>
                ♪ 前奏／開場畫面中 · 首句字幕將於{' '}
                <strong className="font-mono text-indigo-300">
                  {formatTime(Math.max(0, firstSub.start - subtitleOffset))}
                </strong>{' '}
                開始
              </span>
              <button
                type="button"
                onClick={() => performSeek(Math.max(0, firstSub.start - subtitleOffset), true)}
                className="shrink-0 text-xs font-semibold text-indigo-300 hover:text-indigo-200 hover:underline cursor-pointer"
              >
                直接跳至第一句 →
              </button>
            </div>
          ) : dockSub ? (
            <div className={`space-y-1.5 transition-opacity ${activeSubtitle ? 'opacity-100' : 'opacity-80'}`}>
              <div className="flex items-start justify-between gap-2.5 sm:gap-3">
                <div
                  onClick={() => {
                    if (isBlurredHidden) setPeekBlur(true);
                  }}
                  title={isBlurredHidden ? '點擊偷看字幕' : undefined}
                  className={`group/dock flex-1 min-w-0 ${dockEnClass} font-semibold leading-snug text-slate-100 ${
                    isBlurredHidden
                      ? subtitleMode === 'blind-listen'
                        ? 'blur-md select-none cursor-pointer sm:hover:blur-none transition [&_*]:pointer-events-none'
                        : 'blur-[3px] select-none cursor-pointer sm:hover:blur-none transition [&_*]:pointer-events-none'
                      : ''
                  }`}
                >
                  <InlineKeywordHighlighter
                    sentence={dockSub}
                    savedWordSet={savedWordSet}
                    onSelectKeyword={onSelectKeyword}
                    onLookupAnyWord={onLookupAnyWord}
                    darkOverlay
                  />
                </div>
                <div className="shrink-0 flex items-center gap-1">
                  {isBlurMode && (
                    <button
                      type="button"
                      onClick={() => setPeekBlur((v) => !v)}
                      aria-pressed={peekBlur}
                      aria-label={peekBlur ? '隱藏字幕遮罩' : '偷看字幕'}
                      title={peekBlur ? '重新遮蔽' : '偷看字幕'}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold bg-white/10 hover:bg-white/15 text-slate-200 transition cursor-pointer"
                    >
                      {peekBlur ? (
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span className="hidden xs:inline sm:inline">
                        {peekBlur ? '隱藏' : '偷看'}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenTutorDialog(dockSub)}
                    title="AI 家教深度拆解這句話"
                    aria-label="AI 拆解當前字幕"
                    className="inline-flex items-center gap-1 px-2.5 py-1 sm:px-2 rounded-md text-[11px] font-semibold bg-white/10 hover:bg-indigo-500/25 text-indigo-300 transition cursor-pointer"
                  >
                    <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">拆解</span>
                  </button>
                </div>
              </div>

              {(subtitleMode === 'bilingual' || subtitleMode === 'cloze-blur') && (
                <p
                  onClick={() => {
                    if (isBlurredHidden) setPeekBlur(true);
                  }}
                  className={`${dockZhClass} text-indigo-200/90 leading-snug ${
                    subtitleMode === 'cloze-blur' && !peekBlur
                      ? 'blur-xs sm:hover:blur-none transition cursor-pointer'
                      : ''
                  }`}
                >
                  {dockSub.zh}
                </p>
              )}

              {dockSub.grammarNote && (!isBlurMode || peekBlur) && (
                <p className="text-[11px] sm:text-xs text-emerald-300/90 leading-snug line-clamp-2 sm:line-clamp-1">
                  {dockSub.grammarNote}
                </p>
              )}
            </div>
          ) : null}
        </div>
      )}

      {/* Single compact control bar */}
      <div className="px-2.5 sm:px-3 py-2 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 rounded-none sm:rounded-b-2xl space-y-2">
        {/* Custom scrubber in AI voice simulator mode */}
        {engineMode === 'tts-simulator' && (
          <div className="flex items-center gap-2.5 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="w-11 text-right">{formatTime(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={maxTimeline}
              step={0.1}
              value={Math.min(currentTime, maxTimeline)}
              aria-label="播放進度"
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                currentTimeRef.current = val;
                callbacksRef.current.onTimeUpdate(val);
                lastSpokenSubIdRef.current = null;
                window.speechSynthesis?.cancel();
              }}
              className="flex-1 h-2 sm:h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full accent-indigo-600 cursor-pointer"
            />
            <span className="w-11">{formatTime(maxTimeline)}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
          {/* Playback controls */}
          <div className="flex items-center gap-1 flex-wrap">
            <button
              type="button"
              onClick={jumpToPrevSentence}
              aria-label="上一句"
              title="上一句 (←)"
              className={iconBtn}
            >
              <SkipBack className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPlaying ? '暫停 (空白鍵)' : '播放 (空白鍵)'}
              title={isPlaying ? '暫停 (Space)' : '播放 (Space)'}
              className="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center transition cursor-pointer shrink-0"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={jumpToNextSentence}
              aria-label="下一句"
              title="下一句 (→)"
              className={iconBtn}
            >
              <SkipForward className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={replayCurrentSentence}
              aria-label="重播當前句 (R)"
              title="重播本句 (R)"
              className={iconBtn}
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onToggleSentenceLoop}
              aria-pressed={sentenceLoop}
              title="單句循環 (L)"
              className={`ml-0.5 inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-2 sm:py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                sentenceLoop
                  ? 'bg-amber-500/15 border-amber-500/50 text-amber-700 dark:text-amber-300'
                  : 'border-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
              }`}
            >
              <Repeat className="w-3.5 h-3.5" aria-hidden="true" />
              循環
            </button>

            {/* Mobile compact tap-to-cycle playback rate */}
            <button
              type="button"
              onClick={cyclePlaybackRate}
              aria-label={`切換播放速度（目前 ${playbackRate}x）`}
              title="點擊切換播放倍速"
              className="sm:hidden px-2.5 py-1.5 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-mono font-bold transition cursor-pointer"
            >
              {playbackRate}x
            </button>

            {/* Desktop speed selector */}
            <div className="ml-1 hidden sm:inline-flex items-center gap-0.5 text-xs" role="group" aria-label="播放速度">
              <Gauge className="w-3.5 h-3.5 text-slate-400 mr-0.5" aria-hidden="true" />
              {SPEED_OPTIONS.map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => callbacksRef.current.onPlaybackRateChange(rate)}
                  aria-pressed={playbackRate === rate}
                  className={`px-1.5 py-0.5 rounded-md font-medium cursor-pointer ${
                    playbackRate === rate
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-indigo-500'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>

          {/* Right side: Sync <details> menu, Engine switch, Desktop layout modes */}
          <div className="flex items-center gap-1 text-xs">
            {/* Compact native <details> sync & preference disclosure (content-first noise reduction) */}
            <details ref={syncDetailsRef} className="relative">
              <summary
                title="字幕時間軸微調與觀影偏好"
                className={`list-none inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-2 sm:py-1 rounded-lg font-semibold transition cursor-pointer select-none ${
                  subtitleOffset !== 0
                    ? 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {subtitleOffset === 0
                    ? '微調'
                    : `${subtitleOffset > 0 ? '+' : ''}${subtitleOffset.toFixed(1)}s`}
                </span>
              </summary>
              <div className="fixed sm:absolute left-3 right-3 sm:left-auto sm:right-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] sm:bottom-full sm:mb-2 sm:w-72 p-3.5 sm:p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl z-50 space-y-3 text-xs">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    <span>字幕時間軸微調</span>
                    <span className="font-mono text-indigo-600 dark:text-indigo-400">
                      {subtitleOffset > 0 ? '+' : ''}
                      {subtitleOffset.toFixed(1)}s
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-1">
                    {OFFSET_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => onChangeSubtitleOffset(preset)}
                        className={`py-2 sm:py-1 rounded-md font-mono text-[11px] font-semibold transition cursor-pointer ${
                          Math.abs(subtitleOffset - preset) < 0.05
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-indigo-500/15'
                        }`}
                      >
                        {preset > 0 ? `+${preset}` : preset === 0 ? '0s' : preset}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile quick speed picker */}
                <div className="sm:hidden space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <span className="block text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    播放語速
                  </span>
                  <div className="grid grid-cols-4 gap-1">
                    {SPEED_OPTIONS.map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => callbacksRef.current.onPlaybackRateChange(rate)}
                        className={`py-2 rounded-md font-mono text-[11px] font-semibold transition cursor-pointer ${
                          playbackRate === rate
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {rate}x
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <label className="flex items-center justify-between gap-2 py-1.5 cursor-pointer">
                    <span className="text-slate-700 dark:text-slate-200 font-medium">
                      點字查詞時自動暫停
                    </span>
                    <input
                      type="checkbox"
                      checked={autoPauseOnLookup}
                      onChange={onToggleAutoPauseOnLookup}
                      className="w-4 h-4 rounded accent-indigo-600 cursor-pointer"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 py-1.5 cursor-pointer">
                    <span className="text-slate-700 dark:text-slate-200 font-medium">
                      影片下方互動字幕列
                    </span>
                    <input
                      type="checkbox"
                      checked={showSubtitleDock}
                      onChange={onToggleSubtitleDock}
                      className="w-4 h-4 rounded accent-indigo-600 cursor-pointer"
                    />
                  </label>
                  {onTogglePinPlayerOnMobile && (
                    <label className="lg:hidden flex items-center justify-between gap-2 py-1.5 cursor-pointer">
                      <span className="text-slate-700 dark:text-slate-200 font-medium">
                        捲動時釘選影片於頂部
                      </span>
                      <input
                        type="checkbox"
                        checked={pinPlayerOnMobile}
                        onChange={onTogglePinPlayerOnMobile}
                        className="w-4 h-4 rounded accent-indigo-600 cursor-pointer"
                      />
                    </label>
                  )}
                </div>
              </div>
            </details>

            <button
              type="button"
              onClick={() => {
                if (engineMode === 'youtube') {
                  try {
                    ytPlayerRef.current?.pauseVideo?.();
                  } catch {
                    // ignore
                  }
                  callbacksRef.current.onEngineModeChange('tts-simulator');
                } else {
                  callbacksRef.current.onEngineModeChange('youtube');
                }
              }}
              aria-label={engineMode === 'youtube' ? '切換為 AI 語音播講' : '切換回 YouTube 原音'}
              title={
                engineMode === 'youtube'
                  ? '目前：YouTube 原音（點擊切換 AI 播講）'
                  : '目前：AI 播講（點擊切換 YouTube 原音）'
              }
              className={iconBtn}
            >
              {engineMode === 'youtube' ? (
                <Tv className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Radio className="w-4 h-4 text-emerald-500" aria-hidden="true" />
              )}
            </button>

            <div
              role="group"
              aria-label="版面配置"
              className="hidden lg:inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-800"
            >
              {layoutOptions.map((opt) => {
                const Icon = opt.icon;
                const selected = cinemaMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    title={opt.title}
                    aria-pressed={selected}
                    onClick={() =>
                      onCinemaModeChange(
                        selected && opt.id !== 'standard' ? 'standard' : opt.id
                      )
                    }
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md font-semibold transition cursor-pointer ${
                      selected
                        ? 'bg-white dark:bg-slate-950 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {selected && opt.id === 'fullscreen-cinema' ? (
                      <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span className="hidden sm:inline">
                      {selected && opt.id === 'fullscreen-cinema' ? '退出' : opt.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {canToggleSidebar && (
              <button
                type="button"
                onClick={onToggleSidebarInCinema}
                aria-label={showSidebarInCinema ? '收合字幕欄' : '展開字幕欄'}
                title={showSidebarInCinema ? '收合字幕欄，影片更大' : '展開字幕欄'}
                className={`hidden lg:inline-flex ${iconBtn}`}
              >
                {showSidebarInCinema ? (
                  <PanelRightClose className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <PanelRightOpen className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {ytError && (
        <div className="px-3.5 py-2 bg-amber-500/10 border-t border-amber-500/20 text-amber-700 dark:text-amber-300 text-xs flex flex-wrap items-center justify-between gap-2 rounded-b-2xl">
          <span>{ytError}</span>
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold underline hover:text-amber-500"
          >
            在 YouTube 開啟原片
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
};
