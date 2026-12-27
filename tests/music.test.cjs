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
test('the only video is the silent card film; dossier and music controls remain independent', () => {
  const films=html.match(/<video\b[^>]*>/g)||[];
  assert.equal(films.length,1);
  assert.match(films[0], /id="cover-film"/);
  assert.match(films[0], /\bmuted\b/);
  assert.match(films[0], /\bplaysinline\b/);
  assert.doesNotMatch(films[0], /\b(?:autoplay|loop)\b/);
  for (const key of ["src", "poster"]) {
    const asset=films[0].match(new RegExp(key+'="([^"]+)"'))[1];
    assert.ok(asset.startsWith("assets/"));
    assert.ok(fs.statSync(path.join(__dirname, "..", asset)).size > 0);
  }
  assert.match(films[0], /src="assets\/hero-movie\.mp4"/);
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

test('seven character chapters, five card stories, visible plot and no offsite story links', () => {
  assert.equal((html.match(/class="journey-chapter"/g)||[]).length,7);
  assert.equal((html.match(/<details class="story-spoiler">/g)||[]).length,7);
  assert.equal((html.match(/class="chapter-quote"/g)||[]).length,4);
  assert.match(html,/id="story-toggle-all"/);
  assert.match(html,/id="story-library"/);
  assert.equal((html.match(/class="glass-panel story-side-card"/g)||[]).length,5);
  assert.equal((html.match(/<h4>发生了什么<\/h4>/g)||[]).length,7);
  const journey=html.slice(html.indexOf('id="journey"'),html.indexOf('id="unit"'));
  assert.doesNotMatch(journey,/href="https?:/);
  assert.match(journey,/SCTranslationData/);
});

test('archive is the final section; deleted UI has no dangling scripts or links', () => {
  const main=html.match(/<main>[\s\S]*?<\/main>/)[0];
  const sections=[...main.matchAll(/<section\b[^>]*id="([^"]+)"/g)].map(x=>x[1]);
  assert.equal(sections.at(-1),'archive');
  assert.doesNotMatch(html,/id="(?:quotes|terminal|gallery)"|href="#(?:quotes|terminal|gallery)"/);
  assert.doesNotMatch(script,/\b(?:QUOTES|MR_ITEMS|PROMPTS|renderQuote|termPrompts|STILLS|stillsGrid|lbIndex)\b/);
  assert.match(html,/id="disc-cover" src="assets\/covers\/LACA-15861.jpg"/);
});
