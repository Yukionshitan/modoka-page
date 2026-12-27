const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const html=read('index.html'),script=read('script.js');
const cards=vm.runInNewContext(read('cards-data.js')+';CARDS');
const journey=html.slice(html.indexOf('id="journey"'),html.indexOf('id="unit"'));
test('twelve distinct story cards from the real catalogue; no repeated featured art',()=>{
 const arts=[...journey.matchAll(/data-story-card="([^"]+)"[^>]*><img src="([^"]+)"[^>]*>/g)];
 assert.equal(arts.length,12);
 assert.equal(new Set(arts.map(x=>x[1])).size,12);
 for(const [,id,src] of arts) {
  const card=cards.find(c=>c.id===id);
  assert.ok(card,id);
  assert.equal(src,"assets/story/"+card.img.split("/").at(-1));
  const bytes=fs.readFileSync(path.join(__dirname,"..",src));
  assert.ok(bytes.length>1000&&bytes[0]===0xff&&bytes[1]===0xd8);
  assert.doesNotMatch(src,/1050210010|madoka-underwater|frame-/);
 }
 assert.doesNotMatch(journey,/madoka-underwater|frame-caustics|frame-gaze|class="plate"/);
 const side=[...journey.matchAll(/<article class="glass-panel story-side-card">([\s\S]*?)<\/article>/g)];
 assert.equal(side.length,5);
 for(const [,story] of side){
  const title=story.match(/<h4 lang="ja">([^<]+)<\/h4>/)[1];
  const id=story.match(/data-story-card="([^"]+)"/)[1];
  assert.equal(cards.find(c=>c.id===id).title,'【'+title+'】');
  assert.match(story,/本篇对应卡面/);
 }
 const chapters=[...journey.matchAll(/<li class="journey-chapter"[^>]*>([\s\S]*?)<\/li>/g)];
 assert.equal(chapters.length,7);
 for(const [,chapter] of chapters) {
  assert.equal((chapter.match(/data-story-card=/g)||[]).length,1);
  assert.match(chapter,/代表卡面（非剧情截图）/);
 }
 const dossier=html.slice(html.indexOf('id="dossier"'),html.indexOf('id="music"'));
 assert.match(dossier,/assets\/portraits\/madoka-3\.webp/);
 assert.doesNotMatch(dossier,/madoka-underwater|frame-gaze/);
 assert.match(script,/openModal\(card, \[card\]\)/);
});
