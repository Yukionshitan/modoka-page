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
  },
  madoka: {
    role: "NOCTCHILL · 02",
    hex: "#be1e3e",
    jp: "樋口 円香",
    en: "HIGUCHI MADOKA · CV: 土屋 李央",
    desc: "17 岁，B 型，蠍座，東京都出身。嘴上说着「別にないです」，却在关键时刻比任何人都更清醒地守护着四人之间的平衡。",
    rel: "「トップアイドルなんて高望みしませんので　まあ、それなりに。」——不把温柔挂在嘴边，却把细腻留在沉默里。",
  },
  koito: {
    role: "NOCTCHILL · 03",
    hex: "#7967c3",
    jp: "福丸 小糸",
    en: "FUKUMARU KOITO · CV: 田嶌 紗蘭",
    desc: "认真努力又爱逞强的青梅竹马。即使担心自己跟不上大家的节奏，也一直踮起脚尖向前跑。",
    rel: "对容易焦虑的小糸会直言提醒，却也会悄悄留意她的不安与努力。",
  },
  hinana: {
    role: "NOCTCHILL · 04",
    hex: "#ffc639",
    jp: "市川 雛菜",
    en: "ICHIKAWA HINANA · CV: 岡咲 美保",
    desc: "把「幸せな自分」放在首位的自由派。看似飘忽随意，其实非常通透，总能以最轻盈的方式选择自己。",
    rel: "面对游刃有余的雏菜，円香常常在心里微微叹气，却也认可她那份清醒。",
  },
};

const TRACKS = [
  {
    num: "01",
    type: "SOLO 1ST",
    title: "夢見鳥",
    album: "COLORFUL FE@THERS -Stella-",
    date: "2021.01.20",
    credits: "作詞：秋浦智裕 (onetrap) / 作曲：家原正樹・Jam9 / 編曲：家原正樹",
    note: "像浮在日光水面上的玻璃蝶，澄澈易碎，映照出樋口円香细腻摇曳的内心。",
    cover: "assets/frame-caustics.jpg",
    chord: [261.63, 329.63, 392.0, 493.88],
  },
  {
    num: "02",
    type: "SOLO 2ND",
    title: "ダミーガール",
    album: "HOPEFUL FE@THERS -Stella-",
    date: "2026.09.16",
    credits: "作詞・作曲・編曲：涼木シンジ (KEYTONE)",
    note: "2026 年 9 月发行的第二首个人曲，将冷静外壳与隐秘张力推向全新层次。",
    cover: "assets/frame-gaze.jpg",
    chord: [220.0, 261.63, 329.63, 392.0],
  },
  {
    num: "03",
    type: "UNIT",
    title: "いつだって僕らは",
    album: "GR@DATE WING 07",
    date: "2020.09.16",
    credits: "作詞・作曲・編曲：秋浦智裕 / 歌唱：noctchill",
    note: "noctchill 的出发之歌。仿佛踏着夏日余温与微风，四人的声音自然交织。",
    cover: "assets/madoka-underwater.jpg",
    chord: [293.66, 369.99, 440.0, 554.37],
  },
  {
    num: "04",
    type: "UNIT",
    title: "あの花のように",
    album: "GR@DATE WING 07",
    date: "2020.09.16",
    credits: "作詞：きみコ / 作曲・編曲：Lantan / 歌唱：noctchill",
    note: "明明知道花朵与烟火终会消散，还是会想在水面下抬头多看一秒。",
    cover: "assets/frame-close.jpg",
    chord: [246.94, 293.66, 369.99, 440.0],
  },
  {
    num: "05",
    type: "UNIT",
    title: "アスファルトを鳴らして",
    album: "PANOR@MA WING 07",
    date: "2022.10.12",
    credits: "作詞：秋浦智裕 / 作曲・編曲：鈴谷皆人 / 歌唱：noctchill",
    note: "轻快清透的节奏感，像雨过天晴后踩过水洼的清脆回响。",
    cover: "assets/frame-wink.jpg",
    chord: [196.0, 246.94, 293.66, 369.99],
  },
  {
    num: "06",
    type: "UNIT",
    title: "Catch the Breeze",
    album: "PANOR@MA WING 07",
    date: "2022.10.12",
    credits: "歌唱：noctchill",
    note: "明亮轻盈的海风疾走感，将整个夏天的蓝天与波光收入耳畔。",
    cover: "assets/madoka-underwater.jpg",
    chord: [174.61, 220.0, 261.63, 329.63],
  },
];

const CARDS = [
  { date: "2020.05.22", title: "【カラカラカラ】", rarity: "P-SSR", limited: false, pool: "初期 · 聲魚", desc: "樋口円香首张 P-SSR，以空壳与回响确立了她冷静锋利的人物基调。", tags: ["初始 P-SSR", "经典代表"] },
  { date: "2020.10.21", title: "【ギンコ・ビローバ】", rarity: "P-SSR", limited: true, pool: "期間限", desc: "以银杏学名 Ginkgo biloba 命名，秋日微凉光影里的试探与余韵。", tags: ["限定", "秋日银杏"] },
  { date: "2021.08.31", title: "【ピトス・エルピス】", rarity: "P-SSR", limited: true, pool: "期間限", desc: "借喻潘多拉之匣与希望，沉默之下潜藏的情感在此时浮现裂隙。", tags: ["限定", "神话意象"] },
  { date: "2022.12.09", title: "【Merry】", rarity: "P-SSR", limited: true, pool: "トワコレ", desc: "冬日柔和光影下难得松弛下来的细腻瞬间。", tags: ["トワコレ", "冬日氛围"] },
  { date: "2023.03.03", title: "【バグ・ル】", rarity: "P-SSR", limited: true, pool: "マイコレ（含夢見鳥2DMV）", desc: "伴随《夢見鳥》2DMV 登场的纪念卡面，将透明气泡感推向极致。", tags: ["マイコレ", "夢見鳥 2DMV"] },
  { date: "2023.07.31", title: "【キン・コン】", rarity: "P-SSR", limited: true, pool: "期間限", desc: "夏日微风与轻脆回响间的微妙距离感。", tags: ["限定", "夏日"] },
  { date: "2024.02.19", title: "【フリークス・アリー】", rarity: "P-SSR", limited: false, pool: "恒常", desc: "冷调都市霓虹与利落气质的结合。", tags: ["恒常", "都市光影"] },
  { date: "2024.07.18", title: "【ジャンク・ション】", rarity: "P-SSR", limited: true, pool: "パラコレ", desc: "命运交汇点的平行视角，极具张力的构图。", tags: ["パラコレ", "平行意象"] },
  { date: "2025.07.08", title: "【アマテラス】", rarity: "UR", limited: false, pool: "プラチナ（新稀有度 UR）", desc: "2025 年实装的 UR 卡面，极具冲击力的光线与视觉表现。", tags: ["UR", "2025"] },
  { date: "2026.06.09", title: "【ダイヤモンド・クラリティ】", rarity: "P-SSR", limited: true, pool: "期間限（婚纱）", desc: "如同钻石般清澈折射的纯白光影。", tags: ["限定", "2026"] },
  { date: "2026.09.29", title: "【Hug？】", rarity: "P-SSR", limited: true, pool: "キャスコレ", desc: "带着疑问号的距离试探，克制而留白。", tags: ["キャスコレ", "2026"] },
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
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const t = document.createElement("textarea");
    t.value = text;
    document.body.appendChild(t);
    t.select();
    document.execCommand("copy");
    t.remove();
  }
  showToast(label || `已复制 ${text}`);
}

document.querySelectorAll("[data-copy]").forEach((el) => {
  el.addEventListener("click", () => {
    const v = el.getAttribute("data-copy");
    copyText(v, `已复制色码 ${v}`);
    spawnRipple(window.innerWidth / 2, window.innerHeight / 2, "#be1e3e");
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
themeToggle.addEventListener("click", () => {
  const isNight = document.body.dataset.theme === "night";
  document.body.dataset.theme = isNight ? "daylight" : "night";
  themeToggle.setAttribute("aria-pressed", String(!isNight));
  themeLabel.textContent = isNight ? "白昼" : "夜海";
  playChime(isNight ? 587.33 : 392.0);
});

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
menuBtn.addEventListener("click", () => {
  const open = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!open));
  mobileMenu.hidden = open;
});
mobileMenu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menuBtn.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  })
);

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
heroPlayBtn.addEventListener("click", () => {
  if (heroIsStill) {
    heroIsStill = false;
    heroStill.classList.remove("is-active");
    heroVideo.classList.add("is-active");
    heroModeLabel.textContent = "静画模式";
  }
  if (heroVideo.paused) {
    heroVideo.play().catch(() => {});
    heroPlayIcon.textContent = "❚❚";
    heroPlayLabel.textContent = "暂停";
  } else {
    heroVideo.pause();
    heroPlayIcon.textContent = "▶";
    heroPlayLabel.textContent = "播放";
  }
});

heroModeBtn.addEventListener("click", () => {
  heroIsStill = !heroIsStill;
  heroStill.classList.toggle("is-active", heroIsStill);
  heroVideo.classList.toggle("is-active", !heroIsStill);
  heroModeLabel.textContent = heroIsStill ? "影片模式" : "静画模式";
  if (heroIsStill) {
    heroVideo.pause();
    heroPlayIcon.textContent = "▶";
    heroPlayLabel.textContent = "播放";
  } else {
    heroVideo.play().catch(() => {});
    heroPlayIcon.textContent = "❚❚";
    heroPlayLabel.textContent = "暂停";
  }
});

function setZen(on) {
  document.body.classList.toggle("is-zen", on);
  zenExit.hidden = !on;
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
const cVideo = document.getElementById("cinema-video");
const cBigPlay = document.getElementById("cinema-big-play");
const cPlayBtn = document.getElementById("cinema-play-btn");
const cSeek = document.getElementById("cinema-seek");
const cTime = document.getElementById("cinema-time");
const cSpeed = document.getElementById("cinema-speed-btn");
const cFull = document.getElementById("cinema-full-btn");
const chapterBtns = document.querySelectorAll(".chapter-btn");

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function toggleCinema() {
  if (cVideo.paused) {
    cVideo.play().catch(() => {});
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
});
cVideo.addEventListener("pause", () => {
  cBigPlay.classList.remove("is-hidden");
  cPlayBtn.textContent = "▶";
});
cVideo.addEventListener("loadedmetadata", () => {
  if (cVideo.duration) cSeek.max = cVideo.duration.toFixed(2);
  cTime.textContent = `${fmtTime(cVideo.currentTime)} / ${fmtTime(cVideo.duration || 17.17)}`;
});
cVideo.addEventListener("timeupdate", () => {
  cSeek.value = cVideo.currentTime;
  cTime.textContent = `${fmtTime(cVideo.currentTime)} / ${fmtTime(cVideo.duration || 17.17)}`;
});
cSeek.addEventListener("input", () => {
  cVideo.currentTime = Number(cSeek.value);
});

const speeds = [1.0, 0.5, 0.75];
let speedIdx = 0;
cSpeed.addEventListener("click", () => {
  speedIdx = (speedIdx + 1) % speeds.length;
  cVideo.playbackRate = speeds[speedIdx];
  cSpeed.textContent = `${speeds[speedIdx].toFixed(speeds[speedIdx] === 0.75 ? 2 : 1)}×`;
});

cFull.addEventListener("click", () => {
  if (cVideo.requestFullscreen) cVideo.requestFullscreen().catch(() => {});
});

chapterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    chapterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    cVideo.currentTime = Number(btn.dataset.seek);
    cVideo.play().catch(() => {});
  });
});

// ---------- 5 张画廊 & Lightbox ----------
const stillsGrid = document.getElementById("stills-grid");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbTitle = document.getElementById("lb-title");
const lbMeta = document.getElementById("lb-meta");
let lbIndex = 0;

STILLS.forEach((st, idx) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "still-card";
  card.innerHTML = `<img src="${st.src}" alt="${st.title}" loading="lazy" /><strong>${st.title}</strong><span class="mono">${st.meta}</span>`;
  card.addEventListener("click", () => openLightbox(idx));
  stillsGrid.appendChild(card);
});

document.querySelectorAll("[data-lightbox]").forEach((el) => {
  el.addEventListener("click", () => openLightbox(Number(el.dataset.lightbox)));
});

function openLightbox(idx) {
  lbIndex = ((idx % STILLS.length) + STILLS.length) % STILLS.length;
  const s = STILLS[lbIndex];
  lbImg.src = s.src;
  lbImg.alt = s.title;
  lbTitle.textContent = s.title;
  lbMeta.textContent = `${lbIndex + 1} / ${STILLS.length} · ${s.meta}`;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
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
  const apply = () => {
    qSrc.textContent = q.source;
    qJp.textContent = q.jp;
    qZh.textContent = q.zh;
    qCount.textContent = `${String(qIdx + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
    qInner.classList.remove("is-fading");
  };
  if (anim) {
    qInner.classList.add("is-fading");
    setTimeout(apply, 160);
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
  })
);
document.getElementById("prev-quote").addEventListener("click", () => { qIdx -= 1; renderQuote(true); });
document.getElementById("next-quote").addEventListener("click", () => { qIdx += 1; renderQuote(true); });
document.getElementById("random-quote-btn").addEventListener("click", () => {
  const list = filteredQuotes();
  if (list.length <= 1) return;
  let n = qIdx;
  while (n === qIdx) n = Math.floor(Math.random() * list.length);
  qIdx = n;
  renderQuote(true);
});
document.getElementById("copy-quote-btn").addEventListener("click", () => {
  const q = filteredQuotes()[qIdx];
  copyText(`${q.jp}\n${q.zh}`, "已复制台词");
});
renderQuote(false);

const mrList = document.getElementById("mr-list");
const mrDesc = document.getElementById("mr-desc");
MR_ITEMS.forEach((item, idx) => {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = `mr-chip${idx === 0 ? " is-active" : ""}`;
  chip.textContent = item.label;
  const pick = () => {
    mrList.querySelectorAll(".mr-chip").forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    mrDesc.textContent = item.note;
  };
  chip.addEventListener("click", pick);
  chip.addEventListener("mouseenter", pick);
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
    pickMember(n.dataset.member);
    playChime(523.25);
  })
);
pickMember("madoka");

// ---------- 水晶碟片 & 原创微光环境音 ----------
const trackStack = document.getElementById("track-stack");
const discCover = document.getElementById("disc-cover");
const crystalDisc = document.getElementById("crystal-disc");
const waterEq = document.getElementById("water-eq");
const discPlayBtn = document.getElementById("disc-play-btn");
const discPlayIcon = document.getElementById("disc-play-icon");
const discPlayLabel = document.getElementById("disc-play-label");
const soundToggle = document.getElementById("sound-toggle");
const soundLabel = document.getElementById("sound-label");

let trackIdx = 0;
let isDiscPlaying = false;
let isSoundOn = false;
let audioCtx = null;
let chordTimer = null;

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playChime(freq) {
  if (!isSoundOn && !isDiscPlaying) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.036, t + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 1.55);
}

function startChords() {
  clearInterval(chordTimer);
  let step = 0;
  const tick = () => {
    const c = TRACKS[trackIdx].chord;
    playChime(c[step % c.length]);
    if (step % 2 === 0) playChime(c[0] * 0.5);
    step += 1;
  };
  tick();
  chordTimer = setInterval(tick, 960);
}

soundToggle.addEventListener("click", () => {
  isSoundOn = !isSoundOn;
  soundToggle.setAttribute("aria-pressed", String(isSoundOn));
  soundLabel.textContent = isSoundOn ? "微光音" : "静音";
  if (isSoundOn) {
    ensureAudio();
    playChime(587.33);
  } else if (isDiscPlaying) {
    setDiscPlaying(false);
  }
});

function setDiscPlaying(flag) {
  isDiscPlaying = flag;
  crystalDisc.classList.toggle("is-spin", flag);
  waterEq.classList.toggle("is-playing", flag);
  discPlayBtn.setAttribute("aria-pressed", String(flag));
  discPlayIcon.textContent = flag ? "❚❚" : "▶";
  discPlayLabel.textContent = flag ? "暂停试听" : "微光试听";
  if (flag) {
    isSoundOn = true;
    soundToggle.setAttribute("aria-pressed", "true");
    soundLabel.textContent = "微光音";
    startChords();
  } else {
    clearInterval(chordTimer);
  }
}

discPlayBtn.addEventListener("click", () => setDiscPlaying(!isDiscPlaying));

function selectTrack(idx) {
  trackIdx = idx;
  const t = TRACKS[idx];
  document.getElementById("np-type").textContent = t.type;
  document.getElementById("np-date").textContent = t.date;
  document.getElementById("np-title").textContent = t.title;
  document.getElementById("np-album").textContent = t.album;
  document.getElementById("np-credits").textContent = t.credits;
  document.getElementById("np-note").textContent = t.note;
  discCover.style.opacity = "0.3";
  setTimeout(() => {
    discCover.src = t.cover;
    discCover.style.opacity = "1";
  }, 140);
  trackStack.querySelectorAll(".track-btn").forEach((el, i) => {
    el.classList.toggle("is-active", i === idx);
    el.setAttribute("aria-selected", String(i === idx));
  });
  if (isDiscPlaying) startChords();
}

TRACKS.forEach((t, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = `track-btn${i === 0 ? " is-active" : ""}`;
  b.setAttribute("role", "option");
  b.setAttribute("aria-selected", String(i === 0));
  b.innerHTML = `<span class="mono num">${t.num}</span><span><strong>${t.title}</strong><small>${t.date}</small></span><span class="mono track-badge">${t.type}</span>`;
  b.addEventListener("click", () => selectTrack(i));
  trackStack.appendChild(b);
});
selectTrack(0);

// ---------- 纪念履历与详情 Modal ----------
const archiveGrid = document.getElementById("archive-grid");
const cardModal = document.getElementById("card-modal");
let cFilter = "all";

function openModal(card) {
  document.getElementById("md-rarity").textContent = card.rarity;
  document.getElementById("md-date").textContent = card.date;
  document.getElementById("md-title").textContent = card.title;
  document.getElementById("md-pool").textContent = card.pool;
  document.getElementById("md-desc").textContent = card.desc;
  const wrap = document.getElementById("md-tags");
  wrap.innerHTML = "";
  card.tags.forEach((t) => {
    const s = document.createElement("span");
    s.className = "md-tag";
    s.textContent = t;
    wrap.appendChild(s);
  });
  cardModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  cardModal.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("md-close").addEventListener("click", closeModal);
cardModal.addEventListener("click", (e) => { if (e.target === cardModal) closeModal(); });

function renderArchive() {
  archiveGrid.innerHTML = "";
  CARDS.filter((c) => cFilter === "all" || (cFilter === "limited" ? c.limited : c.rarity === cFilter)).forEach((c) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = `arch-card${c.rarity === "UR" ? " is-ur" : ""}`;
    el.innerHTML = `<div class="arch-top"><span class="mono arch-date">${c.date}</span><span class="mono arch-badge">${c.rarity}${c.limited ? " · LTD" : ""}</span></div><h3>${c.title}</h3><p>${c.pool}</p>`;
    el.addEventListener("click", () => openModal(c));
    archiveGrid.appendChild(el);
  });
}

document.querySelectorAll("[data-cfilter]").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-cfilter]").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    cFilter = btn.dataset.cfilter;
    renderArchive();
  })
);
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
    let i = 0;
    typeTimer = setInterval(() => {
      txt.textContent += sc.m[i++];
      if (i >= sc.m.length) {
        clearInterval(typeTimer);
        la.style.transition = "opacity 0.3s ease";
        la.style.opacity = "1";
      }
    }, 22);
    playChime(440);
  });
  termPrompts.appendChild(b);
});

// ---------- 键盘快捷键 ----------
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!lightbox.hidden) closeLightbox();
    if (!cardModal.hidden) closeModal();
    if (document.body.classList.contains("is-zen")) setZen(false);
  } else if (!lightbox.hidden && e.key === "ArrowLeft") {
    openLightbox(lbIndex - 1);
  } else if (!lightbox.hidden && e.key === "ArrowRight") {
    openLightbox(lbIndex + 1);
  }
});

// ---------- 水下气泡、漂浮花瓣与水波纹 Canvas ----------
const canvas = document.getElementById("water-canvas");
const ctx = canvas.getContext("2d");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let W = 0;
let H = 0;

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

const bubbles = Array.from({ length: Math.min(44, Math.max(18, Math.floor(window.innerWidth / 34))) }, () => ({
  x: Math.random() * W,
  y: Math.random() * H,
  r: Math.random() * 5.2 + 1.5,
  vy: Math.random() * 0.48 + 0.16,
  vx: (Math.random() - 0.5) * 0.2,
  a: Math.random() * 0.45 + 0.16,
}));

const petalPalette = ["#be1e3e", "#f48aa4", "#36c2d2", "#f0ab3c", "#ffffff"];
const petals = Array.from({ length: 14 }, () => ({
  x: Math.random() * W,
  y: Math.random() * H,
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
  ripples.push({ x, y, r: 6, a: 0.28, color: color || "#1396e6" });
}
window.addEventListener("click", (e) => spawnRipple(e.clientX, e.clientY));

const pointer = { x: -999, y: -999 };
window.addEventListener("pointermove", (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
}, { passive: true });

function draw() {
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

  requestAnimationFrame(draw);
}
draw();
