/* Local-only carry recommendation. No target count or gimmick quota.
 * Every candidate is an actually owned, catalog-supported, non-excluded pick.
 * The score model is heuristic, not measured cabinet damage.
 */
function friendaCarryPlan(input,progress=()=>{},planner=battlePlanner){
 const {picks,enemies,areas,records,excluded=[],owned=[],prefs={},areaMode='balance',includeTreasure=true,useTraining=true,trainingMode='power',damageModel='confirmed',profiles=[{}],pair=false,expanded=true}=input;
 const cap=96,rows=records.filter(r=>r.home+r.carry>0),byId=new Map(rows.map(r=>[r.id,r])),blocked=new Set(excluded);
 const supported=picks.filter(p=>Number.isFinite(pickStats[p[0]]?.attack)&&pickStats[p[0]].attack>0);
 const available=supported.filter(p=>byId.has(p[0])&&!blocked.has(p[0]));
 if(!available.length)throw Error('編成対応の所持ピックがありません。');
 const ids=new Set(available.map(p=>p[0]));
 const preserved=rows.filter(r=>!ids.has(r.id)&&r.carry>0);
 const unsupported=rows.filter(r=>!supported.some(p=>p[0]===r.id));
 const base=[...enemies.map(e=>({name:e[1],es:[e],focus:e[0],kind:'base'})),...Object.entries(areas).map(([name,st])=>({name,es:enemies.filter(e=>st.includes(e[0])),focus:'all',kind:'base'}))].filter(c=>c.es.length);
 const focusCases=[];
 if(expanded){
  for(const c of base.filter(c=>c.focus==='all'&&c.es.length>1)){
   for(const e of c.es)focusCases.push({name:c.name+'・'+e[1]+'狙い',es:c.es,focus:e[0],kind:'focus',area:c.name});
  }
 }
 const rawProfiles=(profiles.length?profiles:[{}]).map(x=>xtTraining.normalize(x));
 const states=[...new Map(rawProfiles.map(n=>[JSON.stringify(Object.keys(n).sort()),n])).values()];
 const profileKey=n=>JSON.stringify(Object.keys(n).sort());
 const untrained=completed=>available.some(p=>xtTraining.isEligible(p[0])&&completed[p[0]]!==true);
 const tasks=[];
 for(let profile=0;profile<states.length;profile++){
  const completed=states[profile];
  for(const c of base)tasks.push({c,completed,mode:'power',profile});
  if(untrained(completed)){
   const mode=trainingMode==='training'?'training':'balance';
   for(const c of base)tasks.push({c,completed,mode,profile});
  }
  for(const c of focusCases)tasks.push({c,completed,mode:'power',profile});
  // Add focused training when the user's actual mode requests it. Do not
  // double every focused calculation just to fill empty trunk slots.
  if(trainingMode!=='power'&&untrained(completed)){
   for(const c of focusCases)tasks.push({c,completed,mode:trainingMode,profile});
  }
 }
 // No quantified post-training stats: do not run invented future-power cases.
 if(expanded&&includeTreasure&&enemies.length){
  const unique=new Map();
  for(const t of treasureGuide.rows){
   const key=t[2].slice().sort().join('|');
   if(!unique.has(key))unique.set(key,{names:[],types:t[2]});
   unique.get(key).names.push(t[1]);
  }
  // Individual early matchup while retaining all-ST late coverage.
  // Use the active trainer rather than multiplying every identical typing
  // by every registered trainer.
  for(const t of unique.values())tasks.push({c:{name:'序盤・'+t.names.join('／'),es:enemies,focus:'all',kind:'treasure',earlyTypes:t.types},completed:rawProfiles[0],mode:'power',profile:states.findIndex(n=>profileKey(n)===profileKey(rawProfiles[0]))});
 }
 if(expanded&&pair){
  // Two physical players: one profile's first team is fixed, then optimize
  // the second using remaining copies. This is not a joint six-pick optimum.
  const other=xtTraining.normalize(input.partnerProfile??rawProfiles[1]??rawProfiles[0]);
  for(const c of base)tasks.push({c:{...c,kind:'pair',name:c.name+'・親子同時'},completed:rawProfiles[0],partner:other,mode:'power',profile:states.findIndex(n=>profileKey(n)===profileKey(rawProfiles[0]))});
 }
 const freq=new Map(),scenarios=[],legacy=new Set(),seedMap=new Map(),required=new Map(),baseResults=new Map(),caseCache=new Map();
 const reason=id=>{if(!freq.has(id))freq.set(id,{power:0,training:0,focused:0,treasure:0,future:0,reserve:0,paired:0});return freq.get(id);};
 const need=(id,count=1)=>required.set(id,Math.max(required.get(id)||0,count));
 const caseKey=(es,focus,mode,completed)=>JSON.stringify([es.map(e=>e[0]),focus,mode,profileKey(completed)]);
 function run(pool,c,completed,mode,seed,nearReserves=false){
  const key=JSON.stringify([pool===available?'all':pool.map(p=>p[0]),c.es.map(e=>e[0]),c.focus,mode,profileKey(completed),nearReserves,c.earlyTypes||null]);
  if(caseCache.has(key))return caseCache.get(key);
  const value=planner(pool,c.es,c.focus,owned,()=>1,false,false,pickStats,areaGuide.battleWeights(c.es.map(e=>e[0]),prefs,owned,areaMode),includeTreasure,useTraining?completed:{},{mode,completed,damageModel:friendaDamageModel(damageModel),primaryOnly:true,nearReserves,earlyTargetTypes:c.earlyTypes,seed});
  caseCache.set(key,value);return value;
 }
 function teamIds(result){
  const team=result.primary.map(p=>p[0]);
  if(team.some(id=>!ids.has(id))||new Set(team).size!==team.length)throw Error('所持ピックの評価に失敗しました。');
  return team;
 }
 for(let i=0;i<tasks.length;i++){
  const {c,completed,mode,profile,partner}=tasks[i];
  const key=caseKey(c.es,c.focus,mode,completed);
  let result,team,paired=[],combined={},reserves=[];
  if(c.kind==='pair'){
   const first=baseResults.get(key)||run(available,c,completed,mode);
   team=teamIds(first);result=first;
   const remaining=available.filter(p=>!team.includes(p[0])||byId.get(p[0]).home+byId.get(p[0]).carry>=2);
   if(remaining.length)paired=teamIds(run(remaining,c,partner,mode));
   for(const id of [...team,...paired])combined[id]=(combined[id]||0)+1;
   for(const [id,n] of Object.entries(combined)){need(id,n);reason(id).paired++;}
  }else{
   const reuse=c.kind==='base'?baseResults.get(key):null;
   const seed=seedMap.get(caseKey(c.es,'all',mode,completed))||seedMap.get(caseKey(c.es,'all','power',completed));
   // Retain exact old base choices (no seed); later focused searches use an
   // incumbent for pruning only. Reserves are useful for current ST cases.
   result=reuse||run(available,c,completed,mode,c.kind==='base'?undefined:seed,expanded&&mode==='power'&&(c.kind==='base'||c.kind==='focus'));
   team=teamIds(result);
   if(c.kind==='base'){baseResults.set(key,result);for(const id of team)legacy.add(id);}
   if(c.focus==='all'&&!c.earlyTypes)seedMap.set(key,team);
   const category=c.kind==='future'?'future':c.kind==='treasure'?'treasure':c.kind==='focus'?'focused':mode==='power'?'power':'training';
   for(const id of team){reason(id)[category]++;need(id);combined[id]=1;}
   for(const x of result.reserves||[]){
    if(!ids.has(x.id)||team.includes(x.id)||!Number.isFinite(x.ratio)||x.ratio<.95-1e-9)continue;
    const info=reason(x.id);info.reserve++;info.reserveBestRatio=Math.max(info.reserveBestRatio||0,x.ratio);need(x.id);reserves.push(x);
   }
  }
  if(!team.length)throw Error('所持ピックの評価に失敗しました。');
  scenarios.push({name:c.name,kind:c.kind,mode,profile,team,paired,required:combined,reserves,value:Number.isFinite(result.value)?result.value:null,assignedModes:result.assignedModes||{}});
  progress({done:i+1,total:tasks.length,name:c.name});
 }
 // Preserve the old manual/unsupported carry. Core current teams outrank
 // optional specialists. No arbitrary minimum number of carried picks.
 const next=Object.fromEntries(rows.map(r=>[r.id,0]));
 for(const r of preserved)next[r.id]=r.carry;
 let total=preserved.reduce((sum,r)=>sum+r.carry,0);
 const tier=x=>x.power+x.training+x.focused>0?0:x.paired>0?1:x.treasure+x.future>0?2:3;
 const ordered=[...freq].sort(([a,x],[b,y])=>tier(x)-tier(y)||y.power-x.power||y.focused-x.focused||y.training-x.training||y.paired-x.paired||y.treasure-x.treasure||y.future-x.future||y.reserve-x.reserve||(y.reserveBestRatio||0)-(x.reserveBestRatio||0)||Number(byId.get(b).carry>0)-Number(byId.get(a).carry>0)||a.localeCompare(b));
 // Reserve-only alternatives must not consume capacity needed by the
 // actual primary/paired/early scenario picks (including a second copy).
 for(const [id,info] of ordered)if(tier(info)<3&&total<cap){next[id]=1;total++;}
 for(const [id] of ordered)if(next[id]&&required.get(id)>1&&total<cap){next[id]++;total++;}
 // Cover distinct attack roles, not every similar-scoring pick.
 const roles=new Map();
 for(const [i,s] of scenarios.entries()){
  for(const candidate of s.reserves){
   for(const swap of candidate.swaps??[candidate]){
    if(!s.team.includes(swap.out)||!Number.isFinite(swap.ratio)||swap.ratio<.95-1e-9)continue;
    for(const role of swap.roles??[]){
     if(!Number.isFinite(role.powerRatio)||role.powerRatio<.95-1e-9)continue;
     const key=i+'|'+swap.out+'|'+role.phase;
     if(!roles.has(key))roles.set(key,new Map());
     roles.get(key).set(candidate.id,{ratio:swap.ratio,powerRatio:role.powerRatio});
    }
   }
  }
 }
 // A carried substitute is adequate only if near the best for this role.
 for(const options of roles.values()){
  const bestPower=Math.max(...Array.from(options.values(),x=>x.powerRatio));
  for(const [id,quality] of options)if(quality.powerRatio<bestPower*.95-1e-9)options.delete(id);
 }
 const outstanding=new Map([...roles].filter(([key,options])=>!Array.from(options.keys()).some(id=>next[id]>0)));
 while(outstanding.size&&total<cap){
  const benefits=new Map();
  for(const options of outstanding.values())for(const [id,quality] of options){
   if(next[id]||!ids.has(id))continue;
   const x=benefits.get(id)||{count:0,power:0,team:0};x.count++;x.power+=quality.powerRatio;x.team+=quality.ratio;benefits.set(id,x);
  }
  const best=[...benefits].sort(([a,x],[b,y])=>y.count-x.count||y.power/y.count-x.power/x.count||y.team/y.count-x.team/x.count||Number(byId.get(b).carry>0)-Number(byId.get(a).carry>0)||a.localeCompare(b))[0];
  if(!best)break;
  const [id]=best;next[id]=1;total++;
  for(const [key,options] of outstanding)if(options.has(id))outstanding.delete(key);
 }
 const missingScenarios=scenarios.filter(s=>Object.entries(s.required).some(([id,n])=>(next[id]||0)<n)||s.kind==='pair'&&s.paired.length<Math.min(3,available.length)).length;
 const legacyCount=legacy.size+preserved.reduce((n,r)=>n+r.carry,0);
 return {next,reasons:Object.fromEntries(freq),preserved:preserved.map(r=>r.id),unsupported:unsupported.map(r=>r.id),excluded:rows.filter(r=>blocked.has(r.id)).map(r=>r.id),scenarios:scenarios.length,scenarioDetails:scenarios,legacyCount,legacyIds:[...legacy],missingScenarios,omitted:ordered.filter(([id,info])=>tier(info)<3&&(next[id]||0)<(required.get(id)||1)).map(([id])=>id),redundantReserves:ordered.filter(([id,info])=>tier(info)===3&&!next[id]).map(([id])=>id),reserveRoles:roles.size,uncoveredReserveRoles:outstanding.size,available:available.length,profiles:states.length,pair,expanded,damageModel:friendaDamageModel(damageModel)};
}
