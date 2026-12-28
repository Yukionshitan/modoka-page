// Effects are progressive enhancements. Native links, audio, cards and the film own their state.
window.MadokaMotion = (() => {
  const $ = selector => document.querySelector(selector);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const main = $("main");
  const ease = "cubic-bezier(.2,.72,.18,1)";
  const active = new Map();

  function play(element, frames, duration, delay = 0) {
    if (!element || reduce.matches) return;
    active.get(element)?.cancel();
    const animation = element.animate(frames, { duration, delay, easing: ease, fill: "backwards" });
    active.set(element, animation);
    animation.finished.catch(() => {}).finally(() => {
      if (active.get(element) === animation) active.delete(element);
    });
    return animation;
  }

  function cut(target) {
    if (!target || reduce.matches) return;
    const label = target.querySelector(".section-index, .chapter-title .mono")?.textContent;
    const title = label?.split(" / ").pop().split(" · ").pop() || "MADOKA";
    $(".cut")?.remove();
    const layer = document.createElement("div");
    layer.className = "cut";
    const still = target.querySelector(".story-art-open img");
    const stillSrc = still && (still.currentSrc || still.getAttribute("src"));
    if (stillSrc) layer.style.setProperty("--cut-still", 'url("' + stillSrc + '")');
    layer.setAttribute("aria-hidden", "true");
    const name = document.createElement("span");
    name.textContent = title;
    if (title.length > 11) name.className = "long";
    layer.append(name);
    document.body.append(layer);
    layer.addEventListener("animationend", event => {
      if (event.target === layer) layer.remove();
    });
  }

  function onEnter(entries) {
    let order = 0;
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      const card = target.classList.contains("arch-card");
      const flag = card ? "dealt" : "is-visible";
      if (!isIntersecting || intersectionRatio < .1 || target.classList.contains(flag)) continue;
      if (card || target.classList.contains("pt-row")) {
        target.style.setProperty("--stagger", Math.min(order++, 5) * (card ? 75 : 48) + "ms");
      }
      if (target.classList.contains("story-art-open")) {
        const photo = target.querySelector("img");
        const src = photo && (photo.currentSrc || photo.getAttribute("src"));
        if (src) target.parentElement.style.setProperty("--still", 'url("' + src + '")');
      }
      target.classList.add(flag);
      if (target === disc && !vinyl.classList.contains("spinning")) eject();
    }
  }
  // An entrance transform can temporarily move its own target out of view.
  // Re-arm beyond its maximum travel, otherwise resting at the edge restarts it every frame.
  function revealGroup() {
    const enter = new IntersectionObserver(onEnter, { threshold: .1 });
    const exit = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) target.classList.remove("dealt", "is-visible");
      }
    }, { rootMargin: "240px 0px" });
    return nodes => {
      enter.disconnect();
      exit.disconnect();
      nodes.forEach(node => {
        enter.observe(node);
        exit.observe(node);
      });
    };
  }

  const watchCards = revealGroup();
  const watchSections = revealGroup();
  watchSections(document.querySelectorAll(`
    .reveal, .section-head, .chapter-title, .chapter-marker, .chapter-quote,
    .story-side-copy, .story-art-open, .portrait-stage, .art-frame-inner,
    .pt-row, .orbit-canvas, .disc-stage
  `));

  // Keep the last decoded image until the replacement has loaded, even on rapid switches.
  const stage = $(".portrait-stage");
  if (stage && matchMedia("(any-hover: hover)").matches) {
    stage.addEventListener("pointermove", event => {
      if (reduce.matches || event.pointerType !== "mouse") return;
      const bounds = stage.getBoundingClientRect();
      const px = ((event.clientX - bounds.left) / bounds.width - .5) * 18;
      const py = ((event.clientY - bounds.top) / bounds.height - .5) * 14;
      stage.style.setProperty("--px", px.toFixed(1) + "px");
      stage.style.setProperty("--py", py.toFixed(1) + "px");
    }, { passive: true });
    stage.addEventListener("pointerleave", () => {
      stage.style.removeProperty("--px");
      stage.style.removeProperty("--py");
    });
  }
  function clearPortrait() {
    stage.querySelector(".previous-look")?.remove();
  }
  function holdPortrait(img) {
    if (reduce.matches || img.hidden || !img.naturalWidth) return;
    active.get(img)?.cancel();
    clearPortrait();
    const outgoing = img.cloneNode();
    outgoing.removeAttribute("id");
    outgoing.className = "previous-look";
    outgoing.alt = "";
    img.after(outgoing);
  }
  function showPortrait(index) {
    stage.dataset.look = index;
    const outgoing = stage.querySelector(".previous-look");
    if (reduce.matches) return clearPortrait();
    // Complementary cuts prevent the two transparent poses from showing through one another.
    play($("#portrait-image"), [
      { clipPath: "polygon(0 0, 0 0, -30% 100%, 0 100%)" },
      { clipPath: "polygon(0 0, 130% 0, 100% 100%, 0 100%)" }
    ], 850);
    if (outgoing) {
      play(outgoing, [
        { clipPath: "polygon(0 0, 100% 0, 100% 100%, -30% 100%)" },
        { clipPath: "polygon(130% 0, 130% 0, 100% 100%, 100% 100%)" }
      ], 850).finished.catch(() => {}).finally(() => outgoing.remove());
    }
    play(stage.querySelector(".stage-dial"), [
      { rotate: "-65deg", scale: ".6", opacity: .1 }, { rotate: "0deg", scale: "1", opacity: 1 }
    ], 1000);
    play(stage.querySelector(".stage-type"), [
      { transform: "rotate(-12deg) translateX(-40%)", opacity: 0 }, { transform: "rotate(-12deg)", opacity: 1 }
    ], 900);
  }

  // Canvas scenes run only while visible. Static renders also work with reduced motion.
  const scenes = [];
  function scene(canvas, draw) {
    if (!canvas) return () => {};
    const context = canvas.getContext("2d");
    if (!context) return () => {};
    let visible = false, frame, last = 0, time = 0;
    let w = 0, h = 0;
    function update(now) {
      if (!reduce.matches && !document.hidden && !main.inert) {
        frame = requestAnimationFrame(update);
      }
      const dt = Math.max(0, Math.min(50, now - last));
      time += dt / 1000;
      last = now;
      context.clearRect(0, 0, w, h);
      draw(context, w, h, time);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden || !w || !h) return;
      last = performance.now();
      update(last);
    }
    new ResizeObserver(([{ contentRect }]) => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = contentRect.width;
      h = contentRect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      refresh();
    }).observe(canvas);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    }).observe(canvas);
    scenes.push(refresh);
    return refresh;
  }

  function refreshScenes() {
    scenes.forEach(refresh => refresh());
  }
  document.addEventListener("visibilitychange", refreshScenes);
  new MutationObserver(refreshScenes).observe(main, { attributes: true, attributeFilter: ["inert"] });
  new MutationObserver(refreshScenes).observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
  const heroEl = $("#hero");
  if (heroEl) new MutationObserver(refreshScenes).observe(heroEl, { attributes: true, attributeFilter: ["data-shot"] });
  reduce.addEventListener("change", () => {
    if (reduce.matches) {
      active.forEach(animation => animation.cancel());
      $(".cut")?.remove();
      clearPortrait();
    }
    refreshScenes();
  });

  // Hero underwater sunlight caustics and floating bokeh motes tuned to the current video shot.
  const hero = $("#hero");
  const causticsCanvas = $(".cover-caustics");
  const shotPalettes = {
    surface: { primary: [86, 206, 232], accent: [190, 30, 62] },
    blink:   { primary: [120, 178, 236], accent: [190, 30, 62] },
    deep:    { primary: [72, 214, 240], accent: [110, 140, 245] },
    gaze:    { primary: [236, 138, 166], accent: [190, 30, 62] },
    reach:   { primary: [255, 198, 178], accent: [222, 62, 102] }
  };
  const motes = Array.from({ length: 42 }, (_, idx) => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.4 + Math.random() * 4.4,
    speed: 6 + Math.random() * 14,
    drift: 10 + Math.random() * 24,
    phase: Math.random() * Math.PI * 2,
    prism: idx % 5 === 0
  }));
  let heroMouseX = 0, heroMouseY = 0, heroPanX = 0, heroPanY = 0;
  if (hero && matchMedia("(any-hover: hover)").matches) {
    hero.addEventListener("pointermove", event => {
      if (reduce.matches || event.pointerType !== "mouse") return;
      const bounds = hero.getBoundingClientRect();
      heroMouseX = ((event.clientX - bounds.left) / bounds.width - .5) * 28;
      heroMouseY = ((event.clientY - bounds.top) / bounds.height - .5) * 22;
    }, { passive: true });
    hero.addEventListener("pointerleave", () => { heroMouseX = heroMouseY = 0; });
  }
  scene(causticsCanvas, (ctx, w, h, time) => {
    const fixed = reduce.matches;
    const t = fixed ? 0 : time;
    heroPanX += (heroMouseX - heroPanX) * .06;
    heroPanY += (heroMouseY - heroPanY) * .06;
    const dx = fixed ? 0 : heroPanX;
    const dy = fixed ? 0 : heroPanY;
    const night = document.body.dataset.theme === "night";
    const pal = shotPalettes[hero?.dataset.shot] || shotPalettes.surface;
    const [pr, pg, pb] = pal.primary;
    const [ar, ag, ab] = pal.accent;
    ctx.save();
    // Subtle slanting underwater light shafts on the right film region.
    if (w > 640) {
      for (let i = 0; i < 4; i++) {
        const x = w * (.32 + i * .17) + Math.sin(t * .42 + i * 1.7) * 34 + dx * .5;
        const grad = ctx.createLinearGradient(x, 0, x - 120, h);
        const alpha = (night ? .11 : .14) * (.7 + .3 * Math.sin(t * .7 + i));
        grad.addColorStop(0, `rgba(${pr},${pg},${pb},${alpha})`);
        grad.addColorStop(.55, `rgba(255,255,255,${alpha * .55})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(x - 28, 0);
        ctx.lineTo(x + 42, 0);
        ctx.lineTo(x - 65, h);
        ctx.lineTo(x - 155, h);
        ctx.closePath();
        ctx.fill();
      }
    }
    const count = w < 700 ? 18 : motes.length;
    for (let i = 0; i < count; i++) {
      const m = motes[i];
      const px = ((m.x * w + Math.sin(t * .55 + m.phase) * m.drift + dx * (m.r * .25)) % (w + 40) + (w + 40)) % (w + 40) - 20;
      const py = ((m.y * h - t * m.speed + dy * (m.r * .2)) % (h + 40) + (h + 40)) % (h + 40) - 20;
      const glow = .45 + .55 * Math.sin(t * 1.9 + m.phase);
      const r = m.r * (.88 + .24 * glow);
      const alpha = (night ? .46 : .34) * glow;
      ctx.beginPath();
      const radial = ctx.createRadialGradient(px, py, 0, px, py, r * 2.4);
      if (m.prism) {
        radial.addColorStop(0, `rgba(255,255,255,${alpha * 1.15})`);
        radial.addColorStop(.45, `rgba(${ar},${ag},${ab},${alpha * .7})`);
        radial.addColorStop(1, `rgba(${ar},${ag},${ab},0)`);
      } else {
        radial.addColorStop(0, `rgba(255,255,255,${alpha})`);
        radial.addColorStop(.45, `rgba(${pr},${pg},${pb},${alpha * .65})`);
        radial.addColorStop(1, `rgba(${pr},${pg},${pb},0)`);
      }
      ctx.fillStyle = radial;
      ctx.arc(px, py, r * 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });

  // noctchill: two overlapping tides, drifting points, shooting stars, perspective shift and dual shockwave.
  const unit = $("#unit");
  const sky = $(".tide");
  const stars = Array.from({ length: 380 }, () => ({
    x: Math.random(), y: Math.random(), depth: .25 + Math.random() * .75, phase: Math.random() * Math.PI * 2
  }));
  const meteors = [
    { period: 6.4, offset: 1.2, sx: .86, sy: .08, vx: -.28, vy: .16 },
    { period: 9.1, offset: 5.5, sx: .62, sy: .04, vx: -.24, vy: .19 }
  ];
  let pointerX = 0, pointerY = 0, panX = 0, panY = 0, pulse, tint = "#be1e3e";
  unit.addEventListener("pointermove", event => {
    if (reduce.matches || event.pointerType !== "mouse") return;
    const bounds = unit.getBoundingClientRect();
    pointerX = ((event.clientX - bounds.left) / bounds.width - .5) * 58;
    pointerY = ((event.clientY - bounds.top) / bounds.height - .5) * 62;
  }, { passive: true });
  unit.addEventListener("pointerleave", () => { pointerX = pointerY = 0; });

  function drawSky(ctx, w, h, time) {
    const fixed = reduce.matches;
    const t = fixed ? 0 : time;
    panX += (pointerX - panX) * .07;
    panY += (pointerY - panY) * .07;
    const dx = fixed ? 0 : panX, dy = fixed ? 0 : panY;
    const age = pulse && !fixed ? (performance.now() - pulse.start) / 1350 : 1;
    ctx.save();
    const narrow = w < 720;
    const band = narrow ? .29 : .52;
    // Layered Béziers keep the horizon fluid even on high-density screens.
    for (let layer = 0; layer < 2; layer++) {
      const color = ctx.createLinearGradient(0, 0, w, 0);
      color.addColorStop(0, layer ? "#45c2ff" : "#f6eeff");
      color.addColorStop(.28, layer ? "#6afff5" : "#b2c7ff");
      color.addColorStop(.57, layer ? "#959bff66" : "#78dafe66");
      color.addColorStop(.79, "#a092ff35");
      color.addColorStop(1, layer ? "#fea0bc" : "#88c9ff");
      ctx.strokeStyle = color;
      ctx.lineWidth = .85;
      for (let i = 0; i < 26; i++) {
        const p = i / 25;
        const phase = t * .82 + p * 1.65 + layer * 3;
        const y = h * band + dy + (p - .5) * 85;
        ctx.globalAlpha = .062 + .19 * p ** 4;
        ctx.beginPath();
        ctx.moveTo(-10, y + Math.sin(phase) * 75);
        ctx.bezierCurveTo(.15 * w + dx, y - 230 * Math.cos(phase), .31 * w, y + 214 * Math.sin(phase), .53 * w, y + 78 * Math.cos(phase));
        ctx.bezierCurveTo(.75 * w, y - 84 * Math.sin(phase), .79 * w + dx, y + 193 * Math.cos(phase), w + 10, y - 35);
        ctx.stroke();
      }
    }
    for (let i = 0; i < (narrow ? 175 : stars.length); i++) {
      const { x, y, depth, phase } = stars[i];
      const px = x * w + (dx + Math.sin(t * .45 + phase) * 21) * depth;
      const py = ((y * h - t * depth * 15) % h + h) % h + dy * depth;
      const twinkle = .6 + .4 * Math.sin(t * 2 + phase);
      ctx.globalAlpha = depth * twinkle;
      ctx.fillStyle = depth > .8 ? "#fff" : "#aeefff";
      const r = depth * 1.9;
      ctx.fillRect(px - r / 2, py - r / 2, r, r);
      if (depth > .925) {
        ctx.fillRect(px - 4 * twinkle, py, 8 * twinkle, .8);
        ctx.fillRect(px, py - 6 * twinkle, .8, 12 * twinkle);
      }
    }
    if (!fixed) {
      for (const m of meteors) {
        const cycle = (t + m.offset) % m.period;
        if (cycle > .95) continue;
        const p = cycle / .95;
        const headX = (m.sx + m.vx * p) * w + dx * .4;
        const headY = (m.sy + m.vy * p) * h + dy * .4;
        const tailX = headX - m.vx * w * .22;
        const tailY = headY - m.vy * h * .22;
        const grad = ctx.createLinearGradient(headX, headY, tailX, tailY);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(.35, tint);
        grad.addColorStop(1, "transparent");
        ctx.globalAlpha = Math.sin(p * Math.PI) * .88;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(headX, headY);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }
    }
    if (age < 1) {
      const reach = 1 - (1 - age) ** 3;
      const innerReach = 1 - (1 - Math.min(1, age * 1.25)) ** 3;
      ctx.translate(pulse.x * w, pulse.y * h);
      ctx.globalAlpha = (1 - age) ** 2;
      ctx.strokeStyle = tint;
      ctx.fillStyle = "#fff";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, reach * 265, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = (1 - age) ** 2.4 * .72;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(0, 0, innerReach * 155, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = (1 - age) ** 1.8;
      for (let i = 0; i < 64; i++) {
        const radius = (84 + stars[i].depth * 290) * reach;
        ctx.rotate(2.4);
        ctx.fillStyle = i % 3 === 0 ? tint : "#fff";
        ctx.fillRect(radius, 0, 2 + 26 * (1 - reach), 1.6);
      }
    }
    ctx.restore();
  }
  scene(sky, drawSky);

  function connect(node, color, initial = false) {
    tint = color;
    unit.style.setProperty("--mc-active", color);
    const links = $(".orb-lines");
    links.querySelectorAll(".signal").forEach(el => el.remove());
    let order = 0;
    for (const line of links.querySelectorAll("[data-pair]")) {
      if (!line.dataset.pair.split("-").includes(node.dataset.member)) continue;
      const signal = line.cloneNode();
      const reverse = line.dataset.pair.endsWith(node.dataset.member);
      if (reverse) {
        for (const axis of ["x", "y"]) {
          signal.setAttribute(axis + "1", line.getAttribute(axis + "2"));
          signal.setAttribute(axis + "2", line.getAttribute(axis + "1"));
        }
      }
      signal.removeAttribute("data-pair");
      signal.setAttribute("class", "signal");
      signal.setAttribute("pathLength", "100");
      signal.style.setProperty("--delay", order++ * 135 + "ms");
      links.append(signal);
    }
    if (initial || reduce.matches) return;
    const dot = node.querySelector(".orb-dot").getBoundingClientRect();
    const box = unit.getBoundingClientRect();
    pulse = { start: performance.now(), x: (dot.left + dot.width / 2 - box.left) / box.width,
      y: (dot.top + dot.height / 2 - box.top) / box.height };
    play($(".orb-dash"), [{ rotate: "-48deg" }, { rotate: "0deg" }], 1300);
    play($("#m-bar"), [
      { transformOrigin: "50% 0%", transform: "scaleY(0)", opacity: .3 },
      { transformOrigin: "50% 0%", transform: "scaleY(1)", opacity: 1 }
    ], 580);
    unit.querySelectorAll(".panel-top, .m-header, .m-desc, .m-note-box").forEach((el, i) => {
      play(el, [{ opacity: 0, transform: "translateX(44px)" }, { opacity: 1, transform: "none" }], 660, i * 62);
    });
  }
  connect($(".orb-node.is-active"), tint, true);

  // A decorative dual-layer radial score. The record itself spins only during local playback.
  const disc = $(".disc-stage");
  const vinyl = $(".record");
  const hues = ["#ce365b", "#af5497", "#21a5cf", "#4c81dd", "#7561be", "#28889c"];
  let song = 0, changed = 0;
  const refreshDisc = scene($(".grooves"), (ctx, w, h, time) => {
    ctx.save();
    ctx.translate(w / 2, h / 2);
    const playing = vinyl.classList.contains("spinning");
    const t = reduce.matches ? 0 : time * (playing ? 4.8 : 1.35);
    const boost = reduce.matches ? 0 : Math.max(0, 1 - (performance.now() - changed) / 1400);
    const accent = hues[song];
    // Subtle pulsing acoustic halo ring around vinyl.
    ctx.beginPath();
    ctx.strokeStyle = accent;
    ctx.globalAlpha = playing ? .28 + .12 * Math.sin(t * 2.2) : .14;
    ctx.lineWidth = Math.max(1, w * .0025);
    ctx.arc(0, 0, w * (.335 + (playing ? .008 * Math.sin(t * 1.8) : 0)), 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = accent;
    ctx.lineWidth = Math.max(1.25, w * .0038);
    ctx.lineCap = "round";
    for (let i = 0; i < 168; i++) {
      const a = Math.PI * 2 * i / 168;
      const wave = Math.sin(6 * a + t + song) + Math.sin(9 * a - t * 1.57);
      const size = (.008 + .023 * Math.abs(wave) + .012 * Math.sin(i * 49) ** 2) * (1 + boost + (playing ? .48 : 0));
      ctx.globalAlpha = .44 + .34 * Math.cos(a * 4 + t);
      ctx.rotate(Math.PI * 2 / 168);
      ctx.beginPath();
      ctx.moveTo(w * .343, 0);
      ctx.lineTo(w * (.343 + size), 0);
      ctx.stroke();
      if (i % 7 === 0) {
        ctx.fillStyle = accent;
        ctx.globalAlpha = (.25 + .35 * Math.abs(Math.sin(t + i))) * (playing ? 1.2 : .75);
        const dotR = w * (.372 + size * 1.25);
        ctx.fillRect(dotR, -.9, 1.8, 1.8);
      }
    }
    ctx.restore();
  });
  function eject() {
    play(vinyl, [{ translate: "0", rotate: "-120deg" }, { translate: "44%", rotate: "0deg" }], 1080);
    play($(".disc-sleeve"), [
      { transform: "perspective(850px) translateX(-16%) rotateY(-53deg) rotateZ(-8deg)", opacity: .35 },
      { transform: "none", opacity: 1 }
    ], 820);
  }
  function tune(index) {
    song = index;
    disc.style.setProperty("--tint", hues[index]);
    changed = performance.now();
    refreshDisc();
    if (disc.classList.contains("is-visible")) eject();
  }

  // Expand from the actual on-screen thumbnail. No duplicate full-size card images.
  const modal = $(".modal-box");
  const detail = $(".card-detail-image");
  const detailBody = $(".card-detail-body");
  const modalMask = $("#card-modal");
  const image = $("#md-img");
  function syncSpill() {
    if (!modalMask.hidden && image.complete && image.naturalWidth > 0 && image.src) {
      modalMask.style.setProperty("--spill", 'url("' + image.src + '")');
    } else {
      modalMask.style.removeProperty("--spill");
    }
  }
  image.addEventListener("load", syncSpill);
  image.addEventListener("error", () => modalMask.style.removeProperty("--spill"));
  function enlarge(trigger) {
    active.get(modal)?.cancel();
    active.get(detail)?.cancel();
    modal.scrollTop = 0;
    syncSpill();
    if (reduce.matches) return;
    const source = trigger?.querySelector(".arch-visual") || trigger?.closest(".story-art-open");
    const start = source?.getBoundingClientRect();
    const end = detail.getBoundingClientRect();
    const scale = start ? Math.min(1, start.width / end.width) : .88;
    const x = start ? start.left - end.left : end.width * .06;
    const y = start ? start.top - end.top : 48;
    play(modal, [
      { opacity: .55, transformOrigin: "0 0", transform: `translate(${x}px,${y}px) scale(${scale})` },
      { opacity: 1, transformOrigin: "0 0", transform: "none" }
    ], 560);
  }
  function flip(direction) {
    syncSpill();
    play(detail, [
      { opacity: .15, transform: `perspective(1200px) translateX(${direction * 27}%) rotateY(${direction * 42}deg)` },
      { opacity: 1, transform: "none" }
    ], 590);
    play(detailBody, [
      { opacity: .25, transform: `translateX(${direction * 18}px)` },
      { opacity: 1, transform: "none" }
    ], 420);
  }

  function spark(element, color = "#fe3968", size = 148) {
    if (!element || reduce.matches) return;
    const rect = element.getBoundingClientRect();
    play(element, [{ scale: ".78" }, { scale: "1.18" }, { scale: "1" }], 440);
    const burst = document.createElement("span");
    burst.setAttribute("aria-hidden", "true");
    burst.className = "spark-burst";
    burst.style.setProperty("--burst-color", color);
    burst.style.setProperty("--burst-size", size + "px");
    burst.style.left = rect.left + rect.width / 2 + "px";
    burst.style.top = rect.top + rect.height / 2 + "px";
    document.body.append(burst);
    play(burst, [
      { transform: "scale(.15) rotate(-18deg)", opacity: 0 },
      { transform: "scale(.74) rotate(8deg)", opacity: 1, offset: .3 },
      { transform: "scale(1.18) rotate(24deg)", opacity: 0 }
    ], 820).finished.catch(() => {}).finally(() => burst.remove());
  }

  document.addEventListener("click", event => {
    const button = event.target.closest(".arch-favorite, #md-favorite");
    if (!button || reduce.matches || button.getAttribute("aria-pressed") !== "true") return;
    spark(button, "#fe3968", 148);
  });

  return { cut, holdPortrait, showPortrait, clearPortrait, connect, tune, watchCards, enlarge, flip, spark, play, syncSpill };
})();
