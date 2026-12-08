/* Trainer profile metadata can be backed up. Credentials are isolated in a
 * separate IndexedDB and never included in the ordinary state/image backup.
 * QR decoding is local via vendored jsQR; no generated codes or network reads.
 */
const trainerGuide=(()=>{
'use strict';
const DB='frienda-trainer-private-v1', STORE='credentials', MAX_IMAGE=12*1024*1024, MAX=5;
const hosts=new Set(['circle.pokemonfrienda.com','pokemonfrienda.com','www.pokemonfrienda.com']);
const validId=id=>typeof id==='string'&&/^T-[a-z0-9-]{1,70}$/.test(id);
function validUrl(value){
 if(typeof value!=='string')return '';
 const raw=value.trim();if(!raw||raw.length>4096||/[\x00-\x20\x7f\\]/.test(raw)||!/^https:\/\//i.test(raw))return '';
 try{const u=new URL(raw);return u.protocol==='https:'&&hosts.has(u.hostname)&&!u.username&&!u.password&&!u.port?raw:'';}catch(e){return '';}
}
function newId(){return 'T-'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,14));}
function normalize(rows,supports){
 if(!Array.isArray(rows)||rows.length>MAX)throw Error('トレーナーは5人まで登録できます。');
 const seen=new Set(),ids=new Set(supports.map(r=>r.id));
 return rows.map(r=>{
  if(!r||!validId(r.id)||seen.has(r.id)||typeof r.name!=='string'||!r.name.trim()||r.name.length>40)throw Error('トレーナーの登録内容が不正です。');
  seen.add(r.id);
  return {id:r.id,name:r.name.trim(),trainedXT:xtTraining.normalize(r.trainedXT),supportIds:Array.isArray(r.supportIds)?[...new Set(r.supportIds.filter(id=>ids.has(id)))]:[]};
 });
}
function current(s){return s.trainers.find(r=>r.id===s.trainerActive)||null;}
function training(s){return current(s)?.trainedXT??s.trainedXT;}
function supportEnabled(s,r){const p=current(s);return p?p.supportIds.includes(r.id):r.enabled;}
function setSupport(s,r,enabled){const p=current(s);if(!p){r.enabled=enabled;return;}p.supportIds=p.supportIds.filter(id=>id!==r.id);if(enabled)p.supportIds.push(r.id);}
function effectiveSupports(s){return s.supports.map(r=>({...r,enabled:supportEnabled(s,r)}));}
let db,ready=false,loading=null;const credentials=new Map();
function open(){return new Promise((resolve,reject)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(STORE))r.result.createObjectStore(STORE,{keyPath:'id'});};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(Error('トレーナーの保存領域を利用できません。'));r.onblocked=()=>reject(Error('他の攻略ガイドを閉じて再試行してください。'));});}
function all(){return new Promise((resolve,reject)=>{const r=db.transaction(STORE).objectStore(STORE).getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(Error('トレーナー情報を読み込めません。'));});}
function load(){if(!loading)loading=(async()=>{db=await open();for(const r of await all())if(validId(r.id))credentials.set(r.id,{id:r.id,url:validUrl(r.url),blob:r.blob instanceof Blob&&r.blob.size<=MAX_IMAGE?r.blob:null});ready=true;db.onversionchange=()=>{ready=false;db.close();loading=null;credentials.clear();};})();return loading;}
function write(fn){if(!ready)return Promise.reject(Error('端末の認証情報保存領域を利用できません。'));return new Promise((resolve,reject)=>{const t=db.transaction(STORE,'readwrite');t.oncomplete=resolve;t.onabort=t.onerror=()=>reject(Error('認証情報の保存に失敗しました。'));try{fn(t.objectStore(STORE));}catch(e){t.abort();reject(Error('認証情報の保存に失敗しました。'));}});}
function get(id){return credentials.get(id)||null;}
function isReady(){return ready;}
async function put(id,url,blob){
 if(!validId(id)||url&&!validUrl(url)||blob&&(!(blob instanceof Blob)||blob.size>MAX_IMAGE||!/^image\/(jpeg|png|webp|heic|heif)$/i.test(blob.type)))throw Error('登録する画像またはURLを確認してください。');
 const next={id,url:validUrl(url),blob:blob||null};if(!next.url&&!next.blob){await remove(id);return;}
 await write(s=>s.put(next));credentials.set(id,next);
}
async function clearAll(){await write(s=>s.clear());credentials.clear();}
async function remove(id){if(!validId(id))throw Error('トレーナー番号が不正です。');await write(s=>s.delete(id));credentials.delete(id);}
async function readPhoto(file){
 if(!file||file.size>MAX_IMAGE||!/^image\/(jpeg|png|webp|heic|heif)$/i.test(file.type))throw Error('12MB以下のJPEG・PNG・WebP画像を選択してください。HEICは対応端末のみ利用できます。');
 const blob=file.slice(0,file.size,file.type),obj=URL.createObjectURL(blob),img=new Image();
 try{
  await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(Error('写真を開けません。JPEGかPNGにして選択してください。'));img.src=obj;});
  if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>60000000)throw Error('画像サイズが大きすぎるか不正です。');
  let raw='';
  if(typeof globalThis.jsQR==='function'){
   // Downsample large photos and try a second resolution if needed.
   for(const limit of [2200,1200]){
    const scale=Math.min(1,limit/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));const ctx=c.getContext('2d',{willReadFrequently:true});
    if(!ctx)break;ctx.drawImage(img,0,0,c.width,c.height);const data=ctx.getImageData(0,0,c.width,c.height);
    try{raw=globalThis.jsQR(data.data,c.width,c.height,{inversionAttempts:'attemptBoth'})?.data||'';}catch(e){}
    c.width=c.height=1;if(raw)break;
   }
  }
  const url=validUrl(raw);
  return {blob,url,detected:!!raw};
 }finally{URL.revokeObjectURL(obj);img.removeAttribute('src');}
}
function snapshotTransfer(){
 if(!ready)throw Error('トレーナー保存領域が準備できていません。');
 return [...credentials.values()].map(r=>({id:r.id,url:r.url,blob:r.blob}));
}
function validateTransfer(rows,profileIds){
 if(!ready||!Array.isArray(rows)||rows.length>MAX)throw Error('トレーナー保存領域または移行データが不正です。');
 const ids=new Set(profileIds),seen=new Set();
 return rows.map(r=>{
  if(!validId(r.id)||!ids.has(r.id)||seen.has(r.id)||typeof r.url!=='string'||r.url&&validUrl(r.url)!==r.url||r.blob&&(!(r.blob instanceof Blob)||r.blob.size>MAX_IMAGE||!/^image\/(jpeg|png|webp|heic|heif)$/i.test(r.blob.type))||!r.url&&!r.blob)throw Error('トレーナーの認証情報が不正です。');
  seen.add(r.id);return {id:r.id,url:r.url,blob:r.blob||null};
 });
}
async function replaceTransfer(rows){
 if(!ready)throw Error('トレーナー保存領域が準備できていません。');
 await write(store=>{store.clear();for(const r of rows)store.put(r);});
 credentials.clear();for(const r of rows)credentials.set(r.id,r);
}
return {validId,validUrl,newId,normalize,current,training,supportEnabled,setSupport,effectiveSupports,load,get,isReady,put,remove,clearAll,readPhoto,MAX,snapshotTransfer,validateTransfer,replaceTransfer};
})();