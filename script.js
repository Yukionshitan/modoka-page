/* ==========================================================
   HIGUCHI MADOKA // NOCTCHILL 02 — Interactive Logic
   ========================================================== */

const QUOTES = [
  {
    category: "solitude",
    source: "【カラカラカラ】 · 象征语句",
    jp: "すべてが泡となる世界だから　－沈黙だけがそれを守る",
    zh: "正因这是一个万物皆化为泡沫的世界——唯有沉默能守护它。",
  },
  {
    category: "producer",
    source: "日常・プロデュース · 经典台词",
    jp: "ミスター・オールドタイプ。いちいち情熱を燃やさないと、まともに仕事できないんですか？ 高燃費、ご苦労様です。",
    zh: "老派先生。不每次都燃起热情，就没法好好工作了吗？高油耗，真是辛苦您了。",
  },
  {
    category: "solitude",
    source: "【カラカラカラ】 · 印象独白",
    jp: "あなたは、愚直で、スーツも、折り目正しく、美しい。ああ、ぐちゃぐちゃに引き裂かれてしまえばいいのに。",
    zh: "您啊，愚直、西装也折痕规整、美丽得不可思议。啊啊，要是能被撕得乱七八糟就好了。",
  },
  {
    category: "stance",
    source: "人物核心态度 · 代表语录",
    jp: "伝えたくないから、言葉にしないんです。",
    zh: "正因为不想传达出去，才不诉诸于言语。",
  },
  {
    category: "producer",
    source: "プロデュース · 吐槽名言",
    jp: "歯の浮くようなセリフ……！ ここは舞踏会ですか、王子様……？",
    zh: "让人肉麻到发酸的台词……！这里是舞会吗，王子殿下……？",
  },
  {
    category: "producer",
    source: "休假提案 · 锐利回击",
    jp: "あなたと違って人間には休みが必要なんです。言葉……わかります？",
    zh: "和您不同，人类是需要休息的。「休息」这个词……听得懂吗？",
  },
];

const MR_TITLES = [
  { label: "ミスター・オールドタイプ", note: "对燃起不必要热血、讲究「高油耗」精神的制作人的标志性称呼。" },
  { label: "ミスター好青年", note: "礼貌的称呼底下藏着一丝难以捉摸的距离感与审视。" },
  { label: "ミスタードリーマー", note: "送给总爱描绘璀璨愿景与梦想的成年人的冷淡评语。" },
  { label: "ミスター不純物", note: "试图闯入四人原本透明而安静的日常时，会收到的防备标签。" },
  { label: "ミスター馬車馬", note: "吐槽制作人不知疲倦、完全不懂得给自己放假的工作方式。" },
];

const MEMBERS = {
  toru: {
    role: "NOCTCHILL · 01",
    hex: "#50D0D0",
    jp: "浅倉 透",
    en: "ASAKURA TORU · CV: 和久井優",
    desc: "拥有仿佛能穿透空气般清澈透明感的存在。住在円香隔壁，说话总是随性跳跃，却拥有让周围目光不自觉追随的天然引力。",
    rel: "最靠近、也最让円香放心不下的人。嘴上嫌麻烦，却比谁都更清楚透的脚步与光芒。",
  },
  madoka: {
    role: "NOCTCHILL · 02",
    hex: "#BE1E3E",
    jp: "樋口 円香",
    en: "HIGUCHI MADOKA · CV: 土屋李央",
    desc: "冷静、锐利，把真实情绪安静封存在沉默里的观察者。讨厌多余的修辞与廉价的热情，却在关键时刻比任何人都更清醒地守着属于四个人的平衡。",
    rel: "「トップアイドルなんて高望みしませんので　まあ、それなりに。」——不轻易把温柔挂在嘴边，但行动从来诚实。",
  },
  koito: {
    role: "NOCTCHILL · 03",
    hex: "#7967C3",
    jp: "福丸 小糸",
    en: "FUKUMARU KOITO · CV: 田嶌紗蘭",
    desc: "认真努力、成绩优秀，却总是担心自己跟不上大家节奏的青梅竹马。偶尔紧张得发抖，仍然拼命踮起脚尖向前奔跑。",
    rel: "对容易钻牛角尖的小糸会直言不讳地泼冷水，但其实一直悄悄留意着她的不安与努力。",
  },
  hinana: {
    role: "NOCTCHILL · 04",
    hex: "#FFC639",
    jp: "市川 雛菜",
    en: "ICHIKAWA HINANA · CV: 岡咲美保",
    desc: "以「幸せな自分」为最高准则的自由派少女。看似飘忽随意，其实敏锐地理解世事规则，用最轻盈的姿态选择让自己开心的方式。",
    rel: "面对游刃有余、总能保持自我步调的雏菜，円香常常在心里无奈叹气，却也认可她那份通透。",
  },
};

const TRACKS = [
  {
    num: "01",
    type: "SOLO 1ST",
    title: "夢見鳥",
    album: "THE IDOLM@STER SHINY COLORS COLORFUL FE@THERS -Stella-",
    date: "2021.01.20",
    credits: "作詞：秋浦智裕 (onetrap) / 作曲：家原正樹・Jam9 / 編曲：家原正樹",
    note: "「梦中蝶」般脆弱而澄澈的旋律，折射着樋口円香细腻摇曳的内心与不愿被轻易触碰的距离感。",
    cover: "assets/motif-yumemidori.jpg",
    chordSet: [220.0, 261.63, 329.63, 392.0], // Am7
  },
  {
    num: "02",
    type: "SOLO 2ND",
    title: "ダミーガール",
    album: "THE IDOLM@STER SHINY COLORS HOPEFUL FE@THERS -Stella-",
    date: "2026.09.16",
    credits: "作詞・作曲・編曲：涼木シンジ (KEYTONE)",
    note: "2026 年 9 月发行的第二首个人曲。冷峻锋利又带着隐秘张力，将「沉默外壳下的真实」推向全新的层次。",
    cover: "assets/hero-visual.jpg",
    chordSet: [196.0, 233.08, 293.66, 369.99], // Gm(maj7)
  },
  {
    num: "03",
    type: "UNIT",
    title: "いつだって僕らは",
    album: "THE IDOLM@STER SHINY COLORS GR@DATE WING 07",
    date: "2020.09.16",
    credits: "作詞・作曲・編曲：秋浦智裕 / 歌唱：noctchill",
    note: "noctchill 极具代表性的出道曲。像是踩在暮色余温的海岸线上，四人的声音自然交汇成透明的风。",
    cover: "assets/hero-visual.jpg",
    chordSet: [261.63, 329.63, 392.0, 493.88], // Cmaj7
  },
  {
    num: "04",
    type: "UNIT",
    title: "あの花のように",
    album: "THE IDOLM@STER SHINY COLORS GR@DATE WING 07",
    date: "2020.09.16",
    credits: "作詞：きみコ / 作曲・編曲：Lantan / 歌唱：noctchill",
    note: "短暂盛开又消散的夏夜烟火意象——明明知道总会褪色，却仍让人想停下脚步多看一秒。",
    cover: "assets/motif-yumemidori.jpg",
    chordSet: [246.94, 293.66, 369.99, 440.0], // Bm7
  },
  {
    num: "05",
    type: "UNIT",
    title: "アスファルトを鳴らして",
    album: "THE IDOLM@STER SHINY COLORS PANOR@MA WING 07",
    date: "2022.10.12",
    credits: "作詞：秋浦智裕 / 作曲・編曲：鈴谷皆人 / 歌唱：noctchill",
    note: "雨后潮湿的柏油路面与微凉夜风。一步步踩响的声音里，装着走向未知未来的微微悸动。",
    cover: "assets/motif-ginkgo.jpg",
    chordSet: [174.61, 220.0, 261.63, 329.63], // Fmaj7
  },
  {
    num: "06",
    type: "UNIT",
    title: "Catch the Breeze",
    album: "THE IDOLM@STER SHINY COLORS PANOR@MA WING 07",
    date: "2022.10.12",
    credits: "歌唱：noctchill",
    note: "轻盈跃动的疾走感与澄明和声，像是把窗外的整片海风一下子揽进怀里。",
    cover: "assets/hero-visual.jpg",
    chordSet: [293.66, 349.23, 440.0, 523.25], // Dm7
  },
];

const CARDS = [
  {
    date: "2020.05.22",
    title: "【カラカラカラ】",
    rarity: "P-SSR",
    limited: false,
    pool: "初期实装 · 聲魚 円香・樹里ガシャ",
    desc: "樋口円香的首张 P-SSR。空壳与回响的隐喻贯穿始终，精准勾勒出她最初与制作人之间绷紧、冷冽又难以忽视的距离。",
    tags: ["初始 P-SSR", "核心印象", "经典台词"],
  },
  {
    date: "2020.10.21",
    title: "【ギンコ・ビローバ】",
    rarity: "P-SSR",
    limited: true,
    pool: "期间限定ガシャ",
    desc: "标题取自银杏的学名 Ginkgo biloba。在微凉的秋色光影里，对话间交锋的试探与余韵让人久久回味。",
    tags: ["期间限定", "秋日银杏", "光影美学"],
  },
  {
    date: "2021.08.31",
    title: "【ピトス・エルピス】",
    rarity: "P-SSR",
    limited: true,
    pool: "期间限定ガシャ",
    desc: "借喻希腊神话中潘多拉之匣（ピトス）与最后留下的希望（エルピス）。沉默表层之下隐藏的激情与挣扎在此时悄然裂开缝隙。",
    tags: ["期间限定", "希腊神话意象", "剧情转折"],
  },
  {
    date: "2022.12.09",
    title: "【Merry】",
    rarity: "P-SSR",
    limited: true,
    pool: "トワコレガシャ（限定）",
    desc: "冬日微光下的温柔反差与安静陪伴，褪去一部分尖刺后浮现出难得的柔和余温。",
    tags: ["トワコレ", "冬日氛围", "情绪沉淀"],
  },
  {
    date: "2023.03.03",
    title: "【バグ・ル】",
    rarity: "P-SSR",
    limited: true,
    pool: "マイコレガシャ（附《夢見鳥》2DMV）",
    desc: "伴随着个人曲《夢見鳥》2DMV 一同亮相，如同水面浮现的微光气泡，将玻璃般的透明感推向极致。",
    tags: ["マイコレ", "夢見鳥 2DMV", "气泡意象"],
  },
  {
    date: "2023.07.31",
    title: "【キン・コン】",
    rarity: "P-SSR",
    limited: true,
    pool: "期间限定ガシャ",
    desc: "以轻脆的回响节奏命名，在明朗夏色与微凉眼神的交错间留下一抹微妙的距离感。",
    tags: ["期间限定", "夏日回响"],
  },
  {
    date: "2024.02.19",
    title: "【フリークス・アリー】",
    rarity: "P-SSR",
    limited: false,
    pool: "プラチナガシャ（恒常）",
    desc: "都市巷弄间的霓虹与冷色倒影，展现樋口円香一贯犀利而克制的时尚气质。",
    tags: ["恒常 P-SSR", "都市夜色"],
  },
  {
    date: "2024.07.18",
    title: "【ジャンク・ション】",
    rarity: "P-SSR",
    limited: true,
    pool: "パラレルコレクション（パラコレ）",
    desc: "命运交汇的十字路口（Junction），以平行视角呈现令人屏息的另一重可能。",
    tags: ["パラコレ", "平行意象"],
  },
  {
    date: "2025.07.08",
    title: "【アマテラス】",
    rarity: "UR",
    limited: false,
    pool: "プラチナガシャ（新稀有度 UR）",
    desc: "2025 年登场的 UR 稀有度卡面，冷冽光辉与极具冲击力的构图，带来前所未有的视觉张力。",
    tags: ["UR", "2025 实装", "高光纪念"],
  },
  {
    date: "2026.06.09",
    title: "【ダイヤモンド・クラリティ】",
    rarity: "P-SSR",
    limited: true,
    pool: "期间限定ガシャ（婚纱主题）",
    desc: "如同钻石般冷澈透明的折射光影，纯净色调下依然保持着独属于樋口円香的清醒与优雅。",
    tags: ["期间限定", "2026 实装", "纯白折射"],
  },
  {
    date: "2026.09.29",
    title: "【Hug？】",
    rarity: "P-SSR",
    limited: true,
    pool: "キャスコレガシャ（キャスティングコレクション）",
    desc: "带着一丝疑问号的距离试探——正是这份既不轻许、又不完全拒绝的微妙留白，最像她本人。",
    tags: ["キャスコレ", "2026 实装", "留白美学"],
  },
];

const TERMINAL_SCENARIOS = [
  {
    label: "熬夜提交企划",
    producer: "円香，这是我通宵改好的新企划，你觉得怎么样？",
    madoka: "「……顶着这副黑眼圈递过来，是打算让我夸您勤奋吗？高油耗，ご苦労様です。先去补觉，企划我会看的。」",
    badge: "称号授予：ミスター馬車馬 · 室温 14°C",
    temp: "室温: 14°C · 距离感: 微微叹气",
  },
  {
    label: "在海边说热血台词",
    producer: "听着这片海浪的声音，我觉得我们一定能抵达最闪耀的地方！",
    madoka: "「歯の浮くようなセリフ……！ ここは舞踏会ですか、王子様……？ 海风很冷，麻烦别再突然摆出那副表情了。」",
    badge: "称号授予：ミスター・オールドタイプ · 室温 9°C",
    temp: "室温: 9°C · 距离感: 警戒拉满",
  },
  {
    label: "提议取消休假",
    producer: "大家最近状态很好，周末要不加一场自主训练吧？",
    madoka: "「あなたと違って人間には休みが必要なんです。言葉……わかります？ 请把那份日程表收回去。」",
    badge: "称号授予：ミスター不純物 · 室温 2°C",
    temp: "室温: 2°C · 距离感: 绝对零度",
  },
  {
    label: "夸她笑容很可爱",
    producer: "刚才那张照片，円香笑起来真的很可爱啊。",
    madoka: "「……无聊的奉承。摄影师的要求我只是照做而已。……还有，别一直盯着取景器看。」",
    badge: "称号授予：ミスター好青年 · 室温 16°C",
    temp: "室温: 16°C · 距离感: 视线移开",
  },
  {
    label: "递上一杯热可可",
    producer: "天气降温了，喝杯热的休息一下吧。",
    madoka: "「……谢谢。只是因为太冷了才接过来的，别想太多。」",
    badge: "特殊状态：静默接受 · 室温 21°C",
    temp: "室温: 21°C · 距离感: 破例微温",
  },
  {
    label: "问她的梦想是什么",
    producer: "说起来，円香自己对成为偶像有什么梦想吗？",
    madoka: "「別にないです。トップアイドルなんて高望みしませんので　まあ、それなりに。——伝えたくないから、言葉にしないんです。」",
    badge: "称号授予：ミスタードリーマー · 室温 12°C",
    temp: "室温: 12°C · 距离感: 沉默守卫",
  },
];

// ---------- 全局状态 ----------
let quoteFilter = "all";
let quoteIndex = 0;
let cardFilter = "all";
let currentTrackIndex = 0;
let isVinylPlaying = false;
let isSoundEnabled = false;
let audioCtx = null;
let synthTimer = null;
let typingTimer = null;

// ---------- DOM 引用 ----------
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 1800);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(label || `已复制 ${text}`);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    showToast(label || `已复制 ${text}`);
  }
}

// ---------- 复制色号绑定 ----------
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const hex = btn.getAttribute("data-copy");
    copyText(hex, `已复制色号 ${hex}`);
  });
});

// ---------- 顶部氛围与导航控制 ----------
const header = document.getElementById("site-header");
const progressBar = document.getElementById("scroll-progress");
const moodToggle = document.getElementById("mood-toggle");
const moodLabel = document.getElementById("mood-label");
const soundToggle = document.getElementById("sound-toggle");
const soundLabel = document.getElementById("sound-label");
const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");

window.addEventListener(
  "scroll",
  () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 40);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : "0%";
  },
  { passive: true }
);

moodToggle.addEventListener("click", () => {
  const isCrimson = document.body.dataset.mood === "crimson";
  document.body.dataset.mood = isCrimson ? "twilight" : "crimson";
  moodToggle.setAttribute("aria-pressed", String(!isCrimson));
  moodLabel.textContent = isCrimson ? "静寂" : "绯红";
  playGlassChime(isCrimson ? 523.25 : 440);
});

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  mobileDrawer.hidden = expanded;
});

mobileDrawer.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.hidden = true;
  });
});

// ---------- 导航当前区域高亮 ----------
const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
const observedSections = navLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => {
          a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);
observedSections.forEach((sec) => navObserver.observe(sec));

// ---------- 滚动显现 ----------
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ---------- 鼠标微光 & 卡片高光 ----------
const cursorGlow = document.getElementById("cursor-glow");
const heroMedia = document.getElementById("hero-media");
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
window.addEventListener(
  "pointermove",
  (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    cursorGlow.style.opacity = "1";
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;

    if (!prefersReduced && window.scrollY < window.innerHeight) {
      const dx = (e.clientX / window.innerWidth - 0.5) * -14;
      const dy = (e.clientY / window.innerHeight - 0.5) * -10;
      heroMedia.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    }
  },
  { passive: true }
);

document.querySelectorAll(".spotlight").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

// ---------- 10.27 生日倒计时 ----------
function updateBirthdayCountdown() {
  const el = document.getElementById("birthday-countdown");
  const now = new Date();
  const year = now.getFullYear();
  let target = new Date(year, 9, 27, 0, 0, 0); // 10月27日
  if (now.getMonth() === 9 && now.getDate() === 27) {
    el.textContent = "HAPPY BIRTHDAY";
    return;
  }
  if (now > target) {
    target = new Date(year + 1, 9, 27, 0, 0, 0);
  }
  const diff = target - now;
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  el.textContent = `${days}d ${String(hours).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m`;
}
updateBirthdayCountdown();
setInterval(updateBirthdayCountdown, 30000);

// ---------- 语录轮播 ----------
const quoteSourceEl = document.getElementById("quote-source");
const quoteJpEl = document.getElementById("quote-jp");
const quoteZhEl = document.getElementById("quote-zh");
const quoteCounterEl = document.getElementById("quote-counter");
const quoteBodyEl = document.querySelector(".quote-body");

function getFilteredQuotes() {
  return quoteFilter === "all" ? QUOTES : QUOTES.filter((q) => q.category === quoteFilter);
}

function renderQuote(animate = true) {
  const list = getFilteredQuotes();
  if (!list.length) return;
  quoteIndex = ((quoteIndex % list.length) + list.length) % list.length;
  const q = list[quoteIndex];

  const apply = () => {
    quoteSourceEl.textContent = q.source;
    quoteJpEl.textContent = q.jp;
    quoteZhEl.textContent = q.zh;
    quoteCounterEl.textContent = `${String(quoteIndex + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
    quoteBodyEl.classList.remove("is-fading");
  };

  if (animate) {
    quoteBodyEl.classList.add("is-fading");
    setTimeout(apply, 180);
  } else {
    apply();
  }
}

document.querySelectorAll("[data-quote-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-quote-filter]").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    quoteFilter = btn.getAttribute("data-quote-filter");
    quoteIndex = 0;
    renderQuote(true);
  });
});

document.getElementById("prev-quote").addEventListener("click", () => {
  quoteIndex -= 1;
  renderQuote(true);
});

document.getElementById("next-quote").addEventListener("click", () => {
  quoteIndex += 1;
  renderQuote(true);
});

document.getElementById("random-quote-btn").addEventListener("click", () => {
  const list = getFilteredQuotes();
  if (list.length <= 1) return;
  let next = quoteIndex;
  while (next === quoteIndex) next = Math.floor(Math.random() * list.length);
  quoteIndex = next;
  renderQuote(true);
});

document.getElementById("copy-quote-btn").addEventListener("click", () => {
  const q = getFilteredQuotes()[quoteIndex];
  copyText(`${q.jp}\n${q.zh}`, "已复制台词");
});

renderQuote(false);

// ---------- 「ミスター」词典 ----------
const mrChipsEl = document.getElementById("mr-chips");
const mrContext = document.createElement("div");
mrContext.className = "mr-context-box";
mrContext.textContent = MR_TITLES[0].note;
mrChipsEl.after(mrContext);

MR_TITLES.forEach((item, idx) => {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = `mr-chip${idx === 0 ? " is-active" : ""}`;
  chip.textContent = item.label;
  const select = () => {
    mrChipsEl.querySelectorAll(".mr-chip").forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    mrContext.textContent = item.note;
  };
  chip.addEventListener("click", select);
  chip.addEventListener("mouseenter", select);
  mrChipsEl.appendChild(chip);
});

// ---------- ノクチル星图 ----------
const starNodes = document.querySelectorAll(".star-node");
const constLines = document.querySelectorAll(".constellation-lines line");
const memberDetail = document.getElementById("member-detail");

function selectMember(key) {
  const data = MEMBERS[key];
  if (!data) return;

  starNodes.forEach((node) => node.classList.toggle("is-active", node.dataset.member === key));
  document.getElementById("member-role").textContent = data.role;
  document.getElementById("member-hex").textContent = data.hex;
  document.getElementById("member-jp").textContent = data.jp;
  document.getElementById("member-en").textContent = data.en;
  document.getElementById("member-desc").textContent = data.desc;
  document.getElementById("member-rel").textContent = data.rel;

  const bar = document.getElementById("member-bar");
  bar.style.background = data.hex;
  bar.style.boxShadow = `0 0 18px ${data.hex}`;
  memberDetail.style.setProperty("--active-member-color", data.hex);

  constLines.forEach((line) => {
    const pair = line.getAttribute("data-pair");
    const linked = pair.includes(key);
    line.style.setProperty("--active-member-color", data.hex);
    line.classList.toggle("is-linked", linked);
    line.classList.toggle("is-dim", !linked);
  });
}

starNodes.forEach((node) => {
  node.addEventListener("click", () => {
    selectMember(node.dataset.member);
    playGlassChime(440);
  });
});
selectMember("madoka");

// ---------- 乐章与原创微光合成音景 ----------
const trackListEl = document.getElementById("track-list");
const vinylCover = document.getElementById("vinyl-cover");
const vinylDisc = document.getElementById("vinyl-disc");
const eqBars = document.getElementById("eq-bars");
const playToggle = document.getElementById("play-toggle");
const playIcon = document.getElementById("play-icon");
const playText = document.getElementById("play-text");

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playGlassChime(freq) {
  if (!isSoundEnabled && !isVinylPlaying) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.04, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 1.45);
}

function startAmbientLoop() {
  stopAmbientLoop();
  const ctx = ensureAudio();
  if (!ctx) return;
  let step = 0;
  const tick = () => {
    const track = TRACKS[currentTrackIndex];
    const chord = track.chordSet;
    const freq = chord[step % chord.length];
    playGlassChime(freq);
    if (step % 2 === 0) playGlassChime(chord[0] * 0.5);
    step += 1;
  };
  tick();
  synthTimer = setInterval(tick, 950);
}

function stopAmbientLoop() {
  clearInterval(synthTimer);
  synthTimer = null;
}

soundToggle.addEventListener("click", () => {
  isSoundEnabled = !isSoundEnabled;
  soundToggle.setAttribute("aria-pressed", String(isSoundEnabled));
  soundLabel.textContent = isSoundEnabled ? "微光音" : "静音";
  if (isSoundEnabled) {
    ensureAudio();
    playGlassChime(523.25);
  } else if (isVinylPlaying) {
    toggleVinyl(false);
  }
});

function toggleVinyl(forceState) {
  isVinylPlaying = typeof forceState === "boolean" ? forceState : !isVinylPlaying;
  vinylDisc.classList.toggle("is-spinning", isVinylPlaying);
  eqBars.classList.toggle("is-playing", isVinylPlaying);
  playToggle.setAttribute("aria-pressed", String(isVinylPlaying));
  playIcon.textContent = isVinylPlaying ? "❚❚" : "▶";
  playText.textContent = isVinylPlaying ? "暂停氛围" : "氛围试听";

  if (isVinylPlaying) {
    isSoundEnabled = true;
    soundToggle.setAttribute("aria-pressed", "true");
    soundLabel.textContent = "微光音";
    startAmbientLoop();
  } else {
    stopAmbientLoop();
  }
}

playToggle.addEventListener("click", () => toggleVinyl());

function selectTrack(index) {
  currentTrackIndex = index;
  const t = TRACKS[index];
  document.getElementById("np-type").textContent = t.type;
  document.getElementById("np-date").textContent = t.date;
  document.getElementById("np-title").textContent = t.title;
  document.getElementById("np-album").textContent = t.album;
  document.getElementById("np-credits").textContent = t.credits;
  document.getElementById("np-note").textContent = t.note;
  vinylCover.style.opacity = "0.25";
  setTimeout(() => {
    vinylCover.src = t.cover;
    vinylCover.style.opacity = "1";
  }, 150);

  trackListEl.querySelectorAll(".track-item").forEach((el, i) => {
    el.classList.toggle("is-active", i === index);
    el.setAttribute("aria-selected", String(i === index));
  });

  if (isVinylPlaying) startAmbientLoop();
}

TRACKS.forEach((t, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `track-item${idx === 0 ? " is-active" : ""}`;
  btn.setAttribute("role", "option");
  btn.setAttribute("aria-selected", String(idx === 0));
  btn.innerHTML = `
    <span class="track-num mono">${t.num}</span>
    <span class="track-info">
      <strong>${t.title}</strong>
      <span>${t.date}</span>
    </span>
    <span class="track-badge mono">${t.type}</span>
  `;
  btn.addEventListener("click", () => selectTrack(idx));
  trackListEl.appendChild(btn);
});
selectTrack(0);

// ---------- 纪念卡面时间轴与弹窗 ----------
const timelineEl = document.getElementById("timeline");
const modalEl = document.getElementById("card-modal");
const modalClose = document.getElementById("modal-close");

function openCardModal(card) {
  document.getElementById("modal-rarity").textContent = card.rarity;
  document.getElementById("modal-date").textContent = card.date;
  document.getElementById("modal-title").textContent = card.title;
  document.getElementById("modal-pool").textContent = card.pool;
  document.getElementById("modal-desc").textContent = card.desc;
  const tagsEl = document.getElementById("modal-tags");
  tagsEl.innerHTML = "";
  card.tags.forEach((tg) => {
    const span = document.createElement("span");
    span.className = "modal-tag";
    span.textContent = tg;
    tagsEl.appendChild(span);
  });
  modalEl.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCardModal() {
  modalEl.hidden = true;
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeCardModal);
modalEl.addEventListener("click", (e) => {
  if (e.target === modalEl) closeCardModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalEl.hidden) closeCardModal();
});

function renderTimeline() {
  timelineEl.innerHTML = "";
  const list = CARDS.filter((c) => {
    if (cardFilter === "all") return true;
    if (cardFilter === "limited") return c.limited;
    return c.rarity === cardFilter;
  });

  list.forEach((c) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `timeline-item${c.rarity === "UR" ? " is-ur" : ""}`;
    btn.innerHTML = `
      <div class="tl-top">
        <span class="tl-date mono">${c.date}</span>
        <span class="tl-rarity mono">${c.rarity}${c.limited ? " · LTD" : ""}</span>
      </div>
      <h3 class="tl-title">${c.title}</h3>
      <span class="tl-meta">${c.pool}</span>
    `;
    btn.addEventListener("click", () => openCardModal(c));
    timelineEl.appendChild(btn);
  });
}

document.querySelectorAll("[data-card-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-card-filter]").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    cardFilter = btn.getAttribute("data-card-filter");
    renderTimeline();
  });
});
renderTimeline();

// ---------- 「ミスター」互动终端 ----------
const promptGrid = document.getElementById("prompt-grid");
const terminalOut = document.getElementById("terminal-output");
const tempBadge = document.getElementById("temp-badge");

function runTerminalScenario(sc, activeBtn) {
  promptGrid.querySelectorAll(".prompt-btn").forEach((b) => b.classList.toggle("is-active", b === activeBtn));
  clearInterval(typingTimer);
  tempBadge.textContent = sc.temp;

  terminalOut.innerHTML = "";
  const pLine = document.createElement("div");
  pLine.className = "log-line producer";
  pLine.innerHTML = `<span class="mono">[PRODUCER]</span> ${sc.producer}`;

  const mLine = document.createElement("div");
  mLine.className = "log-line madoka";
  const prefix = document.createElement("span");
  prefix.className = "mono";
  prefix.style.color = "#e93c5e";
  prefix.style.marginRight = "8px";
  prefix.textContent = "[MADOKA]";
  const textSpan = document.createElement("span");
  mLine.appendChild(prefix);
  mLine.appendChild(textSpan);

  const bLine = document.createElement("div");
  bLine.className = "log-line badge-award mono";
  bLine.style.opacity = "0";
  bLine.textContent = `> ${sc.badge}`;

  terminalOut.appendChild(pLine);
  terminalOut.appendChild(mLine);
  terminalOut.appendChild(bLine);

  let i = 0;
  typingTimer = setInterval(() => {
    textSpan.textContent += sc.madoka[i];
    i += 1;
    if (i >= sc.madoka.length) {
      clearInterval(typingTimer);
      bLine.style.transition = "opacity 0.35s ease";
      bLine.style.opacity = "1";
    }
  }, 24);
  playGlassChime(392);
}

TERMINAL_SCENARIOS.forEach((sc) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "prompt-btn";
  btn.textContent = `↗ ${sc.label}`;
  btn.addEventListener("click", () => runTerminalScenario(sc, btn));
  promptGrid.appendChild(btn);
});

// ---------- 背景动态气泡 & 交互水波画布 ----------
const canvas = document.getElementById("ambient-canvas");
const ctx2d = canvas.getContext("2d");
let w = 0;
let h = 0;
const bubbles = [];
const ripples = [];

function resizeCanvas() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const bubbleCount = Math.min(48, Math.max(20, Math.floor(window.innerWidth / 34)));
for (let i = 0; i < bubbleCount; i++) {
  bubbles.push({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 3.4 + 0.9,
    vy: Math.random() * 0.38 + 0.12,
    vx: (Math.random() - 0.5) * 0.18,
    alpha: Math.random() * 0.38 + 0.08,
    hue: Math.random() > 0.72 ? "crimson" : Math.random() > 0.45 ? "cyan" : "white",
  });
}

window.addEventListener("click", (e) => {
  ripples.push({ x: e.clientX, y: e.clientY, r: 4, maxR: 120, alpha: 0.38 });
});

function drawAmbient() {
  ctx2d.clearRect(0, 0, w, h);

  // 气泡漂浮与鼠标轻微回避
  for (const b of bubbles) {
    if (!prefersReduced) {
      b.y -= b.vy;
      b.x += b.vx;
      const dx = b.x - mouse.x;
      const dy = b.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0 && dist < 110) {
        const push = (110 - dist) / 110;
        b.x += (dx / dist) * push * 0.85;
        b.y += (dy / dist) * push * 0.55;
      }
      if (b.y < -16) {
        b.y = h + 16;
        b.x = Math.random() * w;
      }
      if (b.x < -16) b.x = w + 16;
      if (b.x > w + 16) b.x = -16;
    }

    const strokeColor =
      b.hue === "crimson"
        ? `rgba(233, 60, 94, ${b.alpha})`
        : b.hue === "cyan"
          ? `rgba(80, 208, 208, ${b.alpha})`
          : `rgba(240, 244, 255, ${b.alpha * 0.7})`;

    ctx2d.beginPath();
    ctx2d.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx2d.strokeStyle = strokeColor;
    ctx2d.lineWidth = 1;
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(b.x - b.r * 0.32, b.y - b.r * 0.32, b.r * 0.25, 0, Math.PI * 2);
    ctx2d.fillStyle = `rgba(255,255,255,${b.alpha * 0.9})`;
    ctx2d.fill();
  }

  // 点击水波纹
  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i];
    rp.r += 2.2;
    rp.alpha *= 0.962;
    ctx2d.beginPath();
    ctx2d.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
    ctx2d.strokeStyle = `rgba(80, 208, 208, ${rp.alpha})`;
    ctx2d.lineWidth = 1.1;
    ctx2d.stroke();
    if (rp.alpha < 0.015 || rp.r > rp.maxR) ripples.splice(i, 1);
  }

  requestAnimationFrame(drawAmbient);
}
drawAmbient();
