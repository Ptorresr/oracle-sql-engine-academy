const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const c={globalThis:{}};for(const f of ['content/performance-scenarios.js','simulation/performance-event-adapter.js','simulation/workarea-temp-engine.js','renderer/buffer-cache-scene.js','renderer/premium-graphics-components.js','renderer/premium-execution-scene.js','renderer/workarea-premium-renderer.js'])vm.runInNewContext(fs.readFileSync(f,'utf8'),c);
const {oraclePerformanceScenarios:ss,OracleWorkareaTempEngine:E,OraclePremiumWorkareaRenderer:R}=c.globalThis;
for(const s of ss)for(const params of [{rows:4,memoryBudgetUnits:64},{rows:12,rowUnits:1,memoryBudgetUnits:8},{rows:120,rowUnits:8,memoryBudgetUnits:4},{rows:0}]){
 const t=E.createTimeline(s,params),before=JSON.stringify(t);let geometry;
 for(let i=0;i<t.events.length;i++)for(const p of [0,.25,.5,.75,.819,.82,1]){const v=R.project(s,t,i,p),e=t.events[i];assert.equal(v.event,e);assert.equal(v.arrived,p>=.82);for(const o of v.objects){const r=v.routes.find(r=>r.id===o.routeId);assert.ok(r.eventTypes.includes(e.type));assert.ok(o.rowIds.every(id=>e.rowIds.includes(id)));assert.ok((o.blockIds||[]).every(id=>e.blockIds.includes(id)));assert.ok(o.progress>=0&&o.progress<=1);}
 const temp=v.routes.find(r=>r.id==='workarea-temp');geometry??=temp.d;assert.equal(temp.d,geometry);assert.equal(temp.direction,e.type==='TEMP_READ'?'reverse':'forward');
 if(e.type==='WORKAREA_COMPLETE')assert.equal(v.output.length,p>=.82?t.resultRowIds.length:0);
 if(e.type==='TEMP_WRITE'&&p<.82)assert.equal(v.state.metrics.tempWriteEvents,e.illustrativeMetrics.tempWriteEvents-1);
 if(e.type==='TEMP_READ'&&p<.82)assert.equal(v.state.metrics.tempReadEvents,e.illustrativeMetrics.tempReadEvents-1);
 if(t.parameters.classification==='OPTIMAL')assert.ok(!v.objects.some(o=>o.routeId==='workarea-temp'));
 }
 assert.equal(JSON.stringify(t),before);
}
const scene=fs.readFileSync('renderer/premium-execution-scene.js','utf8');assert.ok(scene.includes('getTotalLength')===false,'sampling delegated to approved native path sampler');assert.ok(scene.includes('v.routes.find(r=>r.id===o.routeId).direction'));
assert.ok(!fs.readFileSync('ui/workarea-temp-lab.js','utf8').includes('setInterval'));
console.log('Premium Workarea: native TEMP write/read identity, same path reversed, delayed reception, Optimal/One-Pass/Multi-Pass and zero rows.');

const scenario=ss[1],timeline=E.createTimeline(scenario),write=timeline.events.findIndex(e=>e.type==='TEMP_WRITE'),received=R.project(scenario,timeline,write,1),node=received.nodes.find(n=>n.id==='temp');assert.ok(received.objects[0].hide,'Transferred packet docks as the resident symbol');const markup=c.globalThis.OraclePremiumExecutionScene.nodeMarkup('temp-test',node,received.blockPalette);assert.ok(markup.includes('data-block-54-45-4d-50'),'Resident uses the same per-identity symbol as the moving block');assert.ok(Math.abs(node.blockPort.x-1175.3846153846155)<1e-9);
