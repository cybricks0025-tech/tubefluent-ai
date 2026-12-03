// YouTube Transcript Extractor (Direct Innertube + Bilingual ZH-TW/EN Alignment + XML Format 3 ASR Word Timings) & Full-Video Smart Sentence Chunker

export function extractVideoId(input) {
  if (!input) return null;
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      return url.pathname.slice(1).split('/')[0]?.slice(0, 11) || null;
    }
    if (url.searchParams.get('v')) {
      return url.searchParams.get('v')?.slice(0, 11) || null;
    }
    const parts = url.pathname.split('/').filter(Boolean);
    const embedIdx = parts.findIndex((p) => ['embed', 'shorts', 'v', 'live'].includes(p));
    if (embedIdx !== -1 && parts[embedIdx + 1]) {
      return parts[embedIdx + 1].slice(0, 11);
    }
  } catch {
    const match = trimmed.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([0-9A-Za-z_-]{11})/);
    if (match) return match[1];
  }
  return null;
}

export async function fetchVideoMetadata(videoId) {
  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`;
    const res = await fetch(oembedUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)' }
    });
    if (res.ok) {
      const data = await res.json();
      return {
        videoId,
        title: data.title || `YouTube Video (${videoId})`,
        channel: data.author_name || 'YouTube Creator',
        thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
      };
    }
  } catch {
    // ignore oembed failure
  }
  return {
    videoId,
    title: `YouTube 英文學習影片 (${videoId})`,
    channel: 'YouTube Channel',
    thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
  };
}

function decodeHtmlEntities(str) {
  return (str || '')
    .replace(/[\uFEFF\u200B-\u200D]/g, '')
    .replace(/\u00A0/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/\s+/g, ' ')
    .trim();
}

function stripAudioCuesAndCredits(raw) {
  let t = (raw || '')
    .replace(/[\uFEFF\u200B-\u200D]/g, '')
    .replace(/\u00A0/g, ' ')
    .replace(/\[(?:music|applause|laughter|cheering|singing|音樂|掌聲|笑聲|music playing|intro video|video\s*-\s*no narration|video\s*-\s*song plays)\]/gi, ' ')
    .replace(/\((?:music|applause|laughter|singing|cheering)\)/gi, ' ')
    .replace(/^\s*(?:Transcriber|Translator|Reviewer|Captions by|Subtitles by|譯者|審譯者|翻譯|字幕)[:：][\s\S]*$/i, '')
    .replace(/^(?:Transcriber|Translator):\s*[^R]+Reviewer:\s*[A-Za-z\s]+/i, '')
    .replace(/^\s*(?:\[[^\]]{1,35}\]|(?:JENSEN(?:\s+HUANG)?|SPEAKER\s*\d*))\s*:?\s*/i, '')
    .replace(/^\s*[:：]\s*/, '')
    .replace(/_{3,}/g, '')
    .replace(/>>+/g, ' ')
    .replace(/[♪♫]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return t;
}

export function parseTimedTextXml(xmlText, { isAsr = false } = {}) {
  const rawSegments = [];

  // Format 3: <p t="12645" d="1370">...</p> (milliseconds; d may be omitted on some cues)
  const pRegex = /<p\s+([^>]*)>([\s\S]*?)<\/p>/g;
  let m;
  while ((m = pRegex.exec(xmlText)) !== null) {
    const attrs = m[1] || '';
    const innerXml = m[2] || '';
    const tMatch = attrs.match(/\bt="(\d+)"/);
    if (!tMatch) continue;

    const startMs = parseInt(tMatch[1], 10);
    const dMatch = attrs.match(/\bd="(\d+)"/);
    const durMs = dMatch ? parseInt(dMatch[1], 10) : 2500;

    const plainInner = innerXml.replace(/<[^>]+>/g, '');
    const decoded = decodeHtmlEntities(plainInner);
    const cleaned = stripAudioCuesAndCredits(decoded);
    if (!cleaned || /^\[.*\]$/.test(cleaned) || /^\(.*\)$/.test(cleaned)) {
      continue;
    }

    // ASR captions embed per-word <s t="offsetMs"> offsets inside <p>.
    // The outer <p d="..."> is the multi-line rolling screen duration (often 2-3x spoken speech!),
    // so compute actual spoken end from the final word offset + tail allowance.
    let spokenEndMs = startMs + durMs;
    const hasWordTags = /<s[\s>]/i.test(innerXml);
    if (hasWordTags || isAsr) {
      const sOffsets = [0];
      const sRegex = /<s\b([^>]*)>/g;
      let sm;
      while ((sm = sRegex.exec(innerXml)) !== null) {
        const stMatch = (sm[1] || '').match(/\bt="(\d+)"/);
        if (stMatch) {
          sOffsets.push(parseInt(stMatch[1], 10));
        }
      }
      const lastWordOffsetMs = Math.max(...sOffsets);
      spokenEndMs = Math.min(startMs + durMs, startMs + lastWordOffsetMs + 450);
    }

    const start = Number((startMs / 1000).toFixed(2));
    const end = Number((Math.max(startMs + 350, spokenEndMs) / 1000).toFixed(2));
    rawSegments.push({ start, end, text: cleaned });
  }

  let segments = rawSegments;

  // Format 1 fallback: <text start="12.64" dur="1.37">...</text> (seconds)
  if (segments.length === 0) {
    const textRegex = /<text\s+[^>]*start="([\d.]+)"(?:[^>]*dur="([\d.]+)")?[^>]*>([\s\S]*?)<\/text>/g;
    while ((m = textRegex.exec(xmlText)) !== null) {
      const start = parseFloat(m[1]);
      const dur = m[2] ? parseFloat(m[2]) : 2.5;
      const text = stripAudioCuesAndCredits(decodeHtmlEntities((m[3] || '').replace(/<[^>]+>/g, '')));
      if (!text || /^\[.*\]$/.test(text) || /^\(.*\)$/.test(text)) continue;
      segments.push({
        start: Number(start.toFixed(2)),
        end: Number((start + Math.max(0.4, dur)).toFixed(2)),
        text
      });
    }
  }

  // Strictly clamp every segment so it never overlaps the next spoken segment
  segments.sort((a, b) => a.start - b.start);
  for (let i = 0; i < segments.length; i++) {
    if (i < segments.length - 1 && segments[i + 1].start > segments[i].start + 0.15) {
      segments[i].end = Number(Math.min(segments[i].end, segments[i + 1].start).toFixed(2));
    }
    if (segments[i].end <= segments[i].start) {
      segments[i].end = Number((segments[i].start + 0.4).toFixed(2));
    }
  }

  return segments;
}

async function fetchPlayerDataViaInnertube(videoId) {
  // Fast direct ANDROID Innertube call (no watch-page HTML scrape needed)
  try {
    const directRes = await fetch('https://www.youtube.com/youtubei/v1/player?prettyPrint=false', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept-Language': 'en-US,en;q=0.9'
      },
      body: JSON.stringify({
        context: {
          client: {
            clientName: 'ANDROID',
            clientVersion: '20.10.38',
            hl: 'en'
          }
        },
        videoId
      })
    });
    if (directRes.ok) {
      const directData = await directRes.json();
      const tracks = directData?.captions?.playerCaptionsTracklistRenderer?.captionTracks;
      if (Array.isArray(tracks) && tracks.length > 0) {
        return directData;
      }
    }
  } catch {
    // Fall back to watch-page key scrape
  }

  const watchRes = await fetch(`https://www.youtube.com/watch?v=${videoId}&hl=en`, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      'Accept-Language': 'en-US,en;q=0.9'
    }
  });
  const html = await watchRes.text();

  const keyMatch = html.match(/"INNERTUBE_API_KEY":\s*"([a-zA-Z0-9_-]+)"/);
  if (!keyMatch) {
    throw new Error('INNERTUBE_KEY_NOT_FOUND');
  }
  const innertubeKey = keyMatch[1];

  const playerRes = await fetch(
    `https://www.youtube.com/youtubei/v1/player?key=${innertubeKey}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept-Language': 'en-US,en;q=0.9'
      },
      body: JSON.stringify({
        context: {
          client: {
            clientName: 'ANDROID',
            clientVersion: '20.10.38',
            hl: 'en'
          }
        },
        videoId
      })
    }
  );

  return playerRes.json();
}

export async function fetchRawYoutubeBilingualCaptions(videoId) {
  const playerData = await fetchPlayerDataViaInnertube(videoId);
  const captionTracks = playerData?.captions?.playerCaptionsTracklistRenderer?.captionTracks;

  if (!Array.isArray(captionTracks) || captionTracks.length === 0) {
    throw new Error('NO_CAPTIONS_FOUND');
  }

  const enManualExact = captionTracks.find(
    (t) => ['en', 'en-US', 'en-GB'].includes(t.languageCode) && t.kind !== 'asr'
  );
  const enManual =
    enManualExact || captionTracks.find((t) => t.languageCode?.startsWith('en') && t.kind !== 'asr');
  const enAuto = captionTracks.find((t) => t.languageCode?.startsWith('en'));
  const selectedEn = enManual || enAuto || captionTracks[0];
  const isAsr = selectedEn.kind === 'asr';

  const zhManualExact = captionTracks.find(
    (t) => (t.languageCode === 'zh-TW' || t.languageCode === 'zh-Hant') && t.kind !== 'asr'
  );

  const [enRes, zhRes] = await Promise.all([
    fetch(selectedEn.baseUrl),
    zhManualExact ? fetch(zhManualExact.baseUrl).catch(() => null) : Promise.resolve(null)
  ]);

  if (!enRes.ok) {
    throw new Error(
      enRes.status === 429 || enRes.status === 403
        ? `YOUTUBE_CAPTION_HTTP_${enRes.status}`
        : `YOUTUBE_CAPTION_FETCH_ERROR_${enRes.status}`
    );
  }

  const enXmlText = await enRes.text();
  const zhXmlText = zhRes && zhRes.ok ? await zhRes.text() : '';

  const enSegments = parseTimedTextXml(enXmlText, { isAsr });
  if (enSegments.length === 0) {
    throw new Error('EMPTY_CAPTIONS');
  }

  const zhSegments = zhXmlText ? parseTimedTextXml(zhXmlText, { isAsr: false }) : [];

  return {
    enSegments,
    zhSegments,
    isAsr,
    hasHumanZh: zhSegments.length > 0,
    durationSec: Number(playerData?.videoDetails?.lengthSeconds || 0)
  };
}

export async function fetchRawYoutubeCaptions(videoId) {
  const { enSegments } = await fetchRawYoutubeBilingualCaptions(videoId);
  return enSegments;
}

function cleanSegmentText(raw) {
  return stripAudioCuesAndCredits(raw);
}

/**
 * Fix mid-sentence dangling fragments across adjacent YouTube caption cues,
 * e.g. `"...how intelligence is made. A"` + `"new kind of factory..."`
 * or `"...all we have"` + `"learned. Tokens are..."`.
 */
function rebalanceDanglingFragments(rawSegments) {
  const segs = rawSegments
    .map((s) => ({
      start: Number(s.start),
      end: Number(s.end),
      text: cleanSegmentText(s.text)
    }))
    .filter((s) => s.text.length > 0);

  for (let i = 0; i < segs.length - 1; i++) {
    const cur = segs[i];
    const next = segs[i + 1];
    if (next.start - cur.end > 2.2) continue;

    // Case A: cur ends with sentence punctuation + 1-3 unpunctuated starting words of the next sentence
    const trailMatch = cur.text.match(/^(.*?[.?!]["')\]]?)\s+([A-Za-z0-9'’-]+(?:\s+[A-Za-z0-9'’-]+){0,2})$/);
    if (trailMatch && !/[.?!]["')\]]?$/.test(trailMatch[2])) {
      cur.text = trailMatch[1].trim();
      next.text = `${trailMatch[2].trim()} ${next.text}`.replace(/\s+/g, ' ').trim();
    }

    // Case B: cur lacks ending punctuation and next starts with 1-4 lowercase words ending a sentence + new capitalized sentence
    if (!endsWithSentencePunctuation(cur.text)) {
      const leadMatch = next.text.match(/^([a-z][^.?!]{0,36}[.?!]["')\]]?)\s+([A-Z0-9"'].*)$/);
      if (leadMatch && leadMatch[1].split(/\s+/).length <= 4) {
        cur.text = `${cur.text} ${leadMatch[1]}`.replace(/\s+/g, ' ').trim();
        next.text = leadMatch[2].trim();
      }
    }
  }

  return segs.filter((s) => s.text.length > 0);
}

/**
 * Split a single segment that contains multiple sentences (e.g. from manual captions)
 * into strictly monotonic proportional sub-segments so each sentence has its own accurate start/end time.
 */
function expandMultiSentenceSegments(rawSegments) {
  const rebalanced = rebalanceDanglingFragments(rawSegments);
  const expanded = [];

  for (const seg of rebalanced) {
    const clean = seg.text;
    if (!clean || /^\[.*\]$/.test(clean) || /^\(.*\)$/.test(clean) || /^[♪♫]+$/.test(clean)) {
      continue;
    }

    let start = Number(seg.start);
    let end = Number(seg.end);
    const wordCount = clean.split(/\s+/).length;
    const maxExpectedDur = Math.max(6.5, wordCount * 0.6 + 2.5);
    if (end - start > maxExpectedDur + 5.0) {
      end = Number((start + maxExpectedDur).toFixed(2));
    }
    if (end <= start) {
      end = Number((start + 0.5).toFixed(2));
    }

    const protectedText = clean
      .replace(/\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|e\.g|i\.e)\./gi, '$1<DOT>')
      .replace(/(\d)\.(\d)/g, '$1<DOT>$2');

    const parts = protectedText
      .split(/(?<=[.?!]["']?)\s+(?=[A-Z0-9"'])/)
      .map((p) => p.replace(/<DOT>/g, '.').trim())
      .filter(Boolean);

    const totalDur = end - start;
    // Do not split if the cue is too short to subdivide meaningfully without timestamp collisions
    if (parts.length <= 1 || totalDur < parts.length * 0.55) {
      expanded.push({ start, end, text: clean });
    } else {
      const totalChars = parts.reduce((acc, p) => acc + p.length, 0) || 1;
      let cursor = start;
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        const remaining = end - cursor;
        const dur =
          i === parts.length - 1
            ? remaining
            : Math.min(remaining - (parts.length - 1 - i) * 0.35, Math.max(0.45, totalDur * (part.length / totalChars)));
        const pStart = Number(cursor.toFixed(2));
        const pEnd =
          i === parts.length - 1
            ? Number(end.toFixed(2))
            : Number(Math.max(pStart + 0.35, cursor + dur).toFixed(2));
        cursor = pEnd;
        expanded.push({
          start: pStart,
          end: pEnd,
          text: part
        });
      }
    }
  }
  return expanded;
}

function endsWithSentencePunctuation(text) {
  const trimmed = (text || '').trim();
  if (!/[.?!]["')\]]?$/.test(trimmed)) return false;
  if (/\b(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc)\.$/.test(trimmed)) return false;
  return true;
}

/**
 * Full-Video Smart Sentence Chunker (全片精準時間軸對齊演算法)
 * Preserves exact sentence start/end timestamps, merges fragments cleanly into natural sentences,
 * and enforces strict non-overlapping monotonic timestamps.
 */
export function chunkTranscriptIntoSentences(rawSegments, maxSentences = 2500) {
  if (!Array.isArray(rawSegments) || rawSegments.length === 0) return [];

  const segments = expandMultiSentenceSegments(rawSegments);
  const merged = [];
  let current = null;

  const flushCurrent = () => {
    if (!current || !current.text) return;
    let formatted = current.text.replace(/\s+/g, ' ').trim();
    if (!formatted) {
      current = null;
      return;
    }
    formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1);
    if (!/[.?!]["')\]]?$/.test(formatted)) {
      formatted += '.';
    }
    merged.push({
      id: merged.length + 1,
      start: Number(current.start.toFixed(1)),
      end: Number(Math.max(current.start + 0.5, current.end).toFixed(1)),
      en: formatted
    });
    current = null;
  };

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    const cleanText = seg.text;
    if (!cleanText) continue;

    if (!current) {
      current = {
        start: seg.start,
        end: seg.end,
        text: cleanText
      };
    } else {
      const gap = seg.start - current.end;
      const currentWords = current.text.split(/\s+/).length;
      const segWords = cleanText.split(/\s+/).length;
      const combinedDuration = seg.end - current.start;

      const shouldFlushBefore =
        (endsWithSentencePunctuation(current.text) && currentWords >= 2) ||
        gap > 0.9 ||
        currentWords + segWords > 24 ||
        (combinedDuration > 8.5 && currentWords >= 6);

      if (shouldFlushBefore) {
        flushCurrent();
        current = {
          start: seg.start,
          end: seg.end,
          text: cleanText
        };
      } else {
        current.text = `${current.text} ${cleanText}`.replace(/\s+/g, ' ').trim();
        current.end = Math.max(current.end, seg.end);
      }
    }

    if (current && endsWithSentencePunctuation(current.text) && current.text.split(/\s+/).length >= 3) {
      flushCurrent();
    }
  }

  flushCurrent();

  // Enforce strictly monotonic, zero-overlap timestamps across every single sentence
  for (let i = 0; i < merged.length; i++) {
    if (i > 0 && merged[i].start < merged[i - 1].start + 0.2) {
      merged[i].start = Number((merged[i - 1].start + 0.2).toFixed(1));
    }
    if (merged[i].end <= merged[i].start + 0.2) {
      merged[i].end = Number((merged[i].start + 0.5).toFixed(1));
    }
  }
  for (let i = 0; i < merged.length - 1; i++) {
    if (merged[i].end > merged[i + 1].start) {
      merged[i].end = Number(Math.max(merged[i].start + 0.2, merged[i + 1].start).toFixed(1));
    }
  }

  return merged.slice(0, maxSentences);
}

/**
 * Assign each human Traditional Chinese subtitle segment to the single English sentence
 * with the highest temporal overlap (zero duplication across sentences).
 * Returns an array aligned 1:1 with `chunkedEnSentences` ("" if no human ZH matched).
 */
export function alignHumanZhToSentences(chunkedEnSentences, zhSegments) {
  if (!Array.isArray(chunkedEnSentences) || chunkedEnSentences.length === 0) return [];
  if (!Array.isArray(zhSegments) || zhSegments.length === 0) {
    return chunkedEnSentences.map(() => '');
  }

  const cleanZhSegs = zhSegments
    .map((z) => ({
      start: Number(z.start),
      end: Number(z.end),
      text: stripAudioCuesAndCredits(z.text)
    }))
    .filter((z) => z.text && !/^(?:譯者|審譯者|翻譯|字幕)[:：]/.test(z.text));

  const assignedBuckets = chunkedEnSentences.map(() => []);

  for (const z of cleanZhSegs) {
    const zMid = (z.start + z.end) / 2;
    let bestIdx = -1;
    let bestScore = 0;

    for (let i = 0; i < chunkedEnSentences.length; i++) {
      const en = chunkedEnSentences[i];
      if (en.end < z.start - 0.5) continue;
      if (en.start > z.end + 0.5) break;

      const overlapStart = Math.max(en.start, z.start);
      const overlapEnd = Math.min(en.end, z.end);
      const overlap = Math.max(0, overlapEnd - overlapStart);
      const zDur = Math.max(0.2, z.end - z.start);
      const overlapRatio = overlap / zDur;
      const midBonus = zMid >= en.start - 0.15 && zMid <= en.end + 0.15 ? 0.35 : 0;
      const score = overlapRatio + midBonus;

      if (score > bestScore && (overlap >= 0.25 || overlapRatio >= 0.45 || midBonus > 0)) {
        bestScore = score;
        bestIdx = i;
      }
    }

    if (bestIdx !== -1) {
      assignedBuckets[bestIdx].push(z.text);
    }
  }

  return assignedBuckets.map((parts) => {
    if (parts.length === 0) return '';
    let joined = parts[0];
    for (let i = 1; i < parts.length; i++) {
      const prev = joined;
      const next = parts[i];
      const prevAscii = /[A-Za-z0-9]$/.test(prev);
      const nextAscii = /^[A-Za-z0-9]/.test(next);
      joined = prevAscii || nextAscii ? `${prev} ${next}` : `${prev}${next}`;
    }
    return joined.replace(/\s+/g, ' ').trim();
  });
}

function parseClockTimestamp(tsStr) {
  const m = (tsStr || '').trim().match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?(?:[.,](\d+))?$/);
  if (!m) return null;
  if (m[3] !== undefined) {
    return parseInt(m[1], 10) * 3600 + parseInt(m[2], 10) * 60 + parseInt(m[3], 10);
  }
  return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
}

/**
 * Parse user-pasted raw text, SRT/VTT subtitles, or YouTube's "Show transcript" copy-paste format
 * (where `0:07` appears on its own line above text) into timestamped segments.
 */
export function parseCustomTranscriptText(rawText) {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const segments = [];
  let cursorTime = 0;
  let pendingStart = null;
  let pendingTexts = [];
  let hasExplicitTimestamps = false;

  const flushPending = (nextStart = null) => {
    if (pendingTexts.length === 0) {
      if (pendingStart !== null) cursorTime = pendingStart;
      return;
    }
    const text = pendingTexts.join(' ').replace(/\s+/g, ' ').trim();
    pendingTexts = [];
    const start = pendingStart !== null ? pendingStart : cursorTime;
    const wordCount = Math.max(1, text.split(/\s+/).length);
    const estimatedEnd = start + Math.max(2.2, Math.min(8.5, wordCount * 0.42));
    const end =
      nextStart !== null && nextStart > start + 0.3
        ? Math.min(nextStart, estimatedEnd + 1.5)
        : estimatedEnd;
    segments.push({
      start: Number(start.toFixed(1)),
      end: Number(end.toFixed(1)),
      text
    });
    cursorTime = Math.max(end, nextStart ?? end);
    pendingStart = null;
  };

  for (const line of lines) {
    if (/^\d+$/.test(line) || line === 'WEBVTT') continue;

    // SRT / VTT cue arrow
    const srtMatch = line.match(
      /^(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d+)?)\s*-->\s*(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d+)?)/
    );
    if (srtMatch) {
      hasExplicitTimestamps = true;
      const s = parseClockTimestamp(srtMatch[1]);
      if (s !== null) {
        flushPending(s);
        pendingStart = s;
      }
      continue;
    }

    // YouTube "Show transcript" standalone timestamp line: e.g. "0:07" or "1:04:22"
    const standaloneTs = line.match(/^\[?(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d+)?)\]?$/);
    if (standaloneTs) {
      hasExplicitTimestamps = true;
      const s = parseClockTimestamp(standaloneTs[1]);
      if (s !== null) {
        flushPending(s);
        pendingStart = s;
      }
      continue;
    }

    // Inline "[0:07] Some text" or "0:07 Some text"
    const inlineMatch = line.match(/^\[?(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d+)?)\]?\s+(.+)$/);
    if (inlineMatch) {
      hasExplicitTimestamps = true;
      const s = parseClockTimestamp(inlineMatch[1]);
      if (s !== null) {
        flushPending(s);
        pendingStart = s;
        pendingTexts.push(inlineMatch[2].trim());
        continue;
      }
    }

    if (hasExplicitTimestamps) {
      pendingTexts.push(line);
    } else {
      const wordCount = Math.max(1, line.split(/\s+/).length);
      const dur = Math.max(2.8, Math.min(9, wordCount * 0.42));
      segments.push({
        start: Number(cursorTime.toFixed(1)),
        end: Number((cursorTime + dur).toFixed(1)),
        text: line
      });
      cursorTime += dur + 0.3;
    }
  }

  flushPending(null);

  return chunkTranscriptIntoSentences(segments, 2500);
}
