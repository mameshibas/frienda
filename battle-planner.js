/* Ver.37 main-series reference model, not measured arcade damage.
 * Move power/accuracy by pick: pokearcade.jp full catalogue and XT1/XT2,
 * Serebii Frienda set listings, frienda-kouryaku.com/xt3-hub/, supplied pick
 * faces. Main-series values are standardized where sources disagree.
 * Mega ratios: species/form and relevant attack stat (Legends Z-A included).
 * Original source annotations remain in research/damage-evidence.json only.
 * No individual predicted attack overrides or data-presence bonuses.
 */
const friendaResearchMoves=Object.freeze({
"1-1-004":[70,100],
"1-1-008":[130,90],
"1-2-002":[100,95],
"1-2-003":[100,95],
"1-2-005":[100,100],
"1-3-W01":[120,100],
"1-4-W04":[95,100],
"1-5-005":[110,80],
"2-1-001":[100,100],
"2-1-004":[100,100],
"2-1-010":[80,100],
"2-1-023":[95,100],
"2-2-002":[95,95],
"2-2-004":[80,100],
"2-2-007":[140,100],
"2-2-012":[100,80],
"2-2-013":[90,100],
"2-2-016":[110,70],
"2-2-019":[80,100],
"2-2-020":[100,75],
"2-2-023":[90,100],
"2-2-W01":[90,100],
"2-2-W02":[70,100],
"2-3-001":[100,100],
"2-3-002":[100,100],
"2-3-003":[100,100],
"2-3-005":[90,90],
"2-3-006":[80,100],
"2-3-007":[120,100],
"2-3-008":[80,100],
"2-3-009":[130,100],
"2-3-010":[120,100],
"2-3-011":[80,100],
"2-3-012":[120,100],
"2-3-013":[95,100],
"2-3-014":[80,100],
"2-3-015":[90,95],
"2-3-016":[90,100],
"2-3-017":[80,100],
"2-3-018":[85,100],
"2-3-019":[110,80],
"2-3-020":[120,50],
"2-3-021":[140,90],
"2-3-022":[80,100],
"2-3-025":[80,100],
"2-3-L01":[140,90],
"2-3-L02":[85,100],
"2-3-L03":[120,100],
"2-3-W01":[90,100],
"2-3-W02":[90,100],
"2-3-W03":[110,70],
"2-4-003":[100,90],
"2-4-004":[120,100],
"2-4-006":[100,80],
"2-4-007":[180,95],
"2-4-009":[150,90],
"2-4-010":[120,85],
"2-4-012":[80,100],
"2-4-013":[120,85],
"2-4-014":[85,100],
"2-4-016":[90,100],
"2-4-017":[100,80],
"2-4-018":[90,100],
"2-4-019":[80,100],
"2-4-020":[77.5,90],
"2-4-021":[77.5,100],
"2-4-022":[160,100],
"2-4-024★":[120,100],
"2-4-025":[100,100],
"2-5-001":[150,90],
"2-5-002":[100,95],
"2-5-003★":[120,100],
"2-5-004★":[100,100],
"2-5-005":[80,100],
"2-5-006":[120,100],
"2-5-007":[120,100],
"2-5-008":[85,100],
"2-5-009":[120,100],
"2-5-010":[90,90],
"2-5-011":[90,100],
"2-5-014":[80,100],
"2-5-015":[80,100],
"2-5-016":[70,100],
"2-5-018":[120,100],
"2-5-019":[110,70],
"2-5-020":[80,100],
"2-5-021":[80,100],
"2-5-023":[70,100],
"2-5-025":[120,100],
"2-5-F01":[100,95],
"2-5-L01":[80,100],
"2-5-L04":[80,100],
"2-5-W01":[95,100],
"2-5-W02":[85,100],
"3-1-001":[80,100],
"3-1-002":[100,100],
"3-1-003":[100,100],
"3-1-004":[130,90],
"3-1-005":[90,100],
"3-1-006":[110,80],
"3-1-007":[100,100],
"3-1-008":[100,100],
"3-1-009":[100,100],
"3-1-010":[100,100],
"3-1-011":[120,85],
"3-1-012":[140,90],
"3-1-013":[150,100],
"3-1-014":[120,100],
"3-1-015":[100,75],
"3-1-016":[90,100],
"3-1-017":[80,100],
"3-1-018":[90,100],
"3-1-019":[80,100],
"3-1-020":[80,100],
"3-1-021":[80,100],
"3-1-022":[100,80],
"3-1-023":[120,100],
"3-1-024":[90,100],
"3-1-025":[120,100],
"3-1-071★":[120,100],
"3-1-072★":[120,100],
"3-1-L01":[140,100],
"3-1-L02":[90,100],
"3-1-L03":[100,100],
"3-1-W01":[110,70],
"3-1-W02":[110,85],
"3-1-W03":[110,80],
"3-2-001":[100,100],
"3-2-002":[150,90],
"3-2-003":[100,95],
"3-2-004":[90,100],
"3-2-005":[120,100],
"3-2-006":[120,70],
"3-2-007":[120,100],
"3-2-008":[85,100],
"3-2-009":[60,100],
"3-2-010":[80,100],
"3-2-011":[90,90],
"3-2-012":[90,100],
"3-2-013":[80,100],
"3-2-014":[120,100],
"3-2-015":[110,70],
"3-2-016":[80,100],
"3-2-017":[110,70],
"3-2-018":[80,100],
"3-2-019":[100,80],
"3-2-020":[90,100],
"3-2-021":[90,100],
"3-2-022":[80,100],
"3-2-023":[90,100],
"3-2-024":[90,100],
"3-2-071★":[110,85],
"3-2-L01":[110,80],
"3-2-W01":[80,100],
"3-2-W02":[90,100],
"3-2-W03":[90,100],
"3-3-001":[160,90],
"3-3-002":[150,90],
"3-3-003":[120,100],
"3-3-004":[120,100],
"3-3-005":[130,90],
"3-3-006":[120,70],
"3-3-007":[80,100],
"3-3-008":[100,100],
"3-3-009":[100,100],
"3-3-010":[90,100],
"3-3-011":[80,100],
"3-3-012":[120,90],
"3-3-013":[80,100],
"3-3-014":[90,100],
"3-3-015":[110,70],
"3-3-016":[80,100],
"3-3-017":[85,100],
"3-3-018":[80,100],
"3-3-019":[100,80],
"3-3-020":[120,100],
"3-3-021":[90,100],
"3-3-022":[90,100],
"3-3-023":[110,80],
"3-3-024":[95,100],
"3-3-025":[100,85],
"P-charizard-288":[120,100],
"P-darkrai-288":[80,100],
"P-ogerpon-292":[100,100],
"P-ogerpon-296":[100,100],
"P-scizor-252":[80,100],
"P-terapagos-300":[120,100],
"P-zeraora-300":[100,100]
});
const friendaMegaSpeciesStats=Object.freeze({
"2-2-004":[130,150],
"2-2-016":[92,132],
"2-2-W02":[115,165],
"2-3-005":[135,145],
"2-3-006":[130,170],
"2-3-007":[125,165],
"2-3-014":[90,150],
"2-3-015":[105,135],
"2-3-016":[110,140],
"2-4-004":[92,137],
"2-4-006":[134,164],
"2-4-013":[105,125],
"2-4-014":[70,110],
"2-4-024★":[110,145],
"2-5-003★":[150,180],
"2-5-004★":[91,216],
"2-5-005":[135,165],
"2-5-006":[83,143],
"2-5-007":[123,148],
"2-5-008":[105,160],
"2-5-011":[100,130],
"2-5-014":[135,165],
"2-5-015":[100,140],
"2-5-L01":[130,170],
"2-5-L04":[130,150],
"3-1-001":[154,154],
"3-1-002":[154,194],
"3-1-003":[112,157],
"3-1-014":[90,135],
"3-1-015":[90,100],
"3-1-016":[125,150],
"3-2-006":[115,164],
"3-2-007":[130,130],
"3-2-014":[120,140],
"3-2-015":[115,165],
"3-2-W02":[145,175],
"3-3-005":[105,145],
"3-3-006":[110,130],
"3-3-007":[110,150],
"3-3-014":[135,175],
"3-3-015":[80,120],
"3-3-016":[80,140],
"3-3-017":[120,135],
"P-charizard-288":[84,130],
"P-darkrai-288":[135,165],
"P-scizor-252":[130,150],
"P-zeraora-300":[112,157]
});
const friendaSpecialZ=Object.freeze({"3-1-009":200,"3-1-010":200,"3-3-010":185,"3-2-W03":195,"2-5-010":190});
const friendaSpecialMax=Object.freeze({"3-3-011":160,"3-3-012":160,"3-3-013":160,"3-2-005":140});
const friendaStellar=new Set(["2-2-007","2-4-009","2-3-W02","P-terapagos-300"]);
const friendaOffType=new Set(["3-1-001","3-1-015","3-2-014","2-4-003","2-3-009","3-3-024","3-1-071★","P-charizard-288"]);
const friendaMegaNewStab=new Set(["3-1-001","3-2-014","P-charizard-288"]);
const friendaDamageModel=v=>v==='research'?'research':'confirmed';
function friendaZPower(power){
 if(power<=55)return 100;if(power<=65)return 120;if(power<=75)return 140;if(power<=85)return 160;if(power<=95)return 175;if(power<=100)return 180;if(power<=110)return 185;if(power<=125)return 190;if(power<=130)return 195;return 200;
}
function friendaMaxPower(power,type){
 const weak=type==='かくとう'||type==='どく';
 if(power<=40)return weak?70:90;if(power<=50)return weak?75:100;if(power<=60)return weak?80:110;if(power<=70)return weak?85:120;if(power<=100)return weak?90:130;if(power<=140)return weak?95:140;return weak?100:150;
}
function friendaReferenceRating(p,s,trained,active){
 const id=p[0],row=friendaResearchMoves[id];
 // Future uncatalogued picks retain their base comparison; the current
 // catalogue is fully covered. Do not invent an individual measured value.
 if(!row)return s.attack;
 let [power,accuracy]=row,attack=s.attack;
 let stab=friendaOffType.has(id)?1:1.5;
 if(active&&p[3]==='M'){
  const ratio=friendaMegaSpeciesStats[id];
  if(ratio)attack*=ratio[1]/ratio[0];
  if(friendaMegaNewStab.has(id))stab=1.5;
  if(id==='2-5-004★'){power=200;accuracy=100;}
 }else if(active&&p[3]==='Z'){
  power=friendaSpecialZ[id]??friendaZPower(power);accuracy=100;
 }else if(active&&p[3]==='D'){
  power=friendaSpecialMax[id]??friendaMaxPower(power,p[2]);accuracy=100;
 }else if(active&&p[3]==='T'&&!friendaStellar.has(id)){
  // Original-type Tera STAB proxy. Arcade Tera roulette conversion and
  // actual Tera Blast damage are not established; do not add another boost.
  stab=stab===1.5?2:1.5;
 }
 // Uniform provisional XT addition derived from the supplied predictions.
 // Add once after the mega ratio, not a second multiplicative boost.
 if(trained){attack+=27;accuracy=100;}
 return attack*(power/100)*(accuracy/100)*(stab/1.5);
}
/* Frienda stat/type recommendation; no measured damage formula.
 * Rules: https://pokemonfrienda.com/howto/9.html (repeat attack: no roulette, not prohibited)
 * https://pokemonfrienda.com/howto/13.html (Z first attack, once per play)
 * https://pokemonfrienda.com/howto/18.html (tag first attack)
 * Compatibility/coverage and phase weights are recommendation policy only.
 * Confirmed mode never uses external firepower estimates. Research mode
 * uses the common main-series move/form reference rules above.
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
  const affinity=trainingOptions.researchAffinity??(friendaDamageModel(trainingOptions.damageModel)==='research'?'step-1.3':undefined);
  const matchFactor=x=>{
    if(affinity==='step-1.3'||affinity==='step-2'){
      const step=affinity==='step-1.3'?1.3:2;
      return x===0?0:Math.pow(step,Math.log2(x));
    }
    return treasureGuide.factor(x);
  };
  const phases={et:[['どく','ドラゴン']],sn:[['ノーマル']],cw:[['エスパー','こおり']],cb:[['エスパー','ゴースト']],sc:[['くさ'],['くさ','ドラゴン']],bl:[['ほのお','かくとう']],sw:[['みず','じめん']],re:[['ほのお','ドラゴン'],['ほのお']],ze:[['でんき','ドラゴン'],['でんき']],me:[['エスパー']]};
  function matchup(move,e){
    // UB rows carry the actual defensive typing, including double weaknesses.
    if(Array.isArray(e[4]))return matchFactor(treasureGuide.raw(move,e[4]));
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
      function step(st,t,e,save,record,used){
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
        if(used&&high>0){const byPhase=used[assigned[top][0]]??={};byPhase[e]=Math.max(byPhase[e]||0,high);}
        if(st.first[top]<0)st.first[top]=t;
        st.prev=top;return high;
      }
      for(const save of [false,true]){
        if(save&&(!hasNonOneShot||!gm.some(g=>g==='Z'||g==='B')))continue;
        const st={first:Array(n).fill(-1),prev:-1},prefix=[{first:st.first.slice(),prev:-1,value:0}],opening=detail?[]:null;
        const used=detail?Object.create(null):null;
        let value=0,early=0;
        for(let t=0;t<4;t++){early+=step(st,t,-1,save,opening,used);prefix.push({first:st.first.slice(),prev:st.prev,value:early});}
        for(const a of arrivals){
          const len=a.turn-1,pr=prefix[len];value+=a.w*pr.value;
          for(let e=0;e<enemies.length;e++){
            const branch={first:pr.first.slice(),prev:pr.prev};let late=0;
            for(let t=len;t<5;t++)late+=step(branch,t,e,false,null,weights[e]>0?used:null);
            value+=a.w*weights[e]*1.45*late;
          }
        }
        value+=bonus;
        if(!best||value>best.value+1e-9){
          if(!detail)best={value};
          else{
            const pr=prefix[3],branch={first:pr.first.slice(),prev:pr.prev},turns=opening.slice(0,3);
            for(let t=3;t<5;t++)step(branch,t,target,false,turns);
            best={value,turns,attackRoles:used,target:enemies[target]||null,assignedModes:Object.fromEntries(assigned.map(p=>[p[0],p[3]]))};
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
      // Require actual attack roles, not just an almost unchanged team score.
      const roleScores=detail=>{
        if(detail.attackRoles)return detail.attackRoles;
        const target=enemies.findIndex(e=>e[0]===detail.target?.[0]),scores=Object.create(null);
        for(const t of detail.turns){
          const phase=t.turn<=3||target<0?-1:target;
          const v=phase<0?earlyBase.get(t.pick):lateValues.get(t.pick)[phase];
          if(v>0){const byPhase=scores[t.pick[0]]??={};byPhase[phase]=Math.max(byPhase[phase]||0,v);}
        }
        return scores;
      };
      const active=roleScores(plan),floor=plan.value*.95,byId=new Map();
      for(const out of primary){
        const originalRoles=active[out[0]];
        if(!originalRoles)continue;
        for(const p of pool){
          if(primary.includes(p))continue;
          const team=primary.map(x=>x===out?p:x);
          if(!coverageSafe(team)||upperBound(team,floor)<floor-1e-9)continue;
          const alternative=evaluate(team,true),value=alternative.value;
          if(value+1e-9<floor)continue;
          const replacementRoles=roleScores(alternative)[p[0]];
          if(!replacementRoles)continue;
          const roles=Object.entries(originalRoles).filter(([phase,v])=>replacementRoles[phase]>=v*.95-1e-9).map(([phase,v])=>({phase:Number(phase),powerRatio:replacementRoles[phase]/v}));
          if(!roles.length)continue;
          const ratio=plan.value>0?value/plan.value:1;
          const old=byId.get(p[0]),swap={out:out[0],value,ratio,roles};
          if(!old)byId.set(p[0],{id:p[0],...swap,swaps:[swap]});
          else{old.swaps.push(swap);if(value>old.value+1e-9)Object.assign(old,swap);}
        }
      }
      const alternatives=[...byId.values()].sort((a,b)=>b.value-a.value||a.id.localeCompare(b.id));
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
