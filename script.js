/* ============================================================
   HIGUCHI MADOKA — CHARACTER ARCHIVE (JS)
   ============================================================ */

const DOSSIER_IMAGE = {
  src: "assets/portraits/madoka-3.webp",
  title: "樋口円香 · 官方立绘 03",
  meta: "OFFICIAL ARTWORK"
};

const MEMBERS = {
  toru: {
    role: "NOCTCHILL · 01",
    hex: "#50d0d0",
    jp: "浅倉 透",
    en: "ASAKURA TORU · CV: 和久井 優",
    desc: "隔壁邻居兼同年级青梅竹马，随性而透明。円香平时叫她姓氏「浅倉」，只在心里、梦里或极少数时刻唤作「透」；透叫她「樋口」，偶尔也像小时候一样喊「まどか」。",
    rel: "叫她起床、替她贴湿布、陪她看剧到深夜、分工赶暑假作业、跟她算 500 円的账。对她感情最复杂——既私下承认「浅倉透是美丽的」，也在她总选不回家的路时嘴上抱怨却一直跟上去，说「勝手にどこか行かないで」。",
    note: 587.33,
  },
  madoka: {
    role: "NOCTCHILL · 02",
    hex: "#be1e3e",
    jp: "樋口 円香",
    en: "HIGUCHI MADOKA · CV: 土屋 李央",
    desc: "17 岁，B 型，蠍座，東京都出身，右手惯用。四个人里管行程、看地图、算账、收拾残局与冷静吐槽的那一个，形容幼驯染们是「像空气一样理所当然的存在」。",
    rel: "「トップアイドルなんて高望みしませんので　まあ、それなりに。」——嘴上把人生目标定在「ほどほど」，却偷偷借钥匙独自加练，把激情与细腻都藏在沉默里。",
    note: 523.25,
  },
  koito: {
    role: "NOCTCHILL · 03",
    hex: "#7967c3",
    jp: "福丸 小糸",
    en: "FUKUMARU KOITO · CV: 田嶌 紗蘭",
    desc: "幼驯染里最小心翼翼的学妹。円香叫她「小糸」，小糸叫她「円香ちゃん」，总怕跟不上大家的节奏，却一直踮起脚尖拼命向前跑。",
    rel: "円香对她格外温柔：练舞替她抠拍子、递糖夸奖（「偉い、小糸 ──飴あげる」）、陪她自主练习，在直播风波后肯定「最认真在『工作』的就是小糸」，也常拿她打趣（「小糸号、発進」「小糸怪獣、ゴー」）。",
    note: 659.25,
  },
  hinana: {
    role: "NOCTCHILL · 04",
    hex: "#ffc639",
    jp: "市川 雛菜",
    en: "ICHIKAWA HINANA · CV: 岡咲 美保",
    desc: "把「幸せな自分」放在首位的自由派学妹。円香叫她「雛菜」（恼起来会喊「あんた」），雛菜叫她「円香先輩」。",
    rel: "总对任性的学妹喊「ステイ」「はいはい」「雛菜うるさい」，却一直在替她收尾——雨天掏钱多买一把伞、陪她抓娃娃、甚至唯独她猜中了雛菜存钱罐里真攒满了一万日元。",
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
    note: "最初说着「无法理解也难以共情」，却最终以「不会飞的鸟，做着四处飞翔的梦」唱出澄澈易碎的透明回响。",
    cover: "assets/covers/LACA-15861.jpg",
    coverSource: "https://shinycolors.lantis.jp/releaseinfo/laca-15861/",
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
    cover: "assets/covers/LACA-25301.jpg",
    coverSource: "https://shinycolors.lantis.jp/releaseinfo/laca-25301/",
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
    cover: "assets/covers/LACM-24005.jpg",
    coverSource: "https://shinycolors.lantis.jp/releaseinfo/lacm-24005/",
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
    cover: "assets/covers/LACM-24005.jpg",
    coverSource: "https://shinycolors.lantis.jp/releaseinfo/lacm-24005/",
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
    cover: "assets/covers/LACM-24257.jpg",
    coverSource: "https://shinycolors.lantis.jp/releaseinfo/lacm-24257/",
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
    cover: "assets/covers/LACM-24257.jpg",
    coverSource: "https://shinycolors.lantis.jp/releaseinfo/lacm-24257/",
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
    window.MadokaMotion?.spark(el, v, 116);
  });
});

// ---------- 顶部进度条 / 昼夜切换 / 菜单 ----------
const progressEl = document.getElementById("scroll-line-top");
const siteHeader = document.getElementById("site-header");
const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
const journeyEl = document.getElementById("journey");
const storyProgressFill = document.getElementById("story-progress-fill");
const storyProgressLabel = document.getElementById("story-progress-label");
const chapterNav = document.querySelector(".story-chapter-nav");
const chapterNavLinks = Array.from(document.querySelectorAll(".story-chapter-nav a"));
const chapterSections = chapterNavLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
let lastActiveChapter = "";
let scrollTick = 0;
function updateStoryProgress() {
  if (!journeyEl || !storyProgressFill || !storyProgressLabel) return;
  const rect = journeyEl.getBoundingClientRect();
  const total = Math.max(1, rect.height - window.innerHeight * 0.65);
  const passed = Math.min(total, Math.max(0, -rect.top + siteHeader.offsetHeight + 48));
  const ratio = rect.top > window.innerHeight * 0.6 ? 0 : Math.min(1, Math.max(0, passed / total));
  storyProgressFill.style.transform = `scaleX(${ratio})`;
  storyProgressLabel.textContent = `${Math.round(ratio * 100)}%`;

  if (!chapterSections.length) return;
  const probeY = siteHeader.offsetHeight + 130;
  let activeId = chapterSections[0].id;
  for (const sec of chapterSections) {
    if (sec.getBoundingClientRect().top <= probeY) activeId = sec.id;
  }
  const activeHash = `#${activeId}`;
  let activeLink = null;
  chapterNavLinks.forEach((link) => {
    const isNowActive = link.getAttribute("href") === activeHash;
    link.classList.toggle("is-active", isNowActive);
    if (isNowActive) {
      link.setAttribute("aria-current", "location");
      activeLink = link;
    } else {
      link.removeAttribute("aria-current");
    }
  });
  if (activeId !== lastActiveChapter) {
    lastActiveChapter = activeId;
    if (activeLink && chapterNav && chapterNav.scrollWidth > chapterNav.clientWidth) {
      const targetLeft = activeLink.offsetLeft - (chapterNav.clientWidth - activeLink.offsetWidth) / 2;
      chapterNav.scrollTo({ left: Math.max(0, targetLeft), behavior: reducedMotion.matches ? "auto" : "smooth" });
    }
  }
}
function updateScrollChrome() {
  scrollTick = 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  progressEl.style.transform = `scaleX(${ratio})`;
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 18);
  if (max > 0 && window.scrollY >= max - 36) {
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#archive"));
  }
  updateStoryProgress();
}
window.addEventListener(
  "scroll",
  () => {
    if (!scrollTick) scrollTick = requestAnimationFrame(updateScrollChrome);
  },
  { passive: true }
);
window.addEventListener("resize", () => {
  if (!scrollTick) scrollTick = requestAnimationFrame(updateScrollChrome);
}, { passive: true });

const themeToggle = document.getElementById("theme-toggle");
const themeLabel = document.getElementById("theme-label");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const themeIcon = themeToggle.querySelector("svg");
const moonIcon = themeIcon.innerHTML;
const sunIcon = '<circle cx="12" cy="12" r="4.5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2.2 2.2m11.6 11.6L20 20M4 20l2.2-2.2M17.8 6.2 20 4"/>';

function applyTheme(isNight) {
  document.body.dataset.theme = isNight ? "night" : "daylight";
  themeToggle.setAttribute("aria-pressed", String(isNight));
  themeLabel.textContent = isNight ? "深色" : "浅色";
  themeIcon.innerHTML = isNight ? sunIcon : moonIcon;
  themeToggle.title = isNight ? "切换为浅色" : "切换为深色";
  if (themeColorMeta) themeColorMeta.content = isNight ? "#141822" : "#fafaf8";
}

let useNight = false;
try { useNight = localStorage.getItem("madoka-theme") === "night"; } catch {}
applyTheme(useNight);

themeToggle.addEventListener("click", () => {
  useNight = !useNight;
  try { localStorage.setItem("madoka-theme", useNight ? "night" : "daylight"); } catch {}
  if (!document.startViewTransition || reducedMotion.matches) return applyTheme(useNight);
  const rect = themeToggle.getBoundingClientRect();
  const x = rect.x + rect.width / 2;
  const y = rect.y + rect.height / 2;
  const radius = Math.hypot(Math.max(innerWidth - x, x), Math.max(innerHeight - y, y));
  const style = document.documentElement.style;
  style.setProperty("--x", x + "px");
  style.setProperty("--y", y + "px");
  style.setProperty("--r", Math.ceil(radius) + "px");
  try {
    const transition = document.startViewTransition(() => applyTheme(useNight));
    transition.ready.catch(() => {});
    transition.updateCallbackDone.catch(() => {});
    transition.finished.catch(() => {});
  } catch {
    applyTheme(useNight);
  }
});

function revealChange(element) {
  if (reducedMotion.matches) return;
  if (window.MadokaMotion?.play) {
    window.MadokaMotion.play(
      element,
      [{ opacity: 0.25, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }],
      420
    );
    return;
  }
  element.getAnimations().forEach(animation => animation.cancel());
  element.animate(
    [{ opacity: 0.3, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
    { duration: 400, easing: "cubic-bezier(.2,.72,.18,1)" }
  );
}

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

function closeMobileMenu() {
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-label", "展开导航");
  mobileMenu.hidden = true;
}

menuBtn.addEventListener("click", () => {
  const open = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!open));
  menuBtn.setAttribute("aria-label", open ? "展开导航" : "收起导航");
  mobileMenu.hidden = open;
});
matchMedia("(min-width: 951px)").addEventListener("change", closeMobileMenu);
siteHeader.querySelector(".brand").addEventListener("click", closeMobileMenu);
mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobileMenu));
document.addEventListener("click", (e) => {
  if (!mobileMenu.hidden && !siteHeader.contains(e.target)) closeMobileMenu();
});

// Distant links can cross dozens of screens. Keep native history and focus,
// but cut directly to the destination behind a moving title.
document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey ||
      event.altKey || event.shiftKey || reducedMotion.matches) return;
  const anchor = event.target.closest('a[href^="#"]');
  const target = anchor && document.getElementById(anchor.hash.slice(1));
  if (!target || Math.abs(target.getBoundingClientRect().top) < 2 * innerHeight) return;
  const root = document.documentElement;
  window.MadokaMotion?.cut(target);
  root.style.scrollBehavior = "auto";
  requestAnimationFrame(() => {
    root.style.removeProperty("scroll-behavior");
  });
});

// ---------- 导航高亮 & 滚动显现 ----------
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
[document.getElementById("hero"), ...navLinks.map(a => document.querySelector(a.getAttribute("href")))].filter(Boolean).forEach(section => navObs.observe(section));
updateScrollChrome();

// ---------- 主视觉 3D 轻微视差 ----------
const tiltCard = document.querySelector(".tilt-card");
if (tiltCard) {
  tiltCard.addEventListener("pointermove", (e) => {
    if (reducedMotion.matches || e.pointerType !== "mouse") return;
    const r = tiltCard.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
    const x = nx - 0.5;
    const y = ny - 0.5;
    tiltCard.style.transition = "transform .08s linear";
    tiltCard.style.transform = `perspective(900px) rotateX(${-y * 5.5}deg) rotateY(${x * 6}deg)`;
    tiltCard.style.setProperty("--sheen-x", `${(nx * 100).toFixed(1)}%`);
    tiltCard.style.setProperty("--sheen-y", `${(ny * 100).toFixed(1)}%`);
  }, { passive: true });
  tiltCard.addEventListener("pointerleave", () => {
    tiltCard.style.removeProperty("transition");
    tiltCard.style.transform = "";
    tiltCard.style.removeProperty("--sheen-x");
    tiltCard.style.removeProperty("--sheen-y");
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
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  el.textContent = `${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
}
updateCountdown();
setInterval(() => { if (!document.hidden) updateCountdown(); }, 1000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) updateCountdown(); });

// ---------- 官方立绘切换 ----------
const portraitImage = document.getElementById("portrait-image");
const portraitStatus = document.getElementById("portrait-status");
const portraitButtons = Array.from(document.querySelectorAll("[data-portrait]"));
let activePortrait = 1;
function showPortrait(index) {
  if (![1,2,3].includes(index)) return;
  const src = `assets/portraits/madoka-${index}.webp`;
  activePortrait = index;
  portraitButtons.forEach(btn => {
    const selected = Number(btn.dataset.portrait) === index;
    btn.classList.toggle("is-active", selected);
    btn.setAttribute("aria-pressed", String(selected));
  });
  portraitImage.alt = `樋口円香官方立绘 0${index}`;
  if (portraitImage.getAttribute("src") === src && portraitImage.complete && portraitImage.naturalWidth > 0) {
    window.MadokaMotion?.clearPortrait();
    portraitImage.hidden = false;
    portraitStatus.hidden = true;
    return;
  }
  window.MadokaMotion?.holdPortrait(portraitImage);
  portraitImage.hidden = true;
  portraitStatus.hidden = false;
  portraitStatus.textContent = "官方立绘加载中…";
  if (portraitImage.getAttribute("src") === src && portraitImage.complete) portraitImage.removeAttribute("src");
  portraitImage.src = src;
}
portraitImage.addEventListener("load", () => {
  if (!portraitImage.getAttribute("src").endsWith(`madoka-${activePortrait}.webp`) || !portraitImage.naturalWidth) return;
  portraitImage.hidden = false;
  portraitStatus.hidden = true;
  window.MadokaMotion?.showPortrait(activePortrait);
});
portraitImage.addEventListener("error", () => {
  window.MadokaMotion?.clearPortrait();
  portraitImage.hidden = true;
  portraitStatus.hidden = false;
  portraitStatus.textContent = "官方立绘暂未加载，请查看官方角色页";
});
portraitButtons.forEach(btn => btn.addEventListener("click", () => showPortrait(Number(btn.dataset.portrait))));
if (portraitImage.complete && !portraitImage.naturalWidth) {
  portraitImage.hidden = true;
  portraitStatus.hidden = false;
  portraitStatus.textContent = "官方立绘暂未加载，请查看官方角色页";
}

// ---------- 角色档案插图放大 ----------
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbTitle = document.getElementById("lb-title");
const lbMeta = document.getElementById("lb-meta");
let lightboxTrigger = null;
let modalTrigger = null;

function syncBodyLock() {
  const anyOpen = !lightbox.hidden || !cardModal.hidden;
  document.body.style.overflow = anyOpen ? "hidden" : "";
  // Keep keyboard navigation inside the visible overlay, not behind it.
  [siteHeader, document.querySelector("main"), document.querySelector(".site-footer")].forEach((el) => {
    if (el) el.inert = anyOpen;
  });
}

document.querySelectorAll("[data-lightbox]").forEach((el) => {
  el.addEventListener("click", () => openLightbox(el));
});

function openLightbox(trigger) {
  const wasHidden = lightbox.hidden;
  if (wasHidden) lightboxTrigger = trigger || document.activeElement;
  const s = DOSSIER_IMAGE;
  lbImg.src = s.src;
  lbImg.alt = s.title;
  lbTitle.textContent = s.title;
  lbMeta.textContent = s.meta;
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
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

// ---------- noctchill 星图 ----------
const orbNodes = document.querySelectorAll(".orb-node");
const orbLines = document.querySelectorAll(".orb-lines [data-pair]");

function pickMember(key) {
  const m = MEMBERS[key];
  if (!m) return;
  orbNodes.forEach((n) => {
    n.classList.toggle("is-active", n.dataset.member === key);
    n.setAttribute("aria-pressed", String(n.dataset.member === key));
  });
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
    window.MadokaMotion?.connect(n, MEMBERS[key].hex);
  })
);
pickMember("madoka");

// ---------- 音乐作品 / 本机文件播放 ----------
const trackStack = document.getElementById("track-stack");
const discCover = document.getElementById("disc-cover");
const discCoverStatus = document.getElementById("disc-cover-status");
const coverSource = document.getElementById("np-cover-source");
const officialListen = document.getElementById("official-listen");
const localAudio = document.getElementById("local-audio");
const localAudioPicker = document.getElementById("local-audio-picker");
const localAudioFile = document.getElementById("local-audio-file");
const localAudioPanel = document.getElementById("local-audio-panel");
const localAudioName = document.getElementById("local-audio-name");
const localAudioClear = document.getElementById("local-audio-clear");
let localAudioUrl = null;
let trackIdx = 0;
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
window.addEventListener("pagehide", event => {
  if (!event.persisted && localAudioUrl) { URL.revokeObjectURL(localAudioUrl); localAudioUrl = null; }
});
localAudioFile.addEventListener("change", () => {
  const file = localAudioFile.files[0];
  if (!file) return;
  clearLocalAudio();
  if (!(file.type.startsWith("audio/") || /\.(mp3|m4a|aac|flac|wav|ogg|opus|webm)$/i.test(file.name))) { showToast("请选择音频文件"); return; }
  try { localAudioUrl = URL.createObjectURL(file); localAudio.src = localAudioUrl; localAudioName.textContent = file.name; localAudioPanel.hidden = false; }
  catch { clearLocalAudio(); showToast("无法读取本地音频"); }
});
for (const event of ["playing", "pause", "ended", "emptied", "waiting"]) {
  localAudio.addEventListener(event, () => {
    const playing = event === "playing";
    document.querySelector(".record").classList.toggle("spinning", playing);
    document.querySelector(".disc-stage")?.classList.toggle("is-playing", playing);
  });
}
localAudio.addEventListener("error", () => { if (localAudioUrl) { clearLocalAudio(); showToast("无法播放该音频格式"); } });
officialListen.addEventListener("click", () => localAudio.pause());
let expectedCover = "";
function updateDiscCover(track) {
  coverSource.href = track.coverSource;
  coverSource.setAttribute("aria-label", track.album + " · Lantis 官方发行信息");
  discCover.alt = track.album + " 官方专辑封面";
  expectedCover = track.cover;
  if (discCover.getAttribute("src") === track.cover && discCover.complete && discCover.naturalWidth > 0) {
    discCover.hidden = false; discCoverStatus.hidden = true; return;
  }
  discCover.hidden = true; discCoverStatus.textContent = "官方封面加载中…"; discCoverStatus.hidden = false;
  if (discCover.getAttribute("src") === track.cover && discCover.complete) discCover.removeAttribute("src");
  discCover.src = track.cover;
}
discCover.addEventListener("load", () => {
  if (discCover.getAttribute("src") === expectedCover && discCover.naturalWidth) { discCover.hidden = false; discCoverStatus.hidden = true; }
});
discCover.addEventListener("error", () => {
  if (discCover.getAttribute("src") === expectedCover) { discCover.hidden = true; discCoverStatus.hidden = false; discCoverStatus.textContent = "官方封面暂未加载"; }
});
function selectTrack(idx) {
  if (trackIdx !== idx && localAudioUrl) clearLocalAudio();
  trackIdx = idx;
  const t = TRACKS[idx];
  officialListen.href = t.listenUrl;
  officialListen.textContent = idx === 1 ? "▶ 正版专辑 · 第7曲 ↗" : "▶ 听正版歌曲 ↗";
  officialListen.setAttribute("aria-label", "前往正版音乐服务聆听《" + t.title + "》");
  for (const [id,value] of [["np-type",t.type],["np-date",t.date],["np-title",t.title],["np-album",t.album],["np-credits",t.credits],["np-note",t.note]]) {
    document.getElementById(id).textContent = value;
  }
  updateDiscCover(t);
  window.MadokaMotion?.tune(idx);
  trackStack.querySelectorAll(".track-btn").forEach((el,i) => {
    el.classList.toggle("is-active",i===idx);
    el.setAttribute("aria-pressed",String(i===idx));
  });
}
TRACKS.forEach((t,i) => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "track-btn";
  b.innerHTML = `<span class="mono num">${t.num}</span><span class="track-label"><span class="track-cover-thumb"><img alt="" width="48" height="48" decoding="async"></span><span class="track-label-text"><strong>${t.title}</strong><small>${t.date}</small></span></span><span class="mono track-badge">${t.type}</span>`;
  b.querySelector("img").src=t.cover;
  b.addEventListener("click", () => {
    const info = document.querySelector(".disc-info");
    if (matchMedia("(max-width: 900px)").matches && info.getBoundingClientRect().top < siteHeader.offsetHeight) {
      document.querySelector(".disc-card").scrollIntoView({block: "start"});
    }
    if (trackIdx === i) return;
    selectTrack(i);
    revealChange(info);
  });
  trackStack.appendChild(b);
});
selectTrack(0);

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
  [["archive-tab-all",CARDS.length],["archive-tab-p",p],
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

// All 52 card artworks are hosted locally under assets/cards/ (no external hotlinks).
function showCardImage(img, fallback, card, lazy = true) {
  const targetSrc = card.img;
  img.onload = () => {
    img.hidden = false;
    fallback.hidden = true;
    if (img === mdImg) window.MadokaMotion?.syncSpill();
  };
  img.onerror = () => { img.hidden = true; fallback.hidden = false; };
  img.hidden = false;
  fallback.hidden = true;
  img.alt = card.title + " " + labelRarity(card);
  img.width = 1136;
  img.height = 640;
  img.loading = lazy ? "lazy" : "eager";
  img.decoding = "async";
  if (img.getAttribute("src") === targetSrc && img.complete) {
    if (img.naturalWidth > 0) {
      if (img === mdImg) window.MadokaMotion?.syncSpill();
      return;
    }
    img.removeAttribute("src");
  }
  img.src = targetSrc;
}

let pendingModalTrigger = null;
function openModal(card, collection = visibleCards) {
  modalTrigger = pendingModalTrigger || document.activeElement;
  pendingModalTrigger = null;
  modalCards = [...collection];
  modalIndex = Math.max(0, modalCards.findIndex(c => c.id === card.id));
  if (!modalCards.length) { modalCards = [card]; modalIndex = 0; }
  cardModal.hidden = false;
  syncBodyLock();
  renderCardDetail();
  window.MadokaMotion?.enlarge(modalTrigger);
  document.getElementById("md-close").focus({ preventScroll: true });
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
  note.textContent = card.note || "";
  const wrap = document.getElementById("md-tags");
  wrap.replaceChildren(...[labelType(card), labelRarity(card), labelPool(card)].map(text => {
    const tag = document.createElement("span");
    tag.className = "md-tag";
    tag.textContent = text;
    return tag;
  }));
  document.querySelector(".card-detail-nav").hidden = modalCards.length < 2;
  document.getElementById("md-prev").disabled = modalCards.length < 2;
  document.getElementById("md-next").disabled = modalCards.length < 2;
  renderFavoriteButton(mdFavorite, card);
}

function stepCardDetail(offset) {
  if (modalCards.length < 2) return;
  modalIndex = (modalIndex + offset + modalCards.length) % modalCards.length;
  renderCardDetail();
  window.MadokaMotion?.flip(offset);
}

function closeModal() {
  if (cardModal.hidden) return;
  cardModal.hidden = true;
  window.MadokaMotion?.syncSpill();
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

const filterOptions = document.getElementById("filter-options");
const filterToggle = document.querySelector(".more-button");
const narrowFilters = matchMedia("(max-width: 700px)");
function setFilterPanel(open) {
  filterToggle.setAttribute("aria-expanded", String(open));
  filterOptions.hidden = !open;
}
function layoutFilters() {
  setFilterPanel(!narrowFilters.matches);
}
filterToggle.addEventListener("click", () => setFilterPanel(filterOptions.hidden));
narrowFilters.addEventListener("change", layoutFilters);
layoutFilters();

function renderArchive() {
  const changed = [archiveRarity, archivePool, archiveSort].filter(el => el.selectedIndex > 0).length;
  filterToggle.textContent = changed ? "筛选 · " + changed : "更多筛选";
  visibleCards = filterCards();
  archiveResult.textContent = `${visibleCards.length} / ${CARDS.length} 张卡`;
  archiveEmpty.hidden = visibleCards.length > 0;
  archiveGrid.hidden = !visibleCards.length;
  const nodes = visibleCards.map((card, index) => {
    const item = document.createElement("article");
    item.className = `arch-card arch-${card.rarity.split("_")[1].toLowerCase()}`;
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
    open.addEventListener("click", () => {
      pendingModalTrigger = open;
      openModal(card);
    });
    if (matchMedia("(any-hover: hover)").matches) {
      item.addEventListener("pointermove", event => {
        if (reducedMotion.matches || event.pointerType !== "mouse") return;
        const rect = item.getBoundingClientRect();
        const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
        item.classList.add("is-tilting");
        item.style.setProperty("--tilt-x", `${(0.5 - y) * 12}deg`);
        item.style.setProperty("--tilt-y", `${(x - 0.5) * 14}deg`);
        item.style.setProperty("--glint-x", `${x * 100}%`);
        item.style.setProperty("--glint-y", `${y * 100}%`);
      }, { passive: true });
      item.addEventListener("pointerleave", () => {
        item.classList.remove("is-tilting");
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
  window.MadokaMotion?.watchCards(nodes);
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

// Link the film and the five illustrated stories without altering archive filters.
const featured = CARDS.find(card => card.img.endsWith("/1050210010.jpg"));
const filmCardLink = document.getElementById("featured-card");
if (featured) filmCardLink.addEventListener("click", () => {
  pendingModalTrigger = filmCardLink;
  openModal(featured, [featured]);
});
else filmCardLink.hidden = true;

// Link chapter plates and inline card peeks without altering archive filters.
document.querySelectorAll("[data-story-card]").forEach(button => {
  const card = CARDS.find(item => item.id === button.dataset.storyCard);
  if (!card) { button.disabled = true; return; }
  const img = button.querySelector("img");
  const fallback = button.querySelector(".arch-image-fallback");
  if (img && fallback) showCardImage(img, fallback, card);
  button.addEventListener("click", () => {
    pendingModalTrigger = button;
    openModal(card, [card]);
  });
});

// ---------- 键盘快捷键 ----------
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!lightbox.hidden) closeLightbox();
    else if (!cardModal.hidden) closeModal();
    else if (!mobileMenu.hidden) {
      closeMobileMenu();
      menuBtn.focus({ preventScroll: true });
    }
  } else if (!cardModal.hidden && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
    e.preventDefault();
    stepCardDetail(e.key === "ArrowLeft" ? -1 : 1);
  } else if (e.key === "Tab") {
    const overlay = !lightbox.hidden ? lightbox : !cardModal.hidden ? cardModal : null;
    const focusables = overlay
      ? Array.from(overlay.querySelectorAll("button:not([disabled]), a[href]")).filter(el => !el.closest("[hidden]"))
      : [];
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
