import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Volume2,
  Download,
  Layers,
  Trash2,
  RotateCw,
  ArrowUpRight
} from 'lucide-react';
import { KeywordItem, SavedWordItem, SubtitleItem } from '../types';

const fmtClock = (sec: number) => {
  const t = Math.max(0, Math.floor(sec));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = String(t % 60).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
};

interface VocabularyVaultProps {
  subtitles: SubtitleItem[];
  savedWords: SavedWordItem[];
  onToggleSaveWord: (kw: KeywordItem, sentence: SubtitleItem) => void;
  onRemoveSavedWord: (lemma: string) => void;
  onJumpToTime: (seconds: number) => void;
}

export const VocabularyVault: React.FC<VocabularyVaultProps> = ({
  subtitles,
  savedWords,
  onToggleSaveWord,
  onRemoveSavedWord,
  onJumpToTime
}) => {
  const [subTab, setSubTab] = useState<'video-words' | 'personal-book' | 'flashcards'>(
    'video-words'
  );
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Deduplicate video keywords by lemma so repeated words don't clutter the list
  const videoKeywords = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<KeywordItem & { sentence: SubtitleItem }> = [];
    for (const sub of subtitles) {
      for (const kw of sub.keywords || []) {
        const key = kw.lemma.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          list.push({ ...kw, sentence: sub });
        }
      }
    }
    return list;
  }, [subtitles]);

  const savedLemmaSet = new Set(savedWords.map((w) => w.lemma.toLowerCase()));

  const speakWord = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    window.speechSynthesis.speak(u);
  };

  const exportVocabulary = (format: 'csv' | 'anki-tsv') => {
    const targetList =
      savedWords.length > 0
        ? savedWords
        : videoKeywords.map((vk) => ({
            ...vk,
            savedAt: new Date().toISOString(),
            sourceVideoId: '',
            sourceVideoTitle: 'Current Video',
            sourceSentenceEn: vk.sentence.en,
            sourceSentenceZh: vk.sentence.zh,
            sourceTimestamp: vk.sentence.start
          }));

    if (targetList.length === 0) return;

    if (format === 'anki-tsv') {
      const lines = targetList.map((w) => {
        const front = `${w.lemma} (${w.pos}) ${w.phonetic}`;
        const back = `${w.meaning}<br><br><b>影片原句：</b>${w.sourceSentenceEn}<br>${w.sourceSentenceZh}<br><br><b>延伸例句：</b>${w.exampleEn}<br>${w.exampleZh}`;
        return `${front.replace(/\t/g, ' ')}\t${back.replace(/\t/g, ' ')}`;
      });
      const blob = new Blob([lines.join('\n')], {
        type: 'text/tab-separated-values;charset=utf-8'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `tubefluent-anki-cards-${Date.now()}.tsv`;
      a.click();
      URL.revokeObjectURL(url);
    } else {
      const header = [
        '單字原型 (Lemma)',
        '詞性',
        '音標',
        '語境中文解釋',
        '影片原句',
        '延伸英文例句',
        '延伸例句中譯'
      ];
      const rows = targetList.map((w) =>
        [
          w.lemma,
          w.pos,
          w.phonetic,
          w.meaning,
          w.sourceSentenceEn,
          w.exampleEn,
          w.exampleZh
        ]
          .map((cell) => `"${String(cell || '').replace(/"/g, '""')}"`)
          .join(',')
      );
      const csvContent = '\uFEFF' + [header.join(','), ...rows].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `tubefluent-vocabulary-${Date.now()}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const flashcardDeck =
    savedWords.length > 0
      ? savedWords
      : videoKeywords.map((vk) => ({
          ...vk,
          savedAt: '',
          sourceVideoId: '',
          sourceVideoTitle: '本片核心字彙',
          sourceSentenceEn: vk.sentence.en,
          sourceSentenceZh: vk.sentence.zh,
          sourceTimestamp: vk.sentence.start
        }));

  const activeFlashcard = flashcardDeck[cardIndex % Math.max(1, flashcardDeck.length)];

  return (
    <div className="space-y-3">
      {/* Sub-navigation & Export Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-0.5 rounded-lg text-xs">
          <button
            type="button"
            onClick={() => setSubTab('video-words')}
            className={`px-3 py-1.5 sm:px-2.5 sm:py-1 rounded-md font-semibold transition cursor-pointer ${
              subTab === 'video-words'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            本片 ({videoKeywords.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('personal-book')}
            className={`px-3 py-1.5 sm:px-2.5 sm:py-1 rounded-md font-semibold transition cursor-pointer ${
              subTab === 'personal-book'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            已收藏 ({savedWords.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setCardIndex(0);
              setIsFlipped(false);
              setSubTab('flashcards');
            }}
            className={`inline-flex items-center gap-1 px-3 py-1.5 sm:px-2.5 sm:py-1 rounded-md font-semibold transition cursor-pointer ${
              subTab === 'flashcards'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            閃卡
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => exportVocabulary('anki-tsv')}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:py-1 rounded-lg text-xs font-medium bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60 hover:bg-indigo-100 transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Anki
          </button>
          <button
            type="button"
            onClick={() => exportVocabulary('csv')}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            CSV
          </button>
        </div>
      </div>

      {/* Mode 1: Current Video Keywords */}
      {subTab === 'video-words' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {videoKeywords.map((item, idx) => {
            const isSaved = savedLemmaSet.has(item.lemma.toLowerCase());
            return (
              <div
                key={`${item.lemma}-${idx}`}
                className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1.5 hover:border-indigo-300 dark:hover:border-indigo-800 transition"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                      {item.lemma}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{item.phonetic}</span>
                    <span className="text-[11px] font-semibold px-1.5 py-0.2 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                      {item.pos}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakWord(item.lemma)}
                      aria-label={`發音 ${item.lemma}`}
                      className="p-1.5 sm:p-0.5 rounded text-slate-400 hover:text-indigo-500 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onJumpToTime(item.sentence.start)}
                      className="inline-flex items-center gap-0.5 px-1.5 py-1 sm:p-0 text-[11px] font-mono text-slate-400 hover:text-indigo-500 cursor-pointer"
                    >
                      {fmtClock(item.sentence.start)}
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleSaveWord(item, item.sentence)}
                      aria-label={isSaved ? '取消收藏' : '加入收藏'}
                      className={`p-2 sm:p-1 rounded-md transition cursor-pointer ${
                        isSaved
                          ? 'text-amber-500'
                          : 'text-slate-400 hover:text-amber-500'
                      }`}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                      ) : (
                        <Bookmark className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  {item.meaning}
                </p>

                {item.exampleEn && (
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800 space-y-0.5">
                    <p className="italic text-slate-700 dark:text-slate-300">{item.exampleEn}</p>
                    <p>{item.exampleZh}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Mode 2: Cross-Video Personal Vocabulary Book */}
      {subTab === 'personal-book' && (
        <div className="space-y-2.5">
          {savedWords.length === 0 ? (
            <div className="p-6 text-center rounded-xl border border-dashed border-slate-300 dark:border-slate-800 text-slate-500 space-y-1">
              <Bookmark className="w-6 h-6 mx-auto text-slate-400" aria-hidden="true" />
              <p className="text-xs font-semibold">尚無收藏單字</p>
              <p className="text-[11px]">點擊單字卡右上角的書籤圖示即可收藏並匯出至 Anki。</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {savedWords.map((item) => (
                <div
                  key={item.lemma}
                  className="p-3 rounded-xl border border-amber-500/30 bg-amber-50/20 dark:bg-amber-950/10 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.lemma}
                      </span>
                      <span className="text-xs font-mono text-slate-500">{item.phonetic}</span>
                      <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                        {item.pos}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakWord(item.lemma)}
                        className="p-1.5 sm:p-0.5 text-slate-400 hover:text-indigo-500 cursor-pointer"
                        aria-label={`發音 ${item.lemma}`}
                      >
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveSavedWord(item.lemma)}
                      aria-label="移除收藏"
                      className="p-2 sm:p-1 rounded-md text-slate-400 hover:text-rose-500 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {item.meaning}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                    {item.sourceSentenceEn}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Mode 3: Interactive Flashcard Deck */}
      {subTab === 'flashcards' && activeFlashcard && (
        <div className="space-y-3">
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="min-h-[200px] p-5 rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-white to-indigo-50/40 dark:from-slate-900 dark:to-indigo-950/30 flex flex-col items-center justify-center text-center cursor-pointer select-none transition hover:border-indigo-500"
          >
            <span className="text-[11px] font-mono text-indigo-500 mb-2">
              {(cardIndex % flashcardDeck.length) + 1} / {flashcardDeck.length}
            </span>

            {!isFlipped ? (
              <div className="space-y-1.5">
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {activeFlashcard.lemma}
                </h3>
                <p className="text-xs text-slate-500 font-mono">
                  {activeFlashcard.pos} · {activeFlashcard.phonetic}
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakWord(activeFlashcard.lemma);
                  }}
                  className="mt-1 inline-flex items-center gap-1 px-3 py-1.5 sm:px-2.5 sm:py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 text-xs font-medium cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  發音
                </button>
              </div>
            ) : (
              <div className="space-y-2 max-w-md">
                <p className="text-base font-bold text-indigo-600 dark:text-indigo-300">
                  {activeFlashcard.meaning}
                </p>
                <div className="text-xs text-left bg-white/80 dark:bg-slate-800/80 p-2.5 rounded-xl space-y-0.5 border border-slate-200 dark:border-slate-700">
                  <p className="font-semibold text-slate-800 dark:text-slate-100">
                    {activeFlashcard.exampleEn}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400">{activeFlashcard.exampleZh}</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setIsFlipped(false);
                setCardIndex(
                  (prev) => (prev - 1 + flashcardDeck.length) % flashcardDeck.length
                );
              }}
              className="px-4 py-2.5 sm:px-3.5 sm:py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              ← 上一張
            </button>

            <button
              type="button"
              onClick={() => setIsFlipped(!isFlipped)}
              className="inline-flex items-center gap-1 px-4 py-2.5 sm:px-3.5 sm:py-1.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 text-xs font-semibold cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
              翻面
            </button>

            <button
              type="button"
              onClick={() => {
                setIsFlipped(false);
                setCardIndex((prev) => (prev + 1) % flashcardDeck.length);
              }}
              className="px-4 py-2.5 sm:px-3.5 sm:py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold cursor-pointer hover:bg-indigo-500"
            >
              下一張 →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
