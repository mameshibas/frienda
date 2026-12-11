/* node tests/damage-models.test.cjs */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {models,alter,load,compare}=require('../research/damage-models.cjs');
const read=n=>fs.readFileSync(path.resolve(__dirname,'..',n),'utf8');
const d={format:'frienda-carry-diagnostic-v1',records:['2-5-004★','3-1-013','3-1-010','3-3-011','3-1-001','3-3-001'].map(id=>({id,home:1,carry:0})),settings:{excluded:[],owned:[],stPrefs:{},areaMode:'balance',includeTreasure:true,useTraining:true,profiles:[{trainedXT:{}}]}};
const orig=read('battle-planner.js');
assert.equal(alter(orig,'current'),orig);
assert.throws(()=>alter(orig,'sirfetch-max100'));
assert.throws(()=>alter(orig,'zygarde-261'));
for(const m of models){
 const a=compare(read,d,m,'et,sn');
 assert.equal(a.teams.length,2);
 for(const t of a.teams){
  assert.ok(Number.isFinite(t.score));
  assert.equal(t.team.length,3);
  assert.equal(new Set(t.team.map(p=>p.id)).size,3);
  const used=t.team.map(p=>p.mode).filter(g=>g!=='N');
  assert.equal(new Set(used).size,used.length);
 }
}
console.log('Offline damage model tests passed');

assert.equal(compare(read,{...d,settings:{...d.settings,includeUB:true}},'current','ub-ni,ub-bu').teams.length,2);
assert.throws(()=>compare(read,d,'current','ub-ni'));
