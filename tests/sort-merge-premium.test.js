const assert=require('assert'),fs=require('fs'),vm=require('vm');
const c={globalThis:{}};
for(const f of ['content/execution-comparison-scenarios.js','simulation/join-comparison-engine.js','renderer/buffer-cache-scene.js','renderer/premium-graphics-components.js','renderer/premium-execution-scene.js','renderer/sort-merge-premium-renderer.js'])vm.runInNewContext(fs.readFileSync(f,'utf8'),c);
const {oracleExecutionComparisonScenarios:ss,OracleJoinComparisonEngine:E,OraclePremiumSortMergeRenderer:R,OraclePremiumGraphics:G,OraclePremiumExecutionScene:S}=c.globalThis;
for(const s of ss){const t=E.createTimeline(s,'merge'),before=JSON.stringify(t);for(let i=0;i<t.events.length;i++)for(let n=0;n<=100;n++){
 const p=n/100,v=R.project(s,t,i,p),e=t.events[i];assert.strictEqual(v.event,e);
 for(const o of v.objects){assert.ok(o.rowIds.every(id=>e.rowIds.includes(id)));assert.ok(o.progress>=0&&o.progress<=1);const route=v.routes.find(r=>r.id===o.routeId);assert.ok(route.eventTypes.includes(e.type));}
 if(e.type==='EMIT_ROW')assert.strictEqual(v.output.length,E.stateAt(t,i-1).output.length+(p>=.82?1:0));
 if(e.type==='SORT_INPUT'&&p>=.82){const side=e.source===s.left.name?'left':'right';assert.deepStrictEqual(Array.from(v.queues[side],r=>r.id),Array.from(e.rowIds));}
 if(e.type==='MERGE_ADVANCE'&&e.rowIds.length===1&&p>=.82)assert.ok(v.phase.includes('Sin coincidencias'));
 for(const r of v.routes){const svg=G.pipeline('sort',r,false,'',{key:r.id,bounds:{x:0,y:0,width:1280,height:800}});assert.strictEqual((svg.match(/d="M /g)||[]).length,1);assert.ok(r.sourceNode&&r.targetNode&&r.objectType);}
}assert.strictEqual(JSON.stringify(t),before);assert.deepStrictEqual(Array.from(R.project(s,t,t.events.length-1,1).output,r=>r.leftId+':'+r.rightId).sort(),Array.from(t.canonicalResults));}
const duplicate={id:'dup',left:{name:'L',key:'k',rows:[{id:'a',k:1,block:'l'},{id:'b',k:1,block:'l'},{id:'n',k:null,block:'l'}]},right:{name:'R',key:'k',rows:[{id:'x',k:1,block:'r'},{id:'y',k:1,block:'r'},{id:'z',k:null,block:'r'}]}};
const t=E.createTimeline(duplicate,'merge');assert.strictEqual(R.project(duplicate,t,t.events.length-1,1).output.length,4);
assert.ok(ss.every(s=>R.isOrdered(s,'left')&&R.isOrdered(s,'right')),'existing datasets already ordered are identified honestly');
assert.strictEqual(S.pathThrough([[0,0],[100,0],[100,100]]),'M 0 0 L 70 0 Q 100 0 100 30 L 100 100');
const baseline={globalThis:{}};vm.runInNewContext(fs.readFileSync('renderer/buffer-cache-scene.js','utf8'),baseline);assert.strictEqual(G.definitions('same'),baseline.globalThis.OraclePremiumGraphics.definitions('same'),'approved definitions unchanged by additive extension');
assert.ok(G.dataCard({id:'<img>',label:'<svg>',rowIds:['<script>']}).includes('&lt;svg&gt;'));
console.log('Premium Sort Merge: real events, ordered inputs, arrival, multiplicity, NULL, shared geometry and approved graphics preserved.');
