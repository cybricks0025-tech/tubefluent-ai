import { GoogleGenAI, Type } from '@google/genai';
import { FocusMode, KeywordItem, QuizQuestion, SubtitleItem, VideoLesson } from '../types';
import {
  selectTutorKeywordsForSentence,
  buildTutorGrammarNote
} from '../../server/tutorLexicon.mjs';

const FOCUS_PROMPTS: Record<FocusMode, string> = {
  'tech-interview':
    '重點挑選「科技外商面試、產品開發、AI架構、跨部門協作與工程職場」高頻單字與片語，延伸例句請設定在科技公司會議、System Design 或外商面試情境。',
  'toeic-business':
    '重點挑選「多益（TOEIC）金色證書核心字彙、商務談判、專案管理與職場書信」高頻單字與片語，延伸例句請設定在國際商務與企業營運情境。',
  'daily-idioms':
    '重點挑選「母語人士日常高頻片語（Phrasal Verbs）、慣用語（Idioms）、連音表達與道地口語」，延伸例句請設定在自然生活對話與社交情境。',
  'academic-ted':
    '重點挑選「TED 演講、學術論述、精準動詞與邏輯轉折詞彙」，延伸例句請設定在公開演講與深度觀點分享情境。'
};

export const INITIAL_WINDOW_SECONDS = 180;
export const MAX_INITIAL_WINDOWS = 3; // First 9 minutes on initial load; user can extend +3m seamlessly

export function sanitizeApiKey(rawKey: string): string {
  if (!rawKey) return '';
  return rawKey.replace(/["'\s\u200B-\u200D\uFEFF]/g, '').trim();
}

export async function verifyGeminiApiKey(rawKey: string): Promise<{
  ok: boolean;
  message: string;
}> {
  const cleanKey = sanitizeApiKey(rawKey);
  if (!cleanKey || cleanKey.length < 20) {
    return { ok: false, message: '請輸入完整的 Gemini API Key（通常以 AIzaSy 開頭）' };
  }
  try {
    const ai = new GoogleGenAI({ apiKey: cleanKey });
    const res = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'Reply with OK',
      config: {
        maxOutputTokens: 10,
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    if (res && typeof res.text === 'string') {
      return {
        ok: true,
        message: '✅ Gemini API Key 驗證成功！可直接貼上任何新 YouTube 影片網址進行解析。'
      };
    }
    return { ok: true, message: '✅ Gemini API Key 驗證通過！' };
  } catch (err: any) {
    const msg = String(err?.message || err || '');
    if (
      msg.includes('API_KEY_INVALID') ||
      msg.includes('400') ||
      msg.includes('403') ||
      msg.includes('invalid')
    ) {
      return {
        ok: false,
        message:
          '❌ 金鑰無效（API_KEY_INVALID）：請確認複製自 Google AI Studio 的有效 Gemini API Key。'
      };
    }
    if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
      return {
        ok: true,
        message: '⚠️ 金鑰有效，但目前已達每分鐘免費額度上限（429），請稍候 30 秒再試。'
      };
    }
    return { ok: false, message: `❌ 金鑰連線測試失敗：${msg.slice(0, 120)}` };
  }
}

export function extractVideoIdClient(input: string): string | null {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.split('/').filter(Boolean)[0];
      if (id && id.length === 11) return id;
    }
    const v = url.searchParams.get('v');
    if (v && v.length === 11) return v;
    const parts = url.pathname.split('/').filter(Boolean);
    const idx = parts.findIndex((p) => ['embed', 'shorts', 'live', 'v'].includes(p));
    if (idx !== -1 && parts[idx + 1] && parts[idx + 1].length === 11) {
      return parts[idx + 1];
    }
  } catch {
    // ignore
  }
  const regexMatch = trimmed.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([0-9A-Za-z_-]{11})/);
  return regexMatch ? regexMatch[1] : null;
}

/**
 * Parse ?t=90, &t=1m30s, &t=1h2m3s, &start=90 from a YouTube URL into seconds.
 */
export function extractStartTimeClient(input: string): number {
  if (!input || typeof input !== 'string') return 0;
  try {
    const url = new URL(input.trim());
    const rawT = url.searchParams.get('t') || url.searchParams.get('start') || '';
    if (!rawT) return 0;
    const hms = rawT.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/i);
    if (hms && (hms[1] || hms[2] || hms[3])) {
      return (
        parseInt(hms[1] || '0', 10) * 3600 +
        parseInt(hms[2] || '0', 10) * 60 +
        parseInt(hms[3] || '0', 10)
      );
    }
    const n = parseInt(rawT, 10);
    return Number.isNaN(n) ? 0 : Math.max(0, n);
  } catch {
    const m = input.match(/[?&](?:t|start)=([0-9hms]+)/i);
    if (!m) return 0;
    const val = m[1];
    const hms = val.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/i);
    if (hms && (hms[1] || hms[2] || hms[3])) {
      return (
        parseInt(hms[1] || '0', 10) * 3600 +
        parseInt(hms[2] || '0', 10) * 60 +
        parseInt(hms[3] || '0', 10)
      );
    }
    const n = parseInt(val, 10);
    return Number.isNaN(n) ? 0 : Math.max(0, n);
  }
}

export async function loadCachedLessonsClientFallback(): Promise<VideoLesson[]> {
  try {
    const res = await fetch('./cache/index.json');
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.items) ? data.items : [];
  } catch {
    return [];
  }
}

async function fetchVideoMetadataClient(videoId: string) {
  try {
    const res = await fetch(
      `https://noembed.com/embed?url=https://www.youtube.com/watch?v=${videoId}`
    );
    if (res.ok) {
      const data = await res.json();
      return {
        title: data.title || `YouTube 英文學習影片 (${videoId})`,
        channel: data.author_name || 'YouTube Creator'
      };
    }
  } catch {
    // ignore
  }
  return {
    title: `YouTube 英文學習影片 (${videoId})`,
    channel: 'YouTube Creator'
  };
}

/**
 * Convert "HH:MM:SS.s", "MM:SS.s", "MM:SS,ms", "[MM:SS]", "1m24s", or numeric seconds
 * into floating-point seconds.
 */
export function parseTimestampToSeconds(raw: string | number | undefined, fallbackSec = 0): number {
  if (typeof raw === 'number' && !Number.isNaN(raw)) {
    return Math.max(0, Number(raw.toFixed(1)));
  }
  if (typeof raw !== 'string') return fallbackSec;
  const s = raw.trim().replace(/^\[|\]$/g, '').replace(',', '.');
  if (!s) return fallbackSec;

  // HH:MM:SS(.ms) or MM:SS(.ms)
  const colonMatch = s.match(/^(\d+):(\d{1,2})(?::(\d{1,2}(?:\.\d+)?))?(?:\.(\d+))?$/);
  if (colonMatch) {
    if (colonMatch[3] !== undefined) {
      const h = parseInt(colonMatch[1], 10);
      const m = parseInt(colonMatch[2], 10);
      const sec = parseFloat(colonMatch[3]);
      return Number((h * 3600 + m * 60 + sec).toFixed(1));
    }
    const m = parseInt(colonMatch[1], 10);
    const secStr = colonMatch[4] ? `${colonMatch[2]}.${colonMatch[4]}` : colonMatch[2];
    const sec = parseFloat(secStr);
    return Number((m * 60 + sec).toFixed(1));
  }

  // MM:SS.ms fallback
  const colonFloatMatch = s.match(/^(\d+):(\d{1,2}\.\d+)$/);
  if (colonFloatMatch) {
    const m = parseInt(colonFloatMatch[1], 10);
    const sec = parseFloat(colonFloatMatch[2]);
    return Number((m * 60 + sec).toFixed(1));
  }

  // "1h2m3s" / "1m24s" / "45.5s"
  const hmsMatch = s.match(/^(?:(\d+)\s*h\s*)?(?:(\d+)\s*m\s*)?(\d+(?:\.\d+)?)\s*s?$/i);
  if (hmsMatch && (hmsMatch[1] || hmsMatch[2] || s.toLowerCase().endsWith('s'))) {
    const h = hmsMatch[1] ? parseInt(hmsMatch[1], 10) : 0;
    const m = hmsMatch[2] ? parseInt(hmsMatch[2], 10) : 0;
    const sec = parseFloat(hmsMatch[3]);
    return Number((h * 3600 + m * 60 + sec).toFixed(1));
  }

  const num = parseFloat(s);
  return Number.isNaN(num) ? fallbackSec : Math.max(0, Number(num.toFixed(1)));
}

function parseClockTimestampLine(tsStr: string): number | null {
  const m = (tsStr || '')
    .trim()
    .replace(/^\[|\]$/g, '')
    .replace(',', '.')
    .match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?$/);
  if (!m) return null;
  if (m[3] !== undefined) {
    return parseInt(m[1], 10) * 3600 + parseInt(m[2], 10) * 60 + parseInt(m[3], 10);
  }
  return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
}

/**
 * Supports SRT/VTT subtitles, YouTube's "Show transcript" standalone-timestamp format
 * (`0:07\nThis program...\n0:10\nPlease visit...`), inline `[0:07] text`, and plain text.
 */
export function parseCustomTranscriptClient(rawText: string) {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const items: Array<{ start: number; end: number; en: string }> = [];
  let cursorTime = 0;
  let pendingStart: number | null = null;
  let pendingTexts: string[] = [];
  let hasExplicitTimestamps = false;

  const flushPending = (nextStart: number | null) => {
    if (pendingTexts.length === 0) {
      if (pendingStart !== null) cursorTime = pendingStart;
      return;
    }
    const text = pendingTexts.join(' ').replace(/\s+/g, ' ').trim();
    pendingTexts = [];
    const start = pendingStart !== null ? pendingStart : cursorTime;
    const words = Math.max(1, text.split(/\s+/).length);
    const estEnd = Number((start + Math.max(2.2, Math.min(8.5, words * 0.42))).toFixed(1));
    const end =
      nextStart !== null && nextStart > start + 0.3
        ? Number(Math.min(nextStart, estEnd + 1.5).toFixed(1))
        : estEnd;
    items.push({
      start: Number(start.toFixed(1)),
      end,
      en: text
    });
    cursorTime = Math.max(end, nextStart ?? end);
    pendingStart = null;
  };

  for (const line of lines) {
    if (/^\d+$/.test(line) || line === 'WEBVTT') continue;

    // SRT / VTT cue line
    const srtMatch = line.match(
      /^(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d+)?)\s*-->\s*(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d+)?)/
    );
    if (srtMatch) {
      hasExplicitTimestamps = true;
      const s = parseClockTimestampLine(srtMatch[1]);
      if (s !== null) {
        flushPending(s);
        pendingStart = s;
      }
      continue;
    }

    // YouTube "Show transcript" standalone timestamp line (e.g. "0:07" or "1:04:22")
    const standaloneTs = line.match(/^\[?(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d+)?)\]?$/);
    if (standaloneTs) {
      hasExplicitTimestamps = true;
      const s = parseClockTimestampLine(standaloneTs[1]);
      if (s !== null) {
        flushPending(s);
        pendingStart = s;
      }
      continue;
    }

    // Inline timestamp + text
    const inlineMatch = line.match(/^\[?(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d+)?)\]?\s+(.+)$/);
    if (inlineMatch) {
      hasExplicitTimestamps = true;
      const s = parseClockTimestampLine(inlineMatch[1]);
      if (s !== null) {
        flushPending(s);
        pendingStart = s;
        pendingTexts.push(inlineMatch[2].replace(/<[^>]+>/g, '').trim());
        continue;
      }
    }

    const cleanText = line.replace(/<[^>]+>/g, '').trim();
    if (!cleanText) continue;

    if (hasExplicitTimestamps) {
      pendingTexts.push(cleanText);
    } else {
      const words = cleanText.split(/\s+/).length;
      const dur = Math.max(2.8, Math.min(8.5, Number((words * 0.42).toFixed(1))));
      items.push({
        start: Number(cursorTime.toFixed(1)),
        end: Number((cursorTime + dur).toFixed(1)),
        en: cleanText
      });
      cursorTime += dur;
    }
  }

  flushPending(null);

  return items;
}

export interface RawGeminiWordItem {
  w?: string;
  word?: string;
  l?: string;
  lemma?: string;
  p?: string;
  pos?: string;
  ph?: string;
  phonetic?: string;
  m?: string;
  meaning?: string;
  collocation?: string;
  exEn?: string;
  exampleEn?: string;
  exZh?: string;
  exampleZh?: string;
}

export interface RawGeminiSubtitleItem {
  id?: number;
  startTime?: string;
  endTime?: string;
  start?: number | string;
  end?: number | string;
  en: string;
  zh: string;
  note?: string;
  grammarNote?: string;
  words?: RawGeminiWordItem[];
  keywords?: RawGeminiWordItem[];
}

/**
 * Safely parse Gemini JSON response, recovering completed subtitle objects even if output was truncated.
 */
export function parseGeminiJsonSafely(rawText: string): {
  reachedVideoEnd?: boolean;
  summary?: {
    overviewZh?: string;
    keyTakeaways?: string[];
    difficultyLevel?: string;
    topicTags?: string[];
  };
  subtitles: RawGeminiSubtitleItem[];
} {
  const cleaned = (rawText || '')
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    const parsed = JSON.parse(cleaned);
    if (parsed && Array.isArray(parsed.subtitles)) {
      return parsed;
    }
  } catch {
    // Fall through to balanced-brace recovery
  }

  const recoveredSubs: RawGeminiSubtitleItem[] = [];
  const subKeyIdx = cleaned.indexOf('"subtitles"');
  const arrayStartIdx = subKeyIdx !== -1 ? cleaned.indexOf('[', subKeyIdx) : cleaned.indexOf('[');

  if (arrayStartIdx !== -1) {
    let i = arrayStartIdx + 1;
    const len = cleaned.length;
    while (i < len) {
      while (i < len && cleaned[i] !== '{' && cleaned[i] !== ']') i++;
      if (i >= len || cleaned[i] === ']') break;

      const objStart = i;
      let depth = 0;
      let inString = false;
      let escaped = false;

      while (i < len) {
        const ch = cleaned[i];
        if (inString) {
          if (escaped) {
            escaped = false;
          } else if (ch === '\\') {
            escaped = true;
          } else if (ch === '"') {
            inString = false;
          }
        } else {
          if (ch === '"') {
            inString = true;
          } else if (ch === '{') {
            depth++;
          } else if (ch === '}') {
            depth--;
            if (depth === 0) {
              const candidateStr = cleaned.slice(objStart, i + 1);
              try {
                const subObj = JSON.parse(candidateStr);
                if (subObj && typeof subObj.en === 'string' && subObj.en.trim()) {
                  recoveredSubs.push(subObj);
                }
              } catch {
                // ignore partial tail
              }
              i++;
              break;
            }
          }
        }
        i++;
      }
    }
  }

  const reachedEndMatch = cleaned.match(/"reachedVideoEnd"\s*:\s*(true|false)/);
  let overviewZh = '';
  const ovMatch = cleaned.match(/"overviewZh"\s*:\s*"((?:[^"\\]|\\.)*)"/);
  if (ovMatch) {
    overviewZh = ovMatch[1].replace(/\\"/g, '"');
  }

  return {
    reachedVideoEnd: reachedEndMatch ? reachedEndMatch[1] === 'true' : undefined,
    summary: overviewZh
      ? {
          overviewZh,
          keyTakeaways: [],
          difficultyLevel: 'B2–C1 線上家教精講版',
          topicTags: ['Gemini 2.5 Flash', '線上家教導讀']
        }
      : undefined,
    subtitles: recoveredSubs
  };
}

function escapeRegExpStr(str: string) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Find the exact substring in `enText` that matches a candidate keyword `w` or `lemma`.
 * Returns null if the word/phrase does NOT appear inside `enText`.
 */
function findExactSubstringInSentence(
  enText: string,
  wordCandidate: string,
  lemmaCandidate: string
): string | null {
  for (const cand of [wordCandidate, lemmaCandidate]) {
    const clean = (cand || '').trim();
    if (!clean || clean.length < 2) continue;
    const regex = new RegExp(`(?<![A-Za-z])(${escapeRegExpStr(clean)})(?![A-Za-z])`, 'i');
    const match = enText.match(regex);
    if (match && match[1]) {
      return match[1];
    }
    if (!clean.includes(' ') && clean.length >= 5) {
      const stem = clean.replace(/(?:e|y|ing|ed|s)$/i, '');
      if (stem.length >= 4) {
        const stemRegex = new RegExp(`(?<![A-Za-z])(${escapeRegExpStr(stem)}[a-z]{0,5})(?![A-Za-z])`, 'i');
        const stemMatch = enText.match(stemRegex);
        if (stemMatch && stemMatch[1]) {
          return stemMatch[1];
        }
      }
    }
  }
  return null;
}

function generateQuizFromSubtitles(enrichedSubtitles: SubtitleItem[]): QuizQuestion[] {
  const subsWithKw = enrichedSubtitles.filter((s) => s.keywords && s.keywords.length > 0);
  const allUniqueWords = Array.from(
    new Set(subsWithKw.flatMap((s) => s.keywords.map((k) => k.word)))
  );

  const quiz: QuizQuestion[] = [];
  const ratios = [0.08, 0.28, 0.5, 0.72, 0.9];
  const sampleIndices = ratios
    .map((r) => Math.min(subsWithKw.length - 1, Math.floor(subsWithKw.length * r)))
    .filter((v, i, a) => v >= 0 && a.indexOf(v) === i);

  for (let i = 0; i < sampleIndices.length; i++) {
    const targetSub = subsWithKw[sampleIndices[i]];
    const targetKw = targetSub?.keywords?.[0];
    if (!targetSub || !targetKw) continue;

    const blankedEn = targetSub.en.replace(
      new RegExp(escapeRegExpStr(targetKw.word), 'i'),
      '________'
    );
    const distractors = allUniqueWords.filter(
      (w) =>
        w.toLowerCase() !== targetKw.word.toLowerCase() &&
        w.toLowerCase() !== targetKw.lemma.toLowerCase()
    );
    const pickedDistractors = [
      distractors[(i * 5 + 2) % Math.max(1, distractors.length)] || 'turn out',
      distractors[(i * 7 + 5) % Math.max(1, distractors.length)] || 'intuition',
      distractors[(i * 11 + 9) % Math.max(1, distractors.length)] || 'perspective'
    ];
    const options = [targetKw.word, ...pickedDistractors];
    const correctPos = i % 4;
    const rotatedOptions = [...options];
    const temp = rotatedOptions[0];
    rotatedOptions[0] = rotatedOptions[correctPos];
    rotatedOptions[correctPos] = temp;

    quiz.push({
      question: `At ${targetSub.start.toFixed(1)}s in the video, which expression best completes: "${blankedEn}"?`,
      questionZh: `在影片 ${targetSub.start.toFixed(1)} 秒處，講者說：「${targetSub.zh}」，空格中應填入哪個道地字詞或片語？`,
      options: rotatedOptions,
      answer: correctPos,
      explanation: `原句為：「${targetSub.en}」（${targetSub.zh}）。家教解析：「${targetKw.lemma} (${targetKw.pos})」意為「${targetKw.meaning}」。`,
      relatedTimestamp: targetSub.start
    });
  }

  return quiz;
}

/**
 * Enrich & strictly validate subtitles locally with the curated Online English Tutor Engine.
 */
export function enrichSubtitlesWithTutorEngine(
  rawSubtitles: RawGeminiSubtitleItem[],
  videoTitle: string,
  focusMode: FocusMode
): {
  subtitles: SubtitleItem[];
  quiz: QuizQuestion[];
  summary: VideoLesson['summary'];
} {
  let totalPhrases = 0;
  let totalVocab = 0;

  const defaultBadge =
    focusMode === 'tech-interview'
      ? 'B2/C1 職場專業'
      : focusMode === 'toeic-business'
        ? 'TOEIC 金色高頻'
        : focusMode === 'daily-idioms'
          ? '母語道地片語'
          : 'TED 學術精選';

  // Normalize timestamps without cascading drift across subsequent sentences
  const normalized = rawSubtitles
    .map((s) => {
      const enText = (s.en || '').trim();
      const zhText = (s.zh || s.en || '').trim();
      const start = parseTimestampToSeconds(s.startTime ?? s.start, 0);
      const wordCount = Math.max(1, enText.split(/\s+/).length);
      const estDur = Math.max(2.0, Math.min(8.5, Number((wordCount * 0.4).toFixed(1))));
      let end = parseTimestampToSeconds(s.endTime ?? s.end, start + estDur);
      if (end <= start) end = Number((start + estDur).toFixed(1));
      return { raw: s, enText, zhText, start, end };
    })
    .filter((item) => item.enText.length > 0)
    .sort((a, b) => a.start - b.start);

  for (let i = 0; i < normalized.length; i++) {
    if (i > 0 && normalized[i].start < normalized[i - 1].start + 0.2) {
      normalized[i].start = Number((normalized[i - 1].start + 0.2).toFixed(1));
    }
    if (normalized[i].end <= normalized[i].start + 0.2) {
      normalized[i].end = Number((normalized[i].start + 0.6).toFixed(1));
    }
  }
  for (let i = 0; i < normalized.length - 1; i++) {
    if (normalized[i].end > normalized[i + 1].start) {
      normalized[i].end = Number(
        Math.max(normalized[i].start + 0.2, normalized[i + 1].start).toFixed(1)
      );
    }
  }

  const enrichedSubtitles: SubtitleItem[] = normalized.map((item, idx) => {
    const { raw: s, enText, zhText, start, end } = item;

    const rawWords = Array.isArray(s.words)
      ? s.words
      : Array.isArray(s.keywords)
        ? s.keywords
        : [];

    const validatedKeywords: KeywordItem[] = [];
    const seenLemmas = new Set<string>();

    for (const rw of rawWords) {
      const rawW = (rw.w || rw.word || '').trim();
      const rawL = (rw.l || rw.lemma || rawW).trim().toLowerCase();
      const rawMeaning = (rw.m || rw.meaning || '').trim();

      if (!rawW || !rawMeaning) continue;
      if (rawMeaning === zhText || rawMeaning.includes('原句語境：')) continue;

      const exactWordInEn = findExactSubstringInSentence(enText, rawW, rawL);
      if (!exactWordInEn) continue;
      if (seenLemmas.has(rawL)) continue;
      seenLemmas.add(rawL);

      const rawPos = (rw.p || rw.pos || (exactWordInEn.includes(' ') ? 'phr.' : 'n./v.')).trim();
      const isPhrase = rawPos === 'phr.' || exactWordInEn.includes(' ');
      const finalPos = isPhrase ? 'phr.' : rawPos;

      if (isPhrase) totalPhrases++;
      else totalVocab++;

      validatedKeywords.push({
        word: exactWordInEn,
        lemma: rawL,
        pos: finalPos,
        phonetic: (rw.ph || rw.phonetic || `/${rawL}/`).trim(),
        meaning: rawMeaning,
        level: isPhrase ? '道地實用片語' : defaultBadge,
        collocation: rw.collocation,
        exampleEn: (rw.exEn || rw.exampleEn || '').trim() || enText,
        exampleZh: (rw.exZh || rw.exampleZh || '').trim() || zhText
      });

      if (validatedKeywords.length >= 2) break;
    }

    if (validatedKeywords.length < 2) {
      const lexiconMatches = selectTutorKeywordsForSentence(enText, focusMode) || [];
      for (const lex of lexiconMatches) {
        if (!lex.meaning || !lex.isCurated) continue;
        const lowL = lex.lemma.toLowerCase();
        if (seenLemmas.has(lowL)) continue;
        const exactWordInEn = findExactSubstringInSentence(enText, lex.word, lex.lemma);
        if (!exactWordInEn) continue;

        seenLemmas.add(lowL);
        if (lex.pos === 'phr.') totalPhrases++;
        else totalVocab++;

        validatedKeywords.push({
          word: exactWordInEn,
          lemma: lex.lemma,
          pos: lex.pos,
          phonetic: lex.phonetic || `/${lex.lemma}/`,
          meaning: lex.meaning,
          level: lex.level || defaultBadge,
          exampleEn: lex.exampleEn || enText,
          exampleZh: lex.exampleZh || zhText
        });
        if (validatedKeywords.length >= 2) break;
      }
    }

    const rawNote = (s.note || s.grammarNote || '').trim();
    const isGenericBoilerplate =
      rawNote.includes('簡潔有力的短句更能創造演講節奏感') ||
      rawNote.includes('朗讀時請將介系詞與冠詞（to, of, the, in）');
    const grammarNote =
      rawNote.length >= 8 && !isGenericBoilerplate
        ? rawNote
        : buildTutorGrammarNote(enText, zhText, validatedKeywords);

    return {
      id: idx + 1,
      start,
      end,
      en: enText,
      zh: zhText,
      grammarNote,
      keywords: validatedKeywords
    };
  });

  const quiz = generateQuizFromSubtitles(enrichedSubtitles);
  const uniqueWordCount = new Set(
    enrichedSubtitles.flatMap((s) => (s.keywords || []).map((k) => k.word.toLowerCase()))
  ).size;

  const totalDurMin = Math.max(
    1,
    Math.round((enrichedSubtitles[enrichedSubtitles.length - 1]?.end || 60) / 60)
  );
  const introZh = enrichedSubtitles
    .slice(0, 2)
    .map((s) => s.zh)
    .join(' ');
  const midZh = enrichedSubtitles[Math.floor(enrichedSubtitles.length / 2)]?.zh || '';
  const endZh = enrichedSubtitles[enrichedSubtitles.length - 1]?.zh || '';

  return {
    subtitles: enrichedSubtitles,
    quiz,
    summary: {
      overviewZh: `已解析「${videoTitle}」（目前涵蓋約 ${totalDurMin} 分鐘、共 ${enrichedSubtitles.length} 個完整語句、${uniqueWordCount} 個家教精選單字與片語）。脈絡從「${introZh.slice(0, 45)}⋯」展開，中段探討「${midZh.slice(0, 45)}⋯」，接著談到「${endZh.slice(0, 45)}」。`,
      keyTakeaways: [
        `雙語時間軸精準對齊：共 ${enrichedSubtitles.length} 句中英對照字幕（${enrichedSubtitles[0]?.start || 0}s 至 ${enrichedSubtitles[enrichedSubtitles.length - 1]?.end || 0}s）`,
        `真人級家教標記：精選 ${totalPhrases} 處道地片語與 ${totalVocab} 個 B2–C2 專業字彙，自動排除簡單基礎字`,
        `精煉隨堂導讀（句型結構 × 母語連音 IPA）與 ${quiz.length} 題時間軸實戰測驗`
      ],
      difficultyLevel: 'B2–C1 線上家教精講版',
      topicTags: ['線上家教導讀', `共 ${enrichedSubtitles.length} 句`, '道地片語＋進階字彙']
    }
  };
}

// Stage 1 ultra-lightweight transcription schema (focuses 100% of Gemini's multimodal budget on verbatim audio-to-timestamp fidelity!)
const STAGE1_WINDOW_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reachedVideoEnd: {
      type: Type.BOOLEAN,
      description: 'true if the speaker has reached the actual end of the video within this clip window'
    },
    subtitles: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          startTime: {
            type: Type.STRING,
            description: 'Timestamp when the speaker starts this sentence in MM:SS or HH:MM:SS format'
          },
          endTime: {
            type: Type.STRING,
            description: 'Timestamp when the speaker finishes this sentence in MM:SS or HH:MM:SS format'
          },
          en: {
            type: Type.STRING,
            description: 'Exact verbatim English sentence spoken in the video audio'
          },
          zh: {
            type: Type.STRING,
            description: 'Natural Traditional Chinese translation of this exact sentence'
          }
        },
        required: ['startTime', 'endTime', 'en', 'zh']
      }
    }
  },
  required: ['reachedVideoEnd', 'subtitles']
};

// Stage 2 text-only Senior English Tutor schema
const STAGE2_TUTOR_BATCH_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    items: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.INTEGER },
          zh: { type: Type.STRING },
          note: {
            type: Type.STRING,
            description: 'Specific syntax/idiom/linking note quoting this sentence, or empty string "" if trivial filler'
          },
          words: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                w: { type: Type.STRING },
                l: { type: Type.STRING },
                p: { type: Type.STRING },
                ph: { type: Type.STRING },
                m: { type: Type.STRING },
                exEn: { type: Type.STRING },
                exZh: { type: Type.STRING }
              },
              required: ['w', 'l', 'p', 'ph', 'm', 'exEn', 'exZh']
            }
          }
        },
        required: ['id', 'zh', 'note', 'words']
      }
    }
  },
  required: ['items']
};

function fmtMmSs(sec: number): string {
  const t = Math.max(0, Math.floor(sec));
  const m = Math.floor(t / 60);
  const s = t % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

async function transcribeYoutubeWindowWithGemini({
  ai,
  videoId,
  videoTitle,
  winStart,
  winEnd
}: {
  ai: GoogleGenAI;
  videoId: string;
  videoTitle: string;
  winStart: number;
  winEnd: number;
}): Promise<{
  reachedVideoEnd: boolean;
  subtitles: RawGeminiSubtitleItem[];
}> {
  const prompt = `請仔細聆聽這段 YouTube 影片「${videoTitle}」從 ${fmtMmSs(winStart)} 到 ${fmtMmSs(winEnd)} 的「真實語音音軌」，逐字聽譯出這段時間內講者實際說出的每一句完整英文原句 (en) 與繁體中文翻譯 (zh)。
【絕對要求】：
1. 逐字忠實聽寫：en 必須是影片中講者實際開口說出的英文原話（可對照畫面文字，但絕不可自行改寫、濃縮或憑標題幻想未說過的內容）。
2. 真實絕對時間戳：startTime 與 endTime 請填寫相對於「整部原片從 00:00 開始」的 MM:SS（若影片超過一小時請用 HH:MM:SS）時間戳，每句約 3～8 秒自然斷句。
3. 若本時段內講者已說完全部影片內容結束，reachedVideoEnd 請設為 true，否則設為 false。`;

  const models = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash'];
  let lastError: any = null;

  for (const model of models) {
    try {
      const videoPart: any = {
        fileData: {
          fileUri: `https://www.youtube.com/watch?v=${videoId}`,
          mimeType: 'video/mp4'
        },
        videoMetadata: {
          startOffset: `${winStart}s`,
          endOffset: `${winEnd}s`,
          fps: 0.5
        }
      };

      const config: any = {
        responseMimeType: 'application/json',
        responseSchema: STAGE1_WINDOW_SCHEMA,
        temperature: 0.1,
        maxOutputTokens: 32768,
        mediaResolution: 'MEDIA_RESOLUTION_LOW'
      };
      if (model.startsWith('gemini-2.5')) {
        config.thinkingConfig = { thinkingBudget: 0 };
      }

      const response = await ai.models.generateContent({
        model,
        contents: [videoPart, { text: prompt }],
        config
      });

      const parsed = parseGeminiJsonSafely(response.text || '');
      const rawSubs = parsed.subtitles || [];
      if (rawSubs.length === 0) {
        return { reachedVideoEnd: true, subtitles: [] };
      }

      // Normalize timestamps per window: if Gemini returned clip-relative timestamps starting near 0 for winStart >= 60, shift by +winStart!
      const rawStarts = rawSubs.map((s) => parseTimestampToSeconds(s.startTime ?? s.start, -1));
      const validFirst = rawStarts.find((t) => t >= 0) ?? 0;
      const maxRawStart = Math.max(...rawStarts);
      const isRelativeToClip =
        winStart >= 60 && validFirst < winStart - 45 && maxRawStart <= winEnd - winStart + 35;

      const normalizedWindow: RawGeminiSubtitleItem[] = rawSubs.map((s) => {
        let st = parseTimestampToSeconds(s.startTime ?? s.start, winStart);
        let enTs = parseTimestampToSeconds(s.endTime ?? s.end, st + 3.5);
        if (isRelativeToClip) {
          st = Number((st + winStart).toFixed(1));
          enTs = Number((enTs + winStart).toFixed(1));
        }
        if (enTs <= st) enTs = Number((st + 3.0).toFixed(1));
        return {
          start: st,
          end: enTs,
          en: (s.en || '').trim(),
          zh: (s.zh || s.en || '').trim()
        };
      });

      const lastEnd = Number(normalizedWindow[normalizedWindow.length - 1]?.end ?? 0);
      const reachedEnd =
        Boolean(parsed.reachedVideoEnd) || (lastEnd > winStart && lastEnd < winEnd - 18);

      return { reachedVideoEnd: reachedEnd, subtitles: normalizedWindow };
    } catch (err: any) {
      lastError = err;
      const msg = String(err?.message || err || '');
      if (msg.includes('API_KEY_INVALID') || msg.includes('API key not valid')) {
        throw new Error(
          'GEMINI_KEY_INVALID: 您輸入的 Gemini API Key 無效，請檢查是否複製完整（應以 AIzaSy 開頭）。'
        );
      }
    }
  }

  throw lastError || new Error('WINDOW_TRANSCRIPTION_FAILED');
}

function deduplicateAndClampRawSubtitles(rawSubs: RawGeminiSubtitleItem[]): RawGeminiSubtitleItem[] {
  const sorted = [...rawSubs]
    .filter((s) => (s.en || '').trim().length > 0)
    .sort((a, b) => Number(a.start || 0) - Number(b.start || 0));

  const deduped: RawGeminiSubtitleItem[] = [];
  for (const cur of sorted) {
    const prev = deduped[deduped.length - 1];
    if (prev) {
      const timeDiff = Math.abs(Number(cur.start || 0) - Number(prev.start || 0));
      const aNorm = prev.en.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 28);
      const bNorm = cur.en.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 28);
      if (timeDiff < 1.2 && aNorm && aNorm === bNorm) {
        continue;
      }
    }
    deduped.push({ ...cur });
  }

  for (let i = 0; i < deduped.length; i++) {
    let st = Number(deduped[i].start || 0);
    let en = Number(deduped[i].end || st + 3.0);
    if (i > 0 && st < Number(deduped[i - 1].start || 0) + 0.2) {
      st = Number((Number(deduped[i - 1].start || 0) + 0.2).toFixed(1));
    }
    if (en <= st + 0.2) en = Number((st + 1.5).toFixed(1));
    deduped[i].start = Number(st.toFixed(1));
    deduped[i].end = Number(en.toFixed(1));
  }
  for (let i = 0; i < deduped.length - 1; i++) {
    const curEnd = Number(deduped[i].end || 0);
    const nextStart = Number(deduped[i + 1].start || 0);
    if (curEnd > nextStart) {
      deduped[i].end = Number(Math.max(Number(deduped[i].start || 0) + 0.2, nextStart).toFixed(1));
    }
  }

  return deduped.map((s, idx) => ({ ...s, id: idx + 1 }));
}

async function enrichSentencesWithGeminiTutor({
  ai,
  sentences,
  videoTitle,
  focusMode
}: {
  ai: GoogleGenAI;
  sentences: RawGeminiSubtitleItem[];
  videoTitle: string;
  focusMode: FocusMode;
}): Promise<RawGeminiSubtitleItem[]> {
  if (sentences.length === 0) return [];
  const focusInstruction = FOCUS_PROMPTS[focusMode] || FOCUS_PROMPTS['tech-interview'];
  const BATCH_SIZE = 30;
  const batches: RawGeminiSubtitleItem[][] = [];
  for (let i = 0; i < sentences.length; i += BATCH_SIZE) {
    batches.push(sentences.slice(i, i + BATCH_SIZE));
  }

  const runBatch = async (batch: RawGeminiSubtitleItem[]): Promise<RawGeminiSubtitleItem[]> => {
    const minimalInput = batch.map((b, idx) => ({
      id: b.id ?? idx + 1,
      en: b.en,
      zh: b.zh
    }));

    const prompt = `你是一位資深線上真人英文家教（帶領台灣學習者精讀 YouTube 影片「${videoTitle}」）。
【專項領域】：${focusInstruction}
請針對以下 ${minimalInput.length} 個英文句子，保留原本 id 並回傳高品質的家教解析 items：
1. zh：潤飾為自然道地的台灣繁體中文（AI/科技語境中 token 請譯為「詞元 (Token)」而非代幣）。
2. words（0～2 個）：只挑選真正值得這句話學習的「道地片語／慣用語 (p 標為 "phr.")」、「一詞多義陷阱字」或「B2–C2 進階專業詞彙」。
   - w 必須一字不差出現於該句 en 中！
   - 國中基礎字（hello, thank, people, year, world, good, think 等）嚴禁列入；極短寒暄句直接給空陣列 []。
   - m 必須清楚說明「該單字／片語在本句語境下的精準意思＋搭配詞或字根拆解」，絕不可複製整句翻譯！
3. note：只針對這一句真正值得學的句型文法、母語語氣或具體連音（例：want to -> wanna）寫一句精煉繁中導讀；若本句只是簡單過場寒暄（如 Thank you / All right），note 請直接回傳空字串 ""，嚴禁任何空泛套話！

輸入句子 JSON：
${JSON.stringify(minimalInput)}`;

    try {
      const res = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: STAGE2_TUTOR_BATCH_SCHEMA,
          temperature: 0.15,
          maxOutputTokens: 32768,
          thinkingConfig: { thinkingBudget: 0 }
        }
      });

      const parsed = JSON.parse(
        (res.text || '{}').replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim()
      );
      const items: Array<{
        id: number;
        zh?: string;
        note?: string;
        words?: RawGeminiWordItem[];
      }> = Array.isArray(parsed.items) ? parsed.items : [];

      return batch.map((orig, idx) => {
        const oid = orig.id ?? idx + 1;
        const matched = items.find((it) => it.id === oid) || items[idx];
        return {
          ...orig,
          zh: (matched?.zh || orig.zh || orig.en).trim(),
          note: (matched?.note || '').trim(),
          words: Array.isArray(matched?.words) ? matched.words : []
        };
      });
    } catch {
      // Gracefully fall back to local tutor lexicon enrichment for this batch
      return batch;
    }
  };

  // Run batches with concurrency = 2 to respect Free Tier RPM limits
  const enrichedBatches: RawGeminiSubtitleItem[] = [];
  for (let i = 0; i < batches.length; i += 2) {
    const pair = batches.slice(i, i + 2);
    const pairOut = await Promise.all(pair.map((b) => runBatch(b)));
    pairOut.forEach((arr) => enrichedBatches.push(...arr));
  }

  return enrichedBatches;
}

export async function analyzeYoutubeInBrowser({
  urlOrId,
  focusMode = 'tech-interview',
  apiKey,
  customTranscript,
  customTitle,
  onProgress
}: {
  urlOrId: string;
  focusMode: FocusMode;
  apiKey: string;
  customTranscript?: string;
  customTitle?: string;
  onProgress?: (status: { step: number; label: string }) => void;
}): Promise<VideoLesson> {
  const videoId = extractVideoIdClient(urlOrId) || 'custom_video';
  const cleanKey = sanitizeApiKey(apiKey);

  // 1. Check static pre-cached lessons in ./cache/ first
  if (!customTranscript) {
    for (const candidate of [
      `./cache/${videoId}_${focusMode}.json`,
      `./cache/${videoId}_tech-interview.json`
    ]) {
      try {
        const staticRes = await fetch(candidate);
        if (staticRes.ok) {
          const ct = staticRes.headers.get('content-type') || '';
          if (ct.includes('application/json') || candidate.endsWith('.json')) {
            const cachedLesson = await staticRes.json();
            if (
              cachedLesson &&
              Array.isArray(cachedLesson.subtitles) &&
              cachedLesson.subtitles.length > 0
            ) {
              return { ...cachedLesson, cached: true };
            }
          }
        }
      } catch {
        // ignore
      }
    }
  }

  const meta = await fetchVideoMetadataClient(videoId);
  const finalTitle = customTitle?.trim() || meta.title;

  // 2. If user provided a Gemini API Key, run 2-Stage Windowed Precision Pipeline
  if (cleanKey) {
    const ai = new GoogleGenAI({ apiKey: cleanKey });
    let rawSentences: RawGeminiSubtitleItem[] = [];
    let analyzedUntilSec: number | undefined;
    let hasMoreWindows = false;

    if (customTranscript?.trim()) {
      onProgress?.({ step: 1, label: '正在智慧斷句並校對時間軸' });
      const parsedItems = parseCustomTranscriptClient(customTranscript);
      rawSentences = parsedItems.map((it, idx) => ({
        id: idx + 1,
        start: it.start,
        end: it.end,
        en: it.en,
        zh: it.en
      }));
    } else {
      // Stage 1: Windowed verbatim audio transcription (3 min per window, up to 3 windows = 9 mins)
      for (let w = 0; w < MAX_INITIAL_WINDOWS; w++) {
        const winStart = w * INITIAL_WINDOW_SECONDS;
        const winEnd = (w + 1) * INITIAL_WINDOW_SECONDS;
        onProgress?.({
          step: Math.min(2, w + 1),
          label: `正在聽譯影片原音 ${fmtMmSs(winStart)}–${fmtMmSs(winEnd)}`
        });

        try {
          const winRes = await transcribeYoutubeWindowWithGemini({
            ai,
            videoId,
            videoTitle: finalTitle,
            winStart,
            winEnd
          });

          if (winRes.subtitles.length > 0) {
            rawSentences.push(...winRes.subtitles);
          }

          if (winRes.reachedVideoEnd || winRes.subtitles.length === 0) {
            hasMoreWindows = false;
            analyzedUntilSec = undefined;
            break;
          }

          analyzedUntilSec = winEnd;
          hasMoreWindows = w === MAX_INITIAL_WINDOWS - 1;
        } catch (winErr: any) {
          const msg = String(winErr?.message || winErr || '');
          if (msg.includes('GEMINI_KEY_INVALID') || rawSentences.length === 0) {
            throw winErr;
          }
          // Quota limit hit on window 2+: gracefully return already-transcribed windows with "continue" option!
          analyzedUntilSec = winStart;
          hasMoreWindows = true;
          break;
        }
      }
    }

    const cleanedRaw = deduplicateAndClampRawSubtitles(rawSentences);
    if (cleanedRaw.length === 0) {
      throw new Error(
        'GEMINI_CALL_FAILED: 無法從這支影片擷取到英文語音句子，請確認影片有英文旁白或手動貼上字幕。'
      );
    }

    // Stage 2: Online English Tutor enrichment
    onProgress?.({ step: 3, label: '英文家教正在精選重點單字、片語與文法導讀' });
    const tutorEnrichedRaw = await enrichSentencesWithGeminiTutor({
      ai,
      sentences: cleanedRaw,
      videoTitle: finalTitle,
      focusMode
    });

    onProgress?.({ step: 4, label: '正在生成隨堂測驗與學習摘要' });
    const enriched = enrichSubtitlesWithTutorEngine(tutorEnrichedRaw, finalTitle, focusMode);
    const duration = Math.ceil(
      Math.max(analyzedUntilSec || 0, enriched.subtitles[enriched.subtitles.length - 1]?.end || 180)
    );

    return {
      id: `yt_${videoId}`,
      videoId,
      title: finalTitle,
      channel: meta.channel,
      duration,
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      focusMode,
      analyzedUntilSec,
      hasMoreWindows,
      summary: enriched.summary,
      subtitles: enriched.subtitles,
      quiz: enriched.quiz
    };
  }

  // 3. Zero-Key customTranscript fallback via MyMemory CORS API + Curated Tutor Engine
  if (customTranscript && customTranscript.trim()) {
    onProgress?.({ step: 2, label: '正在翻譯自訂字幕並建立互動字卡' });
    const rawItems = parseCustomTranscriptClient(customTranscript);
    const translatedRaw: RawGeminiSubtitleItem[] = await Promise.all(
      rawItems.slice(0, 120).map(async (item) => {
        let zh = item.en;
        try {
          const r = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
              item.en
            )}&langpair=en|zh-TW`
          );
          const d = await r.json();
          if (d?.responseData?.translatedText) {
            zh = d.responseData.translatedText;
          }
        } catch {
          // ignore
        }
        return {
          start: item.start,
          end: item.end,
          en: item.en,
          zh
        };
      })
    );

    const enriched = enrichSubtitlesWithTutorEngine(translatedRaw, finalTitle, focusMode);

    return {
      id: `yt_${videoId}`,
      videoId,
      title: finalTitle,
      channel: meta.channel,
      duration: Math.ceil(enriched.subtitles[enriched.subtitles.length - 1]?.end || 120),
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      focusMode,
      summary: enriched.summary,
      subtitles: enriched.subtitles,
      quiz: enriched.quiz
    };
  }

  throw new Error('STATIC_HOST_NEEDS_API_KEY');
}

/**
 * Seamlessly extend a previously windowed YouTube analysis by +3 minutes.
 */
export async function extendYoutubeAnalysisWindow({
  lesson,
  apiKey,
  onProgress
}: {
  lesson: VideoLesson;
  apiKey: string;
  onProgress?: (status: { step: number; label: string }) => void;
}): Promise<VideoLesson> {
  const cleanKey = sanitizeApiKey(apiKey);
  if (!cleanKey) throw new Error('STATIC_HOST_NEEDS_API_KEY');
  const winStart = lesson.analyzedUntilSec ?? Math.floor(lesson.subtitles[lesson.subtitles.length - 1]?.end || 0);
  const winEnd = winStart + INITIAL_WINDOW_SECONDS;

  const ai = new GoogleGenAI({ apiKey: cleanKey });
  onProgress?.({
    step: 2,
    label: `正在接續聽譯影片 ${fmtMmSs(winStart)}–${fmtMmSs(winEnd)}`
  });

  const winRes = await transcribeYoutubeWindowWithGemini({
    ai,
    videoId: lesson.videoId,
    videoTitle: lesson.title,
    winStart,
    winEnd
  });

  if (winRes.subtitles.length === 0) {
    return {
      ...lesson,
      hasMoreWindows: false,
      analyzedUntilSec: undefined
    };
  }

  const existingRaw: RawGeminiSubtitleItem[] = lesson.subtitles.map((s) => ({
    start: s.start,
    end: s.end,
    en: s.en,
    zh: s.zh,
    note: s.grammarNote,
    words: s.keywords
  }));

  onProgress?.({ step: 3, label: '英文家教正在精選新增片段的重點單字與導讀' });
  const enrichedNewRaw = await enrichSentencesWithGeminiTutor({
    ai,
    sentences: deduplicateAndClampRawSubtitles(winRes.subtitles),
    videoTitle: lesson.title,
    focusMode: lesson.focusMode
  });

  const combinedRaw = deduplicateAndClampRawSubtitles([...existingRaw, ...enrichedNewRaw]);
  const enriched = enrichSubtitlesWithTutorEngine(combinedRaw, lesson.title, lesson.focusMode);

  // Preserve original lesson's already-generated keywords & notes where available
  const finalSubtitles: SubtitleItem[] = enriched.subtitles.map((sub) => {
    const existing = lesson.subtitles.find(
      (old) => Math.abs(old.start - sub.start) < 0.8 && old.en === sub.en
    );
    return existing ? { ...existing, id: sub.id } : sub;
  });

  return {
    ...lesson,
    duration: Math.ceil(
      Math.max(winRes.reachedVideoEnd ? 0 : winEnd, finalSubtitles[finalSubtitles.length - 1]?.end || lesson.duration)
    ),
    analyzedUntilSec: winRes.reachedVideoEnd ? undefined : winEnd,
    hasMoreWindows: !winRes.reachedVideoEnd,
    summary: enriched.summary,
    subtitles: finalSubtitles,
    quiz: generateQuizFromSubtitles(finalSubtitles)
  };
}

// In-memory cache for click-any-word instant dictionary lookups
const WORD_LOOKUP_CACHE = new Map<string, KeywordItem>();

/**
 * Look up ANY English word clicked inside a subtitle in its exact sentence context.
 */
export async function lookupWordInContext({
  word,
  sentenceEn,
  sentenceZh,
  apiKey
}: {
  word: string;
  sentenceEn: string;
  sentenceZh: string;
  apiKey: string;
}): Promise<KeywordItem> {
  const cleanWord = word.replace(/^[^A-Za-z]+|[^A-Za-z'-]+$/g, '').trim();
  const cacheKey = `${cleanWord.toLowerCase()}::${sentenceEn.slice(0, 48)}`;
  const cached = WORD_LOOKUP_CACHE.get(cacheKey);
  if (cached) return cached;

  const cleanKey = sanitizeApiKey(apiKey);
  if (cleanKey && cleanWord) {
    try {
      const ai = new GoogleGenAI({ apiKey: cleanKey });
      const schema = {
        type: Type.OBJECT,
        properties: {
          lemma: { type: Type.STRING },
          pos: { type: Type.STRING },
          phonetic: { type: Type.STRING },
          level: { type: Type.STRING },
          meaning: { type: Type.STRING },
          collocation: { type: Type.STRING },
          exampleEn: { type: Type.STRING },
          exampleZh: { type: Type.STRING }
        },
        required: ['lemma', 'pos', 'phonetic', 'level', 'meaning', 'exampleEn', 'exampleZh']
      };
      const res = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `你是一位專業親切的線上英文家教。學生在觀看影片時點擊了單字「${cleanWord}」。
原句英文：「${sentenceEn}」
原句中文：「${sentenceZh}」
請精準說明「${cleanWord}」在「這一句話中的詞義與用法」（含 KK/IPA 音標、常見搭配詞與一句實用英文例句及繁中翻譯）。`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: schema,
          temperature: 0.2,
          maxOutputTokens: 512,
          thinkingConfig: { thinkingBudget: 0 }
        }
      });
      if (res.text) {
        const parsed = JSON.parse(res.text);
        const result: KeywordItem = {
          word: cleanWord,
          lemma: parsed.lemma || cleanWord.toLowerCase(),
          pos: parsed.pos || 'n./v.',
          phonetic: parsed.phonetic || `/${cleanWord.toLowerCase()}/`,
          level: parsed.level || '語境即時查詞',
          collocation: parsed.collocation || undefined,
          meaning: parsed.meaning || cleanWord,
          exampleEn: parsed.exampleEn || sentenceEn,
          exampleZh: parsed.exampleZh || sentenceZh
        };
        WORD_LOOKUP_CACHE.set(cacheKey, result);
        return result;
      }
    } catch {
      // Fall back to Free Dictionary API + MyMemory
    }
  }

  // Zero-Key fallback: Free Dictionary API + MyMemory CORS translation
  const lowClean = cleanWord.toLowerCase();
  let phonetic = `/${lowClean}/`;
  let pos = 'n./v.';
  let defEn = '';
  let exampleEn = sentenceEn;

  try {
    const dictRes = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(lowClean)}`
    );
    if (dictRes.ok) {
      const data = await dictRes.json();
      const entry = data?.[0];
      if (entry) {
        phonetic =
          entry.phonetic || entry.phonetics?.find((p: any) => p.text)?.text || phonetic;
        const firstM = entry.meanings?.[0];
        if (firstM?.partOfSpeech) {
          const mapPos: Record<string, string> = {
            noun: 'n.',
            verb: 'v.',
            adjective: 'adj.',
            adverb: 'adv.',
            preposition: 'prep.',
            conjunction: 'conj.'
          };
          pos = mapPos[firstM.partOfSpeech] || firstM.partOfSpeech;
        }
        defEn = firstM?.definitions?.[0]?.definition || '';
        exampleEn = firstM?.definitions?.[0]?.example || sentenceEn;
      }
    }
  } catch {
    // ignore
  }

  let zhGloss = cleanWord;
  try {
    const trRes = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(lowClean)}&langpair=en|zh-TW`
    );
    if (trRes.ok) {
      const trData = await trRes.json();
      if (trData?.responseData?.translatedText) {
        zhGloss = trData.responseData.translatedText;
      }
    }
  } catch {
    // ignore
  }

  const fallbackResult: KeywordItem = {
    word: cleanWord,
    lemma: lowClean,
    pos,
    phonetic,
    level: '即時查詞',
    meaning: defEn ? `${zhGloss}（${defEn}）` : zhGloss,
    exampleEn,
    exampleZh: exampleEn === sentenceEn ? sentenceZh : ''
  };
  WORD_LOOKUP_CACHE.set(cacheKey, fallbackResult);
  return fallbackResult;
}

export async function askSentenceTutorClientFallback({
  sentenceEn,
  sentenceZh,
  userQuestion,
  videoTitle,
  apiKey
}: {
  sentenceEn: string;
  sentenceZh: string;
  userQuestion?: string;
  videoTitle: string;
  apiKey: string;
}) {
  const cleanKey = sanitizeApiKey(apiKey);
  if (cleanKey) {
    try {
      const ai = new GoogleGenAI({ apiKey: cleanKey });
      const schema = {
        type: Type.OBJECT,
        properties: {
          structureBreakdown: { type: Type.STRING },
          pronunciationTips: { type: Type.STRING },
          workplaceParaphrases: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                en: { type: Type.STRING },
                zh: { type: Type.STRING },
                nuance: { type: Type.STRING }
              },
              required: ['en', 'zh', 'nuance']
            }
          },
          tutorReply: { type: Type.STRING }
        },
        required: [
          'structureBreakdown',
          'pronunciationTips',
          'workplaceParaphrases',
          'tutorReply'
        ]
      };
      const res = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `你是一位專精於「科技外商與母語口語」的線上真人英文家教。
影片標題：「${videoTitle}」
目標英文原句：「${sentenceEn}」
目標中文翻譯：「${sentenceZh}」
學習者提問：「${
          userQuestion || '請幫我拆解這句話的文法結構、母語連音技巧與職場替換表達。'
        }」`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: schema,
          temperature: 0.3,
          thinkingConfig: { thinkingBudget: 0 }
        }
      });
      if (res.text) return JSON.parse(res.text);
    } catch {
      // fall through to local analysis
    }
  }

  const words = sentenceEn.split(/\s+/).filter(Boolean);
  return {
    structureBreakdown: `本句共 ${words.length} 個單字，以核心主詞與動詞推進論點（「${sentenceEn}」），搭配從屬子句或介系詞片語補充語境細節。`,
    pronunciationTips:
      '實詞（名詞、主要動詞、形容詞）需拉長母音重讀；功能詞（of, to, in, that, and）弱化為輕音 /ə/ 並與前字尾音自然連讀（Linking）。',
    workplaceParaphrases: [
      {
        en: `From a strategic standpoint, ${
          sentenceEn.charAt(0).toLowerCase() + sentenceEn.slice(1)
        }`,
        zh: `從策略角度來看，${sentenceZh}`,
        nuance: '適合在科技外商會議或跨部門同步時加強專業語氣'
      },
      {
        en: `What really matters here is that ${
          sentenceEn.charAt(0).toLowerCase() + sentenceEn.slice(1)
        }`,
        zh: `這裡真正關鍵的是：${sentenceZh}`,
        nuance: '適合在簡報總結或面試強調核心觀點時使用'
      }
    ],
    tutorReply: userQuestion
      ? `針對您的提問「${userQuestion}」：建議先掌握本句主幹動詞與轉折詞，若於右上角「設定」填入免費 Gemini API Key，即可啟動 Gemini 2.5 Flash 針對任意提問進行無限深度問答！`
      : '建議先用 0.8x 慢速跟讀兩遍，熟悉母語連音節奏後再挑戰 1.0x 原速口說評測！'
  };
}
