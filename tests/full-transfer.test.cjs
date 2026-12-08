/* Run: node tests/full-transfer.test.cjs (Node >=20). Synthetic values only. */
const fs=require('node:fs'),assert=require('node:assert/strict'),{webcrypto}=require('node:crypto');
globalThis.crypto=webcrypto;
const {fullTransfer}=new Function(fs.readFileSync('full-transfer.js','utf8')+'\nreturn {fullTransfer}')();
(async()=>{
 const state={collection:[{id:'3-1-001',home:1,carry:1}],supports:[],trainers:[{id:'T-synthetic',name:'synthetic',trainedXT:{},supportIds:[]}],owned:[],avail:{},area:'いせき',trainedXT:{}};
 const photo=new Blob([new Uint8Array([10,11,12,13])],{type:'image/heic'}),image=new Blob([new Uint8Array([1,2,3,4])],{type:'image/png'});
 const data={state,images:[{id:'3-1-001',blob:image}],credentials:[{id:'T-synthetic',url:'https://circle.pokemonfrienda.com/example-test',blob:photo}]};
 const pass='synthetic test passphrase';
 const file=await fullTransfer.pack(data,pass),raw=new Uint8Array(await file.arrayBuffer());
 assert.equal(new TextDecoder().decode(raw.slice(0,8)),'FRNDAF01');
 assert.ok(!new TextDecoder().decode(raw).includes(data.credentials[0].url));
 const a=await fullTransfer.unpack(file,pass);assert.deepEqual(a.state,state);assert.equal(a.credentials[0].url,data.credentials[0].url);assert.equal(a.credentials[0].blob.type,'image/heic');assert.deepEqual(new Uint8Array(await a.credentials[0].blob.arrayBuffer()),new Uint8Array(await photo.arrayBuffer()));assert.deepEqual(new Uint8Array(await a.images[0].blob.arrayBuffer()),new Uint8Array(await image.arrayBuffer()));
 await assert.rejects(fullTransfer.unpack(file,'incorrect test password'));
 const bad=raw.slice();bad[bad.length-1]^=1;await assert.rejects(fullTransfer.unpack(new Blob([bad]),pass));
 await assert.rejects(fullTransfer.unpack(file.slice(0,file.size-1),pass));
 await assert.rejects(fullTransfer.unpack(new Blob([raw,new Uint8Array([1])]),pass));
 await assert.rejects(fullTransfer.pack({...data,credentials:[{...data.credentials[0],id:'T-not-registered'}]},pass));
 await assert.rejects(fullTransfer.pack({...data,images:[data.images[0],data.images[0]]},pass));
 const again=await fullTransfer.pack(data,pass);assert.notDeepEqual(new Uint8Array(await again.arrayBuffer()),raw);
 let db='old',other='old';await assert.rejects(fullTransfer.replaceWithRollback([{apply:()=>{db='new'},rollback:()=>{db='old'}},{apply:()=>{other='new'},rollback:()=>{other='old'}},{apply:()=>{throw Error('quota')},rollback:()=>{}}]));assert.equal(db,'old');assert.equal(other,'old');
 console.log('full transfer real Web Crypto tests passed');
})().catch(e=>{console.error(e);process.exitCode=1});
