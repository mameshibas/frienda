/* Run from repo root: node tests/damage-switch.test.cjs */
const fs=require('node:fs'),assert=require('node:assert/strict');
const source=f=>fs.readFileSync(f,'utf8'),h=source('index.html');
const defs=h.slice(h.indexOf('const E='),h.indexOf('const A='))+'\n'+h.slice(h.indexOf('const A='),h.indexOf('};',h.indexOf('const A='))+2)+'\n'+h.slice(h.indexOf('const P=['),h.indexOf('];',h.indexOf('const P=['))+2);
const {P,E,battlePlanner,pickStats,friendaReferenceRating,friendaResearchMoves,friendaMegaSpeciesStats,friendaZPower,friendaMaxPower,friendaCarryPlan}=new Function(['xt-training.js','area-guide.js','treasure-guide.js','pick-stats.js','battle-planner.js','carry-planner.js'].map(source).join('\n')+'\n'+defs+'\nreturn {P,E,battlePlanner,pickStats,friendaReferenceRating,friendaResearchMoves,friendaMegaSpeciesStats,friendaZPower,friendaMaxPower,friendaCarryPlan}')();
const p=id=>P.find(p=>p[0]===id),rating=(id,trained,active)=>friendaReferenceRating(p(id),pickStats[id],trained,active);
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,'expected '+b+', got '+a);
assert.equal(P.length,188);assert.equal(Object.keys(friendaResearchMoves).length,P.length);
for(const row of P){const m=friendaResearchMoves[row[0]];assert.ok(m&&m[0]>0&&m[1]>0&&m[1]<=100);if(row[3]==='M')assert.ok(friendaMegaSpeciesStats[row[0]]);}
assert.equal(Object.keys(friendaMegaSpeciesStats).length,47);
close(rating('2-5-004★',false,true),110*216/91*2);
close(rating('3-1-009',false,true),344);close(rating('3-1-010',false,true),344);
close(rating('3-1-001',false,true),192*.8);close(rating('3-1-001',false,false),192*.8/1.5);
close(rating('3-2-007',false,true),166*1.2);
close(rating('3-2-006',false,true),149*164/115*1.2*.7);
close(rating('3-3-005',false,true),143*145/105*1.3*.9);
close(rating('3-3-011',false,true),152*1.6);
close(rating('3-3-013',false,true),152*1.6);
close(rating('3-1-019',true,true),(159+27)*1.6);
close(rating('3-2-006',true,true),(149*164/115+27)*1.2);
close(rating('3-3-009',false,true),194*2/1.5);
close(rating('3-3-008',false,true),194*2/1.5);
assert.equal(friendaZPower(80),160);assert.equal(friendaZPower(120),190);assert.equal(friendaMaxPower(150,'かくとう'),100);assert.equal(friendaMaxPower(80,'みず'),130);
for(const row of P){assert.ok(Number.isFinite(rating(row[0],false,false)));assert.ok(Number.isFinite(rating(row[0],true,true)));}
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

assert.equal(p('2-4-007')[3],'Z');
close(rating('2-4-007',false,false),121*1.8*.95);
close(rating('2-4-007',false,true),121*2);
for(const damageModel of ['confirmed','research']){
 const r=battlePlanner([p('2-4-007'),p('3-1-010'),p('2-5-004★')],[E[0]],E[0][0],[],()=>1,false,false,pickStats,{},true,{},{mode:'power',primaryOnly:true,damageModel});
 assert.equal(Object.values(r.assignedModes).filter(x=>x==='Z').length,1);
 assert.ok(r.turns.filter(t=>t.mode==='Z').length<=1);
 assert.ok(r.turns.every(t=>t.pick[0]!=='2-4-007'||t.mode==='Z'||t.mode==='N'));
}
console.log('Victini Z-move and shared activation tests passed');
