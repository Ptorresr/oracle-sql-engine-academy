/* Manual local Comparison closeout QA; never loaded by the runtime. */
window.prepareComparisonBench=async()=>{
  location.hash='comparison';await new Promise(r=>setTimeout(r,300));
  const a=OracleJoinComparisonLab;a.pause();a.setAlgorithms('hash','merge');a.setScenario('retail');a.setSync(false);
  a.setActive('left');a.select(3);a.setVisualProgress('left',.2);
  a.setActive('right');a.select(a.getState().events.findIndex(e=>e.type==='SORT_INPUT'));a.setVisualProgress('right',.2);a.setSync(true);
  document.querySelector('#comparisonIsometric').scrollIntoView();
};
window.comparisonBench=async(label)=>{const a=OracleJoinComparisonLab;const frames=[],long=[],changes={childList:0,added:0,svg:0,text:0};let running=true,last=performance.now();const ob=new MutationObserver(rs=>rs.forEach(r=>{if(r.type==='childList'){changes.childList++;for(const n of r.addedNodes){changes.added++;if(n.nodeType===1)changes.svg+=(n.matches('svg')?1:0)+n.querySelectorAll('svg').length;}}else changes.text++;}));ob.observe(document.querySelector('#executionComparisonLab'),{subtree:true,childList:true,characterData:true});const lo=new PerformanceObserver(l=>long.push(...l.getEntries().map(x=>({duration:x.duration,start:x.startTime}))));lo.observe({type:'longtask'});const tick=t=>{frames.push(t-last);last=t;if(running)requestAnimationFrame(tick);};const before=Object.fromEntries(Object.entries(a.getTracks()).map(([k,v])=>[k,{index:v.index,p:v.progress,type:v.timeline.events[v.index].type}]));requestAnimationFrame(tick);a.play();await new Promise(r=>setTimeout(r,6000));a.pause();running=false;ob.disconnect();lo.disconnect();frames.sort((a,b)=>a-b);const result={label,width:innerWidth,height:innerHeight,dpr:devicePixelRatio,before,after:Object.fromEntries(Object.entries(a.getTracks()).map(([k,v])=>[k,{index:v.index,p:v.progress}])),frames:frames.length,median:frames[Math.floor(frames.length*.5)],p95:frames[Math.floor(frames.length*.95)],max:frames.at(-1),long,changes};(window.closeoutBenchResults??=[]).push(result);console.log('CLOSEQA '+JSON.stringify(result));return result;};
window.runCloseoutGeometry=async()=>{
  const q=OracleAcademyBrowserQA,l=OracleLifecycleQA,results={generic:[],expanded:[]};
  l.stop();
  for(const spec of [...l.specs,...['hybrid-vector-search','select-ai-flow','rag-architecture','agentic-workflows'].map(id=>['ai-internals',id,'OracleAiInternalsLab','ai-internals'])]){
    location.hash=spec[1];await l.wait(100);const a=globalThis[spec[2]],root=document.getElementById(spec[3]);
    if(spec[0]==='ai-internals')a.setLab(spec[1]);
    if(spec[0]==='comparison'){a.setAlgorithms('hash','merge');a.setActive('left');}
    if(spec[0]==='performance-what-if')a.setActive('A');
    const errors=[];for(let i=0;i<a.getState().events.length;i++){a.select(i);for(const p of [0,.25,.5,.75,1]){if(spec[0]==='comparison')a.setVisualProgress('left',p);else if(spec[0]==='performance-what-if')a.setVisualProgress('A',p);else a.setVisualProgress(p);errors.push(...q.geometry(root));}}
    a.reset();results.generic.push({route:spec[1],positions:errors.length,maxError:Math.max(0,...errors)});
  }
  for(const [name,route,api,id,scenarios] of [
    ['nested','nested-loops-join','OracleNestedLoopsLab','nested-loops-join'],
    ['premiumHash','hash-join-premium','OraclePremiumHashJoinLab','hash-join-premium'],
    ['sort','sort-merge-join','OraclePremiumSortMergeLab','sort-merge-join'],
    ['workarea','pga-workareas-temp','OracleWorkareaTempLab','workareaTempLab',oraclePerformanceScenarios.map(s=>s.id)],
    ['optimizer','optimizer-cardinality','OracleOptimizerCardinalityLab','optimizerCardinalityLab',oraclePerformanceScenarios.map(s=>s.id)]]){
    location.hash=route;await l.wait(100);const r=await q.single(name,globalThis[api],document.getElementById(id),scenarios);results.expanded.push({name,positions:r.geometry.length,maxError:Math.max(0,...r.geometry),controls:r.controls});
  }
  location.hash='comparison';await l.wait(100);let r=await q.comparison();results.expanded.push({name:'comparison',positions:r.geometry.length,maxError:Math.max(0,...r.geometry),controls:r.controls});
  location.hash='performance-what-if';await l.wait(100);r=await q.whatif();results.expanded.push({name:'whatif',positions:r.geometry.length,maxError:Math.max(0,...r.geometry),controls:r.controls});
  results.presentation=await q.presentation();results.nativePositions=[...results.generic,...results.expanded].reduce((n,r)=>n+r.positions,0);results.presentationPositions=results.presentation.reduce((n,r)=>n+r.geometry,0);
  results.legacy=await q.legacy();l.stop();(window.closeoutReport??={}).geometry=results;console.log('CLOSEQA geometry '+JSON.stringify(results));return results;
};
