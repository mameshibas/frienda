/* Run from repo root: node tests/battle-planner.test.cjs */
const fs=require('node:fs'),assert=require('node:assert/strict');
const source=f=>fs.readFileSync(f,'utf8');
const load=new Function(source('xt-training.js')+'\n'+source('treasure-guide.js')+'\n'+source('pick-stats.js')+'\n'+source('battle-planner.js')+'\nreturn {battlePlanner,friendaChooseOpening,pickStats};');
const {battlePlanner,friendaChooseOpening,pickStats}=load();
const cases=[{w:.25},{w:.4},{w:.35}];
const c3=Array(9).fill(-Infinity),c4=Array(27).fill(-Infinity),c5=Array(27).fill(-Infinity);
c3[0]=10;c4[0]=20;c4[1]=10;c5[0]=10;c5[1]=20;
const policy=friendaChooseOpening(c3,c4,c5,cases);
assert.equal(policy.opening,0);assert.equal(policy.third,0);assert.equal(policy.value,14);
const e=['cb','黒バドレックス',['ゴースト','あく'],null],f=['sw','ラグラージ',['くさ'],null];
const g=['3-1-010','ルナアーラ','ゴースト','Z',368,1],m=['2-5-005','ダークライ','あく','M',320,1],t=['3-1-018','ハカドッグ','ゴースト','T',252,1],n=['3-3-001','ムゲンダイナ','ドラゴン','N',390,1],w=['3-3-005','ジュカイン','くさ','M',320,1];
const sample=[g,m,t,n,w];
const plan=(ps,es,focus='all',mode='power',training={})=>battlePlanner(ps,es,focus,[],()=>1,false,true,pickStats,{},true,training,{mode,completed:training});
for(const es of [[e],[f],[e,f]])for(const focus of ['all',...es.map(x=>x[0])])for(const mode of ['power','balance','training']){const result=plan(sample,es,focus,mode);assert.equal(result.primary.length,3);assert.equal(result.turns.length,5);assert.ok(Number.isFinite(result.value));assert.equal(new Set(result.primary.filter(x=>x[3]!=='N').map(x=>x[3])).size,result.primary.filter(x=>x[3]!=='N').length);assert.ok(result.turns.filter(x=>x.mode==='Z').length<=1);}
const solo=plan([m],[e],'cb');assert.equal(solo.turns.length,5);assert.equal(solo.turns.slice(1).every(x=>x.tired),true);
const fallback=plan([t],[e],'cb');assert.ok(Number.isFinite(fallback.value));assert.equal(pickStats[t[0]].power,null);
assert.equal(pickStats[t[0]].speed,3);assert.equal(pickStats[t[0]].atk,116);assert.equal(pickStats[t[0]].spatk,60);
const empty=plan([],[e]);assert.equal(empty.primary.length,0);
console.log('battle planner regression tests passed');
