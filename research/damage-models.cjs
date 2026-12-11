/* Offline affinity-only sensitivity. Previous V30 firepower hypotheses
 * are archived in commit 3a5560c063e7a3f01b5c1f7f6f8df81b5420647d; not used by this tool.
 */
'use strict';
const models=['current','step-1.3','step-2'];
function alter(src,model){if(!models.includes(model))throw Error('Unknown model: '+model);return src;}
function load(read,model){
 const h=read('index.html');
 const defs=h.slice(h.indexOf('const E='),h.indexOf('const A='))+'\n'+h.slice(h.indexOf('const A='),h.indexOf('};',h.indexOf('const A='))+2)+'\n'+h.slice(h.indexOf('const P=['),h.indexOf('];',h.indexOf('const P=['))+2);
 return new Function(['xt-training.js','area-guide.js','treasure-guide.js','pick-stats.js'].map(read).join('\n')+'\n'+alter(read('battle-planner.js'),model)+'\n'+defs+'\nreturn {P,E,areaGuide,battlePlanner,pickStats,xtTraining}')();
}
function compare(read,d,model,targets='all'){
 if(d.format!=='frienda-carry-diagnostic-v1'||!Array.isArray(d.records)||!d.settings)throw Error('Expected a carry diagnostic JSON');
 const {P,E,areaGuide,battlePlanner,pickStats,xtTraining}=load(read,model);
 const s=d.settings,ids=new Set(d.records.filter(r=>r.home+r.carry>0&&!(s.excluded||[]).includes(r.id)).map(r=>r.id)),pool=P.filter(p=>ids.has(p[0]));
 const encounters=areaGuide.encounterEnemies(E,s.includeUB===true);
 const filter=targets==='all'?encounters:targets.split(',').map(id=>{const e=encounters.find(e=>e[0]===id);if(!e)throw Error('Unknown ST '+id);return e;});
 const completed=xtTraining.normalize(s.profiles?.[0]?.trainedXT||{}),trained=s.useTraining?completed:{};
 const teams=[];
 for(const e of filter){
  const result=battlePlanner(pool,[e],e[0],s.owned,()=>1,false,false,pickStats,areaGuide.battleWeights([e[0]],s.stPrefs,s.owned,s.areaMode),s.includeTreasure,trained,{mode:'power',completed,primaryOnly:true,researchAffinity:model});
  teams.push({target:e[0],name:e[1],team:result.primary.map(p=>({id:p[0],name:p[1],mode:result.assignedModes[p[0]]})),turns:result.turns.map(t=>({id:t.pick[0],mode:t.mode,tired:t.tired})),score:result.value});
 }
 return {model,eligible:pool.length,teams};
}
module.exports={models,alter,load,compare};
