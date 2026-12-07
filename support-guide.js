/* User-owned support tickets; no codes, ticket images or ownership in source.
 * Official support mechanic: https://pokemonfrienda.com/howto/10.html
 * Recommendation points are type-coverage heuristics, not damage/proc rates.
 */
const supportGuide=(()=>{
 const types=['ノーマル','ほのお','みず','でんき','くさ','こおり','かくとう','どく','じめん','ひこう','エスパー','むし','いわ','ゴースト','ドラゴン','あく','はがね','フェアリー'];
 const presets=['ハカドッグ','モトトカゲ','ワルビアル','アローラキュウコン','ルガルガン','スナノケガワ','バサギリ','イダイナキバ','イーユイ','キチキギス','キョジオーン','ネギガナイト'];
 const validId=id=>typeof id==='string'&&/^S-[a-z0-9-]{1,70}$/.test(id);
 const sources=['デジタル','紙','その他'];
 // Public metadata only. Confirmed from official ticket artwork, PDFs or publisher announcements on 2026-12-07.
 // Unknown moves/expiration remain blank. Acquisition windows are NOT ticket expiration.
 // Caravan ticket artwork: https://pokemonfrienda.com/event/e261030/img/img_e261030-4_sp.webp (six moves, expiration 2027-06-30).
 // Four ticket faces checked from supplied screenshots on 2026-12-07. Only non-identifying printed metadata is retained; no QR/image data.
 const catalog=[
["circle-lucario","ルカリオ","きあいだま","かくとう","デジタル","フレンダーズミッション","https://circle.pokemonfrienda.com/usage/","","","mission","","",152,"unlimited","verified"],
["circle-pikachu","ピカチュウ","10まんボルト","でんき","デジタル","フレンダーズミッション","https://circle.pokemonfrienda.com/usage/","","","mission","","",148,"unlimited","verified"],
["xt3-flygon","フライゴン","あなをほる","じめん","デジタル","XT3公式パンフレット（2ページ目）","https://pokemonfrienda.com/assets/pdf/PMFR_BOOK_XT3.pdf","2026-11-26","2027-04-21","pdf","",""],
["xt2-emboar","エンブオー","インファイト","かくとう","デジタル","XT2公式パンフレット（2ページ目）","https://pokemonfrienda.com/assets/pdf/PMFR_BOOK_XT2.pdf","2026-09-17","2027-02-03","pdf","",""],
["xt3-circle-houndstone","ハカドッグ","ゴーストダイブ","ゴースト","デジタル","フレンダサークルXT3弾特典","https://pokemonfrienda.com/new/xt3.html","","2027-04-21","circle","2026-11-26","",276,"date","verified"],
["xt3-win-sirfetchd","ネギガナイト","スターアサルト","かくとう","デジタル","XT3あたりキャンペーン（対象店舗）","https://pokemonfrienda.com/event/e261127/","","2027-04-21","stock","2026-12-03",""],
["xt3-camp-chiyu","イーユイ","かえんほうしゃ","ほのお","紙","フレンダキャンプ（中学生以下・在庫限り）","https://pokemonfrienda.com/event/e261120/","","2027-04-21","stock","2026-12-05",""],
["xt3-holiday-charizard","リザードン","かえんほうしゃ","ほのお","デジタル","ポケモンセンター ホリデーくじ","https://pokemonfrienda.com/event/e2611pc/","","2027-04-21","stock","2026-12-05","2027-01-31"],
["xt2-circle-cyclizar","モトトカゲ","ドラゴンダイブ","ドラゴン","デジタル","フレンダサークルXT2弾特典","https://pokemonfrienda.com/new/xt2.html","","2027-02-03","past","","",268,"date","verified"],
["xt2-win-regice","レジアイス","れいとうビーム","こおり","デジタル","XT2あたりキャンペーン","https://pokemonfrienda.com/event/e2609181/","","2027-02-03","past","",""],
["xt2-darkrai-slitherwing","チヲハウハネ","であいがしら","むし","紙","メガダークライ大会 抽選参加記念","https://pokemonfrienda.com/event/e261009/","","2027-02-03","past","",""],
["xt2-corocoro-hoopa","フーパ（ときはなたれしフーパ）","いじげんラッシュ","あく","紙","月刊コロコロコミック2026年11月号","https://corocoro-news.jp/news/402797/","","2027-02-03","book","2026-10-15",""],
["xt2-ichiban-regigigas","レジギガス","アームハンマー","かくとう","紙","コロコロイチバン！2026年12・2027年1月号","https://corocoro-news.jp/news/402958/","","2027-02-03","book","2026-10-21",""],
["xt2-fan100-tapukoko","カプ・コケコ","","","紙","ポケモンファン第100号","https://www.shogakukan.co.jp/magazines/1386011126","","","book","2026-09-29",""],
["xt3-caravan-keldeo","ケルディオ","しんぴのつるぎ","かくとう","紙","ボドゲくらぶキャラバン 無料体験（中学生以下・ランダム）","https://pokemonfrienda.com/event/e261030/","","2027-06-30","caravan","2026-11-21","2026-12-27"],
["xt3-caravan-espeon","エーフィ","サイコキネシス","エスパー","紙","ボドゲくらぶキャラバン 無料体験（中学生以下・ランダム）","https://pokemonfrienda.com/event/e261030/","","2027-06-30","caravan","2026-11-21","2026-12-27"],
["xt3-caravan-hawlucha","ルチャブル","ブレイブバード","ひこう","紙","ボドゲくらぶキャラバン 無料体験（中学生以下・ランダム）","https://pokemonfrienda.com/event/e261030/","","2027-06-30","caravan","2026-11-21","2026-12-27"],
["xt3-caravan-scizor","ハッサム","シザークロス","むし","紙","ボドゲくらぶキャラバン 無料体験（中学生以下・ランダム）","https://pokemonfrienda.com/event/e261030/","","2027-06-30","caravan","2026-11-21","2026-12-27"],
["xt3-caravan-mawile","クチート","じゃれつく","フェアリー","紙","ボドゲくらぶキャラバン 無料体験（中学生以下・ランダム）","https://pokemonfrienda.com/event/e261030/","","2027-06-30","caravan","2026-11-21","2026-12-27"],
["xt3-caravan-snorlax","カビゴン","ギガインパクト","ノーマル","紙","ボドゲくらぶキャラバン 無料体験（中学生以下・ランダム）","https://pokemonfrienda.com/event/e261030/","","2027-06-30","caravan","2026-11-21","2026-12-27"],
["xt1-absol","アブソル","じごくづき","あく","デジタル","XT1公式パンフレット（6ページ目）","https://pokemonfrienda.com/assets/pdf/PMFR_BOOK_XT1.pdf","2026-07-09","2026-11-25","pdf","",""],
["xt1-circle-krookodile","ワルビアル","あなをほる","じめん","デジタル","XT1フレンダサークル特典","https://pokemonfrienda.com/new/xt1.html","","2026-11-25","past","",""],
["bt5-circle-ninetales","アローラキュウコン","ふぶき","こおり","デジタル","BT5フレンダサークル特典","https://pokemonfrienda.com/new/bt5.html","","2026-09-16","past","",""]
 ].map(([id,name,move,type,source,method,url,starts,expires,kind,getFrom,getUntil,energy,expiryMode,energySource])=>({id,name,move,type,source,method,url,starts,expires,kind,getFrom,getUntil,energy:energy??null,energySource:energySource||(energy?'reference':''),expiryMode:expiryMode||(expires?'date':'unknown')}));
 const byId=id=>catalog.find(r=>r.id===id)||null;
 function validDate(v){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v))return '';const d=new Date(v+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===v?v:'';}
 function today(now=new Date()){const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(p=>[p.type,p.value]));return parts.year+'-'+parts.month+'-'+parts.day;}
 function validEnergy(v){return typeof v==='number'&&Number.isInteger(v)&&v>=1&&v<=9999?v:null;}
 function expiryMode(r){const master=byId(r.masterId);if(master?.expiryMode==='unlimited'||master?.expires)return master.expiryMode;if(r.expiryMode==='unlimited')return 'unlimited';return validDate(r.expires)?'date':'unknown';}
 function energyValue(r){return validEnergy(r.energy)??validEnergy(byId(r.masterId)?.energy);}
 // A bounded strength proxy, not a damage formula. Missing energy is neutral (1).
 function energyFactor(r){const e=energyValue(r);return e===null?1:Math.max(.7,Math.min(1.3,1+.6*(e/200-1)));}
 function validity(r,day=today()){
  const master=byId(r.masterId),expires=master?.expires||validDate(r.expires),starts=master?.starts||validDate(r.starts);
  const mode=expiryMode(r);
  if(mode==='date'&&expires&&day>expires)return 'expired';
  if(starts&&day<starts)return 'future';
  return mode==='unlimited'?'unlimited':mode==='date'&&expires?'valid':'unknown';
 }
 const validityLabel={valid:'期限内',unlimited:'期限なし',expired:'期限切れ',future:'使用開始前',unknown:'期限要確認'};
 function acquisition(m,day=today()){
  if(m.getFrom&&day<m.getFrom)return {key:'future',label:'配布開始前'};
  if(m.getUntil&&day>m.getUntil)return {key:'past',label:'配布期間終了'};
  if(validity(m,day)==='expired')return {key:'past',label:'期限切れ'};
  if(m.kind==='pdf')return {key:'pdf',label:'公式PDFから入手'};
  if(m.kind==='circle')return {key:'conditional',label:'サークル特典（取得状況要確認）'};
  if(m.kind==='mission')return {key:'conditional',label:'フレンダーズミッション（取得状況要確認）'};
  if(m.kind==='stock')return {key:'conditional',label:'配布告知あり・在庫要確認'};
  if(m.kind==='book')return {key:'conditional',label:'雑誌付録・在庫要確認'};
  if(m.kind==='caravan')return {key:'conditional',label:'開催日限定・在庫要確認'};
  return {key:'past',label:'過去配布・新規入手未確認'};
 }
 function fromMaster(id){const m=byId(id);if(!m)throw Error('マスターが見つかりません。');return {id:'S-cat-'+m.id,masterId:m.id,name:m.name,move:m.move,type:m.type,source:m.source,starts:m.starts,expires:m.expires,expiryMode:m.expiryMode,energy:m.energy,energySource:m.energySource,enabled:true};}

 function normalize(rows,previous=[]){
  if(!Array.isArray(rows)||rows.length>200)throw Error('サポチケの登録形式・件数が不正です。');
  const ids=new Set();
  return rows.map(r=>{
   if(!r||!validId(r.id)||ids.has(r.id)||typeof r.name!=='string'||!r.name.trim()||r.name.length>80)throw Error('サポチケの登録内容が不正です。');
   ids.add(r.id);
   const old=previous.find(x=>x.id===r.id),master=byId(r.masterId??old?.masterId);
   const rawExpires=master?.expires||validDate(r.expires??old?.expires),starts=master?.starts||validDate(r.starts??old?.starts);
   const mode=master?.expiryMode==='unlimited'?'unlimited':master?.expires?'date':(r.expiryMode??old?.expiryMode)==='unlimited'?'unlimited':rawExpires?'date':'unknown';
   const rawEnergy=validEnergy(r.energy??old?.energy),inputSource=r.energySource??old?.energySource;
   // Refresh master-derived values (including older reference values), but preserve explicit user edits.
   const userOverride=rawEnergy!==null&&(inputSource==='user'||(!inputSource&&rawEnergy!==master?.energy));
   const energy=userOverride?rawEnergy:master?.energy??rawEnergy;
   const energySource=energy===null?'':userOverride?'user':energy===master?.energy?master.energySource||'reference':inputSource==='verified'?'verified':inputSource==='reference'?'reference':'user';
   return {id:r.id,masterId:master?.id||'',name:master?.name||r.name.trim(),move:master?.move||(typeof r.move==='string'?r.move.trim().slice(0,80):''),type:master?.type||(types.includes(r.type)?r.type:''),source:master?.source||(sources.includes(r.source)?r.source:'デジタル'),starts,expires:mode==='date'?rawExpires:'',expiryMode:mode,energy,energySource,enabled:r.enabled!==false};
  });
 }
 function stWeak(move,e){return (Number(e[2].includes(move))+Number((e[3]||e[2]).includes(move)))/2;}
 function rank(rows,enemies,targetId,team,weights={},includeTreasure=true,day=today()){
  const usable=treasureGuide.usable(team);
  const target=enemies.some(e=>e[0]===targetId),total=enemies.reduce((s,e)=>s+(weights[e[0]]>0?weights[e[0]]:1),0)||1;
  return rows.filter(r=>r.enabled&&types.includes(r.type)&&!['expired','future'].includes(validity(r,day))).map(r=>{
   let st=0,early=0;const stNames=[],gaps=[],earlyNames=[];
   for(const e of enemies){
    const w=(weights[e[0]]>0?weights[e[0]]:1)/total*(target?.35:1)+(e[0]===targetId?.65:0);
    const v=stWeak(r.type,e);if(!v)continue;
    const covered=team.filter(p=>stWeak(p[2],e)>0).length;
    st+=w*v*(1+(covered===0?.65:covered===1?.25:0));
    stNames.push(e[1]+(v<1?'（変化前後の一方）':''));
    if(covered===0)gaps.push(e[1]);
   }
   if(includeTreasure)for(const t of treasureGuide.rows){
    const v=treasureGuide.raw(r.type,t[2]);if(v<=1)continue;
    const covered=usable.filter(p=>treasureGuide.raw(p[2],t[2])>1).length;
    early+=(v===4?1.25:1)*(1+(covered===0?.65:covered===1?.25:0))/treasureGuide.rows.length;
    earlyNames.push(t[1]);
   }
   const coverage=includeTreasure?st*.7+early*.3:st, factor=energyFactor(r),score=coverage*factor;
   return {ticket:r,score,coverage,energy:energyValue(r),energyFactor:factor,stNames,gaps,earlyNames};
  }).sort((a,b)=>b.score-a.score||a.ticket.name.localeCompare(b.ticket.name,'ja')||a.ticket.id.localeCompare(b.ticket.id));
 }
 return {types,presets:[...new Set([...catalog.map(x=>x.name),...presets])],sources,normalize,validId,rank,catalog,byId,fromMaster,validDate,today,validity,validityLabel,acquisition,validEnergy,expiryMode,energyValue,energyFactor};
})();
