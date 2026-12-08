// Opt-in third-party reference data; not an audited arcade stat master.
// Each row points to a transcription in research/damage-evidence.json.
// Missing factors stay missing; no generic gimmick multiplier is inferred.
const friendaDamageReferences=Object.freeze({
"3-2-W02":{"source":"provided-pick-analysis-screens-20","image":1,"power":90,"accuracy":100,"megaAttack":226},
"3-2-L01":{"source":"provided-pick-analysis-screens-20","image":2,"power":110,"accuracy":80,"trainedAttack":190},
"2-5-008":{"source":"provided-pick-analysis-screens-20","image":3,"power":85,"accuracy":100,"megaAttack":203},
"3-3-013":{"source":"provided-pick-analysis-screens-20","image":4,"power":80,"accuracy":100,"boostPower":130,"boostAccuracy":100,"trainedAttack":180},
"3-1-003":{"source":"provided-pick-analysis-screens-20","image":5,"power":100,"accuracy":100,"megaAttack":198},
"P-zeraora-300":{"source":"provided-pick-analysis-screens-20","image":6,"power":100,"accuracy":100,"megaAttack":179},
"3-3-009":{"source":"provided-pick-analysis-screens-20","image":7,"power":100,"accuracy":100},
"P-ogerpon-296":{"source":"provided-pick-analysis-screens-20","image":8,"power":100,"accuracy":100,"trainedAttack":170},
"2-5-006":{"source":"provided-pick-analysis-screens-20","image":9,"power":120,"accuracy":100,"megaAttack":183},
"3-3-011":{"source":"provided-pick-analysis-screens-20","image":10,"power":80,"accuracy":100,"boostPower":130,"boostAccuracy":100,"trainedAttack":180},
"3-2-004":{"source":"provided-pick-analysis-screens-20","image":11,"power":90,"accuracy":100,"boostPower":130,"boostAccuracy":100},
"3-3-015":{"source":"provided-pick-analysis-screens-20","image":12,"power":110,"accuracy":70,"megaAttack":148},
"3-3-003":{"source":"provided-pick-analysis-screens-20","image":13,"power":120,"accuracy":100,"boostPower":140,"boostAccuracy":100},
"2-3-007":{"source":"provided-pick-analysis-screens-20","image":14,"power":120,"accuracy":100,"megaAttack":205},
"3-1-007":{"source":"provided-pick-analysis-screens-20","image":15,"power":100,"accuracy":100},
"3-1-001":{"source":"provided-pick-analysis-screens-20","image":16,"power":85,"accuracy":100},
"2-1-023":{"source":"provided-pick-analysis-screens-20","image":17,"power":95,"accuracy":100},
"2-3-013":{"source":"provided-pick-analysis-screens-20","image":18,"power":95,"accuracy":100},
"2-5-015":{"source":"provided-pick-analysis-screens-20","image":19,"power":80,"accuracy":100,"megaAttack":155},
"3-1-019":{"source":"provided-pick-analysis-screens-20","image":20,"power":80,"accuracy":100,"boostPower":160,"boostAccuracy":100,"trainedAttack":185},
"3-3-007":{"source":"provided-pick-analysis-screens-batch2-20","image":1,"power":80,"accuracy":100,"megaAttack":202},
"2-3-006":{"source":"provided-pick-analysis-screens-batch2-20","image":2,"power":80,"accuracy":100,"megaAttack":200},
"2-4-004":{"source":"provided-pick-analysis-screens-batch2-20","image":3,"power":120,"accuracy":100,"megaAttack":179},
"2-5-003★":{"source":"provided-pick-analysis-screens-batch2-20","image":5,"power":120,"accuracy":100,"megaAttack":215},
"3-3-010":{"source":"provided-pick-analysis-screens-batch2-20","image":6,"power":90,"accuracy":100,"boostPower":185,"boostAccuracy":100},
"3-3-014":{"source":"provided-pick-analysis-screens-batch2-20","image":7,"power":90,"accuracy":100,"megaAttack":212},
"3-1-002":{"source":"provided-pick-analysis-screens-batch2-20","image":8,"power":100,"accuracy":100,"megaAttack":242},
"P-scizor-252":{"source":"provided-pick-analysis-screens-batch2-20","image":9,"power":80,"accuracy":100,"megaAttack":167},
"3-1-016":{"source":"provided-pick-analysis-screens-batch2-20","image":10,"power":90,"accuracy":100},
"2-2-004":{"source":"provided-pick-analysis-screens-batch2-20","image":11,"power":80,"accuracy":100,"megaAttack":179},
"P-ogerpon-292":{"source":"provided-pick-analysis-screens-batch2-20","image":12,"power":100,"accuracy":100},
"3-2-019":{"source":"provided-pick-analysis-screens-batch2-20","image":13,"power":100,"accuracy":80,"boostPower":180,"boostAccuracy":100},
"3-3-019":{"source":"provided-pick-analysis-screens-batch2-20","image":14,"power":100,"accuracy":80,"trainedAttack":170},
"3-2-W01":{"source":"provided-pick-analysis-screens-batch2-20","image":15,"power":80,"accuracy":100,"boostPower":130,"boostAccuracy":100},
"3-2-W03":{"source":"provided-pick-analysis-screens-batch2-20","image":16,"power":90,"accuracy":100,"boostPower":195,"boostAccuracy":100},
"3-3-004":{"source":"provided-pick-analysis-screens-batch2-20","image":17,"power":120,"accuracy":100,"boostPower":140,"boostAccuracy":100},
"3-2-007":{"source":"provided-pick-analysis-screens-batch2-20","image":18,"power":120,"accuracy":100},
"P-charizard-288":{"source":"provided-pick-analysis-screens-batch2-20","image":19,"power":120,"accuracy":100},
"2-5-004★":{"source":"provided-pick-analysis-screens-batch2-20","image":20,"power":100,"accuracy":100,"boostPower":200,"boostAccuracy":100,"megaAttack":261},
"3-1-L03":{"source":"provided-pick-analysis-screens-batch3-13","image":1,"power":100,"accuracy":100,"trainedAttack":211},
"2-5-005":{"source":"provided-pick-analysis-screens-batch3-13","image":3,"power":80,"accuracy":100,"megaAttack":200},
"2-5-009":{"source":"provided-pick-analysis-screens-batch3-13","image":4,"power":120,"accuracy":100},
"3-1-009":{"source":"provided-pick-analysis-screens-batch3-13","image":5,"power":100,"accuracy":100,"boostPower":200,"boostAccuracy":100},
"3-2-005":{"source":"provided-pick-analysis-screens-batch3-13","image":6,"power":120,"accuracy":100,"boostPower":140,"boostAccuracy":100},
"2-5-010":{"source":"provided-pick-analysis-screens-batch3-13","image":7,"power":90,"accuracy":90,"boostPower":190,"boostAccuracy":100},
"2-3-008":{"source":"provided-pick-analysis-screens-batch3-13","image":8,"power":80,"accuracy":100},
"3-2-022":{"source":"provided-pick-analysis-screens-batch3-13","image":10,"power":80,"accuracy":100,"trainedAttack":155},
"3-3-002":{"source":"provided-pick-analysis-screens-batch3-13","image":11,"power":150,"accuracy":90,"boostPower":150,"boostAccuracy":100},
"3-2-001":{"source":"provided-pick-analysis-screens-batch3-13","image":12,"power":100,"accuracy":100},
"P-terapagos-300":{"source":"provided-pick-analysis-screens-batch3-13","image":13,"power":120,"accuracy":100,"trainedAttack":150}
});
function friendaDamageModel(v){return v==='research'?'research':'confirmed';}
function friendaReferenceRating(p,s,trained,active){
 const r=friendaDamageReferences[p[0]];
 if(!r)return s.attack;
 let attack=trained&&r.trainedAttack>0?r.trainedAttack:s.attack;
 if(active&&p[3]==='M'&&r.megaAttack>0)attack=r.megaAttack;
 const power=active&&r.boostPower>0?r.boostPower:r.power;
 const accuracy=trained?100:active&&r.boostPower>0?r.boostAccuracy:r.accuracy;
 // 100 is only the index scale. Missing factors cause no adjustment.
 return attack*(power>0?power/100:1)*(accuracy>0?accuracy/100:1);
}
/* Frienda stat/type recommendation; no measured damage formula.
 * Rules: https://pokemonfrienda.com/howto/9.html (repeat attack: no roulette, not prohibited)
 * https://pokemonfrienda.com/howto/13.html (Z first attack, once per play)
 * https://pokemonfrienda.com/howto/18.html (tag first attack)
 * Compatibility/coverage and phase weights are recommendation policy only.
 * Confirmed mode never uses external firepower estimates. Research mode
 * uses the explicitly sourced reference table above.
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
const battlePlanner = function battlePlanner(picks,enemies,targetId,owned,avail,unknown,showReserve,stats={},interest={},includeTreasure=false,trainedXT={},trainingOptions={}){
  // These phase weights organize recommendations, not encounter probability or damage.
  const groups=['M','T','Z','D','B'], allGroups=[...groups,'N'], arrivals=[{turn:3,w:.25},{turn:4,w:.40},{turn:5,w:.35}];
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
  // Do not substitute guessed attack values or Poke Energy for an unknown attack.
  const hasStat=p=>Number.isFinite(stats[p[0]]?.attack)&&stats[p[0]].attack>0;
  const pool=[...new Map(picks.filter(p=>hasStat(p)&&(avail(p)>0||unknown&&avail(p)===0)).map(p=>[p[0],p])).values()];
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
  const research=friendaDamageModel(trainingOptions.damageModel)==='research';
  const mode=['balance','training'].includes(trainingOptions.mode)?trainingOptions.mode:'power';
  const priority=mode!=='power',completed=trainingOptions.completed??trainedXT;
  const growing=p=>avail(originals.get(p[0]))===1&&xtTraining.isEligible(p[0])&&completed[p[0]]!==true;
  const growingCount=team=>team.filter(growing).length;
  const budget=mode==='training'?.15:mode==='balance'?.08:0;
  // Use the registered normal-move attack or special attack, normalized
  // solely to keep the existing coverage scoring scale. Availability is a
  // preference, not a change to the pick's printed stats.
  const trained=p=>xtTraining.isEligible(p[0])&&trainedXT[p[0]]===true;
  const rating=(p,active)=>(research?friendaReferenceRating(p,stats[p[0]],trained(p),active):stats[p[0]].attack)/150*({1:1,2:.96,0:.87}[avail(originals.get(p[0]))]??.87);
  const q=new Map(variants.map(p=>[p,rating(p,false)]));
  const boostQ=research?new Map(variants.map(p=>[p,rating(p,p[3]!=='N')])):q;
  const trainedCount=team=>team.filter(trained).length;
  // With no measured magnitude, an enabled trained status is an equal-score
  // preference only. No inferred +% or perfect hit-rate damage conversion.
  const teamTie=(a,z)=>trainedCount(a)-trainedCount(z)||a.reduce((v,p)=>v+q.get(p),0)-z.reduce((v,p)=>v+q.get(p),0);
    const weights=enemies.map(e=>Number.isFinite(interest[e[0]])&&interest[e[0]]>0?interest[e[0]]:owned.includes(e[0])?.85:1.25),sum=weights.reduce((a,b)=>a+b,0)||1;
  for(let i=0;i<weights.length;i++)weights[i]=weights[i]/sum*(targetId==='all'||!enemies.some(e=>e[0]===targetId)?1:.35)+(enemies[i][0]===targetId?.65:0);
  // The extra tag type is a known opportunity, not an assumed damage split.
  const partner=p=>p[3]==='B'?stats[p[0]]?.partnerType||p[2]:p[2];
  const lateValues=new Map(variants.map(p=>[p,enemies.map(e=>q.get(p)*matchup(p[2],e))]));
  const hits=new Map(variants.map(p=>[p,enemies.map(e=>Number(e[2].includes(p[2]))+Number((e[3]||e[2]).includes(p[2])))]));
  // Equal-weight reference opponents, not area-specific encounter odds.
  const treasureRows=includeTreasure?treasureGuide.rows:[];
  const treasureHits=new Map(variants.map(p=>[p,treasureRows.map(t=>treasureGuide.raw(p[2],t[2]))]));
  const earlyTarget=Array.isArray(trainingOptions.earlyTargetTypes)&&trainingOptions.earlyTargetTypes.length?trainingOptions.earlyTargetTypes:null;
  // An individual treasure matchup is an early-battle scenario, not a substitute
  // for the ST that can appear later. Use the existing type proxy, not measured damage.
  const earlyScale=new Map(variants.map(p=>[p,earlyTarget?.4+.6*matchFactor(treasureGuide.raw(p[2],earlyTarget)):treasureRows.length?.4+.6*treasureHits.get(p).reduce((s,v)=>s+matchFactor(v),0)/treasureRows.length:1]));
  const earlyBase=new Map(variants.map(p=>[p,q.get(p)*earlyScale.get(p)]));
  const earlyBoost=research?new Map(variants.map(p=>[p,boostQ.get(p)*earlyScale.get(p)])):earlyBase;
  const lateBoost=research?new Map(variants.map(p=>[p,enemies.map(e=>boostQ.get(p)*matchup(p[2],e))])):lateValues;
  // Feasible five-turn reference policy, not exact damage or exhaustive
  // turn-order optimization. Early actions are shared until the ST appears.
  function researchPlan(team,detail){
    if(!team.length)return {value:0,turns:[],target:null,assignedModes:{}};
    let target=enemies.findIndex(e=>e[0]===targetId);
    if(target<0)target=weights.indexOf(Math.max(...weights));
    const bonus=teamExtras(team).bonus;
    let best=null;
    for(const assigned of assignments(team)){
      const n=assigned.length,gm=assigned.map(p=>p[3]),ep=assigned.map(p=>earlyBase.get(p)),eb=assigned.map(p=>earlyBoost.get(p)),
        lp=enemies.map((_,j)=>assigned.map(p=>lateValues.get(p)[j])),lb=enemies.map((_,j)=>assigned.map(p=>lateBoost.get(p)[j])),
        tr=assigned.map(p=>Number(trained(p))),hasNonOneShot=gm.filter(g=>g!=='Z'&&g!=='B').length>=2,
        earlySuit=assigned.map(p=>earlyScale.get(p)),lateSuit=enemies.map(e=>assigned.map(p=>matchup(p[2],e)));
      const activeAt=(i,t,first)=>gm[i]==='M'||gm[i]==='T'||gm[i]==='D'&&(first[i]<0||t-first[i]<3)||(gm[i]==='Z'||gm[i]==='B')&&first[i]<0;
      function step(st,t,e,save,record){
        const scores=e<0?ep:lp[e],boosted=e<0?eb:lb[e];
        let top=-1,high=-Infinity;
        const hold=save&&e<0&&hasNonOneShot; // Reserve only if two other picks can alternate.
        for(let i=0;i<n;i++){
          if(hold&&(gm[i]==='Z'||gm[i]==='B')&&st.first[i]<0)continue;
          const v=activeAt(i,t,st.first)?boosted[i]:scores[i];
          if(v>high+1e-9||Math.abs(v-high)<=1e-9&&(top===st.prev&&i!==st.prev||top>=0&&tr[i]>tr[top]&&i!==st.prev)){top=i;high=v;}
        }
        // Same switching policy as the confirmed model: no invented
        // consecutive-attack multiplier. An unspent one-shot can remain
        // reserved by the opening policy, so alternate only among its
        // allowed picks.
        if(top===st.prev){
          const suit=e<0?earlySuit:lateSuit[e];let alt=-1,altValue=-Infinity;
          for(let i=0;i<n;i++){
            if(i===st.prev||hold&&(gm[i]==='Z'||gm[i]==='B')&&st.first[i]<0||suit[i]<=0||!(e<0&&!earlyTarget||suit[i]+1e-9>=suit[top]))continue;
            const v=activeAt(i,t,st.first)?boosted[i]:scores[i];
            if(v>altValue+1e-9||Math.abs(v-altValue)<=1e-9&&alt>=0&&tr[i]>tr[alt]){alt=i;altValue=v;}
          }
          if(alt>=0){top=alt;high=altValue;}
        }
        const g=activeAt(top,t,st.first)?gm[top]:'N';
        if(record)record.push({turn:t+1,pick:originals.get(assigned[top][0]),mode:g,tired:st.prev===top});
        if(st.first[top]<0)st.first[top]=t;
        st.prev=top;return high;
      }
      for(const save of [false,true]){
        if(save&&(!hasNonOneShot||!gm.some(g=>g==='Z'||g==='B')))continue;
        const st={first:Array(n).fill(-1),prev:-1},prefix=[{first:st.first.slice(),prev:-1,value:0}],opening=detail?[]:null;
        let value=0,early=0;
        for(let t=0;t<4;t++){early+=step(st,t,-1,save,opening);prefix.push({first:st.first.slice(),prev:st.prev,value:early});}
        for(const a of arrivals){
          const len=a.turn-1,pr=prefix[len];value+=a.w*pr.value;
          for(let e=0;e<enemies.length;e++){
            const branch={first:pr.first.slice(),prev:pr.prev};let late=0;
            for(let t=len;t<5;t++)late+=step(branch,t,e,false,null);
            value+=a.w*weights[e]*1.45*late;
          }
        }
        value+=bonus;
        if(!best||value>best.value+1e-9){
          if(!detail)best={value};
          else{
            const pr=prefix[3],branch={first:pr.first.slice(),prev:pr.prev},turns=opening.slice(0,3);
            for(let t=3;t<5;t++)step(branch,t,target,false,turns);
            best={value,turns,target:enemies[target]||null,assignedModes:Object.fromEntries(assigned.map(p=>[p[0],p[3]]))};
          }
        }
      }
    }
    return best;
  }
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
  // Reference score measures stat/type opportunities, not five-turn damage.
  // With unquantified gimmick/roulette/XT effects excluded, the best available
  // normal-stat comparison per phase is independent of attack sequence.
  // The separate attack-order illustration must never pretend to predict damage.
  const earlyTurns=arrivals.reduce((v,a)=>v+a.w*(a.turn-1),0);
  const lateTurns=arrivals.reduce((v,a)=>v+a.w*(6-a.turn),0)*1.45;
  const bestOf=(team,get)=>team.reduce((v,p)=>Math.max(v,get(p)),0);
  function upperBound(team,cut=-Infinity){
    if(!team.length)return 0;
    const early=earlyTurns*bestOf(team,p=>Math.max(earlyBase.get(p),earlyBoost.get(p)));
    let late=0;
    for(let i=0;i<enemies.length;i++)late+=weights[i]*lateTurns*bestOf(team,p=>Math.max(lateValues.get(p)[i],lateBoost.get(p)[i]));
    if(early+late+6.05<cut-1e-9)return -Infinity;
    return early+late+teamExtras(team).bonus;
  }
  function evaluate(team,detail=false){
    if(research)return researchPlan(team,detail);
    const value=upperBound(team);
    if(!detail)return {value};
    if(!team.length)return {value,turns:[],target:null,assignedModes:{}};
    let target=enemies.findIndex(e=>e[0]===targetId);
    if(target<0)target=weights.indexOf(Math.max(...weights));
    // A four-turn-arrival example; early picks are chosen without consulting
    // the future target. Repeat attacks are permitted, but when equally
    // suitable prefer the attacker who still gets a roulette.
    // An active gimmick is only a tie preference; no extra attack points.
    function example(assigned){
      const first=new Map(),turns=[];
      let previous=null;
      for(let i=0;i<5;i++){
        const early=i<3||target<0;
        const modeAt=p=>{
          const j=first.get(p[0]),fresh=j===undefined,g=p[3];
          return g==='M'||g==='T'||g==='D'&&(fresh||i-j<3)||(g==='Z'||g==='B')&&fresh?g:'N';
        };
        const score=p=>early?earlyBase.get(p):lateValues.get(p)[target];
        const phaseSuitability=p=>early?earlyScale.get(p):matchup(p[2],enemies[target]);
        const partnerOpportunity=p=>{
          if(modeAt(p)!=='B'||partner(p)===p[2])return 0;
          if(!early)return Number(matchup(partner(p),enemies[target])>1);
          if(earlyTarget)return Number(treasureGuide.raw(partner(p),earlyTarget)>1);
          return treasureRows.filter(t=>treasureGuide.raw(partner(p),t[2])>1).length;
        };
        // Repeating is a known roulette loss, but its damage is unknown.
        // Unknown early opponent: prefer a fresh roulette. Once the matchup
        // is known, prefer switching if the alternative has at least the
        // same suitability; otherwise a repeat is still allowed.
        let candidates=assigned.slice().sort((p,z)=>score(z)-score(p)||Number(trained(z))-Number(trained(p))||Number(modeAt(z)!=='N')-Number(modeAt(p)!=='N')||partnerOpportunity(z)-partnerOpportunity(p)||stats[z[0]].attack-stats[p[0]].attack||p[0].localeCompare(z[0]));
        const top=candidates[0];
        if(top[0]===previous){
          const alternative=candidates.find(p=>p[0]!==previous&&phaseSuitability(p)>0&&(early&&!earlyTarget||phaseSuitability(p)+1e-9>=phaseSuitability(top)));
          if(alternative)candidates=[alternative,...candidates.filter(p=>p!==alternative)];
        }
        const p=candidates[0],mode=modeAt(p),tired=p[0]===previous;
        turns.push({turn:i+1,pick:originals.get(p[0]),mode,tired});
        if(!first.has(p[0]))first.set(p[0],i);
        previous=p[0];
      }
      return {value,target:enemies[target]||null,turns,assignedModes:Object.fromEntries(assigned.map(p=>[p[0],p[3]]))};
    }
    // Only one owner of each represented gimmick. Among equal numerical
    // base-stat comparisons, prefer the assignment that actually uses more
    // available activations/boosted turns in this illustration. No quota.
    const activated=x=>x.turns.filter(t=>t.mode!=='N').length;
    let best=null;
    for(const assigned of assignments(team)){
      const plan=example(assigned);
      if(!best||activated(plan)>activated(best))best=plan;
    }
    return best;
  }
  // Selection is by distinct pick ID, not gimmick. For the same type and
  // gimmick, only prune when at least three other picks outrank the base stat:
  // one or two dominators could already occupy the other physical slots.
    const frontier=new Map();
  for(const p of pool){
    const k=p[3]+'|'+p[2]+'|'+partner(p);if(!frontier.has(k))frontier.set(k,[]);frontier.get(k).push(p);
  }
  const keep=ps=>ps.filter((p,i)=>ps.filter((r,j)=>r!==p&&q.get(r)>=q.get(p)&&boostQ.get(r)>=boostQ.get(p)&&(q.get(r)>q.get(p)||boostQ.get(r)>boostQ.get(p)||Number(trained(r))>Number(trained(p))||trained(r)===trained(p)&&j<i)).length<3);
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
    if(v>high+1e-9||Math.abs(v-high)<=1e-9&&teamTie(t,primary)>0){high=v;primary=t.slice();}
  });
  const baseline=primary.slice(),baselineValue=high;
  const focusIndex=enemies.findIndex(e=>e[0]===targetId);
  const coverageSafe=t=>enemies.every((e,i)=>{
    const before=baseline.map(p=>hits.get(p)[i]),after=t.map(p=>hits.get(p)[i]);
    return (!before.some(v=>v>0)||after.some(v=>v>0))&&(i!==focusIndex||!before.includes(2)||after.includes(2));
  });
  if(priority&&slots&&pool.some(growing)){
    // A training candidate may rank lower than a non-training pick of the same type and gimmick.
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
      if(count>bestCount||count===bestCount&&(v>high+1e-9||Math.abs(v-high)<=1e-9&&teamTie(t,primary)>0)){bestCount=count;high=v;primary=t.slice();}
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
