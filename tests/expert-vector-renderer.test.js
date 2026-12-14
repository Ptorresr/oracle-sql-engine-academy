const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),c={};vm.createContext(c);
for(const path of ['simulation/performance-event-adapter.js','simulation/buffer-cache-engine.js','simulation/sql-semantic-core.js','simulation/vector-distance-engine.js','content/expert-ai-data.js','renderer/buffer-cache-scene.js','renderer/premium-graphics-components.js','renderer/master-graphics-components.js','renderer/premium-execution-scene.js','renderer/expert-graphics-components.js','simulation/expert-vector-engine.js','renderer/expert-vector-renderer.js'])vm.runInContext(fs.readFileSync(path,'utf8'),c);
const E=c.OracleExpertVectorEngine,R=c.OracleExpertVectorRenderer,G=c.OraclePremiumGraphics;
const layouts=new Set();
for(const data of c.oracleExpertAiDatasets)for(const variant of ['exact','hnsw','ivf','comparison']){
 const t=E.createTimeline(data,{variant}),saved=JSON.stringify(t),geometry=R.geometry(t);assert.ok(Object.isFrozen(geometry));assert.equal(R.geometry(t),geometry);layouts.add(JSON.stringify(geometry.nodes.map(n=>[n.kind,n.x,n.y])));
 for(let index=0;index<t.events.length;index++)for(const p of [0,.5,1]){
  const v=R.project(null,t,index,p);for(const object of v.objects){if(object.id==='query-key'&&p<1){assert.ok(!v.nodes.find(n=>n.id===object.source)?.expertVisual.query,'The query cursor leaves its source before receipt');}const route=v.routes.find(r=>r.id===object.routeId);assert.ok(route);assert.ok(route.d.startsWith('M '));assert.ok(['forward','reverse'].includes(object.direction));assert.equal(object.hide,p===1);}
  for(const node of v.nodes){assert.ok(G.masterComponent('qa',node).includes('premium-metal-module'));assert.ok(G.masterNodeContent('qa',node).includes('data-expert-interior'));}
 }
 assert.equal(JSON.stringify(t),saved);
}
assert.equal(layouts.size,3,'Exact scan, layered graph and partition architecture have distinct compositions');
assert.ok(G.expertBackground('qa',{zones:[{x:0,y:100,w:200,h:200,label:'<script>'}]}).includes('&lt;script&gt;'));
console.log('Expert vector renderer: three architecture-specific layouts, cached shared paths, graph direction, identity/receipt, typed interiors and escaped layers passed.');
