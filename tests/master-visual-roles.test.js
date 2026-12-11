const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),c={};
c.globalThis=c;vm.createContext(c);
for(const f of ['simulation/performance-event-adapter.js','simulation/buffer-cache-engine.js','simulation/sql-semantic-core.js','content/master-release-data.js','renderer/buffer-cache-scene.js','renderer/premium-graphics-components.js','renderer/master-graphics-components.js','renderer/premium-execution-scene.js','renderer/master-premium-renderer.js',...['index','subquery','cte','window','aggregate','parallel'].map(n=>`simulation/master-${n}-engine.js`)])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const R=c.OracleMasterPremiumRenderer,G=c.OraclePremiumGraphics,d=c.oracleMasterDatasets[0];
const project=(t,type,p=1)=>R.project(null,t,t.events.findIndex(e=>e.type===type),p);
const markup=n=>G.masterNodeContent('test',n);
assert.equal(markup({type:'memory',rows:[{id:'legacy'}]}),null,'Legacy content retains the original renderer');
const sub=c.OracleMasterSubqueryEngine.createTimeline(d,{variant:'not-in',inner:'with-null'});
let v=project(sub,'SUBQUERY_PREDICATE'),engine=v.nodes.find(n=>n.id==='engine');
assert.equal(engine.masterVisual.truth,sub.events.find(e=>e.type==='SUBQUERY_PREDICATE').snapshot.facts.current.truth);
assert.equal((markup(engine).match(/data-truth-active="true"/g)||[]).length,1,'Only the derived truth state is lit');
const window=c.OracleMasterWindowEngine.createTimeline(d,{variant:'sum',frame:'RANGE'});
v=project(window,'FRAME_SELECT');const mem=v.nodes.find(n=>n.id==='memory');
assert.equal(mem.masterVisual.current,v.state.facts.currentRow);
assert.equal(v.nodes.find(n=>n.id==='engine').rows[0].rowId,v.state.facts.currentRow,'Operator shows the active logical reference, not the last pre-window input');
assert.equal(JSON.stringify(mem.masterVisual.frameIds),JSON.stringify(v.state.facts.frameIds));
assert.ok(markup(mem).includes('data-frame-bracket'));
assert.ok(markup(mem).includes('data-window-current="true"'));
const before=project(window,'PARTITION_STORE',.75),arrived=project(window,'PARTITION_STORE',1);
assert.equal(before.nodes.find(n=>n.id==='memory').rows.length,0,'No row appears in a future partition before receipt');
assert.equal(arrived.nodes.find(n=>n.id==='memory').rows.length,1);
const cte=c.OracleMasterCteEngine.createTimeline(d,{variant:'recursive'});v=project(cte,'RECURSIVE_ENQUEUE');
assert.equal(v.nodes.find(n=>n.id==='memory').masterVisual.kind,'cte-queue');
assert.ok(markup(v.nodes.find(n=>n.id==='memory')).includes('d=2'));
const aggregate=c.OracleMasterAggregateEngine.createTimeline(d,{variant:'hash',memory:1});v=project(aggregate,'TEMP_WRITE');
assert.equal(v.nodes.find(n=>n.id==='memory').masterVisual.kind,'groups');
assert.equal(v.state.metrics.tempWrites,1);
assert.ok(v.routes.some(r=>r.id==='memory--temp'));
const index=c.OracleMasterIndexEngine.createTimeline(d,{variant:'btree',columns:'staff_id',levels:3,key:4});v=project(index,'INDEX_DESCEND');
assert.ok(v.nodes.find(n=>n.id==='root').rows.some(r=>r.label.includes('…')),'Navigation displays model-derived separator bounds');
for(const E of ['Subquery','Cte','Window','Aggregate']){
 const t=c[`OracleMaster${E}Engine`].createTimeline(d),saved=JSON.stringify(t);
 for(let i=0;i<t.events.length;i++)for(const p of [0,.5,1])for(const n of R.project(null,t,i,p).nodes)if(n.masterVisual){const html=markup(n);for(const row of n.rows)assert.ok(html.includes(`data-premium-item="${G.escape(row.id)}"`));}
 assert.equal(JSON.stringify(t),saved,'Graphical content cannot mutate the educational model');
}
assert.ok(!markup({...mem,rows:[{id:'x',label:'<script>alert(1)</script>'}]}).includes('<script>'),'Labels remain escaped');
console.log('Master visual roles: truth, frame, recursion, group state, index bounds, identity, snapshot receipt, legacy isolation and escaping passed.');
