const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const context={globalThis:{}};
for(const file of ['content/execution-comparison-scenarios.js','simulation/join-comparison-engine.js','renderer/buffer-cache-scene.js','renderer/nested-loops-renderer.js']) vm.runInNewContext(fs.readFileSync(file,'utf8'),context);
const {OracleNestedLoopsRenderer:r,OracleJoinComparisonEngine:engine,OraclePremiumGraphics:graphics,oracleExecutionComparisonScenarios:scenarios}=context.globalThis;
for(const scenario of scenarios){
  const timeline=engine.createTimeline(scenario,'nested'), before=JSON.stringify(timeline), seen=new Set();
  for(let index=0;index<timeline.events.length;index++){
    const e=timeline.events[index];
    for(let k=0;k<=100;k++){
      const p=k/100,v=r.viewAt(scenario,timeline,index,p);
      assert.strictEqual(v.event,e,'presentation retains the real educational event');
      if(v.object){
        assert.ok(v.object.rowIds.every(id=>e.rowIds.includes(id)),'moving data belongs to this event');
        assert.ok(r.routeById(v.activeRoute).eventTypes.includes(e.type),'route supports the actual event');
        assert.ok(v.routeProgress>=0&&v.routeProgress<=1);
        if(v.inner)seen.add(v.inner.id);
      }
      if(e.type==='INDEX_LOOKUP'&&e.rowIds.length===1){assert.strictEqual(v.inner,null);assert.notStrictEqual(v.verdict,'match');}
      if(e.type==='EMIT_ROW'){
        const previous=engine.stateAt(timeline,index-1).output.length;
        assert.strictEqual(v.state.output.length,previous+(p>=.82?1:0),'output is committed at visible arrival');
        assert.deepStrictEqual(Array.from(v.object.rowIds),Array.from(e.rowIds),'result retains both source IDs');
      }
      if(e.type==='NESTED_OUTER_ROW')assert.strictEqual(v.outer.id,e.rowIds[0]);
    }
    if(e.type==='EMIT_ROW'){
      const route=r.routesFor(timeline,index).find(v=>v.id==='compare-to-results');
      assert.ok(route.d.endsWith(`Q 1027 ${620+route.slot*19} 1051 ${620+route.slot*19} H 1072`),'result docks at its own slot');
    }
  }
  assert.strictEqual(JSON.stringify(timeline),before,'presentation never mutates timeline');
  assert.deepStrictEqual(Array.from(r.viewAt(scenario,timeline,timeline.events.length-1,1).state.output,p=>`${p.leftId}:${p.rightId}`).sort(),Array.from(timeline.canonicalResults));
  const expected=scenario.right.rows.filter(row=>timeline.events.some(e=>e.type==='INDEX_LOOKUP'&&e.rowIds.slice(1).includes(row.id))).map(row=>row.id);
  assert.deepStrictEqual([...seen].sort(),Array.from(expected).sort(),'every declared inner match can be seen in transit');
}
const duplicateNull={id:'edge',left:{name:'L',key:'k',rows:[{id:'a',k:1},{id:'b',k:1},{id:'n',k:null}]},right:{name:'R',key:'k',indexed:false,rows:[{id:'x',k:1},{id:'y',k:1},{id:'z',k:null}]}};
const t=engine.createTimeline(duplicateNull,'nested');assert.strictEqual(t.results.length,4,'2x2 duplicates remain four results');
const ni=t.events.findIndex(e=>e.type==='INDEX_LOOKUP'&&e.rowIds[0]==='n');
assert.strictEqual(r.viewAt(duplicateNull,t,ni,1).verdict,'no-match','NULL equality does not invent a match');
assert.strictEqual(r.viewAt(duplicateNull,t,ni,1).object,null,'absence never creates a result packet');
assert.ok(!r.viewAt(duplicateNull,t,ni,.1).detail.includes('Índice'),'unindexed scenario never claims indexed access');
assert.ok(r.developer({left:{name:'<svg>',key:'k',rows:[{id:'<img>',k:'<script>',label:'"&'}]},right:{name:'R',key:'k',rows:[]}}, {outer:null,inner:null}).includes('&lt;script&gt;'),'data remains escaped');
for(const route of r.routes){
  const options={key:route.id,bounds:{x:0,y:0,width:1280,height:760},diameter:40,material:'reinforced-glass',color:'#ffdc78',intensity:.85,direction:route.direction,couplings:true,state:'IDLE'};
  const markup=graphics.pipeline('one',route,false,'',options);
  assert.ok(markup.includes(`id="one-${route.id}-pipe-shell"`),'route masks are namespaced independently');
  assert.strictEqual((markup.match(/d="M /g)||[]).length,1,'the centerline geometry is authored once');
  assert.ok((markup.match(new RegExp(`href="#one-${route.id}-pipe-path"`,'g'))||[]).length>=15,'all material and mask layers reuse the centerline');
  assert.ok(markup.includes('data-pipeline-state="IDLE"')&&markup.includes('data-diameter="40"'));
  assert.ok(markup.includes('buffer-pipe-metal-edge')&&markup.includes('buffer-pipe-glass')&&markup.includes('buffer-pipe-inner-light'));
  const fittings=graphics.reflections('one',route,[{x:1,y:2,angle:0},{x:3,y:4,angle:90}],`one-${route.id}`,options);
  assert.ok(fittings.includes('data-connector-role="source"')&&fittings.includes('data-connector-role="destination"'));
  assert.ok(fittings.includes('rotate(90)'),'fittings align to the sampled route tangent');
  assert.ok(!markup.includes('animateMotion'));
}
const configurable=graphics.pipeline('one',r.routes[0],false,'',{key:'custom',diameter:72,material:'optical-glass',color:'#70eaff',intensity:1.4,direction:'reverse',branches:[{point:{x:12,y:13,angle:45}}],state:'REQUEST'});
assert.ok(configurable.includes('data-diameter="56"'),'diameter is clamped to the documented practical range');
assert.ok(configurable.includes('data-material="optical-glass"')&&configurable.includes('data-direction="reverse"'));
assert.ok(configurable.includes('data-pipeline-state="REQUEST"')&&configurable.includes('data-connector-role="branch"'));
const classList=()=>{const names=new Set();return {toggle:(name,on)=>on?names.add(name):names.delete(name),contains:(name)=>names.has(name)};};
const sourcePort={dataset:{connectorRole:'source'},classList:classList(),style:{setProperty(){}}};
const receiverPort={dataset:{connectorRole:'destination'},classList:classList(),style:{setProperty(){}}};
const sourceProgress={style:{}},currentLight={style:{}},localizedHalo={style:{},setAttribute(name,value){this[name]=value;}};
const mockGroup={dataset:{direction:'forward'},classList:classList(),style:{setProperty(){}},querySelector(selector){return selector==='.buffer-pipe-progress'?sourceProgress:selector==='.buffer-pipe-current'?currentLight:localizedHalo;},querySelectorAll(){return [];}};
const mockPorts={querySelectorAll(){return [sourcePort,receiverPort];}};
graphics.updatePipeline(mockGroup,{state:'TRANSFERRING',progress:.5,point:{x:42,y:19},intensity:.9,connectors:mockPorts});
assert.strictEqual(mockGroup.dataset.progress,'0.5');
assert.strictEqual(sourceProgress.style.strokeDasharray,'0.5 1');
assert.strictEqual(localizedHalo.cx,'42');assert.strictEqual(localizedHalo.cy,'19');
graphics.updatePipeline(mockGroup,{state:'TRANSFERRING',progress:.95,point:{x:58,y:23},intensity:1,connectors:mockPorts});
assert.ok(receiverPort.classList.contains('is-lit')&&receiverPort.classList.contains('is-receiving'),'arrival glow follows active route progress');
graphics.updatePipeline(mockGroup,{state:'ARRIVED',progress:1,point:{x:60,y:25},connectors:mockPorts});
assert.ok(receiverPort.classList.contains('is-arrived'),'the receiver port lights at arrival');
mockGroup.dataset.direction='reverse';
graphics.updatePipeline(mockGroup,{state:'TRANSFERRING',progress:.95,point:{x:58,y:23},connectors:mockPorts});
assert.ok(sourcePort.classList.contains('is-lit')&&sourcePort.classList.contains('is-receiving'),'reverse travel lights its actual receiving port');
graphics.updatePipeline(mockGroup,{state:'IDLE',progress:0,connectors:mockPorts});
assert.strictEqual(localizedHalo.style.opacity,'0','idle state clears the event-bound halo');
assert.ok(!sourcePort.classList.contains('is-lit')&&!receiverPort.classList.contains('is-lit'));
console.log('Premium Nested Loops: event/row identity, results, duplicates, NULL, scoped masks and arrival passed.');
