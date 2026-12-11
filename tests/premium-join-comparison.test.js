const assert=require('assert'),fs=require('fs'),vm=require('vm');const c={globalThis:{}};
for(const f of ['content/execution-comparison-scenarios.js','simulation/join-comparison-engine.js','simulation/hash-join-engine.js','renderer/buffer-cache-scene.js','renderer/hash-join-premium-renderer.js','renderer/nested-loops-renderer.js'])vm.runInNewContext(fs.readFileSync(f,'utf8'),c);
const {oracleExecutionComparisonScenarios:scenarios,OracleJoinComparisonEngine:E,OraclePremiumHashJoinRenderer:H,OracleNestedLoopsRenderer:N}=c.globalThis;
for(const s of scenarios){const hash=E.createTimeline(s,'hash'),nested=E.createTimeline(s,'nested'),merge=E.createTimeline(s,'merge');assert.ok(E.compareLogicalResults(hash,nested,merge));
 const group=side=>({name:s[side].name,key:s[side].key,blocks:[...new Set(s[side].rows.map(r=>r.block))].map(id=>({id,rows:s[side].rows.filter(r=>r.block===id)}))});
 const adapted={id:s.id,build:group('left'),probe:group('right'),memoryCapacity:Infinity},original=JSON.stringify(hash);
 for(let i=0;i<hash.events.length;i++)for(const p of [0,.25,.5,.75,1]){const v=H.viewAt(adapted,hash,i,p);assert.strictEqual(v.event,hash.events[i],'comparison keeps its native event identity');if(v.object)assert.ok(v.object.rowIds.every(id=>v.event.rowIds.includes(id)));if(v.event.type==='HASH_PROBE')assert.deepStrictEqual(Array.from(v.matches),Array.from(v.event.rowIds.slice(1)),'uses native comparison event IDs without inventing matches');}
 assert.deepStrictEqual(Array.from(H.viewAt(adapted,hash,hash.events.length-1,1).state.output,r=>r.leftId+':'+r.rightId).sort(),Array.from(hash.canonicalResults));
 assert.deepStrictEqual(Array.from(N.viewAt(s,nested,nested.events.length-1,1).state.output,r=>r.leftId+':'+r.rightId).sort(),Array.from(merge.canonicalResults));assert.strictEqual(JSON.stringify(hash),original,'display adaptation does not create or mutate a timeline');
}
console.log('Premium comparison: three algorithms, native events, shared result identity and Hash/Nested scene reuse passed.');
