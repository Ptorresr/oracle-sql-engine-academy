const assert = require('node:assert/strict');
const fs = require('node:fs');
const h = require('./helpers/lifecycle-harness')('#premium-tour'),g=h.c,L=g.OraclePlaybackLifecycle;
const specs=[['buffer-cache','buffer-cache-io'],['nested-loops','nested-loops-join'],['premium-hash','hash-join-premium'],['sort-merge-join','sort-merge-join'],['comparison','comparison'],['workarea-temp','pga-workareas-temp'],['optimizer-cardinality','optimizer-cardinality'],['intelligence','intelligence'],['performance-what-if','performance-what-if'],['ai-internals','ai-vector-search'],['architecture','architecture-explorer'],['hash','hashjoin']];
const clocks=new Map();let time=0;
for(const [id]of specs){
  const state={index:0,progress:1,result:[]};
  const clock=g.OraclePremiumTimelinePlayback.create({context:id,getIndex:()=>state.index,getProgress:()=>state.progress,getSpeed:()=>1,getEvents:()=>[{}, {}, {}],durationMs:()=>1000,onIndex:(i,p)=>{state.index=i;state.progress=p;},onProgress:p=>{state.progress=p;if(p===1)state.result=[state.index];}});
  const api={root:h.element(id),play:clock.play,pause:clock.pause,getState:()=>({...state,playing:clock.playing}),reset(){clock.pause();state.index=0;state.progress=1;state.result=[];}};
  clocks.set(id,api);L.register({id,root:api.root,getState:api.getState,pause:api.pause});
}
const listenerCount=()=>[...h.listeners.values()].reduce((n,s)=>n+s.size,0),listeners=listenerCount();
for(const [id,route]of specs){
  const a=clocks.get(id);a.play();assert.equal(a.getState().playing,false,'Catalog APIs cannot play');
  h.navigate('#'+route);a.play();a.play();assert.equal(h.frames.size,1,'Repeated Play schedules once');h.tick(time+=1000);h.tick(time+=200);
  const frozen=JSON.stringify(a.getState()),obsolete=[...h.frames.values()][0];h.navigate('#dashboard');
  assert.equal(h.frames.size,0);const paused=JSON.stringify(a.getState());obsolete(time+9000);assert.equal(JSON.stringify(a.getState()),paused);
  h.navigate('#'+route,'popstate');assert.equal(JSON.stringify(a.getState()),paused,'Back restores ownership without resetting or resuming');a.play();obsolete(time+20000);
  assert.equal(a.getState().progress,JSON.parse(frozen).progress,'Stale RAF remains invalid after Resume');h.tick(time+=1000);h.tick(time+=200);assert.ok(a.getState().progress>JSON.parse(paused).progress);a.pause();
  a.play();const visiblePosition=a.getState().progress;h.hidden(true);assert.equal(h.frames.size,0);h.hidden(false);assert.equal(a.getState().playing,false);assert.equal(a.getState().progress,visiblePosition);
  // Every Presentation source is an alternative view of that same controller.
  h.navigate('#premium-tour');L.enterPresentation(id);assert.equal(L.getState().presentation,id);a.play();assert.equal(a.getState().playing,true);
  for(const [other,b]of clocks)if(other!==id){b.play();assert.equal(b.getState().playing,false,'Only the modal source can play');}
  L.exitPresentation();assert.equal(h.frames.size,0);const modalPaused=JSON.stringify(a.getState());h.navigate('#'+route);assert.equal(JSON.stringify(a.getState()),modalPaused);a.reset();
}
const a=clocks.get('architecture');h.navigate('#architecture-finance');a.play();h.tick(time+=1000);h.tick(time+=100);
h.navigate('#architecture-challenges');assert.equal(a.getState().playing,false);assert.equal(L.getState().active,null);
h.navigate('#architecture-explorer','popstate');assert.equal(a.getState().playing,false);a.play();const p=a.getState().progress;
h.hidden(true);assert.equal(h.frames.size,0);a.play();assert.equal(a.getState().playing,false);h.hidden(false);assert.equal(a.getState().progress,p);assert.equal(a.getState().playing,false);
a.play();h.reduce(true);assert.equal(a.getState().progress,p);assert.equal(h.frames.size,0);a.play();assert.equal(a.getState().playing,false);h.reduce(false);assert.equal(a.getState().playing,false);
a.play();h.emit('pagehide');assert.equal(h.frames.size,0);a.play();assert.equal(a.getState().playing,false);h.emit('pageshow');assert.equal(a.getState().playing,false);
L.enterPresentation('hash');clocks.get('hash').play();h.navigate('#como','popstate');assert.equal(L.getState().presentation,null);assert.equal(h.frames.size,0);
// Hundreds of activations/registrations keep one set of global listeners and no work in idle.
for(let i=0;i<100;i++){const[id,route]=specs[i%specs.length],a=clocks.get(id);L.register({id,root:a.root,getState:a.getState,pause:a.pause});h.navigate('#'+route);a.play();h.navigate('#premium-tour','popstate');}
h.load('ui/playback-lifecycle.js');assert.equal(g.OraclePlaybackLifecycle,L);assert.equal(listenerCount(),listeners);assert.equal(L.getState().registered.length,12);assert.equal(h.frames.size+h.timers.size,0);
// Comparison and What-If authorize multiple tracks within one context, never two laboratories.
h.load('ui/premium-pair-controller.js');
for(const [id,keys]of [['comparison',['left','right']],['performance-what-if',['A','B']]]){
  let sync=true,active=keys[0];const tracks=Object.fromEntries(keys.map(k=>[k,{index:0,progress:1,timeline:{events:[{},{},{}]}}]));
  const pair=g.OraclePremiumPairController.create({context:id,keys,getTracks:()=>tracks,getActive:()=>active,isSync:()=>sync,getSpeed:()=>1,duration:()=>1000});
  L.register({id,root:h.element(id),getState:()=>({playing:pair.playing}),pause:pair.pause});h.navigate('#'+(id==='comparison'?'comparison':'performance-what-if'));pair.play();pair.play();assert.equal(h.frames.size,2);h.tick(time+=1000);h.tick(time+=200);assert.equal(tracks[keys[0]].progress,tracks[keys[1]].progress);
  h.navigate('#architecture-challenges');assert.equal(h.frames.size,0);const before=JSON.stringify(tracks);h.tick(time+=2000);assert.equal(JSON.stringify(tracks),before);
  h.navigate('#'+id);assert.equal(pair.playing,false);sync=false;pair.play();assert.equal(h.frames.size,1);pair.pause();pair.reset();assert.ok(keys.every(k=>tracks[k].index===0));
}
assert.equal(h.frames.size+h.timers.size,0);
// Explicit Play on an embedded lab activates that lab before its handler runs.
h.navigate('#database-performance');const b=h.element('bufferPlay');b.parent=clocks.get('buffer-cache').root;b.addEventListener('click',()=>clocks.get('buffer-cache').play());b.click();assert.equal(h.c.location.hash,'#buffer-cache-io');assert.equal(clocks.get('buffer-cache').getState().playing,true);clocks.get('buffer-cache').pause();
// All source adapters and portal pushState notifications participate in the tested contract.
for(const [file,id]of [['hash-join-visualizer','hash'],['workarea-temp-lab','workarea-temp'],['optimizer-cardinality-lab','optimizer-cardinality'],['sql-intelligence-lab','intelligence'],['oracle-ai-internals-lab','ai-internals'],['architecture-explorer','architecture'],['join-comparison-lab','comparison'],['performance-what-if-lab','performance-what-if']])assert.ok(fs.readFileSync('ui/'+file+'.js','utf8').includes("context:'"+id+"'"));
assert.ok(fs.readFileSync('assets/portal.js','utf8').includes("CustomEvent('academy:route-change'"));
assert.ok(fs.readFileSync('index.html','utf8').indexOf('ui/playback-lifecycle.js')<fs.readFileSync('index.html','utf8').indexOf('ui/presentation-mode.js'));
console.log('Global lifecycle: twelve sources, exact inactive state, hashes/popstate, catalog, Presentation ownership, visibility, reduced motion, rapid navigation, bounded listeners and authorized A/B tracks.');

// Repainting another lab must not write unchanged decorations into inactive chapters.
{
  const vm=require('node:vm');let writes=0;const nodes={};
  for(const id of ['one','two']){const classes=new Set();nodes[id]={classList:{contains:c=>classes.has(c),add(c){writes++;classes.add(c);}},dataset:new Proxy({},{set(o,k,v){writes++;o[k]=v;return true;}})};}
  const c={OraclePremiumConceptGraphics:{},oracleAcademyRunbook:{chapters:[{id:'one',order:1},{id:'two',order:2}]},document:{body:{classList:{add(){}}},querySelector:()=>null,querySelectorAll:()=>[],getElementById:id=>nodes[id]||null},MutationObserver:class{observe(){}},addEventListener(){}};c.window=c;c.globalThis=c;
  vm.runInNewContext(fs.readFileSync('ui/premium-visual-unification.js','utf8'),c);
  assert.equal(writes,4);writes=0;for(let i=0;i<100;i++)c.OraclePremiumVisualUnification.refresh();assert.equal(writes,0,'Idempotent decoration leaves inactive DOM untouched');
}
