import React from 'react';
import { KeywordItem, SubtitleItem } from '../types';

interface InlineKeywordHighlighterProps {
  sentence: SubtitleItem;
  savedWordSet: Set<string>;
  onSelectKeyword: (keyword: KeywordItem, sentence: SubtitleItem) => void;
  onLookupAnyWord?: (word: string, sentence: SubtitleItem) => void;
  darkOverlay?: boolean;
}

function escapeRegExp(str: string) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function stripBriefMeaning(meaning: string) {
  return (meaning || '')
    .replace(/（[^）]*）/g, '')
    .replace(/\([^)]*\)/g, '')
    .split(/[；;]/)[0]
    .trim();
}

export const InlineKeywordHighlighter: React.FC<InlineKeywordHighlighterProps> = ({
  sentence,
  savedWordSet,
  onSelectKeyword,
  onLookupAnyWord,
  darkOverlay = false
}) => {
  const { en, keywords } = sentence;
  const sortedKeywords = keywords ? [...keywords].sort((a, b) => b.word.length - a.word.length) : [];
  const patternStr = sortedKeywords
    .map((k) => escapeRegExp(k.word.trim()))
    .filter(Boolean)
    .join('|');

  const renderPlainTextSegment = (textSegment: string, keyPrefix: string) => {
    if (!onLookupAnyWord || !textSegment) {
      return <React.Fragment key={keyPrefix}>{textSegment}</React.Fragment>;
    }
    const wordTokens = textSegment.split(/([A-Za-z][A-Za-z'’-]{2,})/g);
    return (
      <React.Fragment key={keyPrefix}>
        {wordTokens.map((tok, tIdx) => {
          if (!/^[A-Za-z][A-Za-z'’-]{2,}$/.test(tok)) {
            return <React.Fragment key={`${keyPrefix}-t${tIdx}`}>{tok}</React.Fragment>;
          }
          return (
            <button
              key={`${keyPrefix}-w${tIdx}`}
              type="button"
              data-inline-word="true"
              title={`點擊即時查詢「${tok}」在本句的意思`}
              onClick={(e) => {
                e.stopPropagation();
                onLookupAnyWord(tok, sentence);
              }}
              className={`inline p-0 m-0 bg-transparent border-0 rounded-xs transition cursor-pointer ${
                darkOverlay
                  ? 'hover:underline hover:decoration-dotted hover:decoration-indigo-300/80 hover:text-indigo-200'
                  : 'hover:underline hover:decoration-dotted hover:decoration-indigo-400/70 hover:text-indigo-600 dark:hover:text-indigo-300'
              }`}
            >
              {tok}
            </button>
          );
        })}
      </React.Fragment>
    );
  };

  if (!patternStr) {
    return <span>{renderPlainTextSegment(en, 'only')}</span>;
  }

  // Enforce whole-word boundaries so short keywords never split longer words in half
  const regex = new RegExp(`(?<![A-Za-z])(${patternStr})(?![A-Za-z])`, 'gi');
  const parts = en.split(regex);

  return (
    <>
      {parts.map((part, idx) => {
        const matchedKw = sortedKeywords.find(
          (k) => k.word.trim().toLowerCase() === part.trim().toLowerCase()
        );
        if (!matchedKw) {
          return renderPlainTextSegment(part, `seg-${idx}`);
        }

        const isSaved = savedWordSet.has(matchedKw.lemma.toLowerCase());
        const isPhrase = matchedKw.pos === 'phr.' || matchedKw.word.trim().includes(' ');
        const shortMeaning = stripBriefMeaning(matchedKw.meaning);

        return (
          <button
            key={idx}
            type="button"
            data-inline-word="true"
            title={`${matchedKw.lemma} (${isPhrase ? '道地片語' : matchedKw.pos}) — ${shortMeaning}`}
            onClick={(e) => {
              e.stopPropagation();
              onSelectKeyword(matchedKw, sentence);
            }}
            className={`inline-flex items-baseline gap-0.5 font-semibold underline decoration-2 underline-offset-4 rounded px-1 py-0.5 -mx-0.5 transition cursor-pointer ${
              isSaved
                ? darkOverlay
                  ? 'decoration-amber-400 text-amber-300 bg-amber-500/20 hover:bg-amber-500/30'
                  : 'decoration-amber-500 text-amber-800 dark:text-amber-300 bg-amber-500/15 hover:bg-amber-500/25'
                : isPhrase
                  ? darkOverlay
                    ? 'decoration-emerald-400 text-emerald-200 hover:bg-emerald-500/30'
                    : 'decoration-emerald-500 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15'
                  : darkOverlay
                    ? 'decoration-indigo-400 text-indigo-200 hover:bg-indigo-500/30'
                    : 'decoration-indigo-500 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/15'
            }`}
          >
            <span>{part}</span>
          </button>
        );
      })}
    </>
  );
};
