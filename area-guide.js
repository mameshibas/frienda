/* XT3 area reports checked 2026-12-07.
 * Source (updated 2026-12-01): https://aceblog.nnicgo.com/extr-eria3/
 * Rankings are preference points, never encounter probabilities.
 * Beach/black Calyrex excluded due to conflicting reports.
 */
const areaGuide=(()=>{
  // Official XT3 announcement, 2026-12-11: 4 Wonder ST from 12/17.
  // https://pokemonfrienda.com/event/e261211w/
  // Enemy row [id,name,weaknesses,changedWeaknesses,defensiveTypes].
  // Defensive types are original species types, pending cabinet verification.
  const ubArea='しゅうらい！ウルトラビースト！';
  const ubEnemies=[
    ['ub-ni','ウツロイド',['じめん','みず','エスパー','はがね'],null,['いわ','どく']],
    ['ub-bu','マッシブーン',['ひこう','ほのお','エスパー','フェアリー'],null,['むし','かくとう']],
    ['ub-ph','フェローチェ',['ひこう','ほのお','エスパー','フェアリー'],null,['むし','かくとう']],
    ['ub-xu','デンジュモク',['じめん'],null,['でんき']]
  ];
  const ubIds=ubEnemies.map(e=>e[0]);
  const encounterEnemies=(base,enabled)=>enabled===true?[...base,...ubEnemies]:base;
  // The official notice also permits other-area encounters, but publishes
  // no area-specific pools or rates. Do not inflate each normal area's rank.
  const encounterAreas=(base,enabled)=>enabled===true?{...base,[ubArea]:ubIds,'全エリア':[...base['全エリア'],...ubIds]}:base;
  const main={et:'いせき',sc:'ジャングル',bl:'サバンナ',me:'けいこく',...Object.fromEntries(ubIds.map(id=>[id,ubArea]))};
  const uncertain=()=>false;
  const options=[
    ['auto','自動（所持状況）'],
    ['high','最優先'],['want','欲しい'],['welcome','重複歓迎'],['neutral','どちらでも'],['avoid','回避']
  ];
  const labels=Object.fromEntries(options);
  const modes=[['balance','バランス'],['completion','コンプ優先'],['target','特定ST狙い'],['avoid','重複回避']];
  const defaults={sn:'welcome',ze:'avoid'};
  const points={high:4,want:2,welcome:2,neutral:0,avoid:-5};
  const interest={high:2.5,want:1.25,welcome:1.25,neutral:.85,avoid:.25};
  function normalizePrefs(raw,ids){
    const result={};
    for(const id of ids){
      const value=raw&&Object.hasOwn(raw,id)?raw[id]:defaults[id]||'auto';
      result[id]=Object.hasOwn(labels,value)?value:'auto';
    }
    return result;
  }
  function mode(v){return modes.some(x=>x[0]===v)?v:'balance';}
  function preference(id,prefs,owned){
    const value=prefs[id]||'auto';
    return value==='auto'?(owned.includes(id)?'neutral':'want'):value;
  }
  function rank(areas,prefs,owned,selectedMode,target){
    const rows=Object.entries(areas).filter(([name])=>name!=='全エリア').map(([name,ids],index)=>{
      const entries=ids.map(id=>({id,pref:preference(id,prefs,owned),uncertain:uncertain(name,id),main:main[id]===name,missing:!owned.includes(id)}));
      const sum=fn=>entries.reduce((a,x)=>a+fn(x),0);
      const desired=entries.filter(x=>x.pref==='high'||x.pref==='want');
      const high=entries.filter(x=>x.pref==='high');
      const highMain=high.filter(x=>x.main&&!x.uncertain).length;
      const welcome=entries.filter(x=>x.pref==='welcome');
      const avoided=entries.filter(x=>x.pref==='avoid');
      const weight=x=>x.uncertain?.5:1;
      // Fixed points per reported species; never divide by observed pool size.
      // An uncertain positive report gets half credit; a possible unwanted report still warns.
      const balance=sum(x=>points[x.pref]*(x.pref==='avoid'?1:weight(x))+(x.main?(x.pref==='high'?1.2:x.pref==='want'||x.pref==='welcome'?.6:x.pref==='avoid'?-1.5:0):0));
      const missingScore=sum(x=>x.missing?weight(x):0);
      const targetEntry=entries.find(x=>x.id===target);
      const targetLevel=targetEntry?(targetEntry.uncertain?1:targetEntry.main?3:2):0;
      return {name,index,entries,desired,high,highMain,welcome,avoided,balance,missingScore,targetLevel,mainEntries:entries.filter(x=>x.main),confirmed:entries.filter(x=>!x.uncertain).length,possible:entries.filter(x=>x.uncertain).length};
    });
    const secondary=(a,b)=>b.balance-a.balance||a.avoided.length-b.avoided.length||b.missingScore-a.missingScore||b.confirmed-a.confirmed||a.index-b.index;
    rows.sort((a,b)=>{
      // Explicit single-target mode always wins; completion remains a separate goal.
      if(selectedMode==='target')return b.targetLevel-a.targetLevel||a.avoided.filter(x=>x.id!==target).length-b.avoided.filter(x=>x.id!==target).length||secondary(a,b);
      if(selectedMode==='completion')return b.missingScore-a.missingScore||a.avoided.length-b.avoided.length||secondary(a,b);
      // "Most wanted" is a deliberate exception to duplicate avoidance, not a
      // guessed encounter rate. Automatic/want preferences do not override it.
      const highOrder=b.high.length-a.high.length||b.highMain-a.highMain;
      if(highOrder)return highOrder;
      if(selectedMode==='avoid')return Number(a.avoided.length>0)-Number(b.avoided.length>0)||a.avoided.length-b.avoided.length||secondary(a,b);
      return secondary(a,b);
    });
    let n=0;
    return rows.map(row=>{
      const eligible=selectedMode==='avoid'?(row.high.length>0||row.avoided.length===0):selectedMode==='target'?row.targetLevel>0:true;
      return {...row,rank:eligible?++n:null};
    });
  }
  function battleWeights(ids,prefs,owned,selectedMode){
    return Object.fromEntries(ids.map(id=>[id,selectedMode==='completion'?(owned.includes(id)?.85:1.25):interest[preference(id,prefs,owned)]]));
  }
  return {main,uncertain,options,labels,modes,normalizePrefs,mode,preference,rank,battleWeights,ubArea,ubEnemies,encounterEnemies,encounterAreas};
})();
