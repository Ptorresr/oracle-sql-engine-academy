const assert = require('node:assert/strict');
const h = require('./helpers/lifecycle-harness')('#architecture-explorer');
for(const f of ['content/oci-architecture-components.js','content/oci-reference-architectures.js','content/architecture-learning-content.js','simulation/architecture-graph-engine.js','simulation/architecture-flow-engine.js','simulation/architecture-security-engine.js','simulation/architecture-what-if-engine.js','simulation/architecture-deployment-guide.js','renderer/architecture-canvas-renderer.js','renderer/architecture-flow-renderer.js','renderer/architecture-inspector-renderer.js','ui/architecture-explorer.js'])h.load(f);
const a=h.c.OracleArchitectureExplorer;
a.setScenario('finance-rag');a.select(2);a.setVisualProgress(.35);a.play();h.tick(0);h.tick(240);
const s=a.getState(),timeline=JSON.stringify(a.getTimeline()),old=[...h.frames.values()][0];
h.navigate('#architecture-challenges');
assert.equal(a.getState().playing,false,'S9-A02: Challenges is a distinct context');assert.equal(h.frames.size,0);
h.tick(9000);old(9000);assert.equal(a.getState().progress,s.progress);assert.equal(a.getState().index,s.index);
h.navigate('#architecture-explorer','popstate');
assert.equal(JSON.stringify(a.getTimeline()),timeline,'Returning preserves the finance graph, not the default retail scenario');
assert.equal(a.getState().index,s.index);assert.equal(a.getState().progress,s.progress);assert.equal(a.getState().playing,false);
a.play();old(12000);h.tick(13000);h.tick(13240);assert.ok(a.getState().progress>s.progress);
for(let i=0;i<12;i++){h.navigate('#architecture-challenges');h.navigate('#architecture-explorer','popstate');assert.equal(a.getState().playing,false);a.play();assert.equal(h.frames.size,1);}
h.hidden(true);assert.equal(h.frames.size,0);h.hidden(false);assert.equal(a.getState().playing,false);
a.play();h.reduce(true);const p=a.getState().progress;h.tick(60000);assert.equal(a.getState().progress,p);h.reduce(false);a.reset();assert.equal(a.getState().index,0);
console.log('Architecture lifecycle: real graph/UI, Explorer ↔ Challenges, finance scenario/index preserved, no autoplay, stale callbacks and bounded scheduling.');
