// Optional browser checks. Uses Playwright and Chrome, with no web server or external images.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const path = require("node:path");
const { chromium } = require("playwright");

const url = pathToFileURL(path.resolve(__dirname, "..", "index.html")).href;

for (const width of [390, 1440]) {
  test(`motion and reduced motion at ${width}px`, async t => {
    const browser = await chromium.launch({ channel: "chrome" });
    t.after(() => browser.close());
    const page = await browser.newPage({
      viewport: { width, height: 844 },
      isMobile: width < 700,
      hasTouch: width < 700,
      reducedMotion: "no-preference"
    });
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route(/^https?:/, route => route.abort());
    await page.goto(url, { waitUntil: "domcontentloaded" });
    const go = selector => page.locator(selector).first().evaluate(el =>
      el.scrollIntoView({ block: "center", behavior: "instant" }));
    const present = selector => page.locator(selector).first().waitFor({ state: "attached" });
    const absent = selector => page.locator(selector).waitFor({ state: "detached" });

    // Fast clicks can interrupt a pending load or an in-flight diagonal wipe.
    await go(".portrait-stage");
    for (const look of [2, 3, 1, 3]) {
      await page.locator(`[data-portrait="${look}"]`).click();
    }
    await present('#portrait-image[src$="madoka-3.webp"]:not([hidden])');
    await absent(".previous-look");

    await go("#chapter-wing .story-art-open");
    await present("#chapter-wing .story-art-open.is-visible");
    await go(".orbit-canvas");
    await absent("#chapter-wing .story-art-open.is-visible");
    for (const member of ["toru", "koito", "hinana", "madoka"]) {
      const node = page.locator(`[data-member="${member}"]`);
      await node.click();
      assert.equal(await node.getAttribute("aria-pressed"), "true");
      const signals = await page.locator(".signal").evaluateAll(lines =>
        lines.map(line => [line.x1.baseVal.value, line.y1.baseVal.value]));
      const origin = await node.evaluate(el => [
        parseFloat(el.style.getPropertyValue("--x")) * 4.6,
        parseFloat(el.style.getPropertyValue("--y")) * 3.6
      ]);
      assert.equal(signals.length, 3);
      assert.ok(signals.every(([x, y]) => Math.hypot(x - origin[0], y - origin[1]) < 1));
    }
    await go("#chapter-wing .story-art-open");
    await present("#chapter-wing .story-art-open.is-visible");

    // Filtering replaces the grid, so freshly created items need to be observed too.
    assert.equal(await page.locator(".arch-card.dealt").count(), 0);
    // Stop just over the entrance threshold. The animated card moves below the fold
    // temporarily, but the observer must not remove and then re-apply its class.
    const first = page.locator(".arch-card").first();
    await first.evaluate(el => {
      const rect = el.getBoundingClientRect();
      scrollBy({ top: rect.top - innerHeight + rect.height * .12, behavior: "instant" });
    });
    await present(".arch-card.dealt");
    await first.evaluate(async el => {
      const deal = el.getAnimations().find(animation => animation.animationName === "deal");
      if (!deal) throw new Error("Missing archive entrance");
      await deal.finished;
    });
    await go(".arch-card");
    assert.ok(await page.locator(".arch-card.dealt").count() < 52);
    await page.locator("#archive-query").fill("Merry");
    await present(".arch-card.dealt:only-child");
    await page.locator(".arch-open").click();
    await page.locator("#md-favorite").click();
    await present(".spark-burst");
    await page.keyboard.press("Escape");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await absent(".spark-burst");
    await go(".orbit-canvas");
    await page.locator('[data-member="toru"]').click();
    assert.match(await page.locator("#m-jp").innerText(), /透/);
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
    assert.equal(await page.evaluate(() => document.body.scrollWidth), width);
    assert.deepEqual(errors, []);
  });
}
