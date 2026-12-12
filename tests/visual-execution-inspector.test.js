const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),c={globalThis:{}};vm.runInNewContext(fs.readFileSync('ui/visual-execution-inspector.js','utf8'),c);const I=c.globalThis.OracleVisualExecutionInspector;
const e=Object.freeze({step:4,type:'HASH_PROBE',source:'Probe',target:'Hash',rowIds:Object.freeze(['p1','b1']),blockIds:Object.freeze([]),label:'Comparación declarada',explanation:{what:'Clave 7',how:'Map educativo'}}),s={index:3,event:e,progress:.4,view:{activeRoute:'probe-bucket',buckets:[{id:'key:7',key:7,stored:['b1']}],state:{},limit:'Sin colisiones inventadas'}};
assert.equal(I.facts(s,{id:'key:7',type:'hash-bucket'})['Datos / claves'],'Clave: 7 · filas: b1');assert.equal(I.facts(s,{id:'probe-bucket',type:'connection',source:'probe',target:'hash'})['Origen → destino'],'probe → hash');assert.equal(I.facts(s)['Evento asociado'],'4 · HASH_PROBE');assert.equal(I.facts({...s,state:{},view:{state:{cacheState:{residentBlockIds:['B1']}}}},{id:'0',type:'memory-cell'}).Estado,'Ocupada por B1');assert.equal(JSON.stringify(e),JSON.stringify(s.event));
const src=fs.readFileSync('ui/visual-execution-inspector.js','utf8');assert.ok(!/setInterval|setTimeout|createTimeline|createMotionController/.test(src));
console.log('Visual Inspector: current event, existing bucket/slot identity and route, no second model/timeline/clock.');

const live={...s,scenario:{tables:[{rows:[{id:'line',cantidad:1}]}]},view:{objects:[{id:'line',source:'current'}],inspectorRows:[{id:'line',containerId:'input',cantidad:1},{id:'line',containerId:'current',cantidad:5}]}};
assert.equal(I.facts(live,{id:'line',type:'data-row',containerId:'current'})['Datos / claves'],'cantidad=5');
assert.equal(I.facts(live,{id:'line',type:'data-row',containerId:'input'})['Datos / claves'],'cantidad=1');
assert.equal(I.facts(live)['Datos / claves'],'cantidad=5','A moving object resolves its current source, preserving input snapshots');
