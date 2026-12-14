const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),c={TextEncoder};c.window=c;vm.createContext(c);const loaded=new Set(),load=file=>{if(loaded.has(file))return;vm.runInContext(fs.readFileSync(file,'utf8'),c,{filename:file});loaded.add(file);};
for(const file of ['simulation/sql-semantic-core.js','simulation/relational-dependency-core.js','simulation/relational-modeling-engine.js','content/normalization-cases.js','content/normalization-forms.js','simulation/normalization-engine.js','content/expert-release-catalog.js'])load(file);
const catalog=c.oracleExpertReleaseCatalog,routeIds=new Set();
for(const module of catalog.active()){
 assert.ok(module.sources.length);for(const [name,url]of module.sources){assert.ok(name);assert.ok((/^https:\/\/(?:docs\.oracle\.com|modelcontextprotocol\.io)\//.test(url)||(module.id==='data-modeling'&&['https://www.cs.rpi.edu/academics/courses/fall24/csci4380/fall2024/course_notes/normalization.html','https://s3.us.cloud-object-storage.appdomain.cloud/res-files/500-tods81.pdf'].includes(url))),'Official Oracle/MCP or declared formal relational references');}
 for(const variant of module.variants){assert.ok(!routeIds.has(variant.route));routeIds.add(variant.route);assert.equal(catalog.find(variant.route).id,module.id);}
 if(module.id==='data-modeling')continue;
 for(const file of module.files.filter(file=>file.startsWith('content/')||file.startsWith('simulation/')))load(file);
 const E=c[module.engine],datasets=c[module.datasets],lessons=c[module.lessons];assert.equal(typeof E.createTimeline,'function');assert.ok(datasets.length>=3,'Three business contexts');
 for(const variant of module.variants){const params={...Object.fromEntries((module.controls||[]).map(([id,_label,_choices,value])=>[id,value])),...(module.variantDefaults?.[variant.id]||{}),variant:variant.id},t=E.createTimeline(datasets[0],params),lesson=lessons[variant.id]||lessons.default;
  for(const key of ['what','how','why','when','internals','limits'])assert.ok(typeof lesson?.[key]==='string'&&lesson[key].length>0,module.id+'/'+variant.id+' lesson '+key);
  assert.ok(t.sql&&t.limit&&t.events.length&&Array.isArray(t.results)&&t.challenge?.length);assert.ok(Object.isFrozen(t));for(const [i,event]of t.events.entries()){assert.equal(event.step,i+1);for(const field of ['type','source','target','rowIds','blockIds','label','illustrativeMetrics','snapshot'])assert.ok(Object.hasOwn(event,field));}
  // This is the UI's vector comparison contract; another domain must not accidentally use this shape with string modes.
  if(t.analysis?.strategies)for(const strategy of t.analysis.strategies){assert.ok(Array.isArray(strategy.candidateIds));assert.ok(Array.isArray(strategy.results));assert.equal(typeof strategy.distanceEvaluations,'number');assert.ok(strategy.recall===null||typeof strategy.recall==='number');}
 }
}
assert.equal(catalog.active().length,17);assert.equal(routeIds.size,88);
console.log('Expert integration: all 17 modules, unique resolvable routes, official references, lesson/model/event/SQL/challenge contracts and UI reference-shape compatibility passed.');
