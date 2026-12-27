const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const script = fs.readFileSync(path.join(__dirname, "..", "cover.js"), "utf8");

// Exercise the production playback policy without a browser or a network connection.
function mount({ reduced = false, saveData = false, blocked = false } = {}) {
  const elements = new Map();
  function element(id) {
    if (!elements.has(id)) {
      const node = Object.assign(new EventTarget(), {
        dataset: {}, hidden: false, style: { setProperty() {} }, classList: { add() {} },
        closest: element, querySelector: element,
        setAttribute(name, value) { this[name] = value; },
        hasAttribute(name) { return name in this; },
        fire(name) { this.dispatchEvent(new Event(name)); }
      });
      elements.set(id, node);
    }
    return elements.get(id);
  }
  const document = element("document");
  document.getElementById = element;
  const media = element("motion");
  media.matches = reduced;
  const movie = Object.assign(element("cover-film"), {
    duration: 17.17, currentTime: 0, paused: true,
    play() {
      if (blocked) {
        blocked = false;
        return Promise.reject(new Error("NotAllowedError"));
      }
      this.paused = false;
      this.fire("play");
      return Promise.resolve();
    },
    pause() {
      if (this.paused) return;
      this.paused = true;
      this.fire("pause");
    }
  });
  Object.defineProperty(movie, "ended", { get: () => movie.currentTime >= movie.duration });
  let show;
  vm.runInNewContext(script, {
    document, navigator: { connection: { saveData } }, matchMedia: () => media,
    IntersectionObserver: class {
      constructor(fn) { show = isIntersecting => fn([{ isIntersecting }]); }
      observe() {}
    },
    MutationObserver: class { observe() {} },
    requestAnimationFrame() {}, cancelAnimationFrame() {}
  });
  return { movie, show, document, element, media, play: () => element("film-play").fire("click") };
}

test("offscreen and hidden playback resumes only when the visitor has not paused", () => {
  const { movie, show, document, play } = mount();
  assert.ok(movie.paused);
  show(true);
  assert.ok(!movie.paused);
  show(false);
  assert.ok(movie.paused);
  document.hidden = true;
  show(true);
  assert.ok(movie.paused);
  document.hidden = false;
  document.fire("visibilitychange");
  assert.ok(!movie.paused);
  play();
  show(false);
  show(true);
  assert.ok(movie.paused);
});

test("motion and data preferences suppress automatic playback but allow an explicit start", () => {
  for (const options of [{ reduced: true }, { saveData: true }]) {
    const { movie, show, play, media } = mount(options);
    show(true);
    assert.ok(movie.paused);
    play();
    assert.ok(!movie.paused);
    media.matches = true;
    media.fire("change");
    assert.ok(movie.paused);
  }
});

test("an autoplay rejection leaves the manual play button working", async () => {
  const { movie, show, play } = mount({ blocked: true });
  show(true);
  await Promise.resolve();
  show(false);
  show(true);
  assert.ok(movie.paused);
  play();
  assert.ok(!movie.paused);
});

test("seeking follows the film, holds the last shot and replays from the beginning", () => {
  const { movie, show, element, play } = mount();
  show(true);
  const seek = element("film-seek");
  seek.valueAsNumber = 10.5;
  seek.fire("input");
  assert.equal(movie.currentTime, 10.5);
  assert.equal(element("hero").dataset.shot, "deep");
  movie.currentTime = movie.duration;
  movie.pause();
  movie.fire("ended");
  show(false);
  show(true);
  assert.equal(element("film-play").dataset.state, "replay");
  assert.equal(element("hero").dataset.shot, "reach");
  play();
  assert.equal(movie.currentTime, 0);
  assert.ok(!movie.paused);
});

test("a broken source leaves a poster and hides unusable controls", () => {
  const { movie, element } = mount();
  movie.error = new Error("unavailable");
  movie.fire("error");
  assert.ok(movie.hidden);
  assert.ok(element(".film-controls").hidden);
  assert.ok(!element("film-status").hidden);
});
