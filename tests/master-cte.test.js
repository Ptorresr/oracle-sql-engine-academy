const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),c={};c.globalThis=c;vm.createContext(c);for(const f of ['simulation/sql-semantic-core.js','content/master-release-data.js','simulation/master-cte-engine.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const E=c.OracleMasterCteEngine,D=c.oracleMasterDatasets,canonical=t=>JSON.stringify(Array.from(t.results,r=>[r.id,r.values])),run=(d,v,extra={})=>E.createTimeline(d,{variant:v,...extra});
for(const d of D){for(const v of E.variants){const t=run(d,v);assert.equal(JSON.stringify(t),JSON.stringify(run(d,v)));assert.ok(t.events.every((e,i)=>e.step===i+1));assert.equal(new Set(t.results.map(r=>r.id)).size,t.results.length);}
assert.equal(canonical(run(d,'inline')),canonical(run(d,'materialized')));assert.equal(run(d,'inline').analysis.evaluations,2);assert.equal(run(d,'materialized').analysis.evaluations,1);
for(const v of ['pushdown','merging']){assert.equal(canonical(run(d,v)),canonical(run(d,'with')));assert.ok(run(d,v).analysis.equivalent);}
const semi=run(d,'unnesting');assert.equal(semi.results.length,d.rows.filter(r=>d.reference.some(q=>q.dept!==null&&q.dept===r.dept)).length);assert.match(semi.sql,/EXISTS/);
const one=run(d,'recursive',{maxDepth:1});assert.equal(one.results.length,1);assert.equal(one.results[0].values.depth,1);
const cyclic=run(d,'recursive',{cycle:'cyclic',maxDepth:12});assert.ok(cyclic.analysis.cycleCount>0);for(const r of cyclic.results.filter(r=>r.cycle))assert.equal(cyclic.results.filter(x=>x.path.join('.').startsWith(r.path.join('.')+'.')).length,0);assert.ok(cyclic.results.length<40);assert.match(cyclic.sql,/CYCLE staff_id/);assert.ok(!cyclic.sql.includes('WITH RECURSIVE'));
const grouped=run(d,'multiple');assert.equal(grouped.results.reduce((n,r)=>n+r.values.n,0),d.rows.filter(r=>r.salary!==null&&r.salary>=150).length);
}
console.log('CTEs: 3 datasets × 8 variants, inline/materialized equivalence, semijoin multiplicity, groups, recursive depth and branch-specific CYCLE termination passed.');

for(const v of ['pushdown','merging','unnesting']){const t=run(D[0],v);assert.ok(t.events.findIndex(e=>e.type==='TRANSFORMATION_BEFORE')<t.events.findIndex(e=>e.type==='TRANSFORMATION_AFTER'));assert.equal(t.analysis.evaluations,2);assert.equal(JSON.stringify(t.analysis.after),JSON.stringify(t.results));if(v!=='unnesting')assert.ok(t.analysis.projectionRowsBefore>t.analysis.projectionRowsAfter);else assert.ok(t.events.some(e=>e.type==='SEMIJOIN_KEY_SET'));}
