/* Run from repo root: node tests/carry-planner.test.cjs */
const fs=require('node:fs'),assert=require('node:assert/strict');
const source=f=>fs.readFileSync(f,'utf8');
const {friendaCarryPlan}=new Function(['xt-training.js','treasure-guide.js','area-guide.js','pick-stats.js','battle-planner.js','carry-planner.js'].map(source).join('\n')+'\nreturn {friendaCarryPlan}')();
const picks=[['3-1-014','A','でんき','M',248,0],['3-1-015','B','はがね','M',248,0],['3-1-018','C','ゴースト','T',252,0],['3-1-023','D','ひこう','N',248,0]];
const records=[{id:picks[0][0],home:1,carry:0},{id:picks[1][0],home:0,carry:1},{id:picks[2][0],home:1,carry:0},{id:picks[3][0],home:1,carry:0},{id:'P-unknown',home:0,carry:2},{id:'P-home',home:1,carry:0}];
const before=JSON.stringify(records);
let n=0;const a=friendaCarryPlan({picks,enemies:[['cb','黒バド',['ゴースト','あく'],null]],areas:{all:['cb']},records,excluded:[picks[1][0]],profiles:[{},{}],expanded:false},x=>n=x.done);
assert.equal(n,4);assert.equal(a.profiles,1);assert.equal(a.available,3);assert.equal(a.next[picks[1][0]],1);assert.equal(a.next['P-unknown'],2);assert.equal(a.next['P-home'],0);assert.equal(JSON.stringify(records),before);
assert.equal(Object.values(a.next).reduce((a,b)=>a+b,0),6);assert.ok(a.omitted.length===0);
// Real small-pool expanded selection: original core and counts are retained.
const b=friendaCarryPlan({picks,enemies:[['cb','黒バド',['ゴースト','あく'],null]],areas:{all:['cb']},records,excluded:[picks[1][0]],profiles:[{},{}],pair:true});
assert.ok(b.scenarios>a.scenarios);
assert.ok(a.legacyIds.every(id=>b.next[id]>0));
assert.ok(!b.scenarioDetails.some(s=>s.kind==='future')); // no guessed trained combat values
assert.ok(b.scenarioDetails.some(s=>s.kind==='treasure'));
assert.ok(b.scenarioDetails.some(s=>s.kind==='pair'));
assert.ok(Object.entries(b.next).every(([id,n])=>records.some(r=>r.id===id&&n>=0&&n<=r.home+r.carry)));
assert.equal(JSON.stringify(records),before);
assert.ok(b.scenarioDetails.every(s=>s.reserves.every(x=>x.ratio>=.95-1e-9)));
console.log('carry planner regression tests passed');
