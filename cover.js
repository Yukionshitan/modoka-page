// One playback surface for the cover and the unmasked fullscreen film.
(() => {
  const cover = document.getElementById("hero");
  const video = document.getElementById("cover-film");
  const main = cover.closest("main");
  const controls = cover.querySelector(".film-controls");
  const toggle = document.getElementById("film-play");
  const seek = document.getElementById("film-seek");
  const elapsed = document.getElementById("film-elapsed");
  const length = document.getElementById("film-length");
  const expand = document.getElementById("film-expand");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let wantsPlay = !reduced.matches && !navigator.connection?.saveData;
  let visible = false;
  let frame = 0;
  let attempt = 0;
  let lastTime = -1;

  function timestamp(seconds) {
    const safe = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
  }

  // Follow media time, including manual seeks and buffering, rather than a page timer.
  function showTime() {
    const t = Number.isFinite(video.currentTime) ? video.currentTime : 0;
    if (t === lastTime) return;
    lastTime = t;
    if (Number.isFinite(video.duration) && video.duration > 0) {
      const pct = Math.max(0, Math.min(100, (100 * t) / video.duration));
      seek.value = t;
      seek.style.setProperty("--played", pct + "%");
    }
    const value = timestamp(t);
    if (elapsed.textContent !== value || !seek.hasAttribute("aria-valuetext")) {
      elapsed.textContent = value;
      seek.setAttribute("aria-valuetext", value + " / " + length.textContent);
    }
    // The shot widens at 9.7 s and her hand enters the final composition at 14.7 s.
    const shot = t < 6.9 ? "surface" : t < 9.7 ? "blink" : t < 11.9 ? "deep" : t < 14.7 ? "gaze" : "reach";
    if (cover.dataset.shot !== shot) cover.dataset.shot = shot;
  }

  function tick() {
    showTime();
    if (!video.paused && !video.ended) frame = requestAnimationFrame(tick);
  }

  function showState() {
    const state = video.ended ? "replay" : video.paused ? "play" : "pause";
    const labels = { play: "播放卡面动画", pause: "暂停卡面动画", replay: "重播卡面动画" };
    toggle.dataset.state = state;
    toggle.title = labels[state];
    toggle.setAttribute("aria-label", labels[state]);
    cancelAnimationFrame(frame);
    tick();
  }

  function canWatch() {
    const fullscreen = document.fullscreenElement === video || video.webkitDisplayingFullscreen;
    return !document.hidden && !main.inert && (visible || fullscreen);
  }

  function reconcile() {
    const id = ++attempt;
    if (!wantsPlay || !canWatch()) {
      video.pause();
      return;
    }
    if (!video.paused || video.ended || video.error) return;
    video.play().catch(() => {
      if (attempt !== id) return;
      // Autoplay can be blocked even for a silent, inline movie.
      wantsPlay = false;
      showState();
    });
  }

  function togglePlay() {
    wantsPlay = video.paused || video.ended;
    if (video.ended) video.currentTime = 0;
    reconcile();
  }

  toggle.addEventListener("click", togglePlay);
  seek.addEventListener("input", () => {
    video.currentTime = seek.valueAsNumber;
    showTime();
  });
  function metadata() {
    if (!Number.isFinite(video.duration) || video.duration <= 0) return;
    seek.max = video.duration;
    seek.disabled = false;
    length.textContent = timestamp(video.duration);
    lastTime = -1;
    showTime();
  }
  video.addEventListener("loadedmetadata", metadata);
  video.addEventListener("seeked", showState);
  video.addEventListener("timeupdate", showTime);
  for (const event of ["play", "pause", "ended"]) video.addEventListener(event, showState);
  video.addEventListener("ended", () => { wantsPlay = false; });
  video.addEventListener("play", () => {
    if (!video.paused) wantsPlay = true;
  });
  video.addEventListener("pause", () => {
    if (canWatch() && video.paused) wantsPlay = false;
  });

  function sourceUrl() {
    const mp4 = video.querySelector?.('source[type="video/mp4"]');
    return video.currentSrc || mp4?.getAttribute?.("src") || video.src || "assets/hero-movie.mp4";
  }

  // Use the native player here so the whole source frame is visible, including on iOS.
  expand.addEventListener("click", async () => {
    try {
      if (video.requestFullscreen && document.fullscreenEnabled) {
        await video.requestFullscreen();
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      } else {
        window.open(sourceUrl(), "_blank", "noopener");
      }
    } catch {
      expand.replaceWith(Object.assign(document.createElement("a"), {
        textContent: "打开原片 ↗", href: sourceUrl(), target: "_blank", rel: "noopener"
      }));
    }
  });
  document.addEventListener("fullscreenchange", () => {
    video.controls = document.fullscreenElement === video;
    reconcile();
  });
  video.addEventListener("webkitendfullscreen", reconcile);

  function fallback() {
    wantsPlay = false;
    cancelAnimationFrame(frame);
    controls.hidden = true;
    video.hidden = true;
    cover.classList.add("film-failed");
    document.getElementById("film-status").hidden = false;
  }

  if (video.error) return fallback();
  video.addEventListener("error", fallback);
  const lastSource = video.querySelector?.("source:last-of-type");
  if (lastSource && lastSource !== video) lastSource.addEventListener("error", fallback);
  controls.hidden = false;
  metadata();
  showState();
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    reconcile();
  }).observe(video);
  new MutationObserver(reconcile).observe(main, { attributes: true, attributeFilter: ["inert"] });
  document.addEventListener("visibilitychange", reconcile);
  reduced.addEventListener("change", () => {
    if (reduced.matches) {
      wantsPlay = false;
      reconcile();
    }
  });
})();
