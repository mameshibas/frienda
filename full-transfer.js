/* Encrypted full-device migration, local only. No telemetry, network,
 * stored password or plaintext export. Format FRNDAF01; Web Crypto.
 * AES-256-GCM per record; PBKDF2-SHA-256 (600,000 iterations).
 */
const fullTransfer=(()=>{
'use strict';
const MB=1048576, MAX=170*MB, META=4*MB, MAGIC='FRNDAF01', HEADER=32, FORMAT='frienda-full-v1';
const enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true});
const fail=()=>{throw Error('移行ファイルの形式・内容が不正です。');};
const passwordOK=p=>typeof p==='string'&&p.length>=12&&p.length<=256;
function checkPassword(p){if(!passwordOK(p))throw Error('移行用パスワードは12〜256文字にしてください。');if(!globalThis.crypto?.subtle)throw Error('この環境では暗号化を利用できません。HTTPSで開いてください。');}
const imageId=id=>typeof id==='string'&&/^([123]-[1-5]-(?:[WLF]?[0-9]{2,3})[★A]?|[PS]-[a-z0-9-]{1,70})$/.test(id);
const trainerId=id=>typeof id==='string'&&/^T-[a-z0-9-]{1,70}$/.test(id);
const imgType=t=>['image/png','image/jpeg','image/webp'].includes(t);
const photoType=t=>imgType(t)||['image/heic','image/heif'].includes(t);
function length(n,max){return Number.isSafeInteger(n)&&n>=0&&n<=max;}
function validate(m){
 if(!m||m.format!==FORMAT||typeof m.created!=='string'||!Number.isFinite(Date.parse(m.created))||!m.state||typeof m.state!=='object'||Array.isArray(m.state)||!Array.isArray(m.images)||m.images.length>2000||!Array.isArray(m.credentials)||m.credentials.length>5)fail();
 for(const k of ['collection','supports','trainers','owned'])if(!Array.isArray(m.state[k]))fail();
 if(!m.state.avail||typeof m.state.avail!=='object'||Array.isArray(m.state.avail))fail();
 const profiles=new Set(m.state.trainers.map(x=>x?.id)),ids=new Set();let size=0;
 for(const x of m.images){
  if(!x||!imageId(x.id)||ids.has(x.id)||!imgType(x.type)||!length(x.size,8*MB)||!x.size)fail();
  ids.add(x.id);size+=x.size;
 }
 if(size>100*MB)fail();
 ids.clear();
 for(const x of m.credentials){
  if(!x||!trainerId(x.id)||!profiles.has(x.id)||ids.has(x.id)||typeof x.url!=='string'||x.url.length>4096||!length(x.size,12*MB)||(x.size?!photoType(x.type):x.type!=='')||(!x.url&&!x.size))fail();
  ids.add(x.id);
 }
 return m;
}
function uint(n){const b=new Uint8Array(4);new DataView(b.buffer).setUint32(0,n,false);return b;}
function join(a,b){const c=new Uint8Array(a.length+b.length);c.set(a);c.set(b,a.length);return c;}
async function key(password,header){
 const k=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt:header.subarray(8,24),iterations:600000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
const alg=(header,i)=>({name:'AES-GCM',iv:join(header.subarray(24,32),uint(i)),additionalData:join(header,uint(i)),tagLength:128});
async function pack(data,password,progress=()=>{}){
 checkPassword(password);
 const {state,images,credentials}=data;
 const meta=validate({format:FORMAT,created:new Date().toISOString(),state,
  images:images.map(r=>({id:r.id,type:r.blob.type,size:r.blob.size})),
  credentials:credentials.map(r=>({id:r.id,url:r.url||'',type:r.blob?.type||'',size:r.blob?.size||0}))});
 const header=new Uint8Array(HEADER);header.set(enc.encode(MAGIC));crypto.getRandomValues(header.subarray(8));
 const plain=enc.encode(JSON.stringify(meta));if(plain.length>META)fail();
 const k=await key(password,header);
 const cipher=await crypto.subtle.encrypt(alg(header,0),k,plain);
 const chunks=[header,uint(cipher.byteLength),cipher],assets=[...images.map(r=>r.blob),...credentials.filter(r=>r.blob).map(r=>r.blob)];
 let i=0;
 for(const blob of assets){chunks.push(await crypto.subtle.encrypt(alg(header,++i),k,await blob.arrayBuffer()));progress(i,assets.length);}
 const result=new Blob(chunks,{type:'application/octet-stream'});if(result.size>MAX)fail();return result;
}
async function unpack(file,password,progress=()=>{}){
 checkPassword(password);
 if(!file||file.size<HEADER+4+16||file.size>MAX)fail();
 const first=new Uint8Array(await file.slice(0,HEADER+4).arrayBuffer()),header=first.subarray(0,HEADER);
 if(dec.decode(header.subarray(0,8))!==MAGIC)fail();
 const mlen=new DataView(first.buffer).getUint32(HEADER,false);
 if(mlen<16||mlen>META+16||HEADER+4+mlen>file.size)fail();
 const k=await key(password,header);let offset=HEADER+4,idx=0;
 async function read(n){
  if(offset+n>file.size)fail();
  const b=await file.slice(offset,offset+n).arrayBuffer();offset+=n;
  try{return await crypto.subtle.decrypt(alg(header,idx++),k,b);}catch(e){throw Error('パスワードが違うか、移行ファイルが破損しています。');}
 }
 let meta;try{meta=validate(JSON.parse(dec.decode(await read(mlen))));}catch(e){if(e instanceof SyntaxError||e instanceof TypeError)fail();throw e;}
 const expect=meta.images.reduce((n,x)=>n+x.size+16,0)+meta.credentials.reduce((n,x)=>n+(x.size?x.size+16:0),0);
 if(offset+expect!==file.size)fail();
 const total=meta.images.length+meta.credentials.filter(x=>x.size).length;let done=0;
 async function blob(x){const b=await read(x.size+16);if(b.byteLength!==x.size)fail();progress(++done,total);return new Blob([b],{type:x.type});}
 const images=[];for(const x of meta.images)images.push({id:x.id,blob:await blob(x)});
 const credentials=[];for(const x of meta.credentials)credentials.push({id:x.id,url:x.url,blob:x.size?await blob(x):null});
 if(offset!==file.size)fail();
 return {created:meta.created,state:meta.state,images,credentials};
}
// Each IndexedDB write is atomic. Roll back already completed stores if a
// later write fails. Browser termination between stores is not atomic.
async function replaceWithRollback(steps){
 const done=[];try{for(const step of steps){await step.apply();done.push(step);}}
 catch(error){let failed=false;for(const step of done.reverse())try{await step.rollback();}catch(e){failed=true;}
  if(failed)throw Error('復元に失敗し、一部の巻き戻しもできませんでした。旧端末の移行ファイルから再復元してください。');
  throw Error('復元できませんでした。反映済みの変更を元に戻しました。'+String(error?.message||''));
 }
}
return {pack,unpack,replaceWithRollback,passwordOK,MAX};
})();
