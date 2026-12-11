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

assert.ok(b.scenarioDetails.every(s=>new Set(s.reserves.map(x=>x.id)).size===s.reserves.length));
assert.ok(Object.values(b.reasons).filter(x=>x.reserve>0).every(x=>x.reserveBestRatio>=.95-1e-9));
assert.ok(b.excluded.includes(picks[1][0]));
// Simulate a full trunk with many qualifying alternates. Actual pair-use
// copies must survive even when reserves would otherwise fill all slots.
const {pickStats:master}=new Function(source('pick-stats.js')+'\nreturn {pickStats}')();
const all=Object.keys(master).slice(0,110).map(id=>[id,id,'ゴースト','N',300,1]);
const inventory=all.map((p,i)=>({id:p[0],home:i===0?2:1,carry:0}));
const mocked=(pool,es,target,owned,avail,unknown,showReserve,stats,interest,treasure,trained,opts)=>({primary:pool.slice(0,3),turns:[],assignedModes:{},value:100,reserves:opts.nearReserves?pool.slice(3).map(p=>({id:p[0],ratio:.99,value:99,out:pool[2][0],roles:[{phase:-1,powerRatio:1}]})):[]});
const crowded=friendaCarryPlan({picks:all,enemies:[['cb','黒バド',['ゴースト','あく'],null]],areas:{all:['cb']},records:inventory,pair:true,includeTreasure:false},()=>{},mocked);
assert.ok(Object.values(crowded.next).reduce((a,b)=>a+b,0)<10);
assert.equal(crowded.next[all[0][0]],2);assert.equal(crowded.missingScenarios,0);
assert.equal(crowded.omitted.length,0);assert.ok(crowded.redundantReserves.length>90);assert.equal(crowded.uncoveredReserveRoles,0);assert.ok(crowded.scenarioDetails.every(s=>new Set(s.reserves.map(x=>x.id)).size===s.reserves.length));
console.log('carry cap and pair-copy priority tests passed');

const focusedPicks=all.slice(0,7),focusedRows=focusedPicks.map(p=>({id:p[0],home:1,carry:0}));
const [p0,p1,p2,p3,p4,p5,p6]=focusedPicks.map(p=>p[0]);
const mockRoles=(pool,es,target,owned,avail,unknown,showReserve,stats,interest,treasure,trained,opts)=>{
 const main=target==='cb'?[p0,p1,p2]:[p0,p1,p3];
 const reserve=target==='cb'?[
 {id:p3,out:p2,ratio:.99,value:99,roles:[{phase:0,powerRatio:1}]},
 {id:p4,out:p2,ratio:.99,value:99,roles:[{phase:0,powerRatio:1.2}]},
 {id:p5,out:p2,ratio:.99,value:99,roles:[{phase:0,powerRatio:1.05}]}
 ]:[{id:p2,out:p3,ratio:.99,value:99,roles:[{phase:0,powerRatio:1}]},{id:p6,out:p3,ratio:.99,value:99,roles:[{phase:0,powerRatio:1}]}];
 return {primary:main.map(id=>pool.find(p=>p[0]===id)),turns:[],assignedModes:{},value:100,reserves:opts.nearReserves?reserve:[]};
};
const compact=friendaCarryPlan({picks:focusedPicks,enemies:[['cb','黒バド',['ゴースト','あく'],null],['sw','ラグラージ',['くさ'],null]],areas:{},records:focusedRows,includeTreasure:false},()=>{},mockRoles);
assert.ok(compact.next[p4]);assert.equal(compact.next[p5],0);assert.equal(compact.next[p6],0);assert.equal(compact.uncoveredReserveRoles,0);
assert.ok(compact.redundantReserves.includes(p5)&&compact.redundantReserves.includes(p6));
console.log('distinct-role compact reserve tests passed');
