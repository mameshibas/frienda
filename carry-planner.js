/* Local-only carry recommendation. Uses owned records, never the catalogue's
 * assumed ownership. No quotas by gimmick, no minimum target count. */
function friendaCarryPlan(input,progress=()=>{},planner=battlePlanner){
 const {picks,enemies,areas,records,excluded=[],owned=[],prefs={},areaMode='balance',includeTreasure=true,useTraining=true,trainingMode='power',profiles=[{}]}=input;
 const cap=96,rows=records.filter(r=>r.home+r.carry>0),byId=new Map(rows.map(r=>[r.id,r])),blocked=new Set(excluded);
 const available=picks.filter(p=>byId.has(p[0])&&!blocked.has(p[0]));
 if(!available.length)throw Error('編成対応の所持ピックがありません。');
 const ids=new Set(available.map(p=>p[0]));
 const preserved=rows.filter(r=>!ids.has(r.id)&&r.carry>0);
 const unsupported=rows.filter(r=>!picks.some(p=>p[0]===r.id));
 const cases=[...enemies.map(e=>({name:e[1],es:[e],focus:e[0]})),...Object.entries(areas).map(([name,st])=>({name,es:enemies.filter(e=>st.includes(e[0])),focus:'all'}))].filter(c=>c.es.length);
 const states=[...new Map((profiles.length?profiles:[{}]).map(x=>{const n=xtTraining.normalize(x),k=JSON.stringify(Object.keys(n).sort());return [k,n];})).values()];
 const tasks=[];
 for(const completed of states){
  for(const c of cases)tasks.push({c,completed,mode:'power'});
  if(available.some(p=>xtTraining.isEligible(p[0])&&completed[p[0]]!==true)){
   const mode=trainingMode==='training'?'training':'balance';
   for(const c of cases)tasks.push({c,completed,mode});
  }
 }
 const freq=new Map(),scenarios=[];
 for(let i=0;i<tasks.length;i++){
  const {c,completed,mode}=tasks[i];
  const result=planner(available,c.es,c.focus,owned,()=>1,false,false,pickStats,areaGuide.battleWeights(c.es.map(e=>e[0]),prefs,owned,areaMode),includeTreasure,useTraining?completed:{},{mode,completed,primaryOnly:true});
  const team=result.primary.map(p=>p[0]);
  if(!team.length||team.some(id=>!ids.has(id)))throw Error('所持ピックの評価に失敗しました。');
  for(const id of team){const n=freq.get(id)||{power:0,training:0};n[mode==='power'?'power':'training']++;freq.set(id,n);}
  scenarios.push({name:c.name,mode,team});
  progress({done:i+1,total:tasks.length,name:c.name});
 }
 const ordered=[...freq].sort(([a,x],[b,y])=>y.power-x.power||y.training-x.training||Number(byId.get(b).carry>0)-Number(byId.get(a).carry>0)||a.localeCompare(b));
 const next=Object.fromEntries(rows.map(r=>[r.id,0]));
 for(const r of preserved)next[r.id]=r.carry;
 let total=preserved.reduce((sum,r)=>sum+r.carry,0);
 for(const [id] of ordered)if(total<cap){next[id]=1;total++;}
 return {next,reasons:Object.fromEntries(freq),preserved:preserved.map(r=>r.id),unsupported:unsupported.map(r=>r.id),scenarios:scenarios.length,missingScenarios:scenarios.filter(s=>s.team.some(id=>next[id]===0)).length,omitted:ordered.filter(([id])=>!next[id]).map(([id])=>id),available:available.length,profiles:states.length};
}
