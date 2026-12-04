import React, { useEffect, useId, useRef, useState } from 'react';
import {
  Volume2,
  Bookmark,
  BookmarkCheck,
  X,
  Sparkles,
  KeyRound,
  FileText,
  GraduationCap,
  Send,
  Sun,
  Moon,
  Laptop
} from 'lucide-react';
import {
  FocusMode,
  KeywordItem,
  SentenceTutorBreakdown,
  SubtitleItem
} from '../types';
import {
  askSentenceTutorClientFallback,
  sanitizeApiKey,
  verifyGeminiApiKey
} from '../services/clientAnalyzer';

/**
 * Shared Native Modal Dialog wrapper following modern-web-guidance:
 * - Uses native <dialog closedby="any" aria-labelledby={titleId}> opened with .showModal()
 * - Includes mandatory coordinate-based light-dismiss fallback for browsers without native closedBy support
 * - Avoids redundant role="dialog" or aria-modal attributes
 */
interface NativeModalDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const NativeModalDialog: React.FC<NativeModalDialogProps> = ({
  open,
  onClose,
  title,
  children
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback for browsers without closedby support (light-dismiss-a-dialog guide)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    let handleBackdropClick: ((event: MouseEvent) => void) | null = null;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (isDialogContent) return;
        dialog.close();
      };
      dialog.addEventListener('click', handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (handleBackdropClick) {
        dialog.removeEventListener('click', handleBackdropClick);
      }
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as any)}
      className="m-auto w-[calc(100vw-1.5rem)] sm:w-[92vw] max-w-lg max-h-[88dvh] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-0 shadow-2xl overflow-hidden"
    >
      <div className="flex flex-col max-h-[88dvh]">
        <div className="shrink-0 flex items-center justify-between gap-2 px-4 sm:px-5 py-3.5 sm:py-4 border-b border-slate-200 dark:border-slate-800">
          <h2 id={titleId} className="text-base font-bold flex items-center gap-2 min-w-0">
            {title}
          </h2>
          <form method="dialog" className="shrink-0">
            <button
              type="submit"
              value="cancel"
              aria-label="關閉視窗"
              className="p-2 sm:p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
        <div className="flex-1 overflow-y-auto custom-scroller p-4 sm:p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          {children}
        </div>
      </div>
    </dialog>
  );
};

/* 1. Word Popover Card Modal (即時浮動字卡) */
interface WordCardModalProps {
  selected: { keyword: KeywordItem; sentence: SubtitleItem } | null;
  loading?: boolean;
  autoPausedNotice?: boolean;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (kw: KeywordItem, sentence: SubtitleItem) => void;
}

export const WordCardModal: React.FC<WordCardModalProps> = ({
  selected,
  loading = false,
  autoPausedNotice = false,
  isSaved,
  onClose,
  onToggleSave
}) => {
  const speak = (text: string, rate = 1.0) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = rate;
    window.speechSynthesis.speak(u);
  };

  const isPhrase =
    Boolean(selected) &&
    (selected!.keyword.pos === 'phr.' || selected!.keyword.word.trim().includes(' '));

  return (
    <NativeModalDialog
      open={Boolean(selected)}
      onClose={onClose}
      title={
        selected
          ? `${isPhrase ? '🎯 線上家教片語精講' : '📘 線上家教字彙精析'}：${selected.keyword.lemma}`
          : '語境字彙卡'
      }
    >
      {selected && (
        <div className="space-y-4">
          {autoPausedNotice && (
            <div className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-[11px] font-medium text-slate-600 dark:text-slate-300 flex items-center justify-between">
              <span>⏸ 已自動暫停影片播放 · 關閉字卡後自動繼續</span>
            </div>
          )}

          {loading ? (
            <div className="py-8 text-center space-y-2.5 text-slate-500">
              <Sparkles className="w-6 h-6 mx-auto text-indigo-500 animate-spin" aria-hidden="true" />
              <p className="text-xs font-medium">正在結合本句語境查詢家教解析⋯</p>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span
                    className={`text-2xl font-extrabold ${
                      isPhrase
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-indigo-600 dark:text-indigo-400'
                    }`}
                  >
                    {selected.keyword.lemma}
                  </span>
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded ${
                      isPhrase
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300'
                    }`}
                  >
                    {isPhrase ? '道地片語 (phr.)' : selected.keyword.pos}
                  </span>
                  <span className="text-sm font-mono text-slate-500">
                    {selected.keyword.phonetic}
                  </span>
                  {selected.keyword.level && (
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300">
                      {selected.keyword.level}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => speak(selected.keyword.lemma, 0.9)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-indigo-500" aria-hidden="true" />
                    發音
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleSave(selected.keyword, selected.sentence)}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      isSaved
                        ? 'bg-amber-500 text-white'
                        : 'bg-indigo-600 text-white hover:bg-indigo-500'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        已收入單字本
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                        加入單字本
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div
                className={`p-3.5 rounded-xl border ${
                  isPhrase
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/35 border-emerald-200/70 dark:border-emerald-900/60'
                    : 'bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-200/70 dark:border-indigo-900/60'
                }`}
              >
                <p
                  className={`text-xs font-semibold mb-1 ${
                    isPhrase
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-indigo-600 dark:text-indigo-400'
                  }`}
                >
                  👩‍🏫 線上家教語境精講（用法、字根與母語語感）：
                </p>
                <p className="text-[15px] font-bold leading-relaxed text-slate-900 dark:text-white">
                  {selected.keyword.meaning}
                </p>
                {selected.keyword.collocation && (
                  <p className="text-xs mt-1.5 font-medium text-indigo-700 dark:text-indigo-300">
                    常用搭配：{selected.keyword.collocation}
                  </p>
                )}
              </div>

              <div className="space-y-1.5 text-xs">
                <p className="font-semibold text-slate-500 dark:text-slate-400">
                  影片原句
                </p>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1">
                  <p className="font-medium text-slate-900 dark:text-slate-100">
                    {selected.sentence.en}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400">{selected.sentence.zh}</p>
                </div>
              </div>

              {selected.keyword.exampleEn && (
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      🚀 AI 延伸職場／科技實用造句：
                    </span>
                    <button
                      type="button"
                      onClick={() => speak(selected.keyword.exampleEn, 0.95)}
                      className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      朗讀例句
                    </button>
                  </div>
                  <div className="p-3 rounded-xl border border-emerald-500/25 bg-emerald-500/5 space-y-1">
                    <p className="font-semibold text-slate-900 dark:text-slate-100">
                      {selected.keyword.exampleEn}
                    </p>
                    {selected.keyword.exampleZh && (
                      <p className="text-slate-600 dark:text-slate-300">
                        {selected.keyword.exampleZh}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </NativeModalDialog>
  );
};

/* 2. AI Sentence Deep-Dive Tutor Dialog (AI 單句語法與連音深究助教) */
interface SentenceTutorDialogProps {
  sentence: SubtitleItem | null;
  videoTitle: string;
  apiKey: string;
  onClose: () => void;
}

export const SentenceTutorDialog: React.FC<SentenceTutorDialogProps> = ({
  sentence,
  videoTitle,
  apiKey,
  onClose
}) => {
  const [loading, setLoading] = useState(false);
  const [breakdown, setBreakdown] = useState<SentenceTutorBreakdown | null>(null);
  const [customQuestion, setCustomQuestion] = useState('');

  useEffect(() => {
    if (!sentence) {
      setBreakdown(null);
      setCustomQuestion('');
      return;
    }
    fetchTutorBreakdown('');
  }, [sentence?.id]);

  const fetchTutorBreakdown = async (questionText: string) => {
    if (!sentence) return;
    setLoading(true);
    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sentenceEn: sentence.en,
          sentenceZh: sentence.zh,
          userQuestion: questionText,
          videoTitle,
          apiKey
        })
      });
      if (!res.ok) throw new Error('STATIC_FALLBACK');
      const data = await res.json();
      setBreakdown(data);
    } catch {
      const fallbackData = await askSentenceTutorClientFallback({
        sentenceEn: sentence.en,
        sentenceZh: sentence.zh,
        userQuestion: questionText,
        videoTitle,
        apiKey
      });
      setBreakdown(fallbackData);
    } finally {
      setLoading(false);
    }
  };

  return (
    <NativeModalDialog
      open={Boolean(sentence)}
      onClose={onClose}
      title={sentence ? 'AI 句子拆解' : 'AI 語法助教'}
    >
      {sentence && (
        <div className="space-y-4 text-xs sm:text-sm">
          <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 space-y-1">
            <p className="font-bold text-slate-900 dark:text-white">{sentence.en}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{sentence.zh}</p>
          </div>

          {loading ? (
            <div className="py-8 text-center space-y-2 text-slate-500">
              <Sparkles className="w-6 h-6 mx-auto text-indigo-500 animate-spin" aria-hidden="true" />
              <p className="text-xs">AI 助教正在拆解句型結構、母語連音與職場換句話說⋯</p>
            </div>
          ) : (
            breakdown && (
              <div className="space-y-3 max-h-[46dvh] sm:max-h-[52dvh] overflow-y-auto custom-scroller pr-1">
                <div className="p-3 rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/40 dark:bg-indigo-950/30 space-y-1">
                  <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                    句型結構拆解
                  </p>
                  <p className="text-xs leading-relaxed">{breakdown.structureBreakdown}</p>
                </div>

                <div className="p-3 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/40 dark:bg-amber-950/20 space-y-1">
                  <p className="text-xs font-bold text-amber-700 dark:text-amber-400">
                    🎙️ 母語連音（Linking）與重音指南
                  </p>
                  <p className="text-xs leading-relaxed">{breakdown.pronunciationTips}</p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    💼 職場與外商會議換句話說（Paraphrases）：
                  </p>
                  {breakdown.workplaceParaphrases.map((p, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-0.5 text-xs"
                    >
                      <p className="font-semibold text-slate-900 dark:text-white">{p.en}</p>
                      <p className="text-slate-500 dark:text-slate-400">{p.zh}</p>
                      <span className="inline-block text-[11px] text-indigo-600 dark:text-indigo-400">
                        情境：{p.nuance}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs">
                  <p className="font-bold text-emerald-700 dark:text-emerald-300 mb-0.5">
                    AI 助教回饋：
                  </p>
                  <p>{breakdown.tutorReply}</p>
                </div>
              </div>
            )
          )}

          {/* Follow-up Question Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (customQuestion.trim()) {
                fetchTutorBreakdown(customQuestion.trim());
              }
            }}
            className="flex items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800"
          >
            <input
              type="text"
              value={customQuestion}
              onChange={(e) => setCustomQuestion(e.target.value)}
              placeholder="針對這句話追問 AI 助教（例如：為什麼這裡用動名詞？）"
              className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-base sm:text-xs focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={loading || !customQuestion.trim()}
              className="shrink-0 inline-flex items-center gap-1 px-3 py-2.5 sm:py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-semibold cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              提問
            </button>
          </form>
        </div>
      )}
    </NativeModalDialog>
  );
};

/* 3. Settings & Custom Transcript Dialog (AI 設定與自訂字幕匯入) */
interface SettingsAndCustomTranscriptDialogProps {
  open: boolean;
  onClose: () => void;
  apiKey: string;
  onSaveApiKey: (key: string) => void;
  pendingVideoUrl?: string;
  onSaveAndAnalyze?: (cleanKey: string) => void;
  focusMode: FocusMode;
  onChangeFocusMode: (mode: FocusMode) => void;
  themeOverride?: 'light' | 'dark' | null;
  systemScheme?: 'light' | 'dark';
  onSelectTheme?: (mode: 'system' | 'light' | 'dark') => void;
  onSubmitCustomTranscript: (payload: {
    videoUrl: string;
    title: string;
    transcript: string;
  }) => void;
}

export const SettingsAndCustomTranscriptDialog: React.FC<
  SettingsAndCustomTranscriptDialogProps
> = ({
  open,
  onClose,
  apiKey,
  onSaveApiKey,
  pendingVideoUrl,
  onSaveAndAnalyze,
  focusMode,
  onChangeFocusMode,
  themeOverride = null,
  systemScheme = 'light',
  onSelectTheme,
  onSubmitCustomTranscript
}) => {
  const [localKey, setLocalKey] = useState(apiKey);
  const [testingKey, setTestingKey] = useState(false);
  const [keyStatus, setKeyStatus] = useState<{ ok: boolean; message: string } | null>(
    null
  );
  const [customUrl, setCustomUrl] = useState('');
  const [customTitle, setCustomTitle] = useState('');
  const [customText, setCustomText] = useState('');

  useEffect(() => {
    setLocalKey(apiKey);
  }, [apiKey]);

  const handleKeyInputChange = (val: string) => {
    setLocalKey(val);
    setKeyStatus(null);
    // Auto-save immediately so closing the dialog via X or backdrop never loses the key!
    onSaveApiKey(sanitizeApiKey(val));
  };

  const handleTestKey = async () => {
    const clean = sanitizeApiKey(localKey);
    onSaveApiKey(clean);
    setTestingKey(true);
    setKeyStatus(null);
    try {
      const res = await verifyGeminiApiKey(clean);
      setKeyStatus(res);
    } finally {
      setTestingKey(false);
    }
  };

  return (
    <NativeModalDialog
      open={open}
      onClose={onClose}
      title="⚙️ AI 引擎設定 & 自訂字幕匯入"
    >
      <div className="space-y-5 text-xs sm:text-sm">
        {/* Gemini API Key Section */}
        <div className="space-y-2">
          <label
            htmlFor="gemini-api-key-input"
            className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5"
          >
            <KeyRound className="w-4 h-4 text-indigo-500" aria-hidden="true" />
            Gemini API Key（公開網址解析任意新 YouTube 影片必備）
          </label>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            金鑰僅儲存於您的瀏覽器本機 (`localStorage`)。貼上後會自動儲存，並支援直接解析任意新 YouTube 影片網址！
          </p>
          <div className="flex flex-wrap gap-2">
            <input
              id="gemini-api-key-input"
              type="password"
              value={localKey}
              onChange={(e) => handleKeyInputChange(e.target.value)}
              placeholder="貼上 AIzaSy... 金鑰（自動儲存）"
              className="flex-1 min-w-[180px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-base sm:text-xs font-mono"
            />
            <button
              type="button"
              disabled={testingKey || !localKey.trim()}
              onClick={handleTestKey}
              className="px-3 py-2.5 sm:py-2 rounded-xl border border-indigo-500/40 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-500/10 disabled:opacity-40 text-xs font-semibold cursor-pointer"
            >
              {testingKey ? '驗證中⋯' : '測試金鑰'}
            </button>
            <button
              type="button"
              onClick={() => {
                const clean = sanitizeApiKey(localKey);
                onSaveApiKey(clean);
                onClose();
                if (clean && pendingVideoUrl?.trim() && onSaveAndAnalyze) {
                  onSaveAndAnalyze(clean);
                }
              }}
              className="px-4 py-2.5 sm:py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
            >
              {pendingVideoUrl?.trim() ? '儲存並立即解析影片' : '儲存並關閉'}
            </button>
          </div>
          {keyStatus && (
            <p
              className={`text-xs font-semibold p-2 rounded-lg ${
                keyStatus.ok
                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
              }`}
            >
              {keyStatus.message}
            </p>
          )}
        </div>

        {/* Appearance Theme Selector (3-state: System / Light / Dark) */}
        {onSelectTheme && (
          <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
            <p className="font-bold text-slate-800 dark:text-slate-200">
              🌗 介面外觀主題
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              {(
                [
                  {
                    id: 'system',
                    label: `跟隨系統（目前${systemScheme === 'dark' ? '深色' : '淺色'}）`,
                    icon: Laptop,
                    active: themeOverride === null
                  },
                  {
                    id: 'light',
                    label: '淺色模式',
                    icon: Sun,
                    active: themeOverride === 'light'
                  },
                  {
                    id: 'dark',
                    label: '深色模式',
                    icon: Moon,
                    active: themeOverride === 'dark'
                  }
                ] as const
              ).map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={opt.active}
                    onClick={() => onSelectTheme(opt.id)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition cursor-pointer ${
                      opt.active
                        ? 'border-indigo-600 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-bold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-400 font-medium'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="leading-tight">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Focus Persona Mode */}
        <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
          <p className="font-bold text-slate-800 dark:text-slate-200">
            🎯 AI 單字標記與造句專項領域（Focus Mode）
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {[
              { id: 'tech-interview', label: '💻 科技外商與工程面試' },
              { id: 'toeic-business', label: '📈 多益 TOEIC 商務職場' },
              { id: 'daily-idioms', label: '🗣️ 母語日常連音與片語' },
              { id: 'academic-ted', label: '🎓 TED 演講與邏輯表達' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeFocusMode(item.id as FocusMode)}
                className={`p-2.5 rounded-xl border text-left font-medium transition cursor-pointer ${
                  focusMode === item.id
                    ? 'border-indigo-600 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-bold'
                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Manual / Custom Transcript Paste Fallback */}
        <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
          <p className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-emerald-500" aria-hidden="true" />
            手動貼上字幕或英文逐字稿（針對未開放 CC 字幕之影片）
          </p>
          <input
            type="text"
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            placeholder="自訂影片標題（選填，例如：OpenAI DevDay Keynote）"
            className="w-full px-3 py-2 sm:py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-base sm:text-xs"
          />
          <input
            type="text"
            value={customUrl}
            onChange={(e) => setCustomUrl(e.target.value)}
            placeholder="對應 YouTube 網址（選填，留空則使用 AI 語音播講引擎）"
            className="w-full px-3 py-2 sm:py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-base sm:text-xs"
          />
          <textarea
            rows={4}
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            placeholder="支援直接複製貼上 YouTube『顯示轉錄稿』內容（含 0:00 換行時間戳）、SRT/VTT 字幕或任意英文逐字稿，100% 精準時間軸同步！"
            className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-base sm:text-xs"
          />
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            💡 小撇步：在任意 YouTube 影片下方點擊「⋯更多」→「顯示轉錄稿」，全選複製並貼到此處即可零誤差對齊原音！
          </p>
          <button
            type="button"
            disabled={customText.trim().length < 12}
            onClick={() => {
              onSubmitCustomTranscript({
                videoUrl: customUrl.trim(),
                title: customTitle.trim() || '自訂英文逐字稿互動課程',
                transcript: customText.trim()
              });
              setCustomText('');
              onClose();
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-bold text-xs cursor-pointer"
          >
            立即執行智慧斷句與 AI 雙語解析
          </button>
        </div>
      </div>
    </NativeModalDialog>
  );
};
