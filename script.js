/* ============================================================
   HIGUCHI MADOKA — LIQUID DAYLIGHT EDITION (JS)
   ============================================================ */

const STILLS = [
  {
    src: "assets/madoka-underwater.jpg",
    title: "水面与光 · 主视觉",
    meta: "KEY VISUAL · UPLOADED ART",
  },
  {
    src: "assets/frame-caustics.jpg",
    title: "水面波光与浮花",
    meta: "1050210010.mp4 · 00:00.8",
  },
  {
    src: "assets/frame-wink.jpg",
    title: "抬手蔽光・微睁",
    meta: "1050210010.mp4 · 00:05.6",
  },
  {
    src: "assets/frame-close.jpg",
    title: "浮花凝眸",
    meta: "1050210010.mp4 · 00:12.5",
  },
  {
    src: "assets/frame-gaze.jpg",
    title: "伸手直视",
    meta: "1050210010.mp4 · 00:14.5",
  },
];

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
    source: "【カラカラカラ】 · 独白",
    jp: "あなたは、愚直で、スーツも、折り目正しく、美しい。ああ、ぐちゃぐちゃに引き裂かれてしまえばいいのに。",
    zh: "您啊，愚直、西装也折痕规整、美丽得不可思议。啊啊，要是能被撕得乱七八糟就好了。",
  },
  {
    category: "stance",
    source: "代表态度 · 语录",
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

const MR_ITEMS = [
  { label: "ミスター・オールドタイプ", note: "献给每次工作都要燃起不必要热情、堪称「高油耗」的制作人。" },
  { label: "ミスター好青年", note: "看似礼貌的称呼底下，藏着清醒的距离感与审视。" },
  { label: "ミスタードリーマー", note: "送给总爱描绘璀璨愿景与梦想的大人的冷淡评语。" },
  { label: "ミスター不純物", note: "当外界试图闯入四人原本透明的日常时，会收到的防备标签。" },
  { label: "ミスター馬車馬", note: "吐槽制作人不知疲倦、完全不懂得给自己放假的工作习惯。" },
];

const MEMBERS = {
  toru: {
    role: "NOCTCHILL · 01",
    hex: "#50d0d0",
    jp: "浅倉 透",
    en: "ASAKURA TORU · CV: 和久井 優",
    desc: "仿佛能透过日光与空气的透明存在。住在円香隔壁，说话跳跃随性，却天然吸引着所有人的目光。",
    rel: "离円香最近、也最让她放心不下的人。嘴上嫌麻烦，行动上却始终记挂着透的脚步。",
    note: 587.33,
  },
  madoka: {
    role: "NOCTCHILL · 02",
    hex: "#be1e3e",
    jp: "樋口 円香",
    en: "HIGUCHI MADOKA · CV: 土屋 李央",
    desc: "17 岁，B 型，蠍座，東京都出身。嘴上说着「別にないです」，却在关键时刻比任何人都更清醒地守护着四人之间的平衡。",
    rel: "「トップアイドルなんて高望みしませんので　まあ、それなりに。」——不把温柔挂在嘴边，却把细腻留在沉默里。",
    note: 523.25,
  },
  koito: {
    role: "NOCTCHILL · 03",
    hex: "#7967c3",
    jp: "福丸 小糸",
    en: "FUKUMARU KOITO · CV: 田嶌 紗蘭",
    desc: "认真努力又爱逞强的青梅竹马。即使担心自己跟不上大家的节奏，也一直踮起脚尖向前跑。",
    rel: "对容易焦虑的小糸会直言提醒，却也会悄悄留意她的不安与努力。",
    note: 659.25,
  },
  hinana: {
    role: "NOCTCHILL · 04",
    hex: "#ffc639",
    jp: "市川 雛菜",
    en: "ICHIKAWA HINANA · CV: 岡咲 美保",
    desc: "把「幸せな自分」放在首位的自由派。看似飘忽随意，其实非常通透，总能以最轻盈的方式选择自己。",
    rel: "面对游刃有余的雏菜，円香常常在心里微微叹气，却也认可她那份清醒。",
    note: 783.99,
  },
};

const TRACKS = [
  {
    num: "01",
    listenUrl: "https://www.youtube.com/watch?v=2hQEVSFaQV4",
    type: "SOLO 1ST",
    title: "夢見鳥",
    album: "COLORFUL FE@THERS -Stella-",
    date: "2021.01.20",
    credits: "作詞：秋浦智裕 (onetrap) / 作曲：家原正樹・Jam9 / 編曲：家原正樹",
    note: "像浮在日光水面上的玻璃蝶，澄澈易碎，映照出樋口円香细腻摇曳的内心。",
    cover: "assets/frame-caustics.jpg",
    interval: 430,
    chords: [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 392.0],
    ],
  },
  {
    num: "02",
    listenUrl: "https://lnk.to/LACA-25301s",
    type: "SOLO 2ND",
    title: "ダミーガール",
    album: "HOPEFUL FE@THERS -Stella-",
    date: "2026.09.16",
    credits: "作詞・作曲・編曲：涼木シンジ (KEYTONE)",
    note: "2026 年 9 月发行的第二首个人曲，将冷静外壳与隐秘张力推向全新层次。",
    cover: "assets/frame-gaze.jpg",
    interval: 390,
    chords: [
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 349.23],
      [246.94, 293.66, 369.99, 440.0],
      [164.81, 246.94, 329.63, 392.0],
    ],
  },
  {
    num: "03",
    listenUrl: "https://www.youtube.com/watch?v=sgq2T14EyMo",
    type: "UNIT",
    title: "いつだって僕らは",
    album: "GR@DATE WING 07",
    date: "2020.09.16",
    credits: "作詞・作曲・編曲：秋浦智裕 / 歌唱：noctchill",
    note: "noctchill 的出发之歌。仿佛踏着夏日余温与微风，四人的声音自然交织。",
    cover: "assets/madoka-underwater.jpg",
    interval: 410,
    chords: [
      [293.66, 369.99, 440.0, 554.37],
      [246.94, 293.66, 369.99, 440.0],
      [196.0, 246.94, 293.66, 369.99],
      [220.0, 277.18, 329.63, 440.0],
    ],
  },
  {
    num: "04",
    listenUrl: "https://www.youtube.com/watch?v=NaCSpXECH2o",
    type: "UNIT",
    title: "あの花のように",
    album: "GR@DATE WING 07",
    date: "2020.09.16",
    credits: "作詞：きみコ / 作曲・編曲：Lantan / 歌唱：noctchill",
    note: "明明知道花朵与烟火终会消散，还是会想在水面下抬头多看一秒。",
    cover: "assets/frame-close.jpg",
    interval: 460,
    chords: [
      [246.94, 293.66, 369.99, 440.0],
      [196.0, 246.94, 293.66, 369.99],
      [220.0, 277.18, 329.63, 493.88],
      [185.0, 220.0, 293.66, 369.99],
    ],
  },
  {
    num: "05",
    listenUrl: "https://www.youtube.com/watch?v=BvMOtJr56vA",
    type: "UNIT",
    title: "アスファルトを鳴らして",
    album: "PANOR@MA WING 07",
    date: "2022.10.12",
    credits: "作詞：秋浦智裕 / 作曲・編曲：鈴谷皆人 / 歌唱：noctchill",
    note: "轻快清透的节奏感，像雨过天晴后踩过水洼的清脆回响。",
    cover: "assets/frame-wink.jpg",
    interval: 360,
    chords: [
      [196.0, 246.94, 293.66, 369.99],
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [293.66, 369.99, 440.0, 523.25],
    ],
  },
  {
    num: "06",
    listenUrl: "https://www.youtube.com/watch?v=D8Jv1we451E",
    type: "UNIT",
    title: "Catch the Breeze",
    album: "PANOR@MA WING 07",
    date: "2022.10.12",
    credits: "歌唱：noctchill",
    note: "明亮轻盈的海风疾走感，将整个夏天的蓝天与波光收入耳畔。",
    cover: "assets/madoka-underwater.jpg",
    interval: 375,
    chords: [
      [174.61, 220.0, 261.63, 329.63],
      [261.63, 329.63, 392.0, 440.0],
      [220.0, 261.63, 329.63, 392.0],
      [233.08, 293.66, 349.23, 440.0],
    ],
  },
];

const PROMPTS = [
  {
    label: "熬夜提交企划",
    p: "円香，这是我通宵改好的企划，你看看怎么样？",
    m: "「……顶着黑眼圈递过来，是打算让我夸您高油耗吗？先去休息，企划我会看的。」",
    award: "授予称号：ミスター馬車馬 · 水温 19°C",
    temp: "水温 19°C · 微微叹气",
  },
  {
    label: "在泳池边说热血台词",
    p: "看着这片水面和阳光，我觉得我们一定能闪耀全场！",
    m: "「歯の浮くようなセリフ……！ ここは舞踏会ですか、王子様……？ 太阳很刺眼，别突然摆出那副表情了。」",
    award: "授予称号：ミスター・オールドタイプ · 水温 16°C",
    temp: "水温 16°C · 警戒上升",
  },
  {
    label: "提议取消休假",
    p: "大家状态很好，这周末要不要加一场自主练习？",
    m: "「あなたと違って人間には休みが必要なんです。言葉……わかります？ 请把那张表收回去。」",
    award: "授予称号：ミスター不純物 · 水温 8°C",
    temp: "水温 8°C · 绝对零度",
  },
  {
    label: "夸刚才的照片很漂亮",
    p: "刚拍的水下那一组，円香看起来真的很透明漂亮啊。",
    m: "「……无聊的奉承。摄影师怎么说我只是照做而已。……还有，别一直放大看。」",
    award: "授予称号：ミスター好青年 · 水温 25°C",
    temp: "水温 25°C · 视线移开",
  },
  {
    label: "递来一杯冰汽水",
    p: "天气这么热，先喝一口冰的吧。",
    m: "「……谢谢。只是因为太晒了才接过来的，别想太多。」",
    award: "特殊状态：静默接受 · 水温 27°C",
    temp: "水温 27°C · 破例微暖",
  },
  {
    label: "问兴趣和特技",
    p: "档案表上写的都是「別にないです」，真的一点都没有吗？",
    m: "「別にないです。——伝えたくないから、言葉にしないんです。」",
    award: "授予称号：ミスタードリーマー · 水温 20°C",
    temp: "水温 20°C · 沉默守卫",
  },
];

// ---------- Toast & 复制 ----------
const toastEl = document.getElementById("toast");
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 1800);
}

async function copyText(text, label) {
  let copied = false;
  try {
    await navigator.clipboard.writeText(text);
    copied = true;
  } catch {
    const previousFocus = document.activeElement;
    const t = document.createElement("textarea");
    t.value = text;
    t.setAttribute("readonly", "");
    t.style.position = "fixed";
    t.style.opacity = "0";
    t.style.pointerEvents = "none";
    document.body.appendChild(t);
    try {
      t.select();
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    } finally {
      t.remove();
      previousFocus?.focus?.({ preventScroll: true });
    }
  }
  showToast(copied ? (label || `已复制 ${text}`) : "复制失败，请手动复制");
  return copied;
}

document.querySelectorAll("[data-copy]").forEach((el) => {
  el.addEventListener("click", () => {
    const v = el.getAttribute("data-copy");
    copyText(v, `已复制色码 ${v}`);
    spawnRipple(window.innerWidth / 2, window.innerHeight / 2, "#be1e3e");
    playChime(783.99, { dur: 0.9, gain: 0.12 });
  });
});

// ---------- 顶部进度条 / 昼夜切换 / 菜单 ----------
const progressEl = document.getElementById("scroll-line-top");
window.addEventListener(
  "scroll",
  () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressEl.style.width = max > 0 ? `${Math.min(100, (window.scrollY / max) * 100)}%` : "0%";
  },
  { passive: true }
);

const themeToggle = document.getElementById("theme-toggle");
const themeLabel = document.getElementById("theme-label");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(isNight) {
  document.body.dataset.theme = isNight ? "night" : "daylight";
  themeToggle.setAttribute("aria-pressed", String(isNight));
  themeLabel.textContent = isNight ? "夜海" : "白昼";
  if (themeColorMeta) themeColorMeta.setAttribute("content", isNight ? "#071628" : "#e6f6ff");
  try {
    localStorage.setItem("madoka-theme", isNight ? "night" : "daylight");
  } catch {}
  if (typeof renderStaticWater === "function" && reduced) renderStaticWater();
}

try {
  if (localStorage.getItem("madoka-theme") === "night") {
    document.body.dataset.theme = "night";
    themeToggle.setAttribute("aria-pressed", "true");
    themeLabel.textContent = "夜海";
    if (themeColorMeta) themeColorMeta.setAttribute("content", "#071628");
  }
} catch {}

themeToggle.addEventListener("click", () => {
  const nextNight = document.body.dataset.theme !== "night";
  applyTheme(nextNight);
  playChime(nextNight ? 392.0 : 587.33, { sparkle: true });
});

const siteHeader = document.getElementById("site-header");
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

function closeMobileMenu() {
  menuBtn.setAttribute("aria-expanded", "false");
  mobileMenu.hidden = true;
}

menuBtn.addEventListener("click", () => {
  const open = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!open));
  mobileMenu.hidden = open;
});
mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobileMenu));
document.addEventListener("click", (e) => {
  if (!mobileMenu.hidden && !siteHeader.contains(e.target)) closeMobileMenu();
});

// ---------- 导航高亮 & 滚动显现 ----------
const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
const navObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${e.target.id}`));
      }
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);
navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean).forEach((s) => navObs.observe(s));

const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        revealObs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

// ---------- 首屏视频 / 静画 / 纯享 控制 ----------
const heroVideo = document.getElementById("hero-video");
const heroStill = document.getElementById("hero-still");
const heroPlayBtn = document.getElementById("hero-play-btn");
const heroPlayIcon = document.getElementById("hero-play-icon");
const heroPlayLabel = document.getElementById("hero-play-label");
const heroModeBtn = document.getElementById("hero-mode-btn");
const heroModeLabel = document.getElementById("hero-mode-label");
const zenToggle = document.getElementById("zen-toggle");
const zenExit = document.getElementById("zen-exit");

let heroIsStill = false;

function syncHeroPlayUI() {
  const playing = !heroVideo.paused && !heroIsStill;
  heroPlayIcon.textContent = playing ? "❚❚" : "▶";
  heroPlayLabel.textContent = playing ? "暂停" : "播放";
  heroPlayBtn.setAttribute("aria-pressed", String(playing));
}

function setHeroStill(still) {
  heroIsStill = still;
  heroStill.classList.toggle("is-active", still);
  heroVideo.classList.toggle("is-active", !still);
  heroModeLabel.textContent = still ? "影片模式" : "静画模式";
  if (still) heroVideo.pause();
  syncHeroPlayUI();
}

function heroPlaybackFailed() {
  setHeroStill(true);
  showToast("背景影片暂无法播放，已切换静画");
}

let heroPlayAttempt = 0;
async function playHero() {
  const attempt = ++heroPlayAttempt;
  if (heroVideo.error) heroVideo.load();
  setHeroStill(false);
  try {
    await heroVideo.play();
  } catch {
    if (attempt === heroPlayAttempt && !heroIsStill) heroPlaybackFailed();
  }
}

heroVideo.addEventListener("play", syncHeroPlayUI);
heroVideo.addEventListener("pause", syncHeroPlayUI);
heroVideo.addEventListener("error", heroPlaybackFailed);
if (heroVideo.error) {
  heroPlaybackFailed();
} else if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  heroVideo.autoplay = false;
  setHeroStill(true);
}
syncHeroPlayUI();

heroPlayBtn.addEventListener("click", () => {
  if (heroIsStill || heroVideo.paused) playHero();
  else {
    heroPlayAttempt += 1;
    heroVideo.pause();
  }
});

heroModeBtn.addEventListener("click", () => {
  if (heroIsStill) playHero();
  else {
    heroPlayAttempt += 1;
    setHeroStill(true);
  }
  playDroplet(heroIsStill ? 520 : 680);
});

function setZen(on) {
  if (on) closeMobileMenu();
  document.body.classList.toggle("is-zen", on);
  zenExit.hidden = !on;
  syncBodyLock();
  if (on) zenExit.focus({ preventScroll: true });
  else zenToggle.focus({ preventScroll: true });
}
zenToggle.addEventListener("click", () => setZen(true));
zenExit.addEventListener("click", () => setZen(false));

// ---------- 主视觉 3D 轻微视差 ----------
const tiltCard = document.querySelector(".tilt-card");
if (tiltCard && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  tiltCard.addEventListener("pointermove", (e) => {
    const r = tiltCard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tiltCard.style.transform = `perspective(900px) rotateX(${-y * 4.5}deg) rotateY(${x * 5}deg)`;
  });
  tiltCard.addEventListener("pointerleave", () => {
    tiltCard.style.transform = "";
  });
}

// ---------- 10/27 生日倒计时 ----------
function updateCountdown() {
  const el = document.getElementById("birthday-countdown");
  const now = new Date();
  if (now.getMonth() === 9 && now.getDate() === 27) {
    el.textContent = "TODAY · 生日快乐";
    return;
  }
  let target = new Date(now.getFullYear(), 9, 27, 0, 0, 0);
  if (now > target) target = new Date(now.getFullYear() + 1, 9, 27, 0, 0, 0);
  const diff = target - now;
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  el.textContent = `${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`;
}
updateCountdown();
setInterval(updateCountdown, 30000);

// ---------- 专属影院播放器 & 节点跳转 ----------
const cShell = document.getElementById("cinema-shell");
const cVideo = document.getElementById("cinema-video");
const cBigPlay = document.getElementById("cinema-big-play");
const cPlayBtn = document.getElementById("cinema-play-btn");
const cMuteBtn = document.getElementById("cinema-mute-btn");
const cSeek = document.getElementById("cinema-seek");
const cTime = document.getElementById("cinema-time");
const cSpeed = document.getElementById("cinema-speed-btn");
const cFull = document.getElementById("cinema-full-btn");
const chapterBtns = Array.from(document.querySelectorAll(".chapter-btn"));
const chapterTimes = chapterBtns.map((b) => Number(b.dataset.seek));

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function syncCinemaMeta() {
  const dur = Number.isFinite(cVideo.duration) && cVideo.duration > 0 ? cVideo.duration : 17.17;
  cSeek.max = dur.toFixed(2);
  cTime.textContent = `${fmtTime(cVideo.currentTime)} / ${fmtTime(dur)}`;
}

function syncCinemaChapter(time) {
  let activeIdx = 0;
  chapterTimes.forEach((t, i) => {
    if (time >= t - 0.15) activeIdx = i;
  });
  chapterBtns.forEach((b, i) => b.classList.toggle("is-active", i === activeIdx));
}

function toggleCinema() {
  if (cVideo.paused) {
    cVideo.play().catch(() => showToast("影片未能播放，请稍后重试"));
  } else {
    cVideo.pause();
  }
}

cBigPlay.addEventListener("click", toggleCinema);
cPlayBtn.addEventListener("click", toggleCinema);
cVideo.addEventListener("click", toggleCinema);

cVideo.addEventListener("play", () => {
  cBigPlay.classList.add("is-hidden");
  cPlayBtn.textContent = "❚❚";
  cPlayBtn.setAttribute("aria-label", "暂停影片");
  heroVideo.muted = true;
  if (isSoundOn && !isDiscPlaying && !isAmbientOn) startAmbient();
});
cVideo.addEventListener("pause", () => {
  cBigPlay.classList.remove("is-hidden");
  cPlayBtn.textContent = "▶";
  cPlayBtn.setAttribute("aria-label", "播放影片");
  heroVideo.muted = !isSoundOn;
});
cVideo.addEventListener("loadedmetadata", syncCinemaMeta);
if (cVideo.readyState >= 1) syncCinemaMeta();
cVideo.addEventListener("error", () => showToast("影片加载失败，请检查 assets/hero-movie.mp4"));

cVideo.addEventListener("timeupdate", () => {
  const dur = Number.isFinite(cVideo.duration) && cVideo.duration > 0 ? cVideo.duration : 17.17;
  cSeek.value = Math.min(dur, cVideo.currentTime).toFixed(2);
  cTime.textContent = `${fmtTime(cVideo.currentTime)} / ${fmtTime(dur)}`;
  syncCinemaChapter(cVideo.currentTime);
});
cSeek.addEventListener("input", () => {
  const t = Number(cSeek.value);
  cVideo.currentTime = t;
  syncCinemaChapter(t);
});

const speeds = [1.0, 0.5, 0.75];
let speedIdx = 0;
cSpeed.addEventListener("click", () => {
  speedIdx = (speedIdx + 1) % speeds.length;
  cVideo.playbackRate = speeds[speedIdx];
  cSpeed.textContent = `${speeds[speedIdx].toFixed(speeds[speedIdx] === 0.75 ? 2 : 1)}×`;
  playDroplet(460 + speedIdx * 110);
});

function syncFullscreenUI() {
  const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement || cVideo.webkitDisplayingFullscreen);
  cFull.textContent = isFs ? "✕" : "⛶";
  cFull.title = isFs ? "退出全屏" : "全屏";
  cFull.setAttribute("aria-label", isFs ? "退出全屏" : "全屏观看");
}
document.addEventListener("fullscreenchange", syncFullscreenUI);
document.addEventListener("webkitfullscreenchange", syncFullscreenUI);
cVideo.addEventListener("webkitbeginfullscreen", syncFullscreenUI);
cVideo.addEventListener("webkitendfullscreen", syncFullscreenUI);

cFull.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) await exit.call(document);
    } else if (cVideo.webkitDisplayingFullscreen && cVideo.webkitExitFullscreen) {
      cVideo.webkitExitFullscreen();
    } else if (cShell.requestFullscreen) {
      await cShell.requestFullscreen();
    } else if (cShell.webkitRequestFullscreen) {
      await cShell.webkitRequestFullscreen();
    } else if (cVideo.webkitEnterFullscreen) {
      cVideo.webkitEnterFullscreen();
    } else {
      showToast("当前浏览器不支持全屏");
    }
  } catch {
    showToast("无法切换全屏，请重试");
  }
  syncFullscreenUI();
});

chapterBtns.forEach((btn, idx) => {
  btn.addEventListener("click", () => {
    chapterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    cVideo.currentTime = Number(btn.dataset.seek);
    cVideo.play().catch(() => {});
    playChime([440, 523.25, 587.33, 659.25][idx] || 523.25, { dur: 1.0, gain: 0.12 });
  });
});

// ---------- 5 张画廊 & Lightbox ----------
const stillsGrid = document.getElementById("stills-grid");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbTitle = document.getElementById("lb-title");
const lbMeta = document.getElementById("lb-meta");
let lbIndex = 0;
let lightboxTrigger = null;
let modalTrigger = null;

function syncBodyLock() {
  const anyOpen = !lightbox.hidden || !cardModal.hidden || document.body.classList.contains("is-zen");
  document.body.style.overflow = anyOpen ? "hidden" : "";
  // Keep keyboard navigation inside the visible overlay, not behind it.
  [siteHeader, document.querySelector("main"), document.querySelector(".site-footer")].forEach((el) => {
    if (el) el.inert = anyOpen;
  });
}

STILLS.forEach((st, idx) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "still-card";
  card.innerHTML = `<img src="${st.src}" alt="${st.title}" loading="lazy" /><strong>${st.title}</strong><span class="mono">${st.meta}</span>`;
  card.addEventListener("click", () => {
    openLightbox(idx);
    playDroplet(620 + idx * 45);
  });
  stillsGrid.appendChild(card);
});

document.querySelectorAll("[data-lightbox]").forEach((el) => {
  el.addEventListener("click", () => openLightbox(Number(el.dataset.lightbox)));
});

function openLightbox(idx) {
  const wasHidden = lightbox.hidden;
  if (wasHidden) lightboxTrigger = document.activeElement;
  lbIndex = ((idx % STILLS.length) + STILLS.length) % STILLS.length;
  const s = STILLS[lbIndex];
  lbImg.src = s.src;
  lbImg.alt = s.title;
  lbTitle.textContent = s.title;
  lbMeta.textContent = `${lbIndex + 1} / ${STILLS.length} · ${s.meta}`;
  lightbox.hidden = false;
  syncBodyLock();
  if (wasHidden) document.getElementById("lb-close").focus({ preventScroll: true });
}

function closeLightbox() {
  if (lightbox.hidden) return;
  lightbox.hidden = true;
  syncBodyLock();
  lightboxTrigger?.focus?.({ preventScroll: true });
  lightboxTrigger = null;
}

document.getElementById("lb-close").addEventListener("click", closeLightbox);
document.getElementById("lb-prev").addEventListener("click", () => openLightbox(lbIndex - 1));
document.getElementById("lb-next").addEventListener("click", () => openLightbox(lbIndex + 1));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

// ---------- 语录与称号 ----------
let qFilter = "all";
let qIdx = 0;
let quoteTimer = null;
const qInner = document.getElementById("quote-inner");
const qSrc = document.getElementById("quote-src");
const qJp = document.getElementById("quote-jp");
const qZh = document.getElementById("quote-zh");
const qCount = document.getElementById("quote-count");

function filteredQuotes() {
  return qFilter === "all" ? QUOTES : QUOTES.filter((q) => q.category === qFilter);
}

function renderQuote(anim = true) {
  const list = filteredQuotes();
  qIdx = ((qIdx % list.length) + list.length) % list.length;
  const q = list[qIdx];
  clearTimeout(quoteTimer);
  const apply = () => {
    qSrc.textContent = q.source;
    qJp.textContent = q.jp;
    qZh.textContent = q.zh;
    qCount.textContent = `${String(qIdx + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
    qInner.classList.remove("is-fading");
  };
  if (anim) {
    qInner.classList.add("is-fading");
    quoteTimer = setTimeout(apply, 160);
  } else {
    apply();
  }
}

document.querySelectorAll("[data-qfilter]").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-qfilter]").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    qFilter = btn.dataset.qfilter;
    qIdx = 0;
    renderQuote(true);
    playDroplet(580);
  })
);
document.getElementById("prev-quote").addEventListener("click", () => { qIdx -= 1; renderQuote(true); playDroplet(490); });
document.getElementById("next-quote").addEventListener("click", () => { qIdx += 1; renderQuote(true); playDroplet(560); });
document.getElementById("random-quote-btn").addEventListener("click", () => {
  const list = filteredQuotes();
  if (list.length <= 1) return;
  let n = qIdx;
  while (n === qIdx) n = Math.floor(Math.random() * list.length);
  qIdx = n;
  renderQuote(true);
  playChime(659.25, { dur: 0.9, gain: 0.12 });
});
document.getElementById("copy-quote-btn").addEventListener("click", () => {
  // The currently visible quote can lag the selected index during its fade.
  copyText(`${qJp.textContent}\n${qZh.textContent}`, "已复制台词");
  playChime(783.99, { dur: 0.85, gain: 0.11 });
});
renderQuote(false);

const mrList = document.getElementById("mr-list");
const mrDesc = document.getElementById("mr-desc");
MR_ITEMS.forEach((item, idx) => {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = `mr-chip${idx === 0 ? " is-active" : ""}`;
  chip.textContent = item.label;
  const pick = (withSound) => {
    mrList.querySelectorAll(".mr-chip").forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    mrDesc.textContent = item.note;
    if (withSound) playDroplet(500 + idx * 55);
  };
  chip.addEventListener("click", () => pick(true));
  chip.addEventListener("mouseenter", () => pick(false));
  mrList.appendChild(chip);
});
mrDesc.textContent = MR_ITEMS[0].note;

// ---------- noctchill 星图 ----------
const orbNodes = document.querySelectorAll(".orb-node");
const orbLines = document.querySelectorAll(".orb-lines line");

function pickMember(key) {
  const m = MEMBERS[key];
  if (!m) return;
  orbNodes.forEach((n) => n.classList.toggle("is-active", n.dataset.member === key));
  document.getElementById("m-role").textContent = m.role;
  document.getElementById("m-hex").textContent = m.hex;
  document.getElementById("m-jp").textContent = m.jp;
  document.getElementById("m-en").textContent = m.en;
  document.getElementById("m-desc").textContent = m.desc;
  document.getElementById("m-rel").textContent = m.rel;
  const bar = document.getElementById("m-bar");
  bar.style.background = m.hex;
  orbLines.forEach((line) => {
    const linked = line.dataset.pair.includes(key);
    line.style.setProperty("--mc-active", m.hex);
    line.classList.toggle("is-linked", linked);
    line.classList.toggle("is-dim", !linked);
  });
}
orbNodes.forEach((n) =>
  n.addEventListener("click", () => {
    const key = n.dataset.member;
    pickMember(key);
    playChime(MEMBERS[key]?.note || 523.25, { sparkle: true });
  })
);
pickMember("madoka");

// ---------- 水晶碟片 & 水下微光 Web Audio 引擎 ----------
const trackStack = document.getElementById("track-stack");
const discCover = document.getElementById("disc-cover");
const crystalDisc = document.getElementById("crystal-disc");
const waterEq = document.getElementById("water-eq");
const discPlayBtn = document.getElementById("disc-play-btn");
const discPlayIcon = document.getElementById("disc-play-icon");
const discPlayLabel = document.getElementById("disc-play-label");
const soundToggle = document.getElementById("sound-toggle");
const soundLabel = document.getElementById("sound-label");
const heroSoundBtn = document.getElementById("hero-sound-btn");
const heroSoundIcon = document.getElementById("hero-sound-icon");
const heroSoundLabel = document.getElementById("hero-sound-label");
const officialListen = document.getElementById("official-listen");
const localAudio = document.getElementById("local-audio");
const localAudioPicker = document.getElementById("local-audio-picker");
const localAudioFile = document.getElementById("local-audio-file");
const localAudioPanel = document.getElementById("local-audio-panel");
const localAudioName = document.getElementById("local-audio-name");
const localAudioClear = document.getElementById("local-audio-clear");
let localAudioUrl = null;

function clearLocalAudio() {
  localAudio.pause();
  localAudio.removeAttribute("src");
  localAudio.load();
  if (localAudioUrl) URL.revokeObjectURL(localAudioUrl);
  localAudioUrl = null;
  localAudioFile.value = "";
  localAudioName.textContent = "";
  localAudioPanel.hidden = true;
}

localAudioPicker.addEventListener("click", () => localAudioFile.click());
localAudioClear.addEventListener("click", clearLocalAudio);
window.addEventListener("pagehide", (event) => {
  if (!event.persisted && localAudioUrl) {
    URL.revokeObjectURL(localAudioUrl);
    localAudioUrl = null;
  }
});
localAudioFile.addEventListener("change", () => {
  const file = localAudioFile.files[0];
  if (!file) return;
  clearLocalAudio();
  if (!(file.type.startsWith("audio/") || /\.(mp3|m4a|aac|flac|wav|ogg|opus|webm)$/i.test(file.name))) {
    showToast("请选择音频文件");
    return;
  }
  try {
    localAudioUrl = URL.createObjectURL(file);
    localAudio.src = localAudioUrl;
    localAudioName.textContent = file.name;
    localAudioPanel.hidden = false;
  } catch {
    clearLocalAudio();
    showToast("无法读取本地音频");
  }
});
localAudio.addEventListener("play", () => {
  if (isSoundOn) setSoundEnabled(false, { toast: false });
});
localAudio.addEventListener("error", () => {
  if (localAudioUrl) {
    clearLocalAudio();
    showToast("无法播放该音频格式，请选择其他文件");
  }
});
officialListen.addEventListener("click", () => {
  localAudio.pause();
  if (isSoundOn) setSoundEnabled(false, { toast: false });
});

let trackIdx = 0;
let isDiscPlaying = false;
let isSoundOn = false;
let isAmbientOn = false;
let audioCtx = null;
let masterGain = null;
let dryBus = null;
let wetBus = null;
let chordTimer = null;
let ambientTimer = null;
let ambientNodes = null;
let coverTimer = null;

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try {
      audioCtx = new Ctx();
      const compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.01;
      compressor.release.value = 0.22;

      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.72;

      dryBus = audioCtx.createGain();
      dryBus.gain.value = 0.92;

      wetBus = audioCtx.createGain();
      wetBus.gain.value = 0.3;
      const delay = audioCtx.createDelay(1.0);
      delay.delayTime.value = 0.34;
      const lp = audioCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 2400;
      const fb = audioCtx.createGain();
      fb.gain.value = 0.36;

      dryBus.connect(masterGain);
      wetBus.connect(lp);
      lp.connect(delay);
      delay.connect(fb);
      fb.connect(lp);
      delay.connect(masterGain);

      masterGain.connect(compressor);
      compressor.connect(audioCtx.destination);
    } catch {
      audioCtx = null;
      return null;
    }
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playChime(freq, opts = {}) {
  if (!isSoundOn && !opts.force) return;
  const ctx = ensureAudio();
  if (!ctx || !dryBus) return;
  const t = ctx.currentTime;
  const dur = opts.dur ?? 1.75;
  const peak = opts.gain ?? 0.18;

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, t);
  env.gain.linearRampToValueAtTime(peak, t + 0.018);
  env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  const osc1 = ctx.createOscillator();
  osc1.type = "sine";
  osc1.frequency.setValueAtTime(freq, t);
  osc1.connect(env);

  const osc2 = ctx.createOscillator();
  osc2.type = "triangle";
  osc2.frequency.setValueAtTime(freq * 2, t);
  const g2 = ctx.createGain();
  g2.gain.value = 0.18;
  osc2.connect(g2);
  g2.connect(env);

  let osc3 = null;
  if (opts.sparkle) {
    osc3 = ctx.createOscillator();
    osc3.type = "sine";
    osc3.frequency.setValueAtTime(freq * 3, t);
    const g3 = ctx.createGain();
    g3.gain.value = 0.09;
    osc3.connect(g3);
    g3.connect(env);
  }

  env.connect(dryBus);
  env.connect(wetBus);

  osc1.start(t);
  osc2.start(t);
  osc1.stop(t + dur + 0.06);
  osc2.stop(t + dur + 0.06);
  if (osc3) {
    osc3.start(t);
    osc3.stop(t + dur * 0.75);
  }
}

function playDroplet(freq = 640) {
  if (!isSoundOn) return;
  const ctx = ensureAudio();
  if (!ctx || !dryBus) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq * 0.74, t);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.16, t + 0.1);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.095, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
  osc.connect(g);
  g.connect(dryBus);
  g.connect(wetBus);
  osc.start(t);
  osc.stop(t + 0.28);
}

function playPadChord(freqs, dur = 3.2, peak = 0.06) {
  if (!isSoundOn) return;
  const ctx = ensureAudio();
  if (!ctx || !dryBus) return;
  const t = ctx.currentTime;
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(760, t);
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, t);
  env.gain.linearRampToValueAtTime(peak, t + 0.35);
  env.gain.setValueAtTime(peak * 0.85, t + Math.max(0.45, dur - 0.75));
  env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  lp.connect(env);
  env.connect(dryBus);
  env.connect(wetBus);

  freqs.forEach((f, idx) => {
    const o = ctx.createOscillator();
    o.type = idx === 0 ? "triangle" : "sine";
    o.frequency.setValueAtTime(f, t);
    o.connect(lp);
    o.start(t);
    o.stop(t + dur + 0.08);
  });
}

function startAmbient() {
  stopAmbient();
  const ctx = ensureAudio();
  if (!ctx || !dryBus) return;
  isAmbientOn = true;

  const t = ctx.currentTime;
  const ambGain = ctx.createGain();
  ambGain.gain.setValueAtTime(0.0001, t);
  ambGain.gain.linearRampToValueAtTime(0.11, t + 0.9);

  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(480, t);
  lp.Q.value = 1.2;

  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = 0.09;
  lfoGain.gain.value = 180;
  lfo.connect(lfoGain);
  lfoGain.connect(lp.frequency);

  const oscNodes = [146.83, 220.0, 293.66, 329.63].map((freq, idx) => {
    const o = ctx.createOscillator();
    o.type = idx < 2 ? "sine" : "triangle";
    o.frequency.value = freq;
    o.detune.value = (idx - 1.5) * 3.5;
    const og = ctx.createGain();
    og.gain.value = idx < 2 ? 0.34 : 0.16;
    o.connect(og);
    og.connect(lp);
    o.start(t);
    return o;
  });

  // 柔和海浪/水下呼吸粉噪
  const bufLen = ctx.sampleRate * 2;
  const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
  const data = noiseBuf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < bufLen; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.028 * white) / 1.028;
    data[i] = last * 2.2;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuf;
  noise.loop = true;
  const nLp = ctx.createBiquadFilter();
  nLp.type = "lowpass";
  nLp.frequency.value = 340;
  const nGain = ctx.createGain();
  nGain.gain.value = 0.24;
  noise.connect(nLp);
  nLp.connect(nGain);
  nGain.connect(ambGain);
  noise.start(t);

  lp.connect(ambGain);
  ambGain.connect(dryBus);
  ambGain.connect(wetBus);
  lfo.start(t);

  ambientNodes = { ambGain, lfo, oscNodes, noise };

  const sparkleNotes = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77];
  ambientTimer = setInterval(() => {
    if (!isSoundOn || isDiscPlaying || !isAmbientOn) return;
    const note = sparkleNotes[Math.floor(Math.random() * sparkleNotes.length)];
    playChime(note, { dur: 2.2, gain: 0.1, sparkle: true });
  }, 2400);
}

function stopAmbient() {
  isAmbientOn = false;
  clearInterval(ambientTimer);
  ambientTimer = null;
  if (!ambientNodes || !audioCtx) {
    ambientNodes = null;
    return;
  }
  const { ambGain, lfo, oscNodes, noise } = ambientNodes;
  ambientNodes = null;
  try {
    const t = audioCtx.currentTime;
    ambGain.gain.cancelScheduledValues(t);
    ambGain.gain.setValueAtTime(Math.max(0.0001, ambGain.gain.value), t);
    ambGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    setTimeout(() => {
      try {
        lfo.stop();
        noise.stop();
        oscNodes.forEach((o) => o.stop());
        ambGain.disconnect();
      } catch {}
    }, 420);
  } catch {}
}

function startTrackAudio() {
  stopAmbient();
  clearInterval(chordTimer);
  const pattern = [0, 1, 2, 3, 2, 1, 3, 2];
  let step = 0;
  const track = TRACKS[trackIdx];
  const tick = () => {
    if (!isDiscPlaying) return;
    const bar = Math.floor(step / 8) % track.chords.length;
    const c = track.chords[bar];
    const pat = pattern[step % pattern.length];
    if (step % 8 === 0) {
      playPadChord([c[0] * 0.5, c[0], c[2]], (track.interval * 8) / 1000 + 0.5, 0.085);
    }
    const oct = step % 8 === 6 ? 2 : 1;
    playChime(c[pat] * oct, { dur: 1.85, gain: step % 4 === 0 ? 0.19 : 0.145, sparkle: step % 4 === 0 });
    step += 1;
  };
  tick();
  chordTimer = setInterval(tick, track.interval);
}

function stopTrackAudio() {
  clearInterval(chordTimer);
  chordTimer = null;
}

function syncSoundUI() {
  soundToggle.setAttribute("aria-pressed", String(isSoundOn));
  soundLabel.textContent = isSoundOn ? "微光音" : "静音";

  heroSoundBtn.setAttribute("aria-pressed", String(isSoundOn));
  heroSoundIcon.textContent = isSoundOn ? "🔊" : "🔇";
  heroSoundLabel.textContent = isSoundOn ? "音效开" : "静音";

  cMuteBtn.setAttribute("aria-pressed", String(isSoundOn));
  cMuteBtn.textContent = isSoundOn ? "🔊" : "🔇";

  heroVideo.muted = !isSoundOn || !cVideo.paused;
  cVideo.muted = !isSoundOn;
}

function setSoundEnabled(on, opts = {}) {
  if (on) {
    const ctx = ensureAudio();
    if (!ctx) {
      showToast("当前浏览器不支持 Web Audio 音效");
      return false;
    }
    localAudio.pause();
    isSoundOn = true;
    if (masterGain) masterGain.gain.setValueAtTime(0.72, ctx.currentTime);
    syncSoundUI();
    if (!opts.skipGreeting) {
      playChime(523.25, { force: true, dur: 1.4, gain: 0.15 });
      setTimeout(() => playChime(659.25, { dur: 1.5, gain: 0.15 }), 75);
      setTimeout(() => playChime(783.99, { dur: 1.8, gain: 0.16, sparkle: true }), 150);
    }
    if (!opts.skipAmbient && !isDiscPlaying) startAmbient();
    if (opts.toast !== false) showToast("已开启水下微光音效与环境音");
  } else {
    isSoundOn = false;
    // Also silence already scheduled tones and delay tails.
    if (masterGain && audioCtx) {
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
    }
    stopAmbient();
    if (isDiscPlaying) setDiscPlaying(false);
    syncSoundUI();
    if (opts.toast !== false) showToast("已静音");
  }
  return true;
}

function toggleGlobalSound() {
  setSoundEnabled(!isSoundOn);
}

soundToggle.addEventListener("click", toggleGlobalSound);
heroSoundBtn.addEventListener("click", toggleGlobalSound);
cMuteBtn.addEventListener("click", toggleGlobalSound);

function setDiscPlaying(flag) {
  if (flag && !isSoundOn && !setSoundEnabled(true, { skipGreeting: true, skipAmbient: true, toast: false })) {
    return;
  }
  isDiscPlaying = flag;
  crystalDisc.classList.toggle("is-spin", flag);
  waterEq.classList.toggle("is-playing", flag);
  discPlayBtn.setAttribute("aria-pressed", String(flag));
  discPlayIcon.textContent = flag ? "❚❚" : "▶";
  discPlayLabel.textContent = flag ? "暂停音景" : "水波音景";
  if (flag) {
    startTrackAudio();
    showToast(`正在播放《${TRACKS[trackIdx].title}》微光音景`);
  } else {
    stopTrackAudio();
    if (isSoundOn && !isAmbientOn) startAmbient();
  }
}

discPlayBtn.addEventListener("click", () => setDiscPlaying(!isDiscPlaying));

function selectTrack(idx, immediate = false) {
  if (trackIdx !== idx && localAudioUrl) clearLocalAudio();
  trackIdx = idx;
  const t = TRACKS[idx];
  officialListen.href = t.listenUrl;
  officialListen.textContent = idx === 1 ? "▶ 正版专辑 · 第7曲 ↗" : "▶ 听正版歌曲 ↗";
  officialListen.setAttribute("aria-label", `前往正版音乐服务聆听《${t.title}》`);
  document.getElementById("np-type").textContent = t.type;
  document.getElementById("np-date").textContent = t.date;
  document.getElementById("np-title").textContent = t.title;
  document.getElementById("np-album").textContent = t.album;
  document.getElementById("np-credits").textContent = t.credits;
  document.getElementById("np-note").textContent = t.note;

  clearTimeout(coverTimer);
  if (immediate || discCover.getAttribute("src") === t.cover) {
    discCover.src = t.cover;
    discCover.style.opacity = "1";
  } else {
    discCover.style.opacity = "0.3";
    coverTimer = setTimeout(() => {
      discCover.src = t.cover;
      discCover.style.opacity = "1";
    }, 140);
  }

  trackStack.querySelectorAll(".track-btn").forEach((el, i) => {
    el.classList.toggle("is-active", i === idx);
    el.setAttribute("aria-selected", String(i === idx));
  });
  if (isDiscPlaying) {
    startTrackAudio();
  } else if (!immediate) {
    playChime(t.chords[0][2], { dur: 1.1, gain: 0.13 });
  }
}

TRACKS.forEach((t, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = `track-btn${i === 0 ? " is-active" : ""}`;
  b.setAttribute("role", "option");
  b.setAttribute("aria-selected", String(i === 0));
  b.innerHTML = `<span class="mono num">${t.num}</span><span><strong>${t.title}</strong><small>${t.date}</small></span><span class="mono track-badge">${t.type}</span>`;
  b.addEventListener("click", () => selectTrack(i, false));
  trackStack.appendChild(b);
});
selectTrack(0, true);
syncSoundUI();

// ---------- 全卡面图鉴与详情 ----------
const archiveGrid = document.getElementById("archive-grid");
const cardModal = document.getElementById("card-modal");
const archiveQuery = document.getElementById("archive-query");
const archiveRarity = document.getElementById("archive-rarity");
const archivePool = document.getElementById("archive-pool");
const archiveSort = document.getElementById("archive-sort");
const archiveEmpty = document.getElementById("archive-empty");
const archiveResult = document.getElementById("archive-result");
const mdImg = document.getElementById("md-img");
const mdImgFallback = document.getElementById("md-img-fallback");
const mdFavorite = document.getElementById("md-favorite");
const POOL_LABELS = {
  GeneralGasha: "常驻卡池", LimitedGasha: "期间限定", TwilightCollection: "Twilight Collection",
  MySongCollection: "My Song Collection", ParallelCollection: "Parallel Collection",
  CastingCollection: "Casting Collection", IdolRoad: "偶像之路",
  Events: "活动报酬", FesReward: "Fes 报酬", Present: "赠送",
  IllustGasha: "插画卡池", PaidGasha: "付费卡池", FantasyGasha: "Fantasy 卡池",
  BirthdayGasha: "生日卡池", PreludeCollection: "Prelude Collection",
  REFRAC7IONS: "REFRAC7IONS", PCup: "P-Cup 报酬"
};
const rarityRank = { UR: 0, SSR: 1, SR: 2, R: 3 };
const normalizeCardText = (value) => String(value || "").normalize("NFKC").toLocaleLowerCase().trim();
const labelPool = (card) => POOL_LABELS[card.pool] || card.pool;
const labelType = (card) => card.rarity.startsWith("P_") ? "制作卡" : "支援卡";
const labelRarity = (card) => card.rarity.replace("_", "-");
let cFilter = "all";
let favoriteIds = new Set();
let visibleCards = [];
let modalCards = [];
let modalIndex = 0;
try {
  const saved = JSON.parse(localStorage.getItem("madoka-card-favorites") || "[]");
  if (Array.isArray(saved)) favoriteIds = new Set(saved.filter(id => CARDS.some(c => c.id === id)));
} catch {}

function updateArchiveCounts() {
  const p = CARDS.filter(c => c.rarity.startsWith("P_")).length;
  const support = CARDS.length - p;
  [["archive-total",CARDS.length],["archive-p-total",p],["archive-s-total",support],
   ["archive-fav-total",favoriteIds.size],["archive-tab-all",CARDS.length],["archive-tab-p",p],
   ["archive-tab-s",support],["archive-tab-fav",favoriteIds.size]].forEach(([id,value]) => {
    document.getElementById(id).textContent = value;
  });
}

function renderFavoriteButton(button, card, short = false) {
  const saved = favoriteIds.has(card.id);
  button.setAttribute("aria-pressed", String(saved));
  button.setAttribute("aria-label", (saved ? "移除收藏 " : "收藏 ") + card.title);
  button.title = saved ? "移除收藏" : "收藏";
  button.textContent = short ? (saved ? "♥" : "♡") : (saved ? "♥ 已收藏" : "♡ 收藏");
}

function toggleFavorite(card) {
  if (favoriteIds.has(card.id)) favoriteIds.delete(card.id);
  else favoriteIds.add(card.id);
  try {
    localStorage.setItem("madoka-card-favorites", JSON.stringify([...favoriteIds]));
  } catch {
    showToast("浏览器不允许存储，收藏仅在本次打开时保留");
  }
  updateArchiveCounts();
  if (cFilter === "favorites") {
    const focused = document.activeElement;
    const wasGridFocus = archiveGrid.contains(focused);
    renderArchive();
    if (wasGridFocus) {
      const nextButton = [...archiveGrid.querySelectorAll(".arch-favorite")].find(el => el.dataset.id === card.id);
      (nextButton || document.querySelector('[data-cfilter="favorites"]')).focus({ preventScroll: true });
    }
  } else {
    const btn = [...archiveGrid.querySelectorAll(".arch-favorite")].find(item => item.dataset.id === card.id);
    if (btn) renderFavoriteButton(btn, card, true);
  }
  if (!cardModal.hidden && modalCards[modalIndex]) renderFavoriteButton(mdFavorite, modalCards[modalIndex]);
}

function filterCards() {
  const query = normalizeCardText(archiveQuery.value);
  const words = query.split(/\s+/).filter(Boolean);
  const rarity = archiveRarity.value;
  const pool = archivePool.value;
  const filtered = CARDS.filter(c => {
    if (cFilter === "favorites" && !favoriteIds.has(c.id)) return false;
    if ((cFilter === "P" || cFilter === "S") && !c.rarity.startsWith(cFilter + "_")) return false;
    if (rarity !== "all" && c.rarity.split("_")[1] !== rarity) return false;
    if (pool !== "all" && c.pool !== pool) return false;
    const haystack = normalizeCardText([c.title,c.date,c.rarity,labelRarity(c),labelType(c),labelPool(c),c.pool].join(" "));
    return words.every(word => haystack.includes(word));
  });
  const byNewest = (a,b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, "ja");
  if (archiveSort.value === "old") return filtered.sort((a,b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title, "ja"));
  if (archiveSort.value === "rarity") return filtered.sort((a,b) => rarityRank[a.rarity.split("_")[1]] - rarityRank[b.rarity.split("_")[1]] || byNewest(a,b));
  if (archiveSort.value === "name") return filtered.sort((a,b) => a.title.localeCompare(b.title, "ja") || byNewest(a,b));
  return filtered.sort(byNewest);
}

function showCardImage(img, fallback, card, lazy = true) {
  img.onload = () => { img.hidden = false; fallback.hidden = true; };
  img.onerror = () => { img.hidden = true; fallback.hidden = false; };
  img.hidden = false;
  fallback.hidden = true;
  img.alt = card.title + " " + labelRarity(card);
  img.width = 1136;
  img.height = 640;
  img.loading = lazy ? "lazy" : "eager";
  img.decoding = "async";
  img.src = card.img;
}

function openModal(card) {
  modalTrigger = document.activeElement;
  modalCards = [...visibleCards];
  modalIndex = Math.max(0, modalCards.findIndex(c => c.id === card.id));
  if (!modalCards.length) { modalCards = [card]; modalIndex = 0; }
  cardModal.hidden = false;
  syncBodyLock();
  renderCardDetail();
  document.getElementById("md-close").focus({ preventScroll: true });
  playDroplet(560);
}

function renderCardDetail() {
  const card = modalCards[modalIndex];
  if (!card) return;
  showCardImage(mdImg, mdImgFallback, card, false);
  document.getElementById("md-rarity").textContent = labelRarity(card);
  document.getElementById("md-date").textContent = card.date;
  document.getElementById("md-title").textContent = card.title;
  document.getElementById("md-pool").textContent = labelPool(card) === card.pool ? card.pool : labelPool(card) + " · " + card.pool;
  document.getElementById("md-source").href = card.url;
  document.getElementById("md-original").href = card.img;
  document.getElementById("md-count").textContent = `${modalIndex + 1} / ${modalCards.length}`;
  const note = document.getElementById("md-desc");
  note.hidden = !card.note;
  note.textContent = card.note ? "主页笔记 · " + card.note : "";
  const wrap = document.getElementById("md-tags");
  wrap.replaceChildren(...[labelType(card), labelRarity(card), labelPool(card)].map(text => {
    const tag = document.createElement("span");
    tag.className = "md-tag";
    tag.textContent = text;
    return tag;
  }));
  document.getElementById("md-prev").disabled = modalCards.length < 2;
  document.getElementById("md-next").disabled = modalCards.length < 2;
  renderFavoriteButton(mdFavorite, card);
}

function stepCardDetail(offset) {
  if (modalCards.length < 2) return;
  modalIndex = (modalIndex + offset + modalCards.length) % modalCards.length;
  renderCardDetail();
}

function closeModal() {
  if (cardModal.hidden) return;
  cardModal.hidden = true;
  syncBodyLock();
  (modalTrigger?.isConnected ? modalTrigger : archiveQuery).focus({ preventScroll: true });
  modalTrigger = null;
  modalCards = [];
}

document.getElementById("md-close").addEventListener("click", closeModal);
document.getElementById("md-prev").addEventListener("click", () => stepCardDetail(-1));
document.getElementById("md-next").addEventListener("click", () => stepCardDetail(1));
mdFavorite.addEventListener("click", () => {
  if (modalCards[modalIndex]) toggleFavorite(modalCards[modalIndex]);
});
cardModal.addEventListener("click", (e) => { if (e.target === cardModal) closeModal(); });

function renderArchive() {
  visibleCards = filterCards();
  archiveResult.textContent = `${visibleCards.length} / ${CARDS.length} 张卡`;
  archiveEmpty.hidden = visibleCards.length > 0;
  archiveGrid.hidden = !visibleCards.length;
  const nodes = visibleCards.map((card, index) => {
    const item = document.createElement("article");
    item.className = `arch-card arch-${card.rarity.split("_")[1].toLowerCase()}`;
    item.style.setProperty("--card-delay", `${Math.min(index, 9) * 28}ms`);
    item.dataset.cardId = card.id;
    const open = document.createElement("button");
    open.className = "arch-open";
    open.type = "button";
    open.setAttribute("aria-label", `查看 ${card.title} ${labelRarity(card)}`);
    const visual = document.createElement("div");
    visual.className = "arch-visual";
    const img = document.createElement("img");
    const fallback = document.createElement("span");
    fallback.className = "arch-image-fallback";
    fallback.textContent = "原图暂未加载 · 可查看详情";
    visual.append(img, fallback);
    showCardImage(img, fallback, card, index > 1);
    const badge = document.createElement("span");
    badge.className = "mono arch-badge";
    badge.textContent = labelRarity(card);
    visual.appendChild(badge);
    const body = document.createElement("div");
    body.className = "arch-body";
    const title = document.createElement("h3");
    title.textContent = card.title;
    const meta = document.createElement("div");
    meta.className = "arch-top";
    const time = document.createElement("time");
    time.className = "mono arch-date";
    time.dateTime = card.date;
    time.textContent = card.date;
    const pool = document.createElement("span");
    pool.className = "arch-pool";
    pool.textContent = labelPool(card);
    pool.title = card.pool;
    meta.append(time, pool);
    body.append(title, meta);
    open.append(visual, body);
    open.addEventListener("click", () => openModal(card));
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      item.addEventListener("pointermove", event => {
        if (event.pointerType !== "mouse") return;
        const rect = item.getBoundingClientRect();
        const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
        item.style.setProperty("--tilt-x", `${(0.5 - y) * 5}deg`);
        item.style.setProperty("--tilt-y", `${(x - 0.5) * 6}deg`);
        item.style.setProperty("--glint-x", `${x * 100}%`);
        item.style.setProperty("--glint-y", `${y * 100}%`);
      }, { passive: true });
      item.addEventListener("pointerleave", () => {
        ["--tilt-x","--tilt-y","--glint-x","--glint-y"].forEach(prop => item.style.removeProperty(prop));
      });
    }
    const fav = document.createElement("button");
    fav.type = "button";
    fav.className = "arch-favorite";
    fav.dataset.id = card.id;
    renderFavoriteButton(fav, card, true);
    fav.addEventListener("click", () => toggleFavorite(card));
    item.append(open, fav);
    return item;
  });
  archiveGrid.replaceChildren(...nodes);
}

const archiveTabs = [...document.querySelectorAll("[data-cfilter]")];
function selectArchiveFilter(filter) {
  cFilter = filter;
  archiveTabs.forEach(btn => {
    const selected = btn.dataset.cfilter === filter;
    btn.classList.toggle("is-active", selected);
    btn.setAttribute("aria-pressed", String(selected));
  });
  renderArchive();
}
archiveTabs.forEach(btn => btn.addEventListener("click", () => selectArchiveFilter(btn.dataset.cfilter)));
[...new Set(CARDS.map(c => c.pool))].sort((a,b) => (POOL_LABELS[a] || a).localeCompare(POOL_LABELS[b] || b, "zh")).forEach(pool => {
  const option = document.createElement("option");
  option.value = pool;
  option.textContent = POOL_LABELS[pool] || pool;
  archivePool.appendChild(option);
});
archiveQuery.addEventListener("input", renderArchive);
[archiveRarity,archivePool,archiveSort].forEach(el => el.addEventListener("change", renderArchive));
function resetArchive() {
  archiveQuery.value = "";
  archiveRarity.value = "all";
  archivePool.value = "all";
  archiveSort.value = "new";
  selectArchiveFilter("all");
}
document.getElementById("archive-reset").addEventListener("click", resetArchive);
document.getElementById("archive-empty-reset").addEventListener("click", () => {
  resetArchive();
  archiveQuery.focus({ preventScroll: true });
});
updateArchiveCounts();
renderArchive();

// ---------- 互动终端 ----------
const termPrompts = document.getElementById("term-prompts");
const termLog = document.getElementById("term-log");
const termTemp = document.getElementById("term-temp");
let typeTimer = null;

PROMPTS.forEach((sc) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "prompt-btn";
  b.textContent = `↗ ${sc.label}`;
  b.addEventListener("click", () => {
    termPrompts.querySelectorAll(".prompt-btn").forEach((x) => x.classList.toggle("is-active", x === b));
    clearInterval(typeTimer);
    termTemp.textContent = sc.temp;
    termLog.innerHTML = "";

    const lp = document.createElement("p");
    lp.className = "log-p";
    lp.innerHTML = `<span class="mono">[PRODUCER]</span> ${sc.p}`;

    const lm = document.createElement("p");
    lm.className = "log-m";
    const tag = document.createElement("span");
    tag.className = "mono";
    tag.style.color = "#be1e3e";
    tag.style.marginRight = "8px";
    tag.textContent = "[MADOKA]";
    const txt = document.createElement("span");
    lm.append(tag, txt);

    const la = document.createElement("p");
    la.className = "log-award mono";
    la.style.opacity = "0";
    la.textContent = `> ${sc.award}`;

    termLog.append(lp, lm, la);
    const chars = Array.from(sc.m);
    let i = 0;
    typeTimer = setInterval(() => {
      txt.textContent += chars[i++];
      if (i % 5 === 0) playDroplet(520 + (i % 3) * 65);
      if (i >= chars.length) {
        clearInterval(typeTimer);
        la.style.transition = "opacity 0.3s ease";
        la.style.opacity = "1";
        playChime(587.33, { dur: 0.9, gain: 0.1 });
      }
    }, 22);
    playChime(440, { dur: 1.0, gain: 0.12 });
  });
  termPrompts.appendChild(b);
});

// ---------- 键盘快捷键 ----------
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!lightbox.hidden) closeLightbox();
    else if (!cardModal.hidden) closeModal();
    else if (document.body.classList.contains("is-zen")) setZen(false);
    else if (!mobileMenu.hidden) {
      closeMobileMenu();
      menuBtn.focus({ preventScroll: true });
    }
  } else if (!lightbox.hidden && e.key === "ArrowLeft") {
    e.preventDefault();
    openLightbox(lbIndex - 1);
  } else if (!lightbox.hidden && e.key === "ArrowRight") {
    e.preventDefault();
    openLightbox(lbIndex + 1);
  } else if (!cardModal.hidden && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
    e.preventDefault();
    stepCardDetail(e.key === "ArrowLeft" ? -1 : 1);
  } else if (e.key === "Tab") {
    const overlay = !lightbox.hidden ? lightbox : !cardModal.hidden ? cardModal : null;
    const focusables = overlay ? Array.from(overlay.querySelectorAll("button:not([disabled]), a[href]"))
      : document.body.classList.contains("is-zen") ? [zenExit] : [];
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (!focusables.includes(document.activeElement) ||
        (e.shiftKey && document.activeElement === first) ||
        (!e.shiftKey && document.activeElement === last)) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus({ preventScroll: true });
    }
  }
});

// ---------- 水下气泡、漂浮花瓣与水波纹 Canvas (HiDPI) ----------
const canvas = document.getElementById("water-canvas");
const ctx = canvas.getContext("2d");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let W = 0;
let H = 0;
let dpr = 1;

function resize() {
  W = window.innerWidth;
  H = window.innerHeight;
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (reduced) renderFrame();
}

const bubbles = Array.from({ length: Math.min(44, Math.max(18, Math.floor(window.innerWidth / 34))) }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: Math.random() * 5.2 + 1.5,
  vy: Math.random() * 0.48 + 0.16,
  vx: (Math.random() - 0.5) * 0.2,
  a: Math.random() * 0.45 + 0.16,
}));

const petalPalette = ["#be1e3e", "#f48aa4", "#36c2d2", "#f0ab3c", "#ffffff"];
const petals = Array.from({ length: 14 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  rx: Math.random() * 5.5 + 3.2,
  ry: Math.random() * 2.8 + 1.6,
  rot: Math.random() * Math.PI,
  vr: (Math.random() - 0.5) * 0.009,
  vx: (Math.random() - 0.5) * 0.28,
  vy: Math.random() * 0.24 + 0.06,
  color: petalPalette[Math.floor(Math.random() * petalPalette.length)],
  a: Math.random() * 0.32 + 0.12,
}));

const ripples = [];
function spawnRipple(x, y, color) {
  if (reduced || !ctx) return;
  ripples.push({ x, y, r: 6, a: 0.28, color: color || "#1396e6" });
}
window.addEventListener("click", (e) => {
  spawnRipple(e.clientX, e.clientY);
  if (isSoundOn && !e.target.closest("button, a, input, [role='button'], .modal-box, .lb-figure")) {
    playDroplet(520 + (1 - Math.min(1, e.clientY / Math.max(1, H))) * 320);
  }
});

const pointer = { x: -999, y: -999 };
window.addEventListener("pointermove", (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
}, { passive: true });

function renderFrame() {
  if (!ctx) return;
  ctx.clearRect(0, 0, W, H);
  const night = document.body.dataset.theme === "night";

  for (const b of bubbles) {
    if (!reduced) {
      b.y -= b.vy;
      b.x += b.vx;
      const dx = b.x - pointer.x;
      const dy = b.y - pointer.y;
      const d = Math.hypot(dx, dy);
      if (d > 0 && d < 100) {
        const p = (100 - d) / 100;
        b.x += (dx / d) * p * 0.7;
        b.y += (dy / d) * p * 0.5;
      }
      if (b.y < -18) { b.y = H + 18; b.x = Math.random() * W; }
      if (b.x < -18) b.x = W + 18;
      if (b.x > W + 18) b.x = -18;
    }

    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.strokeStyle = night ? `rgba(140, 226, 255, ${b.a})` : `rgba(255, 255, 255, ${b.a + 0.25})`;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.9, b.a + 0.35)})`;
    ctx.fill();
  }

  for (const p of petals) {
    if (!reduced) {
      p.y += p.vy;
      p.x += p.vx + Math.sin(p.rot * 2) * 0.14;
      p.rot += p.vr;
      if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
      if (p.x < -20) p.x = W + 20;
      if (p.x > W + 20) p.x = -20;
    }
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.a;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i];
    rp.r += 2.4;
    rp.a *= 0.955;
    ctx.beginPath();
    ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
    ctx.strokeStyle = rp.color;
    ctx.globalAlpha = rp.a;
    ctx.lineWidth = 1.25;
    ctx.stroke();
    ctx.globalAlpha = 1;
    if (rp.a < 0.02 || rp.r > 96) ripples.splice(i, 1);
  }
}

function renderStaticWater() {
  renderFrame();
}

function draw() {
  renderFrame();
  if (ctx && !reduced) requestAnimationFrame(draw);
}

resize();
window.addEventListener("resize", resize);
draw();
