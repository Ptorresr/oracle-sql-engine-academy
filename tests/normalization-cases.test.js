const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),c={};vm.createContext(c);
for(const name of ['simulation/sql-semantic-core.js','simulation/relational-dependency-core.js','content/normalization-cases.js','content/normalization-forms.js','simulation/normalization-engine.js'])vm.runInContext(fs.readFileSync(name,'utf8'),c);
const E=c.OracleNormalizationEngine,C=c.OracleRelationalDependencyCore,cases=c.oracleNormalizationCases,plain=x=>JSON.parse(JSON.stringify(x));
const find=id=>cases.find(x=>x.id===id),build=(id,p)=>E.createTimeline(find(id),p);
assert.equal(cases.length,9);assert.equal(c.oracleNormalizationForms.length,9);
for(const data of cases){
 const before=JSON.stringify(data),t=build(data.id),again=build(data.id);
 assert.equal(JSON.stringify(t),JSON.stringify(again));assert.equal(JSON.stringify(data),before);assert.ok(Object.isFrozen(t.events[0].snapshot));
 assert.equal(t.analysis.instance.satisfies,true,data.id);
 assert.ok(t.sql.includes('CREATE TABLE'));assert.ok(t.sql.includes('INSERT INTO'));assert.ok(t.sql.includes('SELECT '));
 const seen=new Set();for(const table of t.tables){
   assert.ok(table.rows.length);for(const f of table.fks||[])assert.ok(seen.has(f.target),`${data.id} FK parent before child`);
   assert.equal(new Set(table.rows.map(row=>JSON.stringify(table.pk.map(k=>row[k])))).size,table.rows.length,`${data.id} PK uniqueness`);
   for(const row of table.rows)for(const a of table.columns)assert.ok(a in row);
   seen.add(table.name);
 }
 t.events.forEach((event,index)=>{assert.equal(event.step,index+1);for(const key of ['type','source','target','rowIds','blockIds','label','illustrativeMetrics'])assert.ok(key in event);for(const move of event.moves)assert.equal(event.type,'ATTRIBUTE_PROJECTED','Only educational projections move metadata');});
 assert.deepEqual(plain(t.results),plain(t.events.at(-1).snapshot.output));
}
const sales=build('commercial');assert.equal(sales.rows.length,5);assert.equal(sales.tables.length,4);assert.equal(sales.analysis.lossless.lossless,true);assert.equal(sales.analysis.preservation.preserved,true);
for(const [target,count] of [['1NF',1],['2NF',3],['3NF',4]])assert.equal(build('commercial',{target}).tables.length,count);
const unf=build('commercial',{target:'UNF'});assert.equal(unf.analysis.classification.first,null);assert.ok(!unf.sql.includes('CREATE TABLE'));
for(const algorithm of ['synthesis-3nf','decompose-bcnf'])assert.equal(build('commercial',{algorithm}).analysis.lossless.lossless,true);
const uni=build('university');assert.equal(uni.analysis.classification.third,true);assert.equal(uni.analysis.classification.bcnf,false);assert.equal(uni.analysis.lossless.lossless,true);assert.equal(uni.analysis.preservation.preserved,false);
const hr=build('human-resources',{skills:3,languages:2});assert.equal(hr.rows.length,6);assert.equal(hr.tables.reduce((n,t)=>n+t.rows.length,0),5);assert.equal(hr.analysis.lossless.scope,'under-explicit-mvd');assert.ok(hr.analysis.mvds.every(m=>m.check.satisfies));
const supply=build('supply',{jd:'B'});assert.equal(supply.analysis.reconstruction.equal,false);assert.deepEqual(plain(supply.analysis.reconstruction.spurious),[{proveedor:'S1',producto:'P1',proyecto:'J2'}]);assert.equal(build('supply',{jd:'A'}).analysis.reconstruction.equal,true);assert.equal(build('supply',{jd:'A'}).analysis.lossless.scope,'under-explicit-jd');
const temporal=build('temporal',{date:'2026-08-01'});assert.equal(temporal.analysis.temporal.state.salario,1200);assert.equal(temporal.analysis.temporal.state.departamento,'IT');assert.equal(temporal.analysis.temporal.state.cargo,'Analista');assert.equal(temporal.analysis.lossless.lossless,null);assert.equal(temporal.tables.reduce((n,t)=>n+t.rows.length,0),6);assert.equal(build('temporal',{date:'2026-07-01'}).analysis.temporal.state.salario,1200);assert.equal(build('temporal',{date:'2025-01-01'}).results.length,0);assert.throws(()=>build('temporal',{date:'2026-02-30'}),/fecha/);
assert.ok(build('temporal',{date:'2026-07-01'}).sql.includes("DATE '2026-07-01'"));assert.equal(temporal.analysis.intervals.valid,true);
assert.equal(E.validateIntervals([{name:'T',rows:[{empleado:1,vigencia_desde:'2026-01-01',vigencia_hasta:'2026-07-01'},{empleado:1,vigencia_desde:'2026-06-01',vigencia_hasta:'2026-12-01'}]}]).valid,false);
assert.equal(build('domains',{badPrice:true,discount:15}).analysis.domains.priceValid,false);assert.equal(build('domains',{discount:15}).analysis.domains.ruleValid,false);assert.equal(build('domains',{discount:15,category:'PREMIUM'}).analysis.domains.ruleValid,true);assert.equal(build('domains').analysis.domains.dknf,'not-verified');
const denorm=build('denormalization'),updates=denorm.events.filter(e=>e.type==='CUSTOMER_UPDATED'||e.type==='DERIVED_MAINTAINED');assert.equal(updates[0].snapshot.facts.stale,3);assert.equal(updates[1].snapshot.facts.stale,0);assert.equal(updates[1].snapshot.facts.derived[0].precio_acordado,1000);assert.equal(denorm.events.at(-1).snapshot.facts.derived.length,5);assert.ok(denorm.events.some(e=>e.type==='LINE_INSERTED'));assert.ok(denorm.events.some(e=>e.type==='LINE_DELETED'));
const star=build('warehouse',{dimension:'star'}),snow=build('warehouse',{dimension:'snowflake'});assert.equal(star.tables.length,5);assert.equal(snow.tables.length,7);assert.deepEqual(plain(star.analysis.dimensional.totals),{Tecnología:1100});assert.deepEqual(plain(star.analysis.dimensional.totals),plain(snow.analysis.dimensional.totals));assert.ok(star.sql.includes('JOIN DIM_PRODUCTO_STAR'));
const dual=build('duality');assert.equal(dual.analysis.document.productos[0].cantidad,1);assert.equal(dual.analysis.changedDocument.productos[0].cantidad,3);assert.equal(build('duality',{field:'nombre'}).analysis.duality.allowed,false);assert.ok(build('duality',{field:'nombre'}).events.some(e=>e.type==='DOCUMENT_UPDATE_DENIED'));assert.ok(dual.sql.includes('UNNEST (SELECT JSON'));assert.ok(dual.sql.includes('d.cantidad WITH UPDATE'));
for(const f of c.oracleNormalizationForms)for(const key of ['definition','simple','requirements','incorrect','dependencies','keys','transformation','result','advantage','limit','exercise','challenge'])assert.ok(f[key],`${f.label}: ${key}`);
console.log('Nine normalization cases: approved data/rules, formal scope, all normal forms, metadata events, Oracle SQL generation, temporal boundaries, MVD/JD, spurious tuples, domains, historical prices, Star/Snowflake and duality update policy passed.');
