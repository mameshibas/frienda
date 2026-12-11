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
const fixtures={...pickStats,"2-1-002":{kind:"P",attack:180,hp:160,def:100,spdef:100},"2-1-003":{kind:"P",attack:180,hp:160,def:100,spdef:100},"1-1-099":{kind:"P",attack:1,hp:1,def:1,spdef:1}};
const plan=(ps,es,focus='all',mode='power',training={})=>battlePlanner(ps,es,focus,[],()=>1,false,true,fixtures,{},true,training,{mode,completed:training});
for(const es of [[e],[f],[e,f]])for(const focus of ['all',...es.map(x=>x[0])])for(const mode of ['power','balance','training']){const result=plan(sample,es,focus,mode);assert.equal(result.primary.length,3);assert.equal(result.turns.length,5);assert.ok(Number.isFinite(result.value));assert.equal(new Set(result.primary.map(x=>x[0])).size,3);const modes=Object.values(result.assignedModes).filter(g=>g!=='N');assert.equal(new Set(modes).size,modes.length);assert.ok(result.turns.filter(x=>x.mode==='Z').length<=1);}
const solo=plan([m],[e],'cb');assert.equal(solo.turns.length,5);assert.equal(solo.turns.slice(1).every(x=>x.tired),true);
const fallback=battlePlanner([t],[e],'cb',[],()=>1,false,false,{}, {},true);assert.equal(fallback.primary.length,0);
assert.ok(Object.values(pickStats).every(s=>!('power'in s)&&!('accuracy'in s)&&!('boostPower'in s)&&!('boostAccuracy'in s)));
const plain=battlePlanner(sample,[e,f],'all',[],()=>1,false,false,pickStats,{},true,{},{mode:'power',primaryOnly:true});
const injected=Object.fromEntries(Object.entries(pickStats).map(([id,s],i)=>[id,{...s,power:i%2?1:999999,accuracy:i%2?1:100,boostPower:999999,boostAccuracy:100}]));
const withoutGuess=battlePlanner(sample,[e,f],'all',[],()=>1,false,false,injected,{},true,{},{mode:'power',primaryOnly:true});
assert.equal(JSON.stringify(plain),JSON.stringify(withoutGuess));
const soloTrained=battlePlanner([t],[e],'cb',[],()=>1,false,false,pickStats,{},true,{[t[0]]:true},{mode:'power',primaryOnly:true});
const soloBase=battlePlanner([t],[e],'cb',[],()=>1,false,false,pickStats,{},true,{},{mode:'power',primaryOnly:true});
assert.equal(soloTrained.value,soloBase.value);
const ordinary=[...m];ordinary[3]='N';
assert.equal(plan([m],[e]).value,plan([ordinary],[e]).value);
assert.ok(plain.turns.slice(0,3).every(x=>!x.tired));
assert.equal(pickStats[t[0]].speed,3);assert.equal(pickStats[t[0]].atk,116);assert.equal(pickStats[t[0]].spatk,60);
const empty=plan([],[e]);assert.equal(empty.primary.length,0);
// Three picks of one gimmick are valid; exactly one is assigned its effect.
const mega=[['2-1-001','A','あく','M',380,1],['2-1-002','B','ゴースト','M',380,1],['2-1-003','C','じめん','M',380,1]];
for(const g of ['M','T','D','Z','B']){
 const ps=mega.map(p=>[p[0],p[1],p[2],g,p[4],p[5]]);
 const a=plan(ps,[e,f]);
 assert.equal(a.primary.length,3);
 assert.equal(Object.values(a.assignedModes).filter(v=>v===g).length,1);
 assert.equal(Object.values(a.assignedModes).filter(v=>v==='N').length,2);
 for(const x of a.turns){assert.equal(ps.includes(x.pick),true);assert.ok(x.mode==='N'||a.assignedModes[x.pick[0]]===x.mode);}
 assert.ok(new Set(a.turns.filter(x=>x.mode===g).map(x=>x.pick[0])).size<=1);
}
// A strong ordinary attack on a conflicting pick can beat a weak different gimmick.
const weak=['1-1-099','weak','ノーマル','T',1,1],high=[...mega,weak];
const same=plan(high,[e,f]);
assert.equal(same.primary.some(p=>p===weak),false);
assert.equal(same.chosen.includes(weak),true);
assert.equal(new Set(same.primary.map(p=>p[0])).size,3);
const only=plan([mega[0],mega[0]],[e]);assert.equal(only.primary.length,1);
// Known partner type is an opportunity; its unmeasured damage is never quantified.
const tag=['2-2-W01','A','でんき','B',252,1];
const normalTag=[...tag.slice(0,3),'N',...tag.slice(4)];
const vsGhost=(p,partnerType)=>battlePlanner([p],[e],'cb',[],()=>1,false,false,{[p[0]]:{...pickStats[p[0]],partnerType}},{},true,{},{mode:'power',primaryOnly:true,earlyTargetTypes:['ゴースト']});
const benefit=vsGhost(tag,'ゴースト'),sameType=vsGhost(tag,'でんき');
assert.equal(benefit.value,sameType.value); // unknown partner damage is not assigned an arbitrary value
assert.equal(benefit.turns.filter(t=>t.mode==='B').length,1);
assert.equal(vsGhost(normalTag,'ゴースト').value,vsGhost(normalTag,'でんき').value);
console.log('battle planner regression tests passed');

// Equivalent team scores alone must not force unused reserves.
for(const damageModel of ['confirmed','research']){
 const equalPicks=Array.from({length:6},(_,i)=>['fixture-'+i,'fixture '+i,'ゴースト','N',300,1]);
 const equalStats=Object.fromEntries(equalPicks.map(p=>[p[0],{kind:'S',attack:150,hp:100,def:100,spdef:100}]));
 const opts={mode:'power',primaryOnly:true,damageModel};
 const args=[equalPicks,[e],e[0],[],()=>1,false,false,equalStats,{},false,{}];
 const base=battlePlanner(...args,opts),expanded=battlePlanner(...args,{...opts,nearReserves:true});
 assert.equal(JSON.stringify(base.primary),JSON.stringify(expanded.primary));
 assert.equal(base.value,expanded.value);assert.ok(expanded.reserves.length<=3);
 assert.equal(new Set(expanded.reserves.map(x=>x.id)).size,expanded.reserves.length);
 assert.ok(expanded.reserves.every(x=>x.ratio>=.95-1e-9&&!expanded.primary.some(p=>p[0]===x.id)&&x.swaps.every(s=>s.roles.length&&s.roles.every(r=>r.powerRatio>=.95-1e-9))));
 const weakPick=['fixture-weak','Weak','ゴースト','N',300,1];
 const weakStats={...equalStats,[weakPick[0]]:{kind:'S',attack:1,hp:100,def:100,spdef:100}};
 const withWeak=battlePlanner([...equalPicks,weakPick],[e],e[0],[],()=>1,false,false,weakStats,{},false,{}, {...opts,nearReserves:true});
 assert.ok(!withWeak.reserves.some(x=>x.id===weakPick[0]));
}
console.log('active-role reserve tests passed');
