/* Execute actual main inline script against markup-derived DOM stubs.
 * No real browser, IndexedDB, network, or OAuth calls.
 * Regression: V31 removed xtLabel, causing render() to throw ReferenceError.
 */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(path.resolve(__dirname,'..',n),'utf8');
const html=read('index.html'),main=[...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)][0][1];
const ids=[...html.slice(0,html.indexOf('<script src=')).matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
const prefix=['xt-training.js','area-guide.js','treasure-guide.js','pick-stats.js','battle-planner.js','support-guide.js','trainer-guide.js'].map(read).join('\n');
function boot(saved,imageIds=[]){
 const images=new Set(imageIds);
 const el=new Map(ids.map(id=>[id,{id,innerHTML:'',textContent:'',value:'',checked:false,hidden:false,open:false,disabled:false,dataset:{},style:{},classList:{toggle(){},add(){},remove(){}},addEventListener(){},setAttribute(){},removeAttribute(){},close(){this.open=false;}}]));
 const events={};const document={getElementById:id=>el.get(id)||null,querySelectorAll:()=>[],querySelector:()=>null,addEventListener(type,fn){(events[type]??=[]).push(fn);},hidden:false};
 const storage=new Map(saved?[['frienda-xt3-v31',JSON.stringify(saved)]]:[]);
 const localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
 const app=new Function('document','window','localStorage','pickImages','friendaDrive','navigator','setInterval','setTimeout','clearTimeout',prefix+'\n'+main+'\nreturn {render,state,primary:()=>primary,chosen:()=>chosen,turnPlan:()=>turnPlan,showTab,carryInput,carrySnapshot,prepareBackupState,areaRanks:()=>areaGuide.rank(enabledAreas(),state.stPrefs,state.owned,state.areaMode,state.areaTarget),renderPickAddCatalog,renderCarryTest:d=>{carryDraft=d;carryKey=carrySnapshot();renderCarryPreview();},getDraft:()=>carryDraft,clearCarry};')(document,{addEventListener(){},scrollTo(){}},localStorage,{thumb:p=>images.has(p[0])?'<button type="button" class="pi-thumb" data-image-id="'+p[0]+'"><img src="blob:test" alt="test"></button>':'',syncList(){},init(){}},{validClient:()=>true},{userAgent:'test',onLine:true},()=>0,()=>0,()=>{});
 return {app,el,storage,images,click(dataset,id=''){const target={id,dataset,closest:()=>target};for(const fn of events.click||[])fn({target});},changeTarget(target){for(const fn of events.change||[])fn({target});},change(id,value){const target=el.get(id);target.value=value;if(typeof value==='boolean')target.checked=value;for(const fn of events.change||[])fn({target});}};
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
assert.ok(el.get('carryPreviewRows').innerHTML.includes('倉庫入り（自宅保管へ） 1種・1枚'));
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

const reviewRows=[
 {id:'3-1-001',name:'ミュウツーX',home:2,carry:0},
 {id:'3-1-002',name:'ミュウツーY',home:1,carry:3},
 {id:'3-1-009',name:'ソルガレオ',home:0,carry:1},
 {id:'3-1-010',name:'ルナアーラ',home:2,carry:0},
 {id:'P-custom-review',name:'手動登録',home:0,carry:1}
];
const review=boot({...saved,collection:reviewRows},['3-1-001','3-1-002','P-custom-review']);
const beforeReview=JSON.stringify(review.app.state.collection);
const plan={...draft,next:{'3-1-001':2,'3-1-002':1,'3-1-009':1,'3-1-010':0,'P-custom-review':1},unsupported:['P-custom-review'],preserved:['P-custom-review']};
review.app.renderCarryTest(plan);
const markup=()=>review.el.get('carryPreviewRows').innerHTML;
const row=id=>markup().split('data-review-pick="'+id+'"')[1]?.split('data-review-pick=')[0]||'';
assert.ok(markup().includes('追加で持参 1種・2枚'));
assert.ok(markup().includes('倉庫入り（自宅保管へ） 1種・2枚'));
assert.ok(markup().includes('持参維持（変更なし） 2種・2枚'));
assert.ok(markup().includes('倉庫維持（変更なし） 1種・2枚'));
assert.ok(markup().includes('data-carry-section="add" open'));
assert.ok(markup().includes('data-carry-section="store" open'));
assert.ok(!markup().includes('data-carry-section="keep-carry" open'));
assert.ok(!markup().includes('data-carry-section="keep-home" open'));
assert.ok(row('3-1-001').includes('＋2枚を持参')&&row('3-1-001').includes('0 → 2枚')&&row('3-1-001').includes('data-image-id="3-1-001"'));
assert.ok(row('3-1-002').includes('2枚を倉庫へ')&&row('3-1-002').includes('3 → 1枚')&&row('3-1-002').includes('1 → 3枚'));
assert.ok(row('3-1-009').includes('画像未登録'));
assert.ok(row('P-custom-review').includes('data-image-id="P-custom-review"'));
assert.ok(review.el.get('carryPreviewSummary').textContent.includes('追加 2・保管 2'));
assert.equal(JSON.stringify(review.app.state.collection),beforeReview);
review.changeTarget({id:'',dataset:{carryQuantity:'3-1-002'},value:'3'});
assert.ok(!markup().includes('data-carry-section="store"'));
assert.ok(markup().includes('持参維持（変更なし） 3種・5枚'));
assert.ok(review.el.get('carryPreviewSummary').textContent.includes('追加 2・保管 0'));
review.changeTarget({id:'',dataset:{carryChoice:'3-1-001'},checked:false});
assert.ok(markup().includes('追加・倉庫入りはありません。'));
assert.ok(!markup().includes('data-carry-section="add"'));
assert.ok(markup().includes('倉庫維持（変更なし） 2種・4枚'));
review.changeTarget({id:'',dataset:{carryChoice:'3-1-010'},checked:true});
assert.ok(markup().includes('追加で持参 1種・1枚'));
assert.ok(row('3-1-010').includes('画像未登録'));
review.images.add('3-1-010');review.app.render();
assert.ok(row('3-1-010').includes('data-image-id="3-1-010"'));
assert.equal(JSON.stringify(review.app.state.collection),beforeReview);
const invalid={id:'',dataset:{carryQuantity:'3-1-010'},value:'9'};review.changeTarget(invalid);
assert.equal(invalid.value,1);assert.equal(review.app.getDraft().next['3-1-010'],1);
review.app.state.collection[0].home=3;review.app.render();
assert.equal(review.app.getDraft(),null);assert.equal(review.el.get('carryPreview').hidden,true);
console.log('carry movement groups, quantities, thumbnails, edits and stale review tests passed');

const acquisition=boot({...saved,area:'全エリア',owned:[],stPrefs:{cb:'auto',sn:'welcome'},includeUB:true,collection:[...sample,{id:'3-3-002',name:'カビゴン',home:1,carry:2}],avail:{'3-3-004':-1}});
const q=()=>acquisition.el.get('stQuickAcquire').innerHTML;
assert.equal(acquisition.el.get('stQuickAcquire').hidden,true);
acquisition.click({focus:'cb'});
assert.equal(acquisition.el.get('stQuickAcquire').hidden,false);
assert.ok(q().includes('黒バドレックス')&&q().includes('入手済みにする')&&q().includes('＋1枚入手'));
const beforeAcquisition=JSON.stringify(acquisition.app.state.collection);
acquisition.click({stOwned:'cb'});
assert.ok(acquisition.app.state.owned.includes('cb'));
assert.ok(q().includes('入手済')&&q().includes('未入手に戻す'));
assert.ok(acquisition.el.get('targets').innerHTML.includes('data-focus="cb"'));
assert.equal(acquisition.app.state.stPrefs.cb,'auto');
assert.equal(JSON.stringify(acquisition.app.state.collection),beforeAcquisition);
acquisition.click({stOwned:'cb'});
assert.ok(!acquisition.app.state.owned.includes('cb'));
assert.equal(JSON.stringify(acquisition.app.state.collection),beforeAcquisition);
acquisition.click({stCatch:'cb'});
const getRow=id=>acquisition.app.state.collection.find(r=>r.id===id);
assert.equal(getRow('3-3-004').carry,1);assert.equal(getRow('3-3-004').home,0);
assert.equal(acquisition.app.state.avail['3-3-004'],1);
assert.ok(acquisition.app.state.owned.includes('cb'));
assert.ok(q().includes('所持 1枚・持参 1枚'));
assert.ok(JSON.parse(acquisition.storage.get('frienda-xt3-v31')).owned.includes('cb'));
acquisition.click({stCatch:'cb'});
assert.equal(getRow('3-3-004').carry,2);
acquisition.click({focus:'sn'});acquisition.click({stCatch:'sn'});
assert.equal(getRow('3-3-002').home,1);assert.equal(getRow('3-3-002').carry,3);
assert.equal(acquisition.app.state.stPrefs.sn,'welcome');
acquisition.app.state.avail['3-3-002']=-1;
acquisition.click({stCatch:'sn'});assert.equal(acquisition.app.state.avail['3-3-002'],-1);
acquisition.click({focus:'ub-ni'});
assert.ok(q().includes('ウツロイド')&&!q().includes('＋1枚入手'));
const priorUB=JSON.stringify(acquisition.app.state.collection);
acquisition.click({stOwned:'ub-ni'});assert.ok(acquisition.app.state.owned.includes('ub-ni'));
assert.equal(JSON.stringify(acquisition.app.state.collection),priorUB);
acquisition.click({focus:'all'});assert.equal(acquisition.el.get('stQuickAcquire').hidden,true);
acquisition.change('includeUB',false);assert.ok(acquisition.app.state.owned.includes('ub-ni'));
console.log('quick ST acquisition, physical copies, preferences and UB tests passed');

const catalog=boot({...saved,owned:[],collection:[]},['3-3-004']);
const catEl=id=>catalog.el.get(id);
assert.ok(html.indexOf('id="collectionPanel"')<html.indexOf('id="supportPanel"'));
assert.ok(html.indexOf('id="pickAddDetails"')<html.indexOf('id="collectionList"'));
assert.ok(catEl('pickAddSelect').innerHTML.includes('黒バドレックス'));
assert.equal(catEl('pickAddRegister').disabled,true);
catalog.change('pickAddWave','XT3');
assert.ok(catEl('pickAddSelect').innerHTML.includes('黒バドレックス'));
assert.ok(!catEl('pickAddSelect').innerHTML.includes('3-1-001'));
catEl('pickAddSearch').value='黒バド';catalog.app.renderPickAddCatalog();
assert.ok(catEl('pickAddSelect').innerHTML.includes('3-3-004'));
assert.ok(!catEl('pickAddSelect').innerHTML.includes('3-3-003'));
catalog.change('pickAddSelect','3-3-004');
assert.ok(catEl('pickAddPreview').innerHTML.includes('data-image-id="3-3-004"'));
assert.equal(catEl('pickAddRegister').disabled,false);
catEl('pickAddLocation').value='carry';catEl('pickAddCount').value='2';
catalog.click({},'pickAddRegister');
const catRow=id=>catalog.app.state.collection.find(r=>r.id===id);
assert.equal(catRow('3-3-004').carry,2);assert.equal(catRow('3-3-004').home,0);
assert.ok(catalog.app.state.owned.includes('cb'));assert.equal(catRow('3-3-004').kind,'通常ST');
assert.equal(catEl('pickAddRegister').disabled,true);assert.ok(catEl('collectionMsg').textContent.includes('2枚追加'));
catalog.change('pickAddSelect','3-3-004');catEl('pickAddLocation').value='home';catEl('pickAddCount').value='1';
catalog.click({},'pickAddRegister');
assert.equal(catRow('3-3-004').carry,2);assert.equal(catRow('3-3-004').home,1);
catalog.app.state.avail['3-3-004']=-1;catalog.change('pickAddSelect','3-3-004');catEl('pickAddCount').value='1';
catalog.click({},'pickAddRegister');assert.equal(catalog.app.state.avail['3-3-004'],-1);
assert.equal(catRow('3-3-004').home,2);
catEl('newPickId').value='P-custom-123';catEl('newPickName').value='未登録ピック';catEl('newPickLocation').value='home';catEl('newPickCount').value='1';
catalog.click({},'collectionAdd');assert.equal(catRow('P-custom-123').home,1);
assert.equal(JSON.parse(catalog.storage.get('frienda-xt3-v31')).collection.length,2);
console.log('catalog search, wave filter, pick preview, registration, duplicates and manual fallback tests passed');

const preferred=boot({...saved,area:'ぬまち',areaMode:'avoid',owned:['ze'],stPrefs:{ze:'avoid',cb:'auto',cw:'auto'}});
const ranks=()=>preferred.app.areaRanks(),areaRow=n=>ranks().find(x=>x.name===n);
assert.equal(areaRow('ぬまち').rank,null);
preferred.changeTarget({id:'',dataset:{prefId:'cw'},value:'high'});
assert.ok(areaRow('ぬまち').rank!==null&&areaRow('ぬまち').avoided.some(x=>x.id==='ze'));
assert.ok(ranks()[0].entries.some(x=>x.id==='cw'));assert.equal(ranks()[0].name,'どうくつ');
assert.ok(preferred.el.get('areaPriorityNote').textContent.includes('白バドレックス'));
assert.ok(preferred.el.get('areas').innerHTML.includes('最優先 1'));
preferred.changeTarget({id:'',dataset:{prefId:'cw'},value:'auto'});
assert.equal(areaRow('ぬまち').rank,null);
preferred.click({focus:'cw'});
assert.ok(preferred.el.get('stQuickAcquire').innerHTML.includes('このSTをエリア優先'));
preferred.click({stTarget:'cw'});
assert.equal(preferred.app.state.areaMode,'target');assert.equal(preferred.app.state.areaTarget,'cw');
assert.equal(preferred.app.state.area,'ぬまち');assert.equal(preferred.app.state.focus,'cw');
assert.equal(ranks()[0].name,'どうくつ');assert.ok(areaRow('ぬまち').rank!==null);assert.equal(areaRow('かざん').rank,null);
preferred.change('areaMode','avoid');assert.equal(areaRow('ぬまち').rank,null);
preferred.click({focus:'cb'});preferred.change('areaMode','target');assert.equal(preferred.app.state.areaTarget,'cb');
preferred.change('areaTarget','cw');assert.equal(preferred.app.state.focus,'cw');
const loaded=JSON.parse(preferred.storage.get('frienda-xt3-v31'));assert.equal(loaded.areaTarget,'cw');assert.equal(loaded.areaMode,'target');
console.log('area priority override, direct target mode, restore and ranking tests passed');
