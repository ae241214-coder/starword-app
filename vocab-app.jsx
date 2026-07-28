import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';

/* ============================================================
   星塵單字 StarWord — 間隔複習英文單字 App
   ============================================================ */

// ---------- 內建單字庫（國高中基礎）----------
const SEED_WORDS = [
  // 國中
  { word: 'abandon', pos: 'v.', zh: '放棄；拋棄', example: 'He refused to abandon his dream.', mnemonic: '「a-band-on」：一個樂團(band)還在(on)台上，但團員全都走光了——被放棄的舞台。', level: '國中' },
  { word: 'achieve', pos: 'v.', zh: '達成；完成', example: 'She achieved her goal after years of practice.', mnemonic: '「a-CHIEVE」：CHIEVE 聽起來像 chief（首領），當上首領就是達成目標。', level: '國中' },
  { word: 'behave', pos: 'v.', zh: '表現；行為端正', example: 'The children behaved well at the party.', mnemonic: '「be-have」：擁有(have)good manner 才叫behave。', level: '國中' },
  { word: 'complain', pos: 'v.', zh: '抱怨', example: 'Stop complaining and start working.', mnemonic: '「com-plain」：plain 是平淡，日子太平淡就想抱怨。', level: '國中' },
  { word: 'delicious', pos: 'adj.', zh: '美味的', example: 'This soup is absolutely delicious.', mnemonic: '「de-LICIOUS」：LICIOUS 諧音 licorice(甘草糖)，甜到讓人一直舔。', level: '國中' },
  { word: 'embarrass', pos: 'v.', zh: '使尷尬', example: 'His joke embarrassed everyone at the table.', mnemonic: '「em-BARRA-ss」：BARRA 像 bar（酒吧），在酒吧講錯話最尷尬。', level: '國中' },
  { word: 'fascinate', pos: 'v.', zh: '使著迷', example: 'The magic show fascinated the kids.', mnemonic: '「FASCI-nate」：FASCI 像 fancy（迷人的），迷人的東西讓人著迷。', level: '國中' },
  { word: 'generous', pos: 'adj.', zh: '慷慨的', example: 'It was generous of you to share your lunch.', mnemonic: '「GENER-ous」：GENER 像 general（將軍），慷慨的將軍分糧給士兵。', level: '國中' },
  { word: 'humid', pos: 'adj.', zh: '潮濕的', example: 'Taiwan summers are hot and humid.', mnemonic: '「HUM-id」：HUM 像 hum（哼歌），濕氣重到讓人悶悶地哼歌抱怨。', level: '國中' },
  { word: 'immediate', pos: 'adj.', zh: '立即的', example: 'We need an immediate answer.', mnemonic: '「im-MEDI-ate」：MEDI 像 media（媒體），新聞要立即播報。', level: '國中' },
  { word: 'jealous', pos: 'adj.', zh: '嫉妒的', example: 'He felt jealous of his brother\'s success.', mnemonic: '「JEAL-ous」：JEAL 諧音 jail（監獄），嫉妒心把人關進心牢。', level: '國中' },
  { word: 'knowledge', pos: 'n.', zh: '知識', example: 'Reading gives us a lot of knowledge.', mnemonic: '「know-ledge」：know（知道）加上 ledge（岩架），站上知識的岩架看得更遠。', level: '國中' },
  { word: 'laughter', pos: 'n.', zh: '笑聲', example: 'The room was filled with laughter.', mnemonic: '「LAUGH-ter」：laugh（笑）加ter，笑聲此起彼落。', level: '國中' },
  { word: 'manage', pos: 'v.', zh: '設法做到；管理', example: 'She managed to finish the report on time.', mnemonic: '「MAN-age」：一個man（男人）扛起age（年紀），撐起全局叫manage。', level: '國中' },
  { word: 'nervous', pos: 'adj.', zh: '緊張的', example: 'I always get nervous before exams.', mnemonic: '「NERV-ous」：NERV 就是 nerve（神經），神經緊繃就是緊張。', level: '國中' },
  { word: 'obvious', pos: 'adj.', zh: '明顯的', example: 'It\'s obvious that he is tired.', mnemonic: '「OB-vious」：vious 像 vision（視野），一眼就看穿，明顯到不行。', level: '國中' },
  { word: 'patient', pos: 'adj./n.', zh: '有耐心的；病人', example: 'The doctor was patient with the nervous patient.', mnemonic: '「PATI-ent」：PATI 像 pat（輕拍），輕拍安撫，展現耐心。', level: '國中' },
  { word: 'quarrel', pos: 'n./v.', zh: '爭吵', example: 'The brothers had a quarrel over the toy.', mnemonic: '「QUAR-rel」：QUAR 像 quarter（一角錢），為了一塊錢吵架。', level: '國中' },
  { word: 'realize', pos: 'v.', zh: '意識到', example: 'I didn\'t realize how late it was.', mnemonic: '「REAL-ize」：把想法變成real（真實），就是意識到它真的發生了。', level: '國中' },
  { word: 'satisfy', pos: 'v.', zh: '使滿意', example: 'The meal satisfied everyone at the table.', mnemonic: '「SATIS-fy」：SATIS 像 satisfy 本身帶著 sat（坐下），吃飽坐下心滿意足。', level: '國中' },
  { word: 'temperature', pos: 'n.', zh: '溫度', example: 'The temperature dropped suddenly last night.', mnemonic: '「TEMPER-ature」：temper（脾氣）加上ature，脾氣忽冷忽熱像溫度計。', level: '國中' },
  { word: 'unique', pos: 'adj.', zh: '獨特的', example: 'Everyone has a unique fingerprint.', mnemonic: '「u-NIQUE」：NIQUE 諧音 nick（小名），獨一無二才配得上專屬小名。', level: '國中' },
  { word: 'volunteer', pos: 'n./v.', zh: '志工；自願', example: 'She volunteers at the animal shelter every weekend.', mnemonic: '「VOLUN-teer」：teer 諧音 tear（眼淚），志工感動落淚地付出。', level: '國中' },
  { word: 'wonder', pos: 'v./n.', zh: '納悶；驚奇', example: 'I wonder why he left so early.', mnemonic: '「WON-der」：WON 是贏(win的過去式)，贏了讓人驚奇讚嘆。', level: '國中' },
  { word: 'yield', pos: 'v.', zh: '讓步；產出', example: 'The driver yielded to the pedestrian.', mnemonic: '「YI-eld」：像 yield 的路牌，看到就要「讓」路。', level: '國中' },
  // 高中
  { word: 'ambiguous', pos: 'adj.', zh: '模糊不清的', example: 'His answer was ambiguous and confused everyone.', mnemonic: '「AMBI-guous」：AMBI 像 ambi-（雙重），兩種意思同時存在，讓人搞不清楚。', level: '高中' },
  { word: 'benevolent', pos: 'adj.', zh: '仁慈的', example: 'The benevolent king lowered the taxes.', mnemonic: '「BENE-volent」：BENE 像 benefit（好處），volent 像 voluntary（自願），自願給好處的人最仁慈。', level: '高中' },
  { word: 'coincide', pos: 'v.', zh: '巧合；同時發生', example: 'Their birthdays coincide with the same date.', mnemonic: '「co-in-CIDE」：CIDE 像 side（邊），兩件事剛好落在同一邊、同時發生。', level: '高中' },
  { word: 'deteriorate', pos: 'v.', zh: '惡化', example: 'His health began to deteriorate rapidly.', mnemonic: '「dete-RIOR-ate」：RIOR 諧音 rear（後方），情況一路往後退，越來越糟。', level: '高中' },
  { word: 'eloquent', pos: 'adj.', zh: '雄辯的；口才好的', example: 'She gave an eloquent speech at the ceremony.', mnemonic: '「E-LOQU-ent」：LOQU 是拉丁字根「說話」，說話流暢有力就是eloquent。', level: '高中' },
  { word: 'fluctuate', pos: 'v.', zh: '波動', example: 'Stock prices fluctuate every day.', mnemonic: '「FLUCT-uate」：FLUCT 像 flow（流動），像水流般忽上忽下。', level: '高中' },
  { word: 'grievance', pos: 'n.', zh: '不滿；委屈', example: 'The workers filed a grievance against the company.', mnemonic: '「GRIEV-ance」：GRIEV 是 grieve（悲傷），累積的悲傷就成了委屈。', level: '高中' },
  { word: 'hypothesis', pos: 'n.', zh: '假設', example: 'The scientist tested her hypothesis in the lab.', mnemonic: '「HYPO-thesis」：HYPO 是「之下」，thesis是論點，藏在論點之下的就是假設。', level: '高中' },
  { word: 'imminent', pos: 'adj.', zh: '迫近的', example: 'The storm was imminent, so we rushed home.', mnemonic: '「IM-MIN-ent」：MIN 像 minute（分鐘），只剩幾分鐘，事情迫在眉睫。', level: '高中' },
  { word: 'juxtapose', pos: 'v.', zh: '並置對比', example: 'The exhibit juxtaposes old photos with new ones.', mnemonic: '「JUXTA-pose」：JUXTA 是「並排」，pose 是擺放，把兩者並排擺放來對比。', level: '高中' },
  { word: 'legitimate', pos: 'adj.', zh: '合法的；正當的', example: 'He has a legitimate reason for being late.', mnemonic: '「LEGIT-imate」：LEGIT 就是俚語「正版的」，合法正當就是legitimate。', level: '高中' },
  { word: 'meticulous', pos: 'adj.', zh: '一絲不苟的', example: 'She is meticulous about every detail in her work.', mnemonic: '「METI-culous」：METI 像 meter（量尺），拿著量尺仔細量每個細節。', level: '高中' },
  { word: 'notorious', pos: 'adj.', zh: '惡名昭彰的', example: 'The gang was notorious for robbery.', mnemonic: '「NOT-orious」：NOT 加上 orious，not玩的太過火，反而出了惡名。', level: '高中' },
  { word: 'obsolete', pos: 'adj.', zh: '過時的；淘汰的', example: 'This computer model is now obsolete.', mnemonic: '「OB-so-LETE」：LETE 諧音 let it（放手），該放手淘汰的東西就是obsolete。', level: '高中' },
  { word: 'plausible', pos: 'adj.', zh: '看似合理的', example: 'His excuse sounded plausible at first.', mnemonic: '「PLAU-sible」：PLAU 像 applaud（鼓掌），聽起來合理到讓人想鼓掌。', level: '高中' },
  { word: 'quintessential', pos: 'adj.', zh: '典型的；精髓的', example: 'This dish is the quintessential taste of home.', mnemonic: '「QUINT-essential」：QUINT 是「第五」，古人認為第五元素是萬物精髓，代表最典型。', level: '高中' },
  { word: 'relinquish', pos: 'v.', zh: '放棄；交出', example: 'The king relinquished his throne peacefully.', mnemonic: '「re-LINQU-ish」：LINQU 像 link（連結），切斷連結、交出所有權。', level: '高中' },
  { word: 'scrutinize', pos: 'v.', zh: '仔細檢查', example: 'The auditor scrutinized every receipt.', mnemonic: '「SCRUTIN-ize」：SCRUTIN 像 screen（篩選），一張張篩選檢查。', level: '高中' },
  { word: 'tenacious', pos: 'adj.', zh: '堅韌的；不屈不撓的', example: 'She remained tenacious despite many failures.', mnemonic: '「TEN-acious」：TEN 像 tendon（肌腱），肌腱緊繃拉住，象徵堅韌不放。', level: '高中' },
  { word: 'ubiquitous', pos: 'adj.', zh: '無所不在的', example: 'Smartphones have become ubiquitous in modern life.', mnemonic: '「UBI-quitous」：UBI 是拉丁文「到處」，到處都看得到就是ubiquitous。', level: '高中' },
  { word: 'vindicate', pos: 'v.', zh: '證明清白；證實', example: 'New evidence vindicated the accused man.', mnemonic: '「VIN-dicate」：VIN 像 win（贏），最終證明清白就像打贏一場官司。', level: '高中' },
  { word: 'wary', pos: 'adj.', zh: '謹慎小心的', example: 'Be wary of strangers offering free gifts.', mnemonic: '「WAR-y」：WAR 是戰爭，經歷過戰爭的人格外謹慎小心。', level: '高中' },
  { word: 'zealous', pos: 'adj.', zh: '熱心的；狂熱的', example: 'He is zealous about protecting the environment.', mnemonic: '「ZEAL-ous」：ZEAL 就是「熱忱」，滿滿熱忱就是zealous。', level: '高中' },
  { word: 'alleviate', pos: 'v.', zh: '減輕', example: 'The medicine helped alleviate her pain.', mnemonic: '「a-LEVI-ate」：LEVI 像 lever（槓桿），用槓桿把重擔撐輕一點。', level: '高中' },
  { word: 'candid', pos: 'adj.', zh: '坦率的', example: 'He gave a candid opinion about the project.', mnemonic: '「CAND-id」：CAND 像 candle（蠟燭），像燭光一樣透明坦率。', level: '高中' },
  { word: 'diligent', pos: 'adj.', zh: '勤勉的', example: 'The diligent student reviews every lesson.', mnemonic: '「DILI-gent」：DILI 像 daily（每天），每天努力不懈就是diligent。', level: '高中' },
];

const BOX_INTERVALS_MIN = [10, 24 * 60, 3 * 24 * 60, 7 * 24 * 60, 14 * 24 * 60, 30 * 24 * 60, 90 * 24 * 60];
const MASTERED_BOX = BOX_INTERVALS_MIN.length - 1;

function makeId(prefix = 'w') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function nowISO() {
  return new Date().toISOString();
}

function addMinutes(date, minutes) {
  return new Date(date.getTime() + minutes * 60000);
}

function initWordState(seed) {
  return {
    id: makeId(),
    word: seed.word,
    pos: seed.pos,
    zh: seed.zh,
    example: seed.example,
    mnemonic: seed.mnemonic,
    level: seed.level,
    custom: !!seed.custom,
    box: 0,
    dueAt: nowISO(),
    reviews: 0,
    correct: 0,
    createdAt: nowISO(),
  };
}

function defaultState() {
  return {
    words: SEED_WORDS.map(initWordState),
    streak: 0,
    lastStudyDate: null,
    totalReviews: 0,
    history: {}, // { 'YYYY-MM-DD': countReviewed }
  };
}

function todayKey(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

function daysBetween(a, b) {
  const MS = 24 * 60 * 60 * 1000;
  return Math.round((b - a) / MS);
}

// ---------- 星星圖示 ----------
function Star({ lit, size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ filter: lit ? 'drop-shadow(0 0 6px rgba(242,183,5,0.85))' : 'none', transition: 'all .4s ease' }}>
      <path
        d="M12 1.5l2.9 6.6 7.1.6-5.4 4.7 1.7 6.9L12 16.6l-6.3 3.7 1.7-6.9L2 8.7l7.1-.6z"
        fill={lit ? '#F2B705' : 'rgba(232,236,244,0.12)'}
      />
    </svg>
  );
}

export default function App() {
  const [state, setState] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState('home');
  const [levelFilter, setLevelFilter] = useState('全部');
  const [reviewQueue, setReviewQueue] = useState([]);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sessionDone, setSessionDone] = useState(0);
  const [addForm, setAddForm] = useState({ word: '', pos: '', zh: '', example: '', mnemonic: '' });
  const [addError, setAddError] = useState('');
  const [search, setSearch] = useState('');
  const saveTimer = useRef(null);

  // ---- 載入資料 ----
  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get('starword-data', false);
        if (res && res.value) {
          setState(JSON.parse(res.value));
        } else {
          setState(defaultState());
        }
      } catch (e) {
        setState(defaultState());
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  // ---- 儲存資料（debounce）----
  const persist = useCallback((next) => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      try {
        await window.storage.set('starword-data', JSON.stringify(next), false);
      } catch (e) {
        console.error('儲存失敗', e);
      }
    }, 300);
  }, []);

  const updateState = useCallback((updater) => {
    setState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      persist(next);
      return next;
    });
  }, [persist]);

  // ---- 更新連續天數 ----
  const touchStreak = useCallback((s) => {
    const today = todayKey();
    if (s.lastStudyDate === today) return s;
    let streak = s.streak;
    if (!s.lastStudyDate) {
      streak = 1;
    } else {
      const gap = daysBetween(new Date(s.lastStudyDate), new Date(today));
      streak = gap === 1 ? s.streak + 1 : 1;
    }
    return { ...s, streak, lastStudyDate: today };
  }, []);

  if (!loaded || !state) {
    return (
      <div style={styles.loadingWrap}>
        <div style={styles.loadingText}>載入星圖中…</div>
      </div>
    );
  }

  const dueWords = state.words.filter((w) => new Date(w.dueAt) <= new Date());
  const masteredCount = state.words.filter((w) => w.box >= MASTERED_BOX).length;
  const levels = ['全部', '國中', '高中', '自訂'];

  const filteredWords = state.words.filter((w) => {
    const matchLevel =
      levelFilter === '全部' ? true : levelFilter === '自訂' ? w.custom : w.level === levelFilter;
    const matchSearch = search.trim() === '' || w.word.toLowerCase().includes(search.trim().toLowerCase()) || w.zh.includes(search.trim());
    return matchLevel && matchSearch;
  });

  function startReview(scopeWords) {
    const queue = scopeWords.length ? scopeWords : dueWords;
    if (queue.length === 0) return;
    // shuffle
    const shuffled = [...queue].sort(() => Math.random() - 0.5);
    setReviewQueue(shuffled);
    setReviewIdx(0);
    setFlipped(false);
    setSessionDone(0);
    setTab('review');
  }

  function grade(quality) {
    // quality: 0 again, 1 hard, 2 good, 3 easy
    const current = reviewQueue[reviewIdx];
    updateState((prev) => {
      let s = touchStreak(prev);
      const words = s.words.map((w) => {
        if (w.id !== current.id) return w;
        let box = w.box;
        if (quality === 0) box = 0;
        else if (quality === 1) box = Math.max(0, box - 1);
        else if (quality === 2) box = Math.min(MASTERED_BOX, box + 1);
        else box = Math.min(MASTERED_BOX, box + 2);
        const minutes = BOX_INTERVALS_MIN[box];
        const dueAt = addMinutes(new Date(), minutes).toISOString();
        return {
          ...w,
          box,
          dueAt,
          reviews: w.reviews + 1,
          correct: w.correct + (quality >= 2 ? 1 : 0),
        };
      });
      const tKey = todayKey();
      const history = { ...s.history, [tKey]: (s.history[tKey] || 0) + 1 };
      return { ...s, words, totalReviews: s.totalReviews + 1, history };
    });
    setSessionDone((n) => n + 1);
    if (reviewIdx + 1 < reviewQueue.length) {
      setReviewIdx((i) => i + 1);
      setFlipped(false);
    } else {
      setTab('sessionEnd');
    }
  }

  function addCustomWord(e) {
    e.preventDefault();
    if (!addForm.word.trim() || !addForm.zh.trim()) {
      setAddError('請至少填寫單字和中文意思');
      return;
    }
    updateState((prev) => ({
      ...prev,
      words: [
        ...prev.words,
        initWordState({
          word: addForm.word.trim(),
          pos: addForm.pos.trim() || '—',
          zh: addForm.zh.trim(),
          example: addForm.example.trim(),
          mnemonic: addForm.mnemonic.trim(),
          level: '自訂',
          custom: true,
        }),
      ],
    }));
    setAddForm({ word: '', pos: '', zh: '', example: '', mnemonic: '' });
    setAddError('');
  }

  function deleteWord(id) {
    updateState((prev) => ({ ...prev, words: prev.words.filter((w) => w.id !== id) }));
  }

  // ---- 星圖（依 box 分佈點亮）----
  const constellationStars = useMemo(() => {
    return state.words.map((w) => ({ id: w.id, lit: w.box >= 2 }));
  }, [state.words]);

  const last7 = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = todayKey(d);
      days.push({ key, label: '日一二三四五六'[d.getDay()], count: state.history[key] || 0 });
    }
    return days;
  }, [state.history]);

  return (
    <div style={styles.app}>
      <style>{globalCss}</style>
      <header style={styles.header}>
        <div style={styles.brand}>
          <span style={styles.brandStar}>✦</span>
          <span style={styles.brandName}>星塵單字</span>
        </div>
        <div style={styles.streakBadge}>
          <span style={{ fontSize: 16 }}>🔥</span>
          <span>{state.streak} 天連續</span>
        </div>
      </header>

      <nav style={styles.tabBar}>
        {[
          { id: 'home', label: '首頁' },
          { id: 'browse', label: '單字庫' },
          { id: 'add', label: '新增單字' },
          { id: 'stats', label: '統計' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              ...styles.tabBtn,
              ...(tab === t.id || (tab === 'review' && t.id === 'home') || (tab === 'sessionEnd' && t.id === 'home')
                ? styles.tabBtnActive
                : {}),
            }}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main style={styles.main}>
        {tab === 'home' && (
          <div style={styles.homeWrap}>
            <div style={styles.dueCard}>
              <div>
                <div style={styles.dueNum}>{dueWords.length}</div>
                <div style={styles.dueLabel}>個單字待複習</div>
              </div>
              <button
                style={{ ...styles.primaryBtn, opacity: dueWords.length ? 1 : 0.4 }}
                disabled={dueWords.length === 0}
                onClick={() => startReview(dueWords)}
              >
                開始複習 →
              </button>
            </div>

            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>你的星圖</h3>
              <p style={styles.sectionSub}>每個單字複習到穩固階段，就會化成一顆點亮的星星。</p>
              <div style={styles.starGrid}>
                {constellationStars.map((s) => (
                  <Star key={s.id} lit={s.lit} size={16} />
                ))}
              </div>
              <div style={styles.legendRow}>
                <span><Star lit size={11} /> 已點亮 {masteredCount > 0 ? constellationStars.filter(s=>s.lit).length : 0}</span>
                <span><Star lit={false} size={11} /> 未點亮 {constellationStars.filter((s) => !s.lit).length}</span>
              </div>
            </section>

            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>快速複習分類</h3>
              <div style={styles.chipRow}>
                {['國中', '高中', '自訂'].map((lv) => {
                  const scope = state.words.filter(
                    (w) => (lv === '自訂' ? w.custom : w.level === lv) && new Date(w.dueAt) <= new Date()
                  );
                  return (
                    <button key={lv} style={styles.chip} onClick={() => startReview(scope)} disabled={scope.length === 0}>
                      {lv}（{scope.length}）
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {tab === 'review' && reviewQueue.length > 0 && (
          <ReviewCard
            word={reviewQueue[reviewIdx]}
            index={reviewIdx}
            total={reviewQueue.length}
            flipped={flipped}
            onFlip={() => setFlipped(true)}
            onGrade={grade}
          />
        )}

        {tab === 'sessionEnd' && (
          <div style={styles.sessionEnd}>
            <div style={{ fontSize: 48 }}>✨</div>
            <h2 style={{ margin: '12px 0 4px', color: '#E8ECF4' }}>本回合完成！</h2>
            <p style={{ color: '#9AA5B8' }}>你複習了 {sessionDone} 個單字。</p>
            <button style={styles.primaryBtn} onClick={() => setTab('home')}>
              回到首頁
            </button>
          </div>
        )}

        {tab === 'browse' && (
          <div style={styles.browseWrap}>
            <input
              style={styles.searchInput}
              placeholder="搜尋單字或中文意思…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div style={styles.chipRow}>
              {levels.map((lv) => (
                <button
                  key={lv}
                  onClick={() => setLevelFilter(lv)}
                  style={{ ...styles.filterChip, ...(levelFilter === lv ? styles.filterChipActive : {}) }}
                >
                  {lv}
                </button>
              ))}
            </div>
            <div style={styles.wordList}>
              {filteredWords.map((w) => (
                <div key={w.id} style={styles.wordRow}>
                  <div style={{ flex: 1 }}>
                    <div style={styles.wordRowTop}>
                      <span style={styles.wordRowWord}>{w.word}</span>
                      <span style={styles.wordRowPos}>{w.pos}</span>
                      <span style={styles.wordRowLevel}>{w.level}</span>
                    </div>
                    <div style={styles.wordRowZh}>{w.zh}</div>
                  </div>
                  <div style={styles.boxIndicator} title={`複習箱 ${w.box + 1}/${BOX_INTERVALS_MIN.length}`}>
                    {Array.from({ length: BOX_INTERVALS_MIN.length }).map((_, i) => (
                      <span key={i} style={{ ...styles.boxDot, ...(i <= w.box ? styles.boxDotFilled : {}) }} />
                    ))}
                  </div>
                  {w.custom && (
                    <button style={styles.deleteBtn} onClick={() => deleteWord(w.id)} aria-label="刪除單字">
                      ✕
                    </button>
                  )}
                </div>
              ))}
              {filteredWords.length === 0 && <div style={styles.emptyState}>沒有符合的單字</div>}
            </div>
          </div>
        )}

        {tab === 'add' && (
          <form style={styles.addForm} onSubmit={addCustomWord}>
            <h3 style={styles.sectionTitle}>新增自訂單字</h3>
            <label style={styles.label}>
              單字 *
              <input style={styles.input} value={addForm.word} onChange={(e) => setAddForm({ ...addForm, word: e.target.value })} placeholder="e.g. persevere" />
            </label>
            <label style={styles.label}>
              詞性
              <input style={styles.input} value={addForm.pos} onChange={(e) => setAddForm({ ...addForm, pos: e.target.value })} placeholder="v. / n. / adj." />
            </label>
            <label style={styles.label}>
              中文意思 *
              <input style={styles.input} value={addForm.zh} onChange={(e) => setAddForm({ ...addForm, zh: e.target.value })} placeholder="堅持不懈" />
            </label>
            <label style={styles.label}>
              例句
              <input style={styles.input} value={addForm.example} onChange={(e) => setAddForm({ ...addForm, example: e.target.value })} placeholder="She persevered despite the setbacks." />
            </label>
            <label style={styles.label}>
              記憶小故事（選填）
              <textarea style={styles.textarea} value={addForm.mnemonic} onChange={(e) => setAddForm({ ...addForm, mnemonic: e.target.value })} placeholder="自己編一個好記的聯想故事" />
            </label>
            {addError && <div style={styles.errorText}>{addError}</div>}
            <button type="submit" style={styles.primaryBtn}>
              加入單字庫
            </button>
          </form>
        )}

        {tab === 'stats' && (
          <div style={styles.statsWrap}>
            <div style={styles.statGrid}>
              <div style={styles.statCard}>
                <div style={styles.statNum}>{state.totalReviews}</div>
                <div style={styles.statLabel}>總複習次數</div>
              </div>
              <div style={styles.statCard}>
                <div style={styles.statNum}>{state.streak}</div>
                <div style={styles.statLabel}>連續天數</div>
              </div>
              <div style={styles.statCard}>
                <div style={styles.statNum}>{constellationStars.filter((s) => s.lit).length}</div>
                <div style={styles.statLabel}>點亮星星</div>
              </div>
              <div style={styles.statCard}>
                <div style={styles.statNum}>{state.words.length}</div>
                <div style={styles.statLabel}>單字總數</div>
              </div>
            </div>

            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>近 7 天複習量</h3>
              <div style={styles.barChart}>
                {last7.map((d) => {
                  const max = Math.max(1, ...last7.map((x) => x.count));
                  const h = 8 + (d.count / max) * 70;
                  return (
                    <div key={d.key} style={styles.barCol}>
                      <div style={{ ...styles.bar, height: `${h}px` }} title={`${d.count} 次`} />
                      <div style={styles.barLabel}>{d.label}</div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>複習箱分佈</h3>
              <div style={styles.boxDist}>
                {BOX_INTERVALS_MIN.map((_, i) => {
                  const count = state.words.filter((w) => w.box === i).length;
                  return (
                    <div key={i} style={styles.boxDistRow}>
                      <span style={styles.boxDistLabel}>Box {i + 1}</span>
                      <div style={styles.boxDistTrack}>
                        <div style={{ ...styles.boxDistFill, width: `${state.words.length ? (count / state.words.length) * 100 : 0}%` }} />
                      </div>
                      <span style={styles.boxDistCount}>{count}</span>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

function ReviewCard({ word, index, total, flipped, onFlip, onGrade }) {
  return (
    <div style={styles.reviewWrap}>
      <div style={styles.reviewProgress}>
        {index + 1} / {total}
      </div>
      <div style={styles.cardOuter} onClick={!flipped ? onFlip : undefined}>
        <div style={{ ...styles.card, ...(flipped ? styles.cardFlipped : {}) }}>
          <div style={styles.cardFace}>
            <div style={styles.cardWord}>{word.word}</div>
            <div style={styles.cardPos}>{word.pos}</div>
            {!flipped && <div style={styles.tapHint}>點卡片看意思</div>}
          </div>
          {flipped && (
            <div style={styles.cardBack}>
              <div style={styles.cardZh}>{word.zh}</div>
              {word.example && <div style={styles.cardExample}>“{word.example}”</div>}
              {word.mnemonic && (
                <div style={styles.cardMnemonic}>
                  <span style={{ opacity: 0.7 }}>💡 </span>
                  {word.mnemonic}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {flipped && (
        <div style={styles.gradeRow}>
          <button style={{ ...styles.gradeBtn, background: '#4A2530', color: '#FF9B9B' }} onClick={() => onGrade(0)}>
            忘記了
          </button>
          <button style={{ ...styles.gradeBtn, background: '#4A3C1F', color: '#F2C94C' }} onClick={() => onGrade(1)}>
            有點難
          </button>
          <button style={{ ...styles.gradeBtn, background: '#1F3A2E', color: '#6FCF97' }} onClick={() => onGrade(2)}>
            記得
          </button>
          <button style={{ ...styles.gradeBtn, background: '#1F2E4A', color: '#7FA8F2' }} onClick={() => onGrade(3)}>
            很簡單
          </button>
        </div>
      )}
    </div>
  );
}

const globalCss = `
  * { box-sizing: border-box; }
  body { margin: 0; }
  button { font-family: inherit; cursor: pointer; border: none; }
  input, textarea { font-family: inherit; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 3px; }
`;

const styles = {
  app: {
    minHeight: '100vh',
    background: 'radial-gradient(circle at 20% 0%, #16213B 0%, #0B1120 55%, #080C16 100%)',
    color: '#E8ECF4',
    fontFamily: "'Noto Sans TC', 'Sora', sans-serif",
    display: 'flex',
    flexDirection: 'column',
  },
  loadingWrap: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0B1120', color: '#9AA5B8' },
  loadingText: { fontSize: 14, letterSpacing: 1 },
  header: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '18px 20px 10px', position: 'sticky', top: 0, zIndex: 5,
  },
  brand: { display: 'flex', alignItems: 'center', gap: 8 },
  brandStar: { color: '#F2B705', fontSize: 20 },
  brandName: { fontWeight: 700, fontSize: 18, letterSpacing: 1 },
  streakBadge: {
    display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(242,183,5,0.1)',
    border: '1px solid rgba(242,183,5,0.3)', borderRadius: 999, padding: '6px 12px', fontSize: 13,
  },
  tabBar: {
    display: 'flex', gap: 6, padding: '0 16px 14px', overflowX: 'auto',
  },
  tabBtn: {
    background: 'transparent', color: '#7C8798', padding: '8px 14px', borderRadius: 10, fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap',
  },
  tabBtnActive: { background: 'rgba(76,110,245,0.18)', color: '#7FA8F2' },
  main: { flex: 1, padding: '0 16px 32px', maxWidth: 480, margin: '0 auto', width: '100%' },
  homeWrap: { display: 'flex', flexDirection: 'column', gap: 22 },
  dueCard: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    background: 'linear-gradient(135deg, #16213B, #1B2745)', borderRadius: 18, padding: '20px 22px',
    border: '1px solid rgba(255,255,255,0.06)',
  },
  dueNum: { fontSize: 34, fontWeight: 800, color: '#F2B705', lineHeight: 1 },
  dueLabel: { fontSize: 13, color: '#9AA5B8', marginTop: 4 },
  primaryBtn: {
    background: '#4C6EF5', color: '#fff', padding: '12px 18px', borderRadius: 12, fontWeight: 700, fontSize: 14,
  },
  section: {},
  sectionTitle: { fontSize: 15, fontWeight: 700, margin: '0 0 4px', color: '#E8ECF4' },
  sectionSub: { fontSize: 12, color: '#7C8798', margin: '0 0 12px' },
  starGrid: { display: 'flex', flexWrap: 'wrap', gap: 8, background: 'rgba(255,255,255,0.03)', padding: 16, borderRadius: 14 },
  legendRow: { display: 'flex', gap: 16, fontSize: 12, color: '#9AA5B8', marginTop: 8 },
  chipRow: { display: 'flex', gap: 8, flexWrap: 'wrap' },
  chip: {
    background: 'rgba(255,255,255,0.05)', color: '#E8ECF4', padding: '9px 14px', borderRadius: 10, fontSize: 13, fontWeight: 600,
  },
  filterChip: {
    background: 'transparent', color: '#7C8798', border: '1px solid rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: 999, fontSize: 12,
  },
  filterChipActive: { background: '#4C6EF5', color: '#fff', border: '1px solid #4C6EF5' },
  searchInput: {
    width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 10, padding: '10px 14px', color: '#E8ECF4', fontSize: 14, marginBottom: 12,
  },
  browseWrap: { display: 'flex', flexDirection: 'column', gap: 12 },
  wordList: { display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 },
  wordRow: {
    display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.03)',
    borderRadius: 12, padding: '10px 14px',
  },
  wordRowTop: { display: 'flex', alignItems: 'baseline', gap: 8 },
  wordRowWord: { fontWeight: 700, fontSize: 15 },
  wordRowPos: { fontSize: 11, color: '#7C8798' },
  wordRowLevel: { fontSize: 10, color: '#4C6EF5', background: 'rgba(76,110,245,0.12)', padding: '1px 6px', borderRadius: 6 },
  wordRowZh: { fontSize: 12, color: '#9AA5B8', marginTop: 2 },
  boxIndicator: { display: 'flex', gap: 2 },
  boxDot: { width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,255,255,0.15)' },
  boxDotFilled: { background: '#F2B705' },
  deleteBtn: { background: 'transparent', color: '#7C8798', fontSize: 14, padding: 4 },
  emptyState: { textAlign: 'center', color: '#7C8798', padding: '30px 0', fontSize: 13 },
  addForm: { display: 'flex', flexDirection: 'column', gap: 14 },
  label: { display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: '#9AA5B8' },
  input: {
    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10,
    padding: '10px 12px', color: '#E8ECF4', fontSize: 14,
  },
  textarea: {
    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10,
    padding: '10px 12px', color: '#E8ECF4', fontSize: 14, minHeight: 70, resize: 'vertical',
  },
  errorText: { color: '#FF9B9B', fontSize: 12 },
  statsWrap: { display: 'flex', flexDirection: 'column', gap: 24 },
  statGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 },
  statCard: { background: 'rgba(255,255,255,0.04)', borderRadius: 14, padding: '16px', textAlign: 'center' },
  statNum: { fontSize: 26, fontWeight: 800, color: '#F2B705' },
  statLabel: { fontSize: 12, color: '#9AA5B8', marginTop: 4 },
  barChart: { display: 'flex', gap: 10, alignItems: 'flex-end', height: 100, background: 'rgba(255,255,255,0.03)', borderRadius: 14, padding: '12px 14px' },
  barCol: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flex: 1 },
  bar: { width: '60%', background: 'linear-gradient(180deg, #7FA8F2, #4C6EF5)', borderRadius: 4, minHeight: 4 },
  barLabel: { fontSize: 11, color: '#7C8798' },
  boxDist: { display: 'flex', flexDirection: 'column', gap: 8 },
  boxDistRow: { display: 'flex', alignItems: 'center', gap: 10 },
  boxDistLabel: { fontSize: 12, color: '#9AA5B8', width: 48 },
  boxDistTrack: { flex: 1, height: 8, background: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' },
  boxDistFill: { height: '100%', background: '#F2B705' },
  boxDistCount: { fontSize: 12, color: '#9AA5B8', width: 24, textAlign: 'right' },
  reviewWrap: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, paddingTop: 12 },
  reviewProgress: { fontSize: 13, color: '#7C8798' },
  cardOuter: { perspective: 1000, width: '100%', maxWidth: 340 },
  card: {
    background: 'linear-gradient(160deg, #16213B, #1B2745)', borderRadius: 22, padding: '40px 28px',
    minHeight: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    border: '1px solid rgba(255,255,255,0.07)', textAlign: 'center', gap: 8, cursor: 'pointer',
    boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
  },
  cardFlipped: { cursor: 'default' },
  cardFace: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 },
  cardWord: { fontSize: 30, fontWeight: 800, letterSpacing: 0.5 },
  cardPos: { fontSize: 13, color: '#7C8798' },
  tapHint: { fontSize: 12, color: '#4C6EF5', marginTop: 14 },
  cardBack: { display: 'flex', flexDirection: 'column', gap: 12, width: '100%' },
  cardZh: { fontSize: 22, fontWeight: 700, color: '#F2B705' },
  cardExample: { fontSize: 13, color: '#9AA5B8', fontStyle: 'italic' },
  cardMnemonic: { fontSize: 12.5, color: '#7FA8F2', background: 'rgba(76,110,245,0.08)', padding: '10px 12px', borderRadius: 10, lineHeight: 1.6, textAlign: 'left' },
  gradeRow: { display: 'flex', gap: 8, width: '100%', maxWidth: 340 },
  gradeBtn: { flex: 1, padding: '12px 6px', borderRadius: 12, fontSize: 12.5, fontWeight: 700 },
  sessionEnd: { display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingTop: 60, gap: 4 },
};
