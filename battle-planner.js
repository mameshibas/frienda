/* XT3 five-turn heuristic; no external dependencies.
 * Rules: https://pokemonfrienda.com/howto/9.html (repeat attack: no roulette, not prohibited)
 * https://pokemonfrienda.com/howto/13.html (Z first attack, once per play)
 * https://pokemonfrienda.com/howto/18.html (tag first attack)
 * Numerical weights remain a comparison model, not measured cabinet damage.
 */
function friendaChooseOpening(best3,best4,best5,arrivals){
  let value=-Infinity,opening=-1,third=-1;
  // Until T3 is revealed, T4 and T5 scenarios must share all three early choices.
  for(let k=0;k<27;k++){
    const i=Math.floor(k/3);
    const v=arrivals[0].w*best3[i]+arrivals[1].w*best4[k]+arrivals[2].w*best5[k];
    if(v>value){value=v;opening=i;third=k;}
  }
  return {value,opening,third};
}
// Attack-sequence templates depend only on group order and the fixed five-turn
// model, not on enemy, inventory, training, or user settings. Reuse across cases.
const friendaTemplateCache=new Map();
const battlePlanner = function battlePlanner(picks,enemies,targetId,owned,avail,unknown,showReserve,stats={},interest={},includeTreasure=false,trainedXT={},trainingOptions={}){
  // All multipliers are heuristic comparison weights, not cabinet damage values.
  const groups=['M','T','Z','D','B'], allGroups=[...groups,'N'], arrivals=[{turn:3,w:.25},{turn:4,w:.40},{turn:5,w:.35}];
  const boosts={M:1.35,T:1.25,D:1.55,Z:1.80,B:1.60,N:1};
  const types={
    'ノーマル':[['かくとう'],[],['ゴースト']],
    'どく':[['じめん','エスパー'],['かくとう','どく','むし','くさ','フェアリー'],[]],
    'ドラゴン':[['こおり','ドラゴン','フェアリー'],['ほのお','みず','くさ','でんき'],[]],
    'こおり':[['ほのお','かくとう','いわ','はがね'],['こおり'],[]],
    'エスパー':[['むし','ゴースト','あく'],['かくとう','エスパー'],[]],
    'ゴースト':[['ゴースト','あく'],['どく','むし'],['ノーマル','かくとう']],
    'くさ':[['ほのお','こおり','どく','ひこう','むし'],['みず','でんき','くさ','じめん'],[]],
    'ほのお':[['みず','じめん','いわ'],['ほのお','くさ','こおり','むし','はがね','フェアリー'],[]],
    'かくとう':[['ひこう','エスパー','フェアリー'],['むし','いわ','あく'],[]],
    'みず':[['でんき','くさ'],['ほのお','みず','こおり','はがね'],[]],
    'じめん':[['みず','くさ','こおり'],['どく','いわ'],['でんき']],
    'でんき':[['じめん'],['でんき','ひこう','はがね'],[]]
  };
  // Offline research only: alternative affinity curves for sensitivity tests.
  // Unset/unknown values preserve the production curve exactly. No fitted
  // coefficients are implied by these scenarios.
  const affinity=trainingOptions.researchAffinity;
  const matchFactor=x=>{
    if(affinity==='step-1.3'||affinity==='step-2'){
      const step=affinity==='step-1.3'?1.3:2;
      return x===0?0:Math.pow(step,Math.log2(x));
    }
    return treasureGuide.factor(x);
  };
  const phases={et:[['どく','ドラゴン']],sn:[['ノーマル']],cw:[['エスパー','こおり']],cb:[['エスパー','ゴースト']],sc:[['くさ'],['くさ','ドラゴン']],bl:[['ほのお','かくとう']],sw:[['みず','じめん']],re:[['ほのお','ドラゴン'],['ほのお']],ze:[['でんき','ドラゴン'],['でんき']],me:[['エスパー']]};
  function matchup(move,e){
    const ph=phases[e[0]];
    if(!ph)return e[2].includes(move)?matchFactor(2):1;
    const raw=ts=>ts.reduce((m,t)=>{const [w,r,z]=types[t];return m*(z.includes(move)?0:w.includes(move)?2:r.includes(move)?.5:1)},1);
    return ph.reduce((s,t)=>s+matchFactor(raw(t)),0)/ph.length;
  }
  const pool=[...new Map(picks.filter(p=>avail(p)>0||unknown&&avail(p)===0).map(p=>[p[0],p])).values()];
  const originals=new Map(pool.map(p=>[p[0],p]));
  const normal=new Map(pool.filter(p=>p[3]!=='N').map(p=>[p[0],[...p.slice(0,3),'N',...p.slice(4)]]));
  const variants=[...pool,...normal.values()];
  // A physical pick may be selected once. Choose the activation owner for
  // every represented gimmick before the battle; the others attack normally.
  function assignments(team){
    let list=[team.slice()];
    for(const g of groups){
      const members=team.map((p,i)=>p[3]===g?i:-1).filter(i=>i>=0);
      if(members.length<2)continue;
      list=list.flatMap(row=>members.map(owner=>row.map((p,i)=>members.includes(i)&&i!==owner?normal.get(p[0]):p)));
    }
    return list;
  }
  const mode=['balance','training'].includes(trainingOptions.mode)?trainingOptions.mode:'power';
  const priority=mode!=='power',completed=trainingOptions.completed??trainedXT;
  const growing=p=>avail(originals.get(p[0]))===1&&xtTraining.isEligible(p[0])&&completed[p[0]]!==true;
  const growingCount=team=>team.filter(growing).length;
  const budget=mode==='training'?.15:mode==='balance'?.08:0;
  // Energy is a fallback, not the primary measure when move stats are available.
  const strength=p=>{
    const trained=xtTraining.isEligible(p[0])&&trainedXT[p[0]]===true;
    const s=stats[p[0]],energy=(p[4]||(p[0].startsWith('3-3-0')?300:260))/300*(trained?xtTraining.energyRatio:1);
    if(!s||!(s.attack>0&&s.power>0&&s.accuracy>0))return energy;
    const power=s.power*(['3-2-005','3-3-025'].includes(p[0])?2:1); // Double Iron Bash has two hits.
    const attack=Math.pow(s.attack*(trained?xtTraining.attackRatio:1)*power*(trained?100:s.accuracy)/100/15000,.75);
    const bulk=Math.sqrt(s.hp*(s.def+s.spdef)/2/(190*115));
    return (.85*attack+.15*(p[4]?energy:attack))*(.92+.08*Math.min(1.6,Math.max(.5,bulk)));
  };
  const q=new Map(variants.map(p=>[p,strength(p)*({1:1,2:.96,0:.87}[avail(originals.get(p[0]))]??.87)]));
  const boostRatio=p=>{
    const s=stats[p[0]],g=p[3],trained=xtTraining.isEligible(p[0])&&trainedXT[p[0]]===true;
    if(g==='N')return 1;
    if(g==='B')return boosts.B; // a single successful first-attack tag, not double the actual damage
    if(p[0]==='3-2-005')return 1.15; // conservative estimate for a single boosted attack replacing the two-hit normal move
    if(s?.boostPower>0&&s.boostAccuracy>0&&s.power>0&&s.accuracy>0){
      const ratio=Math.pow(s.boostPower*(trained?100:s.boostAccuracy)/(s.power*(trained?100:s.accuracy)),.75);
      return Math.max(1,ratio)*(g==='M'?boosts.M:1);
    }
    return boosts[g];
  };
    const weights=enemies.map(e=>Number.isFinite(interest[e[0]])&&interest[e[0]]>0?interest[e[0]]:owned.includes(e[0])?.85:1.25),sum=weights.reduce((a,b)=>a+b,0)||1;
  for(let i=0;i<weights.length;i++)weights[i]=weights[i]/sum*(targetId==='all'||!enemies.some(e=>e[0]===targetId)?1:.35)+(enemies[i][0]===targetId?.65:0);
  // A tag attack can have a different partner type. Both moves contribute;
  // use their equal-weight matchup as a provisional proxy, not a known split.
  // Normal attacks and unassigned gimmicks always use the original move type.
  const partner=p=>p[3]==='B'?stats[p[0]]?.partnerType||p[2]:p[2];
  const tagMatch=(p,e)=>(matchup(p[2],e)+matchup(partner(p),e))/2;
  const lateValues=new Map(variants.map(p=>[p,enemies.map(e=>q.get(p)*matchup(p[2],e))]));
  const hits=new Map(variants.map(p=>[p,enemies.map(e=>Number(e[2].includes(p[2]))+Number((e[3]||e[2]).includes(p[2])))]));
  // Equal-weight reference opponents, not area-specific encounter odds.
  const treasureRows=includeTreasure?treasureGuide.rows:[];
  const treasureHits=new Map(variants.map(p=>[p,treasureRows.map(t=>treasureGuide.raw(p[2],t[2]))]));
  const earlyTarget=Array.isArray(trainingOptions.earlyTargetTypes)&&trainingOptions.earlyTargetTypes.length?trainingOptions.earlyTargetTypes:null;
  // An individual treasure matchup is an early-battle scenario, not a substitute
  // for the ST that can appear later. Use the existing type proxy, not measured damage.
  const earlyScale=new Map(variants.map(p=>[p,earlyTarget?.4+.6*matchFactor(treasureGuide.raw(p[2],earlyTarget)):treasureRows.length?.4+.6*treasureHits.get(p).reduce((s,v)=>s+matchFactor(v),0)/treasureRows.length:1]));
  const partnerEarly=new Map(variants.map(p=>[p,partner(p)===p[2]?earlyScale.get(p):earlyTarget?.4+.6*matchFactor(treasureGuide.raw(partner(p),earlyTarget)):treasureRows.length?.4+.6*treasureRows.reduce((sum,t)=>sum+matchFactor(treasureGuide.raw(partner(p),t[2])),0)/treasureRows.length:1]));
  const boostedEarly=p=>(earlyScale.get(p)+partnerEarly.get(p))/2;
  const earlyBase=new Map(variants.map(p=>[p,q.get(p)*earlyScale.get(p)]));
  const earlyBonus=new Map(variants.map(p=>[p,q.get(p)*(boostRatio(p)/boosts[p[3]]*boostedEarly(p)-earlyScale.get(p))]));
  const templates=friendaTemplateCache,memo=new Map();
  function getTemplates(gs){
    const key=gs.join('');if(templates.has(key))return templates.get(key);
    const n=gs.length,result=[];
    for(const arrival of arrivals){
      const a=arrival.turn-1,buckets=new Map();
      function visit(seq){
        const t=seq.length;
        if(t===5){
          const first=Array(n).fill(-1),early=[0,0,0],late=[0,0,0],earlyBoost=[0,0,0],lateBoost=[0,0,0],modes=[],fatigues=[];
          for(let i=0;i<5;i++){
            const j=seq[i],g=gs[j],fresh=first[j]===-1;
            if(fresh)first[j]=i;
            const boosted=g==='M'||g==='T'||g==='D'&&i-first[j]<3||(g==='Z'||g==='B')&&fresh;
            const tired=i>0&&seq[i-1]===j;
            const coef=(boosted?boosts[g]:1)*(tired?.65:1);
            (i<a?early:late)[j]+=coef*(i<a?1:1.45);
            if(boosted)(i<a?earlyBoost:lateBoost)[j]+=coef*(i<a?1:1.45);
            modes.push(boosted?g:'N');fatigues.push(tired);
          }
          const prefix=seq.slice(0,a).join(''),opening=seq[0]*3+seq[1],third=a>=3?opening*3+seq[2]:-1;
          if(!buckets.has(prefix))buckets.set(prefix,{opening,third,plans:[]});
          buckets.get(prefix).plans.push({seq,early,late,earlyBoost,lateBoost,modes,fatigues});
          return;
        }
        for(let j=0;j<n;j++){
          // A tired pick can still attack; keep the existing heuristic roulette-loss penalty.
          visit([...seq,j]);
        }
      }
      visit([]);result.push({turn:arrival.turn,w:arrival.w,buckets:[...buckets.values()]});
    }
    templates.set(key,result);return result;
  }
  const canonical=t=>t.slice().sort((p,r)=>allGroups.indexOf(p[3])-allGroups.indexOf(r[3])||p[0].localeCompare(r[0]));
  function teamExtras(team){
    let coverage=0;
    for(let i=0;i<enemies.length;i++){let c=0,b=0;for(const p of team){const v=hits.get(p)[i];if(v)c++;if(v===2)b++;}
      coverage+=weights[i]*((c>0?.8:0)+(c>=2?.55:0)+(b>0?.3:0)+(b>=2?.25:0));
    }
    // Early opponents are unknown; usable attacker and move-type diversity reduce risk.
    const earlyTeam=team;
    const flexibility=.40*earlyTeam.length+.45*new Set(earlyTeam.map(p=>p[2])).size;
    // Reward complementary early attackers; Z can be used before ST if advantageous.
    let treasureCoverage=0;
    if(treasureRows.length){
      const early=treasureGuide.usable(team);
      for(let i=0;i<treasureRows.length;i++){
        let hits=0,best=0;
        for(const p of early){const v=treasureHits.get(p)[i];if(v>1)hits++;best=Math.max(best,v);}
        treasureCoverage+=(hits>0?1.25:0)+(hits>1?.35:0)-(best<1?.65:0);
      }
      treasureCoverage/=treasureRows.length;
    }
    return {bonus:coverage+flexibility+treasureCoverage,risk:1};
  }
  // Optimistic bound: every gimmick could stay boosted, ignore fatigue across
  // the early/ST boundary, and allow each scenario to know the future.
  // For each adjacent pair, even with consecutive attacks, its score cannot
  // exceed best + max(secondBest, best*0.65). Hence this never drops a team
  // which can beat the incumbent under the existing model.
  const upperPower=new Map(variants.map(p=>[p,q.get(p)*Math.max(1,boostRatio(p))]));
  const upperEarly=new Map(variants.map(p=>[p,Math.max(q.get(p)*earlyScale.get(p),q.get(p)*boostRatio(p)*boostedEarly(p))]));
  const upperLate=new Map(variants.map(p=>[p,enemies.map(e=>Math.max(q.get(p)*matchup(p[2],e),q.get(p)*boostRatio(p)*tagMatch(p,e)))]));
  const lateBonus=new Map(variants.map(p=>[p,enemies.map(e=>q.get(p)*(boostRatio(p)/boosts[p[3]]*tagMatch(p,e)-matchup(p[2],e)))]));
  function segmentBound(values,n){
    let a=0,b=0;
    for(const v of values){if(v>a){b=a;a=v;}else if(v>b)b=v;}
    return Math.ceil(n/2)*a+Math.floor(n/2)*Math.max(b,.65*a);
  }
  function upperBound(team,cut=-Infinity){
    const early=team.map(p=>upperEarly.get(p));
    const eb=arrivals.reduce((v,a)=>v+a.w*segmentBound(early,a.turn-1),0);
    let late=0;
    for(let i=0;i<enemies.length;i++){
      const vals=team.map(p=>upperLate.get(p)[i]);
      late+=weights[i]*arrivals.reduce((v,a)=>v+a.w*segmentBound(vals,6-a.turn),0)*1.45;
    }
    // Bonus caps (coverage 1.9, flexibility 2.55, treasure 1.6).
    if(eb+late+6.05<cut-1e-9)return -Infinity;
    const x=teamExtras(team);
    return (eb+late+x.bonus)*x.risk;
  }
  function evaluateAssigned(t,detail=false){
    if(!t.length)return {value:0,turns:[],target:null};
    const team=canonical(t),key=team.map(p=>p[0]+':'+p[3]).join('|');if(!detail&&memo.has(key))return {value:memo.get(key)};
    const n=team.length,base=team.map(p=>earlyBase.get(p)),bonus=team.map(p=>earlyBonus.get(p));while(base.length<3){base.push(0);bonus.push(0);}
    const targetPowers=enemies.map((e,i)=>[...team.map(p=>lateValues.get(p)[i]),0,0].slice(0,3));
    const targetBonus=enemies.map((e,i)=>[...team.map(p=>lateBonus.get(p)[i]),0,0].slice(0,3));
    const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
    const best3=Array(9).fill(-Infinity),best4=Array(27).fill(-Infinity),best5=Array(27).fill(-Infinity),example=Array(27).fill(null);
    for(const scenario of getTemplates(team.map(p=>p[3]))){
      const best=scenario.turn===3?best3:scenario.turn===4?best4:best5;
      for(const bucket of scenario.buckets){
        const early=bucket.plans.map(p=>dot(p.early,base)+dot(p.earlyBoost,bonus));
        let val=0;
        for(let e=0;e<enemies.length;e++){
          let v=-Infinity;
          for(let j=0;j<bucket.plans.length;j++){const x=early[j]+dot(bucket.plans[j].late,targetPowers[e])+dot(bucket.plans[j].lateBoost,targetBonus[e]);if(x>v)v=x;}
          val+=weights[e]*v;
        }
        const key=scenario.turn===3?bucket.opening:bucket.third;
        if(val>best[key]){best[key]=val;if(detail&&scenario.turn===4)example[key]=bucket;}
      }
    }
    const opening=friendaChooseOpening(best3,best4,best5,arrivals);
    const extra=teamExtras(team);
    const value=(opening.value+extra.bonus)*extra.risk;
    memo.set(key,value);
    if(!detail)return {value};
    let target=enemies.findIndex(e=>e[0]===targetId);if(target<0)target=weights.indexOf(Math.max(...weights));
    const bucket=example[opening.third];let plan=null,high=-Infinity;
    const planValue=p=>dot(p.early,base)+dot(p.earlyBoost,bonus)+dot(p.late,targetPowers[target])+dot(p.lateBoost,targetBonus[target]);
    if(bucket&&target>=0){
      for(const p of bucket.plans){const v=planValue(p);if(v>high){high=v;plan=p;}}
      // Favor actually attacking with different training picks when the example is close in strength.
      if(priority&&plan){
        const used=p=>new Set(p.seq.filter(j=>growing(team[j]))).size;
        let count=used(plan),bestValue=high;
        for(const p of bucket.plans){const v=planValue(p),n=used(p);if(v>=high*(1-budget/2)&&(n>count||n===count&&v>bestValue)){count=n;bestValue=v;plan=p;}}
      }
    }
    return {value,target:enemies[target]||null,turns:plan?plan.seq.map((j,i)=>({turn:i+1,pick:originals.get(team[j][0]),mode:plan.modes[i],tired:plan.fatigues[i]})):[],assignedModes:Object.fromEntries(team.map(p=>[p[0],p[3]]))};
  }
  const physicalMemo=new Map();
  function evaluate(t,detail=false){
    if(!t.length)return {value:0,turns:[],target:null,assignedModes:{}};
    const key=t.map(p=>p[0]).sort().join('|');
    let best=physicalMemo.get(key);
    if(!best){
      best={value:-Infinity,assignment:null};
      for(const a of assignments(t)){
        if(upperBound(a,best.value)<best.value-1e-9)continue;
        const v=evaluateAssigned(a).value;
        if(v>best.value)best={value:v,assignment:a};
      }
      physicalMemo.set(key,best);
    }
    return detail?evaluateAssigned(best.assignment,true):{value:best.value};
  }
  // Selection is by distinct pick ID, not gimmick. For the same type and
  // gimmick, only prune when at least three other picks dominate both modes:
  // one or two dominators could already occupy the other physical slots.
    const frontier=new Map();
  for(const p of pool){
    const k=p[3]+'|'+p[2]+'|'+partner(p);if(!frontier.has(k))frontier.set(k,[]);frontier.get(k).push(p);
  }
  const keep=ps=>ps.filter((p,i)=>ps.filter((r,j)=>r!==p&&q.get(r)>=q.get(p)&&upperPower.get(r)>=upperPower.get(p)&&(q.get(r)>q.get(p)||upperPower.get(r)>upperPower.get(p)||j<i)).length<3);
  const eligible=[...frontier.values()].flatMap(keep);
  const slots=Math.min(3,eligible.length);
  let primary=[],high=-Infinity;
  function visit(candidates,start,t,handle){
    if(t.length===slots){handle(t);return;}
    for(let i=start;i<=candidates.length-(slots-t.length);i++)visit(candidates,i+1,[...t,candidates[i]],handle);
  }
  // The seed only supplies an incumbent; the full eligible search still runs.
  if(Array.isArray(trainingOptions.seed)&&trainingOptions.seed.length===slots){
    const seed=trainingOptions.seed.map(id=>eligible.find(p=>p[0]===id));
    if(seed.every(Boolean)&&new Set(seed).size===slots){const v=evaluate(seed).value;if(Number.isFinite(v)){high=v;primary=seed.slice();}}
  }
  if(slots)visit(eligible,0,[],t=>{
    if(upperBound(t,high)<high-1e-9)return;
    const v=evaluate(t).value;
    if(v>high){high=v;primary=t.slice();}
  });
  const baseline=primary.slice(),baselineValue=high;
  const focusIndex=enemies.findIndex(e=>e[0]===targetId);
  const coverageSafe=t=>enemies.every((e,i)=>{
    const before=baseline.map(p=>hits.get(p)[i]),after=t.map(p=>hits.get(p)[i]);
    return (!before.some(v=>v>0)||after.some(v=>v>0))&&(i!==focusIndex||!before.includes(2)||after.includes(2));
  });
  if(priority&&slots&&pool.some(growing)){
    // A training candidate may be weaker than a non-training pick of the same type and gimmick.
    // Retain a separate small frontier so it is not pruned before team selection.
    const extra=[...frontier.values()].flatMap(ps=>keep(ps.filter(growing)));
    const expanded=[...new Set([...eligible,...extra])];
    let bestCount=growingCount(primary);
    // Search once. The maximum count wins only inside the stated strength/coverage guardrails.
    visit(expanded,0,[],t=>{
      const count=growingCount(t);
      if(count<bestCount||!coverageSafe(t))return;
      const threshold=count===bestCount?Math.max(high,baselineValue*(1-budget)):baselineValue*(1-budget);
      if(upperBound(t,threshold)<threshold-1e-9)return;
      const v=evaluate(t).value;
      if(v<baselineValue*(1-budget))return;
      if(count>bestCount||count===bestCount&&v>high){bestCount=count;high=v;primary=t.slice();}
    });
  }
  if(Array.isArray(trainingOptions.researchTeam)){
    const ids=trainingOptions.researchTeam;
    if(ids.length!==slots||new Set(ids).size!==ids.length||ids.some(id=>!originals.has(id)))throw Error('Invalid research team');
    primary=ids.map(id=>originals.get(id));
  }
  const plan=evaluate(primary,true);
  const first=p=>{const i=plan.turns.findIndex(t=>t.pick===p);return i<0?99:i;};
  primary.sort((p,r)=>first(p)-first(r)||q.get(r)-q.get(p));
  function bestSwap(p){
    if(!primary.length)return {value:evaluate([p]).value,out:null};
    if(primary.includes(p))return {value:plan.value,out:null};
    if(primary.length<3)return {value:evaluate([...primary,p]).value,out:null};
    let best={value:-Infinity,out:null};
    for(const out of primary){const team=primary.map(x=>x===out?p:x);if(upperBound(team,best.value)<best.value-1e-9)continue;const v=evaluate(team).value;if(v>best.value)best={value:v,out};}
    return best;
  }
  if(trainingOptions.primaryOnly){
    const result={primary,turns:plan.turns,assignedModes:plan.assignedModes,value:plan.value};
    if(trainingOptions.nearReserves&&primary.length===3){
      // One strongest near-equivalent replacement per physical slot. No
      // minimum quota by gimmick; keep only coverage-preserving alternatives.
      const floor=plan.value*.95,alternatives=[];
      for(const out of primary){
        let best=null,high=floor-1e-9;
        for(const p of pool){
          if(primary.includes(p))continue;
          const team=primary.map(x=>x===out?p:x);
          if(!coverageSafe(team)||upperBound(team,high)<high-1e-9)continue;
          const value=evaluate(team).value;
          if(value+1e-9>=floor&&(!best||value>high+1e-9)){
            high=value;best={id:p[0],out:out[0],value,ratio:plan.value>0?value/plan.value:1};
          }
        }
        if(best)alternatives.push(best);
      }
      result.reserves=alternatives;
    }
    return result;
  }
  const swapScores=new Map(pool.map(p=>[p,bestSwap(p)]));
  const remaining=pool.filter(p=>!primary.includes(p));
  remaining.sort((p,r)=>swapScores.get(r).value-swapScores.get(p).value);
  const reserve=remaining[0],chosen=reserve?[...primary,reserve]:primary.slice();
  const groupResults=allGroups.map(g=>({g,p:pool.filter(p=>p[3]===g).sort((p,r)=>Number(chosen.includes(r))-Number(chosen.includes(p))||swapScores.get(r).value-swapScores.get(p).value).slice(0,chosen.filter(p=>p[3]===g).length+(showReserve?2:1))}));
  return {primary,chosen,groupResults,turns:plan.turns,assignedModes:plan.assignedModes,target:plan.target,swapOut:reserve?swapScores.get(reserve).out:null,value:plan.value,training:{mode,budget,baselineValue,ratio:baselineValue>0?plan.value/baselineValue:1,eligible:pool.filter(growing).length,selected:growingCount(primary),used:new Set(plan.turns.filter(t=>growing(t.pick)).map(t=>t.pick[0])).size}};
};
