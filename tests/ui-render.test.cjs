/* Execute actual main inline script against markup-derived DOM stubs.
 * No real browser, IndexedDB, network, or OAuth calls.
 * Regression: V31 removed xtLabel, causing render() to throw ReferenceError.
 */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(path.resolve(__dirname,'..',n),'utf8');
const html=read('index.html'),main=[...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)][0][1];
const ids=[...html.slice(0,html.indexOf('<script src=')).matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
const prefix=['xt-training.js','area-guide.js','treasure-guide.js','pick-stats.js','battle-planner.js','support-guide.js','trainer-guide.js'].map(read).join('\n');
function boot(saved){
 const el=new Map(ids.map(id=>[id,{id,innerHTML:'',textContent:'',value:'',checked:false,hidden:false,open:false,disabled:false,dataset:{},style:{},classList:{toggle(){},add(){},remove(){}},addEventListener(){},setAttribute(){},removeAttribute(){},close(){this.open=false;}}]));
 const events={};const document={getElementById:id=>el.get(id)||null,querySelectorAll:()=>[],querySelector:()=>null,addEventListener(type,fn){(events[type]??=[]).push(fn);},hidden:false};
 const storage=new Map(saved?[['frienda-xt3-v31',JSON.stringify(saved)]]:[]);
 const localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
 const app=new Function('document','window','localStorage','pickImages','friendaDrive','navigator','setInterval','setTimeout','clearTimeout',prefix+'\n'+main+'\nreturn {render,state,primary:()=>primary,chosen:()=>chosen,turnPlan:()=>turnPlan,showTab,carryInput,carrySnapshot,prepareBackupState,renderCarryTest:d=>{carryDraft=d;renderCarryPreview();carryDraft=null;}};')(document,{addEventListener(){},scrollTo(){}},localStorage,{thumb:()=>'',syncList(){},init(){}},{validClient:()=>true},{userAgent:'test',onLine:true},()=>0,()=>0,()=>{});
 return {app,el,storage,change(id,value){const target=el.get(id);target.value=value;if(typeof value==='boolean')target.checked=value;for(const fn of events.change||[])fn({target});}};
}
const sample=[['3-1-013','ネギガナイト'],['3-1-017','ピクシー'],['3-1-018','ハカドッグ'],['3-1-020','ドンファン']].map(([id,name])=>({id,name,home:0,carry:1}));
const saved={area:'ぬまち',focus:'all',scope:'carry',collection:sample,trainedXT:{'3-1-013':true}};
const {app,el,storage,change}=boot(saved);
assert.equal(app.state.damageModel,'confirmed');assert.equal(el.get('damageModel').value,'confirmed');
assert.equal(app.primary().length,3,'three starters');
assert.ok(el.get('team').innerHTML.includes('XT未育成'),'untrained label');
assert.ok(el.get('team').innerHTML.includes('XT育成済')||el.get('groups').innerHTML.includes('XT育成済'),'trained label');
assert.ok(el.get('turnplan').innerHTML.includes('5T'),'attack plan');
assert.ok(el.get('collectionList').innerHTML.includes('ハカドッグ'),'inventory');
assert.ok(el.get('areas').innerHTML.includes('どうくつ'),'areas');
assert.ok(el.get('matrix').innerHTML.includes('レシラム'),'matrix');
for(const area of ['全エリア','どうくつ','けいこく']){
 app.state.area=area;app.render();assert.equal(app.primary().length,3);assert.ok(el.get('team').innerHTML.includes('XT'));
}
const collectionBefore=JSON.stringify(app.state.collection);
change('damageModel','research');assert.equal(app.state.damageModel,'research');assert.equal(JSON.parse(storage.get('frienda-xt3-v31')).damageModel,'research');assert.equal(app.primary().length,3);assert.equal(JSON.stringify(app.state.collection),collectionBefore);
assert.equal(boot({...saved,damageModel:'research'}).app.state.damageModel,'research');
change('damageModel','confirmed');assert.equal(app.state.damageModel,'confirmed');assert.equal(JSON.stringify(app.state.collection),collectionBefore);
for(const tab of ['owned','settings','guide']){app.showTab(tab);assert.equal(el.get('view-'+tab).hidden,false);}
app.state.scope='carry';app.state.collection=[];app.render();assert.equal(app.primary().length,0);assert.ok(el.get('team').innerHTML.includes('候補なし'));
console.log('UI initial render, XT labels, areas, tabs and empty carry smoke tests passed');

// A supported but unselected gimmick pick must not be described as unevaluated.
app.state.collection=[{id:'3-1-001',name:'ミュウツーX',home:0,carry:1},{id:'3-1-002',name:'ミュウツーY',home:1,carry:0}];
const draft={damageModel:'research',next:{'3-1-001':0,'3-1-002':1},reasons:{'3-1-002':{power:0,focused:0,training:0,paired:0,treasure:0,future:0,reserve:2,reserveBestRatio:.985}},unsupported:[],preserved:[],excluded:[],omitted:[],scenarios:2,profiles:1,available:2,legacyCount:1,missingScenarios:0};
app.renderCarryTest(draft);
assert.ok(el.get('carryPreviewRows').innerHTML.includes('持参推薦対象外（現在持参中）'));
assert.ok(el.get('carryPreviewRows').innerHTML.includes('自動選出なし'));
assert.ok(el.get('carryPreviewRows').innerHTML.includes('98.5%'));
assert.ok(!el.get('carryPreviewRows').innerHTML.includes('強化性能未評価'));
assert.ok(!el.get('carryProgress').textContent.includes('強化性能未評価'));
console.log('carry preview label and reserve ratio tests passed');

const ub=boot(saved),ubArea='しゅうらい！ウルトラビースト！';
assert.equal(ub.app.state.includeUB,false);assert.equal(ub.el.get('includeUB').checked,false);
assert.equal(ub.app.carryInput().enemies.length,10);assert.equal(ub.app.carryInput().areas[ubArea],undefined);
const oldKey=ub.app.carrySnapshot(),oldCollection=JSON.stringify(ub.app.state.collection);
ub.change('includeUB',true);
assert.equal(ub.app.state.includeUB,true);assert.equal(ub.app.carryInput().enemies.length,14);
assert.equal(ub.app.carryInput().areas[ubArea].length,4);
assert.ok(ub.app.carrySnapshot()!==oldKey);assert.ok(ub.el.get('areas').innerHTML.includes(ubArea));
assert.ok(ub.el.get('stPrefs').innerHTML.includes('ウツロイド'));
ub.app.state.area=ubArea;ub.app.state.focus='ub-ni';ub.app.render();
assert.equal(ub.app.primary().length,3);assert.ok(ub.el.get('weak').innerHTML.includes('二重弱点'));
assert.ok(ub.el.get('weak').innerHTML.includes('じめん'));assert.ok(ub.el.get('matrix').innerHTML.includes('デンジュモク'));
ub.app.state.owned.push('ub-ni');ub.app.state.stPrefs['ub-ni']='high';ub.app.state.areaTarget='ub-ni';
const backup=JSON.parse(ub.storage.get('frienda-xt3-v31'));backup.owned=ub.app.state.owned.slice();backup.stPrefs={...ub.app.state.stPrefs};
const restored=ub.app.prepareBackupState({format:'frienda-backup-v1',state:backup});
assert.equal(restored.includeUB,true);assert.equal(restored.area,ubArea);assert.ok(restored.owned.includes('ub-ni'));
assert.equal(boot(backup).app.state.includeUB,true);
ub.change('includeUB',false);assert.equal(ub.app.state.area,'全エリア');assert.equal(ub.app.state.focus,'all');assert.equal(ub.app.state.areaTarget,'re');
assert.equal(ub.app.carryInput().enemies.length,10);assert.ok(!ub.el.get('areas').innerHTML.includes(ubArea));assert.ok(!ub.el.get('stPrefs').innerHTML.includes('ウツロイド'));
assert.ok(ub.app.state.owned.includes('ub-ni'));assert.equal(ub.app.state.stPrefs['ub-ni'],'high');
ub.change('includeUB',true);assert.ok(ub.app.state.owned.includes('ub-ni'));assert.equal(ub.app.state.stPrefs['ub-ni'],'high');
assert.equal(JSON.stringify(ub.app.state.collection),oldCollection);assert.equal(JSON.parse(ub.storage.get('frienda-xt3-v31')).includeUB,true);
console.log('UB toggle, area/target, persistence, carry input and restore tests passed');
