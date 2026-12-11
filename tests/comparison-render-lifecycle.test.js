const assert = require('node:assert/strict');
const h = require('./helpers/lifecycle-harness')('#comparison'), g = h.c;
for (const file of ['content/execution-comparison-scenarios.js', 'simulation/hash-join-engine.js', 'simulation/join-comparison-engine.js', 'renderer/join-comparison-renderer.js', 'ui/premium-pair-controller.js']) h.load(file);
g.OraclePremiumGraphics = {metalModule(){},escape:String};
const mounted = [];
// Preserve the real UI, timeline and pair controller; replace only native SVG painting.
function mount(stage, _scenario, timeline, index) {
  const entry = {stage, timeline, index}; mounted.push(entry);
  return {setProgress(p) { return {phase:p < .5 ? 'Transit' : 'Arrival',state:g.OracleJoinComparisonEngine.stateAt(timeline,p < 1 ? Math.max(0,index-1) : index)}; }};
}
g.OraclePremiumHashJoinRenderer = {mount}; g.OracleNestedLoopsRenderer = {mount};
g.OraclePremiumExecutionScene = {mount(stage, project, options) { const entry={stage,project};mounted.push(entry);return {setProgress:p=>project(p)}; }};
g.OraclePremiumSortMergeRenderer = {project:(_scenario,timeline,index,p)=>({phase:p < .5 ? 'Transit' : 'Arrival',state:g.OracleJoinComparisonEngine.stateAt(timeline,p < 1 ? Math.max(0,index-1) : index)})};
const writes = {};
for (const id of ['comparisonIsometric','comparisonLeftView','comparisonRightView','comparisonInspectorBody']) {
  const e=h.element(id);for(const prop of ['innerHTML','textContent']) {let value=e[prop];Object.defineProperty(e,prop,{get:()=>value,set(v){value=v;writes[id]=(writes[id]||0)+1;}});}
}
h.load('ui/join-comparison-lab.js');
const a=g.OracleJoinComparisonLab, root=h.element('executionComparisonLab');
assert.equal(mounted.length,2);
a.setSync(false);a.setActive('left');a.select(4);a.setVisualProgress('left',.2);
const initial=mounted.length, other=a.getTracks().right, otherState=JSON.stringify(other), card=writes.comparisonLeftView, body=writes.comparisonInspectorBody;
a.setVisualProgress('left',.3);
assert.equal(mounted.length,initial,'Progress does not reconstruct native paths');
assert.equal(writes.comparisonLeftView,card,'Progress with unchanged logical state does not replace cards');
assert.equal(writes.comparisonInspectorBody,body,'Unchanged Inspector text causes no DOM write');
a.setVisualProgress('left',.6);
assert.equal(writes.comparisonLeftView,card,'A visual phase alone does not rebuild educational tables');
assert.equal(writes.comparisonInspectorBody,body+1,'The Inspector still follows the visual phase');
a.next();
assert.equal(mounted.length,initial+1,'Only the changed track mounts its next event');
assert.equal(JSON.stringify(other),otherState,'The independent track retains exact state');
const count=mounted.length;
h.element('comparisonSync').onchange();
assert.equal(mounted.length,count,'Sync control preserves both unchanged SVG scenes');
assert.equal(writes.comparisonIsometric,1,'Panorama and stack control survive event and mode changes');
a.setActive('right');
assert.equal(root.querySelector('[data-active-track]').value,'right','Component/API selection and track selector agree');
a.setScenario(g.oracleExecutionComparisonScenarios[1].id);
assert.equal(mounted.length,count+2,'A new scenario invalidates both timelines');
assert.ok(h.element('comparisonResultCheck').textContent.includes('equivalentes'));
a.setSpeed(4);a.play();assert.equal(h.frames.size,1);a.pause();assert.equal(h.frames.size,0);
a.reset();assert.equal(a.getTracks().left.index,0);assert.equal(a.getTracks().right.index,0);
console.log('Comparison render lifecycle: native scenes retained across progress/mode, independent track preserved, phase Inspector current, scenario invalidation and scheduler cancellation.');
