const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),c={};vm.createContext(c);
for(const file of ['simulation/sql-semantic-core.js','simulation/vector-distance-engine.js','content/expert-ai-data.js','content/expert-generative-data.js','simulation/expert-generative-engine.js'])vm.runInContext(fs.readFileSync(file,'utf8'),c);
const E=c.OracleExpertGenerativeEngine,S=c.OracleSqlSemanticCore,plain=x=>JSON.parse(JSON.stringify(x));
assert.deepEqual(plain(E.tokens('PAGO, pago y conciliación.')),['pago','y','conciliacion']);
for(const data of c.oracleExpertGenerativeDatasets){
 const original=JSON.stringify(data),chunks=E.chunks(data);assert.equal(chunks.length,16);assert.equal(new Set(chunks.map(r=>r.id)).size,16);assert.equal(E.chunks(data,'document').length,8);
 for(const chunk of chunks){const doc=data.documents.find(d=>d.id===chunk.docId);assert.equal(doc.text.slice(chunk.offset-1,chunk.offset-1+chunk.length),chunk.text);assert.deepEqual(plain(chunk.vector),plain(doc.vector));}
 const rag=E.createTimeline(data,{variant:'rag',topK:3});assert.equal(rag.events.filter(e=>e.type==='CHUNK_VECTOR_STORED').length,16);const last=rag.events.at(-1).snapshot;assert.equal(last.facts.context.length,3);assert.equal(last.output.length,1);for(const row of last.facts.context){assert.ok(last.facts.prompt.includes(row.text));assert.ok(last.output[0].values.answer.includes('['+row.id+'] '+row.text));}
 const empty=E.createTimeline(data,{variant:'rag',filter:'absent-category'});assert.equal(empty.analysis.selected.length,0);assert.equal(empty.events.at(-1).snapshot.facts.answer,'Sin evidencia elegible: no se produce una respuesta factual.');assert.equal(empty.events.filter(e=>e.type==='CONTEXT_RETRIEVED').length,0);
 for(const penalty of [1,10,60])for(const filter of ['all',data.documents[0].category,'absent-category']){
  const a=E.hybrid(data,{penalty,filter,topK:3,branchK:2});assert.ok(a.left.length<=2&&a.right.length<=2);assert.equal(new Set(a.ranked.map(r=>r.id)).size,a.ranked.length);
  for(const row of a.ranked){const t=a.left.findIndex(r=>r.id===row.id),v=a.right.findIndex(r=>r.id===row.id);assert.equal(row.score,(t>=0?1/(penalty+t+1):0)+(v>=0?1/(penalty+v+1):0));assert.ok(filter==='all'||row.category===filter);}
  for(let i=1;i<a.ranked.length;i++)assert.ok(a.ranked[i-1].score>=a.ranked[i].score);
  const h=E.createTimeline(data,{variant:'hybrid',penalty,filter,topK:3,branchK:2});assert.deepEqual(plain(h.results.map(r=>r.id)),plain(a.selected.map(r=>r.id)));assert.equal(h.events.at(-1).snapshot.metrics.comparisons,a.eligible.length*2);
 }
 const reference=E.select(data,{generation:'correct'});assert.ok(reference.approved);const eligible=data.sqlTask.rows.filter(r=>r.status===data.sqlTask.predicate);
 if(data.sqlTask.operation==='list')assert.deepEqual(plain(reference.result),plain(eligible.map(r=>({id:r.id,amount:r.amount}))));
 else for(const row of reference.result)assert.equal(row.total,eligible.filter(r=>r.category===row.category).reduce((n,r)=>n+(data.sqlTask.operation==='count'?1:r.amount),0));
 for(const generation of ['correct','unknown-column','unsafe','wrong-intent']){
  const t=E.createTimeline(data,{variant:'select-ai',generation}),approved=generation==='correct';assert.equal(t.analysis.approved,approved);assert.equal(t.events.some(e=>e.type==='APPROVED_QUERY_REQUEST'),approved);assert.equal(t.events.filter(e=>e.type==='EDUCATIONAL_ROW_EVALUATED').length,approved?data.sqlTask.rows.length:0);assert.equal(t.results.length,approved?reference.result.length:0);assert.ok(t.sql.includes(data.sqlTask.sql));
 }
 for(const variant of ['rag','hybrid','select-ai']){const t=E.createTimeline(data,{variant});assert.ok(Object.isFrozen(t));assert.equal(JSON.stringify(E.createTimeline(data,{variant})),JSON.stringify(t));for(let i=0;i<t.events.length;i++){const ev=t.events[i];assert.equal(ev.step,i+1);assert.ok(Array.isArray(ev.rowIds)&&Array.isArray(ev.blockIds));assert.equal(JSON.stringify(S.stateAt(t,i,.5)),JSON.stringify(i?t.events[i-1].snapshot:t.initial));for(const move of ev.moves)assert.ok(move.id&&move.source&&move.target);}}
 assert.equal(JSON.stringify(data),original);
}
assert.throws(()=>E.createTimeline({documents:[{id:'bad',text:''}]}));
console.log('Generative engine: chunk offsets/provenance, exact context, abstention, RRF/filters, catalogued SQL/intention/policy, derived results and deterministic timelines passed.');
