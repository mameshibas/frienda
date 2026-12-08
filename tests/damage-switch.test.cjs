/* Run from repo root: node tests/damage-switch.test.cjs */
const fs=require('node:fs'),assert=require('node:assert/strict');
const source=f=>fs.readFileSync(f,'utf8'),h=source('index.html');
const defs=h.slice(h.indexOf('const E='),h.indexOf('const A='))+'\n'+h.slice(h.indexOf('const A='),h.indexOf('};',h.indexOf('const A='))+2)+'\n'+h.slice(h.indexOf('const P=['),h.indexOf('];',h.indexOf('const P=['))+2);
const {P,E,battlePlanner,pickStats,friendaReferenceRating,friendaDamageReferences,friendaCarryPlan}=new Function(['xt-training.js','area-guide.js','treasure-guide.js','pick-stats.js','battle-planner.js','carry-planner.js'].map(source).join('\n')+'\n'+defs+'\nreturn {P,E,battlePlanner,pickStats,friendaReferenceRating,friendaDamageReferences,friendaCarryPlan}')();
const evidence=JSON.parse(source('research/damage-evidence.json'));
for(const [id,r] of Object.entries(friendaDamageReferences)){const row=evidence.pickImageTranscriptions.find(x=>x.source===r.source).rows.find(x=>x.sourceImageOrder===r.image);assert.equal(row.internalId,id);}
const p=id=>P.find(p=>p[0]===id),rating=(id,trained,active)=>friendaReferenceRating(p(id),pickStats[id],trained,active);
assert.equal(rating('2-5-004★',false,false),110);
assert.equal(rating('2-5-004★',false,true),522);
assert.equal(rating('3-1-019',true,false),148);
assert.equal(rating('P-darkrai-288',true,true),148);
const pool=['2-5-004★','2-5-003★','3-1-001','3-1-002','3-3-011','3-1-019','3-2-005','3-3-009','3-2-W02','3-1-L03','3-1-010'].map(p),opts={mode:'power',primaryOnly:true,nearReserves:true};
let changed=0;
for(const e of E){const args=[pool,[e],e[0],[],()=>1,false,false,pickStats,{},true,{}],a=battlePlanner(...args,opts),z=battlePlanner(...args,{...opts,damageModel:'confirmed'}),r=battlePlanner(...args,{...opts,damageModel:'research'});assert.equal(JSON.stringify(a),JSON.stringify(z));assert.equal(r.primary.length,3);assert.ok(Number.isFinite(r.value));if(a.primary.map(p=>p[0]).sort().join()!=r.primary.map(p=>p[0]).sort().join())changed++;
const modes=Object.values(r.assignedModes).filter(x=>x!=='N');assert.equal(new Set(modes).size,modes.length);for(const t of r.turns)assert.ok(t.mode==='N'||r.assignedModes[t.pick[0]]===t.mode);for(const g of ['Z','B'])assert.ok(r.turns.filter(t=>t.mode===g).length<=1);const ds=r.turns.filter(t=>t.mode==='D');assert.ok(!ds.length||ds[ds.length-1].turn-ds[0].turn<3);}
assert.ok(changed>0);
const alternating=battlePlanner(['2-5-004★','2-5-003★','3-1-002'].map(p),[E[0]],E[0][0],[],()=>1,false,false,pickStats,{},true,{},{damageModel:'research',primaryOnly:true});
assert.ok(alternating.turns.slice(0,3).every(x=>!x.tired));
const assigned=Object.values(alternating.assignedModes);assert.equal(assigned.filter(x=>x==='M').length,1);
const records=pool.map(p=>({id:p[0],home:1,carry:0})),input={picks:pool,enemies:E.slice(0,2),areas:{all:E.slice(0,2).map(e=>e[0])},records,expanded:false,damageModel:'research',profiles:[{}]};
const result=friendaCarryPlan(input);assert.equal(result.damageModel,'research');assert.ok(result.scenarioDetails.every(x=>Number.isFinite(x.value)));assert.equal(result.missingScenarios,0);
console.log('Damage model reference, assignment and carry regression tests passed; changed ST teams: '+changed);
