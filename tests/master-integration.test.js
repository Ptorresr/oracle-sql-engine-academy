const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const c={};c.globalThis=c;vm.createContext(c);for(const f of ['content/master-release-catalog.js','content/runbook-chapters.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const modules=c.oracleMasterReleaseCatalog.active(),chapters=c.oracleAcademyRunbook.chapters;
assert.equal(modules.length,7);assert.equal(chapters.length,22);assert.equal(modules.flatMap(m=>m.variants).length,62);assert.equal(chapters.length,15+modules.length);assert.equal(chapters[0].id,'que');assert.equal(JSON.stringify(chapters.slice(0,15).map(ch=>ch.id)),JSON.stringify(['que','como','simulador','hashjoin','comparison','casos','dba','internals','intelligence','ai','reto','ai-internals','architecture-explorer','architecture-challenges','database-performance']));
for(const m of modules){assert.ok(chapters.some(ch=>ch.id===m.id));for(const v of m.variants)assert.equal(c.oracleMasterReleaseCatalog.find(v.route).id,m.id);assert.ok(fs.existsSync(m.file));assert.ok(m.sources.length);assert.ok(m.controls.length);}
const routes=modules.flatMap(m=>[m.id,...m.variants.map(v=>v.route)]);assert.equal(new Set(routes).size,routes.length);
for(const m of modules)assert.ok(fs.readFileSync('content/module-catalog.js','utf8').includes('oracleMasterReleaseCatalog'));
console.log(`${modules.length} enabled master modules / ${chapters.length} chapters: distinct routes, files, sources and additive catalog passed.`);
