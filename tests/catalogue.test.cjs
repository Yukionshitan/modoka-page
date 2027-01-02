const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const cards = vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, "..", "cards-data.js"), "utf8") + "\nCARDS;"
);
const counts = Object.fromEntries(
  ["P_UR", "P_SSR", "P_SR", "P_R", "S_SSR", "S_SR", "S_R"]
    .map(rarity => [rarity, cards.filter(card => card.rarity === rarity).length])
);

test("complete 2026-12-27 catalogue snapshot", () => {
  assert.equal(cards.length, 52);
  assert.deepEqual(counts, {P_UR: 1, P_SSR: 12, P_SR: 3, P_R: 1, S_SSR: 23, S_SR: 11, S_R: 1});
  assert.equal(new Set(cards.map(card => card.id)).size, cards.length);
});

test("every card has an exact source reference and a valid local image", () => {
  for (const card of cards) {
    assert.match(card.id, /^[0-9a-f-]{36}$/i);
    assert.ok(card.title.trim());
    assert.match(card.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(Number.isFinite(Date.parse(card.date)));
    assert.ok(card.pool);
    const detail = new URL(card.url);
    assert.equal(detail.origin, "https://shinycolors.moe");
    assert.equal(detail.pathname, card.rarity.startsWith("P_") ? "/pcardinfo" : "/scardinfo");
    assert.equal(detail.searchParams.get("uuid"), card.id);
    assert.match(card.img, /^assets\/cards\/\d+\.jpg$/);
    const bytes = fs.readFileSync(path.join(__dirname, "..", card.img));
    assert.ok(bytes.length > 5000 && bytes[0] === 0xff && bytes[1] === 0xd8, card.img);
  }
});

test("distinct cards with the same title remain separate", () => {
  const shirts = cards.filter(card => card.title === "【白いツバサ】");
  assert.equal(shirts.length, 2);
  assert.notEqual(shirts[0].id, shirts[1].id);
  assert.notEqual(shirts[0].rarity, shirts[1].rarity);
});
