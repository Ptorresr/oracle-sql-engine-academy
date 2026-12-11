const assert=require('assert');
const fs=require('fs');
const vm=require('vm');
const c={globalThis:{}};
for(const f of ['content/hash-join-scenarios.js','simulation/hash-join-engine.js','renderer/buffer-cache-scene.js','renderer/hash-join-premium-renderer.js'])vm.runInNewContext(fs.readFileSync(f,'utf8'),c);
const {OracleHashJoinEngine:engine,OraclePremiumHashJoinRenderer:r,oracleHashJoinScenarios:scenarios,OraclePremiumGraphics:g}=c.globalThis;
function validate(s){
 const t=engine.createTimeline(s), original=JSON.stringify(t), catalog=r.bucketCatalog(s,t);
 const allBuild=s.build.blocks.flatMap(b=>b.rows), expectedKeys=[...new Set(t.events.filter(e=>e.type==='HASH_BUILD').map(e=>allBuild.find(a=>a.id===e.rowIds[0])[s.build.key]))];
 assert.deepStrictEqual(Array.from(catalog,b=>b.key),expectedKeys,'buckets are exactly the educational Map keys');
 for(let i=0;i<t.events.length;i++)for(let n=0;n<=100;n++){
   const p=n/100,e=t.events[i],v=r.viewAt(s,t,i,p),routes=r.routesFor(s,t,i);
   assert.strictEqual(v.event,e,'no invented events');
   assert.strictEqual(v.index,i);
   if(v.object){assert.ok(v.object.rowIds.every(id=>e.rowIds.includes(id)));const route=routes.find(a=>a.id===v.activeRoute);assert.ok(route.eventTypes.includes(e.type));assert.ok(v.routeProgress>=0&&v.routeProgress<=1);}
   const old=engine.stateAt(t,Math.max(0,i-1));
   if(e.type==='HASH_BUILD'){
     assert.strictEqual(v.state.hashRows.length,old.hashRows.length+(p>=.82?1:0),'Build enters memory only on arrival');
     const b=v.buckets.find(a=>a.rowIds.includes(e.rowIds[0]));assert.strictEqual(b.stored.includes(e.rowIds[0]),p>=.82);
     const route=routes.find(a=>a.id==='hash-to-bucket');assert.ok(route.d.endsWith(`H ${978+68*b.rowIds.indexOf(e.rowIds[0])}`),'Build docks at its own resident position');
   }
   if(e.type==='HASH_PROBE'){
     assert.deepStrictEqual(Array.from(v.state.hashRows),Array.from(old.hashRows),'Probe never extracts resident Build rows');
     assert.deepStrictEqual(Array.from(v.matches),Array.from(e.matches));
     if(v.candidate)assert.ok(e.matches.includes(v.candidate),'only engine-backed comparisons');
     if(!e.matches.length){assert.notStrictEqual(v.verdict,'match');assert.strictEqual(v.candidate,null);if(p>=.82)assert.strictEqual(v.phase,'Probe · sin coincidencia');}else if(p>=.82)assert.strictEqual(v.phase,'Probe · claves coincidentes');
     if(v.key===null){assert.strictEqual(v.bucket,null);assert.strictEqual(v.matches.length,0);}
   }
   if(e.type==='EMIT_ROW'){
     assert.strictEqual(v.state.output.length,old.output.length+(p>=.82?1:0),'result appears on visible arrival');
     assert.deepStrictEqual(Array.from(v.object.rowIds),Array.from(e.rowIds));
     const route=routes.find(a=>a.id==='compare-to-results');assert.ok(route.d.includes(`Q 1040 ${734+route.slot*21} 1060 ${734+route.slot*21} H 1110`));
   }
   if(e.type==='SPILL_TEMP'){assert.strictEqual(v.object,null);assert.strictEqual(v.activeRoute,null,'no unmodelled TEMP transfers');}
   for(const b of v.buckets)assert.ok(b.stored.every(id=>v.state.hashRows.includes(id)));
 }
 const out=r.viewAt(s,t,t.events.length-1,1).state.output;
 assert.strictEqual(out.length,s.expectedRows);
 const expected=[];for(const a of allBuild)for(const b of s.probe.blocks.flatMap(x=>x.rows))if(a[s.build.key]!=null&&a[s.build.key]===b[s.probe.key])expected.push(a.id+':'+b.id);
 assert.deepStrictEqual(Array.from(out,p=>p.buildId+':'+p.probeId).sort(),expected.sort());
 assert.strictEqual(JSON.stringify(t),original,'rendering never changes the educational model');
 for(const route of r.routesFor(s,t,t.events.findIndex(e=>e.type==='HASH_BUILD'))){const m=g.pipeline('test',route,false,'',{key:route.id,bounds:{x:0,y:0,width:1280,height:900}});assert.strictEqual((m.match(/d="M /g)||[]).length,1,'shared centerline is authored once');assert.ok(m.includes(`href="#test-${route.id}-pipe-path"`));assert.ok(route.sourceNode&&route.targetNode&&route.direction&&route.objectType);}
}
scenarios.forEach(validate);
validate({id:'duplicates',build:{name:'B',key:'k',blocks:[{id:'b',rows:[{id:'a',k:1},{id:'b',k:1},{id:'n',k:null}]}]},probe:{name:'P',key:'k',blocks:[{id:'p',rows:[{id:'x',k:1},{id:'y',k:1},{id:'z',k:null},{id:'u',k:99}]}]},cacheSeed:[],memoryCapacity:8,expectedRows:4});
const s=scenarios[0],t=engine.createTimeline(s),build=t.events.findIndex(e=>e.type==='HASH_BUILD');
assert.strictEqual(r.viewAt(s,t,build,.299999).object.id,r.viewAt(s,t,build,.3).object.id,'row identity persists across route segments');
assert.ok(r.developer({build:{name:'<script>',key:'k',blocks:[{rows:[{id:'<img>',k:'<svg>'}]}]},probe:{name:'P',key:'k',blocks:[]}}, {event:{rowIds:[]}}).includes('&lt;svg&gt;'));
console.log('Premium Hash Join: actual Map buckets, arrival, identity, NULL, duplicates, results, event-backed comparisons and shared geometry passed.');
