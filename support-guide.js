/* User-owned support tickets; no codes, ticket images or ownership in source.
 * Official support mechanic: https://pokemonfrienda.com/howto/10.html
 * Recommendation points are type-coverage heuristics, not damage/proc rates.
 */
const supportGuide=(()=>{
 const types=['ノーマル','ほのお','みず','でんき','くさ','こおり','かくとう','どく','じめん','ひこう','エスパー','むし','いわ','ゴースト','ドラゴン','あく','はがね','フェアリー'];
 const presets=['ハカドッグ','モトトカゲ','ワルビアル','アローラキュウコン','ルガルガン','スナノケガワ','バサギリ','イダイナキバ','イーユイ','キチキギス','キョジオーン','ネギガナイト'];
 const validId=id=>typeof id==='string'&&/^S-[a-z0-9-]{1,70}$/.test(id);
 const sources=['デジタル','紙','その他'];
 function normalize(rows){
  if(!Array.isArray(rows)||rows.length>200)throw Error('サポチケの登録形式・件数が不正です。');
  const ids=new Set();
  return rows.map(r=>{
   if(!r||!validId(r.id)||ids.has(r.id)||typeof r.name!=='string'||!r.name.trim()||r.name.length>80)throw Error('サポチケの登録内容が不正です。');
   ids.add(r.id);
   return {id:r.id,name:r.name.trim(),move:typeof r.move==='string'?r.move.trim().slice(0,80):'',type:types.includes(r.type)?r.type:'',source:sources.includes(r.source)?r.source:'デジタル',enabled:r.enabled!==false};
  });
 }
 function stWeak(move,e){return (Number(e[2].includes(move))+Number((e[3]||e[2]).includes(move)))/2;}
 function rank(rows,enemies,targetId,team,weights={},includeTreasure=true){
  const usable=treasureGuide.usable(team);
  const target=enemies.some(e=>e[0]===targetId),total=enemies.reduce((s,e)=>s+(weights[e[0]]>0?weights[e[0]]:1),0)||1;
  return rows.filter(r=>r.enabled&&types.includes(r.type)).map(r=>{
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
   const score=includeTreasure?st*.7+early*.3:st;
   return {ticket:r,score,stNames,gaps,earlyNames};
  }).sort((a,b)=>b.score-a.score||a.ticket.name.localeCompare(b.ticket.name,'ja')||a.ticket.id.localeCompare(b.ticket.id));
 }
 return {types,presets,sources,normalize,validId,rank};
})();
