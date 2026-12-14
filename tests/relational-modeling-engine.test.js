const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),c={};vm.createContext(c);
for(const path of ['simulation/sql-semantic-core.js','simulation/relational-modeling-engine.js'])vm.runInContext(fs.readFileSync(path,'utf8'),c);
const E=c.OracleRelationalModelingEngine;
for(const domain of ['commercial','academic','assets'])for(const relationship of ['1:1','1:N','N:M'])for(const optional of [true,false]){
 const m=E.design({domain,relationship,optional});assert.ok(Object.isFrozen(m.tables));assert.equal(m.tables.length,relationship==='N:M'?3:2);assert.equal(m.sql,E.design({domain,relationship,optional}).sql);
 if(relationship==='N:M'){assert.equal(m.tables[2].fks.length,2);assert.equal(m.tables[2].pk.length,2);assert.ok(m.tables[2].columns.every(a=>a.notNull));}
 else {assert.equal(m.tables[1].columns.find(a=>a.name==='origen_id').notNull,!optional);assert.equal(m.tables[1].unique.length,relationship==='1:1'?1:0);}
 assert.ok(m.limitations.includes('no obliga'));
}
assert.equal(E.design({names:false}).tables[0].columns.length,1);assert.throws(()=>E.design({relationship:'2:7'}),/Cardinalidad/);
console.log('Relational modeling: three business domains, 1:1/1:N/N:M, optional participation, associative keys, unique/FK mapping, attribute selection, deterministic DDL and parent-participation caveat passed.');
