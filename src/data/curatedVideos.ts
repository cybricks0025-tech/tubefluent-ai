import { VideoLesson } from '../types';

// Compact 25-sentence instant previews for fast initial bundle load.
// Full-length lessons (all 3,811 sentences) load immediately from ./cache/index.json on mount.
export const CURATED_VIDEOS: VideoLesson[] = [
  {
    "id": "5MgBikgcWnY_tech-interview",
    "videoId": "5MgBikgcWnY",
    "title": "The first 20 hours -- how to learn anything | Josh Kaufman | TEDxCSU",
    "channel": "TEDx Talks",
    "thumbnail": "https://i.ytimg.com/vi/5MgBikgcWnY/hqdefault.jpg",
    "duration": 1157,
    "focusMode": "tech-interview",
    "transcriptSource": "youtube-innertube-android",
    "analysisSource": "cloud-bilingual-engine",
    "cached": true,
    "cachedAt": "2026-12-01T09:00:23.547Z",
    "summary": {
      "overviewZh": "已完整解析全片「The first 20 hours -- how to learn anything | Josh Kaufman | TEDxCSU」（片長約 19 分鐘，共 254 個完整語句、35 個精選字詞與片語）。全片脈絡從「大家好。 兩年前，我的生活徹底改變了。⋯」展開，中段探討「以盡可能最有效的方式。⋯」，最終收斂於「玩得開心。」。",
      "keyTakeaways": [
        "全片雙語時間軸精準同步：共 254 句中英對照字幕（9s 至 1156.1s），其中 254 句對齊官方繁中譯文",
        "線上家教精準標記：挑選 18 處道地片語／搭配詞與 35 個 B2–C2 核心專業字彙，自動排除簡單基礎字",
        "精煉隨堂導讀（實際句型結構 × 母語連音 IPA）與 5 題時間軸實戰測驗"
      ],
      "difficultyLevel": "B2–C1 線上家教精講版",
      "topicTags": [
        "線上家教導讀",
        "共 254 句",
        "道地片語＋進階字彙"
      ]
    },
    "subtitles": [
      {
        "id": 1,
        "start": 9,
        "end": 11.1,
        "en": "Hi everyone.",
        "zh": "大家好。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 2,
        "start": 11.8,
        "end": 16.6,
        "en": "Two year ago, my life changed forever.",
        "zh": "兩年前，我的生活徹底改變了。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 3,
        "start": 16.6,
        "end": 23,
        "en": "My wife Kelsey and I welcomed our daughter Lela into the world.",
        "zh": "我和妻子凱爾西歡迎我們的女兒萊拉來到這個世界。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 4,
        "start": 23,
        "end": 27.5,
        "en": "Now, becoming a parent is an amazing experience.",
        "zh": "現在，成為父母是個奇妙的經驗。",
        "grammarNote": "📐 句型結構：動名詞片語「becoming a parent」當主詞（視為單數概念），常用於自然談論某項經驗或做法",
        "keywords": []
      },
      {
        "id": 5,
        "start": 27.5,
        "end": 30.7,
        "en": "Your whole world changes over night.",
        "zh": "你的整個世界一夜之間改變了。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 6,
        "start": 30.7,
        "end": 33.3,
        "en": "And all of your priorities change immediately.",
        "zh": "你所有的優先事項都會立即改變。",
        "grammarNote": "🔊 連音技巧：「all of」子音尾音直接與弱化的 of (/əv/) 緊密連讀",
        "keywords": [
          {
            "word": "priorities",
            "lemma": "priority",
            "pos": "n.",
            "phonetic": "/praɪˈɔrəti/",
            "meaning": "優先事項、第一要務（常見搭配：top priority 首要之務、set priorities 排定優先順序）",
            "level": "B2 職場必備核心字",
            "exampleEn": "When a crisis hits, all of your daily priorities shift immediately.",
            "exampleZh": "當危機發生時，你所有的日常「優先順序」都會立即改變。"
          }
        ]
      },
      {
        "id": 7,
        "start": 33.3,
        "end": 39.3,
        "en": "So fast that it makes it really difficult to process sometimes.",
        "zh": "速度如此之快，有時導致處理起來非常困難。",
        "grammarNote": "💡 核心用字：「process」（process v./n.）在此表達「消化、理解重大改變」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "process",
            "lemma": "process",
            "pos": "v./n.",
            "phonetic": "/ˈprɑsɛs/",
            "meaning": "（心理）消化、理解重大改變；處理（資料）（作名詞為「過程」，作及物動詞指大腦消化衝擊）",
            "level": "B2 多義核心字彙",
            "exampleEn": "Life changes so rapidly that it can be difficult to process everything at once.",
            "exampleZh": "生活變化得如此迅速，有時讓人很難一下子「消化」所有改變。"
          }
        ]
      },
      {
        "id": 8,
        "start": 39.3,
        "end": 46.8,
        "en": "Now, you also have to learn a tremendous amount about being a parent like, for example, how to dress your child.",
        "zh": "現在，您還必須學習大量有關成為父母的知識，例如如何為孩子穿衣服。",
        "grammarNote": "💬 口語轉折：句首「Now」是母語講者用來自然切換視角、預告重點或拉近聽眾距離的語氣路標 ｜ 🔊 連音與弱讀：表「必須」時「have to」常清音化連讀為 hafta /ˈhæftə/",
        "keywords": [
          {
            "word": "tremendous",
            "lemma": "tremendous",
            "pos": "adj.",
            "phonetic": "/trəˈmɛndəs/",
            "meaning": "極大的、驚人的、非常棒的（演講者極常用來取代 big / great，增強語氣張力與專業感）",
            "level": "B2 演講強調形容詞",
            "exampleEn": "Focusing on just twenty hours of deliberate practice yields a tremendous return on effort.",
            "exampleZh": "專注投入短短二十小時的刻意練習，就能帶來「極為驚人」的成果回報。"
          }
        ]
      },
      {
        "id": 9,
        "start": 48,
        "end": 50.1,
        "en": "This was new to me.",
        "zh": "這對我來說是新的。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 10,
        "start": 50.1,
        "end": 53.8,
        "en": "This is an actual outfit, I thought this was a good idea.",
        "zh": "這是一套真正的服裝，我認為這是一個好主意。",
        "grammarNote": "💡 核心用字：「outfit」（outfit n.）在此表達「全套服裝、穿搭」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "outfit",
            "lemma": "outfit",
            "pos": "n.",
            "phonetic": "/ˈaʊtfɪt/",
            "meaning": "全套服裝、穿搭（指搭配好的一整套造型；職場簡報說 outfit 亦比 clothes 更具體有型）",
            "level": "B2 實用生活字彙",
            "exampleEn": "Choosing the right outfit for a keynote presentation helps project confidence on stage.",
            "exampleZh": "為主題演講挑選合適的「穿搭造型」，有助於在舞台上展現自信。"
          }
        ]
      },
      {
        "id": 11,
        "start": 53.8,
        "end": 59.6,
        "en": "And even Lela knows that it's not a good idea.",
        "zh": "甚至萊拉也知道這不是一個好主意。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 12,
        "start": 59.6,
        "end": 64.4,
        "en": "So there is so much to learn and so much craziness all at once.",
        "zh": "所以，有那麼多東西要學，同時也有那麼多瘋狂。",
        "grammarNote": "🎯 片語搭配：「all at once」意為「同時湧現、一下子全部發生」，建議整組打包記憶套用 ｜ 🔊 連音技巧：「all at once」三個短詞在口語中緊密連讀作 /ɔl‿æt wʌns/",
        "keywords": [
          {
            "word": "all at once",
            "lemma": "all at once",
            "pos": "phr.",
            "phonetic": "/ɔl‿æt wʌns/",
            "meaning": "同時湧現、一下子全部發生（比 at the same time 更強調「令人措手不及地同時發生」）",
            "level": "道地口語片語",
            "exampleEn": "New parents often feel overwhelmed because hundreds of new responsibilities arrive all at once.",
            "exampleZh": "新手父母常感到不知所措，因為數百項新責任一下子同時湧現。"
          }
        ]
      },
      {
        "id": 13,
        "start": 64.4,
        "end": 71.2,
        "en": "And to add to the craziness, Kelsey and I both work from home, we're entrepreneurs, we run our own businesses.",
        "zh": "更瘋狂的是，凱爾西和我都在家工作，我們是企業家，我們經營自己的事業。",
        "grammarNote": "🎯 片語搭配：「run our own businesses」意為「經營企業、管理公司」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "run our own businesses",
            "lemma": "run a business",
            "pos": "phr.",
            "phonetic": "/rʌn ə ˈbɪznəs/",
            "meaning": "經營企業、管理公司（英文「經營事業」道地動詞必用 run，切勿中式直譯）",
            "level": "商務必學搭配詞",
            "exampleEn": "Running your own business from home requires strict boundaries and deliberate time management.",
            "exampleZh": "在家經營自己的事業，需要嚴格的界線與刻意的時間管理。"
          },
          {
            "word": "entrepreneurs",
            "lemma": "entrepreneur",
            "pos": "n.",
            "phonetic": "/ˌɑntrəprəˈnɝ/",
            "meaning": "創業家、企業家（源自法語，注意字尾重音 /-ˈnɝ/；衍生字 entrepreneurship「創業精神」）",
            "level": "B2 商務與創業必備",
            "exampleEn": "As an entrepreneur, your scarcest resource is always focused, uninterrupted time.",
            "exampleZh": "身為「創業家」，你最稀缺的資源永遠是專注且不受打擾的時間。"
          }
        ]
      },
      {
        "id": 14,
        "start": 71.2,
        "end": 77,
        "en": "So, Kelsey develops courses online for yoga teachers.",
        "zh": "因此，凱爾西為瑜珈老師開發了線上課程。",
        "grammarNote": "💬 口語轉折：句首「So」是母語講者用來自然切換視角、預告重點或拉近聽眾距離的語氣路標",
        "keywords": []
      },
      {
        "id": 15,
        "start": 77,
        "end": 78.3,
        "en": "I'm an author.",
        "zh": "我是一名作家。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 16,
        "start": 78.3,
        "end": 80.8,
        "en": "And so, I'm working from home, Kelsey's working from home.",
        "zh": "所以，我在家工作，凱爾西也在家工作。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 17,
        "start": 80.8,
        "end": 86.7,
        "en": "We have an infant and we're trying to make sure that everything gets done that needs done.",
        "zh": "我們有一個嬰兒，我們正在努力確保所有需要做的事情都完成。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 18,
        "start": 86.7,
        "end": 91.1,
        "en": "And life is really, really busy.",
        "zh": "生活真的非常非常忙碌。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 19,
        "start": 92.4,
        "end": 100.3,
        "en": "And a couple of weeks into this amazing experience, when the sleep deprivation really kicked in.",
        "zh": "在這次奇妙的經歷幾週後，睡眠剝奪真正開始了。",
        "grammarNote": "🎯 片語搭配：「sleep deprivation」意為「睡眠剝奪、嚴重睡眠不足」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "sleep deprivation",
            "lemma": "sleep deprivation",
            "pos": "phr.",
            "phonetic": "/slip ˌdɛprəˈveɪʃən/",
            "meaning": "睡眠剝奪、嚴重睡眠不足（名詞 deprivation 表「被剝奪」，常見於醫學與高壓工作研究）",
            "level": "C1 學術醫療詞組",
            "exampleEn": "Chronic sleep deprivation impairs memory consolidation and rational decision-making.",
            "exampleZh": "長期睡眠不足會損害記憶鞏固與理性決策能力。"
          }
        ]
      },
      {
        "id": 20,
        "start": 100.3,
        "end": 105.7,
        "en": "Like around week eight, I had this thought, and it was the same thought.",
        "zh": "就像第八週左右，我有這個想法，而且是同樣的想法。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 21,
        "start": 105.7,
        "end": 112.5,
        "en": "That parents across the ages, internationally, everybody has had this thought, which is:.",
        "zh": "古往今來，國際上，每個人的父母都有這樣的想法，那就是：。",
        "grammarNote": "📐 關係子句：「, which is:....」為非限定用法，順勢補充前面整個子句所帶來的結果或評價",
        "keywords": []
      },
      {
        "id": 22,
        "start": 112.5,
        "end": 118,
        "en": "I am never going to have free time ever again.",
        "zh": "我再也不會有空閒時間了。",
        "grammarNote": "🔊 連音與弱讀：表「將要」時「going to」母語口語常弱化連讀為 gonna /ˈɡʌnə/",
        "keywords": []
      },
      {
        "id": 23,
        "start": 119.2,
        "end": 122.4,
        "en": "Somebody said it's true.",
        "zh": "有人說這是真的。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 24,
        "start": 122.4,
        "end": 129.9,
        "en": "It's not exactly true, but it feels really, really true in that moment.",
        "zh": "這並不完全正確，但那一刻感覺真的非常真實。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 25,
        "start": 129.9,
        "end": 135.5,
        "en": "And this was really disconcerning to me, because one of the things that I enjoy.",
        "zh": "這確實讓我感到不安，因為這是我喜歡的事情之一。",
        "grammarNote": "🔊 連音技巧：「one of」尾音 /n/ 直接滑接母音，連讀為 /ˈwʌnəv/",
        "keywords": []
      }
    ],
    "quiz": [
      {
        "question": "At 39.3s in the video, which expression best completes: \"Now, you also have to learn a ________ amount about being a parent like, for example, how to dress your child.\"?",
        "questionZh": "在影片 39.3 秒處，講者說：「現在，您還必須學習大量有關成為父母的知識，例如如何為孩子穿衣服。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "tremendous",
          "run our own businesses",
          "competitive",
          "participant"
        ],
        "answer": 0,
        "explanation": "原句為：「Now, you also have to learn a tremendous amount about being a parent like, for example, how to dress your child.」（現在，您還必須學習大量有關成為父母的知識，例如如何為孩子穿衣服。）。家教解析：「tremendous (adj.)」意為「極大的、驚人的、非常棒的（演講者極常用來取代 big / great，增強語氣張力與專業感）」。",
        "relatedTimestamp": 39.3
      },
      {
        "question": "At 332.4s in the video, which expression best completes: \"It takes 10,000 hours to get at the top of an ultra ________ field.\"?",
        "questionZh": "在影片 332.4 秒處，講者說：「在競爭激烈的領域達到高峰需要 10,000 小時。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "participant",
          "competitive",
          "break it down",
          "distractions"
        ],
        "answer": 1,
        "explanation": "原句為：「It takes 10,000 hours to get at the top of an ultra competitive field.」（在競爭激烈的領域達到高峰需要 10,000 小時。）。家教解析：「competitive (adj.)」意為「高度競爭的、具備競爭優勢的（名詞 competition 競爭、competitor 競爭者）」。",
        "relatedTimestamp": 332.4
      },
      {
        "question": "At 508.6s in the video, which expression best completes: \"How long does it take from starting something and being grossly ________ and knowing it.\"?",
        "questionZh": "在影片 508.6 秒處，講者說：「從開始做某事到嚴重無能並了解它需要多長時間。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "turns out",
          "distractions",
          "incompetent",
          "outfit"
        ],
        "answer": 2,
        "explanation": "原句為：「How long does it take from starting something and being grossly incompetent and knowing it.」（從開始做某事到嚴重無能並了解它需要多長時間。）。家教解析：「incompetent (adj.)」意為「無能的、感到笨手笨腳無法勝任的（字首 in- 表否定，初學者最容易因「覺得自己很差勁」而放棄）」。",
        "relatedTimestamp": 508.6
      },
      {
        "question": "At 693.3s in the video, which expression best completes: \"And the more you're able to use just a little bit of willpower to remove the ________ that are keeping you from practicing.\"?",
        "questionZh": "在影片 693.3 秒處，講者說：「你越能用一點意志力來消除阻礙你練習的干擾。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "participant",
          "run our own businesses",
          "competitive",
          "distractions"
        ],
        "answer": 3,
        "explanation": "原句為：「And the more you're able to use just a little bit of willpower to remove the distractions that are keeping you from practicing.」（你越能用一點意志力來消除阻礙你練習的干擾。）。家教解析：「distraction (n.)」意為「令人分心的事物、干擾雜念（動詞 distract「使分心」，常搭配 remove / minimize distractions）」。",
        "relatedTimestamp": 693.3
      },
      {
        "question": "At 1110.8s in the video, which expression best completes: \"The major ________ to learn something new is not intellectual.\"?",
        "questionZh": "在影片 1110.8 秒處，講者說：「學習新事物的主要障礙不是智力。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "barrier",
          "deliberate practice",
          "learning curve",
          "procrastinate"
        ],
        "answer": 0,
        "explanation": "原句為：「The major barrier to learn something new is not intellectual.」（學習新事物的主要障礙不是智力。）。家教解析：「barrier (n.)」意為「障礙、壁壘、門檻（常見搭配：language barrier 語言隔閡、barrier to entry 進入門檻）」。",
        "relatedTimestamp": 1110.8
      }
    ]
  },
  {
    "id": "UF8uR6Z6KLc_tech-interview",
    "videoId": "UF8uR6Z6KLc",
    "title": "Steve Jobs' 2005 Stanford Commencement Address",
    "channel": "Stanford",
    "thumbnail": "https://i.ytimg.com/vi/UF8uR6Z6KLc/hqdefault.jpg",
    "duration": 904,
    "focusMode": "tech-interview",
    "transcriptSource": "youtube-innertube-android",
    "analysisSource": "cloud-bilingual-engine",
    "cached": true,
    "cachedAt": "2026-12-01T09:00:23.554Z",
    "summary": {
      "overviewZh": "已完整解析全片「Steve Jobs' 2005 Stanford Commencement Address」（片長約 15 分鐘，共 186 個完整語句、49 個精選字詞與片語）。全片脈絡從「本節目由史丹佛大學提供。 歡迎造訪 stanford.edu。⋯」展開，中段探討「成功的沉重被再次成為初學者的輕鬆所取代，對一切都不太確定。⋯」，最終收斂於「本節目由史丹佛大學提供。歡迎造訪 stanford.edu。」。",
      "keyTakeaways": [
        "全片雙語時間軸精準同步：共 186 句中英對照字幕（7.5s 至 903.8s），其中 186 句對齊官方繁中譯文",
        "線上家教精準標記：挑選 30 處道地片語／搭配詞與 36 個 B2–C2 核心專業字彙，自動排除簡單基礎字",
        "精煉隨堂導讀（實際句型結構 × 母語連音 IPA）與 5 題時間軸實戰測驗"
      ],
      "difficultyLevel": "B2–C1 線上家教精講版",
      "topicTags": [
        "線上家教導讀",
        "共 186 句",
        "道地片語＋進階字彙"
      ]
    },
    "subtitles": [
      {
        "id": 1,
        "start": 7.5,
        "end": 10.4,
        "en": "This program is brought to you by Stanford University.",
        "zh": "本節目由史丹佛大學提供。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 2,
        "start": 10.5,
        "end": 14.4,
        "en": "Please visit us at stanford.edu.",
        "zh": "歡迎造訪 stanford.edu。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 3,
        "start": 22.5,
        "end": 23.7,
        "en": "Thank You.",
        "zh": "謝謝。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 4,
        "start": 23.7,
        "end": 30,
        "en": "I am honored to be with you today at your commencement.",
        "zh": "我很榮幸今天能和你們一起參加你們的畢業典禮。",
        "grammarNote": "💡 核心用字：「honored」（honored adj.）在此表達「深感榮幸的」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "honored",
            "lemma": "honored",
            "pos": "adj.",
            "phonetic": "/ˈɑnɚd/",
            "meaning": "深感榮幸的（演講與外商會議最經典的開場句型：I am honored to be with you today）",
            "level": "B2 演講與商務禮儀",
            "exampleEn": "I am deeply honored to share our research findings with this global community.",
            "exampleZh": "我深感榮幸能與這個全球社群分享我們的研究成果。"
          },
          {
            "word": "commencement",
            "lemma": "commencement",
            "pos": "n.",
            "phonetic": "/kəˈmɛnsmənt/",
            "meaning": "畢業典禮；人生新開端（源自法語動詞 commence「開始」，寓意畢業不是結束，而是人生新篇章的起點）",
            "level": "C1 學術演講字彙",
            "exampleEn": "At the Stanford commencement address, Steve Jobs shared three defining stories from his life.",
            "exampleZh": "在史丹佛大學畢業典禮演講中，賈伯斯分享了他人生中三個關鍵的故事。"
          }
        ]
      },
      {
        "id": 5,
        "start": 30,
        "end": 32.7,
        "en": "From one of the finest universities in the world.",
        "zh": "來自世界上最好的大學之一。",
        "grammarNote": "🔊 連音技巧：「one of」尾音 /n/ 直接滑接母音，連讀為 /ˈwʌnəv/",
        "keywords": []
      },
      {
        "id": 6,
        "start": 35.6,
        "end": 41.6,
        "en": "Truth be told I never graduated from college.",
        "zh": "說實話，我從未大學畢業。",
        "grammarNote": "🎯 片語搭配：「Truth be told」意為「說實話、坦白說」，建議整組打包記憶套用 ｜ 💬 口語轉折：句首「Truth be told」是母語講者用來自然切換視角、預告重點或拉近聽眾距離的語氣路標",
        "keywords": [
          {
            "word": "Truth be told",
            "lemma": "truth be told",
            "pos": "phr.",
            "phonetic": "/truθ bi toʊld/",
            "meaning": "說實話、坦白說（母語者在演講或分享個人故事時的經典破題轉折，語氣真誠有張力）",
            "level": "演講高頻片語",
            "exampleEn": "Truth be told, our initial prototype failed three times before we found the right architecture.",
            "exampleZh": "說實話，我們的初代原型失敗了三次，才找到正確的系統架構。"
          },
          {
            "word": "graduated",
            "lemma": "graduate",
            "pos": "v./n.",
            "phonetic": "/ˈɡrædʒuˌeɪt/",
            "meaning": "畢業；大學畢業生（作動詞唸 /-eɪt/ 且必配 graduate from + 學校；作名詞唸 /-ət/）",
            "level": "B2 核心學術字彙",
            "exampleEn": "Although he never graduated from college, his curiosity shaped modern personal computing.",
            "exampleZh": "儘管他從未大學畢業，他的好奇心卻形塑了現代個人電腦的樣貌。"
          }
        ]
      },
      {
        "id": 7,
        "start": 41.6,
        "end": 45.9,
        "en": "And this is the closest I've ever gotten to a college graduation.",
        "zh": "這是我離大學畢業最近的一次。",
        "grammarNote": "🎯 片語搭配：「the closest I've ever gotten to」意為「這輩子距離⋯最近的一次」，建議整組打包記憶套用 ｜ 📐 句型結構：「the closest I've ever gotten」以最高級搭配現在完成式＋ever，用來生動強調「有史以來最⋯的一次」",
        "keywords": [
          {
            "word": "the closest I've ever gotten to",
            "lemma": "the closest ... ever gotten to",
            "pos": "phr.",
            "phonetic": "/ðə ˈkloʊsəst ... ˈɡɑtən tu/",
            "meaning": "這輩子距離⋯最近的一次（以最高級＋現在完成式＋ever＋get to 生動強調「史上最接近但未真正發生」）",
            "level": "高分口語句塊",
            "exampleEn": "Speaking at the graduation ceremony was the closest I have ever gotten to earning a college degree.",
            "exampleZh": "在畢業典禮上致詞，是我這輩子距離獲得大學學位最近的一次。"
          }
        ]
      },
      {
        "id": 8,
        "start": 48,
        "end": 51.4,
        "en": "Today I want to tell you three stories from my life.",
        "zh": "今天我想告訴你們我一生中的三個故事。",
        "grammarNote": "🔊 連音與弱讀：口語自然語速中「want to」常連讀縮約為 wanna /ˈwɑnə/",
        "keywords": []
      },
      {
        "id": 9,
        "start": 51.4,
        "end": 52,
        "en": "That's it.",
        "zh": "就是這樣。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 10,
        "start": 52,
        "end": 53.1,
        "en": "No big deal.",
        "zh": "沒什麼大不了的。",
        "grammarNote": "🎯 片語搭配：「No big deal」意為「沒什麼大不了、小事一樁」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "No big deal",
            "lemma": "no big deal",
            "pos": "phr.",
            "phonetic": "/noʊ bɪɡ dil/",
            "meaning": "沒什麼大不了、小事一樁（演講中常用來展現幽默自謙，瞬間拉近與聽眾的距離）",
            "level": "道地口語慣用語",
            "exampleEn": "Mistakes during rehearsals are no big deal as long as we learn from them.",
            "exampleZh": "彩排時出錯沒什麼大不了，只要我們能從中汲取經驗。"
          }
        ]
      },
      {
        "id": 11,
        "start": 53.1,
        "end": 54.9,
        "en": "Just three stories.",
        "zh": "只有三個故事。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 12,
        "start": 55.9,
        "end": 59.6,
        "en": "The first story is about connecting the dots.",
        "zh": "第一個故事是關於把人生的點滴串連起來。",
        "grammarNote": "🎯 片語搭配：「connecting the dots」意為「把過往的點滴串連起來、融會貫通」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "connecting the dots",
            "lemma": "connect the dots",
            "pos": "phr.",
            "phonetic": "/kəˈnɛkt ðə dɑts/",
            "meaning": "把過往的點滴串連起來、融會貫通（經典隱喻：人生當下看似無關的經歷，回頭看都會串連成有意義的軌跡）",
            "level": "核心慣用語",
            "exampleEn": "You cannot connect the dots looking forward; you can only connect them looking backward.",
            "exampleZh": "你無法預先把未來的點滴串連起來，唯有回首過往時才能看清脈絡。"
          }
        ]
      },
      {
        "id": 13,
        "start": 61,
        "end": 65.8,
        "en": "I dropped out of Reed College after the first 6 months, but then stayed around as a drop-in.",
        "zh": "前 6 個月後，我從里德學院退學，但後來留了下來。",
        "grammarNote": "🎯 片語搭配：「dropped out of」意為「休學、退學、中途退出」，建議整組打包記憶套用 ｜ 🔊 連音技巧：「out of」在美式口語中常拍音連讀作 /ˈaʊɾəv/",
        "keywords": [
          {
            "word": "dropped out of",
            "lemma": "drop out (of)",
            "pos": "phr.",
            "phonetic": "/drɑp‿aʊt/",
            "meaning": "休學、退學、中途退出（連音讀作 dro-pout；名詞 dropout 指輟學生，常搭配 drop out of college）",
            "level": "必學動詞片語",
            "exampleEn": "He decided to drop out of graduate school to launch an AI startup.",
            "exampleZh": "他決定從研究所休學，創辦一家人工智慧新創公司。"
          },
          {
            "word": "drop-in",
            "lemma": "drop in / drop-in",
            "pos": "phr.",
            "phonetic": "/drɑp‿ɪn/",
            "meaning": "旁聽、順道拜訪（動詞 drop in on a class 指不註冊學分而去旁聽課程；名詞 drop-in 指旁聽生）",
            "level": "道地片語",
            "exampleEn": "Once I dropped out, I could drop in on the calligraphy classes that truly fascinated me.",
            "exampleZh": "退學之後，我反而能去旁聽那些真正令我著迷的書法課。"
          }
        ]
      },
      {
        "id": 14,
        "start": 65.8,
        "end": 68.7,
        "en": "For another 18 months or so before I really quit.",
        "zh": "又過了18個月左右，我才真正戒菸。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 15,
        "start": 69.4,
        "end": 71.1,
        "en": "So why did I drop out?",
        "zh": "那我為什麼退學呢？",
        "grammarNote": "🎯 片語搭配：「drop out」意為「休學、退學、中途退出」，建議整組打包記憶套用 ｜ 🔊 連音技巧：「drop out」p 音直接滑向元音，自然連讀作 /drɑp‿aʊt/",
        "keywords": [
          {
            "word": "drop out",
            "lemma": "drop out (of)",
            "pos": "phr.",
            "phonetic": "/drɑp‿aʊt/",
            "meaning": "休學、退學、中途退出（連音讀作 dro-pout；名詞 dropout 指輟學生，常搭配 drop out of college）",
            "level": "必學動詞片語",
            "exampleEn": "He decided to drop out of graduate school to launch an AI startup.",
            "exampleZh": "他決定從研究所休學，創辦一家人工智慧新創公司。"
          }
        ]
      },
      {
        "id": 16,
        "start": 72.2,
        "end": 74.4,
        "en": "It started before I was born.",
        "zh": "這在我出生前就開始了。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 17,
        "start": 75.3,
        "end": 81.3,
        "en": "My biological mother was a young, unwed graduate student, and she decided to put me up for adoption.",
        "zh": "我的親生母親是一位年輕的未婚研究生，她決定將我送養。",
        "grammarNote": "🎯 片語搭配：「put me up for adoption」意為「送養、將交由他人領養」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "put me up for adoption",
            "lemma": "put up for adoption",
            "pos": "phr.",
            "phonetic": "/pʊt ʌp fɔr əˈdɑpʃən/",
            "meaning": "送養、將（嬰兒）交由他人領養（標準美語法律與生活搭配詞，動詞必配 put up for）",
            "level": "C1 敘事搭配詞",
            "exampleEn": "She decided to put her newborn baby up for adoption so the child could receive a college education.",
            "exampleZh": "她決定將剛出生的嬰兒交由他人領養，好讓孩子能獲得大學教育。"
          },
          {
            "word": "biological mother",
            "lemma": "biological mother",
            "pos": "phr.",
            "phonetic": "/ˌbaɪəˈlɑdʒɪkəl ˈmʌðɚ/",
            "meaning": "生母、血緣上的母親（對應 adoptive mother「養母」或 biological parents「生父母」）",
            "level": "B2 精準生活詞組",
            "exampleEn": "His biological mother insisted that his adoptive parents promise to send him to college.",
            "exampleZh": "他的生母堅持養父母必須承諾未來讓他上大學。"
          }
        ]
      },
      {
        "id": 18,
        "start": 82.4,
        "end": 88.6,
        "en": "She felt very strongly that I should be adopted by college graduates, so everything was all set for me to.",
        "zh": "她非常強烈地認為我應該被大學畢業生收養，所以一切都為我準備好了。",
        "grammarNote": "💡 核心用字：「adopted」（adopt v.）在此表達「採納、採用」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "adopted",
            "lemma": "adopt",
            "pos": "v.",
            "phonetic": "/əˈdɑpt/",
            "meaning": "採納、採用（新技術／制度）；領養（孩子）（注意勿與 adapt「適應、改編」混淆！）",
            "level": "B2 商務與生活雙棲",
            "exampleEn": "Enterprise teams quickly adopted the new inference stack once latency dropped below ten milliseconds.",
            "exampleZh": "一旦延遲降到十毫秒以下，企業團隊便迅速「採用」了這套新推論架構。"
          },
          {
            "word": "graduates",
            "lemma": "graduate",
            "pos": "v./n.",
            "phonetic": "/ˈɡrædʒuˌeɪt/",
            "meaning": "畢業；大學畢業生（作動詞唸 /-eɪt/ 且必配 graduate from + 學校；作名詞唸 /-ət/）",
            "level": "B2 核心學術字彙",
            "exampleEn": "Although he never graduated from college, his curiosity shaped modern personal computing.",
            "exampleZh": "儘管他從未大學畢業，他的好奇心卻形塑了現代個人電腦的樣貌。"
          }
        ]
      },
      {
        "id": 19,
        "start": 88.6,
        "end": 91.1,
        "en": "Be adopted at birth by a lawyer and his wife.",
        "zh": "出生時被律師及其妻子收養。",
        "grammarNote": "💡 核心用字：「adopted」（adopt v.）在此表達「採納、採用」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "adopted",
            "lemma": "adopt",
            "pos": "v.",
            "phonetic": "/əˈdɑpt/",
            "meaning": "採納、採用（新技術／制度）；領養（孩子）（注意勿與 adapt「適應、改編」混淆！）",
            "level": "B2 商務與生活雙棲",
            "exampleEn": "Enterprise teams quickly adopted the new inference stack once latency dropped below ten milliseconds.",
            "exampleZh": "一旦延遲降到十毫秒以下，企業團隊便迅速「採用」了這套新推論架構。"
          }
        ]
      },
      {
        "id": 20,
        "start": 91.7,
        "end": 97.5,
        "en": "Except that when I popped out they decided at the last minute that they really wanted a girl.",
        "zh": "只是當我突然出現時，他們在最後一刻決定他們真的想要一個女孩。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 21,
        "start": 97.9,
        "end": 104.5,
        "en": "So my parents, who were on a waiting list, got a call in the middle of the night asking: \"We have an unexpected.",
        "zh": "因此，我的父母在候補名單上，半夜接到電話詢問：「我們遇到了意外情況。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 22,
        "start": 104.5,
        "end": 106.9,
        "en": "Baby boy; do you want him?\"",
        "zh": "男嬰；你想要他嗎？ 」",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 23,
        "start": 107.4,
        "end": 109.5,
        "en": "They said: \"Of course.\"",
        "zh": "他們說：「當然。 」",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 24,
        "start": 109.5,
        "end": 115.3,
        "en": "My biological mother later found out that my mother had never graduated from college.",
        "zh": "我的親生母親後來發現我的母親從未大學畢業。",
        "grammarNote": "🎯 片語搭配：「biological mother」意為「生母、血緣上的母親」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "biological mother",
            "lemma": "biological mother",
            "pos": "phr.",
            "phonetic": "/ˌbaɪəˈlɑdʒɪkəl ˈmʌðɚ/",
            "meaning": "生母、血緣上的母親（對應 adoptive mother「養母」或 biological parents「生父母」）",
            "level": "B2 精準生活詞組",
            "exampleEn": "His biological mother insisted that his adoptive parents promise to send him to college.",
            "exampleZh": "他的生母堅持養父母必須承諾未來讓他上大學。"
          },
          {
            "word": "graduated",
            "lemma": "graduate",
            "pos": "v./n.",
            "phonetic": "/ˈɡrædʒuˌeɪt/",
            "meaning": "畢業；大學畢業生（作動詞唸 /-eɪt/ 且必配 graduate from + 學校；作名詞唸 /-ət/）",
            "level": "B2 核心學術字彙",
            "exampleEn": "Although he never graduated from college, his curiosity shaped modern personal computing.",
            "exampleZh": "儘管他從未大學畢業，他的好奇心卻形塑了現代個人電腦的樣貌。"
          }
        ]
      },
      {
        "id": 25,
        "start": 115.3,
        "end": 118.5,
        "en": "And that my father had never graduated from high school.",
        "zh": "而我父親從未高中畢業。",
        "grammarNote": "💡 核心用字：「graduated」（graduate v./n.）在此表達「畢業」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "graduated",
            "lemma": "graduate",
            "pos": "v./n.",
            "phonetic": "/ˈɡrædʒuˌeɪt/",
            "meaning": "畢業；大學畢業生（作動詞唸 /-eɪt/ 且必配 graduate from + 學校；作名詞唸 /-ət/）",
            "level": "B2 核心學術字彙",
            "exampleEn": "Although he never graduated from college, his curiosity shaped modern personal computing.",
            "exampleZh": "儘管他從未大學畢業，他的好奇心卻形塑了現代個人電腦的樣貌。"
          }
        ]
      }
    ],
    "quiz": [
      {
        "question": "At 52.0s in the video, which expression best completes: \"________.\"?",
        "questionZh": "在影片 52.0 秒處，講者說：「沒什麼大不了的。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "No big deal",
          "connecting the dots",
          "biological mother",
          "tuition"
        ],
        "answer": 0,
        "explanation": "原句為：「No big deal.」（沒什麼大不了的。）。家教解析：「no big deal (phr.)」意為「沒什麼大不了、小事一樁（演講中常用來展現幽默自謙，瞬間拉近與聽眾的距離）」。",
        "relatedTimestamp": 52
      },
      {
        "question": "At 136.4s in the video, which expression best completes: \"But I ________ chose a college that was almost as expensive as Stanford, and all of my working-class parents'.\"?",
        "questionZh": "在影片 136.4 秒處，講者說：「但我天真地選擇了一所幾乎與史丹佛大學和我所有工薪階層父母的大學一樣昂貴的大學。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "tuition",
          "naively",
          "turned out to be",
          "subtle"
        ],
        "answer": 1,
        "explanation": "原句為：「But I naively chose a college that was almost as expensive as Stanford, and all of my working-class parents'.」（但我天真地選擇了一所幾乎與史丹佛大學和我所有工薪階層父母的大學一樣昂貴的大學。）。家教解析：「naive (adj.)」意為「天真稚氣的、過於簡化缺乏歷練的（兩音節唸 /naɪˈiv/，也可形容演算法「樸素的基礎假設」）」。",
        "relatedTimestamp": 136.4
      },
      {
        "question": "At 243.4s in the video, which expression best completes: \"It was beautiful, historical, artistically ________ in a way that science can't capture, and I found it fascinating.\"?",
        "questionZh": "在影片 243.4 秒處，講者說：「它美麗、歷史悠久、藝術微妙，是科學無法捕捉的，我發現它很迷人。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "turned out",
          "application",
          "subtle",
          "intellectual"
        ],
        "answer": 2,
        "explanation": "原句為：「It was beautiful, historical, artistically subtle in a way that science can't capture, and I found it fascinating.」（它美麗、歷史悠久、藝術微妙，是科學無法捕捉的，我發現它很迷人。）。家教解析：「subtle (adj.)」意為「細微精妙的、不容易察覺但關鍵的（注意 b 不發音，唸 /ˈsʌtəl/！名詞為 subtlety「微妙之處」）」。",
        "relatedTimestamp": 243.4
      },
      {
        "question": "At 534.4s in the video, which expression best completes: \"________.\"?",
        "questionZh": "在影片 534.4 秒處，講者說：「不要安定下來。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "the closest I've ever gotten to",
          "destination",
          "came along",
          "Don't settle"
        ],
        "answer": 3,
        "explanation": "原句為：「Don't settle.」（不要安定下來。）。家教解析：「settle (for) (phr.)」意為「將就、妥協於（次等事物）；單用 Don't settle 則意為「絕不將就、不要輕易妥協」」。",
        "relatedTimestamp": 534.4
      },
      {
        "question": "At 762.8s in the video, which expression best completes: \"Don't let the noise of others' opinions ________ your own inner voice.\"?",
        "questionZh": "在影片 762.8 秒處，講者說：「不要讓別人意見的喧囂淹沒了你內心的聲音。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "drown out",
          "Truth be told",
          "dropped out of",
          "graduates"
        ],
        "answer": 0,
        "explanation": "原句為：「Don't let the noise of others' opinions drown out your own inner voice.」（不要讓別人意見的喧囂淹沒了你內心的聲音。）。家教解析：「drown out (phr.)」意為「蓋過、淹沒（聲音或內心的想法，例如別人的雜音蓋過自己內心的聲音）」。",
        "relatedTimestamp": 762.8
      }
    ]
  },
  {
    "id": "aircAruvnKk_tech-interview",
    "videoId": "aircAruvnKk",
    "title": "But what is a neural network? | Deep learning chapter 1",
    "channel": "3Blue1Brown",
    "thumbnail": "https://i.ytimg.com/vi/aircAruvnKk/hqdefault.jpg",
    "duration": 1106,
    "focusMode": "tech-interview",
    "transcriptSource": "youtube-innertube-android",
    "analysisSource": "cloud-bilingual-engine",
    "cached": true,
    "cachedAt": "2026-12-01T09:00:23.560Z",
    "summary": {
      "overviewZh": "已完整解析全片「But what is a neural network? | Deep learning chapter 1」（片長約 18 分鐘，共 216 個完整語句、65 個精選字詞與片語）。全片脈絡從「這是 3。 它以 28x28 像素的極低解析度編寫和渲染，但您的大腦可以輕鬆地將其識別為 ⋯」展開，中段探討「現在，如果我們將與幾乎所有像素相關的權重設為零。⋯」，最終收斂於「好的，謝謝麗莎。」。",
      "keyTakeaways": [
        "全片雙語時間軸精準同步：共 216 句中英對照字幕（4.2s 至 1105.9s），其中 216 句對齊官方繁中譯文",
        "線上家教精準標記：挑選 33 處道地片語／搭配詞與 153 個 B2–C2 核心專業字彙，自動排除簡單基礎字",
        "精煉隨堂導讀（實際句型結構 × 母語連音 IPA）與 5 題時間軸實戰測驗"
      ],
      "difficultyLevel": "B2–C1 線上家教精講版",
      "topicTags": [
        "線上家教導讀",
        "共 216 句",
        "道地片語＋進階字彙"
      ]
    },
    "subtitles": [
      {
        "id": 1,
        "start": 4.2,
        "end": 5.4,
        "en": "This is a 3.",
        "zh": "這是 3。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 2,
        "start": 6.1,
        "end": 13.7,
        "en": "It's sloppily written and rendered at an extremely low resolution of 28x28 pixels, but your brain has no trouble recognizing it as a 3.",
        "zh": "它以 28x28 像素的極低解析度編寫和渲染，但您的大腦可以輕鬆地將其識別為 3。",
        "grammarNote": "🎯 片語搭配：「has no trouble」意為「毫不費力就能⋯、做⋯完全沒問題」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "has no trouble",
            "lemma": "have no trouble (+ V-ing)",
            "pos": "phr.",
            "phonetic": "/hæv noʊ ˈtrʌbəl/",
            "meaning": "毫不費力就能⋯、做⋯完全沒問題（後接動詞 V-ing，比單說 can easily V 更道地自然）",
            "level": "實用口語結構",
            "exampleEn": "Even at a tiny 28x28 resolution, humans have no trouble recognizing the handwritten digit.",
            "exampleZh": "即使在極低的 28x28 解析度下，人類依然能毫不費力地辨識出這個手寫數字。"
          },
          {
            "word": "sloppily",
            "lemma": "sloppily",
            "pos": "adv.",
            "phonetic": "/ˈslɑpəli/",
            "meaning": "潦草地、馬虎隨便地（形容詞 sloppy 常形容字跡潦草 sloppy handwriting 或草率程式碼 sloppy code）",
            "level": "C1 生動描寫副詞",
            "exampleEn": "Even when a digit is sloppily written at low resolution, the human visual cortex decodes it instantly.",
            "exampleZh": "即使一個數字在低解析度下寫得極為「潦草」，人類視覺皮質依然能瞬間解碼辨識。"
          }
        ]
      },
      {
        "id": 3,
        "start": 14.3,
        "end": 19,
        "en": "And I want you to take a moment to appreciate how crazy it is that brains can do this so effortlessly.",
        "zh": "我希望你能花點時間體會一下大腦可以如此輕鬆地做到這一點是多麼瘋狂。",
        "grammarNote": "🎯 片語搭配：「take a moment to」意為「花一點時間細細體會」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "take a moment to",
            "lemma": "take a moment to",
            "pos": "phr.",
            "phonetic": "/teɪk‿ə ˈmoʊmənt tu/",
            "meaning": "花一點時間細細體會（演講者用來引導聽眾停下腳步、專注思考某個重點的經典句型）",
            "level": "演講引導句型",
            "exampleEn": "I want you to take a moment to appreciate how effortlessly your visual cortex recognizes patterns.",
            "exampleZh": "我希望你花一點時間細細體會：你的視覺皮質竟能如此毫不費力地辨識出圖形模式。"
          },
          {
            "word": "appreciate",
            "lemma": "appreciate",
            "pos": "v.",
            "phonetic": "/əˈpriʃiˌeɪt/",
            "meaning": "細細體會、充分意識到（其價值或難度）；感謝；增值（演講說 appreciate how crazy it is 表「深刻體會」）",
            "level": "B2 多義必學動詞",
            "exampleEn": "Studying neuroscience helps us appreciate just how sophisticated human vision really is.",
            "exampleZh": "研究神經科學能幫助我們「深刻體會」人類視覺系統究竟有多麼精密。"
          }
        ]
      },
      {
        "id": 4,
        "start": 19.7,
        "end": 27.2,
        "en": "I mean, this, this and this are also recognizable as 3s, even though the specific values of each pixel is very different from one.",
        "zh": "我的意思是，這個、這個和這個也可以被識別為 3s，儘管每個像素的特定值與一個像素有很大不同。",
        "grammarNote": "📐 邏輯轉折：運用「even though」建立對比或遞進層次，讓論述更有說服力",
        "keywords": [
          {
            "word": "recognizable",
            "lemma": "recognizable",
            "pos": "adj.",
            "phonetic": "/ˈrɛkəɡˌnaɪzəbəl/",
            "meaning": "可辨識的、認得出來的（動詞 recognize + -able「能夠被⋯的」）",
            "level": "B2 進階形容詞",
            "exampleEn": "Despite entirely different pixel values, all three images remain instantly recognizable as the number three.",
            "exampleZh": "儘管像素數值截然不同，這三張影像依然能瞬間被「辨識為」數字 3。"
          },
          {
            "word": "pixel",
            "lemma": "pixel",
            "pos": "n.",
            "phonetic": "/ˈpɪksəl/",
            "meaning": "像素（由 picture + element 組合而成的科技縮合字，數位螢幕與影像輸入的最小亮度格子）",
            "level": "B2 數位媒體與視覺字",
            "exampleEn": "Each of the 784 input neurons holds the grayscale brightness value of one pixel.",
            "exampleZh": "那 784 個輸入神經元，每一個都存有一格「像素」的灰階亮度值。"
          }
        ]
      },
      {
        "id": 5,
        "start": 27.2,
        "end": 28.3,
        "en": "Image to the next.",
        "zh": "下一張圖片。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 6,
        "start": 28.9,
        "end": 33,
        "en": "The particular light-sensitive cells in your eye that are firing when you.",
        "zh": "當您觀察時，眼睛中的特殊光敏細胞會放電。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 7,
        "start": 33,
        "end": 36.9,
        "en": "See this 3 are very different from the ones firing when you see this 3.",
        "zh": "看到這 3 與看到這 3 時開火的非常不同。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 8,
        "start": 37.5,
        "end": 42.7,
        "en": "But something in that crazy-smart visual cortex of yours resolves these as representing.",
        "zh": "但你那瘋狂聰明的視覺皮層中的某些東西將這些解析為代表。",
        "grammarNote": "💡 核心用字：「cortex」（cortex n.）在此表達「大腦皮質」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "cortex",
            "lemma": "cortex",
            "pos": "n.",
            "phonetic": "/ˈkɔrtɛks/",
            "meaning": "大腦皮質（如 visual cortex 視覺皮質、prefrontal cortex 前額葉皮質）",
            "level": "C1 神經科學與 AI 術語",
            "exampleEn": "Convolutional neural networks were originally inspired by how the biological visual cortex processes edges.",
            "exampleZh": "卷積神經網路最初的靈感，正是來自生物「視覺皮質」處理邊緣特徵的方式。"
          },
          {
            "word": "representing",
            "lemma": "represent",
            "pos": "v.",
            "phonetic": "/ˌrɛprəˈzɛnt/",
            "meaning": "代表、符號化表徵；展現（名詞 representation 在 AI 中特指資料經過編碼後的「語意表徵」）",
            "level": "B2 核心雙棲動詞",
            "exampleEn": "High-dimensional vectors can represent semantic concepts inside an embedding space.",
            "exampleZh": "高維向量能夠在嵌入空間中「表徵」抽象的語意概念。"
          }
        ]
      },
      {
        "id": 9,
        "start": 42.7,
        "end": 48.3,
        "en": "The same idea, while at the same time recognizing other images as their own distinct ideas.",
        "zh": "同樣的想法，同時將其他圖像視為自己獨特的想法。",
        "grammarNote": "💡 核心用字：「recognizing」（recognize v.）在此表達「辨識出、認出」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "recognizing",
            "lemma": "recognize",
            "pos": "v.",
            "phonetic": "/ˈrɛkəɡˌnaɪz/",
            "meaning": "辨識出、認出；承認肯定（衍生字 pattern recognition「模式辨識」）",
            "level": "B2 認知與 AI 核心動詞",
            "exampleEn": "A well-trained neural network can recognize handwritten digits with over 99% accuracy.",
            "exampleZh": "訓練精良的神經網路能以超過 99% 的準確率「辨識」手寫數字。"
          },
          {
            "word": "distinct",
            "lemma": "distinct",
            "pos": "adj.",
            "phonetic": "/dɪˈstɪŋkt/",
            "meaning": "截然不同的、獨特分明的（強調兩者之間界線清晰、毫不混淆；名詞 distinction）",
            "level": "B2 學術與精準描述",
            "exampleEn": "The visual cortex separates similar patterns into distinct conceptual categories.",
            "exampleZh": "視覺皮質能將相似的圖案區分為「截然不同」的概念類別。"
          }
        ]
      },
      {
        "id": 10,
        "start": 49.2,
        "end": 54.6,
        "en": "But if I told you, hey, sit down and write for me a program that takes in a grid of.",
        "zh": "但如果我告訴你，嘿，坐下來為我寫一個接受網格的程式。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 11,
        "start": 54.6,
        "end": 59.1,
        "en": "28x28 pixels like this and outputs a single number between 0 and 10.",
        "zh": "像這樣的 28x28 像素並輸出 0 到 10 之間的單一數字。",
        "grammarNote": "💡 核心用字：「pixels」（pixel n.）在此表達「像素」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "pixels",
            "lemma": "pixel",
            "pos": "n.",
            "phonetic": "/ˈpɪksəl/",
            "meaning": "像素（由 picture + element 組合而成的科技縮合字，數位螢幕與影像輸入的最小亮度格子）",
            "level": "B2 數位媒體與視覺字",
            "exampleEn": "Each of the 784 input neurons holds the grayscale brightness value of one pixel.",
            "exampleZh": "那 784 個輸入神經元，每一個都存有一格「像素」的灰階亮度值。"
          }
        ]
      },
      {
        "id": 12,
        "start": 59.1,
        "end": 66.2,
        "en": "Telling you what it thinks the digit is, well the task goes from comically trivial to dauntingly difficult.",
        "zh": "告訴你它認為數字是什麼，任務從可笑的瑣碎變成了令人畏懼的困難。",
        "grammarNote": "💡 核心用字：「comically」（comically adv.）在此表達「荒謬可笑地、滑稽地」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "comically",
            "lemma": "comically",
            "pos": "adv.",
            "phonetic": "/ˈkɑmɪkli/",
            "meaning": "荒謬可笑地、滑稽地（用來形成強烈反差，如 comically trivial「簡單到好笑」）",
            "level": "C1 生動修辭副詞",
            "exampleEn": "Without machine learning, our hand-coded image classifier performed comically poorly.",
            "exampleZh": "在沒有機器學習的情況下，我們手寫規則的影像分類器表現得「滑稽地」差勁。"
          },
          {
            "word": "trivial",
            "lemma": "trivial",
            "pos": "adj.",
            "phonetic": "/ˈtrɪviəl/",
            "meaning": "輕而易舉的、微不足道的（工程師極常用 non-trivial 形容「絕非顯而易見、頗具技術難度」）",
            "level": "C1 科技與學術高頻字",
            "exampleEn": "What feels trivial to the human brain can be dauntingly difficult to express as explicit code.",
            "exampleZh": "對人類大腦而言「輕而易舉」的事，若要寫成明確的程式規則卻可能困難重重。"
          }
        ]
      },
      {
        "id": 13,
        "start": 67.2,
        "end": 70.9,
        "en": "Unless you've been living under a rock, I think I hardly need to motivate the relevance.",
        "zh": "除非你一直住在岩石下，否則我想我幾乎不需要激發相關性。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 14,
        "start": 70.9,
        "end": 74.6,
        "en": "And importance of machine learning and neural networks to the present and to the future.",
        "zh": "以及機器學習和神經網路對現在和未來的重要性。",
        "grammarNote": "🎯 片語搭配：「neural networks」意為「類神經網路」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "neural networks",
            "lemma": "neural network",
            "pos": "phr.",
            "phonetic": "/ˈnʊrəl ˈnɛtwɝk/",
            "meaning": "類神經網路（受生物大腦神經元連結啟發的多層數學模型，能從海量資料中自動學習特徵）",
            "level": "AI 核心基礎詞組",
            "exampleEn": "A deep neural network composes many simple layers into a remarkably expressive function.",
            "exampleZh": "深度類神經網路將許多簡單網路層堆疊組合，構成極具表達力的數學函數。"
          }
        ]
      },
      {
        "id": 15,
        "start": 75.1,
        "end": 79,
        "en": "But what I want to do here is show you what a neural network actually is.",
        "zh": "但我在這裡想做的是向您展示神經網路實際上是什麼。",
        "grammarNote": "🎯 片語搭配：「neural network」意為「類神經網路」，建議整組打包記憶套用 ｜ 📐 強調句型：以名詞子句「But what I want to do here is...」作為主詞，把焦點資訊推向動詞後方強調",
        "keywords": [
          {
            "word": "neural network",
            "lemma": "neural network",
            "pos": "phr.",
            "phonetic": "/ˈnʊrəl ˈnɛtwɝk/",
            "meaning": "類神經網路（受生物大腦神經元連結啟發的多層數學模型，能從海量資料中自動學習特徵）",
            "level": "AI 核心基礎詞組",
            "exampleEn": "A deep neural network composes many simple layers into a remarkably expressive function.",
            "exampleZh": "深度類神經網路將許多簡單網路層堆疊組合，構成極具表達力的數學函數。"
          }
        ]
      },
      {
        "id": 16,
        "start": 79,
        "end": 84.5,
        "en": "Assuming no background, and to help visualize what it's doing, not as a buzzword but as a piece of math.",
        "zh": "假設沒有背景，並幫助視覺化它正在做什麼，不是作為一個流行詞，而是作為一段數學。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 17,
        "start": 85,
        "end": 88.8,
        "en": "My hope is that you come away feeling like the structure itself is motivated.",
        "zh": "我希望你在離開時感覺這個結構本身是有動力的。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 18,
        "start": 88.8,
        "end": 94.3,
        "en": "And to feel like you know what it means when you read, or you hear about a neural network quote-unquote learning.",
        "zh": "當你閱讀或聽到神經網路引用-非引用學習時，感覺你知道它意味著什麼。",
        "grammarNote": "🎯 片語搭配：「neural network」意為「類神經網路」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "neural network",
            "lemma": "neural network",
            "pos": "phr.",
            "phonetic": "/ˈnʊrəl ˈnɛtwɝk/",
            "meaning": "類神經網路（受生物大腦神經元連結啟發的多層數學模型，能從海量資料中自動學習特徵）",
            "level": "AI 核心基礎詞組",
            "exampleEn": "A deep neural network composes many simple layers into a remarkably expressive function.",
            "exampleZh": "深度類神經網路將許多簡單網路層堆疊組合，構成極具表達力的數學函數。"
          }
        ]
      },
      {
        "id": 19,
        "start": 95.4,
        "end": 100.3,
        "en": "This video is just going to be devoted to the structure component of that, and the following one is going to tackle learning.",
        "zh": "這段影片將專門討論其結構部分，下面的影片將討論學習問題。",
        "grammarNote": "🔊 連音與弱讀：表「將要」時「going to」母語口語常弱化連讀為 gonna /ˈɡʌnə/",
        "keywords": [
          {
            "word": "component",
            "lemma": "component",
            "pos": "n.",
            "phonetic": "/kəmˈpoʊnənt/",
            "meaning": "組成元件、零組件、子模組（軟體 UI 元件或系統拆解後的關鍵構成部分）",
            "level": "B2 工程與系統必備字",
            "exampleEn": "Complex neural representations break down visual objects into reusable geometric components.",
            "exampleZh": "複雜的神經表徵會將視覺物體拆解為可重複組合的幾何「元件」。"
          }
        ]
      },
      {
        "id": 20,
        "start": 101,
        "end": 106,
        "en": "What we're going to do is put together a neural network that can learn to recognize handwritten digits.",
        "zh": "我們要做的是建立一個可以學習辨識手寫數字的神經網路。",
        "grammarNote": "🎯 片語搭配：「neural network」意為「類神經網路」，建議整組打包記憶套用 ｜ 📐 強調句型：以名詞子句「What we're going to do is...」作為主詞，把焦點資訊推向動詞後方強調",
        "keywords": [
          {
            "word": "neural network",
            "lemma": "neural network",
            "pos": "phr.",
            "phonetic": "/ˈnʊrəl ˈnɛtwɝk/",
            "meaning": "類神經網路（受生物大腦神經元連結啟發的多層數學模型，能從海量資料中自動學習特徵）",
            "level": "AI 核心基礎詞組",
            "exampleEn": "A deep neural network composes many simple layers into a remarkably expressive function.",
            "exampleZh": "深度類神經網路將許多簡單網路層堆疊組合，構成極具表達力的數學函數。"
          },
          {
            "word": "recognize",
            "lemma": "recognize",
            "pos": "v.",
            "phonetic": "/ˈrɛkəɡˌnaɪz/",
            "meaning": "辨識出、認出；承認肯定（衍生字 pattern recognition「模式辨識」）",
            "level": "B2 認知與 AI 核心動詞",
            "exampleEn": "A well-trained neural network can recognize handwritten digits with over 99% accuracy.",
            "exampleZh": "訓練精良的神經網路能以超過 99% 的準確率「辨識」手寫數字。"
          }
        ]
      },
      {
        "id": 21,
        "start": 109.4,
        "end": 114.2,
        "en": "This is a somewhat classic example for introducing the topic, and I'm happy to stick with the status quo here.",
        "zh": "這是介紹主題的一個有點經典的範例，我很樂意在這裡保持現狀。",
        "grammarNote": "🎯 片語搭配：「stick with」意為「堅持下去、持續練習」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "stick with",
            "lemma": "stick with",
            "pos": "phr.",
            "phonetic": "/stɪk wɪð/",
            "meaning": "堅持下去、持續練習（不半途而廢，繼續維持同一個計畫、習慣或做法）",
            "level": "實用口語片語",
            "exampleEn": "Commit to practicing for at least twenty hours so you stick with it past the frustration barrier.",
            "exampleZh": "承諾自己至少練習二十小時，讓自己能堅持度過初期的挫折門檻。"
          }
        ]
      },
      {
        "id": 22,
        "start": 114.2,
        "end": 117.5,
        "en": "Because at the end of the two videos I want to point you to a couple good.",
        "zh": "因為在這兩個影片的最後，我想向您指出一些好的內容。",
        "grammarNote": "🔊 連音與弱讀：口語自然語速中「want to」常連讀縮約為 wanna /ˈwɑnə/",
        "keywords": []
      },
      {
        "id": 23,
        "start": 117.5,
        "end": 123.1,
        "en": "Resources where you can learn more, and where you can download the code that does this and play with it on your own computer.",
        "zh": "您可以在其中了解更多信息，也可以下載執行此操作的程式碼並在您自己的電腦上使用它的資源。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 24,
        "start": 125,
        "end": 132.3,
        "en": "There are many many variants of neural networks, and in recent years there's been sort of a boom in research towards these variants.",
        "zh": "神經網路有很多變體，近年來對這些變體的研究出現了一定程度的繁榮。",
        "grammarNote": "🎯 片語搭配：「neural networks」意為「類神經網路」，建議整組打包記憶套用 ｜ 🔊 連音與弱讀：「sort of」在美式口語常連讀弱化為 sorta /ˈsɔrɾə/",
        "keywords": [
          {
            "word": "neural networks",
            "lemma": "neural network",
            "pos": "phr.",
            "phonetic": "/ˈnʊrəl ˈnɛtwɝk/",
            "meaning": "類神經網路（受生物大腦神經元連結啟發的多層數學模型，能從海量資料中自動學習特徵）",
            "level": "AI 核心基礎詞組",
            "exampleEn": "A deep neural network composes many simple layers into a remarkably expressive function.",
            "exampleZh": "深度類神經網路將許多簡單網路層堆疊組合，構成極具表達力的數學函數。"
          },
          {
            "word": "variants",
            "lemma": "variant",
            "pos": "n./adj.",
            "phonetic": "/ˈvɛriənt/",
            "meaning": "變體、衍生型號、變異（源自動詞 vary；軟體或晶片常說 high-memory variant「大記憶體衍生款」）",
            "level": "B2 科學與產品名詞",
            "exampleEn": "There are dozens of subtle variants of the modern transformer architecture in production today.",
            "exampleZh": "當今實際應用中有數十種現代 Transformer 架構的「變體」。"
          }
        ]
      },
      {
        "id": 25,
        "start": 132.3,
        "end": 139.2,
        "en": "But in these two introductory videos you and I are just going to look at the simplest plain vanilla form with no added frills.",
        "zh": "但在這兩個介紹影片中，你和我只是要看看最簡單的普通形式，沒有任何額外的裝飾。",
        "grammarNote": "🔊 連音與弱讀：表「將要」時「going to」母語口語常弱化連讀為 gonna /ˈɡʌnə/",
        "keywords": []
      }
    ],
    "quiz": [
      {
        "question": "At 70.9s in the video, which expression best completes: \"And importance of machine learning and ________ to the present and to the future.\"?",
        "questionZh": "在影片 70.9 秒處，講者說：「以及機器學習和神經網路對現在和未來的重要性。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "neural networks",
          "distinct",
          "recognize",
          "corresponding"
        ],
        "answer": 0,
        "explanation": "原句為：「And importance of machine learning and neural networks to the present and to the future.」（以及機器學習和神經網路對現在和未來的重要性。）。家教解析：「neural network (phr.)」意為「類神經網路（受生物大腦神經元連結啟發的多層數學模型，能從海量資料中自動學習特徵）」。",
        "relatedTimestamp": 70.9
      },
      {
        "question": "At 298.1s in the video, which expression best completes: \"Now the network I'm showing here has already been trained to ________ digits, and let me show you what I mean by that.\"?",
        "questionZh": "在影片 298.1 秒處，講者說：「現在我在這裡展示的網路已經接受過識別數字的訓練，讓我向您展示我的意思。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "abstraction",
          "recognize",
          "squishes",
          "biases"
        ],
        "answer": 1,
        "explanation": "原句為：「Now the network I'm showing here has already been trained to recognize digits, and let me show you what I mean by that.」（現在我在這裡展示的網路已經接受過識別數字的訓練，讓我向您展示我的意思。）。家教解析：「recognize (v.)」意為「辨識出、認出；承認肯定（衍生字 pattern recognition「模式辨識」）」。",
        "relatedTimestamp": 298.1
      },
      {
        "question": "At 593.9s in the video, which expression best completes: \"To adding up the values of the ________ just in the region that we care about.\"?",
        "questionZh": "在影片 593.9 秒處，講者說：「將我們關心的區域中的像素值相加。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "trivial",
          "representing",
          "pixel",
          "variants"
        ],
        "answer": 2,
        "explanation": "原句為：「To adding up the values of the pixel just in the region that we care about.」（將我們關心的區域中的像素值相加。）。家教解析：「pixel (n.)」意為「像素（由 picture + element 組合而成的科技縮合字，數位螢幕與影像輸入的最小亮度格子）」。",
        "relatedTimestamp": 593.9
      },
      {
        "question": "At 820.5s in the video, which expression best completes: \"Organize all of the ________ from one layer into a column as a vector.\"?",
        "questionZh": "在影片 820.5 秒處，講者說：「將一層的所有活化組織成一列作為向量。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "biases",
          "abstraction",
          "squishes",
          "activations"
        ],
        "answer": 3,
        "explanation": "原句為：「Organize all of the activations from one layer into a column as a vector.」（將一層的所有活化組織成一列作為向量。）。家教解析：「activation (n.)」意為「激活值、活化程度（神經網路中每個神經元輸出的數值，決定其對下一層的興奮貢獻度）」。",
        "relatedTimestamp": 820.5
      },
      {
        "question": "At 967.3s in the video, which expression best completes: \"I mean if it were any simpler, what hope would we have that it could take on the challenge of ________ digits?\"?",
        "questionZh": "在影片 967.3 秒處，講者說：「我的意思是，如果它再簡單一點，我們對它能夠應對辨識數字的挑戰還有什麼希望呢？」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "recognizing",
          "sigmoids",
          "appreciate",
          "pixels"
        ],
        "answer": 0,
        "explanation": "原句為：「I mean if it were any simpler, what hope would we have that it could take on the challenge of recognizing digits?」（我的意思是，如果它再簡單一點，我們對它能夠應對辨識數字的挑戰還有什麼希望呢？）。家教解析：「recognize (v.)」意為「辨識出、認出；承認肯定（衍生字 pattern recognition「模式辨識」）」。",
        "relatedTimestamp": 967.3
      }
    ]
  },
  {
    "id": "arj7oStGLkU_tech-interview",
    "videoId": "arj7oStGLkU",
    "title": "Inside the Mind of a Master Procrastinator | Tim Urban | TED",
    "channel": "TED",
    "thumbnail": "https://i.ytimg.com/vi/arj7oStGLkU/hqdefault.jpg",
    "duration": 835,
    "focusMode": "tech-interview",
    "transcriptSource": "youtube-innertube-android",
    "analysisSource": "cloud-bilingual-engine",
    "cached": true,
    "cachedAt": "2026-12-01T09:00:23.564Z",
    "summary": {
      "overviewZh": "已完整解析全片「Inside the Mind of a Master Procrastinator | Tim Urban | TED」（片長約 14 分鐘，共 180 個完整語句、32 個精選字詞與片語）。全片脈絡從「所以在大學裡。 我是政府專業的，這意味著我必須寫很多論文。⋯」展開，中段探討「但其他時候，做更困難、更不愉快的事更有意義。⋯」，最終收斂於「謝謝。」。",
      "keyTakeaways": [
        "全片雙語時間軸精準同步：共 180 句中英對照字幕（12.6s 至 834.6s），其中 180 句對齊官方繁中譯文",
        "線上家教精準標記：挑選 15 處道地片語／搭配詞與 52 個 B2–C2 核心專業字彙，自動排除簡單基礎字",
        "精煉隨堂導讀（實際句型結構 × 母語連音 IPA）與 5 題時間軸實戰測驗"
      ],
      "difficultyLevel": "B2–C1 線上家教精講版",
      "topicTags": [
        "線上家教導讀",
        "共 180 句",
        "道地片語＋進階字彙"
      ]
    },
    "subtitles": [
      {
        "id": 1,
        "start": 12.6,
        "end": 14,
        "en": "So in college.",
        "zh": "所以在大學裡。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 2,
        "start": 15.3,
        "end": 19.4,
        "en": "I was a government major, which means I had to write a lot of papers.",
        "zh": "我是政府專業的，這意味著我必須寫很多論文。",
        "grammarNote": "📐 關係子句：「, which means I had to write a lot of pap...」為非限定用法，順勢補充前面整個子句所帶來的結果或評價 ｜ 🔊 連音技巧：「a lot of」常連成單一語塊 /əˈlɑɾəv/（of 輕弱化）",
        "keywords": []
      },
      {
        "id": 3,
        "start": 19.4,
        "end": 23.9,
        "en": "Now, when a normal student writes a paper, they might spread the work out a little like this.",
        "zh": "現在，當一個普通學生寫論文時，他們可能會像這樣展開工作。",
        "grammarNote": "🎯 片語搭配：「spread the work out」意為「平均分配、分散開來」，建議整組打包記憶套用 ｜ 💬 口語轉折：句首「Now」是母語講者用來自然切換視角、預告重點或拉近聽眾距離的語氣路標",
        "keywords": [
          {
            "word": "spread the work out",
            "lemma": "spread (something) out",
            "pos": "phr.",
            "phonetic": "/sprɛd‿aʊt/",
            "meaning": "平均分配、分散開來（把工作量或時間分攤開，避免集中在最後一刻）",
            "level": "實用動詞片語",
            "exampleEn": "Instead of cramming at the last minute, try to spread the workload out evenly across the sprint.",
            "exampleZh": "與其在最後一刻臨時抱佛腳，不如把工作量平均分攤到整個開發衝刺期。"
          }
        ]
      },
      {
        "id": 4,
        "start": 23.9,
        "end": 25,
        "en": "So, you know --.",
        "zh": "所以，你知道——。",
        "grammarNote": "💬 口語轉折：句首「So」是母語講者用來自然切換視角、預告重點或拉近聽眾距離的語氣路標",
        "keywords": []
      },
      {
        "id": 5,
        "start": 26.8,
        "end": 32.4,
        "en": "You get started maybe a little slowly, but you get enough done in the first week that, with some heavier days later on.",
        "zh": "你開始的時候可能會有點慢，但你在第一週就完成了足夠的工作，之後的幾天會更繁重。",
        "grammarNote": "🎯 片語搭配：「get started」意為「開始動工、著手進行」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "get started",
            "lemma": "get started",
            "pos": "phr.",
            "phonetic": "/ɡɛt ˈstɑrtəd/",
            "meaning": "開始動工、著手進行（比單用動詞 start 更有「克服惰性、正式啟動」的行動感）",
            "level": "口語高頻片語",
            "exampleEn": "The hardest part of any complex project is simply sitting down to get started.",
            "exampleZh": "任何複雜專案最困難的部分，往往只是坐下來開始動工的那一刻。"
          }
        ]
      },
      {
        "id": 6,
        "start": 32.5,
        "end": 34.6,
        "en": "Everything gets done, things stay civil.",
        "zh": "一切都完成了，一切都保持文明。",
        "grammarNote": "💡 核心用字：「civil」（civil adj.）在此表達「體面的、文明有秩序的」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "civil",
            "lemma": "civil",
            "pos": "adj.",
            "phonetic": "/ˈsɪvəl/",
            "meaning": "體面的、文明有秩序的（除「公民的」之外，things stay civil 指「生活仍維持體面秩序，尚未熬夜崩潰」）",
            "level": "B2 多義高雅字彙",
            "exampleEn": "When we distribute tasks evenly across the sprint, everything gets done and things stay civil.",
            "exampleZh": "當我們把任務平均分配到衝刺週期中，工作節奏依然從容「體面」。"
          }
        ]
      },
      {
        "id": 7,
        "start": 35.9,
        "end": 38.1,
        "en": "And I would want to do that like that.",
        "zh": "我也想那樣做。",
        "grammarNote": "🔊 連音與弱讀：口語自然語速中「want to」常連讀縮約為 wanna /ˈwɑnə/",
        "keywords": []
      },
      {
        "id": 8,
        "start": 38.1,
        "end": 39.3,
        "en": "That would be the plan.",
        "zh": "這就是計劃。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 9,
        "start": 39.4,
        "end": 46.3,
        "en": "I would have it all ready to go, but then, actually, the paper would come along, and then I would kind of do this.",
        "zh": "我會把一切準備好，然後，實際上，論文會出現，然後我會這樣做。",
        "grammarNote": "🎯 片語搭配：「come along」意為「出現、隨之到來」，建議整組打包記憶套用 ｜ 🔊 連音與弱讀：「kind of」在自然對話常連讀縮約為 kinda /ˈkaɪndə/",
        "keywords": [
          {
            "word": "come along",
            "lemma": "come along",
            "pos": "phr.",
            "phonetic": "/kʌm əˈlɔŋ/",
            "meaning": "出現、隨之到來（機會、挑戰或任務）；亦可指「進展順利」或「同行」",
            "level": "道地口語動詞片語",
            "exampleEn": "Whenever a major project came along, my carefully planned schedule went out the window.",
            "exampleZh": "每當有大型專案出現時，我原本精心規劃的時程表就會瞬間破功。"
          }
        ]
      },
      {
        "id": 10,
        "start": 48.8,
        "end": 50.9,
        "en": "And that would happen every single paper.",
        "zh": "每一篇論文都會發生這種情況。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 11,
        "start": 51.6,
        "end": 57.8,
        "en": "But then came my 90-page senior thesis, a paper you're supposed to spend a year on.",
        "zh": "但接下來是我 90 頁的高級論文，這篇論文你應該花一年的時間。",
        "grammarNote": "🎯 片語搭配：「senior thesis」意為「大四畢業論文」，建議整組打包記憶套用 ｜ 🔊 連音與弱讀：「supposed to」尾音 d 常與 t 同化合併，連讀為 /səˈpoʊstə/",
        "keywords": [
          {
            "word": "senior thesis",
            "lemma": "senior thesis",
            "pos": "phr.",
            "phonetic": "/ˈsinjɚ ˈθisɪs/",
            "meaning": "大四畢業論文（美國大學稱大四為 senior year，畢業大型研究論文即為 senior thesis）",
            "level": "校園與學術核心詞組",
            "exampleEn": "Writing a ninety-page senior thesis requires months of structured research and outlining.",
            "exampleZh": "撰寫一篇長達九十頁的大四畢業論文，需要數個月有系統的研究與大綱規劃。"
          }
        ]
      },
      {
        "id": 12,
        "start": 57.9,
        "end": 61.5,
        "en": "And I knew for a paper like that, my normal work flow was not an option.",
        "zh": "我知道對於這樣的論文，我的正常工作流程不是一個選擇。",
        "grammarNote": "🎯 片語搭配：「not an option」意為「絕不可行、不在考慮範圍內」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "not an option",
            "lemma": "not an option",
            "pos": "phr.",
            "phonetic": "/nɑt‿ən ˈɑpʃən/",
            "meaning": "絕不可行、不在考慮範圍內（用來堅決表達某個做法行不通，例如 Failure is not an option）",
            "level": "職場果斷表達",
            "exampleEn": "For a mission-critical system, downtime is simply not an option.",
            "exampleZh": "對於關鍵任務系統而言，停機是絕對不可行的。"
          }
        ]
      },
      {
        "id": 13,
        "start": 61.5,
        "end": 62.9,
        "en": "It was way too big a project.",
        "zh": "這是一個太大的項目。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 14,
        "start": 62.9,
        "end": 67.3,
        "en": "So I planned things out, and I decided I kind of had to go something like this.",
        "zh": "所以我計劃好了事情，我決定我必須這樣做。",
        "grammarNote": "🔊 連音與弱讀：「kind of」在自然對話常連讀縮約為 kinda /ˈkaɪndə/",
        "keywords": []
      },
      {
        "id": 15,
        "start": 67.8,
        "end": 69.2,
        "en": "This is how the year would go.",
        "zh": "這一年就這樣過去了。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 16,
        "start": 69.3,
        "end": 73.6,
        "en": "So I'd start off light, and I'd bump it up in the middle months.",
        "zh": "所以我會從輕的開始，然後在中間的幾個月裡加大力度。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 17,
        "start": 73.6,
        "end": 77.7,
        "en": "And then at the end, I would kick it up into high gear just like a little staircase.",
        "zh": "然後在最後，我會把它踢到高速檔，就像一個小樓梯一樣。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 18,
        "start": 77.7,
        "end": 79.8,
        "en": "How hard could it be to walk up the stairs?",
        "zh": "走上樓梯有多難？",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 19,
        "start": 80.2,
        "end": 81.5,
        "en": "No big deal, right?",
        "zh": "沒什麼大不了的，對吧？",
        "grammarNote": "🎯 片語搭配：「No big deal」意為「沒什麼大不了、小事一樁」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "No big deal",
            "lemma": "no big deal",
            "pos": "phr.",
            "phonetic": "/noʊ bɪɡ dil/",
            "meaning": "沒什麼大不了、小事一樁（演講中常用來展現幽默自謙，瞬間拉近與聽眾的距離）",
            "level": "道地口語慣用語",
            "exampleEn": "Mistakes during rehearsals are no big deal as long as we learn from them.",
            "exampleZh": "彩排時出錯沒什麼大不了，只要我們能從中汲取經驗。"
          }
        ]
      },
      {
        "id": 20,
        "start": 83.1,
        "end": 84.9,
        "en": "But then, the funniest thing happened.",
        "zh": "但隨後，最有趣的事情發生了。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 21,
        "start": 84.9,
        "end": 86.2,
        "en": "Those first few months?",
        "zh": "最初的幾個月？",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 22,
        "start": 86.8,
        "end": 89.6,
        "en": "They came and went, and I couldn't quite do stuff.",
        "zh": "他們來來去去，我卻無能為力。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 23,
        "start": 89.6,
        "end": 91.4,
        "en": "So we had an awesome new revised plan.",
        "zh": "所以我們有了一個很棒的新修訂計劃。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 24,
        "start": 92.7,
        "end": 93.8,
        "en": "And then --.",
        "zh": "然後——。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 25,
        "start": 95.7,
        "end": 102.6,
        "en": "But then those middle months actually went by, and I didn't really write words, and so we were here.",
        "zh": "但中間的幾個月實際上過去了，我並沒有真正寫過文字，所以我們就在這裡。",
        "grammarNote": "",
        "keywords": []
      }
    ],
    "quiz": [
      {
        "question": "At 39.4s in the video, which expression best completes: \"I would have it all ready to go, but then, actually, the paper would ________, and then I would kind of do this.\"?",
        "questionZh": "在影片 39.4 秒處，講者說：「我會把一切準備好，然後，實際上，論文會出現，然後我會這樣做。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "come along",
          "No big deal",
          "hypothesis",
          "conflict"
        ],
        "answer": 0,
        "explanation": "原句為：「I would have it all ready to go, but then, actually, the paper would come along, and then I would kind of do this.」（我會把一切準備好，然後，實際上，論文會出現，然後我會這樣做。）。家教解析：「come along (phr.)」意為「出現、隨之到來（機會、挑戰或任務）；亦可指「進展順利」或「同行」」。",
        "relatedTimestamp": 39.4
      },
      {
        "question": "At 252.4s in the video, which expression best completes: \"So the ________ Decision-Maker will make the rational decision to do something productive, but the Monkey doesn't like that plan.\"?",
        "questionZh": "在影片 252.4 秒處，講者說：「所以理性決策者會做出理性的決定去做一些有生產力的事情，但猴子不喜歡這個計畫。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "Makes Sense",
          "Rational",
          "dormant",
          "spectator"
        ],
        "answer": 1,
        "explanation": "原句為：「So the Rational Decision-Maker will make the rational decision to do something productive, but the Monkey doesn't like that plan.」（所以理性決策者會做出理性的決定去做一些有生產力的事情，但猴子不喜歡這個計畫。）。家教解析：「rational (adj.)」意為「理性的、合理的（具備長遠規劃與邏輯判斷力的；反義詞 irrational「非理性的」）」。",
        "relatedTimestamp": 252.4
      },
      {
        "question": "At 454.4s in the video, which expression best completes: \"Now, the Panic Monster is ________ most of the time.\"?",
        "questionZh": "在影片 454.4 秒處，講者說：「現在，恐慌怪物大部分時間都處於休眠狀態。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "not an option",
          "spread the work out",
          "dormant",
          "hypothesis"
        ],
        "answer": 2,
        "explanation": "原句為：「Now, the Panic Monster is dormant most of the time.」（現在，恐慌怪物大部分時間都處於休眠狀態。）。家教解析：「dormant (adj.)」意為「休眠中的、暫時蟄伏不動的（源自拉丁文 dormire「睡覺」，可形容火山休眠或大腦裡平時沉睡的警覺系統）」。",
        "relatedTimestamp": 454.4
      },
      {
        "question": "At 664.0s in the video, which expression best completes: \"And when there's ________, the effects of procrastination are contained to the short term because the Panic Monster gets involved.\"?",
        "questionZh": "在影片 664.0 秒處，講者說：「當有最後期限時，拖延的影響會被限制在短期內，因為恐慌怪物會介入。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "frustration",
          "makes sense",
          "dread",
          "deadlines"
        ],
        "answer": 3,
        "explanation": "原句為：「And when there's deadlines, the effects of procrastination are contained to the short term because the Panic Monster gets involved.」（當有最後期限時，拖延的影響會被限制在短期內，因為恐慌怪物會介入。）。家教解析：「deadline (n.)」意為「最終截止期限（搭配動詞：meet a deadline 如期趕上、miss a deadline 逾期、tight deadline 時程緊迫）」。",
        "relatedTimestamp": 664
      },
      {
        "question": "At 756.7s in the video, which expression best completes: \"So I read these emails and I had a little bit of an ________ --.\"?",
        "questionZh": "在影片 756.7 秒處，講者說：「所以我讀了這些電子郵件，我有了一點頓悟－－。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "epiphany",
          "dormant",
          "momentum",
          "come along"
        ],
        "answer": 0,
        "explanation": "原句為：「So I read these emails and I had a little bit of an epiphany --.」（所以我讀了這些電子郵件，我有了一點頓悟－－。）。家教解析：「epiphany (n.)」意為「頓悟、醍醐灌頂的靈光乍現（突然看清深刻真相或找到關鍵解答的瞬間）」。",
        "relatedTimestamp": 756.7
      }
    ]
  },
  {
    "id": "jw_o0xr8MWU_tech-interview",
    "videoId": "jw_o0xr8MWU",
    "title": "NVIDIA GTC Keynote 2026",
    "channel": "NVIDIA",
    "thumbnail": "https://i.ytimg.com/vi/jw_o0xr8MWU/hqdefault.jpg",
    "duration": 8332,
    "focusMode": "tech-interview",
    "transcriptSource": "youtube-innertube-android",
    "analysisSource": "cloud-bilingual-engine",
    "cached": true,
    "cachedAt": "2026-12-01T09:00:23.590Z",
    "summary": {
      "overviewZh": "已完整解析全片「NVIDIA GTC Keynote 2026」（片長約 139 分鐘，共 1751 個完整語句、149 個精選字詞與片語）。全片脈絡從「這就是智能的產生方式。 一種新型詞元 (Token)工廠生成器。⋯」展開，中段探討「2020年，DGX A100 Superpod成為第一台GPU超級電腦。⋯」，最終收斂於「祝大家有個精彩的 GTC 大會。」。",
      "keyTakeaways": [
        "全片雙語時間軸精準同步：共 1751 句中英對照字幕（8.4s 至 8331.6s），其中 1751 句對齊官方繁中譯文",
        "線上家教精準標記：挑選 60 處道地片語／搭配詞與 608 個 B2–C2 核心專業字彙，自動排除簡單基礎字",
        "精煉隨堂導讀（實際句型結構 × 母語連音 IPA）與 5 題時間軸實戰測驗"
      ],
      "difficultyLevel": "B2–C1 線上家教精講版",
      "topicTags": [
        "線上家教導讀",
        "共 1751 句",
        "道地片語＋進階字彙"
      ]
    },
    "subtitles": [
      {
        "id": 1,
        "start": 8.4,
        "end": 14,
        "en": "This is how intelligence is made.",
        "zh": "這就是智能的產生方式。",
        "grammarNote": "💡 核心用字：「intelligence」（intelligence n.）在此表達「智慧、智能」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "intelligence",
            "lemma": "intelligence",
            "pos": "n.",
            "phonetic": "/ɪnˈtɛlədʒəns/",
            "meaning": "智慧、智能（科技語境指 Artificial Intelligence「人工智慧」或數位智能，而非單指軍事情報）",
            "level": "B2 核心科技與認知名詞",
            "exampleEn": "Modern AI factories transform electricity and data into digital intelligence at scale.",
            "exampleZh": "現代 AI 工廠將電力與資料大規模轉化為數位「智能」。"
          }
        ]
      },
      {
        "id": 2,
        "start": 14,
        "end": 19.7,
        "en": "A new kind of factory generator of tokens.",
        "zh": "一種新型詞元 (Token)工廠生成器。",
        "grammarNote": "🔊 連音與弱讀：「kind of」在自然對話常連讀縮約為 kinda /ˈkaɪndə/",
        "keywords": []
      },
      {
        "id": 3,
        "start": 19.7,
        "end": 23.2,
        "en": "The building blocks of AI.",
        "zh": "人工智慧的建構模組。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 4,
        "start": 26,
        "end": 33.8,
        "en": "Tokens have opened a new frontier, turning data into knowledge and drawing on all we have.",
        "zh": "詞元 (Token)開闢了一個新領域，將數據轉化為知識並利用我們所擁有的一切。",
        "grammarNote": "📐 分詞構句：逗號後接「turning data into knowledge...」，省略連接詞直接帶出伴隨動作或補充結果",
        "keywords": [
          {
            "word": "frontier",
            "lemma": "frontier",
            "pos": "n.",
            "phonetic": "/frʌnˈtɪr/",
            "meaning": "前沿、新領域、疆界（AI 領域常說 frontier models「最前沿頂尖模型」或 a new frontier「全新疆界」）",
            "level": "B2 科技與演講高頻",
            "exampleEn": "Token generation has opened a new frontier in scientific discovery and industrial automation.",
            "exampleZh": "詞元生成技術已為科學探索與工業自動化開闢了全新的「前沿領域」。"
          }
        ]
      },
      {
        "id": 5,
        "start": 33.8,
        "end": 44,
        "en": "Learned. Tokens are harnessing a new wave of clean energy.",
        "zh": "學習了。詞元 (Token)正在利用新一波的清潔能源。",
        "grammarNote": "💡 核心用字：「harnessing」（harness v.）在此表達「善用、駕馭、開發利用」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "harnessing",
            "lemma": "harness",
            "pos": "v.",
            "phonetic": "/ˈhɑrnəs/",
            "meaning": "善用、駕馭、開發利用（將強大的自然力或新技術轉化為可用動能，比 use 更具掌控力與專業感）",
            "level": "C1 演講與科技精準動詞",
            "exampleEn": "Researchers are harnessing accelerated computing to simulate climate systems at kilometer resolution.",
            "exampleZh": "研究人員正「善用／駕馭」加速運算技術，以公里級的高解析度模擬全球氣候系統。"
          }
        ]
      },
      {
        "id": 6,
        "start": 44,
        "end": 51,
        "en": "And unlocking the secrets of the stars.",
        "zh": "並解開星星的秘密。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 7,
        "start": 53.2,
        "end": 55,
        "en": "In virtual worlds.",
        "zh": "在虛擬世界中。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 8,
        "start": 55,
        "end": 57.3,
        "en": "They help robots learn.",
        "zh": "它們幫助機器人學習。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 9,
        "start": 57.3,
        "end": 60.9,
        "en": "And in the physical world, perfect.",
        "zh": "在物質世界中，這是完美的。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 10,
        "start": 60.9,
        "end": 63.4,
        "en": "Forging new paths.",
        "zh": "開闢新道路。",
        "grammarNote": "🎯 片語搭配：「Forging new paths」意為「開拓新道路、開創新局」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "Forging new paths",
            "lemma": "forge new paths",
            "pos": "phr.",
            "phonetic": "/fɔrdʒ nu pæθs/",
            "meaning": "開拓新道路、開創新局（forge 原指鐵匠「千錘百鍊鍛造」，比 create 更具披荊斬棘的力度）",
            "level": "C1 演講修辭搭配",
            "exampleEn": "Scientists use foundation models to forge new paths in clean fusion energy.",
            "exampleZh": "科學家正運用基礎模型在潔淨核融合能源領域開拓全新道路。"
          }
        ]
      },
      {
        "id": 11,
        "start": 63.4,
        "end": 69.5,
        "en": "And clearing the way for a Bountiful harvest.",
        "zh": "並為豐收掃清道路。",
        "grammarNote": "🎯 片語搭配：「clearing the way for」意為「為⋯鋪路、掃清障礙」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "clearing the way for",
            "lemma": "clear the way (for)",
            "pos": "phr.",
            "phonetic": "/klɪr ðə weɪ/",
            "meaning": "為⋯鋪路、掃清障礙（讓後續的創新、發展或成果得以順利實現）",
            "level": "B2 演講與商務片語",
            "exampleEn": "Automated perception systems are clearing the way for safer autonomous vehicles.",
            "exampleZh": "自動化感知系統正為更安全的自動駕駛車輛鋪平道路。"
          },
          {
            "word": "Bountiful",
            "lemma": "bountiful",
            "pos": "adj.",
            "phonetic": "/ˈbaʊntɪfəl/",
            "meaning": "豐饒充沛的、大豐收的（如 a bountiful harvest，常用於演講描述 AI 賦能農業或成果豐碩）",
            "level": "C1 文雅豐富形容詞",
            "exampleEn": "Precision soil monitoring helps farmers secure a bountiful harvest using far less water.",
            "exampleZh": "精準土壤監測能協助農民以更少的水資源換取「豐碩的」收成。"
          }
        ]
      },
      {
        "id": 12,
        "start": 69.5,
        "end": 71.3,
        "en": "In the moments.",
        "zh": "在當下。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 13,
        "start": 79.4,
        "end": 81.5,
        "en": "That matter.",
        "zh": "這很重要。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 14,
        "start": 81.5,
        "end": 85.9,
        "en": "Tokens are already there.",
        "zh": "令牌已經存在。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 15,
        "start": 85.9,
        "end": 93.1,
        "en": "And in the miles between they never stop.",
        "zh": "在相距數英里的路程中，他們從未停下來。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 16,
        "start": 93.1,
        "end": 97.9,
        "en": "They work where human hands cannot.",
        "zh": "它們可以在人手無法完成的地方工作。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 17,
        "start": 97.9,
        "end": 101.7,
        "en": "So we may all breathe easier.",
        "zh": "所以我們都可以呼吸更輕鬆。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 18,
        "start": 101.7,
        "end": 106.7,
        "en": "And the smallest hearts beat stronger.",
        "zh": "最小的心臟跳動得更強勁。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 19,
        "start": 125.8,
        "end": 131.3,
        "en": "Tokens are helping us break new ground.",
        "zh": "詞元 (Token)正在幫助我們開闢新天地。",
        "grammarNote": "🎯 片語搭配：「break new ground」意為「開闢新天地、取得突破性創新」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "break new ground",
            "lemma": "break new ground",
            "pos": "phr.",
            "phonetic": "/breɪk nu ɡraʊnd/",
            "meaning": "開闢新天地、取得突破性創新（在未知的技術或科學領域率先開拓）",
            "level": "C1 演講與商務片語",
            "exampleEn": "Generative AI tokens are helping researchers break new ground in protein folding and clean energy.",
            "exampleZh": "生成式 AI 詞元正協助研究人員在蛋白質摺疊與潔淨能源領域開闢新天地。"
          }
        ]
      },
      {
        "id": 20,
        "start": 131.3,
        "end": 135,
        "en": "On a scale never attempted.",
        "zh": "規模從未嘗試過。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 21,
        "start": 135,
        "end": 137.8,
        "en": "To empower the world.",
        "zh": "賦予世界權力。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 22,
        "start": 137.8,
        "end": 142,
        "en": "So we can reach Star Cloud one.",
        "zh": "這樣我們就可以到達星雲一號了。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 23,
        "start": 142,
        "end": 146.9,
        "en": "Separation confirmed well beyond it.",
        "zh": "分離的確認遠遠超出了它。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 24,
        "start": 146.9,
        "end": 149.7,
        "en": "Together we take the.",
        "zh": "我們一起採取。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 25,
        "start": 163.1,
        "end": 169.1,
        "en": "Next great leap into a bright new future.",
        "zh": "下一個偉大的飛躍，進入光明的新未來。",
        "grammarNote": "",
        "keywords": []
      }
    ],
    "quiz": [
      {
        "question": "At 533.5s in the video, which expression best completes: \"And so the ________ reach is so great that once you install NVIDIA GPUs, the useful life of it is incredibly high.\"?",
        "questionZh": "在影片 533.5 秒處，講者說：「因此，應用範圍非常廣泛，一旦您安裝了 NVIDIA GPU，它的使用壽命就會非常長。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "application",
          "go through",
          "integrate",
          "performance"
        ],
        "answer": 0,
        "explanation": "原句為：「And so the application reach is so great that once you install NVIDIA GPUs, the useful life of it is incredibly high.」（因此，應用範圍非常廣泛，一旦您安裝了 NVIDIA GPU，它的使用壽命就會非常長。）。家教解析：「application (n.)」意為「實際應用場景；應用程式；申請書（源自 apply，看語境分辨是指落地應用、App 軟體或職缺申請）」。",
        "relatedTimestamp": 533.5
      },
      {
        "question": "At 2021.2s in the video, which expression best completes: \"But in order for us to activate those ________ platforms.\"?",
        "questionZh": "在影片 2021.2 秒處，講者說：「但為了讓我們啟動這些計算平台。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "conviction",
          "computing",
          "architecture",
          "breakthroughs"
        ],
        "answer": 1,
        "explanation": "原句為：「But in order for us to activate those computing platforms.」（但為了讓我們啟動這些計算平台。）。家教解析：「compute (n./v.)」意為「算力／運算資源；計算推算（當代科技圈常直接將 compute 作不可數名詞用，如 inference compute）」。",
        "relatedTimestamp": 2021.2
      },
      {
        "question": "At 3709.1s in the video, which expression best completes: \"The faster you can ________, the faster you could of course, respond.\"?",
        "questionZh": "在影片 3709.1 秒處，講者說：「你推理的速度越快，你的反應當然也越快。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "comes along",
          "Foundation",
          "inference",
          "Performance"
        ],
        "answer": 2,
        "explanation": "原句為：「The faster you can inference, the faster you could of course, respond.」（你推理的速度越快，你的反應當然也越快。）。家教解析：「inference (n.)」意為「（AI 模型）推論、推理（指訓練完成的模型實際接收提問並生成答案與詞元的運算階段；動詞為 infer）」。",
        "relatedTimestamp": 3709.1
      },
      {
        "question": "At 5472.6s in the video, which expression best completes: \"And so we united unified two processors of extreme differences one for high ________, one for low latency.\"?",
        "questionZh": "在影片 5472.6 秒處，講者說：「因此，我們統一了兩種差異極大的處理器，一種用於高吞吐量，一種用於低延遲。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "stick with",
          "optimized",
          "turns out",
          "throughput"
        ],
        "answer": 3,
        "explanation": "原句為：「And so we united unified two processors of extreme differences one for high throughput, one for low latency.」（因此，我們統一了兩種差異極大的處理器，一種用於高吞吐量，一種用於低延遲。）。家教解析：「throughput (n.)」意為「吞吐量、單位時間處理量（衡量 AI 推論伺服器每秒能生成多少 tokens 或處理多少資料的核心指標）」。",
        "relatedTimestamp": 5472.6
      },
      {
        "question": "At 7139.8s in the video, which expression best completes: \"NVIDIA open models give researchers and developers the ________ to build and deploy AI for their own specialized domains.\"?",
        "questionZh": "在影片 7139.8 秒處，講者說：「NVIDIA 開放模型為研究人員和開發人員為自己的專業領域建立和部署 AI 奠定了基礎。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "foundation",
          "Confidential",
          "Application",
          "supercomputers"
        ],
        "answer": 0,
        "explanation": "原句為：「NVIDIA open models give researchers and developers the foundation to build and deploy AI for their own specialized domains.」（NVIDIA 開放模型為研究人員和開發人員為自己的專業領域建立和部署 AI 奠定了基礎。）。家教解析：「foundation (n.)」意為「基礎、根基；基金會（AI 領域常說 foundation models「基礎大模型」，指可微調應用於萬物的底層模型）」。",
        "relatedTimestamp": 7139.8
      }
    ]
  },
  {
    "id": "v-NGxyPjcrE_tech-interview",
    "videoId": "v-NGxyPjcrE",
    "title": "NVIDIA GTC Berlin 2026 Keynote With CEO Jensen Huang",
    "channel": "NVIDIA",
    "thumbnail": "https://i.ytimg.com/vi/v-NGxyPjcrE/hqdefault.jpg",
    "duration": 5507,
    "focusMode": "tech-interview",
    "transcriptSource": "youtube-innertube-android",
    "analysisSource": "cloud-bilingual-engine",
    "cached": true,
    "cachedAt": "2026-12-01T09:00:23.608Z",
    "summary": {
      "overviewZh": "已完整解析全片「NVIDIA GTC Berlin 2026 Keynote With CEO Jensen Huang」（片長約 92 分鐘，共 1224 個完整語句、120 個精選字詞與片語）。全片脈絡從「這就是智能的產生方式。 一種新型工廠、詞元 (Token)生成器、人工智慧的建構模組。⋯」展開，中段探討「我們必須創造極為安全的技術來確保這一點。⋯」，最終收斂於「祝大家有個精彩的 GTC 大會。」。",
      "keyTakeaways": [
        "全片雙語時間軸精準同步：共 1224 句中英對照字幕（9.4s 至 5506.7s），其中 1224 句對齊官方繁中譯文",
        "線上家教精準標記：挑選 29 處道地片語／搭配詞與 354 個 B2–C2 核心專業字彙，自動排除簡單基礎字",
        "精煉隨堂導讀（實際句型結構 × 母語連音 IPA）與 5 題時間軸實戰測驗"
      ],
      "difficultyLevel": "B2–C1 線上家教精講版",
      "topicTags": [
        "線上家教導讀",
        "共 1224 句",
        "道地片語＋進階字彙"
      ]
    },
    "subtitles": [
      {
        "id": 1,
        "start": 9.4,
        "end": 13.8,
        "en": "This is how intelligence is made.",
        "zh": "這就是智能的產生方式。",
        "grammarNote": "💡 核心用字：「intelligence」（intelligence n.）在此表達「智慧、智能」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "intelligence",
            "lemma": "intelligence",
            "pos": "n.",
            "phonetic": "/ɪnˈtɛlədʒəns/",
            "meaning": "智慧、智能（科技語境指 Artificial Intelligence「人工智慧」或數位智能，而非單指軍事情報）",
            "level": "B2 核心科技與認知名詞",
            "exampleEn": "Modern AI factories transform electricity and data into digital intelligence at scale.",
            "exampleZh": "現代 AI 工廠將電力與資料大規模轉化為數位「智能」。"
          }
        ]
      },
      {
        "id": 2,
        "start": 14.7,
        "end": 22.8,
        "en": "A new kind of factory, generator of tokens, the building blocks of AI.",
        "zh": "一種新型工廠、詞元 (Token)生成器、人工智慧的建構模組。",
        "grammarNote": "🔊 連音與弱讀：「kind of」在自然對話常連讀縮約為 kinda /ˈkaɪndə/",
        "keywords": []
      },
      {
        "id": 3,
        "start": 26.1,
        "end": 29.2,
        "en": "Tokens have opened a new frontier.",
        "zh": "詞元 (Token)開闢了一個新領域。",
        "grammarNote": "💡 核心用字：「frontier」（frontier n.）在此表達「前沿、新領域、疆界」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "frontier",
            "lemma": "frontier",
            "pos": "n.",
            "phonetic": "/frʌnˈtɪr/",
            "meaning": "前沿、新領域、疆界（AI 領域常說 frontier models「最前沿頂尖模型」或 a new frontier「全新疆界」）",
            "level": "B2 科技與演講高頻",
            "exampleEn": "Token generation has opened a new frontier in scientific discovery and industrial automation.",
            "exampleZh": "詞元生成技術已為科學探索與工業自動化開闢了全新的「前沿領域」。"
          }
        ]
      },
      {
        "id": 4,
        "start": 29.2,
        "end": 36.7,
        "en": "Turning data into knowledge, and knowledge into action.",
        "zh": "將數據轉化為知識，將知識轉化為行動。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 5,
        "start": 38.9,
        "end": 45.1,
        "en": "They decipher nature's code to reveal hidden cures.",
        "zh": "他們破解自然密碼以揭示隱藏的治療方法。",
        "grammarNote": "💡 核心用字：「decipher」（decipher v.）在此表達「破譯、解讀、解碼」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "decipher",
            "lemma": "decipher",
            "pos": "v.",
            "phonetic": "/dɪˈsaɪfɚ/",
            "meaning": "破譯、解讀、解碼（密碼、基因序列或深奧難懂的訊號；字根 cipher 指密碼）",
            "level": "C1 科學與解析高階動詞",
            "exampleEn": "Foundation models in biology are helping scientists decipher the complex language of proteins and DNA.",
            "exampleZh": "生物學領域的基礎模型，正協助科學家「破譯」蛋白質與 DNA 的複雜語言。"
          }
        ]
      },
      {
        "id": 6,
        "start": 48.8,
        "end": 52.2,
        "en": "Mirror our cities.",
        "zh": "反映我們的城市。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 7,
        "start": 57.4,
        "end": 65,
        "en": "And tirelessly navigate our world to keep us moving.",
        "zh": "不知疲倦地探索我們的世界，讓我們不斷前進。",
        "grammarNote": "💡 核心用字：「tirelessly」（tirelessly adv.）在此表達「不知疲倦地、孜孜不倦地」，朗讀時可稍微加重語氣突顯語意",
        "keywords": [
          {
            "word": "tirelessly",
            "lemma": "tirelessly",
            "pos": "adv.",
            "phonetic": "/ˈtaɪɚləsli/",
            "meaning": "不知疲倦地、孜孜不倦地（形容全天候運作的 AI 代理人或敬業團隊）",
            "level": "B2 演講修辭副詞",
            "exampleEn": "Autonomous AI agents work tirelessly in the background to monitor infrastructure health.",
            "exampleZh": "自主 AI 代理人在後台「不知疲倦地」運作，全天候監控基礎設施的健康狀態。"
          },
          {
            "word": "navigate",
            "lemma": "navigate",
            "pos": "v.",
            "phonetic": "/ˈnævəˌɡeɪt/",
            "meaning": "導航、穿梭於；妥善應對局勢（不僅指實體導航，在職場中常指「駕馭複雜局勢或組織變革」）",
            "level": "B2 科技與商務雙棲動詞",
            "exampleEn": "Embodied robots must navigate dynamic physical environments safely alongside humans.",
            "exampleZh": "具身智慧機器人必須能與人類並肩，安全地「穿梭應對」動態的實體環境。"
          }
        ]
      },
      {
        "id": 8,
        "start": 66.7,
        "end": 72.1,
        "en": "Tokens learn from the way we move.",
        "zh": "詞元 (Token)從我們的移動方式中學習。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 9,
        "start": 78.4,
        "end": 83.2,
        "en": "Deliver the care we need.",
        "zh": "提供我們所需的照護。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 10,
        "start": 84.9,
        "end": 88.3,
        "en": "And walk into danger.",
        "zh": "並走向危險。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 11,
        "start": 90.6,
        "end": 94.3,
        "en": "To protect the ones we love.",
        "zh": "保護我們所愛的人。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 12,
        "start": 94.3,
        "end": 98.5,
        "en": "They see what we cannot.",
        "zh": "他們看到了我們看不見的東西。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 13,
        "start": 101.7,
        "end": 106.8,
        "en": "So the steadiest hands never work alone.",
        "zh": "因此，最穩定的雙手永遠不會獨自工作。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 14,
        "start": 108.2,
        "end": 116.1,
        "en": "Every idea tokens spark, every success they share.",
        "zh": "每個想法詞元 (Token)都會火花四濺，他們分享的每一個成功。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 15,
        "start": 116.1,
        "end": 120.6,
        "en": "Puts what matters within reach.",
        "zh": "將重要的事情放在觸手可及的地方。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 16,
        "start": 129.2,
        "end": 135,
        "en": "Tokens are helping us break new ground.",
        "zh": "詞元 (Token)正在幫助我們開闢新天地。",
        "grammarNote": "🎯 片語搭配：「break new ground」意為「開闢新天地、取得突破性創新」，建議整組打包記憶套用",
        "keywords": [
          {
            "word": "break new ground",
            "lemma": "break new ground",
            "pos": "phr.",
            "phonetic": "/breɪk nu ɡraʊnd/",
            "meaning": "開闢新天地、取得突破性創新（在未知的技術或科學領域率先開拓）",
            "level": "C1 演講與商務片語",
            "exampleEn": "Generative AI tokens are helping researchers break new ground in protein folding and clean energy.",
            "exampleZh": "生成式 AI 詞元正協助研究人員在蛋白質摺疊與潔淨能源領域開闢新天地。"
          }
        ]
      },
      {
        "id": 17,
        "start": 135.6,
        "end": 140,
        "en": "On a scale never seen before.",
        "zh": "規模前所未見。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 18,
        "start": 144.1,
        "end": 151.3,
        "en": "So, we can reach for the sky.",
        "zh": "所以，我們可以到達天空。",
        "grammarNote": "💬 口語轉折：句首「So」是母語講者用來自然切換視角、預告重點或拉近聽眾距離的語氣路標",
        "keywords": []
      },
      {
        "id": 19,
        "start": 151.3,
        "end": 154.1,
        "en": "And beyond.",
        "zh": "甚至更遠。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 20,
        "start": 160.8,
        "end": 168.2,
        "en": "Together, we take the next great leap into a bright new future.",
        "zh": "我們一起踏出下一個偉大的飛躍，邁向光明的新未來。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 21,
        "start": 168.2,
        "end": 174.3,
        "en": "Built for all mankind.",
        "zh": "為全人類而建。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 22,
        "start": 178.5,
        "end": 183.4,
        "en": "And here is where it all begins.",
        "zh": "這就是一切的開始。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 23,
        "start": 195.2,
        "end": 201.5,
        "en": "Welcome to the stage, NVIDIA founder and CEO, Jensen Huang.",
        "zh": "歡迎來到舞台，NVIDIA 創辦人兼執行長黃仁勳。",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 24,
        "start": 208.4,
        "end": 211.9,
        "en": "Hello, Berlin!",
        "zh": "你好，柏林！",
        "grammarNote": "",
        "keywords": []
      },
      {
        "id": 25,
        "start": 211.9,
        "end": 215.2,
        "en": "Hello, Berlin!",
        "zh": "你好，柏林！",
        "grammarNote": "",
        "keywords": []
      }
    ],
    "quiz": [
      {
        "question": "At 507.7s in the video, which expression best completes: \"I think in every single way artificial ________ will affect.\"?",
        "questionZh": "在影片 507.7 秒處，講者說：「我認為人工智慧會在各方面產生影響。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "intelligence",
          "application",
          "computing",
          "foundation"
        ],
        "answer": 0,
        "explanation": "原句為：「I think in every single way artificial intelligence will affect.」（我認為人工智慧會在各方面產生影響。）。家教解析：「intelligence (n.)」意為「智慧、智能（科技語境指 Artificial Intelligence「人工智慧」或數位智能，而非單指軍事情報）」。",
        "relatedTimestamp": 507.7
      },
      {
        "question": "At 1516.1s in the video, which expression best completes: \"We're in complete volume ________ and uh.\"?",
        "questionZh": "在影片 1516.1 秒處，講者說：「我們已經完成大量生產，呃。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "relevant",
          "production",
          "synthetic",
          "revolutionize"
        ],
        "answer": 1,
        "explanation": "原句為：「We're in complete volume production and uh.」（我們已經完成大量生產，呃。）。家教解析：「production (n.)」意為「正式線上環境（deploy to production）；生產製造量產（與原型測試 staging/prototype 相對）」。",
        "relatedTimestamp": 1516.1
      },
      {
        "question": "At 2521.8s in the video, which expression best completes: \"It's an ________ system that has access to files, has access to resources, networks, access to tools.\"?",
        "questionZh": "在影片 2521.8 秒處，講者說：「它是一個自治系統，可以存取檔案、資源、網路和工具。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "architecture",
          "going through",
          "autonomous",
          "workload"
        ],
        "answer": 2,
        "explanation": "原句為：「It's an autonomous system that has access to files, has access to resources, networks, access to tools.」（它是一個自治系統，可以存取檔案、資源、網路和工具。）。家教解析：「autonomous (adj.)」意為「自主運作的、自動駕駛的（字根 auto-「自己」+ nomos「法則」；名詞為 autonomy「自主性」）」。",
        "relatedTimestamp": 2521.8
      },
      {
        "question": "At 3795.8s in the video, which expression best completes: \"Design, and ________.\"?",
        "questionZh": "在影片 3795.8 秒處，講者說：「設計與模擬。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "capabilities",
          "Foundation",
          "represented",
          "simulation"
        ],
        "answer": 3,
        "explanation": "原句為：「Design, and simulation.」（設計與模擬。）。家教解析：「simulation (n.)」意為「模擬、仿真（動詞 simulate；在電腦中重現物理法則或系統行為，是訓練機器人與氣候預測的核心）」。",
        "relatedTimestamp": 3795.8
      },
      {
        "question": "At 4729.8s in the video, which expression best completes: \"And so, ________.\"?",
        "questionZh": "在影片 4729.8 秒處，講者說：「如此，令人難以置信。」，空格中應填入哪個道地字詞或片語？",
        "options": [
          "incredible",
          "Architecture",
          "ecosystem",
          "Enterprises"
        ],
        "answer": 0,
        "explanation": "原句為：「And so, incredible.」（如此，令人難以置信。）。家教解析：「incredible (adj.)」意為「驚人的、不可思議的（字根 cred「相信」；副詞 incredibly 極常用於修飾形容詞表「極度地」）」。",
        "relatedTimestamp": 4729.8
      }
    ]
  }
];
