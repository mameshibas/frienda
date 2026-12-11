/* UB-specific opponent/carry integration tests */
const fs=require('node:fs'),assert=require('node:assert/strict');
const source=f=>fs.readFileSync(f,'utf8'),h=source('index.html');
const defs=h.slice(h.indexOf('const E='),h.indexOf('const A='))+'\n'+h.slice(h.indexOf('const A='),h.indexOf('};',h.indexOf('const A='))+2)+'\n'+h.slice(h.indexOf('const P=['),h.indexOf('];',h.indexOf('const P=['))+2);
const {P,E,A,areaGuide,treasureGuide,battlePlanner,friendaCarryPlan,pickStats}=new Function(['xt-training.js','area-guide.js','treasure-guide.js','pick-stats.js','battle-planner.js','carry-planner.js'].map(source).join('\n')+'\n'+defs+'\nreturn {P,E,A,areaGuide,treasureGuide,battlePlanner,friendaCarryPlan,pickStats}')();
const off=areaGuide.encounterEnemies(E,false),on=areaGuide.encounterEnemies(E,true),areas=areaGuide.encounterAreas(A,true),ub=areaGuide.ubEnemies;
assert.equal(off,E);assert.equal(areaGuide.encounterAreas(A,false),A);assert.equal(on.length,14);
assert.equal(areas['全エリア'].length,14);assert.equal(areas[areaGuide.ubArea].length,4);
for(const name of Object.keys(A).filter(x=>x!=='全エリア'))assert.equal(JSON.stringify(areas[name]),JSON.stringify(A[name]));
assert.equal(treasureGuide.raw('じめん',ub[0][4]),4);assert.equal(treasureGuide.raw('ひこう',ub[1][4]),4);assert.equal(treasureGuide.raw('ひこう',ub[2][4]),4);assert.equal(treasureGuide.raw('じめん',ub[3][4]),2);
const ground=['ub-test','ground','じめん','N',200,1],stats={'ub-test':{attack:150,kind:'P'}};
for(const damageModel of ['confirmed','research']){
 const score=enemy=>battlePlanner([ground],[enemy],enemy[0],[],()=>1,false,false,stats,{},false,{}, {mode:'power',primaryOnly:true,damageModel}).value;
 assert.ok(score(ub[0])>score(ub[3]));
 const pool=P.filter(p=>['2-5-003★','3-1-019','3-1-001','3-1-010','3-3-009','3-3-003'].includes(p[0])),records=pool.map(p=>({id:p[0],home:1,carry:0}));
 const cfg={picks:pool,records,includeTreasure:false,expanded:false,damageModel,profiles:[{}]};
 const a=friendaCarryPlan({...cfg,enemies:E,areas:A}),b=friendaCarryPlan({...cfg,enemies:on,areas});
 assert.ok(b.scenarios>a.scenarios);assert.ok(ub.every(e=>b.scenarioDetails.some(s=>s.name===e[1])));assert.ok(b.scenarioDetails.some(s=>s.name===areaGuide.ubArea));
 assert.ok(!a.scenarioDetails.some(s=>ub.some(e=>e[1]===s.name)));
 assert.ok(b.scenarioDetails.every(s=>s.team.length===3&&Number.isFinite(s.value)));
}
console.log('UB opponent and carry integration tests passed');