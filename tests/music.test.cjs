const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const script = fs.readFileSync(path.join(__dirname,'..','script.js'),'utf8');
const html = fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const tracks = vm.runInNewContext(script.match(/const TRACKS = (\[[\s\S]*?\]);\s*const PROMPTS/)[1]);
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
    assert.equal(new URL(t.cover).origin,'https://shinycolors.lantis.jp');
    assert.ok(t.cover.endsWith('/'+code+'.jpg'),t.title);
    assert.equal(t.coverSource,'https://shinycolors.lantis.jp/releaseinfo/'+code.toLowerCase()+'/');
  }
});
test('only hero video remains; static gallery and music entry points are intact', () => {
  assert.equal((html.match(/<video\b/g)||[]).length,1);
  assert.match(html,/id="hero-video"/);
  assert.match(html,/id="stills-grid"/);
  assert.match(html,/id="official-listen"/);
  assert.match(html,/id="local-audio"/);
  assert.doesNotMatch(html,/cinema-shell|cinema-video|chapter-strip/);
  assert.doesNotMatch(script,/\bcVideo\b|\bcMuteBtn\b|\bcShell\b/);
});
test('character description and relationships are the primary content', () => {
  const intro = html.indexOf('id="about-madoka"');
  const stats = html.indexOf('class="profile-layout"');
  const unit = html.indexOf('id="unit"');
  const gallery = html.indexOf('id="gallery"');
  assert.ok(intro >= 0 && stats > intro);
  const journey = html.indexOf('id="journey"');
  assert.ok(intro < journey && journey < unit && unit < stats && gallery > stats);
  assert.equal((html.match(/data-portrait="[123]"/g) || []).length, 3);
  assert.match(html, /https:\/\/shinycolors\.idolmaster-official\.jp\/idol\/noctchill\/madoka\//);
  assert.match(html, /https:\/\/shinycolors-anime2nd\.idolmaster-official\.jp\/character\/madoka\//);
});

test('five character chapters, spoiler controls and original reading plan', () => {
  assert.equal((html.match(/class="journey-chapter"/g)||[]).length,5);
  assert.equal((html.match(/<details class="story-spoiler">/g)||[]).length,5);
  assert.equal((html.match(/class="chapter-quote"/g)||[]).length,4);
  assert.match(html,/id="story-toggle-all"/);
  assert.match(html,/id="story-library"/);
  assert.match(html,/https:\/\/qzymz\.github\.io\/imas-story\//);
  assert.match(html,/https:\/\/www\.bilibili\.com\/video\/BV1dy4y1W7pw\//);
});
