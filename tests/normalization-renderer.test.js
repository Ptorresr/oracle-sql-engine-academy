const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),c={};vm.createContext(c);
for(const path of ['simulation/performance-event-adapter.js','simulation/buffer-cache-engine.js','simulation/sql-semantic-core.js','simulation/relational-dependency-core.js','content/normalization-cases.js','renderer/buffer-cache-scene.js','renderer/premium-graphics-components.js','renderer/master-graphics-components.js','renderer/premium-execution-scene.js','simulation/normalization-engine.js'])vm.runInContext(fs.readFileSync(path,'utf8'),c);
const before=c.OraclePremiumGraphics,sample={x:30,y:40,w:300,h:240,type:'subquery-engine',rows:[{id:'r1',label:'Known row'}],masterVisual:{kind:'comparison',truth:'TRUE'}};
const material=before.masterComponent('legacy',sample),interior=before.masterNodeContent('legacy',sample);
vm.runInContext(fs.readFileSync('renderer/normalization-premium-renderer.js','utf8'),c);
const G=c.OraclePremiumGraphics,R=c.OracleNormalizationPremiumRenderer,E=c.OracleNormalizationEngine;
assert.equal(G.masterComponent('legacy',sample),material);assert.equal(G.masterNodeContent('legacy',sample),interior);
for(const name of ['definitions','pipeline','dataBlock','dataCard','premiumDatafile','premiumTable','technologyBackground'])assert.equal(G[name],before[name],'Approved primitive retained: '+name);
for(const data of c.oracleNormalizationCases){
 const t=E.createTimeline(data),saved=JSON.stringify(t),geometry=R.geometry(t);assert.ok(Object.isFrozen(geometry));assert.equal(R.geometry(t),geometry,'Immutable geometry is cached');
 for(let i=0;i<t.events.length;i++)for(const p of [0,.25,.5,.75,1]){
  const v=R.project(null,t,i,p);for(const o of v.objects){const route=v.routes.find(r=>r.id===o.routeId);assert.ok(route);assert.ok(route.eventTypes.includes(v.event.type));assert.equal(o.id,v.event.moves[0].id);const target=v.nodes.find(n=>n.id===route.targetNode);assert.equal(target.rows.some(row=>row.id===o.id),p===1);}
  for(const node of v.nodes){const html=G.masterNodeContent('qa',node);for(const row of node.rows)assert.ok(html.includes(`data-premium-item="${G.escape(row.id)}"`));}
 }
 assert.equal(JSON.stringify(t),saved);assert.ok(R.erDiagram({tables:t.tables}).includes('PK / FK'));
 if(data.id==='temporal')assert.ok(R.temporalDiagram(t).includes('HISTORIAS INDEPENDIENTES'));
 if(data.id==='warehouse'){assert.ok(R.dimensionalDiagram(t).includes('SUBCATEGORIA'));assert.ok(R.dimensionalDiagram(E.createTimeline(data,{dimension:'star'})).includes('STAR · REDUNDANCIA'));
 }
}
const unsafe={x:0,y:0,w:300,h:240,normalizationVisual:{},rows:[{id:'<script>',label:'<img onerror=alert(1)>'}]};assert.ok(!G.masterNodeContent('x',unsafe).includes('<img'));
console.log('Normalization renderer: cached authored geometry, persistent attribute identities, arrival threshold, specialized relational/temporal/dimensional graphics, escaping and unchanged premium primitives passed.');
