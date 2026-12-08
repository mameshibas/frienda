/* Run: node tests/drive-sync.test.cjs (Node >=20).
 * Real Web Crypto for hashes; Drive transport is in-memory/mock only.
 */
const fs=require('node:fs'),assert=require('node:assert/strict'),{webcrypto}=require('node:crypto');
globalThis.crypto=webcrypto;
const D=new Function(fs.readFileSync('drive-sync.js','utf8')+'\nreturn friendaDrive')();
const rev=n=>n.toString(16).padStart(32,'0'),hash=n=>n.toString(16).padStart(64,'0');
const file=(n,parents=[],h=n)=>({id:'f'+n,appProperties:{kind:D.REV,rev:rev(n),hash:hash(h),pc:String(parents.length),...Object.fromEntries(parents.map((p,i)=>['p'+i,rev(p)]))}});
const base={rev:rev(1),hash:hash(1)};
assert.equal(D.decision(null,hash(1),[]),'initial');
assert.equal(D.decision(base,hash(1),[]),'missing');
const one=D.graph([file(1)]).heads;
assert.equal(D.decision(null,hash(2),one),'first');
assert.equal(D.decision(null,hash(1),one),'match');
assert.equal(D.decision(base,hash(2),one),'push');
const two=D.graph([file(1),file(2,[1])]).heads;
assert.equal(D.decision(base,hash(1),two),'pull');
assert.equal(D.decision(base,hash(3),two),'conflict');
assert.equal(D.decision({rev:rev(2),hash:hash(3)},hash(3),two),'same');
const branch=D.graph([file(1),file(2,[1]),file(3,[1])]);
assert.equal(branch.heads.length,2);assert.equal(D.decision(base,hash(1),branch.heads),'conflict');
assert.equal(D.graph([file(1),file(2,[1]),file(3,[1]),file(4,[2,3])]).heads[0].rev,rev(4));
assert.throws(()=>D.graph([file(2,[1])]));
assert.throws(()=>D.graph([file(1,[2]),file(2,[1])]));
assert.throws(()=>D.graph([file(1),file(1)]));
const long=Array.from({length:12000},(_,i)=>file(i+1,i?[i]:[]));
assert.equal(D.graph(long).heads[0].rev,rev(12000));
assert.equal(D.validClient('123-abc.apps.googleusercontent.com'),true);
assert.equal(D.validClient('https://example.com'),false);
const state={collection:[{id:'3-1-001',home:1,carry:1}],supports:[],trainers:[{id:'T-test',name:'test',trainedXT:{},supportIds:[],url:'do-not-sync',photo:'do-not-sync'}],owned:[],avail:{},area:'いせき',secret:'do-not-sync'};
(async()=>{
 const image=new Blob([new Uint8Array([1,2,3,4])],{type:'image/png'}),image2=new Blob([new Uint8Array([5,6,7,8])],{type:'image/jpeg'});
 const a=await D.snapshot(state,[{id:'3-1-002',blob:image2},{id:'3-1-001',blob:image}]);
 const b=await D.snapshot(state,[{id:'3-1-001',blob:image},{id:'3-1-002',blob:image2}]);
 assert.equal(a.hash,b.hash);assert.ok(!JSON.stringify(a.state).includes('do-not-sync'));
 assert.notEqual((await D.snapshot({...state,area:'ぬまち'},[{id:'3-1-001',blob:image},{id:'3-1-002',blob:image2}])).hash,a.hash);
 let seq=0;const db=new Map(),creates=[];
 const api={
  list:async kind=>[...db.values()].filter(x=>x.appProperties.kind===kind),
  create:async(name,appProperties,blob)=>{const row={id:'id'+(++seq),name,appProperties,size:String(blob.size),blob};db.set(row.id,row);creates.push(row);return row;},
  read:async id=>{if(!db.has(id))throw Error('missing');return db.get(id).blob;}
 };
 const refs=await D.uploadImages(api,a);assert.equal(creates.length,2);
 await D.uploadImages(api,a);assert.equal(creates.length,2);
 const first=await D.publish(api,a,[],refs,'PC','');
 const head=D.graph(await api.list(D.REV)).heads[0];assert.equal(head.rev,first.rev);
 const manifest=await D.readRevision(api,head);assert.equal(manifest.hash,a.hash);
 let count=0;const restore=await D.materialize({...api,read:async id=>{count++;return api.read(id);}},manifest,b);assert.equal(count,0);assert.equal(restore.rows.length,2);
 const partial=await D.snapshot(state,[{id:'3-1-001',blob:image}]);const fromCloud=await D.materialize({...api,read:async id=>{count++;return api.read(id);}},manifest,partial);assert.equal(count,1);assert.equal(fromCloud.downloaded.length,1);
 await assert.rejects(D.materialize({...api,read:async()=>new Blob([new Uint8Array([9,9,9,9])])},manifest,partial));
 await assert.rejects(D.publish(api,a,[],refs,'PC',''));
 const changed=await D.snapshot({...state,area:'ぬまち'},[{id:'3-1-001',blob:image},{id:'3-1-002',blob:image2}]);
 const second=await D.publish(api,changed,[head.rev],refs,'iPhone',D.signature([head]));
 assert.equal(D.graph(await api.list(D.REV)).heads[0].rev,second.rev);
 assert.ok(creates.every(x=>!JSON.stringify(x.appProperties).includes('do-not-sync')));
 const calls=[];let paged=false;
 const fetcher=async(url,opt)=>{calls.push({url,opt});const u=new URL(url);if(u.pathname.endsWith('/about'))return {ok:true,json:async()=>({user:{permissionId:'fake'}})};if(u.pathname.endsWith('/files')&&opt.method==='POST')return {ok:true,json:async()=>({id:'asset123'})};if(u.pathname.endsWith('/files')){if(!paged){paged=true;return {ok:true,json:async()=>({files:[file(1)],nextPageToken:'abc'})};}return {ok:true,json:async()=>({files:[file(2,[1])]})};}throw Error('unexpected');};
 const rest=D.client(()=> 'fake-token',fetcher);
 assert.equal((await rest.about()).permissionId,'fake');assert.equal((await rest.list(D.REV)).length,2);
 await rest.create('test',{kind:D.ASSET,hash:hash(1)},image);
 assert.ok(calls.every(c=>c.opt.headers.Authorization==='Bearer fake-token'&&c.opt.credentials==='omit'&&c.opt.redirect==='error'));
 assert.equal(new URL(calls[1].url).searchParams.get('spaces'),'appDataFolder');
 assert.equal(new URL(calls[2].url).searchParams.get('pageToken'),'abc');
 assert.ok((await calls[3].opt.body.text()).includes('"parents":["appDataFolder"]'));
 const noAuth=D.client(()=>'',async()=>{throw Error('must not call network');});await assert.rejects(noAuth.about(),e=>e.auth===true);
 const badSession=D.client(()=> 'fake',async()=>({ok:true,headers:{get:()=> 'https://example.com/upload'}}));
 await assert.rejects(badSession.create('large',{kind:D.ASSET,hash:hash(2)},new Blob([new Uint8Array(6*1048576)])));
 console.log('drive sync graph, conflict, content, image and REST mock tests passed');
})().catch(e=>{console.error(e);process.exitCode=1;});
