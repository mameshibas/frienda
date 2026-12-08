/* Offline hypotheses only. The live planner and its parameters are unchanged.
 * The source substitutions fail closed if a later revision changes an anchor.
 * Each model loads its own planner/cache; never share attack templates across
 * different consecutive-attack coefficients.
 */
'use strict';
const models=['current','stat-add60','zygarde-261','sirfetch-max100','repeat-085'];
function replaceOnce(src,a,b){if(src.split(a).length!==2)throw Error('Research anchor changed: '+a.slice(0,90));return src.replace(a,b);}
function alter(src,model){
 if(!models.includes(model))throw Error('Unknown model: '+model);
 if(model==='current')return src;
 if(model==='stat-add60'){
  // Sensitivity hybrid: use the external stat-only damage proxy instead of
  // the attack*power term. Normalize at physical ATK 150; keep the remaining
  // energy/bulk/coverage terms and the existing action durations.
  src=replaceOnce(src,'const attack=Math.pow(s.attack*(trained?xtTraining.attackRatio:1)*power*(trained?100:s.accuracy)/100/15000,.75);','const attack=s.attack*(trained?xtTraining.attackRatio:1)*(s.kind==="S"?.284:.271)/(150*.271);');
  src=replaceOnce(src,"if(g==='N')return 1;","if(g==='N')return 1;\n    if(s?.attack>0){const a=s.attack*(trained?xtTraining.attackRatio:1);return (a+60)/a;}");
 }else if(model==='zygarde-261'){
  // 261 is a third-party inferred special attack, not a cabinet reading.
  // Replace the generic mega ratio, do not double-count it. Keep the
  // original .75 exponent and the normal move unchanged.
  src=replaceOnce(src,"if(g==='N')return 1;","if(g==='N')return 1;\n    if(p[0]==='2-5-004★'&&g==='M')return Math.pow(261*200/(110*100),.75);");
 }else if(model==='sirfetch-max100'){
  // Original-series Max Knuckle reference, NOT a known Frienda move power.
  // Preserve the existing general D factor as an assumed roulette/other
  // benefit, then scale the reference power ratio.
  src=replaceOnce(src,"if(g==='N')return 1;","if(g==='N')return 1;\n    if(p[0]==='3-1-013'&&g==='D')return boosts.D*Math.pow(100/150,.75);");
 }else if(model==='repeat-085'){
  // No empirical basis for .85. A deliberately milder consecutive-attack
  // penalty to quantify whether the 0.65 assumption is consequential.
  src=replaceOnce(src,'(tired?.65:1)','(tired?.85:1)');
  src=replaceOnce(src,'Math.max(b,.65*a)','Math.max(b,.85*a)');
 }
 return src;
}
function load(read,model){
 const h=read('index.html');
 const defs=h.slice(h.indexOf('const E='),h.indexOf('const A='))+'\n'+h.slice(h.indexOf('const A='),h.indexOf('};',h.indexOf('const A='))+2)+'\n'+h.slice(h.indexOf('const P=['),h.indexOf('];',h.indexOf('const P=['))+2);
 return new Function(['xt-training.js','area-guide.js','treasure-guide.js','pick-stats.js'].map(read).join('\n')+'\n'+alter(read('battle-planner.js'),model)+'\n'+defs+'\nreturn {P,E,areaGuide,battlePlanner,pickStats,xtTraining}')();
}
function compare(read,d,model,targets='all'){
 if(d.format!=='frienda-carry-diagnostic-v1'||!Array.isArray(d.records)||!d.settings)throw Error('Expected a carry diagnostic JSON');
 const {P,E,areaGuide,battlePlanner,pickStats,xtTraining}=load(read,model);
 const s=d.settings,ids=new Set(d.records.filter(r=>r.home+r.carry>0&&!(s.excluded||[]).includes(r.id)).map(r=>r.id)),pool=P.filter(p=>ids.has(p[0]));
 const filter=targets==='all'?E:targets.split(',').map(id=>{const e=E.find(e=>e[0]===id);if(!e)throw Error('Unknown ST '+id);return e;});
 const completed=xtTraining.normalize(s.profiles?.[0]?.trainedXT||{}),trained=s.useTraining?completed:{};
 const teams=[];
 for(const e of filter){
  const result=battlePlanner(pool,[e],e[0],s.owned,()=>1,false,false,pickStats,areaGuide.battleWeights([e[0]],s.stPrefs,s.owned,s.areaMode),s.includeTreasure,trained,{mode:'power',completed,primaryOnly:true});
  teams.push({target:e[0],name:e[1],team:result.primary.map(p=>({id:p[0],name:p[1],mode:result.assignedModes[p[0]]})),turns:result.turns.map(t=>({id:t.pick[0],mode:t.mode,tired:t.tired})),score:result.value});
 }
 return {model,eligible:pool.length,teams};
}
module.exports={models,alter,load,compare};
