/* Node >=18. Run from repository root.
 * node research/compare-affinity.cjs <diagnostic.json> [current|step-1.3|step-2] [ST id|all]
 * Private inventory stays local. No network. stdout is a JSON result.
 */
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=n=>fs.readFileSync(path.join(root,n),'utf8');
const h=read('index.html');
const defs=h.slice(h.indexOf('const E='),h.indexOf('const A='))+'\n'+h.slice(h.indexOf('const A='),h.indexOf('};',h.indexOf('const A='))+2)+'\n'+h.slice(h.indexOf('const P=['),h.indexOf('];',h.indexOf('const P=['))+2);
const {P,E,areaGuide,battlePlanner,pickStats,xtTraining}=new Function(['xt-training.js','area-guide.js','treasure-guide.js','pick-stats.js','battle-planner.js'].map(read).join('\n')+'\n'+defs+'\nreturn {P,E,areaGuide,battlePlanner,pickStats,xtTraining}')();
const d=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),model=process.argv[3]||'current',target=process.argv[4]||'all';
if(d.format!=='frienda-carry-diagnostic-v1'||!Array.isArray(d.records)||!d.settings)throw Error('Expected a carry diagnostic JSON');
if(!['current','step-1.3','step-2'].includes(model))throw Error('Unknown research model');
const encounters=areaGuide.encounterEnemies(E,d.settings.includeUB===true);
if(target!=='all'&&!encounters.some(e=>e[0]===target))throw Error('Unknown ST');
const s=d.settings,ids=new Set(d.records.filter(r=>r.home+r.carry>0&&!s.excluded.includes(r.id)).map(r=>r.id)),pool=P.filter(p=>ids.has(p[0]));
const completed=xtTraining.normalize(s.profiles?.[0]?.trainedXT||{}),trained=s.useTraining?completed:{};
const teams=[];
for(const e of encounters.filter(e=>target==='all'||e[0]===target)){
 const result=battlePlanner(pool,[e],e[0],s.owned,()=>1,false,false,pickStats,areaGuide.battleWeights([e[0]],s.stPrefs,s.owned,s.areaMode),s.includeTreasure,trained,{mode:'power',completed,primaryOnly:true,researchAffinity:model});
 teams.push({target:e[0],name:e[1],team:result.primary.map(p=>({id:p[0],name:p[1],mode:result.assignedModes[p[0]]})),score:result.value});
}
console.log(JSON.stringify({model,eligible:pool.length,teams},null,2));
