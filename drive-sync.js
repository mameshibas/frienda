/* Google Drive application-data sync. No client secret, no persistent access
 * token, no sharing permissions and no trainer login credentials. Immutable
 * manifests + content-addressed images: simultaneous commits become branches,
 * not silent last-writer-wins. No automatic deletion of remote history.
 */
const friendaDrive=(()=>{
'use strict';
const SCOPE='https://www.googleapis.com/auth/drive.appdata';
const API='https://www.googleapis.com/drive/v3/',UPLOAD='https://www.googleapis.com/upload/drive/v3/files';
const REV='frienda-revision-v1',ASSET='frienda-asset-v1',FORMAT='frienda-sync-v1',MB=1048576;
const MAXMETA=4*MB,MAXIMAGE=8*MB,MAXTOTAL=100*MB;
const validRev=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const validHash=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
const validFile=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,200}$/.test(x);
const validImageId=x=>typeof x==='string'&&/^([123]-[1-5]-(?:[WLF]?[0-9]{2,3})[★A]?|[PS]-[a-z0-9-]{1,70})$/.test(x);
const validClient=x=>typeof x==='string'&&/^[0-9]+-[A-Za-z0-9_-]+\.apps\.googleusercontent\.com$/.test(x);
const enc=new TextEncoder();
const stateKeys=['area','focus','unknown','normal','reserve','owned','avail','collection','scope','includeTreasure','includeUB','useTraining','trainingMode','damageModel','trainedXT','supports','useSupport','trainers','trainerActive','areaMode','areaTarget','stPrefs'];
function stateForSync(s){
 const o=Object.fromEntries(stateKeys.filter(k=>Object.hasOwn(s,k)).map(k=>[k,s[k]]));
 // Only normalized, non-credential trainer metadata. Never include a URL/photo
 // even if a future state format adds one to a profile.
 if(Array.isArray(o.trainers))o.trainers=o.trainers.map(t=>({id:t.id,name:t.name,trainedXT:t.trainedXT,supportIds:t.supportIds}));
 return JSON.parse(JSON.stringify(o));
}
function stable(v){
 if(v===null||typeof v!=='object')return JSON.stringify(v);
 if(Array.isArray(v))return '['+v.map(stable).join(',')+']';
 return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+stable(v[k])).join(',')+'}';
}
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const hash=async b=>hex(await crypto.subtle.digest('SHA-256',b));
const freshRev=()=>hex(crypto.getRandomValues(new Uint8Array(16)));
const blobHashes=new WeakMap();
async function blobHash(blob){let h=blobHashes.get(blob);if(!h){h=await hash(await blob.arrayBuffer());blobHashes.set(blob,h);}return h;}
const descriptor=x=>({id:x.id,hash:x.hash,type:x.type,size:x.size});
const cmpId=(a,b)=>a.id<b.id?-1:a.id>b.id?1:0;
async function contentHash(state,images){return hash(enc.encode(stable({state,images:images.map(descriptor).sort(cmpId)})));}
function validateImages(images,files=false){
 if(!Array.isArray(images)||images.length>2000)throw Error('同期画像の件数が不正です。');
 const seen=new Set();let total=0;
 for(const x of images){
  if(!x||!validImageId(x.id)||seen.has(x.id)||!validHash(x.hash)||!['image/png','image/jpeg','image/webp'].includes(x.type)||!Number.isSafeInteger(x.size)||x.size<1||x.size>MAXIMAGE||files&&!validFile(x.fileId))throw Error('同期画像の情報が不正です。');
  seen.add(x.id);total+=x.size;
 }
 if(total>MAXTOTAL)throw Error('同期画像は合計100MBまでです。');
}
async function snapshot(state,rows){
 const value=stateForSync(state),images=[];
 for(const r of rows){if(!(r.blob instanceof Blob)||r.blob.size>MAXIMAGE)throw Error('同期画像のサイズが不正です。');images.push({id:r.id,hash:await blobHash(r.blob),type:r.blob.type,size:r.blob.size,blob:r.blob});}
 images.sort(cmpId);validateImages(images);
 return {state:value,images,hash:await contentHash(value,images)};
}
function parentsOf(p){
 const result=[];
 if(!/^(?:0|[1-9]|1[0-9]|2[0-4])$/.test(p.pc||''))throw Error('クラウドの履歴情報が不正です。');
 for(let i=0;i<Number(p.pc);i++){const v=p['p'+i];if(!validRev(v)||result.includes(v))throw Error('クラウドの履歴情報が不正です。');result.push(v);}
 for(const k of Object.keys(p))if(/^p\d+$/.test(k)&&!result.includes(p[k]))throw Error('クラウドの履歴情報が不正です。');
 return result;
}
function graph(files){
 const map=new Map(),used=new Set();
 for(const f of files){
  const p=f.appProperties||{};
  if(p.kind!==REV||!validRev(p.rev)||!validHash(p.hash)||!validFile(f.id)||map.has(p.rev))throw Error('クラウドの履歴情報が重複・破損しています。');
  const parents=parentsOf(p);if(parents.includes(p.rev))throw Error('クラウドの履歴情報が不正です。');
  const r={rev:p.rev,hash:p.hash,parents,fileId:f.id,created:f.createdTime||f.modifiedTime||'',device:p.device||''};
  map.set(r.rev,r);for(const x of parents)used.add(x);
 }
 // Do not overwrite if list is incomplete, or a previous revision was
 // deleted by another app installation. The user can still work offline.
 for(const x of used)if(!map.has(x))throw Error('クラウド履歴の一部が見つかりません。再接続して確認してください。');
 const heads=[...map.values()].filter(r=>!used.has(r.rev)).sort((a,b)=>b.created.localeCompare(a.created)||a.rev.localeCompare(b.rev));
 // Kahn's topological check avoids recursive stack overflow on long histories.
 const degree=new Map(),children=new Map(),queue=[];
 for(const r of map.values()){
  degree.set(r.rev,r.parents.length);if(!r.parents.length)queue.push(r.rev);
  for(const p of r.parents){if(!children.has(p))children.set(p,[]);children.get(p).push(r.rev);}
 }
 let processed=0;
 for(let i=0;i<queue.length;i++){const id=queue[i];processed++;for(const c of children.get(id)||[]){const n=degree.get(c)-1;degree.set(c,n);if(!n)queue.push(c);}}
 if(processed!==map.size)throw Error('クラウド履歴に循環があります。');
 return {heads,map};
}
const signature=heads=>heads.map(r=>r.rev+':'+r.hash).sort().join('|');
function decision(base,localHash,heads){
 if(!heads.length)return base?'missing':'initial';
 if(heads.length!==1)return 'conflict';
 const head=heads[0];
 if(head.hash===localHash)return 'match';
 if(!base)return 'first';
 const localChanged=base.hash!==localHash,remoteChanged=base.rev!==head.rev;
 if(localChanged&&remoteChanged)return 'conflict';
 if(localChanged)return 'push';
 if(remoteChanged)return 'pull';
 return 'same';
}
function validateManifest(m,r){
 if(!m||m.format!==FORMAT||m.rev!==r.rev||m.hash!==r.hash||!Array.isArray(m.parents)||stable(m.parents)!==stable(r.parents)||!m.state||typeof m.state!=='object'||Array.isArray(m.state))throw Error('クラウドの設定ファイルが不正です。');
 for(const k of ['collection','supports','trainers','owned'])if(!Array.isArray(m.state[k]))throw Error('クラウドの設定ファイルが不正です。');
 if(!m.state.avail||typeof m.state.avail!=='object'||Array.isArray(m.state.avail))throw Error('クラウドの設定ファイルが不正です。');
 if(stable(stateForSync(m.state))!==stable(m.state))throw Error('クラウドの設定ファイルに未対応の項目があります。');
 validateImages(m.images,true);
 return m;
}
function client(getToken,fetcher=fetch){
 async function request(url,options={}){
  const u=new URL(url);if(u.protocol!=='https:'||!['www.googleapis.com','content.googleapis.com'].includes(u.hostname)||u.username||u.password||u.port)throw Error('Google APIの接続先が不正です。');
  const token=getToken();if(!token){const e=Error('Google Driveに再接続してください。');e.auth=true;throw e;}
  const res=await fetcher(u.href,{...options,headers:{...options.headers,Authorization:'Bearer '+token},cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
  if(!res.ok){const e=Error(res.status===401?'Google Driveに再接続してください。':res.status===403?'Google Driveの権限・API設定・容量を確認してください。':'Google Driveとの通信に失敗しました（'+res.status+'）。');e.auth=res.status===401;throw e;}
  return res;
 }
 const url=(path,params)=>API+path+'?'+new URLSearchParams(params);
 async function list(kind){
  if(![REV,ASSET].includes(kind))throw Error('同期対象が不正です。');
  const all=[],seen=new Set();let pageToken='';
  do{
   if(seen.has(pageToken))throw Error('クラウド一覧の取得に失敗しました。');seen.add(pageToken);
   const params={spaces:'appDataFolder',q:"trashed = false and appProperties has { key='kind' and value='"+kind+"' }",fields:'nextPageToken,files(id,name,createdTime,modifiedTime,size,appProperties)',pageSize:'1000'};
   if(pageToken)params.pageToken=pageToken;
   const data=await (await request(url('files',params))).json();
   if(!Array.isArray(data.files))throw Error('クラウド一覧の取得に失敗しました。');
   all.push(...data.files);if(all.length>20000)throw Error('同期履歴が多すぎます。管理者に相談してください。');
   pageToken=data.nextPageToken||'';
  }while(pageToken);
  return all;
 }
 async function about(){
  const data=await (await request(url('about',{fields:'user(permissionId,emailAddress,displayName)'}))).json();
  if(typeof data.user?.permissionId!=='string'||!data.user.permissionId)throw Error('Googleアカウントを確認できません。');
  return data.user;
 }
 async function read(id,max){
  if(!validFile(id))throw Error('クラウドファイル番号が不正です。');
  const res=await request(url('files/'+encodeURIComponent(id),{alt:'media'}));
  const size=Number(res.headers.get('Content-Length'));
  if(size>max)throw Error('クラウドファイルが大きすぎます。');
  // Bound memory even if a server omits Content-Length.
  if(res.body?.getReader){const reader=res.body.getReader(),parts=[];let count=0;try{while(true){const {value,done}=await reader.read();if(done)break;count+=value.byteLength;if(count>max)throw Error('クラウドファイルが大きすぎます。');parts.push(value);}}finally{await reader.cancel().catch(()=>{});}return new Blob(parts);}
  const b=await res.blob();if(b.size>max)throw Error('クラウドファイルが大きすぎます。');return b;
 }
 async function create(name,properties,blob){
  const meta={name,parents:['appDataFolder'],appProperties:properties,mimeType:blob.type||'application/octet-stream'};
  let res;
  const fields='id,name,createdTime,modifiedTime,size,appProperties';
  if(blob.size>5*MB){
   const first=await request(UPLOAD+'?'+new URLSearchParams({uploadType:'resumable',fields}),{method:'POST',headers:{'Content-Type':'application/json; charset=UTF-8','X-Upload-Content-Type':meta.mimeType,'X-Upload-Content-Length':String(blob.size)},body:JSON.stringify(meta)});
   const session=first.headers.get('Location');if(!session)throw Error('Google Driveのアップロードを開始できません。');
   res=await request(session,{method:'PUT',headers:{'Content-Type':meta.mimeType},body:blob});
  }else{
   const boundary='frienda_'+freshRev();
   const body=new Blob(['--'+boundary+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n',JSON.stringify(meta),'\r\n--'+boundary+'\r\nContent-Type: '+meta.mimeType+'\r\n\r\n',blob,'\r\n--'+boundary+'--\r\n']);
   res=await request(UPLOAD+'?'+new URLSearchParams({uploadType:'multipart',fields}),{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+boundary},body});
  }
  const file=await res.json();if(!validFile(file.id))throw Error('クラウド保存結果を確認できません。');return file;
 }
 return {list,about,read,create};
}
async function readRevision(api,r){
 const b=await api.read(r.fileId,MAXMETA),m=validateManifest(JSON.parse(await b.text()),r);
 if(await contentHash(m.state,m.images)!==m.hash)throw Error('クラウド設定の内容が一致しません。');
 return m;
}
async function materialize(api,m,local,progress=()=>{}){
 const cache=new Map(local.images.map(x=>[x.hash,x.blob])),out=[],downloaded=[];
 let i=0;
 for(const x of m.images){
  let blob=cache.get(x.hash);
  if(!blob||blob.size!==x.size){
   const raw=await api.read(x.fileId,MAXIMAGE);
   if(raw.size!==x.size||await blobHash(raw)!==x.hash)throw Error('クラウド画像が破損しています。');
   blob=new Blob([raw],{type:x.type});cache.set(x.hash,blob);downloaded.push({id:x.id,blob});
  }else if(blob.type!==x.type){blob=new Blob([blob],{type:x.type});downloaded.push({id:x.id,blob});}
  out.push({id:x.id,blob});progress(++i,m.images.length);
 }
 return {rows:out,downloaded};
}
async function uploadImages(api,local,progress=()=>{}){
 const files=await api.list(ASSET),known=new Map();
 for(const f of files){const p=f.appProperties||{};if(p.kind===ASSET&&validHash(p.hash)&&validFile(f.id)&&Number(f.size)>0)known.set(p.hash,{fileId:f.id,size:Number(f.size)});}
 let i=0;const out=[];
 for(const x of local.images){
  let found=known.get(x.hash);
  if(!found||found.size!==x.size){
   const f=await api.create('frienda-image-'+x.hash,{kind:ASSET,hash:x.hash},x.blob);
   found={fileId:f.id,size:x.size};known.set(x.hash,found);
  }
  out.push({...descriptor(x),fileId:found.fileId});progress(++i,local.images.length);
 }
 return out;
}
async function publish(api,local,parents,images,device,expectedSignature){
 if(parents.length>24)throw Error('競合履歴が多すぎます。同期を中断しました。');
 // A final preflight reduces races; immutable revisions handle the residual
 // race between this read and the create request.
 const now=graph(await api.list(REV));if(signature(now.heads)!==expectedSignature)throw Error('別の端末が同期しました。もう一度同期してください。');
 const rev=freshRev(),props={kind:REV,rev,hash:local.hash,device:String(device).slice(0,32),pc:String(parents.length)};
 parents.forEach((p,i)=>props['p'+i]=p);
 const m={format:FORMAT,rev,parents,hash:local.hash,state:local.state,images};
 validateManifest(m,{rev,hash:local.hash,parents});
 const blob=new Blob([JSON.stringify(m)],{type:'application/json'});if(blob.size>MAXMETA)throw Error('設定データが大きすぎます。');
 const file=await api.create('frienda-sync-'+rev+'.json',props,blob);
 return {rev,hash:local.hash,fileId:file.id};
}
return {SCOPE,REV,ASSET,validClient,stateForSync,stable,contentHash,snapshot,graph,signature,decision,client,readRevision,materialize,uploadImages,publish};
})();
