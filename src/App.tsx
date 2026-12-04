import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Mic,
  HelpCircle,
  Settings,
  Search,
  GraduationCap,
  Volume2,
  CheckCircle2,
  Sun,
  Moon,
  RefreshCw,
  Video,
  Wand2,
  Trash2,
  BookmarkPlus,
  BookmarkCheck,
  FileText,
  Snail,
  X,
  Type as TypeIcon,
  Captions,
  Plus
} from 'lucide-react';
import {
  FocusMode,
  KeywordItem,
  PlayerEngineMode,
  SavedWordItem,
  SubtitleDisplayMode,
  SubtitleItem,
  VideoLesson
} from './types';
import { CURATED_VIDEOS } from './data/curatedVideos';
import { CinemaLayoutMode, DualEnginePlayer } from './components/DualEnginePlayer';
import { InlineKeywordHighlighter } from './components/InlineKeywordHighlighter';
import { ShadowingStudio } from './components/ShadowingStudio';
import { VocabularyVault } from './components/VocabularyVault';
import { QuizArena } from './components/QuizArena';
import {
  WordCardModal,
  SentenceTutorDialog,
  SettingsAndCustomTranscriptDialog
} from './components/Dialogs';
import {
  loadCachedLessonsClientFallback,
  analyzeYoutubeInBrowser,
  extendYoutubeAnalysisWindow,
  extractStartTimeClient,
  lookupWordInContext
} from './services/clientAnalyzer';

const STORAGE_KEYS = {
  SAVED_WORDS: 'tubefluent_saved_words_v1',
  API_KEY: 'tubefluent_gemini_api_key_v1',
  CUSTOM_LESSONS: 'tubefluent_custom_lessons_v7',
  SUBTITLE_OFFSETS: 'tubefluent_subtitle_offsets_v1',
  THEME: 'tubefluent_theme_v1'
};

type StudioTab = 'sentence' | 'vocabulary' | 'shadowing' | 'quiz' | 'summary';
type MobilePanelTab = 'subtitles' | StudioTab;

const formatClock = (sec: number) => {
  const total = Math.max(0, Math.floor(sec));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = String(m).padStart(h > 0 ? 2 : 1, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
};

const speak = (text: string, rate = 1) => {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = rate;
  window.speechSynthesis.speak(u);
};

/** Keep one lesson per YouTube video: user-analyzed lessons win over cached, else longest wins. */
const dedupeByVideo = (lessons: VideoLesson[]) => {
  const map = new Map<string, VideoLesson>();
  for (const lesson of lessons) {
    const prev = map.get(lesson.videoId);
    if (!prev) {
      map.set(lesson.videoId, lesson);
    } else if (!lesson.cached && prev.cached) {
      map.set(lesson.videoId, lesson);
    } else if (
      Boolean(lesson.cached) === Boolean(prev.cached) &&
      lesson.subtitles.length > prev.subtitles.length
    ) {
      map.set(lesson.videoId, lesson);
    }
  }
  return Array.from(map.values());
};

export function App() {
  const [customLessons, setCustomLessons] = useState<VideoLesson[]>(() => {
    try {
      localStorage.removeItem('tubefluent_custom_lessons_v1');
      localStorage.removeItem('tubefluent_custom_lessons_v2');
      localStorage.removeItem('tubefluent_custom_lessons_v3');
      localStorage.removeItem('tubefluent_custom_lessons_v4');
      localStorage.removeItem('tubefluent_custom_lessons_v5');
      localStorage.removeItem('tubefluent_custom_lessons_v6');
      const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_LESSONS);
      if (!raw) return [];
      const parsed: VideoLesson[] = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter(
            (l) =>
              Array.isArray(l?.subtitles) &&
              !l.subtitles.some((s) => s.zh?.includes('雙語同步導讀'))
          )
        : [];
    } catch {
      return [];
    }
  });
  // IDs of lessons that come from the server / static cache (no need to persist them locally)
  const cachedLessonIdsRef = useRef<Set<string>>(new Set());

  const allLessons = useMemo(
    () => dedupeByVideo([...customLessons, ...CURATED_VIDEOS]),
    [customLessons]
  );

  const [currentVideoId, setCurrentVideoId] = useState<string>(allLessons[0].videoId);
  const currentLesson = useMemo(
    () => allLessons.find((v) => v.videoId === currentVideoId) || allLessons[0],
    [allLessons, currentVideoId]
  );

  // Player & sync
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sentenceLoop, setSentenceLoop] = useState(false);
  const [engineMode, setEngineMode] = useState<PlayerEngineMode>('youtube');
  const [playbackRate, setPlaybackRate] = useState(1);
  const [seekRequest, setSeekRequest] = useState<{ time: number; seq: number } | null>(null);

  // Layout & responsive viewport breakpoint
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window === 'undefined' ? true : window.matchMedia('(min-width: 1024px)').matches
  );
  const [cinemaMode, setCinemaMode] = useState<CinemaLayoutMode>('standard');
  const [showSidebarInCinema, setShowSidebarInCinema] = useState(true);
  const [subtitleFontScale, setSubtitleFontScale] = useState<'normal' | 'large' | 'xl'>('large');
  const [studioTab, setStudioTab] = useState<StudioTab>('sentence');
  const [mobilePanelTab, setMobilePanelTab] = useState<MobilePanelTab>('subtitles');
  const [mobileUrlBarOpen, setMobileUrlBarOpen] = useState(false);
  const [pinPlayerOnMobile, setPinPlayerOnMobile] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onResize = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onResize);
    return () => mq.removeEventListener('change', onResize);
  }, []);

  // Subtitle list
  const [subtitleMode, setSubtitleMode] = useState<SubtitleDisplayMode>('bilingual');
  const [autoScroll, setAutoScroll] = useState(true);
  const [subtitleSearch, setSubtitleSearch] = useState('');

  // Analysis & watch-first preferences
  const [youtubeUrlInput, setYoutubeUrlInput] = useState('');
  const [focusMode, setFocusMode] = useState<FocusMode>('tech-interview');
  const [analyzing, setAnalyzing] = useState(false);
  const [extendingWindow, setExtendingWindow] = useState(false);
  const [analyzeStep, setAnalyzeStep] = useState(0);
  const [analyzeProgressLabel, setAnalyzeProgressLabel] = useState('');
  const [analyzeBanner, setAnalyzeBanner] = useState<{
    type: 'info' | 'warning' | 'success';
    text: string;
  } | null>(null);

  const [subtitleOffsets, setSubtitleOffsets] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SUBTITLE_OFFSETS);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [autoPauseOnLookup, setAutoPauseOnLookup] = useState(true);
  const [showSubtitleDock, setShowSubtitleDock] = useState(true);
  const wasPlayingBeforeLookupRef = useRef(false);
  const [autoPausedForLookup, setAutoPausedForLookup] = useState(false);
  const [wordLookupLoading, setWordLookupLoading] = useState(false);

  const [savedWords, setSavedWords] = useState<SavedWordItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SAVED_WORDS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [apiKey, setApiKey] = useState<string>(
    () => localStorage.getItem(STORAGE_KEYS.API_KEY) || ''
  );
  const [selectedKeywordModal, setSelectedKeywordModal] = useState<{
    keyword: KeywordItem;
    sentence: SubtitleItem;
  } | null>(null);
  const [tutorSentence, setTutorSentence] = useState<SubtitleItem | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Theme state machine: follows system preference by default; persists only explicit light/dark overrides
  const [systemScheme, setSystemScheme] = useState<'light' | 'dark'>(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  );

  const [themeOverride, setThemeOverride] = useState<'light' | 'dark' | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.THEME);
      return stored === 'dark' || stored === 'light' ? stored : null;
    } catch {
      return null;
    }
  });

  const effectiveTheme: 'light' | 'dark' = themeOverride ?? systemScheme;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SUBTITLE_OFFSETS, JSON.stringify(subtitleOffsets));
    } catch {
      // ignore
    }
  }, [subtitleOffsets]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = (e: MediaQueryListEvent) => {
      setSystemScheme(e.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', onSystemChange);
    return () => mq.removeEventListener('change', onSystemChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (themeOverride === 'dark' || themeOverride === 'light') {
      root.setAttribute('data-theme', themeOverride);
      root.classList.toggle('dark', themeOverride === 'dark');
      if (meta) meta.setAttribute('content', themeOverride);
      try {
        localStorage.setItem(STORAGE_KEYS.THEME, themeOverride);
      } catch {
        // ignore
      }
    } else {
      root.removeAttribute('data-theme');
      root.classList.toggle('dark', systemScheme === 'dark');
      if (meta) meta.setAttribute('content', 'light dark');
      try {
        localStorage.removeItem(STORAGE_KEYS.THEME);
      } catch {
        // ignore
      }
    }
  }, [themeOverride, systemScheme]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEYS.THEME) return;
      setThemeOverride(
        e.newValue === 'dark' || e.newValue === 'light' ? e.newValue : null
      );
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const handleToggleTheme = () => {
    const target = effectiveTheme === 'dark' ? 'light' : 'dark';
    setThemeOverride(target === systemScheme ? null : target);
  };

  const handleSelectTheme = (mode: 'system' | 'light' | 'dark') => {
    setThemeOverride(mode === 'system' ? null : mode);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SAVED_WORDS, JSON.stringify(savedWords));
    } catch {
      // ignore storage quota errors
    }
  }, [savedWords]);

  // Persist only user-analyzed lessons (cached ones are re-fetched on load and are too big for localStorage)
  useEffect(() => {
    try {
      const userOnly = customLessons
        .filter((l) => !cachedLessonIdsRef.current.has(l.id))
        .slice(0, 6);
      localStorage.setItem(STORAGE_KEYS.CUSTOM_LESSONS, JSON.stringify(userOnly));
    } catch {
      // ignore storage quota errors
    }
  }, [customLessons]);

  // Auto-dismiss success banners
  useEffect(() => {
    if (analyzeBanner?.type !== 'success') return;
    const t = window.setTimeout(() => setAnalyzeBanner(null), 5000);
    return () => window.clearTimeout(t);
  }, [analyzeBanner]);

  const handleSaveApiKey = (newKey: string) => {
    setApiKey(newKey);
    try {
      localStorage.setItem(STORAGE_KEYS.API_KEY, newKey);
    } catch {
      // ignore
    }
  };

  // Load full-length cached lessons (dev server API, or static ./cache on GitHub Pages) and merge
  useEffect(() => {
    const applyItems = (items: VideoLesson[]) => {
      if (!items.length) return;
      items.forEach((it) => cachedLessonIdsRef.current.add(it.id));
      setCustomLessons((prev) => {
        const cachedVideoIds = new Set(items.map((i) => i.videoId));
        return [
          ...items,
          ...prev.filter((p) => !cachedVideoIds.has(p.videoId) || p.cached === false)
        ];
      });
    };
    fetch('/api/cache?full=1')
      .then((r) => {
        const ct = r.headers.get('content-type') || '';
        if (!r.ok || !ct.includes('application/json')) throw new Error('STATIC');
        return r.json();
      })
      .then((data) => applyItems(Array.isArray(data?.items) ? data.items : []))
      .catch(async () => applyItems(await loadCachedLessonsClientFallback()));
  }, []);

  // Sync state when the user leaves browser fullscreen with Esc
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setCinemaMode((prev) => (prev === 'fullscreen-cinema' ? 'standard' : prev));
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleChangeCinemaMode = (nextMode: CinemaLayoutMode) => {
    setCinemaMode(nextMode);
    if (nextMode !== 'standard') setShowSidebarInCinema(true);
    try {
      if (nextMode === 'fullscreen-cinema') {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.().catch(() => {});
        }
      } else if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
    } catch {
      // ignore if blocked
    }
  };

  const selectLesson = (videoId: string) => {
    setCurrentVideoId(videoId);
    setCurrentTime(0);
    setIsPlaying(false);
    setSubtitleSearch('');
  };

  const currentOffset = subtitleOffsets[currentLesson.videoId] ?? 0;
  const effectiveTime = currentTime + currentOffset;

  const handleChangeSubtitleOffset = (nextOffset: number) => {
    setSubtitleOffsets((prev) => ({
      ...prev,
      [currentLesson.videoId]: nextOffset
    }));
  };

  // Exact active subtitle (with 80ms lookahead + smooth 1.2s inter-sentence gap latch, silent during intro)
  const activeSubtitle = useMemo(() => {
    const subs = currentLesson.subtitles;
    if (subs.length === 0) return undefined;
    if (effectiveTime < subs[0].start - 0.35) return undefined;

    const direct = subs.find(
      (s) => effectiveTime + 0.08 >= s.start && effectiveTime + 0.08 < s.end
    );
    if (direct) return direct;

    for (let i = subs.length - 1; i >= 0; i--) {
      const cur = subs[i];
      const next = subs[i + 1];
      if (
        effectiveTime >= cur.end &&
        effectiveTime - cur.end <= 1.2 &&
        (!next || effectiveTime < next.start - 0.08)
      ) {
        return cur;
      }
    }
    return undefined;
  }, [currentLesson.subtitles, effectiveTime]);

  // Latched subtitle: holds the last spoken sentence during longer pauses and defaults to the first one
  const latchedSubtitle = useMemo(() => {
    if (activeSubtitle) return activeSubtitle;
    const subs = currentLesson.subtitles;
    if (subs.length === 0) return undefined;
    for (let i = subs.length - 1; i >= 0; i--) {
      if (subs[i].start <= effectiveTime) return subs[i];
    }
    return subs[0];
  }, [activeSubtitle, currentLesson.subtitles, effectiveTime]);

  // Strictly only show keywords that belong to the current sentence so "本句解析" 100% matches the active subtitle
  const contextualKeywords = useMemo(() => {
    if (!latchedSubtitle) return [];
    const items: Array<{ keyword: KeywordItem; sentence: SubtitleItem; isPreview: boolean }> = [];
    const seen = new Set<string>();
    const lowerEn = latchedSubtitle.en.toLowerCase();
    for (const kw of latchedSubtitle.keywords || []) {
      const k = kw.lemma.toLowerCase();
      if (seen.has(k)) continue;
      if (!lowerEn.includes(kw.word.trim().toLowerCase()) && !lowerEn.includes(k)) continue;
      seen.add(k);
      items.push({ keyword: kw, sentence: latchedSubtitle, isPreview: false });
    }
    return items;
  }, [latchedSubtitle]);

  const isTheaterSplit = cinemaMode === 'theater-split';
  const isTheaterBottom = cinemaMode === 'theater-bottom';
  const isTheaterAny = isTheaterSplit || isTheaterBottom;
  const isFullscreenCinema = cinemaMode === 'fullscreen-cinema';
  const isSidebarVisible =
    cinemaMode === 'standard' || isTheaterBottom || showSidebarInCinema;
  const isSubtitleListVisible = isDesktop ? isSidebarVisible : mobilePanelTab === 'subtitles';

  // Smooth auto-scroll of the subtitle list
  const subtitleListRef = useRef<HTMLDivElement | null>(null);
  const subtitleItemRefs = useRef<Record<number, HTMLDivElement | null>>({});
  useEffect(() => {
    if (!autoScroll || !isSubtitleListVisible || !activeSubtitle) return;
    const node = subtitleItemRefs.current[activeSubtitle.id];
    const list = subtitleListRef.current;
    if (node && list) {
      const top = node.offsetTop - list.clientHeight / 2 + node.clientHeight / 2;
      list.scrollTo({ top, behavior: 'smooth' });
    }
  }, [activeSubtitle?.id, autoScroll, isSubtitleListVisible]);

  const triggerSeek = (subtitleSeconds: number) => {
    const videoTarget = Math.max(0, Number((subtitleSeconds - currentOffset).toFixed(2)));
    setSeekRequest({ time: videoTarget, seq: Date.now() });
  };

  // Watch-first non-intrusive lookup helpers (auto-pause when clicking a word & auto-resume on close)
  const lookupSeqRef = useRef(0);

  const pauseForLookup = () => {
    if (autoPauseOnLookup && isPlaying) {
      wasPlayingBeforeLookupRef.current = true;
      setAutoPausedForLookup(true);
      setIsPlaying(false);
    } else if (!wasPlayingBeforeLookupRef.current) {
      setAutoPausedForLookup(false);
    }
  };

  const resumeAfterLookup = () => {
    lookupSeqRef.current += 1;
    setWordLookupLoading(false);
    if (wasPlayingBeforeLookupRef.current) {
      wasPlayingBeforeLookupRef.current = false;
      setAutoPausedForLookup(false);
      setIsPlaying(true);
    } else {
      setAutoPausedForLookup(false);
    }
  };

  const handleSelectKeyword = (keyword: KeywordItem, sentence: SubtitleItem) => {
    lookupSeqRef.current += 1;
    pauseForLookup();
    setWordLookupLoading(false);
    setSelectedKeywordModal({ keyword, sentence });
  };

  const handleLookupAnyWord = async (rawWord: string, sentence: SubtitleItem) => {
    const cleanWord = rawWord.replace(/^[^A-Za-z]+|[^A-Za-z'-]+$/g, '').trim();
    if (!cleanWord) return;

    // Reuse existing curated card if this clicked word matches one on the sentence
    const lower = cleanWord.toLowerCase();
    const existing = (sentence.keywords || []).find(
      (kw) => kw.word.toLowerCase() === lower || kw.lemma.toLowerCase() === lower
    );
    if (existing) {
      handleSelectKeyword(existing, sentence);
      return;
    }

    const seq = ++lookupSeqRef.current;
    pauseForLookup();
    setWordLookupLoading(true);
    setSelectedKeywordModal({
      keyword: {
        word: cleanWord,
        lemma: lower,
        pos: '...',
        phonetic: '',
        meaning: '',
        exampleEn: '',
        exampleZh: ''
      },
      sentence
    });

    const effectiveKey = (apiKey || localStorage.getItem(STORAGE_KEYS.API_KEY) || '').trim();
    const resolvedKw = await lookupWordInContext({
      word: cleanWord,
      sentenceEn: sentence.en,
      sentenceZh: sentence.zh,
      apiKey: effectiveKey
    });

    if (lookupSeqRef.current !== seq) return;
    setWordLookupLoading(false);
    setSelectedKeywordModal({ keyword: resolvedKw, sentence });
  };

  const handleOpenTutorSentence = (sentence: SubtitleItem) => {
    pauseForLookup();
    setTutorSentence(sentence);
  };

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return;
      if (document.querySelector('dialog[open]')) return;

      const subs = currentLesson.subtitles;
      const currIdx = latchedSubtitle ? subs.findIndex((s) => s.id === latchedSubtitle.id) : 0;

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          setIsPlaying((prev) => !prev);
          break;
        case 'ArrowLeft':
          if (!subs.length) return;
          e.preventDefault();
          triggerSeek(subs[Math.max(0, currIdx - 1)].start);
          break;
        case 'ArrowRight':
          if (!subs.length) return;
          e.preventDefault();
          triggerSeek(subs[Math.min(subs.length - 1, currIdx + 1)].start);
          break;
        case 'KeyL':
          e.preventDefault();
          setSentenceLoop((prev) => !prev);
          break;
        case 'KeyM':
          e.preventDefault();
          setSubtitleMode((prev) =>
            prev === 'bilingual'
              ? 'en-only'
              : prev === 'en-only'
                ? 'cloze-blur'
                : prev === 'cloze-blur'
                  ? 'blind-listen'
                  : 'bilingual'
          );
          break;
        case 'KeyR':
          if (!latchedSubtitle) return;
          e.preventDefault();
          triggerSeek(latchedSubtitle.start);
          setIsPlaying(true);
          break;
        case 'KeyT':
          e.preventDefault();
          handleChangeCinemaMode(cinemaMode === 'theater-split' ? 'standard' : 'theater-split');
          break;
        case 'KeyF':
          e.preventDefault();
          handleChangeCinemaMode(
            cinemaMode === 'fullscreen-cinema' ? 'standard' : 'fullscreen-cinema'
          );
          break;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [latchedSubtitle, currentLesson.subtitles, cinemaMode, currentOffset]);

  const savedWordSet = useMemo(
    () => new Set(savedWords.map((w) => w.lemma.toLowerCase())),
    [savedWords]
  );

  const handleToggleSaveWord = (kw: KeywordItem, sentence: SubtitleItem) => {
    const key = kw.lemma.toLowerCase();
    setSavedWords((prev) => {
      if (prev.some((item) => item.lemma.toLowerCase() === key)) {
        return prev.filter((item) => item.lemma.toLowerCase() !== key);
      }
      return [
        {
          ...kw,
          savedAt: new Date().toISOString(),
          sourceVideoId: currentLesson.videoId,
          sourceVideoTitle: currentLesson.title,
          sourceSentenceEn: sentence.en,
          sourceSentenceZh: sentence.zh,
          sourceTimestamp: sentence.start
        },
        ...prev
      ];
    });
  };

  const handleRemoveSavedWord = (lemma: string) => {
    const key = lemma.toLowerCase();
    setSavedWords((prev) => prev.filter((w) => w.lemma.toLowerCase() !== key));
  };

  const handleAnalyzeYoutube = async (options?: {
    customUrl?: string;
    customTitle?: string;
    customTranscript?: string;
    forceRefresh?: boolean;
    overrideApiKey?: string;
  }) => {
    const targetUrl = (options?.customUrl ?? youtubeUrlInput).trim();
    if (!targetUrl && !options?.customTranscript) return;

    const effectiveApiKey = (
      options?.overrideApiKey ??
      apiKey ??
      localStorage.getItem(STORAGE_KEYS.API_KEY) ??
      ''
    ).trim();

    const startSec = extractStartTimeClient(targetUrl);

    setMobileUrlBarOpen(false);
    setAnalyzing(true);
    setAnalyzeStep(1);
    setAnalyzeProgressLabel('正在擷取影片資訊與字幕');
    setAnalyzeBanner(null);

    const stepTimer1 = window.setTimeout(() => setAnalyzeStep((s) => Math.max(s, 2)), 900);
    const stepTimer2 = window.setTimeout(() => setAnalyzeStep((s) => Math.max(s, 3)), 2000);
    const stepTimer3 = window.setTimeout(() => setAnalyzeStep((s) => Math.max(s, 4)), 3400);

    try {
      let newLesson: VideoLesson | null = null;

      try {
        const res = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            urlOrId: targetUrl,
            focusMode,
            apiKey: effectiveApiKey,
            customTranscript: options?.customTranscript || '',
            customTitle: options?.customTitle || '',
            forceRefresh: Boolean(options?.forceRefresh)
          })
        });

        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) throw new Error('STATIC_HOST_FALLBACK');

        const data = await res.json();
        if (!res.ok) {
          if (effectiveApiKey) {
            throw new Error('TRY_BROWSER_GEMINI');
          }
          if (data.error === 'CAPTION_FETCH_FAILED') {
            setAnalyzeBanner({ type: 'warning', text: data.message });
            setSettingsOpen(true);
            return;
          }
          throw new Error(data.message || 'BACKEND_ERROR');
        }
        newLesson = data;
      } catch {
        newLesson = await analyzeYoutubeInBrowser({
          urlOrId: targetUrl,
          focusMode,
          apiKey: effectiveApiKey,
          customTranscript: options?.customTranscript,
          customTitle: options?.customTitle,
          onProgress: ({ step, label }) => {
            setAnalyzeStep(step);
            setAnalyzeProgressLabel(label);
          }
        });
      }

      if (!newLesson) return;
      const lesson = newLesson;

      setCustomLessons((prev) => [
        lesson,
        ...prev.filter((item) => item.videoId !== lesson.videoId)
      ]);
      selectLesson(lesson.videoId);
      if (startSec > 0) {
        setSeekRequest({ time: startSec, seq: Date.now() });
      }
      setEngineMode('youtube');
      setYoutubeUrlInput('');
      setAnalyzeBanner({
        type: 'success',
        text: `${lesson.cached ? '已載入' : '解析完成'}「${lesson.title}」・共 ${lesson.subtitles.length} 句${
          lesson.hasMoreWindows ? '（可於字幕列表底部繼續解析後續片段）' : ''
        }`
      });
    } catch (err: any) {
      const msg = String(err?.message || '');
      const cleanMessage = msg
        .replace(/^(?:GEMINI_KEY_INVALID|GEMINI_QUOTA_EXCEEDED|GEMINI_CALL_FAILED):\s*/, '')
        .trim();

      setAnalyzeBanner({
        type: 'warning',
        text:
          msg === 'STATIC_HOST_NEEDS_API_KEY'
            ? '公開靜態網頁解析新 YouTube 影片需使用 Gemini API Key：請在彈出視窗填入免費金鑰（自動儲存於本機），或直接貼上 YouTube「顯示轉錄稿」文字。'
            : cleanMessage || '影片解析失敗，請確認網址，或在「設定」填入有效的 Gemini API Key / 貼上字幕匯入。'
      });
      setSettingsOpen(true);
    } finally {
      window.clearTimeout(stepTimer1);
      window.clearTimeout(stepTimer2);
      window.clearTimeout(stepTimer3);
      setAnalyzing(false);
      setAnalyzeStep(0);
      setAnalyzeProgressLabel('');
    }
  };

  const handleExtendLesson = async () => {
    if (!currentLesson.hasMoreWindows || extendingWindow || analyzing) return;
    const effectiveApiKey = (apiKey || localStorage.getItem(STORAGE_KEYS.API_KEY) || '').trim();
    if (!effectiveApiKey) {
      setSettingsOpen(true);
      return;
    }

    setExtendingWindow(true);
    setAnalyzing(true);
    setAnalyzeStep(2);
    setAnalyzeProgressLabel('正在接續聽譯後續 3 分鐘片段');
    setAnalyzeBanner(null);

    try {
      const updated = await extendYoutubeAnalysisWindow({
        lesson: currentLesson,
        apiKey: effectiveApiKey,
        onProgress: ({ step, label }) => {
          setAnalyzeStep(step);
          setAnalyzeProgressLabel(label);
        }
      });
      setCustomLessons((prev) => [
        updated,
        ...prev.filter((item) => item.videoId !== updated.videoId)
      ]);
      setAnalyzeBanner({
        type: 'success',
        text: `已擴充解析至共 ${updated.subtitles.length} 句`
      });
    } catch (err: any) {
      const msg = String(err?.message || '')
        .replace(/^(?:GEMINI_KEY_INVALID|GEMINI_QUOTA_EXCEEDED|GEMINI_CALL_FAILED):\s*/, '')
        .trim();
      setAnalyzeBanner({
        type: 'warning',
        text: msg || '接續解析失敗，請稍候再試（可能暫時達到每分鐘免費額度上限）。'
      });
    } finally {
      setExtendingWindow(false);
      setAnalyzing(false);
      setAnalyzeStep(0);
      setAnalyzeProgressLabel('');
    }
  };

  const filteredSubtitles = useMemo(() => {
    const q = subtitleSearch.trim().toLowerCase();
    if (!q) return currentLesson.subtitles;
    return currentLesson.subtitles.filter(
      (s) =>
        s.en.toLowerCase().includes(q) ||
        s.zh.toLowerCase().includes(q) ||
        s.keywords.some(
          (k) => k.lemma.toLowerCase().includes(q) || k.meaning.toLowerCase().includes(q)
        )
    );
  }, [currentLesson.subtitles, subtitleSearch]);

  const totalVideoKeywords = useMemo(() => {
    const seen = new Set<string>();
    for (const s of currentLesson.subtitles) {
      for (const k of s.keywords || []) {
        seen.add(k.lemma.toLowerCase());
      }
    }
    return seen.size;
  }, [currentLesson.subtitles]);

  const isPreviewLesson = currentLesson.subtitles.length < 15;

  const enFontSizeClass =
    subtitleFontScale === 'xl'
      ? 'text-base sm:text-lg'
      : subtitleFontScale === 'large'
        ? 'text-[15px] sm:text-base'
        : 'text-sm';

  const zhFontSizeClass =
    subtitleFontScale === 'xl'
      ? 'text-sm sm:text-base'
      : subtitleFontScale === 'large'
        ? 'text-[13px] sm:text-sm'
        : 'text-xs sm:text-[13px]';

  const panelCard =
    'rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm';

  /* ---------------- Shared study panel body (desktop + mobile) ---------------- */
  const renderStudyTabBody = (activeTab: StudioTab, constrainedHeight: boolean) => (
    <>
      {activeTab === 'sentence' &&
        (latchedSubtitle ? (
          <div className="p-3.5 sm:p-4 space-y-3.5">
            {/* Compact header when Cinema Subtitle Dock already shows the active sentence above */}
            {showSubtitleDock ? (
              <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {formatClock(latchedSubtitle.start)}
                  </span>
                  <span>·</span>
                  <span>點擊字幕英文單字即可即時查詞</span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => speak(latchedSubtitle.en, 0.8)}
                    aria-label="慢速朗讀本句"
                    title="慢速朗讀 (0.8x)"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-2 sm:py-1 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Snail className="w-3.5 h-3.5" aria-hidden="true" />
                    慢速
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenTutorSentence(latchedSubtitle)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 sm:px-2.5 sm:py-1 rounded-lg text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-500/20 transition cursor-pointer"
                  >
                    <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                    AI 拆解
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-base sm:text-lg font-bold leading-relaxed text-slate-900 dark:text-white">
                    <InlineKeywordHighlighter
                      sentence={latchedSubtitle}
                      savedWordSet={savedWordSet}
                      onSelectKeyword={handleSelectKeyword}
                      onLookupAnyWord={handleLookupAnyWord}
                    />
                  </div>
                  <div className="flex items-center gap-1 shrink-0 pt-0.5">
                    <button
                      type="button"
                      onClick={() => speak(latchedSubtitle.en, 0.8)}
                      aria-label="慢速朗讀本句"
                      title="慢速朗讀 (0.8x)"
                      className="p-2 sm:p-1.5 rounded-lg text-slate-500 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <Snail className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenTutorSentence(latchedSubtitle)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-500/20 transition cursor-pointer"
                    >
                      <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                      AI 拆解
                    </button>
                  </div>
                </div>
                <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {latchedSubtitle.zh}
                </p>
              </div>
            )}

            {latchedSubtitle.grammarNote && (
              <div className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/35 border border-indigo-200/60 dark:border-indigo-900/50 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-400 mr-1.5">
                  <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                  線上家教隨堂導讀：
                </span>
                <span>{latchedSubtitle.grammarNote}</span>
              </div>
            )}

            {/* Keywords & Phrases */}
            {contextualKeywords.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
                {contextualKeywords.map(({ keyword: kw, sentence, isPreview }, idx) => {
                  const isSaved = savedWordSet.has(kw.lemma.toLowerCase());
                  const isPhrase = kw.pos === 'phr.' || kw.word.trim().includes(' ');
                  return (
                    <article
                      key={`${kw.lemma}-${idx}`}
                      className={`group/kw relative p-3 rounded-xl border transition ${
                        isPhrase
                          ? 'hover:border-emerald-400'
                          : 'hover:border-indigo-400'
                      } ${
                        isPreview
                          ? 'border-dashed border-slate-300 dark:border-slate-700'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectKeyword(kw, sentence)}
                        className="block w-full text-left cursor-pointer space-y-1"
                      >
                        <span className="flex flex-wrap items-baseline gap-x-1.5 pr-16 sm:pr-14">
                          <span
                            className={`text-sm font-extrabold ${
                              isPhrase
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-indigo-600 dark:text-indigo-400'
                            }`}
                          >
                            {kw.lemma}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                              isPhrase
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300'
                            }`}
                          >
                            {isPhrase ? '實用片語' : kw.pos}
                          </span>
                          <span className="text-[11px] font-mono text-slate-400">{kw.phonetic}</span>
                        </span>
                        <span className="block text-xs font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                          {kw.meaning}
                        </span>
                        {kw.exampleEn && (
                          <span className="block text-[11px] italic text-slate-500 dark:text-slate-400 line-clamp-1">
                            {kw.exampleEn}
                          </span>
                        )}
                      </button>
                      <div className="absolute top-1.5 right-1.5 flex items-center">
                        <button
                          type="button"
                          onClick={() => speak(kw.lemma)}
                          aria-label={`發音 ${kw.lemma}`}
                          className="p-2 sm:p-1 rounded-md text-slate-400 hover:text-indigo-500 cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleSaveWord(kw, sentence)}
                          aria-label={isSaved ? `取消收藏 ${kw.lemma}` : `收藏 ${kw.lemma}`}
                          aria-pressed={isSaved}
                          className={`p-2 sm:p-1 rounded-md cursor-pointer ${
                            isSaved ? 'text-amber-500' : 'text-slate-400 hover:text-amber-500'
                          }`}
                        >
                          {isSaved ? (
                            <BookmarkCheck className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                          ) : (
                            <BookmarkPlus className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {!latchedSubtitle.grammarNote && contextualKeywords.length === 0 && (
              <p className="text-xs text-slate-500 dark:text-slate-400 py-1">
                本句為簡短日常表達 — 可點擊字幕中任意英文單字即時查詞，或點「AI 拆解」深入分析。
              </p>
            )}
          </div>
        ) : (
          <p className="p-6 text-center text-sm text-slate-500">這部影片還沒有字幕資料。</p>
        ))}

      {activeTab === 'vocabulary' && (
        <div className={constrainedHeight ? 'p-4 max-h-[480px] custom-scroller' : 'p-3.5 sm:p-4'}>
          <VocabularyVault
            subtitles={currentLesson.subtitles}
            savedWords={savedWords}
            onToggleSaveWord={handleToggleSaveWord}
            onRemoveSavedWord={handleRemoveSavedWord}
            onJumpToTime={(sec) => {
              triggerSeek(sec);
              setIsPlaying(true);
            }}
          />
        </div>
      )}

      {activeTab === 'shadowing' && (
        <div className={constrainedHeight ? 'p-4 max-h-[480px] custom-scroller' : 'p-3.5 sm:p-4'}>
          <ShadowingStudio
            subtitles={currentLesson.subtitles}
            activeSubtitle={latchedSubtitle}
            onSelectSentence={(sub) => {
              triggerSeek(sub.start);
              setIsPlaying(false);
            }}
          />
        </div>
      )}

      {activeTab === 'quiz' && (
        <div className={constrainedHeight ? 'p-4 max-h-[480px] custom-scroller' : 'p-3.5 sm:p-4'}>
          <QuizArena
            quiz={currentLesson.quiz}
            videoId={currentLesson.id}
            onJumpToTime={(sec) => {
              triggerSeek(sec);
              setIsPlaying(true);
            }}
          />
        </div>
      )}

      {activeTab === 'summary' && (
        <div className="p-3.5 sm:p-4 space-y-3 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              {currentLesson.summary.difficultyLevel}
            </span>
            <span className="text-xs text-slate-500">
              {currentLesson.subtitles.length} 句・{totalVideoKeywords} 個重點單字
            </span>
          </div>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            {currentLesson.summary.overviewZh}
          </p>
          <ul className="space-y-1.5 text-[13px] text-slate-700 dark:text-slate-300">
            {currentLesson.summary.keyTakeaways.map((pt, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            disabled={analyzing}
            onClick={() => handleAnalyzeYoutube({ customUrl: currentLesson.videoId, forceRefresh: true })}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-indigo-500 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" aria-hidden="true" />
            重新解析這部影片
          </button>
        </div>
      )}
    </>
  );

  /* ---------------- Shared subtitle toolbar + scrollable list ---------------- */
  const renderSubtitleControlsAndList = (mobileCompact: boolean) => (
    <>
      <div className="p-2.5 border-b border-slate-200 dark:border-slate-800 space-y-2 shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div
            role="group"
            aria-label="字幕顯示模式 (M)"
            className="inline-flex items-center gap-0.5 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg text-[11px] font-semibold"
          >
            {[
              { id: 'bilingual', label: '中英' },
              { id: 'en-only', label: '純英' },
              { id: 'cloze-blur', label: '遮罩' },
              { id: 'blind-listen', label: '裸聽' }
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={subtitleMode === m.id}
                onClick={() => setSubtitleMode(m.id as SubtitleDisplayMode)}
                className={`px-2.5 py-1.5 sm:px-2 sm:py-1 rounded-md transition cursor-pointer ${
                  subtitleMode === m.id
                    ? 'bg-white dark:bg-slate-950 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() =>
                setSubtitleFontScale((prev) =>
                  prev === 'normal' ? 'large' : prev === 'large' ? 'xl' : 'normal'
                )
              }
              aria-label="切換字級"
              title={`字級：${subtitleFontScale === 'normal' ? '標準' : subtitleFontScale === 'large' ? '大' : '特大'}`}
              className="inline-flex items-center gap-0.5 px-2 py-1.5 sm:p-1.5 rounded-lg text-slate-500 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <TypeIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-[10px] font-bold">
                {subtitleFontScale === 'normal' ? 'S' : subtitleFontScale === 'large' ? 'M' : 'L'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setAutoScroll((prev) => !prev)}
              aria-pressed={autoScroll}
              title="字幕自動跟隨播放位置"
              className={`px-2.5 py-1.5 sm:px-2 sm:py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                autoScroll
                  ? 'text-indigo-600 dark:text-indigo-300 bg-indigo-500/10'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              自動跟隨
            </button>
          </div>
        </div>

        <div className="relative">
          <Search
            className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={subtitleSearch}
            onChange={(e) => setSubtitleSearch(e.target.value)}
            placeholder={`搜尋 ${currentLesson.subtitles.length} 句字幕或單字`}
            aria-label="搜尋字幕"
            className="w-full pl-8 pr-3 py-2 sm:py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-base sm:text-xs focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      <div
        ref={subtitleListRef}
        className={`relative custom-scroller p-2 space-y-1 ${
          mobileCompact ? 'h-[calc(100dvh-23.5rem)] min-h-[280px] max-h-[60dvh]' : 'flex-1'
        }`}
      >
        {filteredSubtitles.length === 0 && (
          <p className="p-6 text-center text-xs text-slate-500">找不到符合「{subtitleSearch}」的字幕</p>
        )}
        {filteredSubtitles.map((sub) => {
          const isActive = activeSubtitle?.id === sub.id;
          return (
            <div
              key={sub.id}
              ref={(el) => {
                subtitleItemRefs.current[sub.id] = el;
              }}
              role="button"
              tabIndex={0}
              aria-current={isActive ? 'true' : undefined}
              onClick={() => {
                triggerSeek(sub.start);
                setIsPlaying(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  triggerSeek(sub.start);
                  setIsPlaying(true);
                }
              }}
              className={`group relative pl-3 pr-2 py-3 sm:py-2.5 rounded-xl border-l-[3px] transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                isActive
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/50'
                  : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <span
                  className={`text-[11px] font-mono ${
                    isActive ? 'text-indigo-600 dark:text-indigo-400 font-bold' : 'text-slate-400'
                  }`}
                >
                  {formatClock(sub.start)}
                </span>
                <div
                  className={`flex items-center gap-0.5 transition ${
                    isActive
                      ? 'opacity-100'
                      : 'opacity-85 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100'
                  }`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => speak(sub.en)}
                    aria-label="朗讀此句"
                    className="p-2 sm:p-1 rounded-md text-slate-400 hover:text-indigo-500 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenTutorSentence(sub)}
                    aria-label="AI 拆解此句"
                    className="p-2 sm:p-1 rounded-md text-slate-400 hover:text-indigo-500 cursor-pointer"
                  >
                    <GraduationCap className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div
                className={`${enFontSizeClass} font-medium leading-relaxed transition ${
                  isActive ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-200'
                } ${
                  subtitleMode === 'blind-listen'
                    ? 'blur-md select-none group-hover:blur-none'
                    : subtitleMode === 'cloze-blur'
                      ? 'blur-[3px] group-hover:blur-none'
                      : ''
                }`}
              >
                <InlineKeywordHighlighter
                  sentence={sub}
                  savedWordSet={savedWordSet}
                  onSelectKeyword={handleSelectKeyword}
                  onLookupAnyWord={handleLookupAnyWord}
                />
              </div>

              {(subtitleMode === 'bilingual' || subtitleMode === 'cloze-blur') && (
                <p
                  className={`mt-0.5 ${zhFontSizeClass} text-slate-500 dark:text-slate-400 leading-relaxed transition ${
                    subtitleMode === 'cloze-blur' ? 'blur-xs group-hover:blur-none' : ''
                  }`}
                >
                  {sub.zh}
                </p>
              )}
            </div>
          );
        })}

        {currentLesson.hasMoreWindows && currentLesson.analyzedUntilSec && (
          <div className="pt-2 pb-1">
            <button
              type="button"
              disabled={analyzing || extendingWindow}
              onClick={handleExtendLesson}
              className="w-full py-2.5 px-3 rounded-xl border border-indigo-500/40 bg-indigo-500/10 hover:bg-indigo-500/20 disabled:opacity-50 text-indigo-700 dark:text-indigo-300 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${extendingWindow ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              {extendingWindow
                ? '正在接續解析後續片段⋯'
                : `繼續解析後續 3 分鐘（目前已達 ${formatClock(currentLesson.analyzedUntilSec)}）`}
            </button>
          </div>
        )}
      </div>
    </>
  );

  /* ---------------- Desktop under-video study panel ---------------- */
  const renderStudyPanel = () => (
    <section aria-label="學習面板" className={`${panelCard} overflow-hidden flex flex-col`}>
      <nav
        aria-label="學習功能"
        className="px-2 pt-2 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1 overflow-x-auto no-scrollbar"
      >
        {(
          [
            { id: 'sentence', label: '本句解析', icon: Sparkles },
            { id: 'vocabulary', label: '單字庫', icon: BookOpen, count: totalVideoKeywords },
            { id: 'shadowing', label: '跟讀', icon: Mic },
            { id: 'quiz', label: '測驗', icon: HelpCircle, count: currentLesson.quiz.length },
            { id: 'summary', label: '摘要', icon: FileText }
          ] as Array<{ id: StudioTab; label: string; icon: any; count?: number }>
        ).map((t) => {
          const Icon = t.icon;
          const selected = studioTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setStudioTab(t.id)}
              aria-pressed={selected}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold border-b-2 -mb-px transition cursor-pointer ${
                selected
                  ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              {t.label}
              {typeof t.count === 'number' && t.count > 0 && (
                <span className="text-[10px] font-semibold text-slate-400">{t.count}</span>
              )}
            </button>
          );
        })}
      </nav>
      {renderStudyTabBody(studioTab, true)}
    </section>
  );

  /* ---------------- Mobile unified 6-tab workspace ---------------- */
  const renderMobileWorkspace = () => (
    <section aria-label="手機學習工作區" className={`${panelCard} overflow-hidden flex flex-col`}>
      <nav
        aria-label="手機版學習功能"
        className="px-2 pt-1.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1 overflow-x-auto no-scrollbar"
      >
        {(
          [
            { id: 'subtitles', label: '字幕', icon: Captions, count: currentLesson.subtitles.length },
            { id: 'sentence', label: '本句解析', icon: Sparkles },
            { id: 'vocabulary', label: '單字庫', icon: BookOpen, count: totalVideoKeywords },
            { id: 'shadowing', label: '跟讀', icon: Mic },
            { id: 'quiz', label: '測驗', icon: HelpCircle, count: currentLesson.quiz.length },
            { id: 'summary', label: '摘要', icon: FileText }
          ] as Array<{ id: MobilePanelTab; label: string; icon: any; count?: number }>
        ).map((t) => {
          const Icon = t.icon;
          const selected = mobilePanelTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setMobilePanelTab(t.id)}
              aria-pressed={selected}
              className={`shrink-0 min-h-11 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold border-b-2 -mb-px transition cursor-pointer ${
                selected
                  ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              {t.label}
              {typeof t.count === 'number' && t.count > 0 && (
                <span className="text-[10px] font-semibold text-slate-400">{t.count}</span>
              )}
            </button>
          );
        })}
      </nav>
      {mobilePanelTab === 'subtitles' ? (
        renderSubtitleControlsAndList(true)
      ) : (
        <div className="pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          {renderStudyTabBody(mobilePanelTab, false)}
        </div>
      )}
    </section>
  );

  /* ---------------- Desktop subtitle list sidebar ---------------- */
  const sidebarHeightClass = isFullscreenCinema
    ? 'h-dvh'
    : isTheaterBottom
      ? 'h-[560px]'
      : 'h-[520px] lg:h-[calc(100dvh-7.5rem)]';

  const renderSubtitleSidebar = () => (
    <aside
      aria-label="雙語字幕"
      className={`${sidebarHeightClass} flex flex-col overflow-hidden ${
        isFullscreenCinema
          ? 'border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
          : `${panelCard} ${isTheaterBottom ? '' : 'lg:sticky lg:top-16'}`
      }`}
    >
      {renderSubtitleControlsAndList(false)}
    </aside>
  );

  /* ---------------- Layout ---------------- */
  const showStudyUnderVideo = !isTheaterBottom && (!isFullscreenCinema || showSidebarInCinema);

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50 dark:bg-[#070a12] text-slate-900 dark:text-slate-100 pb-[env(safe-area-inset-bottom,0px)]">
      {!isFullscreenCinema && (
        <header className="lg:sticky lg:top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md pt-[env(safe-area-inset-top,0px)]">
          <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-5 h-14 sm:h-13 flex items-center justify-between md:justify-start gap-2.5 sm:gap-3">
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </div>
              <h1 className="text-sm font-extrabold tracking-tight">TubeFluent AI</h1>
            </div>

            <search className="hidden md:block flex-1 max-w-2xl mx-auto min-w-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAnalyzeYoutube();
                }}
                className="flex items-center gap-1.5"
              >
                <div className="relative flex-1 min-w-0">
                  <Video
                    className="w-4 h-4 text-rose-500 absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    inputMode="url"
                    value={youtubeUrlInput}
                    onChange={(e) => setYoutubeUrlInput(e.target.value)}
                    placeholder="貼上 YouTube 網址或影片 ID，AI 產生雙語字幕"
                    aria-label="YouTube 影片網址或 ID"
                    className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <select
                  value={focusMode}
                  onChange={(e) => setFocusMode(e.target.value as FocusMode)}
                  aria-label="單字挑選方向"
                  title="單字挑選方向"
                  className="hidden lg:block px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs cursor-pointer"
                >
                  <option value="tech-interview">科技職場</option>
                  <option value="toeic-business">多益商務</option>
                  <option value="daily-idioms">日常口語</option>
                  <option value="academic-ted">TED 學術</option>
                </select>
                <button
                  type="submit"
                  disabled={analyzing || !youtubeUrlInput.trim()}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-bold text-xs transition cursor-pointer shrink-0"
                >
                  {analyzing ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Wand2 className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{analyzing ? '解析中' : '分析'}</span>
                </button>
              </form>
            </search>

            <div className="flex items-center gap-1 shrink-0 md:ml-auto">
              <button
                type="button"
                onClick={() => setMobileUrlBarOpen((prev) => !prev)}
                aria-expanded={mobileUrlBarOpen}
                aria-label={mobileUrlBarOpen ? '收合分析影片輸入欄' : '匯入並分析新 YouTube 影片'}
                className={`md:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  mobileUrlBarOpen
                    ? 'bg-indigo-600 text-white'
                    : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300'
                }`}
              >
                {mobileUrlBarOpen ? (
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                分析新片
              </button>

              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                aria-label="設定"
                title={apiKey ? '設定（已設定 API Key）' : '設定'}
                className="relative p-2.5 sm:p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Settings className="w-4 h-4" aria-hidden="true" />
                {apiKey && (
                  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500" />
                )}
              </button>
              <button
                type="button"
                onClick={handleToggleTheme}
                aria-label={
                  effectiveTheme === 'dark' ? '切換為淺色模式' : '切換為深色模式'
                }
                title={
                  effectiveTheme === 'dark'
                    ? themeOverride === 'dark'
                      ? '目前：深色模式（點擊切換淺色）'
                      : '目前：跟隨系統深色（點擊切換淺色）'
                    : themeOverride === 'light'
                      ? '目前：淺色模式（點擊切換深色）'
                      : '目前：跟隨系統淺色（點擊切換深色）'
                }
                className="p-2.5 sm:p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                {effectiveTheme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile collapsible YouTube URL bar */}
          {mobileUrlBarOpen && (
            <div className="md:hidden border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/90 dark:bg-slate-900/90 px-3 py-2.5">
              <search>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAnalyzeYoutube();
                  }}
                  className="space-y-2"
                >
                  <div className="relative">
                    <Video
                      className="w-4 h-4 text-rose-500 absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      inputMode="url"
                      value={youtubeUrlInput}
                      onChange={(e) => setYoutubeUrlInput(e.target.value)}
                      placeholder="貼上 YouTube 網址或影片 ID"
                      aria-label="YouTube 影片網址或 ID"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-base focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={focusMode}
                      onChange={(e) => setFocusMode(e.target.value as FocusMode)}
                      aria-label="單字挑選方向"
                      className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 text-sm cursor-pointer"
                    >
                      <option value="tech-interview">💻 科技職場</option>
                      <option value="toeic-business">📈 多益商務</option>
                      <option value="daily-idioms">🗣️ 日常口語</option>
                      <option value="academic-ted">🎓 TED 學術</option>
                    </select>
                    <button
                      type="submit"
                      disabled={analyzing || !youtubeUrlInput.trim()}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-bold text-xs transition cursor-pointer shrink-0"
                    >
                      {analyzing ? (
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Wand2 className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {analyzing ? '解析中' : '開始分析'}
                    </button>
                  </div>
                </form>
              </search>
            </div>
          )}
        </header>
      )}

      {/* Playlist */}
      {!isFullscreenCinema && (
        <nav
          aria-label="影片清單"
          className="border-b border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/40"
        >
          <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-5 py-2 sm:py-1.5 flex items-center gap-2 sm:gap-1.5 overflow-x-auto no-scrollbar snap-x">
            {allLessons.map((lesson) => {
              const isSelected = lesson.videoId === currentLesson.videoId;
              const isUserLesson =
                !cachedLessonIdsRef.current.has(lesson.id) &&
                customLessons.some((c) => c.id === lesson.id);
              return (
                <div
                  key={lesson.videoId}
                  className={`shrink-0 snap-start inline-flex items-center rounded-full border text-xs transition ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => selectLesson(lesson.videoId)}
                    aria-pressed={isSelected}
                    title={lesson.title}
                    className="pl-3.5 pr-3.5 py-2 sm:pl-3 sm:pr-3 sm:py-1 font-medium cursor-pointer max-w-[220px] sm:max-w-[260px] truncate"
                  >
                    {lesson.title}
                  </button>
                  {isUserLesson && (
                    <button
                      type="button"
                      onClick={() => {
                        const next = customLessons.filter((c) => c.id !== lesson.id);
                        setCustomLessons(next);
                        if (isSelected) {
                          selectLesson(dedupeByVideo([...next, ...CURATED_VIDEOS])[0].videoId);
                        }
                      }}
                      aria-label={`移除 ${lesson.title}`}
                      className="pr-2.5 sm:pr-2 -ml-1 opacity-70 hover:opacity-100 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5 sm:w-3 sm:h-3" aria-hidden="true" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </nav>
      )}

      {/* Analysis progress */}
      {analyzing && (
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-5 pt-2.5" role="status">
          <div className="px-3 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center gap-3 text-xs">
            <RefreshCw className="w-3.5 h-3.5 text-indigo-500 animate-spin shrink-0" aria-hidden="true" />
            <span className="font-semibold text-indigo-700 dark:text-indigo-300 shrink-0">
              {analyzeProgressLabel ||
                ['擷取字幕', '聽譯影片原音', '家教精選單字與導讀', '生成測驗'][
                  Math.max(0, analyzeStep - 1)
                ]}
              ⋯
            </span>
            <div className="flex-1 h-1 rounded-full bg-indigo-500/15 overflow-hidden">
              <div
                className="h-full bg-indigo-500 transition-all duration-700"
                style={{ width: `${(analyzeStep / 4) * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Banner */}
      {analyzeBanner && !isFullscreenCinema && (
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-5 pt-2.5" role="status">
          <div
            className={`px-3 py-2 rounded-xl border text-xs flex items-center justify-between gap-2 ${
              analyzeBanner.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                : 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-200'
            }`}
          >
            <span>{analyzeBanner.text}</span>
            <button
              type="button"
              onClick={() => setAnalyzeBanner(null)}
              aria-label="關閉通知"
              className="p-1.5 sm:p-0.5 rounded opacity-70 hover:opacity-100 cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Preview-lesson hint (only for the short built-in demos) */}
      {isPreviewLesson && !analyzing && !isFullscreenCinema && (
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-5 pt-2.5">
          <div className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs flex items-center justify-between gap-2 text-slate-600 dark:text-slate-300">
            <span>這是 {currentLesson.subtitles.length} 句的精選試聽版。</span>
            <button
              type="button"
              onClick={() => handleAnalyzeYoutube({ customUrl: currentLesson.videoId })}
              className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              載入完整版
            </button>
          </div>
        </div>
      )}

      <main
        className={
          isFullscreenCinema
            ? 'fixed inset-0 z-40 w-full h-dvh bg-slate-100 dark:bg-slate-950 grid grid-cols-1 lg:grid-cols-12 overflow-hidden'
            : `w-full ${isTheaterAny ? 'max-w-[1920px]' : 'max-w-[1680px]'} mx-auto px-3 sm:px-5 py-0 sm:py-3 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-start`
        }
      >
        {/* Video column */}
        <div
          className={
            isTheaterBottom
              ? 'lg:col-span-12 flex flex-col gap-3 sm:gap-4'
              : isFullscreenCinema
                ? showSidebarInCinema
                  ? 'lg:col-span-8 xl:col-span-9 h-dvh overflow-y-auto custom-scroller p-3 flex flex-col gap-3'
                  : 'lg:col-span-12 h-dvh flex flex-col justify-center p-3'
                : isTheaterSplit
                  ? showSidebarInCinema
                    ? 'lg:col-span-8 xl:col-span-9 flex flex-col gap-3 sm:gap-4'
                    : 'lg:col-span-12 flex flex-col gap-3 sm:gap-4'
                  : 'lg:col-span-7 flex flex-col gap-3 sm:gap-4'
          }
        >
          <div
            className={
              !isDesktop
                ? `${pinPlayerOnMobile && !isFullscreenCinema ? 'mobile-sticky-player' : ''} -mx-3 sm:mx-0`
                : ''
            }
          >
            <DualEnginePlayer
              videoId={currentLesson.videoId}
              title={currentLesson.title}
              duration={currentLesson.duration}
              subtitles={currentLesson.subtitles}
              currentTime={currentTime}
              isPlaying={isPlaying}
              sentenceLoop={sentenceLoop}
              engineMode={engineMode}
              playbackRate={playbackRate}
              activeSubtitle={activeSubtitle}
              latchedSubtitle={latchedSubtitle}
              savedWordSet={savedWordSet}
              cinemaMode={cinemaMode}
              showSidebarInCinema={showSidebarInCinema}
              subtitleOffset={currentOffset}
              showSubtitleDock={showSubtitleDock}
              autoPauseOnLookup={autoPauseOnLookup}
              subtitleMode={subtitleMode}
              subtitleFontScale={subtitleFontScale}
              pinPlayerOnMobile={pinPlayerOnMobile}
              onTogglePinPlayerOnMobile={() => setPinPlayerOnMobile((p) => !p)}
              onCinemaModeChange={handleChangeCinemaMode}
              onToggleSidebarInCinema={() => setShowSidebarInCinema((prev) => !prev)}
              onChangeSubtitleOffset={handleChangeSubtitleOffset}
              onToggleSubtitleDock={() => setShowSubtitleDock((prev) => !prev)}
              onToggleAutoPauseOnLookup={() => setAutoPauseOnLookup((prev) => !prev)}
              onTimeUpdate={setCurrentTime}
              onPlayStateChange={setIsPlaying}
              onToggleSentenceLoop={() => setSentenceLoop((prev) => !prev)}
              onEngineModeChange={setEngineMode}
              onPlaybackRateChange={setPlaybackRate}
              onSelectKeyword={handleSelectKeyword}
              onLookupAnyWord={handleLookupAnyWord}
              onOpenTutorDialog={handleOpenTutorSentence}
              seekRequest={seekRequest}
            />
          </div>

          {isDesktop && showStudyUnderVideo && renderStudyPanel()}
          {!isDesktop && renderMobileWorkspace()}
        </div>

        {/* Desktop theater-bottom: study panel */}
        {isDesktop && isTheaterBottom && (
          <div className="lg:col-span-7">{renderStudyPanel()}</div>
        )}

        {/* Desktop subtitle sidebar */}
        {isDesktop && isSidebarVisible && (
          <div
            className={
              isTheaterBottom
                ? 'lg:col-span-5'
                : isFullscreenCinema
                  ? 'lg:col-span-4 xl:col-span-3'
                  : isTheaterSplit
                    ? 'lg:col-span-4 xl:col-span-3'
                    : 'lg:col-span-5'
            }
          >
            {renderSubtitleSidebar()}
          </div>
        )}
      </main>

      <WordCardModal
        selected={selectedKeywordModal}
        loading={wordLookupLoading}
        autoPausedNotice={autoPausedForLookup}
        isSaved={
          selectedKeywordModal
            ? savedWordSet.has(selectedKeywordModal.keyword.lemma.toLowerCase())
            : false
        }
        onClose={() => {
          setSelectedKeywordModal(null);
          resumeAfterLookup();
        }}
        onToggleSave={handleToggleSaveWord}
      />

      <SentenceTutorDialog
        sentence={tutorSentence}
        videoTitle={currentLesson.title}
        apiKey={apiKey}
        onClose={() => {
          setTutorSentence(null);
          resumeAfterLookup();
        }}
      />

      <SettingsAndCustomTranscriptDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        apiKey={apiKey}
        onSaveApiKey={handleSaveApiKey}
        pendingVideoUrl={youtubeUrlInput}
        onSaveAndAnalyze={(cleanKey) => {
          handleAnalyzeYoutube({ overrideApiKey: cleanKey });
        }}
        focusMode={focusMode}
        onChangeFocusMode={setFocusMode}
        themeOverride={themeOverride}
        systemScheme={systemScheme}
        onSelectTheme={handleSelectTheme}
        onSubmitCustomTranscript={({ videoUrl, title, transcript }) => {
          handleAnalyzeYoutube({
            customUrl: videoUrl,
            customTitle: title,
            customTranscript: transcript
          });
        }}
      />
    </div>
  );
}
export default App;
