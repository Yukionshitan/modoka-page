const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const html=read('index.html'),script=read('script.js');
const cards=vm.runInNewContext(read('cards-data.js')+';CARDS');
const journey=html.slice(html.indexOf('id="journey"'),html.indexOf('id="unit"'));

test('chapter 3 and chapter 4 plates use localized card art with zero hotlinks',()=>{
  const plates=[...journey.matchAll(/<figure class="story-art story-chapter-plate">[\s\S]*?data-story-card="([^"]+)"[\s\S]*?<img src="([^"]+)"[^>]*>/g)];
  assert.equal(plates.length, 2);
  const [ch3, ch4] = plates;
  assert.equal(ch3[1], '5bcac21a-2b13-4f6a-9952-ededbe938e00');
  assert.equal(ch3[2], 'assets/cards/2030210030.jpg');
  assert.equal(ch4[1], '393d9e65-e6cf-45ca-9a73-3ebf0e112f3b');
  assert.equal(ch4[2], 'assets/cards/1050210010.jpg');
  for (const [, id, src] of plates) {
    const card = cards.find(c => c.id === id);
    assert.ok(card, id);
    assert.equal(card.img, src);
    const bytes = fs.readFileSync(path.join(__dirname, '..', src));
    assert.ok(bytes.length > 5000 && bytes[0] === 0xff && bytes[1] === 0xd8);
  }
  assert.doesNotMatch(journey, /cf-static\.shinycolors\.moe/);
  for (const [, id] of journey.matchAll(/data-story-card="([^"]+)"/g)) {
    assert.ok(cards.some(c => c.id === id), `Unknown card id ${id}`);
  }
  const dossier=html.slice(html.indexOf('id="dossier"'),html.indexOf('id="music"'));
  assert.match(dossier,/assets\/portraits\/madoka-3\.webp/);
  assert.doesNotMatch(dossier,/madoka-underwater|frame-gaze/);
  assert.match(script,/openModal\(card, \[card\]\)/);
});
