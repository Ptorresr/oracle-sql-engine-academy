const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),c={};vm.createContext(c);
for(const path of ['simulation/sql-semantic-core.js','simulation/vector-distance-engine.js','content/expert-ai-data.js','simulation/expert-vector-engine.js'])vm.runInContext(fs.readFileSync(path,'utf8'),c);
const E=c.OracleExpertVectorEngine,D=c.OracleVectorDistanceEngine,plain=x=>JSON.parse(JSON.stringify(x));
for(const data of c.oracleExpertAiDatasets)for(const metric of ['COSINE','EUCLIDEAN','DOT'])for(const dimensions of [2,3]){
 const saved=JSON.stringify(data),p={metric,dimensions,topK:3,ef:8,probes:3},comparison=E.compare(data,p);
 const independentlySorted=data.documents.map(row=>({id:row.id,distance:metric==='EUCLIDEAN'?Math.hypot(...row.vector.slice(0,dimensions).map((v,i)=>v-data.queryVector[i])):metric==='DOT'?-row.vector.slice(0,dimensions).reduce((sum,v,i)=>sum+v*data.queryVector[i],0):1-row.vector.slice(0,dimensions).reduce((sum,v,i)=>sum+v*data.queryVector[i],0)/(Math.hypot(...row.vector.slice(0,dimensions))*Math.hypot(...data.queryVector.slice(0,dimensions)))})).sort((a,b)=>a.distance-b.distance||a.id.localeCompare(b.id)).slice(0,3);
 assert.deepEqual(plain(comparison.exact.map(row=>row.id)),plain(independentlySorted.map(row=>row.id)));
 assert.equal(comparison.strategies[0].recall,1);assert.equal(comparison.strategies[2].recall,1,'Probing all IVF partitions recovers exact Top-K');
 assert.deepEqual([...comparison.ivf.clusters.flatMap(cluster=>cluster.rowIds)].sort(),[...data.documents.map(row=>row.id)].sort());
 for(const cluster of comparison.ivf.clusters)if(cluster.rowIds.length)for(let axis=0;axis<dimensions;axis++){const mean=data.documents.filter(row=>cluster.rowIds.includes(row.id)).reduce((sum,row)=>sum+row.vector[axis],0)/cluster.rowIds.length;assert.ok(Math.abs(mean-cluster.vector[axis])<1e-12);}
 for(const layer of comparison.graph.layers)for(const edge of layer.edges){assert.ok(layer.nodeIds.includes(edge.a)&&layer.nodeIds.includes(edge.b));assert.notEqual(edge.a,edge.b);}
 for(const trace of comparison.hnswSearch.trace)if(trace.type==='hop')assert.ok(comparison.graph.layers.find(layer=>layer.level===trace.level).edges.some(edge=>[edge.a,edge.b].includes(trace.from)&&[edge.a,edge.b].includes(trace.to)));
 for(const variant of ['embeddings','exact','hnsw','ivf','comparison']){
  const t=E.createTimeline(data,{...p,variant}),again=E.createTimeline(data,{...p,variant});assert.equal(JSON.stringify(t),JSON.stringify(again));assert.ok(Object.isFrozen(t.events[0].snapshot));
  const method=t.params.method,expected=t.analysis.strategies.find(s=>s.method===method);assert.deepEqual(plain(t.results.map(row=>row.id)),plain(expected.results.map(row=>row.id)));
  assert.equal(t.events.filter(e=>e.type==='VECTOR_DISTANCE_CALCULATED'||e.type==='IVF_CENTROID_COMPARED').length,expected.distanceEvaluations);
  assert.ok(t.sql.includes(`VECTOR(${dimensions}, FLOAT32)`));assert.ok(t.sql.includes(`DISTANCE`));assert.ok(t.events.every((event,i)=>event.step===i+1));
 }
 assert.equal(JSON.stringify(data),saved,'Educational source data stays immutable');
}
const data=c.oracleExpertAiDatasets[0],low=E.compare(data,{ef:1,probes:1}),high=E.compare(data,{ef:8,probes:3});assert.ok(low.hnswSearch.expanded.length<=1);assert.ok(high.hnswSearch.expanded.length<=8);assert.ok(low.ivfSearch.candidateIds.length<=high.ivfSearch.candidateIds.length);
const filtered=E.compare(data,{filter:'running',probes:3});assert.ok(filtered.strategies.every(s=>s.results.every(row=>row.category==='running')));assert.equal(filtered.strategies[2].recall,1);
assert.ok(E.compare(data,{filter:'absent'}).strategies.every(s=>s.results.length===0&&s.recall===null));
assert.equal(D.calculate('DOT',[1,2],[3,4]).value,-11);assert.throws(()=>E.compare({...data,documents:[data.documents[0]]}),/3–24/);
console.log('Expert Vector: independent distance ordering, dimensions, graph edges/greedy hops, deterministic L2 centroids, candidate budgets, equivalent populations/filters, exact IVF limit, recall, source immutability, model counters and SQL passed.');
