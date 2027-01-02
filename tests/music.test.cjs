const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const script = fs.readFileSync(path.join(__dirname,'..','script.js'),'utf8');
const html = fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const tracks = vm.runInNewContext(script.match(/const TRACKS = (\[[\s\S]*?\]);\s*\/\/ ---------- Toast/)[1]);
const official = {
  '夢見鳥':'LACA-15861', 'ダミーガール':'LACA-25301',
  'いつだって僕らは':'LACM-24005', 'あの花のように':'LACM-24005',
  'アスファルトを鳴らして':'LACM-24257', 'Catch the Breeze':'LACM-24257'
};
test('all six tracks map to their correct official Lantis release jacket', () => {
  assert.equal(tracks.length,6);
  assert.equal(new Set(tracks.map(t=>t.cover)).size,4);
  for (const t of tracks) {
    const code=official[t.title];
    assert.ok(code,t.title);
    assert.equal(t.cover,'assets/covers/'+code+'.jpg');
    const bytes=fs.readFileSync(path.join(__dirname,'..', t.cover));
    assert.ok(bytes.length>1000 && bytes[0]===0xff && bytes[1]===0xd8);
    assert.ok(t.cover.endsWith('/'+code+'.jpg'),t.title);
    assert.equal(t.coverSource,'https://shinycolors.lantis.jp/releaseinfo/'+code.toLowerCase()+'/');
  }
});
test('the only video is the silent card film under 2MB with WebM and MP4 sources', () => {
  const films=html.match(/<video\b[\s\S]*?<\/video>/g)||[];
  assert.equal(films.length,1);
  assert.match(films[0], /id="cover-film"/);
  assert.match(films[0], /\bmuted\b/);
  assert.match(films[0], /\bplaysinline\b/);
  assert.doesNotMatch(films[0], /\b(?:autoplay|loop)\b/);
  const poster = films[0].match(/poster="([^"]+)"/)[1];
  assert.ok(poster.startsWith("assets/"));
  assert.ok(fs.statSync(path.join(__dirname, "..", poster)).size > 0);
  const sources = [...films[0].matchAll(/<source\s+src="([^"]+)"\s+type="([^"]+)"/g)];
  assert.deepEqual(sources.map(s => [s[1], s[2]]), [
    ["assets/hero-movie.webm", "video/webm"],
    ["assets/hero-movie.mp4", "video/mp4"]
  ]);
  for (const [asset] of sources.map(s => [s[1]])) {
    const size = fs.statSync(path.join(__dirname, "..", asset)).size;
    assert.ok(size > 0 && size < 2 * 1024 * 1024, `${asset} size=${size}`);
  }
  assert.match(html,/src="cover\.js/);
  assert.equal((html.match(/aria-controls="cover-film"/g)||[]).length,3);
  assert.doesNotMatch(script,/\b(?:AudioContext|playChime|playDroplet)\b/);
  assert.match(html,/id="lightbox"/);
  assert.doesNotMatch(html,/id="stills-grid"|href="#gallery"/);
  assert.match(html,/id="official-listen"/);
  assert.match(html,/id="local-audio"/);
});
test('character description and relationships are the primary content', () => {
  const intro = html.indexOf('id="about-madoka"');
  const stats = html.indexOf('class="profile-layout"');
  const unit = html.indexOf('id="unit"');
  const archive = html.indexOf('id="archive"');
  assert.ok(intro >= 0 && stats > intro);
  const journey = html.indexOf('id="journey"');
  assert.ok(intro < journey && journey < unit && unit < stats && archive > stats);
  assert.equal((html.match(/data-portrait="[123]"/g) || []).length, 3);
  assert.match(html, /https:\/\/shinycolors\.idolmaster-official\.jp\/idol\/noctchill\/madoka\//);
  assert.match(html, /https:\/\/shinycolors-anime2nd\.idolmaster-official\.jp\/character\/madoka\//);
});

test('new five-chapter narrative, hero copy, fixed SCTranslationData link, and no legacy residue', () => {
  assert.match(html, /她扔掉了什么，又捡回了什么？/);
  assert.match(html, /才不是忘掉的东西，是我自己扔掉的。/);
  assert.doesNotMatch(html, /信任不是理所当然|歌唱是自我的表达|从一次试探开始|<h4>发生了什么<\/h4>|id="story-library"|id="chapter-wing"|id="chapter-grad"|id="story-toggle-all"/);
  assert.equal((html.match(/class="story-chapter"/g)||[]).length, 5);
  for (const title of ['第一章 · 看见美丽','第二章 · 把愿望锁进箱子','第三章 · 讨厌即想成为','第四章 · 扔掉与捡回','第五章 · 日常的呼吸']) {
    assert.ok(html.includes(title), title);
  }
  const stayMatches = html.match(/留在舞台上，是她自己的选择/g) || [];
  assert.equal(stayMatches.length, 1);
  const ch4Start = html.indexOf('id="chapter-4"');
  const ch5Start = html.indexOf('id="chapter-5"');
  assert.ok(html.slice(ch4Start, ch5Start).includes('留在舞台上，是她自己的选择。'));
  const journey=html.slice(html.indexOf('id="journey"'),html.indexOf('id="unit"'));
  assert.doesNotMatch(journey,/href="https?:/);
  assert.match(html, /SCTranslationData\/tree\/master\/data\/story\/%E6%A8%8B%E5%8F%A3%E5%86%86%E9%A6%99/);
  assert.doesNotMatch(html, /%E6%A8%8B%E5%8F%A3%E5%86%A6%E9%A6%99/);
  assert.match(html, /域名 modoka\.me 为站长有意拼写/);
});

test('archive is the final section; deleted UI has no dangling scripts or links', () => {
  const main=html.match(/<main>[\s\S]*?<\/main>/)[0];
  const sections=[...main.matchAll(/<section\b[^>]*id="([^"]+)"/g)].map(x=>x[1]);
  assert.equal(sections.at(-1),'archive');
  assert.doesNotMatch(html,/id="(?:quotes|terminal|gallery)"|href="#(?:quotes|terminal|gallery)"/);
  assert.doesNotMatch(script,/\b(?:QUOTES|MR_ITEMS|PROMPTS|renderQuote|termPrompts|STILLS|stillsGrid|lbIndex)\b/);
  assert.match(html,/id="disc-cover" src="assets\/covers\/LACA-15861.jpg"/);
});
