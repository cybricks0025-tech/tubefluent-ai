// Professional Online English Tutor Lexicon, Phrase Matcher & Sentence Coach
// 專為「線上真人感英文家教」設計：精準標記道地片語 (Phrasal Verbs / Idioms / Collocations) 與 B2-C2 專業高階字彙，拒絕標記國小國中基礎字與套版廢話。

export const BASIC_WORDS = new Set([
  // Function words, pronouns, determiners, prepositions, auxiliaries
  'the', 'and', 'that', 'have', 'for', 'not', 'with', 'you', 'this', 'but',
  'his', 'from', 'they', 'say', 'her', 'she', 'will', 'one', 'all', 'would',
  'there', 'their', 'what', 'out', 'about', 'who', 'get', 'which', 'when',
  'make', 'can', 'like', 'time', 'just', 'him', 'know', 'take', 'people',
  'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see', 'other',
  'than', 'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think',
  'also', 'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first',
  'well', 'way', 'even', 'new', 'want', 'because', 'any', 'these', 'give',
  'day', 'most', 'very', 'was', 'were', 'are', 'been', 'has', 'had', 'going',
  'really', 'something', 'things', 'thing', 'lot', 'where', 'much', 'more',
  'those', 'being', 'through', 'should', 'actually', 'every', 'little', 'around',
  'himself', 'herself', 'itself', 'themselves', 'ourselves', 'yourself', 'yourselves',
  'myself', 'someone', 'anyone', 'everyone', 'everybody', 'somebody', 'nobody',
  'nothing', 'anything', 'everything', 'somewhere', 'anywhere', 'everywhere',
  'another', 'between', 'without', 'against', 'already', 'whether', 'however',
  'instead', 'outside', 'inside', 'forward', 'behind', 'together', 'perhaps',
  'always', 'never', 'often', 'sometimes', 'usually', 'almost', 'enough',
  'quite', 'rather', 'pretty', 'maybe', 'probably', 'especially', 'certainly',
  'before', 'during', 'within', 'across', 'toward', 'towards', 'though',
  'although', 'unless', 'until', 'while', 'since', 'whereas',

  // Common A1-B1 everyday nouns, verbs, adjectives (and inflections) that a real tutor wouldn't highlight alone
  'welcome', 'welcomed', 'welcoming', 'hello', 'thank', 'thanks', 'sorry', 'please',
  'morning', 'afternoon', 'evening', 'tonight', 'today', 'tomorrow', 'yesterday',
  'minute', 'minutes', 'second', 'seconds', 'hour', 'hours', 'week', 'weeks',
  'month', 'months', 'years', 'night', 'nights', 'weekend', 'moment', 'moments',
  'number', 'numbers', 'letter', 'letters', 'word', 'words', 'sentence', 'sentences',
  'question', 'questions', 'answer', 'answers', 'example', 'examples', 'problem', 'problems',
  'reason', 'reasons', 'result', 'results', 'change', 'changes', 'changed', 'changing',
  'start', 'starts', 'started', 'starting', 'begin', 'begins', 'began', 'beginning',
  'finish', 'finished', 'end', 'ends', 'ended', 'ending', 'stop', 'stopped', 'stopping',
  'continue', 'continued', 'keep', 'keeps', 'kept', 'keeping', 'stay', 'stayed', 'staying',
  'leave', 'leaves', 'left', 'leaving', 'move', 'moves', 'moved', 'moving',
  'live', 'lives', 'lived', 'living', 'life', 'world', 'country', 'countries',
  'city', 'cities', 'town', 'place', 'places', 'home', 'house', 'houses', 'room', 'rooms',
  'school', 'schools', 'college', 'university', 'universities', 'class', 'classes',
  'student', 'students', 'teacher', 'teachers', 'friend', 'friends', 'family', 'families',
  'parent', 'parents', 'mother', 'father', 'daughter', 'daughters', 'son', 'sons',
  'child', 'children', 'baby', 'babies', 'wife', 'husband', 'woman', 'women', 'man', 'men',
  'girl', 'girls', 'boy', 'boys', 'person', 'human', 'humans', 'body', 'bodies',
  'hand', 'hands', 'head', 'heads', 'eye', 'eyes', 'face', 'faces', 'heart', 'hearts',
  'mind', 'minds', 'brain', 'brains', 'voice', 'voices', 'sound', 'sounds',
  'water', 'food', 'foods', 'money', 'dollar', 'dollars', 'book', 'books', 'paper', 'papers',
  'page', 'pages', 'picture', 'pictures', 'image', 'images', 'video', 'videos',
  'music', 'song', 'songs', 'movie', 'movies', 'game', 'games', 'story', 'stories',
  'computer', 'computers', 'phone', 'phones', 'screen', 'screens', 'internet', 'website',
  'company', 'companies', 'business', 'businesses', 'office', 'market', 'markets',
  'product', 'products', 'service', 'services', 'system', 'systems', 'program', 'programs',
  'group', 'groups', 'team', 'teams', 'member', 'members', 'part', 'parts', 'side', 'sides',
  'point', 'points', 'line', 'lines', 'area', 'areas', 'level', 'levels', 'kind', 'kinds',
  'type', 'types', 'sort', 'form', 'forms', 'case', 'cases', 'fact', 'facts', 'idea', 'ideas',
  'information', 'knowledge', 'power', 'energy', 'nature', 'future', 'history', 'science',
  'language', 'english', 'chinese', 'spanish', 'french', 'german', 'japanese',
  'experience', 'experiences', 'experienced', 'difficult', 'difficulty', 'option', 'options',
  'government', 'governments', 'craziness', 'supposed', 'output', 'outputs', 'input', 'inputs',

  // Common verbs & inflections
  'become', 'becomes', 'became', 'becoming', 'seem', 'seems', 'seemed', 'feel', 'feels', 'felt', 'feeling',
  'try', 'tries', 'tried', 'trying', 'call', 'calls', 'called', 'calling',
  'ask', 'asks', 'asked', 'asking', 'need', 'needs', 'needed', 'needing',
  'help', 'helps', 'helped', 'helping', 'talk', 'talks', 'talked', 'talking',
  'speak', 'speaks', 'spoke', 'spoken', 'speaking', 'tell', 'tells', 'told', 'telling',
  'mean', 'means', 'meant', 'meaning', 'show', 'shows', 'showed', 'shown', 'showing',
  'hear', 'hears', 'heard', 'hearing', 'listen', 'listens', 'listened', 'listening',
  'watch', 'watches', 'watched', 'watching', 'play', 'plays', 'played', 'playing',
  'run', 'runs', 'ran', 'running', 'walk', 'walks', 'walked', 'walking',
  'sit', 'sits', 'sat', 'sitting', 'stand', 'stands', 'stood', 'standing',
  'put', 'puts', 'putting', 'set', 'sets', 'setting', 'bring', 'brings', 'brought', 'bringing',
  'hold', 'holds', 'held', 'holding', 'write', 'writes', 'wrote', 'written', 'writing',
  'read', 'reads', 'reading', 'learn', 'learns', 'learned', 'learning',
  'study', 'studies', 'studied', 'studying', 'teach', 'teaches', 'taught', 'teaching',
  'understand', 'understands', 'understood', 'understanding',
  'remember', 'remembers', 'remembered', 'remembering', 'forget', 'forgot', 'forgotten',
  'believe', 'believes', 'believed', 'believing', 'happen', 'happens', 'happened', 'happening',
  'appear', 'appears', 'appeared', 'create', 'creates', 'created', 'creating',
  'build', 'builds', 'built', 'building', 'make', 'makes', 'made', 'making',
  'find', 'finds', 'found', 'finding', 'lose', 'loses', 'lost', 'losing',
  'pay', 'pays', 'paid', 'paying', 'buy', 'buys', 'bought', 'buying',
  'sell', 'sells', 'sold', 'selling', 'send', 'sends', 'sent', 'sending',
  'spend', 'spends', 'spent', 'spending', 'grow', 'grows', 'grew', 'grown', 'growing',
  'open', 'opens', 'opened', 'opening', 'close', 'closes', 'closed', 'closing',
  'turn', 'turns', 'turned', 'turning', 'drop', 'dropped', 'dropping', 'love', 'loves', 'loved', 'loving',
  'hope', 'hopes', 'hoped', 'hoping',
  'wait', 'waits', 'waited', 'waiting', 'pass', 'passes', 'passed', 'passing',
  'reach', 'reaches', 'reached', 'reaching', 'expect', 'expected', 'expecting',
  'decide', 'decided', 'choose', 'chose', 'chosen', 'follow', 'followed', 'following',
  'thought', 'thoughts', 'thinking', 'knew', 'known', 'knowing', 'given', 'giving', 'gave',
  'taken', 'taking', 'took', 'seen', 'seeing', 'saw', 'done', 'doing', 'did', 'does',
  'went', 'gone', 'came', 'coming', 'got', 'gotten', 'getting', 'having',

  // Common A1-B1 adjectives & adverbs
  'great', 'greater', 'greatest', 'small', 'smaller', 'smallest', 'large', 'larger', 'largest',
  'high', 'higher', 'highest', 'low', 'lower', 'lowest', 'long', 'longer', 'longest',
  'short', 'shorter', 'shortest', 'old', 'older', 'oldest', 'young', 'younger', 'youngest',
  'important', 'different', 'possible', 'available', 'able', 'likely', 'free', 'true',
  'real', 'right', 'wrong', 'best', 'better', 'worse', 'worst', 'sure', 'clear',
  'easy', 'easier', 'easiest', 'hard', 'harder', 'hardest', 'strong', 'stronger', 'strongest',
  'whole', 'full', 'empty', 'early', 'earlier', 'late', 'later', 'latest', 'fast', 'faster',
  'slow', 'slowly', 'quickly', 'easily', 'simply', 'nearly', 'finally', 'suddenly',
  'forever', 'alright', 'okay', 'yeah', 'nice', 'happy',
  'ready', 'simple', 'single', 'special', 'certain', 'common', 'general', 'public', 'personal',
  'social', 'local', 'national', 'international', 'political', 'economic', 'financial',
  'medical', 'actual', 'normal', 'similar',
  'various', 'several', 'popular', 'modern', 'traditional', 'final', 'main', 'major',
  'recent', 'current', 'entire', 'total', 'complete', 'completely', 'totally', 'exactly',
  'directly', 'immediately', 'recently', 'currently', 'normally', 'naturally',
  'basic', 'basically', 'super', 'crazy', 'amazing', 'awesome', 'wonderful',
  'beautiful', 'bright', 'dark', 'light', 'heavy', 'heavier', 'deep', 'deeper', 'wide',

  // Numbers & Proper Nouns from cached videos
  'zero', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'twenty', 'thirty', 'forty', 'fifty', 'hundred', 'thousand', 'million', 'billion', 'trillion',
  'third', 'fourth', 'fifth', 'stanford', 'reed', 'kelsey', 'lela', 'josh', 'kaufman',
  'urban', 'jensen', 'huang', 'nvidia', 'cuda', 'blackwell', 'rubin', 'dlss', 'olaf',
  'gustavo', 'rocha', 'marssi', 'draw', 'transcriber', 'reviewer', 'translator', 'laughter', 'applause'
]);

const INVARIANT_S_WORDS = new Set([
  'pancreas', 'bias', 'campus', 'focus', 'status', 'thesis', 'crisis',
  'basis', 'analysis', 'species', 'series', 'canvas', 'atlas', 'consensus',
  'apparatus', 'hypothesis', 'diagnosis', 'emphasis', 'chaos'
]);

const IRREGULAR_LEMMAS = {
  matrices: 'matrix',
  hypotheses: 'hypothesis',
  crises: 'crisis',
  analyses: 'analysis',
  criteria: 'criterion',
  phenomena: 'phenomenon',
  calligraphed: 'calligraph',
  calligraphing: 'calligraph'
};

/**
 * Curated High-Value Idioms, Phrasal Verbs & Native Collocations (85+ entries)
 * Ordered so longer / more specific expressions match first.
 */
export const TUTOR_PHRASES = [
  {
    regex: /\bstay\s+hungry,?\s+stay\s+foolish\b/i,
    lemma: 'Stay hungry. Stay foolish.',
    pos: 'phr.',
    phonetic: '/steɪ ˈhʌŋɡri steɪ ˈfulɪʃ/',
    level: '經典名言片語',
    meaning: '求知若飢，虛心若愚（保持對新知的強烈渴望，並以初學者的謙遜勇敢嘗試）',
    exampleEn: 'In a rapidly evolving AI era, the best mindset is still to stay hungry, stay foolish.',
    exampleZh: '在快速演進的 AI 時代，最佳的心態依然是「求知若飢，虛心若愚」。'
  },
  {
    regex: /\b(?:wrap|wraps|wrapped|wrapping)\s+(?:your|our|my|their|one's)\s+head\s+around\b/i,
    lemma: "wrap one's head around",
    pos: 'phr.',
    phonetic: '/ræp jʊr hɛd əˈraʊnd/',
    level: '母語高頻慣用語',
    meaning: '徹底理解、想通（某個抽象或反直覺的複雜概念，科技教學與討論極常用）',
    exampleEn: 'It takes a moment to wrap your head around a 13,000-dimensional parameter space.',
    exampleZh: '你需要花點時間才能徹底理解一個高達一萬三千維度的參數空間。'
  },
  {
    regex: /\bput\s+(?:me|him|her|them|someone)?\s*up\s+for\s+adoption\b/i,
    lemma: 'put up for adoption',
    pos: 'phr.',
    phonetic: '/pʊt ʌp fɔr əˈdɑpʃən/',
    level: 'C1 敘事搭配詞',
    meaning: '送養、將（嬰兒）交由他人領養（標準美語法律與生活搭配詞，動詞必配 put up for）',
    exampleEn: 'She decided to put her newborn baby up for adoption so the child could receive a college education.',
    exampleZh: '她決定將剛出生的嬰兒交由他人領養，好讓孩子能獲得大學教育。'
  },
  {
    regex: /\bthe\s+closest\s+(?:I've|I\s+have|we've|you've)?\s*ever\s+gotten\s+to\b/i,
    lemma: 'the closest ... ever gotten to',
    pos: 'phr.',
    phonetic: '/ðə ˈkloʊsəst ... ˈɡɑtən tu/',
    level: '高分口語句塊',
    meaning: '這輩子距離⋯最近的一次（以最高級＋現在完成式＋ever＋get to 生動強調「史上最接近但未真正發生」）',
    exampleEn: 'Speaking at the graduation ceremony was the closest I have ever gotten to earning a college degree.',
    exampleZh: '在畢業典禮上致詞，是我這輩子距離獲得大學學位最近的一次。'
  },
  {
    regex: /\bfrom\s+the\s+ground\s+up\b/i,
    lemma: 'from the ground up',
    pos: 'phr.',
    phonetic: '/frʌm ðə ɡraʊnd ʌp/',
    level: '外商產品高頻片語',
    meaning: '從底層全新打造、徹頭徹尾重新設計（強調不是修補舊系統，而是從地基開始重構）',
    exampleEn: 'We redesigned the entire data center architecture from the ground up for AI reasoning.',
    exampleZh: '我們為了 AI 推理運算，從底層徹底重新設計了整個資料中心架構。'
  },
  {
    regex: /\bat\s+the\s+end\s+of\s+the\s+day\b/i,
    lemma: 'at the end of the day',
    pos: 'phr.',
    phonetic: '/æt ði ɛnd əv ðə deɪ/',
    level: '職場演講必備片語',
    meaning: '說到底、歸根究柢、到頭來（與時間無關，用來為一段長論述下最核心的總結）',
    exampleEn: 'At the end of the day, execution speed matters far more than slide decks.',
    exampleZh: '說到底，執行速度遠比簡報投影片更重要。'
  },
  {
    regex: /\bas\s+a\s+matter\s+of\s+fact\b/i,
    lemma: 'as a matter of fact',
    pos: 'phr.',
    phonetic: '/æz ə ˈmætɚ əv fækt/',
    level: 'B2 口語加強語氣',
    meaning: '事實上、其實正好相反（用來補強前句觀點，或禮貌地修正對方的認知）',
    exampleEn: 'It looks intimidating at first; as a matter of fact, the core rule takes ten minutes to learn.',
    exampleZh: '起初看起來很嚇人；事實上，核心規則只要十分鐘就學得會。'
  },
  {
    regex: /\b(?:take|takes|took|taken|taking)\s+(?:it|things|that|[a-z]+)?\s*for\s+granted\b/i,
    lemma: 'take ... for granted',
    pos: 'phr.',
    phonetic: '/teɪk fɔr ˈɡræntəd/',
    level: 'B2 核心慣用語',
    meaning: '視之為理所當然、不知珍惜（常搭配 we often take for granted how...）',
    exampleEn: 'We take for granted how effortlessly the human visual system recognizes distorted digits.',
    exampleZh: '我們常把人類視覺系統輕鬆辨識扭曲數字的能力視為理所當然。'
  },
  {
    regex: /\b(?:take|takes|took|taken|taking)\s+a\s+moment\s+to\b/i,
    lemma: 'take a moment to',
    pos: 'phr.',
    phonetic: '/teɪk‿ə ˈmoʊmənt tu/',
    level: '演講引導句型',
    meaning: '花一點時間細細體會（演講者用來引導聽眾停下腳步、專注思考某個重點的經典句型）',
    exampleEn: 'I want you to take a moment to appreciate how effortlessly your visual cortex recognizes patterns.',
    exampleZh: '我希望你花一點時間細細體會：你的視覺皮質竟能如此毫不費力地辨識出圖形模式。'
  },
  {
    regex: /\b(?:come|comes|came|coming)\s+up\s+with\b/i,
    lemma: 'come up with',
    pos: 'phr.',
    phonetic: '/kʌm ʌp wɪð/',
    level: '職場與口語極高頻',
    meaning: '想出、提出（點子、方案或藉口，比 think of 更強調經過構思產出具體方案）',
    exampleEn: 'Our systems team came up with a way to cut inference latency in half.',
    exampleZh: '我們的系統團隊想出了一個把推論延遲砍半的方法。'
  },
  {
    regex: /\b(?:boil|boils|boiled|boiling)\s+down\s+to\b/i,
    lemma: 'boil down to',
    pos: 'phr.',
    phonetic: '/bɔɪl daʊn tu/',
    level: 'C1 邏輯總結片語',
    meaning: '歸根究柢在於⋯、核心本質就是⋯（將複雜的現象濃縮提煉為最關鍵的原因）',
    exampleEn: 'At its core, training a neural network boils down to finding the right weights and biases.',
    exampleZh: '歸根究柢，訓練神經網路的核心本質就是找出正確的權重與偏差值。'
  },
  {
    regex: /\b(?:pull|pulls|pulled|pulling)\s+an?\s+all[- ]nighter(?:s)?\b/i,
    lemma: 'pull an all-nighter',
    pos: 'phr.',
    phonetic: '/pʊl ən ˈɔlˌnaɪtɚ/',
    level: '母語高頻慣用語',
    meaning: '熬夜通宵趕工／苦讀（動詞必搭配 pull，常見於校園趕論文或科技業趕專案上線）',
    exampleEn: 'We had to pull an all-nighter to fix the critical production bug before launch.',
    exampleZh: '我們不得不通宵熬夜，在產品發布前修復那個嚴重的正式環境臭蟲。'
  },
  {
    regex: /\b(?:run|runs|ran|running)\s+out\s+of\b/i,
    lemma: 'run out of',
    pos: 'phr.',
    phonetic: '/rʌn aʊt əv/',
    level: '職場與生活高頻',
    meaning: '用光、耗盡（時間、資金、耐心或記憶體資源）',
    exampleEn: 'Without proper pacing, teams often run out of time right before final integration testing.',
    exampleZh: '若缺乏妥善的進度安排，團隊常會在最終整合測試前把時間耗盡。'
  },
  {
    regex: /\b(?:keep|keeps|kept|keeping)\s+track\s+of\b/i,
    lemma: 'keep track of',
    pos: 'phr.',
    phonetic: '/kip træk əv/',
    level: '職場管理高頻片語',
    meaning: '追蹤、掌握⋯的進度與動向（反義為 lose track of「失去頭緒、沒注意到」）',
    exampleEn: 'We built a shared dashboard to keep track of every parameter across training runs.',
    exampleZh: '我們建立了共享儀表板，用來追蹤每次訓練回合的所有參數。'
  },
  {
    regex: /\b(?:look|looks|looked|looking)\s+forward\s+to\b/i,
    lemma: 'look forward to (+ V-ing)',
    pos: 'phr.',
    phonetic: '/lʊk ˈfɔrwɚd tu/',
    level: 'B2 商務必學（文法陷阱）',
    meaning: '滿心期待⋯（注意此處 to 是介系詞，後方若接動詞必須用 V-ing，如 looking forward to meeting you）',
    exampleEn: 'We look forward to collaborating with researchers across the global AI ecosystem.',
    exampleZh: '我們期待與全球 AI 生態系的研究人員攜手合作。'
  },
  {
    regex: /\b(?:double|doubles|doubled|doubling)\s+down\s+on\b/i,
    lemma: 'double down on',
    pos: 'phr.',
    phonetic: '/ˈdʌbəl daʊn ɑn/',
    level: '矽谷商務熱詞',
    meaning: '加倍押注、加碼投入（在原有方向上毫不猶豫地投入更多資源與決心）',
    exampleEn: 'Instead of retreating during the downturn, the leadership team decided to double down on R&D.',
    exampleZh: '領導團隊沒有在景氣低迷時縮手，反而決定加碼投入研發。'
  },
  {
    regex: /\bfor\s+the\s+sake\s+of\b/i,
    lemma: 'for the sake of',
    pos: 'phr.',
    phonetic: '/fɔr ðə seɪk əv/',
    level: 'B2 論理高頻片語',
    meaning: '為了⋯的緣故、著眼於⋯（強調為了更高層次的目標而做出取捨）',
    exampleEn: 'Sometimes you must sacrifice short-term comfort for the sake of the big picture.',
    exampleZh: '有時候你必須為了大局而犧牲眼前的安逸。'
  },
  {
    regex: /\bin\s+the\s+long\s+run\b/i,
    lemma: 'in the long run',
    pos: 'phr.',
    phonetic: '/ɪn ðə lɔŋ rʌn/',
    level: 'B2 職場與寫作必備',
    meaning: '從長遠來看、長久而言（對比 in the short term 短期來看）',
    exampleEn: 'Writing clean tests slows you down slightly today, but saves weeks in the long run.',
    exampleZh: '撰寫完善的測試今天看似稍微拖慢腳步，但從長遠來看能省下數週的時間。'
  },
  {
    regex: /\bon\s+the\s+other\s+hand\b/i,
    lemma: 'on the other hand',
    pos: 'phr.',
    phonetic: '/ɑn ði ˈʌðɚ hænd/',
    level: 'B2 邏輯對比轉折',
    meaning: '另一方面來說（用來帶出截然不同的視角、優缺點權衡或反面證據）',
    exampleEn: 'High resolution captures fine details; on the other hand, it multiplies compute cost.',
    exampleZh: '高解析度能捕捉細微特徵；另一方面，它也會讓算力成本倍增。'
  },
  {
    regex: /\bin\s+a\s+nutshell\b/i,
    lemma: 'in a nutshell',
    pos: 'phr.',
    phonetic: '/ɪn ə ˈnʌtʃɛl/',
    level: '道地演講簡報片語',
    meaning: '簡而言之、長話短說（把龐雜的內容裝進「一個堅果殼」裡，比 in short 更具畫面感）',
    exampleEn: 'In a nutshell, each neuron simply computes a weighted sum and passes it through an activation function.',
    exampleZh: '簡而言之，每個神經元只是計算一次加權總和，再送入激活函數而已。'
  },
  {
    regex: /\bstate[- ]of[- ]the[- ]art\b/i,
    lemma: 'state-of-the-art',
    pos: 'phr.',
    phonetic: '/ˌsteɪt əv ði ˈɑrt/',
    level: '科技與學術頂尖詞',
    meaning: '最先進的、當代最高水準的（技術、論文或設備處於產業最前沿，簡稱 SOTA）',
    exampleEn: 'This new inference engine delivers state-of-the-art throughput per watt.',
    exampleZh: '這具全新推論引擎提供了業界最頂尖的每瓦吞吐效能。'
  },
  {
    regex: /\bout\s+of\s+the\s+box\b/i,
    lemma: 'out of the box',
    pos: 'phr.',
    phonetic: '/aʊt əv ðə bɑks/',
    level: '科技與產品高頻片語',
    meaning: '開箱即用（不需繁瑣設定即可運作）；亦可作 think outside the box「跳脫框架思考」',
    exampleEn: 'The framework supports multi-GPU distributed training right out of the box.',
    exampleZh: '這套框架開箱即支援多 GPU 分散式訓練。'
  },
  {
    regex: /\b(?:clear|clears|cleared|clearing)\s+the\s+way(?:\s+for)?\b/i,
    lemma: 'clear the way (for)',
    pos: 'phr.',
    phonetic: '/klɪr ðə weɪ/',
    level: 'B2 演講與商務片語',
    meaning: '為⋯鋪路、掃清障礙（讓後續的創新、發展或成果得以順利實現）',
    exampleEn: 'Automated perception systems are clearing the way for safer autonomous vehicles.',
    exampleZh: '自動化感知系統正為更安全的自動駕駛車輛鋪平道路。'
  },
  {
    regex: /\b(?:forge|forges|forged|forging)\s+new\s+paths?\b/i,
    lemma: 'forge new paths',
    pos: 'phr.',
    phonetic: '/fɔrdʒ nu pæθs/',
    level: 'C1 演講修辭搭配',
    meaning: '開拓新道路、開創新局（forge 原指鐵匠「千錘百鍊鍛造」，比 create 更具披荊斬棘的力度）',
    exampleEn: 'Scientists use foundation models to forge new paths in clean fusion energy.',
    exampleZh: '科學家正運用基礎模型在潔淨核融合能源領域開拓全新道路。'
  },
  {
    regex: /\b(?:break|breaks|broke|broken|breaking)\s+new\s+ground\b/i,
    lemma: 'break new ground',
    pos: 'phr.',
    phonetic: '/breɪk nu ɡraʊnd/',
    level: 'C1 演講與商務片語',
    meaning: '開闢新天地、取得突破性創新（在未知的技術或科學領域率先開拓）',
    exampleEn: 'Generative AI tokens are helping researchers break new ground in protein folding and clean energy.',
    exampleZh: '生成式 AI 詞元正協助研究人員在蛋白質摺疊與潔淨能源領域開闢新天地。'
  },
  {
    regex: /\b(?:am|is|are|was|were)\s+supposed\s+to\b/i,
    lemma: 'be supposed to',
    pos: 'phr.',
    phonetic: '/səˈpoʊzd tu/',
    level: '口語與職場極高頻',
    meaning: '按理應該要⋯、照規定或計畫必須⋯（注意連音讀作 /səˈpoʊstə/，常用於對比理想與現實）',
    exampleEn: 'You are supposed to spread the research across the entire semester, not cram it into two nights.',
    exampleZh: '你按理應該把研究進度分散到整個學期，而不是塞在最後兩個晚上趕完。'
  },
  {
    regex: /\b(?:have|has|had)\s+no\s+trouble\b/i,
    lemma: 'have no trouble (+ V-ing)',
    pos: 'phr.',
    phonetic: '/hæv noʊ ˈtrʌbəl/',
    level: '實用口語結構',
    meaning: '毫不費力就能⋯、做⋯完全沒問題（後接動詞 V-ing，比單說 can easily V 更道地自然）',
    exampleEn: 'Even at a tiny 28x28 resolution, humans have no trouble recognizing the handwritten digit.',
    exampleZh: '即使在極低的 28x28 解析度下，人類依然能毫不費力地辨識出這個手寫數字。'
  },
  {
    regex: /\btruth\s+be\s+told\b/i,
    lemma: 'truth be told',
    pos: 'phr.',
    phonetic: '/truθ bi toʊld/',
    level: '演講高頻片語',
    meaning: '說實話、坦白說（母語者在演講或分享個人故事時的經典破題轉折，語氣真誠有張力）',
    exampleEn: 'Truth be told, our initial prototype failed three times before we found the right architecture.',
    exampleZh: '說實話，我們的初代原型失敗了三次，才找到正確的系統架構。'
  },
  {
    regex: /\bno\s+big\s+deal\b/i,
    lemma: 'no big deal',
    pos: 'phr.',
    phonetic: '/noʊ bɪɡ dil/',
    level: '道地口語慣用語',
    meaning: '沒什麼大不了、小事一樁（演講中常用來展現幽默自謙，瞬間拉近與聽眾的距離）',
    exampleEn: 'Mistakes during rehearsals are no big deal as long as we learn from them.',
    exampleZh: '彩排時出錯沒什麼大不了，只要我們能從中汲取經驗。'
  },
  {
    regex: /\bconnect(?:s|ed|ing)?\s+the\s+dots\b/i,
    lemma: 'connect the dots',
    pos: 'phr.',
    phonetic: '/kəˈnɛkt ðə dɑts/',
    level: '核心慣用語',
    meaning: '把過往的點滴串連起來、融會貫通（經典隱喻：人生當下看似無關的經歷，回頭看都會串連成有意義的軌跡）',
    exampleEn: 'You cannot connect the dots looking forward; you can only connect them looking backward.',
    exampleZh: '你無法預先把未來的點滴串連起來，唯有回首過往時才能看清脈絡。'
  },
  {
    regex: /\b(?:drop|drops|dropped|dropping)\s+out(?:\s+of)?\b/i,
    lemma: 'drop out (of)',
    pos: 'phr.',
    phonetic: '/drɑp‿aʊt/',
    level: '必學動詞片語',
    meaning: '休學、退學、中途退出（連音讀作 dro-pout；名詞 dropout 指輟學生，常搭配 drop out of college）',
    exampleEn: 'He decided to drop out of graduate school to launch an AI startup.',
    exampleZh: '他決定從研究所休學，創辦一家人工智慧新創公司。'
  },
  {
    regex: /\b(?:drop|drops|dropped|dropping)[- ]in(?:\s+on)?\b/i,
    lemma: 'drop in / drop-in',
    pos: 'phr.',
    phonetic: '/drɑp‿ɪn/',
    level: '道地片語',
    meaning: '旁聽、順道拜訪（動詞 drop in on a class 指不註冊學分而去旁聽課程；名詞 drop-in 指旁聽生）',
    exampleEn: 'Once I dropped out, I could drop in on the calligraphy classes that truly fascinated me.',
    exampleZh: '退學之後，我反而能去旁聽那些真正令我著迷的書法課。'
  },
  {
    regex: /\b(?:turn|turns|turned|turning)\s+out(?:\s+to\s+be)?\b/i,
    lemma: 'turn out (to be)',
    pos: 'phr.',
    phonetic: '/tɝn‿aʊt tə bi/',
    level: '高頻口語片語',
    meaning: '結果卻是⋯、後來證明是⋯（用來描述事情發展出乎意料的最終結果）',
    exampleEn: 'What seemed like a detour at the time turned out to be the most valuable experience of my career.',
    exampleZh: '當時看似繞遠路的經歷，後來卻證明是我職涯中最寶貴的養分。'
  },
  {
    regex: /\b(?:stumble|stumbles|stumbled|stumbling)\s+into\b/i,
    lemma: 'stumble into',
    pos: 'phr.',
    phonetic: '/ˈstʌmbəl ˈɪntə/',
    level: 'C1 生動片語',
    meaning: '無意間接觸到、誤打誤撞踏入（比 find 或 discover 更具畫面感，強調非刻意規畫的意外收穫）',
    exampleEn: 'Much of what I stumbled into by following my curiosity proved priceless later on.',
    exampleZh: '許多我當初跟隨好奇心而誤打誤撞接觸的事物，後來都證明價值連城。'
  },
  {
    regex: /\b(?:pass|passes|passed|passing)\s+the\s+baton\b/i,
    lemma: 'pass the baton',
    pos: 'phr.',
    phonetic: '/pæs ðə bəˈtɑn/',
    level: '演講高階慣用語',
    meaning: '交棒、傳承重任（源自田徑接力賽棒 baton，職場與演講中用來比喻世代或職務交替）',
    exampleEn: 'After ten years of leading the division, she was ready to pass the baton to the next generation.',
    exampleZh: '帶領部門十年後，她準備好將重任交棒給下一代。'
  },
  {
    regex: /\b(?:settle|settles|settled|settling)\s+for\b|\bdon't\s+settle\b/i,
    lemma: 'settle (for)',
    pos: 'phr.',
    phonetic: '/ˈsɛtəl fɔr/',
    level: '職場與演講高頻',
    meaning: '將就、妥協於（次等事物）；單用 Don\'t settle 則意為「絕不將就、不要輕易妥協」',
    exampleEn: 'Keep looking for work you truly love, and never settle for mediocrity.',
    exampleZh: '持續尋找你真正熱愛的工作，絕不要向平庸妥協。'
  },
  {
    regex: /\b(?:drown|drowns|drowned|drowning)\s+out\b/i,
    lemma: 'drown out',
    pos: 'phr.',
    phonetic: '/draʊn‿aʊt/',
    level: 'B2 精準片語',
    meaning: '蓋過、淹沒（聲音或內心的想法，例如別人的雜音蓋過自己內心的聲音）',
    exampleEn: 'Don\'t let the noise of others\' opinions drown out your own inner voice.',
    exampleZh: '別讓他人意見的雜音，蓋過了你內心真正的聲音。'
  },
  {
    regex: /\b(?:wreak|wreaks|wreaked|wreaking)\s+havoc\b/i,
    lemma: 'wreak havoc',
    pos: 'phr.',
    phonetic: '/rik ˈhævək/',
    level: 'C2 進階固定搭配',
    meaning: '造成嚴重破壞、大鬧一番（動詞固定搭配 wreak /rik/，不可用 make 或 do havoc）',
    exampleEn: 'The panic monster wakes up only when procrastination threatens to wreak havoc on your life.',
    exampleZh: '只有在拖延即將對你的人生造成嚴重破壞時，恐慌怪獸才會甦醒。'
  },
  {
    regex: /\boff\s+the\s+hook\b/i,
    lemma: 'off the hook',
    pos: 'phr.',
    phonetic: '/ɔf ðə hʊk/',
    level: '道地口語慣用語',
    meaning: '脫身、免於受罰或擺脫壓力（字面為魚兒「脫鉤」，口語指終於交差、鬆了一口氣）',
    exampleEn: 'Once the thesis was finally handed in, I felt completely off the hook.',
    exampleZh: '論文終於交出去的那一刻，我覺得整個人徹底解脫了。'
  },
  {
    regex: /\b(?:hand|hands|handed|handing)\s+(?:it\s+|them\s+)?in\b/i,
    lemma: 'hand in',
    pos: 'phr.',
    phonetic: '/hænd‿ɪn/',
    level: '實用動詞片語',
    meaning: '繳交、提交（作業、報告、辭呈等，同義於正式用字 submit）',
    exampleEn: 'Please hand in your quarterly architecture review by Friday afternoon.',
    exampleZh: '請在週五下午前提交你的季度架構審查報告。'
  },
  {
    regex: /\b(?:spread|spreads|spreading)\s+(?:the\s+work\s+|it\s+)?out\b/i,
    lemma: 'spread (something) out',
    pos: 'phr.',
    phonetic: '/sprɛd‿aʊt/',
    level: '實用動詞片語',
    meaning: '平均分配、分散開來（把工作量或時間分攤開，避免集中在最後一刻）',
    exampleEn: 'Instead of cramming at the last minute, try to spread the workload out evenly across the sprint.',
    exampleZh: '與其在最後一刻臨時抱佛腳，不如把工作量平均分攤到整個開發衝刺期。'
  },
  {
    regex: /\binstant\s+gratification\b/i,
    lemma: 'instant gratification',
    pos: 'phr.',
    phonetic: '/ˈɪnstənt ˌɡrætəfəˈkeɪʃən/',
    level: 'C1 心理與行為詞組',
    meaning: '即時享樂、立即滿足感（拖延症的核心誘因：大腦偏好眼前立刻獲得快感的事，而逃避長期目標）',
    exampleEn: 'Social media algorithms are engineered to hijack our desire for instant gratification.',
    exampleZh: '社群媒體演算法的設計目的，就是綁架我們對「即時滿足感」的渴望。'
  },
  {
    regex: /\bdeliberate\s+practice\b/i,
    lemma: 'deliberate practice',
    pos: 'phr.',
    phonetic: '/dɪˈlɪbərət ˈpræktəs/',
    level: 'B2 學習與管理詞組',
    meaning: '刻意練習（有明確目標、即時回饋並專注改進弱點的高效率訓練法，而非盲目重複）',
    exampleEn: 'Twenty hours of focused deliberate practice beats months of passive, distracted repetition.',
    exampleZh: '二十小時專注的刻意練習，勝過數個月被動且分心的重複。'
  },
  {
    regex: /\bsleep\s+deprivation\b/i,
    lemma: 'sleep deprivation',
    pos: 'phr.',
    phonetic: '/slip ˌdɛprəˈveɪʃən/',
    level: 'C1 學術醫療詞組',
    meaning: '睡眠剝奪、嚴重睡眠不足（名詞 deprivation 表「被剝奪」，常見於醫學與高壓工作研究）',
    exampleEn: 'Chronic sleep deprivation impairs memory consolidation and rational decision-making.',
    exampleZh: '長期睡眠不足會損害記憶鞏固與理性決策能力。'
  },
  {
    regex: /\bfrustration\s+barrier\b/i,
    lemma: 'frustration barrier',
    pos: 'phr.',
    phonetic: '/frʌˈstreɪʃən ˈbæriɚ/',
    level: 'B2 學習心理核心詞',
    meaning: '挫折門檻（剛學新技能時覺得自己很笨、想放棄的初期心理障礙，熬過後進步會大幅加速）',
    exampleEn: 'Most learners quit right before pushing past the initial frustration barrier.',
    exampleZh: '多數學習者總是在即將跨越初期「挫折門檻」之前放棄。'
  },
  {
    regex: /\bbiological\s+mother\b/i,
    lemma: 'biological mother',
    pos: 'phr.',
    phonetic: '/ˌbaɪəˈlɑdʒɪkəl ˈmʌðɚ/',
    level: 'B2 精準生活詞組',
    meaning: '生母、血緣上的母親（對應 adoptive mother「養母」或 biological parents「生父母」）',
    exampleEn: 'His biological mother insisted that his adoptive parents promise to send him to college.',
    exampleZh: '他的生母堅持養父母必須承諾未來讓他上大學。'
  },
  {
    regex: /\bwake[- ]up\s+call\b/i,
    lemma: 'wake-up call',
    pos: 'phr.',
    phonetic: '/ˈweɪkʌp kɔl/',
    level: 'B2 核心慣用語',
    meaning: '當頭棒喝、警鐘（原指飯店晨間叫醒電話，引申為讓人突然警醒、意識到危機的事件）',
    exampleEn: 'Missing that major client deadline served as a serious wake-up call for the entire engineering team.',
    exampleZh: '錯過那次重要客戶的截止期限，為整個工程團隊敲響了一記警鐘。'
  },
  {
    regex: /\b(?:sink|sinks|sank|sunk|sinking)\s+in\b/i,
    lemma: 'sink in',
    pos: 'phr.',
    phonetic: '/sɪŋk‿ɪn/',
    level: '道地口語片語',
    meaning: '逐漸被理解、滲入腦海（主詞常為事情、消息或事實的嚴重性）',
    exampleEn: 'It took a few moments for the scale of the breakthrough to really sink in.',
    exampleZh: '大家過了好一會兒，才真正意識到這項突破的規模有多麼巨大。'
  },
  {
    regex: /\b(?:give|gives|gave|given|giving)\s+in(?:\s+to)?\b/i,
    lemma: 'give in (to)',
    pos: 'phr.',
    phonetic: '/ɡɪv‿ɪn/',
    level: '必學動詞片語',
    meaning: '屈服、讓步、向誘惑妥協（與 give up「放棄目標」不同，give in 是「抵擋不住壓力或誘惑而退讓」）',
    exampleEn: 'Whenever the deadline is far away, the rational decision-maker easily gives in to distraction.',
    exampleZh: '每當截止日還很遙遠時，大腦裡的理性決策者很容易向分心誘惑屈服。'
  },
  {
    regex: /\b(?:figure|figures|figured|figuring)\s+(?:it\s+|this\s+|that\s+|things\s+)?out\b/i,
    lemma: 'figure out',
    pos: 'phr.',
    phonetic: '/ˈfɪɡjər‿aʊt/',
    level: '職場與口語極高頻',
    meaning: '想出解決辦法、弄明白、搞懂（外商會議與日常口語最常代替 solve / understand 的道地片語）',
    exampleEn: 'Give me twenty minutes to inspect the logs and figure out why the latency spiked.',
    exampleZh: '給我二十分鐘檢查系統日誌，找出延遲飆升的原因。'
  },
  {
    regex: /\bfrom\s+scratch\b/i,
    lemma: 'from scratch',
    pos: 'phr.',
    phonetic: '/frʌm skrætʃ/',
    level: 'B2 核心慣用語',
    meaning: '從零開始、白手起家（不依賴現成模板或外包資源，從最基礎處開始打造或學習）',
    exampleEn: 'Learning a new skill from scratch feels intimidating until you break it into smaller steps.',
    exampleZh: '從零開始學習一項新技能看似令人生畏，直到你將它拆解成微小的步驟。'
  },
  {
    regex: /\blearning\s+curve\b/i,
    lemma: 'learning curve',
    pos: 'phr.',
    phonetic: '/ˈlɝnɪŋ kɝv/',
    level: '科技與教育高頻詞組',
    meaning: '學習曲線（常搭配 steep learning curve，形容初期上手門檻高、需要密集投入的階段）',
    exampleEn: 'By focusing on the most frequent sub-skills, you can flatten the initial learning curve dramatically.',
    exampleZh: '透過專注於最高頻的核心子技能，你能大幅降低初期的學習曲線門檻。'
  },
  {
    regex: /\b(?:break|breaks|broke|broken|breaking)\s+(?:it\s+|them\s+|things\s+)?down\b/i,
    lemma: 'break down',
    pos: 'phr.',
    phonetic: '/breɪk daʊn/',
    level: '外商會議必備片語',
    meaning: '拆解、細分（把龐大複雜的問題或技能，拆解成可執行的小區塊，名詞即為 breakdown）',
    exampleEn: 'Let\'s break down this complex skill into four manageable components.',
    exampleZh: '讓我們把這項複雜的技能拆解成四個易於掌握的子部分。'
  },
  {
    regex: /\b(?:pick|picks|picked|picking)\s+(?:it\s+|them\s+)?up\b/i,
    lemma: 'pick up',
    pos: 'phr.',
    phonetic: '/pɪk‿ʌp/',
    level: '道地多義片語',
    meaning: '自然學會、上手（新技能或語言）；亦可指「拿起」或「順道接送」',
    exampleEn: 'Once you master those four chords, you can pick up hundreds of pop songs effortlessly.',
    exampleZh: '一旦你掌握這四個和弦，就能輕鬆上手數百首流行歌曲。'
  },
  {
    regex: /\b(?:stick|sticks|stuck|sticking)\s+with\b/i,
    lemma: 'stick with',
    pos: 'phr.',
    phonetic: '/stɪk wɪð/',
    level: '實用口語片語',
    meaning: '堅持下去、持續練習（不半途而廢，繼續維持同一個計畫、習慣或做法）',
    exampleEn: 'Commit to practicing for at least twenty hours so you stick with it past the frustration barrier.',
    exampleZh: '承諾自己至少練習二十小時，讓自己能堅持度過初期的挫折門檻。'
  },
  {
    regex: /\bunder\s+the\s+hood\b/i,
    lemma: 'under the hood',
    pos: 'phr.',
    phonetic: '/ˈʌndɚ ðə hʊd/',
    level: '科技工程必備慣用語',
    meaning: '在底層機制中、內部運作原理（原指汽車引擎蓋下，軟體與 AI 領域指系統底層架構）',
    exampleEn: 'Let\'s look under the hood to see how matrix multiplication powers each hidden layer.',
    exampleZh: '讓我們深入底層機制，看看矩陣乘法是如何驅動每一個隱藏層的。'
  },
  {
    regex: /\brule\s+of\s+thumb\b/i,
    lemma: 'rule of thumb',
    pos: 'phr.',
    phonetic: '/rul əv θʌm/',
    level: '商務與工程慣用語',
    meaning: '經驗法則、實用準則（不追求絕對精確，但在實務上非常管用的判斷標準）',
    exampleEn: 'As a general rule of thumb, simpler models generalize better when training data is limited.',
    exampleZh: '根據一般的經驗法則，當訓練資料有限時，較精簡的模型泛化能力更好。'
  },
  {
    regex: /\bweighted\s+sum(?:s)?\b/i,
    lemma: 'weighted sum',
    pos: 'phr.',
    phonetic: '/ˈweɪtəd sʌm/',
    level: 'AI 與數學核心術語',
    meaning: '加權總和（神經網路最基本的運算：每個輸入先乘上重要性權重，再全部加總）',
    exampleEn: 'Every neuron in a dense layer computes a weighted sum of all activations from the previous layer.',
    exampleZh: '全連接層中的每個神經元，都會計算前一層所有激活值的「加權總和」。'
  },
  {
    regex: /\blinear\s+algebra\b/i,
    lemma: 'linear algebra',
    pos: 'phr.',
    phonetic: '/ˈlɪniɚ ˈældʒəbrə/',
    level: 'AI 數學核心領域',
    meaning: '線性代數（研究向量、矩陣與線性變換的數學分支，是 GPU 平行運算與深度學習的語言）',
    exampleEn: 'A solid visual intuition for linear algebra turns daunting neural network equations into clear geometry.',
    exampleZh: '扎實的「線性代數」直觀理解，能把令人生畏的神經網路方程式化為清晰的幾何概念。'
  },
  {
    regex: /\bneural\s+network(?:s)?\b/i,
    lemma: 'neural network',
    pos: 'phr.',
    phonetic: '/ˈnʊrəl ˈnɛtwɝk/',
    level: 'AI 核心基礎詞組',
    meaning: '類神經網路（受生物大腦神經元連結啟發的多層數學模型，能從海量資料中自動學習特徵）',
    exampleEn: 'A deep neural network composes many simple layers into a remarkably expressive function.',
    exampleZh: '深度類神經網路將許多簡單網路層堆疊組合，構成極具表達力的數學函數。'
  },
  {
    regex: /\bsovereign\s+AI\b/i,
    lemma: 'sovereign AI',
    pos: 'phr.',
    phonetic: '/ˈsɑvrən ˌeɪˈaɪ/',
    level: '前瞻產業政策熱詞',
    meaning: '主權 AI（一個國家運用自身基礎建設、本地語言與文化資料自主建置與掌控的人工智慧能力）',
    exampleEn: 'Nations across Europe are investing in sovereign AI factories to preserve local language and industrial data.',
    exampleZh: '歐洲各國正投資建設「主權 AI」工廠，以保存本地語言文化與工業機敏資料。'
  },
  {
    regex: /\bparadigm\s+shift\b/i,
    lemma: 'paradigm shift',
    pos: 'phr.',
    phonetic: '/ˈpɛrəˌdaɪm ʃɪft/',
    level: 'C1 戰略與學術詞組',
    meaning: '典範轉移、徹底的思維革變（注意發音為 /ˈpɛrədaɪm/，g 不發音）',
    exampleEn: 'Moving from hand-coded rules to learned weights marked a true paradigm shift in computer science.',
    exampleZh: '從人工撰寫規則轉向由資料學習權重，標誌著資訊科學真正的典範轉移。'
  },
  {
    regex: /\binflection\s+point(?:s)?\b/i,
    lemma: 'inflection point',
    pos: 'phr.',
    phonetic: '/ɪnˈflɛkʃən pɔɪnt/',
    level: '矽谷科技核心詞組',
    meaning: '轉折點、產業拐點（原為微積分反曲點，矽谷創投與執行長最常用來形容技術爆發的歷史性時刻）',
    exampleEn: 'Accelerated computing and generative AI have reached a historic inflection point.',
    exampleZh: '加速運算與生成式 AI 已經來到歷史性的產業轉折點。'
  },
  {
    regex: /\b(?:scale|scales|scaled|scaling)\s+(?:up|out)\b/i,
    lemma: 'scale up / scale out',
    pos: 'phr.',
    phonetic: '/skeɪl ʌp/',
    level: '科技架構核心片語',
    meaning: '規模化擴展（scale up 為「垂直升級單機算力」，scale out 為「水平串聯多節點叢集擴展」）',
    exampleEn: 'You have to scale up the compute node first before you scale out across the data center.',
    exampleZh: '在水平擴展至整個資料中心之前，你必須先垂直升級單一運算節點的算力。'
  },
  {
    regex: /\bdigital\s+twin(?:s)?\b/i,
    lemma: 'digital twin',
    pos: 'phr.',
    phonetic: '/ˈdɪdʒətəl twɪn/',
    level: 'AI 與工業元宇宙術語',
    meaning: '數位孿生、數位雙生（在虛擬空間中 1:1 即時模擬真實世界工廠、城市或機器人的物理模型）',
    exampleEn: 'Every autonomous factory will operate inside a physically accurate digital twin before deployment.',
    exampleZh: '每座自動化工場在實際部署前，都會先在具備精準物理法則的「數位孿生」環境中運作。'
  },
  {
    regex: /\bphysical\s+AI\b/i,
    lemma: 'physical AI',
    pos: 'phr.',
    phonetic: '/ˈfɪzɪkəl ˌeɪˈaɪ/',
    level: '前沿 AI 核心術語',
    meaning: '實體 AI、物理具身智慧（能理解重力、摩擦力與三維物理法則，驅動機器人與自駕車與真實世界互動的 AI）',
    exampleEn: 'The next wave of artificial intelligence is physical AI—AI that understands the laws of physics.',
    exampleZh: '人工智慧的下一波浪潮是「實體 AI」——能夠理解物理定律並與實體世界互動的 AI。'
  },
  {
    regex: /\bcutting[- ]edge\b/i,
    lemma: 'cutting-edge',
    pos: 'phr.',
    phonetic: '/ˈkʌtɪŋ ɛdʒ/',
    level: 'B2 科技與職場形容片語',
    meaning: '最尖端的、最前沿的（常修飾 cutting-edge research / technology）',
    exampleEn: 'Open-source collaboration accelerates cutting-edge breakthroughs across every scientific discipline.',
    exampleZh: '開源協作正加速各個科學領域最尖端技術的突破。'
  },
  {
    regex: /\bat\s+scale\b/i,
    lemma: 'at scale',
    pos: 'phr.',
    phonetic: '/æt skeɪl/',
    level: '矽谷工程與商務高頻',
    meaning: '大規模地、在海量級距下（指系統在百萬、億級使用者或算力規模下仍能穩定運作）',
    exampleEn: 'Running multi-step reasoning agents at scale demands a whole new data center architecture.',
    exampleZh: '大規模運行多步驟推理代理人，需要一套全新的資料中心架構。'
  },
  {
    regex: /\bon\s+the\s+fly\b/i,
    lemma: 'on the fly',
    pos: 'phr.',
    phonetic: '/ɑn ðə flaɪ/',
    level: '工程與口語慣用語',
    meaning: '即時動態地、邊運作邊處理（不需停機或預先算好，直接在執行當下生成或調整）',
    exampleEn: 'Generative rendering synthesizes realistic frames on the fly rather than pre-computing every pixel.',
    exampleZh: '生成式算圖能即時動態合成逼真畫面，而不需預先算好每一個像素。'
  },
  {
    regex: /\bin\s+retrospect\b/i,
    lemma: 'in retrospect',
    pos: 'phr.',
    phonetic: '/ɪn ˈrɛtrəˌspɛkt/',
    level: 'C1 高頻搭配詞',
    meaning: '事後回想起來、如今回顧（字根 retro-「向後」+ spect「看」，常置於句首反思過去經歷）',
    exampleEn: 'In retrospect, getting fired from the company I co-founded was a blessing in disguise.',
    exampleZh: '事後回想起來，被自己共同創辦的公司開除反而是塞翁失馬。'
  },
  {
    regex: /\bin\s+terms\s+of\b/i,
    lemma: 'in terms of',
    pos: 'phr.',
    phonetic: '/ɪn tɝmz əv/',
    level: 'B2 簡報與論述萬用組',
    meaning: '就⋯而言、從⋯角度來看（外商簡報中最常拿來界定討論維度的片語，如 in terms of latency）',
    exampleEn: 'In terms of energy efficiency, specialized accelerators outperform general-purpose CPUs by orders of magnitude.',
    exampleZh: '就能源效率而言，專用加速器的表現遠勝通用型中央處理器數個數量級。'
  },
  {
    regex: /\bin\s+contrast\b/i,
    lemma: 'in contrast',
    pos: 'phr.',
    phonetic: '/ɪn ˈkɑntræst/',
    level: 'B2 學術對比轉折',
    meaning: '相較之下、截然相反（常搭配 in sharp contrast to「與⋯形成鮮明對比」）',
    exampleEn: 'Traditional software is deterministic; in contrast, neural networks learn probabilistic patterns from examples.',
    exampleZh: '傳統軟體是確定性的；相較之下，類神經網路則是從範例中學習機率規律。'
  },
  {
    regex: /\bby\s+no\s+means\b/i,
    lemma: 'by no means',
    pos: 'phr.',
    phonetic: '/baɪ noʊ minz/',
    level: 'C1 嚴謹否定表達',
    meaning: '絕非、一點也不（語氣比 not at all 更正式沉穩，常見於演講與學術論文）',
    exampleEn: 'Building a reliable autonomous system is by no means an overnight accomplishment.',
    exampleZh: '打造一套可靠的自主系統，絕非一朝一夕就能達成的成就。'
  },
  {
    regex: /\bbottom\s+line\b/i,
    lemma: 'bottom line',
    pos: 'phr.',
    phonetic: '/ˈbɑtəm laɪn/',
    level: '職場與財報高頻慣用語',
    meaning: '最關鍵的結論、底線；企業淨利（源自財務報表最後一行的淨利潤數字，日常指「最核心重點」）',
    exampleEn: 'The bottom line is that consistent twenty-minute sessions beat sporadic cramming every time.',
    exampleZh: '最關鍵的重點在於：每天穩定投入二十分鐘，永遠勝過偶爾一次的臨時抱佛腳。'
  },
  {
    regex: /\bgame[- ]changer\b/i,
    lemma: 'game changer',
    pos: 'phr.',
    phonetic: '/ˈɡeɪm ˌtʃeɪndʒɚ/',
    level: 'B2 商務科技熱詞',
    meaning: '徹底改變遊戲規則的關鍵事物、劃時代突破（形容新產品或策略將全面改寫產業格局）',
    exampleEn: 'High-speed chip-to-chip interconnects proved to be a game changer for trillion-parameter models.',
    exampleZh: '高速晶片間互連技術，被證明是改變兆級參數模型戰局的劃時代突破。'
  },
  {
    regex: /\bmake(?:s|d)?\s+sense\b/i,
    lemma: 'make sense',
    pos: 'phr.',
    phonetic: '/meɪk sɛns/',
    level: '口語必備高頻片語',
    meaning: '合乎邏輯、有道理、講得通（It makes sense to + V 表示「做⋯才合理」）',
    exampleEn: 'Sometimes it makes far more sense to spend time on hard, foundational work than on distractions.',
    exampleZh: '有時把時間花在困難但打基礎的事上，遠比沉浸於即時享樂更有意義。'
  },
  {
    regex: /\b(?:end|ends|ended|ending)\s+up\b/i,
    lemma: 'end up (+ V-ing)',
    pos: 'phr.',
    phonetic: '/ɛnd‿ʌp/',
    level: 'B2 高頻口語片語',
    meaning: '結果到頭來竟然⋯、最終變成（強調過程曲折、出乎意料的最終結果，後接動詞須用 V-ing）',
    exampleEn: 'Many developers end up spending more time debugging edge cases than writing initial features.',
    exampleZh: '許多開發者到頭來花在排查邊緣錯誤的時間，比撰寫初始功能還多。'
  },
  {
    regex: /\b(?:point|points|pointed|pointing)\s+out\b/i,
    lemma: 'point out',
    pos: 'phr.',
    phonetic: '/pɔɪnt‿aʊt/',
    level: 'B2 簡報與學術片語',
    meaning: '指出、點出（被忽略的事實或關鍵問題，簡報補充說明極常用）',
    exampleEn: 'As the researcher pointed out, the emotional barrier matters just as much as technical method.',
    exampleZh: '正如該名研究員所指出的，心理上的挫折門檻與技術方法同等重要。'
  },
  {
    regex: /\b(?:carry|carries|carried|carrying)\s+out\b/i,
    lemma: 'carry out',
    pos: 'phr.',
    phonetic: '/ˈkɛri aʊt/',
    level: 'B2 職場與研究動詞片語',
    meaning: '執行、實施、進行（實驗、計畫或任務，比 do 更顯正式專業）',
    exampleEn: 'The doctors needed to carry out an immediate biopsy to confirm the diagnosis.',
    exampleZh: '醫師必須立即進行切片檢查以確認診斷結果。'
  },
  {
    regex: /\b(?:catch|catches|caught|catching)\s+up\b/i,
    lemma: 'catch up (with / on)',
    pos: 'phr.',
    phonetic: '/kætʃ‿ʌp/',
    level: 'B2 生活與職場片語',
    meaning: '趕上進度、追上；敘舊（catch up on sleep 補眠；catch up with friends 與朋友敘舊近況）',
    exampleEn: 'Once the panic monster activates, you have to sprint just to catch up on missed milestones.',
    exampleZh: '一旦恐慌怪獸被觸發，你就得拼命衝刺才能趕上落後的進度里程碑。'
  },
  {
    regex: /\b(?:stand|stands|stood|standing)\s+out\b/i,
    lemma: 'stand out',
    pos: 'phr.',
    phonetic: '/stænd‿aʊt/',
    level: 'B2 面試高頻片語',
    meaning: '脫穎而出、引人注目、特別顯眼（形容候選人、設計或細節與眾不同，形容詞 outstanding）',
    exampleEn: 'Notice how crisp edge activations stand out sharply against uniform background pixels.',
    exampleZh: '請注意看：清晰的邊緣激活訊號如何在均勻的背景像素中顯眼地突出。'
  },
  {
    regex: /\b(?:pay|pays|paid|paying)\s+off\b/i,
    lemma: 'pay off',
    pos: 'phr.',
    phonetic: '/peɪ ɔf/',
    level: 'B2 激勵與商務片語',
    meaning: '獲得回報、努力見效；還清債務（主詞通常是 effort / curiosity / patience）',
    exampleEn: 'Every hour invested in learning good typography eventually paid off ten years later.',
    exampleZh: '當年投入學習優美字體排印的每一小時，都在十年後帶來了豐碩回報。'
  },
  {
    regex: /\b(?:work|works|worked|working)\s+out\b/i,
    lemma: 'work out',
    pos: 'phr.',
    phonetic: '/wɝk‿aʊt/',
    level: '高頻多義片語',
    meaning: '順利解決、證明有效、最終圓滿（事情發展如願；另亦可指「上健身房運動」或「計算出答案」）',
    exampleEn: 'Even when your path feels uncertain today, you have to trust that things will work out.',
    exampleZh: '即使眼前的道路看似充滿未知，你仍要相信一切終會水到渠成。'
  },
  {
    regex: /\b(?:go|goes|went|gone|going)\s+through\b/i,
    lemma: 'go through',
    pos: 'phr.',
    phonetic: '/ɡoʊ θru/',
    level: 'B2 生活與職場片語',
    meaning: '經歷、熬過（困難考驗）；仔細檢查／過一遍（資料、步驟或投影片）',
    exampleEn: 'Let\'s go through the activation weights step by step before writing the code.',
    exampleZh: '在動手寫程式之前，我們先把這些激活權重一步步檢查一遍。'
  },
  {
    regex: /\b(?:deal|deals|dealt|dealing)\s+with\b/i,
    lemma: 'deal with',
    pos: 'phr.',
    phonetic: '/dil wɪð/',
    level: '職場必備動詞片語',
    meaning: '應對、處理、解決（棘手問題、客戶需求或突發狀況）',
    exampleEn: 'An engineering manager must deal with both architectural trade-offs and team morale.',
    exampleZh: '工程主管必須同時處理系統架構權衡與團隊士氣問題。'
  },
  {
    regex: /\b(?:rely|relies|relied|relying)\s+on\b/i,
    lemma: 'rely on',
    pos: 'phr.',
    phonetic: '/rɪˈlaɪ ɑn/',
    level: 'B2 學術與科技核心',
    meaning: '仰賴、依賴、信賴（常同義於 depend on；形容詞 reliable 表「可靠的」）',
    exampleEn: 'Modern distributed AI agents rely on ultra-fast optical networking across thousands of racks.',
    exampleZh: '現代分散式 AI 代理人仰賴跨數千個機櫃的超高速光纖網路。'
  },
  {
    regex: /\b(?:result|results|resulted|resulting)\s+in\b/i,
    lemma: 'result in',
    pos: 'phr.',
    phonetic: '/rɪˈzʌlt‿ɪn/',
    level: 'B2 因果邏輯高頻',
    meaning: '導致、造成（某種結果，後接「結果」；相對地 result from 後接「起因」）',
    exampleEn: 'Ignoring edge weights can result in slow convergence during model training.',
    exampleZh: '忽略邊緣權重可能會導致模型訓練期間收斂緩慢。'
  },
  {
    regex: /\b(?:step|steps|stepped|stepping)\s+back\b/i,
    lemma: 'step back',
    pos: 'phr.',
    phonetic: '/stɛp bæk/',
    level: '簡報思考高頻片語',
    meaning: '退一步審視全貌（提醒自己或團隊抽離眼前的細節雜務，重新看清大方向）',
    exampleEn: 'Let\'s step back for a second and ask why matrix multiplication even appears here.',
    exampleZh: '我們先退一步思考：為什麼矩陣乘法會出現在這裡？'
  },
  {
    regex: /\b(?:bring|brings|brought|bringing)\s+[^.?!]{1,25}\s+to\s+life\b/i,
    lemma: 'bring ... to life',
    pos: 'phr.',
    phonetic: '/brɪŋ tə laɪf/',
    level: '演講感性搭配詞',
    meaning: '賦予生命力、讓（構想／故事／模型）鮮活呈現出來',
    exampleEn: 'Clean visual animations really bring abstract linear algebra concepts to life.',
    exampleZh: '簡潔俐落的視覺動畫，真正讓抽象的線性代數概念鮮活了起來。'
  },
  {
    regex: /\b(?:fiddle|fiddles|fiddled|fiddling)\s+around\b/i,
    lemma: 'fiddle around',
    pos: 'phr.',
    phonetic: '/ˈfɪdəl əˈraʊnd/',
    level: 'C1 口語生動片語',
    meaning: '漫無目的地擺弄、東摸摸西弄弄、浪費時間瞎忙（比 waste time 更生動有畫面感）',
    exampleEn: 'If you keep fiddling around in practice mode without self-correction, you won\'t improve.',
    exampleZh: '如果你在練習時只是漫無目的地瞎彈而不修正錯誤，實力是不會進步的。'
  },
  {
    regex: /\bself[- ]correct(?:ing|ed|s)?\b/i,
    lemma: 'self-correct',
    pos: 'phr.',
    phonetic: '/ˌsɛlf kəˈrɛkt/',
    level: 'B2 學習與系統必備',
    meaning: '自我修正、即時校準錯誤（Josh Kaufman 強調高效率練習必須能立刻聽出或看出錯誤並自行修正）',
    exampleEn: 'Remove every barrier that keeps you from practicing and immediately self-correcting.',
    exampleZh: '移除所有阻礙你練習與即時「自我修正」的障礙。'
  },
  {
    regex: /\b(?:put|puts|putting)\s+off\b/i,
    lemma: 'put off',
    pos: 'phr.',
    phonetic: '/pʊt‿ɔf/',
    level: 'B2 動詞片語（同 procrastinate）',
    meaning: '延後、拖延（工作、會議或困難決定，是正式動詞 procrastinate / postpone 最常用的口語說法）',
    exampleEn: 'Don\'t put off difficult architectural decisions until right before the release freeze.',
    exampleZh: '別把艱難的系統架構決策一路拖延到上線凍結前一刻。'
  },
  {
    regex: /\b(?:fall|falls|fell|fallen|falling)\s+behind\b/i,
    lemma: 'fall behind',
    pos: 'phr.',
    phonetic: '/fɔl bɪˈhaɪnd/',
    level: 'B2 進度落後片語',
    meaning: '落後於預期進度、被競爭對手拋在後面',
    exampleEn: 'When the monkey takes control, your carefully planned timeline starts to fall behind.',
    exampleZh: '當即時享樂猴搶走方向盤，你精心規畫的時程就會開始落後。'
  },
  {
    regex: /\b(?:burn|burns|burned|burnt|burning)\s+out\b/i,
    lemma: 'burn out',
    pos: 'phr.',
    phonetic: '/bɝn‿aʊt/',
    level: '職場心理高頻片語',
    meaning: '精力耗盡、過勞職業倦怠（名詞 burnout 指長期高壓後身心理徹底疲憊掏空）',
    exampleEn: 'Pulling repeated all-nighters before every deadline is the fastest way to burn out.',
    exampleZh: '每次截止日前都重複通宵熬夜，是最快讓自己過勞耗竭的方式。'
  },
  {
    regex: /\b(?:break|breaks|broke|broken|breaking)\s+through\b/i,
    lemma: 'break through',
    pos: 'phr.',
    phonetic: '/breɪk θru/',
    level: 'B2 激勵與科學片語',
    meaning: '突破瓶頸、衝破阻礙（名詞合寫為 breakthrough「重大突破」）',
    exampleEn: 'After ten hours of deliberate practice, things suddenly clicked and she broke through the plateau.',
    exampleZh: '經過十小時的刻意練習後，一切豁然開朗，她順利突破了學習高原期。'
  },
  {
    regex: /\b(?:push|pushes|pushed|pushing)\s+back\b/i,
    lemma: 'push back',
    pos: 'phr.',
    phonetic: '/pʊʃ bæk/',
    level: '外商會議極高頻',
    meaning: '提出異議／反對（不合理要求）；延後（時程或截稿日）',
    exampleEn: 'When scope creeps mid-sprint, engineers must politely push back on unrealistic deadlines.',
    exampleZh: '當需求在衝刺途中不斷膨脹時，工程師必須禮貌地對不切實際的期限提出異議。'
  },
  {
    regex: /\btrade[- ]off(?:s)?\b/i,
    lemma: 'trade-off',
    pos: 'phr.',
    phonetic: '/ˈtreɪdˌɔf/',
    level: '系統設計必備核心字',
    meaning: '取捨、權衡（在成本、延遲、準確度等彼此衝突的目標間取得最佳平衡）',
    exampleEn: 'System architecture is fundamentally the art of making informed engineering trade-offs.',
    exampleZh: '系統架構設計在本質上就是做出明智工程「取捨與權衡」的藝術。'
  },
  {
    regex: /\b(?:rule|rules|ruled|ruling)\s+out\b/i,
    lemma: 'rule out',
    pos: 'phr.',
    phonetic: '/rul‿aʊt/',
    level: 'B2 除錯與推理片語',
    meaning: '排除⋯的可能性（斷定某個因素不是原因或某方案不可行）',
    exampleEn: 'Running diagnostic profiling helped us quickly rule out a memory bottleneck.',
    exampleZh: '執行診斷效能分析幫助我們迅速排除了記憶體瓶頸的可能性。'
  },
  {
    regex: /\b(?:stay|stays|stayed|staying)\s+around\b/i,
    lemma: 'stay around',
    pos: 'phr.',
    phonetic: '/steɪ əˈraʊnd/',
    level: '口語實用片語',
    meaning: '留在附近、逗留不走（雖退出正式名冊或場合，人仍留下來等待或旁聽）',
    exampleEn: 'I dropped out of college after six months, but stayed around as a drop-in for another year.',
    exampleZh: '我半年後就退學了，但我仍繼續留在校園裡當了一年的旁聽生。'
  },
  {
    regex: /\ball\s+at\s+once\b/i,
    lemma: 'all at once',
    pos: 'phr.',
    phonetic: '/ɔl‿æt wʌns/',
    level: '道地口語片語',
    meaning: '同時湧現、一下子全部發生（比 at the same time 更強調「令人措手不及地同時發生」）',
    exampleEn: 'New parents often feel overwhelmed because hundreds of new responsibilities arrive all at once.',
    exampleZh: '新手父母常感到不知所措，因為數百項新責任一下子同時湧現。'
  },
  {
    regex: /\b(?:run|runs|ran|running)\s+(?:our|your|my|their|his|her|a|an)\s+(?:own\s+)?business(?:es)?\b/i,
    lemma: 'run a business',
    pos: 'phr.',
    phonetic: '/rʌn ə ˈbɪznəs/',
    level: '商務必學搭配詞',
    meaning: '經營企業、管理公司（英文「經營事業」道地動詞必用 run，切勿中式直譯）',
    exampleEn: 'Running your own business from home requires strict boundaries and deliberate time management.',
    exampleZh: '在家經營自己的事業，需要嚴格的界線與刻意的時間管理。'
  },
  {
    regex: /\bseni?or\s+thesis\b/i,
    lemma: 'senior thesis',
    pos: 'phr.',
    phonetic: '/ˈsinjɚ ˈθisɪs/',
    level: '校園與學術核心詞組',
    meaning: '大四畢業論文（美國大學稱大四為 senior year，畢業大型研究論文即為 senior thesis）',
    exampleEn: 'Writing a ninety-page senior thesis requires months of structured research and outlining.',
    exampleZh: '撰寫一篇長達九十頁的大四畢業論文，需要數個月有系統的研究與大綱規劃。'
  },
  {
    regex: /\bnot\s+an\s+option\b/i,
    lemma: 'not an option',
    pos: 'phr.',
    phonetic: '/nɑt‿ən ˈɑpʃən/',
    level: '職場果斷表達',
    meaning: '絕不可行、不在考慮範圍內（用來堅決表達某個做法行不通，例如 Failure is not an option）',
    exampleEn: 'For a mission-critical system, downtime is simply not an option.',
    exampleZh: '對於關鍵任務系統而言，停機是絕對不可行的。'
  },
  {
    regex: /\b(?:come|comes|came|coming)\s+along\b/i,
    lemma: 'come along',
    pos: 'phr.',
    phonetic: '/kʌm əˈlɔŋ/',
    level: '道地口語動詞片語',
    meaning: '出現、隨之到來（機會、挑戰或任務）；亦可指「進展順利」或「同行」',
    exampleEn: 'Whenever a major project came along, my carefully planned schedule went out the window.',
    exampleZh: '每當有大型專案出現時，我原本精心規劃的時程表就會瞬間破功。'
  },
  {
    regex: /\b(?:get|gets|got|getting)\s+started\b/i,
    lemma: 'get started',
    pos: 'phr.',
    phonetic: '/ɡɛt ˈstɑrtəd/',
    level: '口語高頻片語',
    meaning: '開始動工、著手進行（比單用動詞 start 更有「克服惰性、正式啟動」的行動感）',
    exampleEn: 'The hardest part of any complex project is simply sitting down to get started.',
    exampleZh: '任何複雜專案最困難的部分，往往只是坐下來開始動工的那一刻。'
  },
  {
    regex: /\b(?:get|gets|got|getting)\s+by\b/i,
    lemma: 'get by',
    pos: 'phr.',
    phonetic: '/ɡɛt baɪ/',
    level: 'B2 實用生活片語',
    meaning: '勉強過活、湊合著撐過去（指在資源、金錢或語言能力有限的情況下設法維持生活）',
    exampleEn: 'I returned Coke bottles for the five-cent deposits just to get by and buy food.',
    exampleZh: '我靠著退還可樂空瓶換取五美分押金，勉強維持生活買食物吃。'
  },
  {
    regex: /\b(?:put|puts|putting)\s+in\s+(?:the\s+)?(?:time|hours|work|effort)\b/i,
    lemma: 'put in (time / effort)',
    pos: 'phr.',
    phonetic: '/pʊt‿ɪn/',
    level: '職場與學習高頻片語',
    meaning: '投入、花費（時間、心力或苦工，強調腳踏實地累積實作時數）',
    exampleEn: 'If you put in twenty hours of focused deliberate practice, you will see remarkable progress.',
    exampleZh: '只要你投入二十小時專注的刻意練習，就會看見顯著的進步。'
  }
];

/**
 * Curated B2-C2 Professional, Academic, Storytelling & Tech Vocabulary Dictionary (180+ entries)
 */
export const TUTOR_VOCAB = {
  // === Storytelling, Life, Humanities & TED Rhetoric ===
  commencement: {
    lemma: 'commencement',
    pos: 'n.',
    phonetic: '/kəˈmɛnsmənt/',
    level: 'C1 學術演講字彙',
    meaning: '畢業典禮；人生新開端（源自法語動詞 commence「開始」，寓意畢業不是結束，而是人生新篇章的起點）',
    exampleEn: 'At the Stanford commencement address, Steve Jobs shared three defining stories from his life.',
    exampleZh: '在史丹佛大學畢業典禮演講中，賈伯斯分享了他人生中三個關鍵的故事。'
  },
  honored: {
    lemma: 'honored',
    pos: 'adj.',
    phonetic: '/ˈɑnɚd/',
    level: 'B2 演講與商務禮儀',
    meaning: '深感榮幸的（演講與外商會議最經典的開場句型：I am honored to be with you today）',
    exampleEn: 'I am deeply honored to share our research findings with this global community.',
    exampleZh: '我深感榮幸能與這個全球社群分享我們的研究成果。'
  },
  graduate: {
    lemma: 'graduate',
    pos: 'v./n.',
    phonetic: '/ˈɡrædʒuˌeɪt/',
    level: 'B2 核心學術字彙',
    meaning: '畢業；大學畢業生（作動詞唸 /-eɪt/ 且必配 graduate from + 學校；作名詞唸 /-ət/）',
    exampleEn: 'Although he never graduated from college, his curiosity shaped modern personal computing.',
    exampleZh: '儘管他從未大學畢業，他的好奇心卻形塑了現代個人電腦的樣貌。'
  },
  biological: {
    lemma: 'biological',
    pos: 'adj.',
    phonetic: '/ˌbaɪəˈlɑdʒɪkəl/',
    level: 'B2 學術與新聞字彙',
    meaning: '生物學的、親生的／具血緣關係的（如 biological mother 生母、biological neuron 生物神經元）',
    exampleEn: 'Biological vision remains far more power-efficient than current digital sensors.',
    exampleZh: '「生物」視覺在能源效率上依然遠勝目前的數位感測器。'
  },
  adopt: {
    lemma: 'adopt',
    pos: 'v.',
    phonetic: '/əˈdɑpt/',
    level: 'B2 商務與生活雙棲',
    meaning: '採納、採用（新技術／制度）；領養（孩子）（注意勿與 adapt「適應、改編」混淆！）',
    exampleEn: 'Enterprise teams quickly adopted the new inference stack once latency dropped below ten milliseconds.',
    exampleZh: '一旦延遲降到十毫秒以下，企業團隊便迅速「採用」了這套新推論架構。'
  },
  adoption: {
    lemma: 'adoption',
    pos: 'n.',
    phonetic: '/əˈdɑpʃən/',
    level: 'B2 商務與法律核心字',
    meaning: '（技術）普及採納率；收養／領養（如 cloud adoption「雲端普及」與 put up for adoption「送養」）',
    exampleEn: 'Rapid industry adoption turned accelerated computing from a niche tool into global infrastructure.',
    exampleZh: '快速的產業「普及採納」讓加速運算從小眾工具躍升為全球基礎設施。'
  },
  unwed: {
    lemma: 'unwed',
    pos: 'adj.',
    phonetic: '/ʌnˈwɛd/',
    level: 'C1 新聞書面字彙',
    meaning: '未婚的（常構成固定搭配 unwed parents / unwed mother，源自古義 wed「結婚」）',
    exampleEn: 'His biological mother was a young, unwed graduate student who wanted him to attend college.',
    exampleZh: '他的生母是一名年輕未婚的研究生，當時希望他未來能念大學。'
  },
  relent: {
    lemma: 'relent',
    pos: 'v.',
    phonetic: '/rɪˈlɛnt/',
    level: 'C1 進階敘事動詞',
    meaning: '軟化讓步、終於改變初衷答應（在歷經長期堅持或拒絕後態度放軟，形容詞 relentless 表「堅持不懈的」）',
    exampleEn: 'She only relented months later when his adoptive parents solemnly promised he would go to college.',
    exampleZh: '直到幾個月後養父母鄭重承諾未來一定讓他上大學，她才「軟化讓步」。'
  },
  tuition: {
    lemma: 'tuition',
    pos: 'n.',
    phonetic: '/tuˈɪʃən/',
    level: 'B2 校園與海外留學必備',
    meaning: '大學學費、授課教學指導費（注意：英語談大學學費專指 tuition / tuition fees，而非 fee 單用）',
    exampleEn: 'Reed College was almost as expensive as Stanford, consuming all of his working-class parents\' savings for tuition.',
    exampleZh: '里德學院幾乎和史丹佛一樣昂貴，為了支付「學費」，他藍領父母的積蓄幾乎花光。'
  },
  calligraphy: {
    lemma: 'calligraphy',
    pos: 'n.',
    phonetic: '/kəˈlɪɡrəfi/',
    level: 'C1 藝術與人文',
    meaning: '書法、優美的手寫字體藝術（希臘字根 kalli-「美麗」+ -graphy「書寫、描繪」）',
    exampleEn: 'Reed College offered perhaps the finest calligraphy instruction in the entire country.',
    exampleZh: '里德學院當時提供了全美最頂尖的書法藝術課程。'
  },
  calligraph: {
    lemma: 'calligraph',
    pos: 'v.',
    phonetic: '/ˈkælɪˌɡræf/',
    level: 'C2 進階設計動詞',
    meaning: '以書法體手寫繪製（常用過去分詞 hand-calligraphed 形容「手工精繪的書法字標示」）',
    exampleEn: 'Every poster and drawer label across the campus was beautifully hand-calligraphed.',
    exampleZh: '校園裡每張海報和每個抽屜上的標籤，都是極其優美的「手工書寫字體」。'
  },
  typography: {
    lemma: 'typography',
    pos: 'n.',
    phonetic: '/taɪˈpɑɡrəfi/',
    level: 'B2 設計與 UI 核心',
    meaning: '字體排印學、版面字型設計（研究字距、字重與視覺層次的專業領域，是現代介面設計的基石）',
    exampleEn: 'Good typography makes complex digital interfaces feel effortless and pleasurable to read.',
    exampleZh: '優秀的字體排印設計，能讓複雜的數位介面讀起來毫不費力且賞心悅目。'
  },
  typeface: {
    lemma: 'typeface',
    pos: 'n.',
    phonetic: '/ˈtaɪpfeɪs/',
    level: 'C1 設計與前端術語',
    meaning: '字體家族設計（如 Serif 襯線體與 Sans-serif 無襯線體的總設計；font 則指具體尺寸字重）',
    exampleEn: 'Learning about serif and sans-serif typefaces shaped the first Macintosh display.',
    exampleZh: '對襯線與無襯線「字體」設計的認識，形塑了第一代麥金塔電腦的螢幕呈現。'
  },
  proportionally: {
    lemma: 'proportionally',
    pos: 'adv.',
    phonetic: '/prəˈpɔrʃənəli/',
    level: 'B2 學術與工程副詞',
    meaning: '成比例地、相應地（形容詞 proportional 常配 proportional to，指依字母寬度或數值按比例配置）',
    exampleEn: 'The Macintosh was the first personal computer with proportionally spaced fonts.',
    exampleZh: '麥金塔是史上第一台具備「成比例字距」優美字型的個人電腦。'
  },
  fascinating: {
    lemma: 'fascinating',
    pos: 'adj.',
    phonetic: '/ˈfæsəˌneɪtɪŋ/',
    level: 'B2 高雅口語形容詞',
    meaning: '極為迷人的、令人深深著迷的（比 interesting 更有「吸引住目光、令人讚嘆」的張力）',
    exampleEn: 'Typography felt artistically subtle in a way that purely quantitative science cannot capture—I found it fascinating.',
    exampleZh: '字體排印那種純粹科學難以捕捉的細膩藝術美感，讓我覺得無比「迷人」。'
  },
  subtle: {
    lemma: 'subtle',
    pos: 'adj.',
    phonetic: '/ˈsʌtəl/',
    level: 'C1 高頻精準字彙',
    meaning: '細微精妙的、不容易察覺但關鍵的（注意 b 不發音，唸 /ˈsʌtəl/！名詞為 subtlety「微妙之處」）',
    exampleEn: 'Good visual design often hinges on subtle variations in spacing and alignment.',
    exampleZh: '優秀的視覺設計往往取決於間距與對齊上「細微而精妙」的差異。'
  },
  naive: {
    lemma: 'naive',
    pos: 'adj.',
    phonetic: '/naɪˈiv/',
    level: 'B2 思辨高頻形容詞',
    meaning: '天真稚氣的、過於簡化缺乏歷練的（兩音節唸 /naɪˈiv/，也可形容演算法「樸素的基礎假設」）',
    exampleEn: 'You have to trust that curiosity matters, even when the idea looks completely naive at the start.',
    exampleZh: '你必須相信好奇心的價值，即使一開始看來有些「天真不切實際」。'
  },
  devastating: {
    lemma: 'devastating',
    pos: 'adj.',
    phonetic: '/ˈdɛvəˌsteɪtɪŋ/',
    level: 'B2 強烈情感形容詞',
    meaning: '毀滅性的、令人徹底崩潰心碎的（動詞 devastate，語氣遠強於 bad 或 sad）',
    exampleEn: 'Getting publicly fired from the company I started was devastating for a few months.',
    exampleZh: '從自己創辦的公司被公開開除，那幾個月令人感到「毀滅性的打擊」。'
  },
  serendipity: {
    lemma: 'serendipity',
    pos: 'n.',
    phonetic: '/ˌsɛrənˈdɪpəti/',
    level: 'C2 進階高雅字彙',
    meaning: '意外發現珍寶的機緣、美麗的巧合（在探索過程中無意間獲得重大靈感的好運與敏銳度）',
    exampleEn: 'Many scientific breakthroughs are born from a blend of rigorous preparation and serendipity.',
    exampleZh: '許多科學突破都誕生於嚴謹準備與「意外機緣（serendipity）」的交會。'
  },
  intuition: {
    lemma: 'intuition',
    pos: 'n.',
    phonetic: '/ˌɪntuˈɪʃən/',
    level: 'B2 思維與認知核心',
    meaning: '直覺、直觀理解力（不經繁瑣推理就能洞察事物本質的敏銳語感；形容詞 intuitive「直覺易懂的」）',
    exampleEn: 'Building visual intuition for linear algebra makes deep learning much easier to grasp.',
    exampleZh: '建立對線性代數的「直觀理解」，能讓深度學習變得更容易掌握。'
  },
  dogma: {
    lemma: 'dogma',
    pos: 'n.',
    phonetic: '/ˈdɔɡmə/',
    level: 'C1 思辨與哲學字彙',
    meaning: '教條、僵化的成規（不經獨立思考便盲目接受他人既有框架；形容詞 dogmatic「教條主義的」）',
    exampleEn: 'Don\'t be trapped by dogma—which is living with the results of other people\'s thinking.',
    exampleZh: '不要被「教條」所困——那等同於活在別人思考框架的結果之中。'
  },
  retrospect: {
    lemma: 'retrospect',
    pos: 'n.',
    phonetic: '/ˈrɛtrəˌspɛkt/',
    level: 'C1 高頻搭配詞',
    meaning: '回顧、回想（字根 retro-「向後」+ spect「看」；常配 in retrospect「事後回想起來」）',
    exampleEn: 'In retrospect, losing that role cleared the path to the most creative era of my life.',
    exampleZh: '事後回想起來，失去那份職務反而開啟了我人生中最具創造力的時期。'
  },
  pancreas: {
    lemma: 'pancreas',
    pos: 'n.',
    phonetic: '/ˈpæŋkriəs/',
    level: 'C1 醫學解剖專有名詞',
    meaning: '胰臟（為單數名詞，詞尾 s 不可去掉；形容詞 pancreatic「胰臟的」）',
    exampleEn: 'A routine scan revealed an unexpected tumor on his pancreas.',
    exampleZh: '一次例行檢查意外發現了他的「胰臟」有一顆腫瘤。'
  },
  biopsy: {
    lemma: 'biopsy',
    pos: 'n.',
    phonetic: '/ˈbaɪɑpsi/',
    level: 'C1 醫療與生醫字彙',
    meaning: '活體組織切片檢查（字根 bio-「生命」+ opsis「觀看」，指取出少量組織在顯微鏡下檢驗）',
    exampleEn: 'The doctors performed a biopsy and discovered that the tumor was a rare, curable form of cancer.',
    exampleZh: '醫師進行了「活體組織切片檢查」，發現該腫瘤是一種罕見但可治癒的癌症。'
  },
  endoscope: {
    lemma: 'endoscope',
    pos: 'n.',
    phonetic: '/ˈɛndəˌskoʊp/',
    level: 'C2 醫療器械術語',
    meaning: '內視鏡（字首 endo-「內部」+ scope「觀察鏡」，用來深入人體內部檢查病灶）',
    exampleEn: 'During the biopsy, physicians guided a tiny endoscope down the throat to sample cells.',
    exampleZh: '切片檢查時，醫師將細小的「內視鏡」經喉嚨伸入採集細胞。'
  },
  curable: {
    lemma: 'curable',
    pos: 'adj.',
    phonetic: '/ˈkjʊrəbəl/',
    level: 'B2 醫療字彙（反義 incurable）',
    meaning: '可治癒的（與 treatable「可治療控制但未必痊癒」不同，curable 指有機會徹底痊癒）',
    exampleEn: 'His wife urged him to cry with relief when tests confirmed the rare variant was surgically curable.',
    exampleZh: '當檢驗確認那種罕見病變能透過手術「治癒」時，妻子忍不住叫他喜極而泣。'
  },
  destination: {
    lemma: 'destination',
    pos: 'n.',
    phonetic: '/ˌdɛstəˈneɪʃən/',
    level: 'B2 高頻喻意名詞',
    meaning: '終點、目的地；歸宿（演講中常象徵人生旅程最後無可迴避的歸宿）',
    exampleEn: 'Death is very likely the single best invention of life—clear destination driving continuous renewal.',
    exampleZh: '死亡或許正是生命最棒的發明——這個必然的「終點」推動著世代更新。'
  },
  profound: {
    lemma: 'profound',
    pos: 'adj.',
    phonetic: '/prəˈfaʊnd/',
    level: 'C1 演講與思想核心字',
    meaning: '深遠的、深刻的、發人深省的（可形容見解 profound insight 或影響 profound impact）',
    exampleEn: 'Realizing our finite time on Earth has a profound effect on how we prioritize what truly matters.',
    exampleZh: '意識到人生時間有限，對我們如何排序真正重要的事物具有「深遠」影響。'
  },
  legacy: {
    lemma: 'legacy',
    pos: 'n.',
    phonetic: '/ˈlɛɡəsi/',
    level: 'B2 職場與科技雙棲字',
    meaning: '傳世遺產／深刻影響；（科技語境）舊系統／歷史包袱（如 legacy codebase「過時舊程式碼」）',
    exampleEn: 'Great mentors leave behind a lasting legacy of curiosity and independent thinking.',
    exampleZh: '傑出的導師會留下好奇心與獨立思考的深遠「傳承」。'
  },
  integrity: {
    lemma: 'integrity',
    pos: 'n.',
    phonetic: '/ɪnˈtɛɡrəti/',
    level: 'B2 領袖與外商核心價值',
    meaning: '正直誠信、表裡如一；（系統）資料完整性（外商行為面試幾乎必考的核心品格字）',
    exampleEn: 'Trust in enterprise engineering is built on radical transparency and personal integrity.',
    exampleZh: '企業工程文化中的信任，建立在徹底透明與個人「誠信」之上。'
  },
  empathy: {
    lemma: 'empathy',
    pos: 'n.',
    phonetic: '/ˈɛmpəθi/',
    level: 'B2 產品與溝通必備字',
    meaning: '同理心、設身處地感受（能站在使用者或同事角度思考；勿與 sympathy「居高臨下的同情」混用）',
    exampleEn: 'Great product design begins with deep empathy for the user\'s everyday frustrations.',
    exampleZh: '卓越的產品設計始於對使用者日常困擾的深刻「同理心」。'
  },
  conviction: {
    lemma: 'conviction',
    pos: 'n.',
    phonetic: '/kənˈvɪkʃən/',
    level: 'C1 領袖與思辨字彙',
    meaning: '堅定信念、深信不疑（比 belief 更具行動魄力；法律語境另可指「定罪」）',
    exampleEn: 'Follow your heart with conviction even when everyone else considers the mission unconventional.',
    exampleZh: '懷抱「堅定信念」追隨內心所愛，即使旁人都認為那項任務離經叛道。'
  },

  // === Psychology, Productivity & Deliberate Learning ===
  procrastinate: {
    lemma: 'procrastinate',
    pos: 'v.',
    phonetic: '/proʊˈkræstəˌneɪt/',
    level: 'B2/C1 心理與行為動詞',
    meaning: '拖延、一再延宕（源自拉丁文 pro-「往後推」+ crastinus「屬於明天的」，口語對應 put off）',
    exampleEn: 'People often procrastinate on ambiguous tasks not from laziness, but from fear of judgment.',
    exampleZh: '人們常在目標模糊的任務上「拖延」，並非因為懶惰，而是出於害怕被評價。'
  },
  procrastinator: {
    lemma: 'procrastinator',
    pos: 'n.',
    phonetic: '/prəˈkræstəˌneɪtɚ/',
    level: 'C1 心理與行為字彙',
    meaning: '拖延症患者、習慣拖延的人（動詞 procrastinate + -or「執行動作的人」）',
    exampleEn: 'Inside the mind of a master procrastinator, an instant-gratification monkey frequently takes the wheel.',
    exampleZh: '在重度「拖延症患者」的大腦裡，一隻即時享樂猴經常搶走方向盤。'
  },
  procrastination: {
    lemma: 'procrastination',
    pos: 'n.',
    phonetic: '/prəˌkræstəˈneɪʃən/',
    level: 'B2 職場與心理核心',
    meaning: '拖延、拖延症（明知某事重要卻一再延後執行的行為模式）',
    exampleEn: 'Long-term procrastination often stems from fear of failure rather than simple laziness.',
    exampleZh: '長期的「拖延」往往源於對失敗的恐懼，而非單純的懶惰。'
  },
  gratification: {
    lemma: 'gratification',
    pos: 'n.',
    phonetic: '/ˌɡrætəfəˈkeɪʃən/',
    level: 'C1 進階名詞',
    meaning: '滿足感、快感與喜悅（常對比 instant gratification「即時滿足」與 delayed gratification「延宕滿足」）',
    exampleEn: 'Mastering a complex skill requires choosing delayed gratification over short-term comfort.',
    exampleZh: '精通一項複雜技能，需要選擇延遲「滿足感」而非短期的安逸。'
  },
  rational: {
    lemma: 'rational',
    pos: 'adj.',
    phonetic: '/ˈræʃənəl/',
    level: 'B2 邏輯與思辨核心',
    meaning: '理性的、合理的（具備長遠規劃與邏輯判斷力的；反義詞 irrational「非理性的」）',
    exampleEn: 'A rational decision-maker evaluates long-term impact rather than reacting to immediate impulses.',
    exampleZh: '「理性」的決策者會評估長期影響，而非受眼前的衝動左右。'
  },
  rationalize: {
    lemma: 'rationalize',
    pos: 'v.',
    phonetic: '/ˈræʃənəˌlaɪz/',
    level: 'C1 心理防衛核心動詞',
    meaning: '替自己的行為找合理化藉口（看似理智地替偷懶或失誤自圓其說，並非真正的理性判斷）',
    exampleEn: 'Notice how quickly we rationalize skipping deep focus just to tidy up an inbox.',
    exampleZh: '注意我們多麼容易替自己逃避深度專注「找合理藉口」，改去整理看似忙碌的收件匣。'
  },
  epiphany: {
    lemma: 'epiphany',
    pos: 'n.',
    phonetic: '/ɪˈpɪfəni/',
    level: 'C2 進階亮點字彙',
    meaning: '頓悟、醍醐灌頂的靈光乍現（突然看清深刻真相或找到關鍵解答的瞬間）',
    exampleEn: 'Viewing the life calendar triggered an epiphany about how precious each remaining week truly is.',
    exampleZh: '看到人生週曆的那一瞬間帶來了一場「頓悟」，讓人意識到剩下的每一週有多珍貴。'
  },
  spectator: {
    lemma: 'spectator',
    pos: 'n.',
    phonetic: '/ˈspɛkteɪtɚ/',
    level: 'B2 核心字彙',
    meaning: '旁觀者、現場觀眾（字根 spect「看」；演講常用來比喻只在一旁看著自己人生流逝而不作為的人）',
    exampleEn: 'Don\'t become a passive spectator of your own ambitions while the years slip by.',
    exampleZh: '別在歲月流逝時，成了自己人生抱負的被動「旁觀者」。'
  },
  civil: {
    lemma: 'civil',
    pos: 'adj.',
    phonetic: '/ˈsɪvəl/',
    level: 'B2 多義高雅字彙',
    meaning: '體面的、文明有秩序的（除「公民的」之外，things stay civil 指「生活仍維持體面秩序，尚未熬夜崩潰」）',
    exampleEn: 'When we distribute tasks evenly across the sprint, everything gets done and things stay civil.',
    exampleZh: '當我們把任務平均分配到衝刺週期中，工作節奏依然從容「體面」。'
  },
  perplexed: {
    lemma: 'perplexed',
    pos: 'adj.',
    phonetic: '/pɚˈplɛkst/',
    level: 'C1 高雅描寫字彙',
    meaning: '大惑不解的、困惑不已的（比 confused 更正式生動，常用來描寫教授盯著反常數據或拖延症大腦看呆的表情）',
    exampleEn: 'Brain imaging researchers looked genuinely perplexed when they compared normal brains with chronic procrastinators.',
    exampleZh: '腦部影像研究人員對比正常大腦與重度拖延者時，顯得「大惑不解」。'
  },
  hypothesis: {
    lemma: 'hypothesis',
    pos: 'n.',
    phonetic: '/haɪˈpɑθəsɪs/',
    level: 'B2 科學思維必備字',
    meaning: '假說、未經實證的推論（複數為 hypotheses /-ˌsiz/；常搭配 test a hypothesis「驗證假說」）',
    exampleEn: 'That surprising outcome pushed us to formulate a completely new hypothesis.',
    exampleZh: '這個出乎意料的結果促使我們提出了全新的「假說」。'
  },
  terrified: {
    lemma: 'terrified',
    pos: 'adj.',
    phonetic: '/ˈtɛrəˌfaɪd/',
    level: 'B2 強烈恐懼形容詞',
    meaning: '驚恐萬分的、嚇呆的（程度遠強於 scared / afraid，常搭配 be terrified of）',
    exampleEn: 'Even the instant-gratification monkey is completely terrified of the panic monster.',
    exampleZh: '就連即時享樂猴，也對恐慌怪獸「驚恐萬分」。'
  },
  deadline: {
    lemma: 'deadline',
    pos: 'n.',
    phonetic: '/ˈdɛdˌlaɪn/',
    level: 'B2 職場學習核心',
    meaning: '最終截止期限（搭配動詞：meet a deadline 如期趕上、miss a deadline 逾期、tight deadline 時程緊迫）',
    exampleEn: 'Procrastination works very differently when there is no external deadline driving urgency.',
    exampleZh: '當沒有外部「截止期限」推動急迫感時，拖延症的運作方式截然不同。'
  },
  conflict: {
    lemma: 'conflict',
    pos: 'n./v.',
    phonetic: '/ˈkɑnflɪkt/',
    level: 'B2 職場與心理核心',
    meaning: '內心掙扎衝突；立場歧異矛盾（作名詞重音在前 /ˈkɑn-/；作動詞重音在後 /kənˈflɪkt/）',
    exampleEn: 'Procrastinators constantly live with an internal conflict between present comfort and long-term regret.',
    exampleZh: '拖延者長期活在眼前安逸與長遠懊悔之間的內心「衝突」。'
  },
  dormant: {
    lemma: 'dormant',
    pos: 'adj.',
    phonetic: '/ˈdɔrmənt/',
    level: 'C1 進階高雅形容詞',
    meaning: '休眠中的、暫時蟄伏不動的（源自拉丁文 dormire「睡覺」，可形容火山休眠或大腦裡平時沉睡的警覺系統）',
    exampleEn: 'The panic monster stays dormant most of the year until a hard deadline suddenly looms.',
    exampleZh: '恐慌怪獸一年中多數時候都處於「休眠」狀態，直到緊迫期限逼近才醒來。'
  },
  havoc: {
    lemma: 'havoc',
    pos: 'n.',
    phonetic: '/ˈhævək/',
    level: 'C1 高階災難名詞',
    meaning: '浩劫、徹底混亂與破壞（固定搭配為 wreak havoc on「對⋯造成大混亂」，無複數）',
    exampleEn: 'Ignoring technical debt early will inevitably wreak havoc on deployment stability later.',
    exampleZh: '早期忽視技術債，日後勢必對系統上線穩定度造成嚴重「混亂破壞」。'
  },
  unearned: {
    lemma: 'unearned',
    pos: 'adj.',
    phonetic: '/ʌnˈɝnd/',
    level: 'C1 心理與道德詞彙',
    meaning: '不勞而獲的、尚不配擁有的（例如拖延症者在「黑暗遊樂場」偷來的放鬆時間其實毫無罪惡豁免權）',
    exampleEn: 'Leisure time stolen before finishing critical work feels anxious because it is completely unearned.',
    exampleZh: '完成關鍵任務前偷來的休閒總讓人焦慮不安，因為那份放鬆是「心裡踏實感欠奉（不應得）的」。'
  },
  dread: {
    lemma: 'dread',
    pos: 'n./v.',
    phonetic: '/drɛd/',
    level: 'C1 深層心理名詞',
    meaning: '極度畏懼、漫長的不安預感（比 fear 更側重「明知某件事要來卻一直隱隱發愁的壓力」）',
    exampleEn: 'The air in the dark playground is thick with unspoken guilt, dread, and self-criticism.',
    exampleZh: '黑暗遊樂場的空氣裡瀰漫著無聲的罪惡感、「焦慮畏懼」與自我否定。'
  },
  anxiety: {
    lemma: 'anxiety',
    pos: 'n.',
    phonetic: '/æŋˈzaɪəti/',
    level: 'B2 心理健康高頻字',
    meaning: '焦慮、緊張不安（形容詞為 anxious，注意發音與「急切/擔憂」兩重語意）',
    exampleEn: 'Hidden career regrets create far deeper anxiety than short-term deadline stress ever does.',
    exampleZh: '無期限的人生遺憾所帶來的「焦慮」，遠比有明確截止日的短期壓力深層得多。'
  },
  deliberate: {
    lemma: 'deliberate',
    pos: 'adj.',
    phonetic: '/dɪˈlɪbərət/',
    level: 'C1 教育與職場高頻',
    meaning: '深思熟慮的、刻意有計畫的（副詞 deliberately 表「蓄意地、專心一意地」，與名詞 practice 固定搭配）',
    exampleEn: 'Rapid skill acquisition depends on deliberate focus during your first twenty hours.',
    exampleZh: '快速掌握新技能取決於前二十小時「刻意且專注」的投入。'
  },
  competent: {
    lemma: 'competent',
    pos: 'adj.',
    phonetic: '/ˈkɑmpətənt/',
    level: 'B2 職場評鑑核心字',
    meaning: '能勝任的、具備足夠實力的（名詞 competence 指「專業職能、勝任力」）',
    exampleEn: 'It takes ten thousand hours to reach world-class mastery, but only twenty hours to become reasonably competent.',
    exampleZh: '達到世界級大師水準需要一萬小時，但達到「能勝任」的水準只需二十小時。'
  },
  incompetent: {
    lemma: 'incompetent',
    pos: 'adj.',
    phonetic: '/ɪnˈkɑmpətənt/',
    level: 'C1 職場強勢負評字',
    meaning: '無能的、感到笨手笨腳無法勝任的（字首 in- 表否定，初學者最容易因「覺得自己很差勁」而放棄）',
    exampleEn: 'Nobody enjoys feeling utterly incompetent during the awkward first hours of learning a skill.',
    exampleZh: '沒人喜歡在學習新技能最初那段尷尬時期感覺自己「完全不會、蠢笨無能」。'
  },
  outlier: {
    lemma: 'outlier',
    pos: 'n.',
    phonetic: '/ˈaʊtˌlaɪɚ/',
    level: 'C1 數據科學與管理必備',
    meaning: '異常值、離群極端案例；（社會統計）出類拔萃的特例（Malcolm Gladwell 暢銷書《異數》原名）',
    exampleEn: 'The famous ten-thousand-hour rule originally described ultra-competitive outliers, not casual beginners.',
    exampleZh: '著名的「一萬小時定律」原本研究的是頂尖競技領域的「極端異數」，而非一般初學者。'
  },
  distraction: {
    lemma: 'distraction',
    pos: 'n.',
    phonetic: '/dɪˈstrækʃən/',
    level: 'B2 專注力管理核心字',
    meaning: '令人分心的事物、干擾雜念（動詞 distract「使分心」，常搭配 remove / minimize distractions）',
    exampleEn: 'Turning off phone notifications removes the primary distraction during deep practice sessions.',
    exampleZh: '關掉手機通知能移除深度練習期間最主要的「分心幹擾源」。'
  },
  intellectual: {
    lemma: 'intellectual',
    pos: 'adj./n.',
    phonetic: '/ˌɪntəˈlɛktʃuəl/',
    level: 'B2 思辨與知識經濟核心',
    meaning: '智力的、知性的；知識分子（亦常指 smart intellectual work，或 IP 智慧財產權 intellectual property）',
    exampleEn: 'The toughest barrier in learning is usually emotional rather than intellectual.',
    exampleZh: '學習過程中最大的障礙往往不是「智力（難度）」本身，而是情緒上的挫折感。'
  },
  emotional: {
    lemma: 'emotional',
    pos: 'adj.',
    phonetic: '/ɪˈmoʊʃənəl/',
    level: 'B2 高頻心理字',
    meaning: '情緒上的、情感層面的（對比 rational 理性的或 intellectual 知性的；名詞 emotion）',
    exampleEn: 'Overcoming the emotional frustration barrier unlocks remarkably rapid progress.',
    exampleZh: '克服「情緒層面」的挫折障礙，能徹底釋放驚人的學習進步速度。'
  },
  deprivation: {
    lemma: 'deprivation',
    pos: 'n.',
    phonetic: '/ˌdɛprəˈveɪʃən/',
    level: 'C1 學術與醫療字彙',
    meaning: '剝奪、極度匱乏（動詞 deprive A of B；如 sleep deprivation「睡眠剝奪／嚴重缺眠」）',
    exampleEn: 'Extended sleep deprivation quietly degrades engineering judgment during critical outages.',
    exampleZh: '長時間的「睡眠匱乏」會在重大系統故障時悄然削弱工程師的判斷力。'
  },
  competitive: {
    lemma: 'competitive',
    pos: 'adj.',
    phonetic: '/kəmˈpɛtətɪv/',
    level: 'B2 職場必備核心字',
    meaning: '高度競爭的、具備競爭優勢的（名詞 competition 競爭、competitor 競爭者）',
    exampleEn: 'Mastering cross-functional communication gives engineers a decisive competitive edge.',
    exampleZh: '掌握跨部門溝通能力能為工程師帶來決定性的「競爭優勢」。'
  },
  participant: {
    lemma: 'participant',
    pos: 'n.',
    phonetic: '/pɑrˈtɪsəpənt/',
    level: 'B2 學術研究與活動必備',
    meaning: '參與者、受試者（源自動詞 participate in「參與」；醫學或心理實驗的受試者固定稱 study participants）',
    exampleEn: 'Researchers tracked how quickly each participant acquired basic typing speed.',
    exampleZh: '研究人員追蹤了每位「受試參與者」學會基礎打字的速度。'
  },
  fiddle: {
    lemma: 'fiddle',
    pos: 'v./n.',
    phonetic: '/ˈfɪdəl/',
    level: 'C1 生動動詞／名詞',
    meaning: '無意識擺弄、隨手亂摸（常配 fiddle around）；（口語）小提琴',
    exampleEn: 'Just sitting on the couch fiddling on a guitar for ten minutes does not count as deliberate practice.',
    exampleZh: '只是坐在沙發上隨手「撥弄」吉他十分鐘，稱不上刻意練習。'
  },
  plateau: {
    lemma: 'plateau',
    pos: 'n./v.',
    phonetic: '/plæˈtoʊ/',
    level: 'C1 成長曲線高頻字',
    meaning: '高原期、成長停滯平緩期（名詞複數可為 plateaus；描述快速進步後進入平緩階段的曲線）',
    exampleEn: 'You experience steep gains early on, followed by a gradual plateau at high proficiency.',
    exampleZh: '你在初期會經歷陡峭的進步，隨後才會在高熟練度進入平緩「高原期」。'
  },
  frustration: {
    lemma: 'frustration',
    pos: 'n.',
    phonetic: '/frʌˈstreɪʃən/',
    level: 'B2 心理與學習高頻',
    meaning: '挫折感、沮喪挫敗（名詞對比形容詞 frustrated「人感到受挫」與 frustrating「事情令人挫敗」）',
    exampleEn: 'The biggest obstacle to rapid skill acquisition isn\'t intellectual—it\'s the emotional frustration barrier.',
    exampleZh: '快速掌握技能的最大阻礙並非智力問題，而是情緒上的「挫折感」屏障。'
  },
  deconstruct: {
    lemma: 'deconstruct',
    pos: 'v.',
    phonetic: '/ˌdikənˈstrʌkt/',
    level: 'C1 方法論核心動詞',
    meaning: '拆解、解構（字首 de-「拆開」+ construct「建構」；將龐大技能或系統拆解為最小核心子構造）',
    exampleEn: 'The first step to learning anything quickly is to deconstruct the skill into its smallest sub-skills.',
    exampleZh: '快速學會任何事物的第一步，就是將該技能「解構」為最小的子技能。'
  },
  acquisition: {
    lemma: 'acquisition',
    pos: 'n.',
    phonetic: '/ˌækwəˈzɪʃən/',
    level: 'B2 商務與認知核心',
    meaning: '習得、獲得；企業併購（動詞 acquire；skill acquisition「技能習得」、M&A 併購中即指 A）',
    exampleEn: 'Deliberate practice accelerates skill acquisition far more effectively than passive reading.',
    exampleZh: '刻意練習能比被動閱讀更有效地加速「技能習得」。'
  },
  tremendous: {
    lemma: 'tremendous',
    pos: 'adj.',
    phonetic: '/trəˈmɛndəs/',
    level: 'B2 演講強調形容詞',
    meaning: '極大的、驚人的、非常棒的（演講者極常用來取代 big / great，增強語氣張力與專業感）',
    exampleEn: 'Focusing on just twenty hours of deliberate practice yields a tremendous return on effort.',
    exampleZh: '專注投入短短二十小時的刻意練習，就能帶來「極為驚人」的成果回報。'
  },
  entrepreneur: {
    lemma: 'entrepreneur',
    pos: 'n.',
    phonetic: '/ˌɑntrəprəˈnɝ/',
    level: 'B2 商務與創業必備',
    meaning: '創業家、企業家（源自法語，注意字尾重音 /-ˈnɝ/；衍生字 entrepreneurship「創業精神」）',
    exampleEn: 'As an entrepreneur, your scarcest resource is always focused, uninterrupted time.',
    exampleZh: '身為「創業家」，你最稀缺的資源永遠是專注且不受打擾的時間。'
  },
  barrier: {
    lemma: 'barrier',
    pos: 'n.',
    phonetic: '/ˈbæriɚ/',
    level: 'B2 高頻核心字彙',
    meaning: '障礙、壁壘、門檻（常見搭配：language barrier 語言隔閡、barrier to entry 進入門檻）',
    exampleEn: 'Removing distractions before you sit down to practice lowers the barrier to getting started.',
    exampleZh: '在坐下來練習前先移除分心物，能大幅降低開始行動的「門檻」。'
  },
  priority: {
    lemma: 'priority',
    pos: 'n.',
    phonetic: '/praɪˈɔrəti/',
    level: 'B2 職場必備核心字',
    meaning: '優先事項、第一要務（常見搭配：top priority 首要之務、set priorities 排定優先順序）',
    exampleEn: 'When a crisis hits, all of your daily priorities shift immediately.',
    exampleZh: '當危機發生時，你所有的日常「優先順序」都會立即改變。'
  },
  process: {
    lemma: 'process',
    pos: 'v./n.',
    phonetic: '/ˈprɑsɛs/',
    level: 'B2 多義核心字彙',
    meaning: '（心理）消化、理解重大改變；處理（資料）（作名詞為「過程」，作及物動詞指大腦消化衝擊）',
    exampleEn: 'Life changes so rapidly that it can be difficult to process everything at once.',
    exampleZh: '生活變化得如此迅速，有時讓人很難一下子「消化」所有改變。'
  },
  outfit: {
    lemma: 'outfit',
    pos: 'n.',
    phonetic: '/ˈaʊtfɪt/',
    level: 'B2 實用生活字彙',
    meaning: '全套服裝、穿搭（指搭配好的一整套造型；職場簡報說 outfit 亦比 clothes 更具體有型）',
    exampleEn: 'Choosing the right outfit for a keynote presentation helps project confidence on stage.',
    exampleZh: '為主題演講挑選合適的「穿搭造型」，有助於在舞台上展現自信。'
  },
  workflow: {
    lemma: 'workflow',
    pos: 'n.',
    phonetic: '/ˈwɝkˌfloʊ/',
    level: '職場與科技高頻字',
    meaning: '工作流程、作業工序（完成一項任務或專案的標準步驟節奏，如 CI/CD workflow、AI workflow）',
    exampleEn: 'Automating repetitive testing steps streamlined our entire engineering workflow.',
    exampleZh: '將重複性的測試步驟自動化，精簡了我們整個工程開發的「工作流程」。'
  },

  // === Neural Networks, Linear Algebra, Math & AI Science ===
  sloppily: {
    lemma: 'sloppily',
    pos: 'adv.',
    phonetic: '/ˈslɑpəli/',
    level: 'C1 生動描寫副詞',
    meaning: '潦草地、馬虎隨便地（形容詞 sloppy 常形容字跡潦草 sloppy handwriting 或草率程式碼 sloppy code）',
    exampleEn: 'Even when a digit is sloppily written at low resolution, the human visual cortex decodes it instantly.',
    exampleZh: '即使一個數字在低解析度下寫得極為「潦草」，人類視覺皮質依然能瞬間解碼辨識。'
  },
  effortlessly: {
    lemma: 'effortlessly',
    pos: 'adv.',
    phonetic: '/ˈɛfɚtləsli/',
    level: 'B2 優美高頻副詞',
    meaning: '毫不費力地、行雲流水般（effort「努力」+ -less「無」+ -ly，形容高超技藝或生物感官運作自如）',
    exampleEn: 'Our brains process millions of visual signals effortlessly every single second.',
    exampleZh: '我們的大腦每一秒都在「毫不費力地」處理數百萬個視覺訊號。'
  },
  appreciate: {
    lemma: 'appreciate',
    pos: 'v.',
    phonetic: '/əˈpriʃiˌeɪt/',
    level: 'B2 多義必學動詞',
    meaning: '細細體會、充分意識到（其價值或難度）；感謝；增值（演講說 appreciate how crazy it is 表「深刻體會」）',
    exampleEn: 'Studying neuroscience helps us appreciate just how sophisticated human vision really is.',
    exampleZh: '研究神經科學能幫助我們「深刻體會」人類視覺系統究竟有多麼精密。'
  },
  recognize: {
    lemma: 'recognize',
    pos: 'v.',
    phonetic: '/ˈrɛkəɡˌnaɪz/',
    level: 'B2 認知與 AI 核心動詞',
    meaning: '辨識出、認出；承認肯定（衍生字 pattern recognition「模式辨識」）',
    exampleEn: 'A well-trained neural network can recognize handwritten digits with over 99% accuracy.',
    exampleZh: '訓練精良的神經網路能以超過 99% 的準確率「辨識」手寫數字。'
  },
  recognizable: {
    lemma: 'recognizable',
    pos: 'adj.',
    phonetic: '/ˈrɛkəɡˌnaɪzəbəl/',
    level: 'B2 進階形容詞',
    meaning: '可辨識的、認得出來的（動詞 recognize + -able「能夠被⋯的」）',
    exampleEn: 'Despite entirely different pixel values, all three images remain instantly recognizable as the number three.',
    exampleZh: '儘管像素數值截然不同，這三張影像依然能瞬間被「辨識為」數字 3。'
  },
  distinct: {
    lemma: 'distinct',
    pos: 'adj.',
    phonetic: '/dɪˈstɪŋkt/',
    level: 'B2 學術與精準描述',
    meaning: '截然不同的、獨特分明的（強調兩者之間界線清晰、毫不混淆；名詞 distinction）',
    exampleEn: 'The visual cortex separates similar patterns into distinct conceptual categories.',
    exampleZh: '視覺皮質能將相似的圖案區分為「截然不同」的概念類別。'
  },
  trivial: {
    lemma: 'trivial',
    pos: 'adj.',
    phonetic: '/ˈtrɪviəl/',
    level: 'C1 科技與學術高頻字',
    meaning: '輕而易舉的、微不足道的（工程師極常用 non-trivial 形容「絕非顯而易見、頗具技術難度」）',
    exampleEn: 'What feels trivial to the human brain can be dauntingly difficult to express as explicit code.',
    exampleZh: '對人類大腦而言「輕而易舉」的事，若要寫成明確的程式規則卻可能困難重重。'
  },
  dauntingly: {
    lemma: 'dauntingly',
    pos: 'adv.',
    phonetic: '/ˈdɔntɪŋli/',
    level: 'C1 高階修辭副詞',
    meaning: '令人望而生畏地、氣勢逼人地（形容詞 daunting 指任務龐大艱鉅，讓人還沒開始就卻步）',
    exampleEn: 'Writing explicit rules to recognize handwriting quickly becomes a dauntingly complex task.',
    exampleZh: '試圖撰寫明確規則來辨識手寫字，很快就會變成一項「令人望而生畏地」複雜任務。'
  },
  intimidating: {
    lemma: 'intimidating',
    pos: 'adj.',
    phonetic: '/ɪnˈtɪməˌdeɪtɪŋ/',
    level: 'B2 情緒描述高頻字',
    meaning: '令人生畏的、嚇唬人的（看起來門檻很高、讓人感到自卑退縮的；動詞 intimidate）',
    exampleEn: 'Linear algebra equations can look intimidating on paper until you visualize them geometrically.',
    exampleZh: '線性代數方程式寫在紙上或許顯得「令人生畏」，但一旦用幾何視覺化就會清晰許多。'
  },
  comically: {
    lemma: 'comically',
    pos: 'adv.',
    phonetic: '/ˈkɑmɪkli/',
    level: 'C1 生動修辭副詞',
    meaning: '荒謬可笑地、滑稽地（用來形成強烈反差，如 comically trivial「簡單到好笑」）',
    exampleEn: 'Without machine learning, our hand-coded image classifier performed comically poorly.',
    exampleZh: '在沒有機器學習的情況下，我們手寫規則的影像分類器表現得「滑稽地」差勁。'
  },
  resolution: {
    lemma: 'resolution',
    pos: 'n.',
    phonetic: '/ˌrɛzəˈluʃən/',
    level: 'B2 科技與商務多義字',
    meaning: '（影像）解析度；問題解決方案；決心（多義字：28x28 resolution 解析度 vs. conflict resolution 衝突解決）',
    exampleEn: 'Each training image in the MNIST dataset is rendered at a resolution of 28 by 28 pixels.',
    exampleZh: 'MNIST 資料集中的每張訓練影像，皆以 28×28 像素的「解析度」呈現。'
  },
  pixel: {
    lemma: 'pixel',
    pos: 'n.',
    phonetic: '/ˈpɪksəl/',
    level: 'B2 數位媒體與視覺字',
    meaning: '像素（由 picture + element 組合而成的科技縮合字，數位螢幕與影像輸入的最小亮度格子）',
    exampleEn: 'Each of the 784 input neurons holds the grayscale brightness value of one pixel.',
    exampleZh: '那 784 個輸入神經元，每一個都存有一格「像素」的灰階亮度值。'
  },
  cortex: {
    lemma: 'cortex',
    pos: 'n.',
    phonetic: '/ˈkɔrtɛks/',
    level: 'C1 神經科學與 AI 術語',
    meaning: '大腦皮質（如 visual cortex 視覺皮質、prefrontal cortex 前額葉皮質）',
    exampleEn: 'Convolutional neural networks were originally inspired by how the biological visual cortex processes edges.',
    exampleZh: '卷積神經網路最初的靈感，正是來自生物「視覺皮質」處理邊緣特徵的方式。'
  },
  activation: {
    lemma: 'activation',
    pos: 'n.',
    phonetic: '/ˌæktəˈveɪʃən/',
    level: 'AI 與深度學習核心',
    meaning: '激活值、活化程度（神經網路中每個神經元輸出的數值，決定其對下一層的興奮貢獻度）',
    exampleEn: 'The activations in one layer directly determine the activation patterns of the next layer.',
    exampleZh: '前一層神經元的「激活值」，會直接決定下一層神經元的活化模式。'
  },
  sigmoid: {
    lemma: 'sigmoid',
    pos: 'n./adj.',
    phonetic: '/ˈsɪɡmɔɪd/',
    level: 'AI 數學核心術語',
    meaning: 'S 型函數（能將任意實數平滑壓縮至 0 與 1 之間的經典神經網路非線性激活函數）',
    exampleEn: 'The sigmoid function squishes any real number into a clean range between zero and one.',
    exampleZh: '「Sigmoid 函數」能將任何實數平滑壓縮到 0 與 1 之間的範圍。'
  },
  squish: {
    lemma: 'squish',
    pos: 'v.',
    phonetic: '/skwɪʃ/',
    level: '口語生動技術動詞',
    meaning: '擠壓、壓扁縮進（將無限大的數值範圍柔和地「壓縮擠進」[0, 1] 區間，教學講解極常用）',
    exampleEn: 'Modern networks often replace sigmoid with ReLU because ReLU avoids squishing strong gradients near zero.',
    exampleZh: '現代網路常以 ReLU 取代 Sigmoid，因為 ReLU 不會把強大的梯度數值「擠壓」至趨近於零。'
  },
  threshold: {
    lemma: 'threshold',
    pos: 'n.',
    phonetic: '/ˈθrɛʃˌhoʊld/',
    level: 'C1 工程與科學核心字',
    meaning: '門檻值、臨界值（系統觸發警報、神經元發火激活 bias 或決策翻轉的最低跨過標準）',
    exampleEn: 'Setting the bias adds a tunable threshold for how high the weighted sum must be before activating.',
    exampleZh: '加上偏差值相當於設定了一個可調的「門檻」，決定加權總和須達到多高才會被激活。'
  },
  bias: {
    lemma: 'bias',
    pos: 'n./v.',
    phonetic: '/ˈbaɪəs/',
    level: 'B2 AI 與統計雙重必備字',
    meaning: '（深度學習）偏差值；（社會統計）偏見／偏差（詞尾 s 為單數原型，複數為 biases）',
    exampleEn: 'Adding a negative bias prevents a neuron from activating prematurely on tiny background noise.',
    exampleZh: '加入一個負的「偏差值」能防止神經元因微弱的背景雜訊而過早被激活。'
  },
  weighted: {
    lemma: 'weighted',
    pos: 'adj.',
    phonetic: '/ˈweɪtəd/',
    level: 'B2 數據與 AI 形容詞',
    meaning: '加權的、依重要性賦予權重的（如 weighted average 加權平均、weighted sum 加權總和）',
    exampleEn: 'Each connection carries a learnable weight so the neuron computes a weighted sum of inputs.',
    exampleZh: '每條連線都帶有可學習的權重，讓神經元計算所有輸入的「加權」總和。'
  },
  correspond: {
    lemma: 'correspond',
    pos: 'v.',
    phonetic: '/ˌkɔrəˈspɑnd/',
    level: 'B2 學術高頻動詞',
    meaning: '相對應、相吻合（必搭配介系詞 respond/correspond TO，如 each row corresponds to a neuron）',
    exampleEn: 'In handwritten digit recognition, each hidden component might correspond to a tiny loop or edge.',
    exampleZh: '在手寫數字辨識中，每個隱藏結構或許就「對應於」一個細微的圓圈或邊線。'
  },
  component: {
    lemma: 'component',
    pos: 'n.',
    phonetic: '/kəmˈpoʊnənt/',
    level: 'B2 工程與系統必備字',
    meaning: '組成元件、零組件、子模組（軟體 UI 元件或系統拆解後的關鍵構成部分）',
    exampleEn: 'Complex neural representations break down visual objects into reusable geometric components.',
    exampleZh: '複雜的神經表徵會將視覺物體拆解為可重複組合的幾何「元件」。'
  },
  subcomponent: {
    lemma: 'subcomponent',
    pos: 'n.',
    phonetic: '/ˌsʌbkəmˈpoʊnənt/',
    level: 'C1 系統結構複合詞',
    meaning: '次級子元件（字首 sub-「在底層、次級」+ component「元件」，指組成大特徵的更小局部結構）',
    exampleEn: 'Hidden layers learn to assemble edges into loops and combine subcomponents into recognizable digits.',
    exampleZh: '隱藏層學會將邊緣組合成圓圈，再把這些「次級子元件」拼裝成可辨識的數字。'
  },
  relevant: {
    lemma: 'relevant',
    pos: 'adj.',
    phonetic: '/ˈrɛləvənt/',
    level: 'B2 職場討論高頻字',
    meaning: '切題的、有實質關聯的（名詞 relevance，反義 irrelevant 表「無關緊要的」）',
    exampleEn: 'The model learns to keep positive weights on relevant pixels and ignore irrelevant background.',
    exampleZh: '模型會學會在「關鍵相關」的像素上保留正權重，並忽略無關的背景。'
  },
  variant: {
    lemma: 'variant',
    pos: 'n./adj.',
    phonetic: '/ˈvɛriənt/',
    level: 'B2 科學與產品名詞',
    meaning: '變體、衍生型號、變異（源自動詞 vary；軟體或晶片常說 high-memory variant「大記憶體衍生款」）',
    exampleEn: 'There are dozens of subtle variants of the modern transformer architecture in production today.',
    exampleZh: '當今實際應用中有數十種現代 Transformer 架構的「變體」。'
  },
  represent: {
    lemma: 'represent',
    pos: 'v.',
    phonetic: '/ˌrɛprəˈzɛnt/',
    level: 'B2 核心雙棲動詞',
    meaning: '代表、符號化表徵；展現（名詞 representation 在 AI 中特指資料經過編碼後的「語意表徵」）',
    exampleEn: 'High-dimensional vectors can represent semantic concepts inside an embedding space.',
    exampleZh: '高維向量能夠在嵌入空間中「表徵」抽象的語意概念。'
  },
  arbitrary: {
    lemma: 'arbitrary',
    pos: 'adj.',
    phonetic: '/ˈɑrbəˌtrɛri/',
    level: 'C1 科技與邏輯核心字',
    meaning: '任意的、隨意武斷的（數學與程式中常指「非固定、可替換為任意數值或函數」；若評分武斷則貶義）',
    exampleEn: 'Before training begins, the network starts with completely arbitrary random weights.',
    exampleZh: '在開始訓練之前，神經網路最初填入的只是完全「任意設定的」隨機權重。'
  },
  parameter: {
    lemma: 'parameter',
    pos: 'n.',
    phonetic: '/pəˈræmətɚ/',
    level: 'B2 科技與工程必備',
    meaning: '參數（AI 模型中可訓練調整的權重 weights 與偏差值 biases 總稱，注意重音在第二音節 /-ˈræm-/）',
    exampleEn: 'Modern large language models tune billions of parameters to capture subtle linguistic patterns.',
    exampleZh: '現代大型語言模型透過微調數百億個「參數」，來捕捉細膩的語言規律。'
  },
  gradient: {
    lemma: 'gradient',
    pos: 'n.',
    phonetic: '/ˈɡreɪdiənt/',
    level: 'AI 與微積分核心字',
    meaning: '梯度、斜率變化方向（深度學習透過 gradient descent「梯度下降法」找出讓損失函數最小化的調整方向）',
    exampleEn: 'By computing the negative gradient of the cost function, the network learns how to improve step by step.',
    exampleZh: '透過計算成本函數的負「梯度」，神經網路得以學會如何一步步自我優化。'
  },
  calculus: {
    lemma: 'calculus',
    pos: 'n.',
    phonetic: '/ˈkælkjələs/',
    level: 'B2 STEM 學科必備字',
    meaning: '微積分（研究連續變化率與累積量的數學分支，是梯度下降與反向傳播運算的數學根基）',
    exampleEn: 'The chain rule from multivariable calculus makes training deep layered networks mathematically tractable.',
    exampleZh: '來自多變數「微積分」的連鎖律，使得訓練深層神經網路在數學上變得可行。'
  },
  backpropagation: {
    lemma: 'backpropagation',
    pos: 'n.',
    phonetic: '/ˌbækprɑpəˈɡeɪʃən/',
    level: 'AI 核心必學演算法',
    meaning: '反向傳播演算法（從輸出層誤差往回逐層計算每個參數對誤差的責任梯度，以自動學習權重）',
    exampleEn: 'Backpropagation turns a randomly initialized network into an accurate digit recognizer.',
    exampleZh: '「反向傳播」能將一個隨機初始化的網路訓練成精準的手寫數字辨識器。'
  },
  prerequisite: {
    lemma: 'prerequisite',
    pos: 'n.',
    phonetic: '/priˈrɛkwəzət/',
    level: 'C1 學術與職場核心字',
    meaning: '先決條件、必備前提；先修課程（字首 pre-「預先」+ requisite「必要的」，常配 for/to）',
    exampleEn: 'Clear problem definition is an essential prerequisite for writing clean, maintainable code.',
    exampleZh: '清晰的問題定義是撰寫乾淨、易維護程式碼的必備「先決條件」。'
  },
  matrix: {
    lemma: 'matrix',
    pos: 'n.',
    phonetic: '/ˈmeɪtrɪks/',
    level: 'B2 數學與 AI 核心術語',
    meaning: '矩陣（複數為 matrices /ˈmeɪtrəˌsiz/；深度學習將千萬個權重組織為矩陣進行高速平行運算）',
    exampleEn: 'Organizing neural network weights into a matrix allows GPUs to compute millions of products in parallel.',
    exampleZh: '將神經網路權重組織成「矩陣」，能讓 GPU 平行計算數百萬個乘積。'
  },
  abstraction: {
    lemma: 'abstraction',
    pos: 'n.',
    phonetic: '/æbˈstrækʃən/',
    level: 'C1 軟體架構與思維核心',
    meaning: '抽象化、抽象層（將底層複雜細節封裝起來，以更高層次的概念進行思考或系統設計）',
    exampleEn: 'Good software engineering relies on clean layers of abstraction so teams can build at scale.',
    exampleZh: '優秀的軟體工程仰賴清晰的「抽象層」設計，讓團隊得以大規模協作開發。'
  },

  // === Silicon Valley, Compute, Systems & Workplace Mastery ===
  frontier: {
    lemma: 'frontier',
    pos: 'n.',
    phonetic: '/frʌnˈtɪr/',
    level: 'B2 科技與演講高頻',
    meaning: '前沿、新領域、疆界（AI 領域常說 frontier models「最前沿頂尖模型」或 a new frontier「全新疆界」）',
    exampleEn: 'Token generation has opened a new frontier in scientific discovery and industrial automation.',
    exampleZh: '詞元生成技術已為科學探索與工業自動化開闢了全新的「前沿領域」。'
  },
  harness: {
    lemma: 'harness',
    pos: 'v.',
    phonetic: '/ˈhɑrnəs/',
    level: 'C1 演講與科技精準動詞',
    meaning: '善用、駕馭、開發利用（將強大的自然力或新技術轉化為可用動能，比 use 更具掌控力與專業感）',
    exampleEn: 'Researchers are harnessing accelerated computing to simulate climate systems at kilometer resolution.',
    exampleZh: '研究人員正「善用／駕馭」加速運算技術，以公里級的高解析度模擬全球氣候系統。'
  },
  decipher: {
    lemma: 'decipher',
    pos: 'v.',
    phonetic: '/dɪˈsaɪfɚ/',
    level: 'C1 科學與解析高階動詞',
    meaning: '破譯、解讀、解碼（密碼、基因序列或深奧難懂的訊號；字根 cipher 指密碼）',
    exampleEn: 'Foundation models in biology are helping scientists decipher the complex language of proteins and DNA.',
    exampleZh: '生物學領域的基礎模型，正協助科學家「破譯」蛋白質與 DNA 的複雜語言。'
  },
  tirelessly: {
    lemma: 'tirelessly',
    pos: 'adv.',
    phonetic: '/ˈtaɪɚləsli/',
    level: 'B2 演講修辭副詞',
    meaning: '不知疲倦地、孜孜不倦地（形容全天候運作的 AI 代理人或敬業團隊）',
    exampleEn: 'Autonomous AI agents work tirelessly in the background to monitor infrastructure health.',
    exampleZh: '自主 AI 代理人在後台「不知疲倦地」運作，全天候監控基礎設施的健康狀態。'
  },
  navigate: {
    lemma: 'navigate',
    pos: 'v.',
    phonetic: '/ˈnævəˌɡeɪt/',
    level: 'B2 科技與商務雙棲動詞',
    meaning: '導航、穿梭於；妥善應對局勢（不僅指實體導航，在職場中常指「駕馭複雜局勢或組織變革」）',
    exampleEn: 'Embodied robots must navigate dynamic physical environments safely alongside humans.',
    exampleZh: '具身智慧機器人必須能與人類並肩，安全地「穿梭應對」動態的實體環境。'
  },
  simulation: {
    lemma: 'simulation',
    pos: 'n.',
    phonetic: '/ˌsɪmjəˈleɪʃən/',
    level: 'B2 科學與工程核心',
    meaning: '模擬、仿真（動詞 simulate；在電腦中重現物理法則或系統行為，是訓練機器人與氣候預測的核心）',
    exampleEn: 'In virtual simulation, a robot can accumulate ten years of driving experience in a single afternoon.',
    exampleZh: '在虛擬「模擬」環境中，機器人只需一個下午就能累積相當於十年的駕駛經驗。'
  },
  revolutionize: {
    lemma: 'revolutionize',
    pos: 'v.',
    phonetic: '/ˌrɛvəˈluʃəˌnaɪz/',
    level: 'B2 科技趨勢核心動詞',
    meaning: '徹底革新、帶來革命性改變（比 change 或 improve 強烈得多，指顛覆既有工作流程）',
    exampleEn: 'Agentic coding tools are poised to revolutionize how software engineers architect and ship systems.',
    exampleZh: '代理式程式開發工具正準備「徹底革新」軟體工程師設計與交付系統的方式。'
  },
  inflection: {
    lemma: 'inflection',
    pos: 'n.',
    phonetic: '/ɪnˈflɛkʃən/',
    level: 'C1 矽谷科技核心字',
    meaning: '轉折、反曲、語調起伏（科技演講最常搭配 inflection point，指產業成長曲線急遽躍升的關鍵拐點）',
    exampleEn: 'Every decade brings a major platform inflection that reshapes the entire computing industry.',
    exampleZh: '每十年都會迎來一次重大的平台「轉折」，重塑整個運算產業的版圖。'
  },
  architecture: {
    lemma: 'architecture',
    pos: 'n.',
    phonetic: '/ˈɑrkəˌtɛktʃɚ/',
    level: 'B2 科技與系統設計核心',
    meaning: '系統架構、底層架構（原指建築學，科技領域指晶片、軟體或神經網路的結構設計；動詞亦可作 architect）',
    exampleEn: 'A unified system architecture allows GPUs, CPUs, and networking switches to operate as one giant computer.',
    exampleZh: '統一的「系統架構」讓 GPU、CPU 與網路交換器能協同運作為一台巨型電腦。'
  },
  throughput: {
    lemma: 'throughput',
    pos: 'n.',
    phonetic: '/ˈθrupʊt/',
    level: 'C1 系統工程專業字',
    meaning: '吞吐量、單位時間處理量（衡量 AI 推論伺服器每秒能生成多少 tokens 或處理多少資料的核心指標）',
    exampleEn: 'Optimizing memory bandwidth directly increases token generation throughput while lowering cost per query.',
    exampleZh: '最佳化記憶體頻寬能直接提升詞元生成的「吞吐量」，同時降低每次查詢的成本。'
  },
  amortize: {
    lemma: 'amortize',
    pos: 'v.',
    phonetic: '/ˈæmɚˌtaɪz/',
    level: 'C2 財務與工程高階字',
    meaning: '攤銷、分攤成本（指將龐大的初期資本支出分攤到長期的巨量產出中）',
    exampleEn: 'High inference throughput allows data centers to amortize hardware capital costs across billions of tokens.',
    exampleZh: '極高的推論吞吐量，讓資料中心能將硬體資本支出「分攤」到數十億個詞元產出上。'
  },
  autonomous: {
    lemma: 'autonomous',
    pos: 'adj.',
    phonetic: '/ɔˈtɑnəməs/',
    level: 'B2 AI 與機器人核心字',
    meaning: '自主運作的、自動駕駛的（字根 auto-「自己」+ nomos「法則」；名詞為 autonomy「自主性」）',
    exampleEn: 'Autonomous agents can break down high-level goals, invoke tools, and verify their own outputs.',
    exampleZh: '「自主」AI 代理人能將高階目標拆解、呼叫工具，並自行驗證產出結果。'
  },
  inference: {
    lemma: 'inference',
    pos: 'n.',
    phonetic: '/ˈɪnfərəns/',
    level: 'AI 與機器學習核心字',
    meaning: '（AI 模型）推論、推理（指訓練完成的模型實際接收提問並生成答案與詞元的運算階段；動詞為 infer）',
    exampleEn: 'Real-time AI inference requires both massive memory bandwidth and ultra-low latency.',
    exampleZh: '即時 AI「推論」同時需要龐大的記憶體頻寬與極低的延遲。'
  },
  infrastructure: {
    lemma: 'infrastructure',
    pos: 'n.',
    phonetic: '/ˈɪnfrəˌstrʌktʃɚ/',
    level: 'B2 科技與產業必備',
    meaning: '基礎設施、底層基礎建設（字首 infra-「在底下」+ structure「結構」；如 AI infrastructure）',
    exampleEn: 'Cloud providers are investing hundreds of billions of dollars into next-generation AI infrastructure.',
    exampleZh: '雲端服務商正投入數千億美元建置下一代 AI「基礎設施」。'
  },
  accelerate: {
    lemma: 'accelerate',
    pos: 'v.',
    phonetic: '/ækˈsɛləˌreɪt/',
    level: 'B2 科技與商務核心動詞',
    meaning: '加速、促進（衍生詞 accelerated computing「加速運算」指以 GPU 協同 CPU 進行大規模平行運算）',
    exampleEn: 'Accelerated computing has dramatically reduced the time needed to train foundation models.',
    exampleZh: '「加速」運算大幅縮短了訓練基礎模型所需的時間。'
  },
  neuron: {
    lemma: 'neuron',
    pos: 'n.',
    phonetic: '/ˈnʊrɑn/',
    level: 'B2 神經科學與深度學習',
    meaning: '神經元（神經網路的基本運算單元，負責接收上一層輸入、加權求和並透過激活函數輸出訊號）',
    exampleEn: 'In a simple neural network, each neuron holds an activation number between zero and one.',
    exampleZh: '在簡單的神經網路中，每個「神經元」都保有一個介於 0 到 1 之間的激活數值。'
  },
  intelligence: {
    lemma: 'intelligence',
    pos: 'n.',
    phonetic: '/ɪnˈtɛlədʒəns/',
    level: 'B2 核心科技與認知名詞',
    meaning: '智慧、智能（科技語境指 Artificial Intelligence「人工智慧」或數位智能，而非單指軍事情報）',
    exampleEn: 'Modern AI factories transform electricity and data into digital intelligence at scale.',
    exampleZh: '現代 AI 工廠將電力與資料大規模轉化為數位「智能」。'
  },
  integrate: {
    lemma: 'integrate',
    pos: 'v.',
    phonetic: '/ˈɪntəˌɡreɪt/',
    level: 'B2 工程與商務高頻動詞',
    meaning: '整合、融入（常搭配 integrate A into/with B，將不同軟硬體無縫結合成整體；名詞 integration）',
    exampleEn: 'We integrated the new reasoning model directly into our developer workflow.',
    exampleZh: '我們將新的推理模型直接「整合」進開發者的工作流程中。'
  },
  foundation: {
    lemma: 'foundation',
    pos: 'n.',
    phonetic: '/faʊnˈdeɪʃən/',
    level: 'B2 學術與 AI 核心字',
    meaning: '基礎、根基；基金會（AI 領域常說 foundation models「基礎大模型」，指可微調應用於萬物的底層模型）',
    exampleEn: 'Linear algebra provides the mathematical foundation for all modern machine learning.',
    exampleZh: '線性代數為所有現代機器學習提供了數學「基礎」。'
  },
  algorithm: {
    lemma: 'algorithm',
    pos: 'n.',
    phonetic: '/ˈælɡəˌrɪðəm/',
    level: 'B2 資訊科學必備字',
    meaning: '演算法（電腦解決特定問題或執行運算的明確邏輯步驟；形容詞 algorithmic）',
    exampleEn: 'Backpropagation is the core algorithm for computing how a neural network should adjust its weights.',
    exampleZh: '反向傳播是計算神經網路應如何調整權重的核心「演算法」。'
  },
  capability: {
    lemma: 'capability',
    pos: 'n.',
    phonetic: '/ˌkeɪpəˈbɪləti/',
    level: 'B2 職場與產品高頻字',
    meaning: '能力、功能特性（常用複數 capabilities 指系統、產品或模型所具備的進階實力）',
    exampleEn: 'Multimodal reasoning capabilities allow the model to understand audio, video, and code simultaneously.',
    exampleZh: '多模態推理「能力」讓模型能同時理解音訊、影片與程式碼。'
  },
  enterprise: {
    lemma: 'enterprise',
    pos: 'n.',
    phonetic: '/ˈɛntɚˌpraɪz/',
    level: 'B2 商務與外商核心字',
    meaning: '大型企業、企業級應用（外商常說 enterprise software「企業級軟體」，強調高安全性與大規模部署）',
    exampleEn: 'Every global enterprise is now building custom AI agents tailored to its own domain data.',
    exampleZh: '每家全球大型「企業」如今都在打造專屬自身領域資料的客製化 AI 代理人。'
  },
  generative: {
    lemma: 'generative',
    pos: 'adj.',
    phonetic: '/ˈdʒɛnəˌreɪtɪv/',
    level: 'B2 當代科技核心字',
    meaning: '生成式的、具創造產出能力的（源自動詞 generate；如 generative AI「生成式 AI」）',
    exampleEn: 'Generative AI has shifted computing from retrieving pre-recorded files to generating answers on the fly.',
    exampleZh: '「生成式」AI 已將運算模式從檢索預存檔案，轉變為即時生成解答。'
  },
  generate: {
    lemma: 'generate',
    pos: 'v.',
    phonetic: '/ˈdʒɛnəˌreɪt/',
    level: 'B2 高頻核心動詞',
    meaning: '生成、產出；創造營收或電力（如 generate tokens 生成詞元、generate revenue 創造營收）',
    exampleEn: 'New inference servers generate tens of thousands of reasoning tokens per second.',
    exampleZh: '新款推論伺服器每秒能「生成」數萬個推理詞元。'
  },
  ultimately: {
    lemma: 'ultimately',
    pos: 'adv.',
    phonetic: '/ˈʌltəmətli/',
    level: 'B2 演講邏輯收斂副詞',
    meaning: '歸根結底、最終（演講者在鋪陳多個論點後，用來引出最根本核心結論的收斂副詞）',
    exampleEn: 'Ultimately, the quality of your questions determines the quality of your learning.',
    exampleZh: '「歸根結底」，你提問的品質決定了你學習的品質。'
  },
  supercomputer: {
    lemma: 'supercomputer',
    pos: 'n.',
    phonetic: '/ˈsupɚkəmˌpjutɚ/',
    level: 'B2 科技與硬體核心字',
    meaning: '超級電腦（由數千至數萬顆高速互連晶片組成、具備極致平行算力的運算叢集）',
    exampleEn: 'An entire AI data center now functions as a single giant AI supercomputer.',
    exampleZh: '整座 AI 資料中心如今就像一台單一的巨型 AI「超級電腦」般運作。'
  },
  partnership: {
    lemma: 'partnership',
    pos: 'n.',
    phonetic: '/ˈpɑrtnɚˌʃɪp/',
    level: 'B2 商務合作核心字',
    meaning: '夥伴關係、策略合作（常配 form/announce a strategic partnership with「與⋯建立策略夥伴關係」）',
    exampleEn: 'We announced a deep engineering partnership to bring accelerated computing to telecommunications.',
    exampleZh: '我們宣布了一項深度工程「合作夥伴關係」，將加速運算導入電信產業。'
  },
  essentially: {
    lemma: 'essentially',
    pos: 'adv.',
    phonetic: '/ɪˈsɛnʃəli/',
    level: 'B2 演講解釋高頻副詞',
    meaning: '本質上、說穿了就是（演講者將複雜技術概念化繁為簡、一針見血總結本質時的必備詞）',
    exampleEn: 'A neural network is essentially a mathematical function that maps inputs to predictions.',
    exampleZh: '神經網路「本質上」就是一個將輸入映射到預測結果的數學函數。'
  },
  enormous: {
    lemma: 'enormous',
    pos: 'adj.',
    phonetic: '/ɪˈnɔrməs/',
    level: 'B2 強勢形容詞',
    meaning: '極為龐大的、巨量的（語氣比 big 強烈許多，常修飾 enormous amount of data / potential）',
    exampleEn: 'Training frontier models requires an enormous amount of compute and clean data.',
    exampleZh: '訓練最前沿的模型需要「極為龐大」的算力與乾淨資料。'
  },
  efficiency: {
    lemma: 'efficiency',
    pos: 'n.',
    phonetic: '/ɪˈfɪʃənsi/',
    level: 'B2 工程與商務必備字',
    meaning: '效率、效能（常見搭配：energy efficiency 能源效率、operational efficiency 營運效率）',
    exampleEn: 'Co-designing chips and software together delivers a tenfold leap in energy efficiency.',
    exampleZh: '將晶片與軟體協同設計，能帶來十倍的能源「效率」躍升。'
  },
  confidential: {
    lemma: 'confidential',
    pos: 'adj.',
    phonetic: '/ˌkɑnfəˈdɛnʃəl/',
    level: 'B2 商務資安核心字',
    meaning: '機密的、保密的（常見搭配：confidential computing 機密運算、strictly confidential 絕對機密）',
    exampleEn: 'Confidential computing ensures that sensitive enterprise data remains encrypted even during processing.',
    exampleZh: '「機密」運算確保敏感的企業資料即使在運算處理過程中也維持加密狀態。'
  },
  incredible: {
    lemma: 'incredible',
    pos: 'adj.',
    phonetic: '/ɪnˈkrɛdəbəl/',
    level: 'B2 演講高頻讚嘆詞',
    meaning: '驚人的、不可思議的（字根 cred「相信」；副詞 incredibly 極常用於修飾形容詞表「極度地」）',
    exampleEn: 'The open-source community has built an incredible ecosystem of developer tools.',
    exampleZh: '開源社群已經建立起一個「令人驚嘆」的開發者工具生態系。'
  },
  latency: {
    lemma: 'latency',
    pos: 'n.',
    phonetic: '/ˈleɪtənsi/',
    level: 'C1 系統工程必備術語',
    meaning: '延遲時間、反應時間（從發出請求到收到回應所需的毫秒數；常說 low latency「低延遲」）',
    exampleEn: 'Reducing network latency is critical for real-time voice interaction with AI assistants.',
    exampleZh: '降低網路「延遲」對於與 AI 助理進行即時語音互動至關重要。'
  },
  bandwidth: {
    lemma: 'bandwidth',
    pos: 'n.',
    phonetic: '/ˈbændˌwɪdθ/',
    level: 'B2 科技與職場雙棲字',
    meaning: '頻寬；個人心力餘裕（除記憶體網路頻寬外，口語 I don\'t have the bandwidth 意為「這週分身乏術」）',
    exampleEn: 'High-bandwidth memory is essential for feeding massive parameters into the processor quickly.',
    exampleZh: '高「頻寬」記憶體對於將龐大參數快速餵入處理器至關重要。'
  },
  ecosystem: {
    lemma: 'ecosystem',
    pos: 'n.',
    phonetic: '/ˈikoʊˌsɪstəm/',
    level: 'B2 商務與科技高頻字',
    meaning: '生態系、產業生態圈（指硬體、軟體、開發者與合作夥伴相互依存共榮的完整體系）',
    exampleEn: 'A thriving developer ecosystem is the strongest moat any computing platform can build.',
    exampleZh: '蓬勃發展的開發者「生態系」是任何運算平台能建立的最強護城河。'
  },
  perspective: {
    lemma: 'perspective',
    pos: 'n.',
    phonetic: '/pɚˈspɛktɪv/',
    level: 'B2 思辨與溝通必備',
    meaning: '觀點、視角、洞察高度（片語：from my perspective 從我的角度、put things in perspective 看清全貌）',
    exampleEn: 'Looking at the problem from a systems perspective revealed a much simpler solution.',
    exampleZh: '從系統整體的「視角」檢視問題，揭示了一個簡單得多的解決方案。'
  },
  fundamental: {
    lemma: 'fundamental',
    pos: 'adj.',
    phonetic: '/ˌfʌndəˈmɛntəl/',
    level: 'B2 學術與演講核心字',
    meaning: '根本的、最基礎核心的（副詞 fundamentally 常表「從根本上徹底地」）',
    exampleEn: 'We are witnessing a fundamental shift in how software is written and executed.',
    exampleZh: '我們正在見證軟體撰寫與執行方式的一場「根本性」轉變。'
  },
  sovereign: {
    lemma: 'sovereign',
    pos: 'adj./n.',
    phonetic: '/ˈsɑvrən/',
    level: 'C1 地緣科技高頻字',
    meaning: '主權獨立的、自主掌控的（近年科技業熱詞 sovereign AI 即指各國自主掌握的 AI 算力與模型）',
    exampleEn: 'Countries are investing in sovereign cloud regions to protect sensitive public datasets.',
    exampleZh: '各國正投資建設「主權」雲端區域，以保護機敏的公共資料集。'
  },
  trajectory: {
    lemma: 'trajectory',
    pos: 'n.',
    phonetic: '/trəˈdʒɛktəri/',
    level: 'C1 戰略與物理高階字',
    meaning: '發展軌跡、彈道趨勢曲線（形容公司成長動線、產業演進或職涯長期走向）',
    exampleEn: 'AI reasoning models are on an exponential performance trajectory.',
    exampleZh: 'AI 推理模型正處於指數級的效能成長「軌跡」上。'
  },
  exponential: {
    lemma: 'exponential',
    pos: 'adj.',
    phonetic: '/ˌɛkspəˈnɛnʃəl/',
    level: 'B2 科技與成長核心字',
    meaning: '指數級躍升的、成倍暴增的（副詞 exponentially 演講常用來形容算力與需求倍增）',
    exampleEn: 'The demand for inference compute is growing exponentially as agents verify every step.',
    exampleZh: '隨著 AI 代理人逐步驗證推理，對推論算力的需求正呈現「指數級」成長。'
  },
  unprecedented: {
    lemma: 'unprecedented',
    pos: 'adj.',
    phonetic: '/ʌnˈprɛsəˌdɛntəd/',
    level: 'B2 演講與財報關鍵字',
    meaning: '史無前例的、前所未見的（字首 un- + precedent「先例」+ -ed，極常用來形容當代技術突破）',
    exampleEn: 'Data centers are expanding at an unprecedented scale to generate digital tokens.',
    exampleZh: '資料中心正以「史無前例」的規模擴建，以大規模生產數位詞元。'
  },
  orchestrate: {
    lemma: 'orchestrate',
    pos: 'v.',
    phonetic: '/ˈɔrkəˌstreɪt/',
    level: 'C1 系統架構高階動詞',
    meaning: '統籌調度、精妙編排（原指替管弦樂團編曲指揮，雲端與多代理系統指精準調度各服務協同運作）',
    exampleEn: 'An agent coordinator orchestrates multiple specialized tools and verifies the final output.',
    exampleZh: '代理協調器負責「統籌調度」多項專業工具，並驗證最終產出。'
  },
  deploy: {
    lemma: 'deploy',
    pos: 'v.',
    phonetic: '/dɪˈplɔɪ/',
    level: 'B2 軟體與企業必備字',
    meaning: '部署上線、調派運用（從研發進入正式生產環境；名詞為 deployment）',
    exampleEn: 'Every enterprise wants to deploy reasoning agents safely on top of private internal databases.',
    exampleZh: '每家企業都希望在內部私有資料庫之上安全「部署」推理代理人。'
  },
  deployment: {
    lemma: 'deployment',
    pos: 'n.',
    phonetic: '/dɪˈplɔɪmənt/',
    level: 'B2 工程交付核心字',
    meaning: '正式部署、上線佈署（常見搭配 continuous deployment「持續部署」、production deployment「正式上線」）',
    exampleEn: 'Automated integration testing drastically lowers the risk of every production deployment.',
    exampleZh: '自動化整合測試能大幅降低每次正式「部署上線」的風險。'
  },
  bottleneck: {
    lemma: 'bottleneck',
    pos: 'n./v.',
    phonetic: '/ˈbɑtəlˌnɛk/',
    level: 'B2 系統與管理核心詞',
    meaning: '瓶頸、卡關之處（指整條管線或工作流程中最慢、限制整體產能的那個狹窄環節）',
    exampleEn: 'Memory bandwidth—not raw math FLOPS—has become the primary bottleneck in LLM serving.',
    exampleZh: '記憶體頻寬——而非純粹算力——已成為大型語言模型服務的主要「瓶頸」。'
  },
  compute: {
    lemma: 'compute',
    pos: 'n./v.',
    phonetic: '/kəmˈpjut/',
    level: 'B2 AI 算力核心字',
    meaning: '算力／運算資源；計算推算（當代科技圈常直接將 compute 作不可數名詞用，如 inference compute）',
    exampleEn: 'Test-time scaling trades extra inference compute for dramatically higher accuracy on hard problems.',
    exampleZh: '測試期擴展是以額外推論「算力」換取高難度問題上大幅提升的準確率。'
  },
  reasoning: {
    lemma: 'reasoning',
    pos: 'n.',
    phonetic: '/ˈrizənɪŋ/',
    level: 'B2 AI 與邏輯必備字',
    meaning: '邏輯推理能力、思辨過程（如 chain-of-thought reasoning「思維鏈推理」與 reasoning models）',
    exampleEn: 'Multi-step reasoning allows AI models to check assumptions and plan ahead before answering.',
    exampleZh: '多步驟「推理」讓 AI 模型能在回答前先驗證假設並規畫步驟。'
  },
  paradigm: {
    lemma: 'paradigm',
    pos: 'n.',
    phonetic: '/ˈpɛrəˌdaɪm/',
    level: 'C1 戰略與科學詞',
    meaning: '典範、主流運作模式（指一個時代共同遵循的思維與技術架構；注意 g 不發音）',
    exampleEn: 'Accelerated computing introduced an entirely new programming paradigm to data centers.',
    exampleZh: '加速運算為資料中心導入了截然不同的全新運算「典範」。'
  },
  collaborate: {
    lemma: 'collaborate',
    pos: 'v.',
    phonetic: '/kəˈlæbəˌreɪt/',
    level: 'B2 外商協作必備字',
    meaning: '跨界協作、協力合作（col-「共同」+ labor「勞動」；常搭配 collaborate with / across teams）',
    exampleEn: 'Engineers and biologists collaborate closely inside modern digital discovery labs.',
    exampleZh: '工程師與生物學家在現代數位研發實驗室裡緊密「協作」。'
  },
  breakthrough: {
    lemma: 'breakthrough',
    pos: 'n.',
    phonetic: '/ˈbreɪkˌθru/',
    level: 'B2 科技新聞高頻字',
    meaning: '重大突破、跨時代關鍵進展（形容長久僵局終於被打破的重要成果）',
    exampleEn: 'Transformer attention mechanisms sparked a decade of breakthroughs in machine intelligence.',
    exampleZh: 'Transformer 注意力機制引爆了機器智慧長達十年的「重大突破」。'
  },
  synthetic: {
    lemma: 'synthetic',
    pos: 'adj.',
    phonetic: '/sɪnˈθɛtɪk/',
    level: 'C1 AI 資料與化學必備',
    meaning: '人工合成的、模擬產出的（如 synthetic data「合成訓練資料」用來補強稀缺真實場景）',
    exampleEn: 'Physics-accurate simulators generate vast synthetic datasets to train warehouse robots.',
    exampleZh: '精準物理模擬器能產生海量「合成」資料集來訓練倉儲機器人。'
  },
  monolithic: {
    lemma: 'monolithic',
    pos: 'adj.',
    phonetic: '/ˌmɑnəˈlɪθɪk/',
    level: 'C1 軟體與晶片架構詞',
    meaning: '單一大塊結構的、巨石式緊密耦合的（monolith 意指整塊巨石；對比 modular「模組化的」）',
    exampleEn: 'Breaking monolithic services into clean modules makes scaling individual components much easier.',
    exampleZh: '將「單體巨石式」服務拆解為清晰模組，能讓個別元件擴展變得容易許多。'
  },
  interconnect: {
    lemma: 'interconnect',
    pos: 'n./v.',
    phonetic: '/ˌɪntɚkəˈnɛkt/',
    level: 'C1 硬體系統專有名詞',
    meaning: '高速互連通道；彼此串連（決定多顆 GPU 是否能合作訓練超大模型而不等待網路傳遞）',
    exampleEn: 'High-speed optical interconnects bind hundreds of chips into one coherent memory fabric.',
    exampleZh: '高速光學「互連通道」將數百顆晶片串聯成一體化的記憶體架構。'
  },
  forge: {
    lemma: 'forge',
    pos: 'v.',
    phonetic: '/fɔrdʒ/',
    level: 'C1 修辭與商務動詞',
    meaning: '打造鍛造、苦心建立（夥伴關係、文化或新道路，比 build 更有長期淬鍊的分量）',
    exampleEn: 'Leading universities and tech labs forged deep research alliances over the past decade.',
    exampleZh: '頂尖大學與科技實驗室在過去十年「鍛造建立」了深厚的研發聯盟。'
  },
  bountiful: {
    lemma: 'bountiful',
    pos: 'adj.',
    phonetic: '/ˈbaʊntɪfəl/',
    level: 'C1 文雅豐富形容詞',
    meaning: '豐饒充沛的、大豐收的（如 a bountiful harvest，常用於演講描述 AI 賦能農業或成果豐碩）',
    exampleEn: 'Precision soil monitoring helps farmers secure a bountiful harvest using far less water.',
    exampleZh: '精準土壤監測能協助農民以更少的水資源換取「豐碩的」收成。'
  },
  embodied: {
    lemma: 'embodied',
    pos: 'adj.',
    phonetic: '/ɪmˈbɑdid/',
    level: 'C1 前沿 AI 術語',
    meaning: '具身化的、擁有實體載具的（embodied AI 指將智慧賦予機器人、無人機等能在三維空間行動的實體）',
    exampleEn: 'Embodied intelligence learns directly from physical interaction with gravity, friction, and objects.',
    exampleZh: '「具身化」智慧能直接從與重力、摩擦力及物體的實體互動中學習。'
  },
  ubiquitous: {
    lemma: 'ubiquitous',
    pos: 'adj.',
    phonetic: '/juˈbɪkwətəs/',
    level: 'C2 進階產業觀察字',
    meaning: '無所不在的、已全面普及的（形容像電力或智慧型手機一樣深入每個角落）',
    exampleEn: 'High-accuracy voice transcription has become ubiquitous across video conferencing platforms.',
    exampleZh: '高準確率語音轉錄在各個視訊會議平台中已變得「無所不在」。'
  },
  commodity: {
    lemma: 'commodity',
    pos: 'n.',
    phonetic: '/kəˈmɑdəti/',
    level: 'B2 商務經濟核心字',
    meaning: '大宗標準商品（指缺乏差異化、價格由市場決定的基礎資源，如 tokens becoming a digital commodity）',
    exampleEn: 'When basic compute turns into an affordable commodity, application creativity explodes.',
    exampleZh: '當基礎算力成為平價易得的「大宗商品」，應用端的創造力就會全面爆發。'
  },
  momentum: {
    lemma: 'momentum',
    pos: 'n.',
    phonetic: '/moʊˈmɛntəm/',
    level: 'B2 職場與物理常用字',
    meaning: '動能、發展氣勢、推進力（常見搭配：gain / build momentum 累積動能、keep the momentum 延續氣勢）',
    exampleEn: 'Shipping small, weekly wins keeps team momentum strong throughout a demanding quarter.',
    exampleZh: '每週交付具體的小成果，能讓團隊在充滿挑戰的一季中維持強勁「推進動能」。'
  },
  sustainable: {
    lemma: 'sustainable',
    pos: 'adj.',
    phonetic: '/səˈsteɪnəbəl/',
    level: 'B2 商務 ESG 與建築核心',
    meaning: '永續的、能長期維持負擔得起的（如 sustainable energy 永續能源、sustainable pace 永續工作節奏）',
    exampleEn: 'Improving performance per watt is essential for sustainable global AI expansion.',
    exampleZh: '提升每瓦運算效能對於全球 AI 的「永續」擴張至關重要。'
  },
  resilient: {
    lemma: 'resilient',
    pos: 'adj.',
    phonetic: '/rɪˈzɪljənt/',
    level: 'C1 系統架構與個人心態核心',
    meaning: '有韌性的、遭遇打擊後能迅速恢復的（工程指系統故障自動復原能力；名詞 resilience）',
    exampleEn: 'Resilient distributed systems gracefully recover when an individual worker node drops offline.',
    exampleZh: '具備「高韌性」的分散式系統，在單一運算節點離線時仍能從容復原。'
  },
  versatile: {
    lemma: 'versatile',
    pos: 'adj.',
    phonetic: '/ˈvɝsətəl/',
    level: 'C1 職場與產品高讚譽字',
    meaning: '多才多藝的、用途廣泛靈活的（可形容語言、工具或跨領域人才；名詞 versatility）',
    exampleEn: 'Python became ubiquitous in AI partly because it is a remarkably versatile glue language.',
    exampleZh: 'Python 在 AI 領域普及的原因之一，在於它是極為「靈活多用途」的膠水語言。'
  },
  versatility: {
    lemma: 'versatility',
    pos: 'n.',
    phonetic: '/ˌvɝsəˈtɪləti/',
    level: 'C1 抽象名詞',
    meaning: '多功能性、適應多變場景的靈活度（衍生自 versatile）',
    exampleEn: 'The versatility of transformer blocks enabled unified models for text, audio, and vision.',
    exampleZh: 'Transformer 模組的「多功能適應性」，使統一處理文字、音訊與視覺的模型成為可能。'
  },
  ambiguous: {
    lemma: 'ambiguous',
    pos: 'adj.',
    phonetic: '/æmˈbɪɡjuəs/',
    level: 'C1 溝通與需求定義必備字',
    meaning: '模稜兩可的、定義含糊不清的（字根 ambi-「兩者皆可」，形容容易引發誤解的需求或指示）',
    exampleEn: 'Senior engineers excel at turning ambiguous product goals into crisp technical specifications.',
    exampleZh: '資深工程師擅長將「模糊不清」的產品目標轉化為明確的技術規格。'
  },
  pragmatic: {
    lemma: 'pragmatic',
    pos: 'adj.',
    phonetic: '/præɡˈmætɪk/',
    level: 'C1 外商職場黃金評價字',
    meaning: '務實的、講求實效的（不追求不切實際的完美理論，專注於解決眼下真問題的實戰心態）',
    exampleEn: 'Take a pragmatic approach: ship the simplest reliable architecture first and iterate from real traffic.',
    exampleZh: '採取「務實的」做法：先推出最精簡可靠的架構，再根據真實流量逐步迭代。'
  },
  meticulous: {
    lemma: 'meticulous',
    pos: 'adj.',
    phonetic: '/məˈtɪkjələs/',
    level: 'C1 職場稱讚高階字',
    meaning: '一絲不苟的、極為細心周密的（比 careful 更顯專業工匠精神）',
    exampleEn: 'Meticulous verification of edge cases before deployment prevented every silent data mismatch.',
    exampleZh: '部署前對邊緣情況「一絲不苟的」驗證，成功杜絕了所有隱蔽的資料錯位。'
  },
  catalyze: {
    lemma: 'catalyze',
    pos: 'v.',
    phonetic: '/ˈkætəˌlaɪz/',
    level: 'C1 商務創新動詞',
    meaning: '催化、大幅加速促使⋯發生（名詞 catalyst 表引發劇變的「催化劑／推手」）',
    exampleEn: 'Open access to pretrained weights helped catalyze an entire wave of startup applications.',
    exampleZh: '公開預訓練權重協助「催化」了一整波新創應用浪潮的誕生。'
  },
  catalyst: {
    lemma: 'catalyst',
    pos: 'n.',
    phonetic: '/ˈkætəlɪst/',
    level: 'C1 商務與化學共用字',
    meaning: '催化劑、重大推手與契機（指迅速促成變革的關鍵因素）',
    exampleEn: 'Every major industry disruption needs a clear technological catalyst paired with a pressing pain point.',
    exampleZh: '每次重大的產業變革，都需要明確的技術「催化劑」配上迫切痛點。'
  },
  leverage: {
    lemma: 'leverage',
    pos: 'v./n.',
    phonetic: '/ˈlɛvrɪdʒ/',
    level: 'B2 外商必備超高頻詞',
    meaning: '善加運用（現有優勢創造槓桿效應）；槓桿力（開外商會議常說 leverage existing tools 取代 use）',
    exampleEn: 'Our team leveraged pre-computed embeddings to deliver instant answers at zero extra API cost.',
    exampleZh: '我們團隊「借力善用」預先算好的向量嵌入，在不增加 API 成本下提供即時解答。'
  },
  mitigate: {
    lemma: 'mitigate',
    pos: 'v.',
    phonetic: '/ˈmɪtəˌɡeɪt/',
    level: 'C1 風險管理核心動詞',
    meaning: '減緩、減輕（風險或負面衝擊；比 reduce 更常搭配 risk / latency spike / outage）',
    exampleEn: 'Adding a progressive clip window cleanly mitigated token quota failures on hour-long keynotes.',
    exampleZh: '加入分段視窗擷取機制，乾淨地「緩解」了一小時長演講常遭遇的額度上限問題。'
  },
  optimize: {
    lemma: 'optimize',
    pos: 'v.',
    phonetic: '/ˈɑptəˌmaɪz/',
    level: 'B2 工程與營運必備字',
    meaning: '最佳化、優化調校（名詞 optimization，指在既有限制下把效能或體驗調校至最理想狀態）',
    exampleEn: 'Do not prematurely optimize minor paths until profiling proves where the real bottleneck lives.',
    exampleZh: '在效能剖析證實真正瓶頸所在之前，不要過早對次要路徑進行「最佳化」。'
  },
  scalable: {
    lemma: 'scalable',
    pos: 'adj.',
    phonetic: '/ˈskeɪləbəl/',
    level: 'B2 系統設計必考字',
    meaning: '可擴展的、具備規模化彈性的（能隨著用戶或資料量暴增十倍而平順承載而不崩潰；名詞 scalability）',
    exampleEn: 'Storing full lessons externally keeps the frontend bundle lean and infinitely scalable.',
    exampleZh: '將完整課程資料存放於外部快取，讓前端程式碼維持輕巧並具備高度「可擴展性」。'
  },
  streamline: {
    lemma: 'streamline',
    pos: 'v.',
    phonetic: '/ˈstrimˌlaɪn/',
    level: 'C1 流程改造高頻動詞',
    meaning: '精簡流暢化（消除繁瑣步驟、像流線形一樣順暢運作）',
    exampleEn: 'Putting secondary sync settings inside a compact popover streamlined the video player chrome.',
    exampleZh: '將次要的時間微調放進精巧彈出面板，讓播放器介面的操作感更加「流暢精簡」。'
  },
  articulate: {
    lemma: 'articulate',
    pos: 'v./adj.',
    phonetic: '/ɑrˈtɪkjələt/',
    level: 'C1 溝通與面試核心字',
    meaning: '清楚條理地表達觀點；口齒伶俐且表達清晰的（外商評鑑高階人才最看重 articulate your thinking）',
    exampleEn: 'Strong candidates concisely articulate why they chose one architectural trade-off over another.',
    exampleZh: '優秀的面試者能簡潔清晰地「闡述」為何他們選擇某一架構權衡而非另一種。'
  },
  nuance: {
    lemma: 'nuance',
    pos: 'n.',
    phonetic: '/ˈnuɑns/',
    level: 'C1 語言與思辨精髓字',
    meaning: '細微語感差異、微妙之處（如一個英文片語和另一個看似同義字在職場禮貌度上的差別）',
    exampleEn: 'A great English tutor teaches not just definitions, but the spoken nuance behind every phrase.',
    exampleZh: '優秀的英文家教教的不只是字義，更是每個片語背後的母語「細微語感」。'
  },
  empirical: {
    lemma: 'empirical',
    pos: 'adj.',
    phonetic: '/ɛmˈpɪrɪkəl/',
    level: 'C1 科學實證字彙',
    meaning: '基於實證觀察與實驗數據的（而非純靠空想推論的；如 empirical evidence 實證證據）',
    exampleEn: 'Always trust empirical profiling measurements over guesses when debugging slow renders.',
    exampleZh: '排查渲染緩慢時，永遠要相信「實證」量測數據，而非憑感覺猜測。'
  },
  coherent: {
    lemma: 'coherent',
    pos: 'adj.',
    phonetic: '/koʊˈhɪrənt/',
    level: 'C1 寫作與簡報核心字',
    meaning: '邏輯連貫的、條理分明前後一致的（反義 incoherent「語無倫次的」）',
    exampleEn: 'Clean subtitle chunking turns fragmented captions into coherent, readable sentences.',
    exampleZh: '精準的字幕斷句能將支離破碎的片段轉化為「連貫好讀」的完整句子。'
  },
  compelling: {
    lemma: 'compelling',
    pos: 'adj.',
    phonetic: '/kəmˈpɛlɪŋ/',
    level: 'B2 商務簡報必備形容詞',
    meaning: '極具說服力的、扣人心弦令人難以抗拒的（如 a compelling case / a compelling story）',
    exampleEn: 'Combining real speeches with instant word lookups makes a compelling case for contextual learning.',
    exampleZh: '將真實演講與即時點字查詞結合，為情境式學習提供了「極具說服力」的體驗。'
  },
  inevitable: {
    lemma: 'inevitable',
    pos: 'adj.',
    phonetic: '/ɪnˈɛvətəbəl/',
    level: 'B2 高頻強勢形容詞',
    meaning: '無可避免的、必然發生的（副詞 inevitably 常置於句中表「勢必會⋯」）',
    exampleEn: 'As models shrink in cost, multimodal AI tutors are becoming an inevitable part of everyday study.',
    exampleZh: '隨著模型成本下降，多模態 AI 家教正成為日常學習「無可避免」的趨勢。'
  },
  benchmark: {
    lemma: 'benchmark',
    pos: 'n./v.',
    phonetic: '/ˈbɛntʃˌmɑrk/',
    level: 'B2 科技與產業標準字',
    meaning: '基準指標、評測基準測試；作為標竿量測（業界用來公平比較不同模型或晶片速度的標準測試）',
    exampleEn: 'Every release must pass strict accuracy and throughput benchmarks before reaching production.',
    exampleZh: '每個版本在進入正式環境前，都必須通過嚴格的準確率與吞吐「基準測試」。'
  },
  repercussion: {
    lemma: 'repercussion',
    pos: 'n.',
    phonetic: '/ˌripɚˈkʌʃən/',
    level: 'C2 進階後果名詞',
    meaning: '間接引發的深遠後續影響／反彈後果（通常用複數 repercussions，比 result 更強調負面餘波）',
    exampleEn: 'Skipping early schema validation often carries painful downstream repercussions.',
    exampleZh: '略過早期結構驗證，往往會帶來棘手的下游「連鎖後果」。'
  },
  scrutiny: {
    lemma: 'scrutiny',
    pos: 'n.',
    phonetic: '/ˈskrutəni/',
    level: 'C1 媒體與品管高階字',
    meaning: '嚴格徹底的檢視、審慎把關（名詞對應動詞 scrutinize「仔細端詳審查」）',
    exampleEn: 'Production translations undergo automated scrutiny to catch stray prefixes or mismatched keywords.',
    exampleZh: '正式上線的翻譯會經過自動化「嚴格審查」，以攔截錯字或未對齊的單字。'
  },
  tenacious: {
    lemma: 'tenacious',
    pos: 'adj.',
    phonetic: '/təˈneɪʃəs/',
    level: 'C1 人物特質高階字',
    meaning: '堅韌執著、抓緊目標絕不鬆手的（名詞 tenacity「百折不撓的毅力」）',
    exampleEn: 'Be tenacious about solving root causes rather than patching surface symptoms.',
    exampleZh: '對挖掘問題根本原因要保持「堅韌執著」，別只是修補表面症狀。'
  },
  vulnerability: {
    lemma: 'vulnerability',
    pos: 'n.',
    phonetic: '/ˌvʌlnərəˈbɪləti/',
    level: 'B2 資安與人文雙棲字',
    meaning: '脆弱之處、系統安全漏洞（形容詞 vulnerable「容易受傷害／攻擊的」）',
    exampleEn: 'Honest leaders build trust by showing human vulnerability alongside strategic clarity.',
    exampleZh: '真誠的領導者在展現策略清晰度的同時，也會透過適度顯露「真實脆弱面」來建立信任。'
  },
  transformative: {
    lemma: 'transformative',
    pos: 'adj.',
    phonetic: '/trænsˈfɔrmətɪv/',
    level: 'C1 趨勢形容詞',
    meaning: '帶來徹底蛻變的、具變革性力量的（動詞 transform + -ative）',
    exampleEn: 'Direct speech-to-text alignment proved transformative for self-paced language learners.',
    exampleZh: '精準的語音與字幕對齊對自主語言學習者產生了「徹底蛻變式」的幫助。'
  },
  pioneer: {
    lemma: 'pioneer',
    pos: 'n./v.',
    phonetic: '/ˌpaɪəˈnɪr/',
    level: 'B2 創新與歷史核心字',
    meaning: '開拓先驅者；率先開創（動詞表比其他人更早探索未知技術或市場）',
    exampleEn: 'Grace Hopper helped pioneer the concept of machine-independent programming languages.',
    exampleZh: '葛麗絲·霍普率先「開創」了與硬體無關的程式語言概念。'
  },
  manifest: {
    lemma: 'manifest',
    pos: 'v./adj.',
    phonetic: '/ˈmænəˌfɛst/',
    level: 'C1 進階正式字',
    meaning: '顯現、表露出來；明顯的（技術除錯說 bugs often manifest only under heavy load）',
    exampleEn: 'Timestamp drift often manifests slowly after a few minutes unless each window anchors cleanly.',
    exampleZh: '時間軸飄移往往會在播放幾分鐘後才逐漸「顯現」出來，除非每個視窗都精準校準。'
  },
  cultivate: {
    lemma: 'cultivate',
    pos: 'v.',
    phonetic: '/ˈkʌltəˌveɪt/',
    level: 'C1 個人成長與經營字',
    meaning: '培養、悉心耕耘（技能、習慣、好奇心或人脈關係，原指農耕培育）',
    exampleEn: 'Watching ten focused minutes a day helps you cultivate native listening intuition naturally.',
    exampleZh: '每天專注觀看十分鐘影片，能幫你自然「培養」母語聽力語感。'
  },
  clarity: {
    lemma: 'clarity',
    pos: 'n.',
    phonetic: '/ˈklærəti/',
    level: 'B2 溝通與視覺核心字',
    meaning: '清晰度、條理清晰（來自 clear，形容思想表達或 UI 介面一眼看懂的明晰度）',
    exampleEn: 'Removing cluttered overlays gives learners far greater reading clarity while watching.',
    exampleZh: '移除雜亂遮罩能讓學習者在觀影時享有更高的閱讀「清晰度」。'
  },
  discipline: {
    lemma: 'discipline',
    pos: 'n./v.',
    phonetic: '/ˈdɪsəplən/',
    level: 'B2 多義核心字',
    meaning: '自律紀律；學科領域（單數表示自律習慣或一門專業科學研究領域，如 engineering discipline）',
    exampleEn: 'Daily twenty-minute shadowing requires simple routine and gentle discipline.',
    exampleZh: '每天二十分鐘的跟讀練習只需要簡單的日常習慣與溫和的「自律」。'
  },
  consistency: {
    lemma: 'consistency',
    pos: 'n.',
    phonetic: '/kənˈsɪstənsi/',
    level: 'B2 學習與系統雙棲字',
    meaning: '持續一致性；系統資料一致性（學習靠長期一致累積；分散式系統指各節點讀到同一份狀態）',
    exampleEn: 'Consistency beats intensity when building a long-term bilingual vocabulary habit.',
    exampleZh: '建立長期雙語字彙習慣時，「持續穩定的一貫性」勝過偶爾的高強度衝刺。'
  },
  adaptability: {
    lemma: 'adaptability',
    pos: 'n.',
    phonetic: '/əˌdæptəˈbɪləti/',
    level: 'B2 職場競爭力名詞',
    meaning: '應變適應力（來自 adapt，指面對產業、環境或需求快速轉變時迅速調整的能力）',
    exampleEn: 'Technical skill opens the door, while adaptability sustains growth over decades.',
    exampleZh: '技術實力幫你打開大門，而「應變適應力」則能支撐長達數十年的成長。'
  },
  precision: {
    lemma: 'precision',
    pos: 'n.',
    phonetic: '/prɪˈsɪʒən/',
    level: 'B2 工程與語言精準字',
    meaning: '精準度、精密度（如 floating-point precision 浮點精度、word-level timestamp precision）',
    exampleEn: 'Millisecond timestamp precision keeps bilingual subtitles effortlessly aligned with natural speech.',
    exampleZh: '毫秒級時間軸「精準度」讓雙語字幕能毫不費力地與自然語音對齊。'
  },
  transparency: {
    lemma: 'transparency',
    pos: 'n.',
    phonetic: '/trænsˈpɛrənsi/',
    level: 'B2 外商文化必備字',
    meaning: '資訊透明度、公開坦誠（讓團隊清楚目標、原因與真實進度的文化；來自 transparent「透明的」）',
    exampleEn: 'Clear status transparency reduces coordination friction across distributed engineering teams.',
    exampleZh: '高度透明的進度呈現能減少分散式工程團隊間的溝通摩擦。'
  },
  accountability: {
    lemma: 'accountability',
    pos: 'n.',
    phonetic: '/əˌkaʊntəˈbɪləti/',
    level: 'B2 外商管理超高頻',
    meaning: '當責態度、勇於對成果負責（比 responsibility 更強調「對最終結果負全責」；形容詞 accountable）',
    exampleEn: 'True ownership pairs clear autonomy with shared accountability for user outcomes.',
    exampleZh: '真正的當責精神是將清晰的自主權與對使用者結果的「共同擔當」結合起來。'
  },
  synergy: {
    lemma: 'synergy',
    pos: 'n.',
    phonetic: '/ˈsɪnɚdʒi/',
    level: 'B2 商務合作必考詞',
    meaning: '綜效、協同增效（指兩個團隊或系統結合後發揮出 1+1 > 2 的倍增效果）',
    exampleEn: 'Combining chips, networking, and compilers unlocks tremendous hardware-software synergy.',
    exampleZh: '結合晶片、網路與編譯器，能釋放龐大的軟硬體「協同綜效」。'
  },
  disruptive: {
    lemma: 'disruptive',
    pos: 'adj.',
    phonetic: '/dɪsˈrʌptɪv/',
    level: 'B2 創投與產業核心字',
    meaning: '顛覆性的、打破既有格局的（如 disruptive innovation「破壞式創新」；日常也可指吵鬧干擾秩序）',
    exampleEn: 'Low-cost reasoning agents proved deeply disruptive to traditional software pricing models.',
    exampleZh: '低成本推理代理人對傳統軟體定價模式帶來了極具「顛覆性」的衝擊。'
  },
  innovative: {
    lemma: 'innovative',
    pos: 'adj.',
    phonetic: '/ˈɪnəˌveɪtɪv/',
    level: 'B2 商務簡報必備形容詞',
    meaning: '創新的、富有革新創意的（動詞 innovate；名詞 innovation「創新變革」）',
    exampleEn: 'Innovative learning tools blend real-world native media with non-intrusive inline assistance.',
    exampleZh: '「創新」的學習工具將真實母語影片與不打擾觀看的即時輔助巧妙結合。'
  },
  diagnostic: {
    lemma: 'diagnostic',
    pos: 'adj./n.',
    phonetic: '/ˌdaɪəɡˈnɑstɪk/',
    level: 'C1 醫療與軟體除錯詞',
    meaning: '診斷用的；排查依據（醫療與軟體除錯共通字：用診斷檢查快速定位真正病因或錯誤）',
    exampleEn: 'Built-in diagnostic checks immediately alert users if an entered API key lacks permissions.',
    exampleZh: '內建的「診斷」檢查會在輸入的金鑰權限不足時立即提醒使用者。'
  },
  curriculum: {
    lemma: 'curriculum',
    pos: 'n.',
    phonetic: '/kəˈrɪkjələm/',
    level: 'B2 教育訓練詞',
    meaning: '整體課程體系、學習課綱（來自拉丁文「跑道」；複數為 curricula 或 curriculums）',
    exampleEn: 'Turn your favorite engineering talks into a personalized bilingual English curriculum.',
    exampleZh: '把你最愛的工程技術演講轉化為專屬的雙語英文「學習課綱」。'
  },
  criterion: {
    lemma: 'criterion',
    pos: 'n.',
    phonetic: '/kraɪˈtɪriən/',
    level: 'C1 評鑑決策名詞',
    meaning: '單一評估準則／衡量標準（極重要名詞：單數是 criterion，複數是不規則變化的 criteria！）',
    exampleEn: 'Audio-subtitle synchronization accuracy should be the foremost criterion of any video tutor app.',
    exampleZh: '音訊與字幕同步的精準度應是所有影片家教應用程式的首要衡量「準則」。'
  },
  workload: {
    lemma: 'workload',
    pos: 'n.',
    phonetic: '/ˈwɝkˌloʊd/',
    level: 'B2 職場與運算雙棲字',
    meaning: '工作量、團隊負荷；（運算）系統工作負載（指伺服器或人員在特定時段內須承受的任務總量）',
    exampleEn: 'Modern data centers balance diverse AI training and real-time inference workloads continuously.',
    exampleZh: '現代資料中心必須持續平衡多樣化的 AI 訓練與即時推論「工作負載」。'
  },
  revenue: {
    lemma: 'revenue',
    pos: 'n.',
    phonetic: '/ˈrɛvəˌnu/',
    level: 'B2 財報與商務必備字',
    meaning: '企業總營收、收入（注意與 profit「扣完成本後的淨利潤」區別；revenue 只計入總進帳營收）',
    exampleEn: 'Cloud token factories directly convert electrical megawatts into measurable enterprise revenue.',
    exampleZh: '雲端詞元工廠能直接將電能兆瓦轉化為可衡量的企業「營收」。'
  },
  delighted: {
    lemma: 'delighted',
    pos: 'adj.',
    phonetic: '/dɪˈlaɪtəd/',
    level: 'B2 禮貌演講形容詞',
    meaning: '感到欣喜榮幸的（外商主管開場致詞說 I\'m delighted to announce 比 happy 更顯得體大氣）',
    exampleEn: 'We are delighted to announce that our bilingual model now supports zero-latency streaming.',
    exampleZh: '我們十分「欣喜」宣布，雙語模型現已支援零延遲串流播放。'
  },
  performance: {
    lemma: 'performance',
    pos: 'n.',
    phonetic: '/pɚˈfɔrməns/',
    level: 'B2 職場與工程必備字',
    meaning: '系統效能表現；工作績效表現；舞台演出（多領域必考字，如 high-performance computing 高效能運算）',
    exampleEn: 'Measuring real playback performance ensures that subtitle polling stays snappy without battery drain.',
    exampleZh: '量測實際播放「效能表現」能確保字幕追蹤既流暢又不耗電。'
  },
  application: {
    lemma: 'application',
    pos: 'n.',
    phonetic: '/ˌæpləˈkeɪʃən/',
    level: 'B2 多義核心字',
    meaning: '實際應用場景；應用程式；申請書（源自 apply，看語境分辨是指落地應用、App 軟體或職缺申請）',
    exampleEn: 'Real-world industrial applications demand strict reliability alongside impressive benchmarks.',
    exampleZh: '真實工業界的「落地應用」除了亮眼的基準分數外，更要求極致的可靠性。'
  },
  production: {
    lemma: 'production',
    pos: 'n.',
    phonetic: '/prəˈdʌkʃən/',
    level: 'B2 工程上線與製造必備字',
    meaning: '正式線上環境（deploy to production）；生產製造量產（與原型測試 staging/prototype 相對）',
    exampleEn: 'Moving an AI prototype from a laptop notebook into global production requires rigorous monitoring.',
    exampleZh: '把 AI 原型從筆電實驗室推進全球「正式線上營運環境」，需要嚴謹的系統監控。'
  },
  economy: {
    lemma: 'economy',
    pos: 'n.',
    phonetic: '/ɪˈkɑnəmi/',
    level: 'B2 總經與產業必備字',
    meaning: '整體經濟體系、經濟規模；節儉省成本（注意形容詞 economic「經濟面的」與 economical「省錢划算的」之別）',
    exampleEn: 'Accelerated computing infrastructure is rapidly becoming the backbone of the modern digital economy.',
    exampleZh: '加速運算基礎設施正迅速成為現代數位「經濟體系」的骨幹。'
  }
};

/**
 * Normalize an inflected English word to its likely base lemma so we can match TUTOR_VOCAB cleanly.
 */
export function resolveCanonicalLemma(word) {
  const low = (word || '').toLowerCase().replace(/[^a-z-]/g, '');
  if (!low) return '';
  if (TUTOR_VOCAB[low]) return low;
  if (IRREGULAR_LEMMAS[low]) return IRREGULAR_LEMMAS[low];
  if (INVARIANT_S_WORDS.has(low)) return low;

  // Plural -ies -> -y
  if (low.endsWith('ies') && low.length > 5) {
    const y = low.slice(0, -3) + 'y';
    if (TUTOR_VOCAB[y]) return y;
    return y;
  }

  // Plural / 3rd-person -es
  if (low.endsWith('es') && low.length > 5) {
    const base1 = low.slice(0, -2);
    if (TUTOR_VOCAB[base1]) return base1;
    const base2 = low.slice(0, -1);
    if (TUTOR_VOCAB[base2]) return base2;
  }

  // Plural / 3rd-person -s (skip invariant words like pancreas / bias / focus)
  if (low.endsWith('s') && !low.endsWith('ss') && !low.endsWith('us') && !low.endsWith('is') && low.length > 4) {
    const base = low.slice(0, -1);
    if (TUTOR_VOCAB[base]) return base;
    return base;
  }

  // Present participle / gerund -ing
  if (low.endsWith('ing') && low.length > 6) {
    const base1 = low.slice(0, -3);
    if (TUTOR_VOCAB[base1] || BASIC_WORDS.has(base1)) return base1;
    const base2 = base1 + 'e';
    if (TUTOR_VOCAB[base2] || BASIC_WORDS.has(base2)) return base2;
    if (base1.length >= 4 && base1[base1.length - 1] === base1[base1.length - 2]) {
      const undoubled = base1.slice(0, -1);
      if (TUTOR_VOCAB[undoubled] || BASIC_WORDS.has(undoubled)) return undoubled;
    }
  }

  // Past tense / participle -ed
  if (low.endsWith('ed') && low.length > 5) {
    if (low.endsWith('ied')) {
      const y = low.slice(0, -3) + 'y';
      if (TUTOR_VOCAB[y] || BASIC_WORDS.has(y)) return y;
    }
    const base1 = low.slice(0, -2);
    if (TUTOR_VOCAB[base1] || BASIC_WORDS.has(base1)) return base1;
    const base2 = low.slice(0, -1);
    if (TUTOR_VOCAB[base2] || BASIC_WORDS.has(base2)) return base2;
    if (base1.length >= 4 && base1[base1.length - 1] === base1[base1.length - 2]) {
      const undoubled = base1.slice(0, -1);
      if (TUTOR_VOCAB[undoubled] || BASIC_WORDS.has(undoubled)) return undoubled;
    }
  }

  // Adverbs -ly / -ily / -bly
  if (low.endsWith('ly') && low.length > 5) {
    if (low.endsWith('ily')) {
      const y = low.slice(0, -3) + 'y';
      if (TUTOR_VOCAB[y] || BASIC_WORDS.has(y)) return y;
    }
    if (low.endsWith('bly')) {
      const ble = low.slice(0, -3) + 'ble';
      if (TUTOR_VOCAB[ble] || BASIC_WORDS.has(ble)) return ble;
    }
    const base1 = low.slice(0, -2);
    if (TUTOR_VOCAB[base1] || BASIC_WORDS.has(base1)) return base1;
    const base2 = base1 + 'e';
    if (TUTOR_VOCAB[base2] || BASIC_WORDS.has(base2)) return base2;
  }

  return low;
}

/**
 * Score a candidate word by CEFR B2-C2 academic / morphological richness.
 * Returns <= 0 if the word is basic/elementary and should NOT be tagged!
 */
export function scoreWordDifficulty(rawWord) {
  const clean = (rawWord || '').replace(/[^A-Za-z-]/g, '');
  const low = clean.toLowerCase();
  if (low.length < 5) return -10;
  if (BASIC_WORDS.has(low)) return -10;

  const lemma = resolveCanonicalLemma(low);
  if (BASIC_WORDS.has(lemma)) return -10;
  if (TUTOR_VOCAB[lemma]) return 100;

  let score = 0;
  if (low.length >= 10) score += 25;
  else if (low.length >= 8) score += 16;
  else if (low.length >= 6) score += 8;

  // High-value academic/professional suffixes
  if (/(?:tion|sion|ment|ity|ance|ence|tude|logy|graphy|cracy|nomy|metry|sophy|sphere)$/.test(low)) {
    score += 22;
  } else if (/(?:ive|ous|able|ible|escent|ulent|aneous|orial|atical|istic|logical)$/.test(low)) {
    score += 20;
  } else if (/(?:ize|ise|ify|ate)$/.test(low)) {
    score += 16;
  } else if (/(?:lessly|fully|ingly|edly|ally|tically)$/.test(low)) {
    score += 15;
  }

  // High-value Latin/Greek prefixes
  if (/^(?:inter|trans|sub|super|hyper|ultra|counter|contra|multi|omni|neuro|tele|cyber|bio|geo|micro|macro|proto|pseudo|retro|semi|co-|de-|re-|un-|in-|im-|ir-|il-|dis-|mis-|over|under|out)/.test(low)) {
    score += 14;
  }

  // Penalize capitalized proper nouns mid-sentence unless they have academic suffixes
  if (/^[A-Z][a-z]+$/.test(clean) && score < 20) {
    score -= 8;
  }

  return score;
}

export function inferPosAndRootNote(word) {
  const low = word.toLowerCase();
  let pos = 'n./v.';
  if (low.endsWith('ly') && low.length > 4) pos = 'adv.';
  else if (/(?:tion|sion|ment|ness|ity|ance|ence|ship|dom|ism|ist|er|or|logy|graphy)$/.test(low)) pos = 'n.';
  else if (/(?:ous|ive|able|ible|ful|less|al|ic|ant|ent|ary|ory)$/.test(low)) pos = 'adj.';
  else if (/(?:ize|ise|ify|ate|en)$/.test(low)) pos = 'v.';
  else if (low.endsWith('ing')) pos = 'v./n.';
  else if (low.endsWith('ed')) pos = 'v./adj.';

  let rootHint = '';
  if (/^inter/.test(low)) rootHint = '字首 inter- 表「相互、在⋯之間」';
  else if (/^trans/.test(low)) rootHint = '字首 trans- 表「跨越、轉變」';
  else if (/^sub/.test(low)) rootHint = '字首 sub- 表「在底層、次級」';
  else if (/^de/.test(low) && low.length >= 7) rootHint = '字首 de- 表「拆解、向下、移除」';
  else if (/^re/.test(low) && low.length >= 7) rootHint = '字首 re- 表「重新、反覆」';
  else if (/^un|^in|^im|^ir|^dis/.test(low) && low.length >= 7) rootHint = '否定／反向字首搭配核心字根';
  else if (/^co(?:m|n|l|r)?/.test(low) && low.length >= 8) rootHint = '字首 co-/con- 表「共同、整合」';
  else if (/^pre|^pro/.test(low) && low.length >= 7) rootHint = '字首 pre-/pro- 表「預先、向前推進」';
  else if (/^over|^out|^under/.test(low) && low.length >= 7) rootHint = '複合字首強化程度或空間關係';
  else if (/tion$|sion$/.test(low)) rootHint = '名詞字尾 -tion 表「動作過程或狀態」';
  else if (/able$|ible$/.test(low)) rootHint = '形容詞字尾 -able/-ible 表「能夠被⋯的」';
  else if (/ive$|ous$/.test(low)) rootHint = '高頻形容詞字尾，常用於精準描述特質';

  return { pos, rootHint };
}

/**
 * Extract 0-2 truly tutor-worthy items (Phrases/Idioms first, then Curated B2-C2 vocabulary)
 * from a single English sentence. Only returns 100% verified entries with genuine meanings & examples!
 */
export function selectTutorKeywordsForSentence(enText, focusMode = 'tech-interview') {
  const picked = [];
  const usedSpans = [];

  // 1. First scan for high-value Idioms, Phrasal Verbs & Collocations
  for (const phraseEntry of TUTOR_PHRASES) {
    const m = enText.match(phraseEntry.regex);
    if (m && m[0]) {
      const matchedStr = m[0].trim();
      const idx = enText.toLowerCase().indexOf(matchedStr.toLowerCase());
      const overlaps = usedSpans.some(([s, e]) => idx < e && idx + matchedStr.length > s);
      if (!overlaps) {
        usedSpans.push([idx, idx + matchedStr.length]);
        picked.push({
          word: matchedStr,
          lemma: phraseEntry.lemma,
          pos: phraseEntry.pos,
          phonetic: phraseEntry.phonetic,
          meaning: phraseEntry.meaning,
          level: phraseEntry.level,
          exampleEn: phraseEntry.exampleEn,
          exampleZh: phraseEntry.exampleZh,
          isCurated: true
        });
        if (picked.length >= 2) return picked;
      }
    }
  }

  // 2. Scan for Curated B2-C2 Advanced Single Words
  const tokenRegex = /[A-Za-z]+(?:-[A-Za-z]+)?/g;
  let match;
  const candidates = [];
  while ((match = tokenRegex.exec(enText)) !== null) {
    const word = match[0];
    const startIdx = match.index;
    const endIdx = startIdx + word.length;
    const overlaps = usedSpans.some(([s, e]) => startIdx < e && endIdx > s);
    if (overlaps) continue;

    const canon = resolveCanonicalLemma(word);
    if (BASIC_WORDS.has(canon) || BASIC_WORDS.has(word.toLowerCase())) continue;
    if (TUTOR_VOCAB[canon]) {
      candidates.push({ word, canon, startIdx, endIdx, score: 100 });
    }
  }

  const seenLemmas = new Set(picked.map((p) => p.lemma.toLowerCase()));

  for (const cand of candidates) {
    const canon = cand.canon;
    if (seenLemmas.has(canon)) continue;
    seenLemmas.add(canon);

    const curated = TUTOR_VOCAB[canon];
    if (curated) {
      picked.push({
        word: cand.word,
        lemma: curated.lemma,
        pos: curated.pos,
        phonetic: curated.phonetic,
        meaning: curated.meaning,
        level: curated.level,
        exampleEn: curated.exampleEn,
        exampleZh: curated.exampleZh,
        isCurated: true
      });
    }
    if (picked.length >= 2) break;
  }

  return picked;
}

function stripParenthetical(str) {
  const noParens = (str || '')
    .replace(/（[^）]*）/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const primary = noParens.split(/[；;]/)[0]?.replace(/[；;、,，\s]+$/, '').trim();
  return primary || (str || '').split('（')[0].trim();
}

const LINKING_DETECTORS = [
  {
    regex: /\b(want\s+to)\b/i,
    build: () => '🔊 連音與弱讀：口語自然語速中「want to」常連讀縮約為 wanna /ˈwɑnə/'
  },
  {
    regex: /\b(going\s+to)\b/i,
    build: () => '🔊 連音與弱讀：表「將要」時「going to」母語口語常弱化連讀為 gonna /ˈɡʌnə/'
  },
  {
    regex: /\b(have\s+to)\b/i,
    build: () => '🔊 連音與弱讀：表「必須」時「have to」常清音化連讀為 hafta /ˈhæftə/'
  },
  {
    regex: /\b(kind\s+of)\b/i,
    build: () => '🔊 連音與弱讀：「kind of」在自然對話常連讀縮約為 kinda /ˈkaɪndə/'
  },
  {
    regex: /\b(sort\s+of)\b/i,
    build: () => '🔊 連音與弱讀：「sort of」在美式口語常連讀弱化為 sorta /ˈsɔrɾə/'
  },
  {
    regex: /\b(supposed\s+to)\b/i,
    build: () => '🔊 連音與弱讀：「supposed to」尾音 d 常與 t 同化合併，連讀為 /səˈpoʊstə/'
  },
  {
    regex: /\b(used\s+to)\b/i,
    build: () => '🔊 連音與弱讀：「used to」表「過去習慣」時常清音連讀為 /ˈjustə/'
  },
  {
    regex: /\b(out\s+of)\b/i,
    build: () => '🔊 連音技巧：「out of」在美式口語中常拍音連讀作 /ˈaʊɾəv/'
  },
  {
    regex: /\b(a\s+lot\s+of)\b/i,
    build: () => '🔊 連音技巧：「a lot of」常連成單一語塊 /əˈlɑɾəv/（of 輕弱化）'
  },
  {
    regex: /\b(one\s+of)\b/i,
    build: () => '🔊 連音技巧：「one of」尾音 /n/ 直接滑接母音，連讀為 /ˈwʌnəv/'
  },
  {
    regex: /\b((?:some|most|all|many|part)\s+of)\b/i,
    build: (expr) => `🔊 連音技巧：「${expr}」子音尾音直接與弱化的 of (/əv/) 緊密連讀`
  },
  {
    regex: /\b(drop(?:ped)?\s+out)\b/i,
    build: (expr) => `🔊 連音技巧：「${expr}」p 音直接滑向元音，自然連讀作 /drɑp‿aʊt/`
  },
  {
    regex: /\b(turn(?:ed)?\s+out)\b/i,
    build: (expr) => `🔊 連音技巧：「${expr}」鼻音與母音連貫讀作 /tɝn‿aʊt/`
  },
  {
    regex: /\b(figure(?:d)?\s+out)\b/i,
    build: (expr) => `🔊 連音技巧：「${expr}」連貫讀作 /ˈfɪɡjɚ‿aʊt/`
  },
  {
    regex: /\b(all\s+at\s+once)\b/i,
    build: () => '🔊 連音技巧：「all at once」三個短詞在口語中緊密連讀作 /ɔl‿æt wʌns/'
  },
  {
    regex: /\b(pick(?:ed)?\s+up)\b/i,
    build: (expr) => `🔊 連音技巧：「${expr}」連讀作 /pɪk‿ʌp/，跟讀時勿逐字停頓`
  },
  {
    regex: /\b(at\s+all)\b/i,
    build: () => '🔊 連音技巧：「at all」t 音拍音連讀為 /əˈɾɔl/'
  }
];

/**
 * Generate a genuinely helpful Online English Tutor note analyzing actual syntax,
 * curated phrases, discourse markers, or concrete linking in `enText`.
 * Returns "" (empty string) for trivial greetings/fillers—never emits generic boilerplate!
 */
export function buildTutorGrammarNote(enText, zhText, keywords = []) {
  const notes = [];
  const clean = (enText || '').trim();
  if (!clean) return '';

  // 1. Phrase / idiom spotlight (always sentence-specific)
  const phraseKw = keywords.find((k) => k.pos === 'phr.');
  if (phraseKw) {
    notes.push(
      `🎯 片語搭配：「${phraseKw.word}」意為「${stripParenthetical(phraseKw.meaning)}」，建議整組打包記憶套用`
    );
  }

  // 2. Concrete syntax / rhetorical pattern detection quoting the real clause
  let syntaxMatched = false;
  let gerundMatched = false;

  const superlativeMatch = clean.match(
    /\b(the\s+(?:closest|finest|best|worst|hardest|easiest|biggest|greatest|most\s+[a-z]+)\b[^.?!]{0,45}\b(?:have|has|'ve|'s)\s+(?:ever\s+)?[a-z]+(?:ed|en|t|n)?)\b/i
  );
  const thirdCondMatch = clean.match(
    /\b((?:If\s+[^,]{3,45}|Had\s+[^,]{3,40}),\s+[^.?!]{0,35}\bwould\s+(?:not\s+)?have\b)/i
  );
  const secondCondMatch = clean.match(
    /\b(If\s+(?:I|we|you|they|it|he|she)\s+(?:were|had|did|could|[a-z]+ed)\b[^,]{1,40},\s+[^.?!]{0,30}\b(?:would|could|might)\b)/i
  );
  const cleftMatch = clean.match(
    /^((?:Now,\s+|So,\s+|But\s+)?What\s+[A-Za-z'’\s]{2,32}\b(?:is|was|are|were|means|matters))\b/i
  );
  const relClauseMatch = clean.match(
    /(,\s+which\s+(?:means|is|was|are|makes|allows|helps|shows|tells|[a-z]+s?)\b[^,]{0,28})/i
  );
  const concessionMatch = clean.match(
    /\b(even\s+though|although|whereas|rather\s+than|not\s+only[^.?!]{1,35}\bbut(?:\s+also)?)\b/i
  );
  const prepItMatch = clean.match(
    /\b((?:make|makes|made)\s+it\s+[a-z]+\s+to\s+[a-z]+|it\s+takes\s+[^.?!]{2,28}\s+to\s+[a-z]+)\b/i
  );
  const gerundSubjectMatch = clean.match(
    /^(?:(?:Now|So|Well|Actually|Honestly),?\s+)?([A-Za-z]+ing(?:\s+[a-z'’]+){1,4})\s+(?:is|was|are|can|will|takes|requires|means|makes|feels|changes)\b/
  );
  const participleClauseMatch = clean.match(
    /^[^,]{18,},\s+([a-z]+ing(?:\s+[a-z'’-]+){1,3})/i
  );
  const discourseMatch = clean.match(
    /^((?:Truth be told|At the end of the day|In other words|You know|I mean|So,?\s+look,|Now,|So,|Well,|Look,))/i
  );

  if (superlativeMatch) {
    notes.push(
      `📐 句型結構：「${superlativeMatch[1]}」以最高級搭配現在完成式＋ever，用來生動強調「有史以來最⋯的一次」`
    );
    syntaxMatched = true;
  } else if (thirdCondMatch) {
    notes.push(
      `📐 假設語氣：「${thirdCondMatch[1]}...」為與過去事實相反的條件句（Had/past perfect＋would have Vpp），用來回顧關鍵轉折`
    );
    syntaxMatched = true;
  } else if (secondCondMatch) {
    notes.push(
      `📐 假設語氣：「${secondCondMatch[1]}...」描寫與現在不同或假設性的推論情境`
    );
    syntaxMatched = true;
  } else if (cleftMatch) {
    notes.push(
      `📐 強調句型：以名詞子句「${cleftMatch[1]}...」作為主詞，把焦點資訊推向動詞後方強調`
    );
    syntaxMatched = true;
  } else if (relClauseMatch) {
    notes.push(
      `📐 關係子句：「${relClauseMatch[1]}...」為非限定用法，順勢補充前面整個子句所帶來的結果或評價`
    );
    syntaxMatched = true;
  } else if (concessionMatch) {
    notes.push(
      `📐 邏輯轉折：運用「${concessionMatch[1]}」建立對比或遞進層次，讓論述更有說服力`
    );
    syntaxMatched = true;
  } else if (prepItMatch) {
    notes.push(
      `📐 虛主詞／虛受詞：「${prepItMatch[1]}」先用 it 佔位、將動作片語後置，讓句構重心更平衡`
    );
    syntaxMatched = true;
  } else if (gerundSubjectMatch) {
    notes.push(
      `📐 句型結構：動名詞片語「${gerundSubjectMatch[1]}」當主詞（視為單數概念），常用於自然談論某項經驗或做法`
    );
    syntaxMatched = true;
    gerundMatched = true;
  } else if (participleClauseMatch) {
    notes.push(
      `📐 分詞構句：逗號後接「${participleClauseMatch[1]}...」，省略連接詞直接帶出伴隨動作或補充結果`
    );
    syntaxMatched = true;
  } else if (discourseMatch && !gerundMatched) {
    const marker = discourseMatch[1].replace(/,$/, '').trim();
    notes.push(
      `💬 口語轉折：句首「${marker}」是母語講者用來自然切換視角、預告重點或拉近聽眾距離的語氣路標`
    );
    syntaxMatched = true;
  }

  // 3. Concrete native linking / reduction detector with IPA
  if (notes.length < 2) {
    for (const detector of LINKING_DETECTORS) {
      const lm = clean.match(detector.regex);
      if (lm && lm[1]) {
        notes.push(detector.build(lm[1]));
        break;
      }
    }
  }

  // 4. Key non-phrase vocabulary highlight ONLY if no phrase/syntax/linking applied yet
  if (notes.length === 0 && keywords.length > 0 && syntaxMatched === false) {
    const kw = keywords[0];
    notes.push(
      `💡 核心用字：「${kw.word}」（${kw.lemma} ${kw.pos}）在此表達「${stripParenthetical(kw.meaning)}」，朗讀時可稍微加重語氣突顯語意`
    );
  }

  return notes.slice(0, 2).join(' ｜ ');
}
