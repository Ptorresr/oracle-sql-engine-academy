/* Manual local evidence orchestration; follows existing controller state only. */
(() => {
  'use strict';
  const C=()=>globalThis.OraclePremiumCapture,wait=ms=>new Promise(r=>setTimeout(r,ms)),q=s=>document.querySelector(s),check=(ok,m)=>{if(!ok)throw Error(m);};
  const perf=()=>globalThis.oraclePerformanceScenarios;
  function bufferCold(){const s=document.getElementById('bufferScenario');s.value=perf()[0].id;s.dispatchEvent(new Event('change'));const c=document.getElementById('bufferCacheState');c.value='cold';c.dispatchEvent(new Event('change'));}
  const selectType=(api,type)=>{const index=api.getState().events.findIndex(e=>e.type===type);check(index>=0,'Native event missing: '+type);api.select(index);return index;};
  const scene=(root)=>q(root+' .premium-architecture')||q(root+' .buffer-illustration');
  async function snap(name,element,api){const s=api?.getState?.();return C().snapshot(name,element,s?{index:s.index,type:s.event?.type,progress:s.progress,blocked:s.view?.blocked||false}:{});}
  async function screenshots(){
    const c=C();c.status.job='geometry-positions';
    location.hash='pga-workareas-temp';await wait(250);const w=globalThis.OracleWorkareaTempLab;w.setScenario(perf()[1].id);
    for(const [type,name]of [['TEMP_WRITE','workarea-write'],['TEMP_READ','workarea-read']]){selectType(w,type);for(const percent of [0,25,50,75,100]){w.setVisualProgress(.82*percent/100);await snap(`${name}-${String(percent).padStart(3,'0')}`,scene('#workareaTempLab'),w);}}w.reset();w.setSpeed(1);
    const o=globalThis.OracleOptimizerCardinalityLab;location.hash='optimizer-cardinality';o.setScenario(perf()[0].id);selectType(o,'EMIT_ROW');for(const percent of [0,25,50,75,100]){o.setVisualProgress(.82*percent/100);await snap(`optimizer-results-${String(percent).padStart(3,'0')}`,scene('#optimizerCardinalityLab'),o);}o.reset();
    const b=globalThis.OracleBufferCacheLab;location.hash='buffer-cache-io';bufferCold();selectType(b,'CACHE_MISS');b.setVisualProgress(.5);await snap('buffer-cache-final',q('#bufferInternalsView .buffer-illustration'),b);b.reset();
    const n=globalThis.OracleNestedLoopsLab;location.hash='nested-loops-join';n.setScenario('retail');selectType(n,'NESTED_OUTER_ROW');n.setVisualProgress(.4);await snap('nested-loops-final',q('#nested-loops-join .nl-architecture')||q('#nested-loops-join .nl-stage'),n);n.reset();
    const h=globalThis.OraclePremiumHashJoinLab;location.hash='hash-join-premium';h.setScenario(globalThis.oracleHashJoinScenarios[0].id);selectType(h,'HASH_BUILD');h.setVisualProgress(.6);await snap('hash-join-final',q('#hash-join-premium .hj-architecture')||q('#hash-join-premium .hj-stage'),h);h.reset();
    const s=globalThis.OraclePremiumSortMergeLab;location.hash='sort-merge-join';s.setScenario('retail');selectType(s,'EMIT_ROW');s.setVisualProgress(.41);await snap('sort-merge-final',scene('#sort-merge-join'),s);s.reset();
    const j=globalThis.OracleJoinComparisonLab;location.hash='comparison';j.setScenario('retail');j.setAlgorithms('hash','merge');j.setSync(false);j.setActive('left');selectType(j,'HASH_BUILD');j.setVisualProgress('left',.6);j.setActive('right');selectType(j,'MERGE_ADVANCE');j.setVisualProgress('right',.4);j.setActive('left');await snap('join-comparison-final',q('#executionComparisonLab .premium-comparison-grid'),j);j.reset();j.setSync(true);
    const d=globalThis.OraclePlanDiagnosticsLab;location.hash='intelligence';d.setScenario('finance');d.show();d.select(6);await snap('plan-diagnostics-final',scene('#sqlIntelligenceLab'),d);d.reset();
    const f=globalThis.OraclePerformanceWhatIfLab;location.hash='performance-what-if';f.setScenario(perf()[1].id);f.setVariant('A',{memoryBudgetUnits:32});f.setVariant('B',{memoryBudgetUnits:4});f.setSync(false);for(const id of ['A','B']){f.setActive(id);const t=f.getTracks()[id].timeline,local=t.sourceTimelines.workarea.events.findIndex(e=>e.type===(id==='B'?'TEMP_WRITE':'WORKAREA_PROCESS'));f.select(t.ranges.workarea.start+local);f.setVisualProgress(id,id==='B'?.41:1);}await snap('performance-whatif-final',q('#performanceWhatIfLab .premium-comparison-grid'),f);f.reset();f.setSync(true);
    const a=globalThis.OracleAiInternalsLab;for(const [id,type,name]of [['ai-vector-search','VECTOR_STORED','ai-vector'],['hybrid-vector-search','TOP_K_SELECTED','ai-hybrid'],['select-ai-flow','SQL_VALIDATED','select-ai'],['rag-architecture','CONTEXT_RETRIEVED','rag'],['agentic-workflows','TOOL_AUTHORIZED','agentic-denied']]){location.hash=id;await wait(120);a.setLab(id);if(id==='agentic-workflows'){const denied=globalThis.oracleAgenticScenarios.find(s=>s.permitted===false);a.setScenario(denied.id);}selectType(a,type);a.setVisualProgress(id==='agentic-workflows'?1:.41);if(id==='agentic-workflows')check(a.getState().view.blocked,'Denied tool must be coral, not authorized');await snap(name+'-final',scene('#ai-internals'),a);}a.setLab('ai-vector-search');a.reset();
    const ar=globalThis.OracleArchitectureExplorer;location.hash='architecture-explorer';ar.setScenario(globalThis.oracleReferenceArchitectures[0].id);selectType(ar,'DATABASE_QUERY');ar.setVisualProgress(.5);await snap('architecture-final',scene('#architecture-explorer'),ar);ar.reset();
    const old=globalThis.OracleHashJoinLab;location.hash='hashjoin';old.setScenario(globalThis.oracleHashJoinScenarios[0].id);selectType(old,'HASH_BUILD');old.setVisualProgress(.6);await snap('hash-course-final',scene('#hashJoinLab'),old);old.reset();
    location.hash='internals';document.getElementById('engineReset').click();for(let i=0;i<3;i++)document.getElementById('engineNext').click();await snap('engine-narrative-final',scene('#internals'));document.getElementById('engineReset').click();
    location.hash='simulador';const type=document.getElementById('joinSelect');type.value='FULL';type.dispatchEvent(new Event('change'));for(let i=0;i<3;i++)document.getElementById('nextStep').click();await snap('join-semantics-final',scene('#simulador'));document.getElementById('resetStep').click();
    location.hash='premium-tour';await wait(200);await snap('premium-catalog-final',document.getElementById('premium-tour'));
    c.status.phase='screenshots-complete';return c.metadata.captures.length;
  }
  async function videos(){
    const c=C(),jobs=[
      ['buffer-cache-1x',globalThis.OracleBufferCacheLab,{route:'buffer-cache-io',toolbar:'#bufferCacheLab .buffer-controls',setup:bufferCold,pauseTypes:['CACHE_MISS']}],
      ['nested-loops-1x',globalThis.OracleNestedLoopsLab,{route:'nested-loops-join',toolbar:'#nested-loops-join .nl-controls',setup:()=>globalThis.OracleNestedLoopsLab.setScenario('retail'),pauseTypes:['NESTED_OUTER_ROW','INDEX_LOOKUP']}],
      ['hash-join-1x',globalThis.OraclePremiumHashJoinLab,{route:'hash-join-premium',toolbar:'#hash-join-premium .hj-controls',setup:()=>globalThis.OraclePremiumHashJoinLab.setScenario(globalThis.oracleHashJoinScenarios[0].id),pauseTypes:['HASH_BUILD']}],
      ['sort-merge-1x',globalThis.OraclePremiumSortMergeLab,{route:'sort-merge-join',toolbar:'#sort-merge-join .premium-controls',setup:()=>globalThis.OraclePremiumSortMergeLab.setScenario('retail'),pauseTypes:['SORT_INPUT']}],
      ['join-comparison-1x',globalThis.OracleJoinComparisonLab,{route:'comparison',toolbar:'#executionComparisonLab .comparison-toolbar',setup:()=>{const a=globalThis.OracleJoinComparisonLab;a.setScenario('retail');a.setAlgorithms('hash','merge');a.setActive('left');a.setSync(true);},pauseTypes:['HASH_BUILD']}],
      ['workarea-temp-1x',globalThis.OracleWorkareaTempLab,{route:'pga-workareas-temp',toolbar:'#workareaTempLab .workarea-controls',setup:()=>globalThis.OracleWorkareaTempLab.setScenario(perf()[1].id),pauseTypes:['TEMP_WRITE']}],
      ['optimizer-1x',globalThis.OracleOptimizerCardinalityLab,{route:'optimizer-cardinality',toolbar:'#optimizerCardinalityLab .optimizer-controls',setup:()=>globalThis.OracleOptimizerCardinalityLab.setScenario(perf()[0].id),pauseTypes:['EMIT_ROW']}],
      ['plan-diagnostics-1x',globalThis.OraclePlanDiagnosticsLab,{route:'intelligence',toolbar:'#sqlIntelligenceLab .diagnostics-controls',setup:()=>{globalThis.OraclePlanDiagnosticsLab.setScenario('finance');globalThis.OraclePlanDiagnosticsLab.show();},pauseTypes:['PLAN_OPERATOR_START']}],
      ['performance-whatif-1x',globalThis.OraclePerformanceWhatIfLab,{route:'performance-what-if',toolbar:'#performanceWhatIfLab .whatif-controls',setup:()=>{const a=globalThis.OraclePerformanceWhatIfLab;a.setScenario(perf()[1].id);a.setVariant('A',{memoryBudgetUnits:32});a.setVariant('B',{memoryBudgetUnits:4});a.setActive('B');a.setSync(true);},pauseTypes:['TEMP_WRITE']}],
      ['ai-vector-1x',globalThis.OracleAiInternalsLab,{route:'ai-vector-search',toolbar:'#ai-internals .ai-toolbar',setup:()=>globalThis.OracleAiInternalsLab.setLab('ai-vector-search'),pauseTypes:['VECTOR_STORED']}],
      ['rag-1x',globalThis.OracleAiInternalsLab,{route:'rag-architecture',toolbar:'#ai-internals .ai-toolbar',setup:()=>globalThis.OracleAiInternalsLab.setLab('rag-architecture'),pauseTypes:['CONTEXT_RETRIEVED']}],
      ['agentic-denied-1x',globalThis.OracleAiInternalsLab,{route:'agentic-workflows',toolbar:'#ai-internals .ai-toolbar',setup:()=>{const a=globalThis.OracleAiInternalsLab;a.setLab('agentic-workflows');a.setScenario(globalThis.oracleAgenticScenarios.find(s=>s.permitted===false).id);},pauseTypes:['TOOL_AUTHORIZED']}],
      ['architecture-1x',globalThis.OracleArchitectureExplorer,{route:'architecture-explorer',toolbar:'#architecture-explorer .architecture-player-controls',setup:()=>globalThis.OracleArchitectureExplorer.setScenario(globalThis.oracleReferenceArchitectures[0].id),pauseTypes:['DATABASE_QUERY']}]
    ];
    for(const [name,api,options]of jobs)await c.record(name,api,options);return c.metadata.recordings.length;
  }
  async function reception(){
    const c=C(),w=globalThis.OracleWorkareaTempLab;location.hash='pga-workareas-temp';w.setScenario(perf()[1].id);
    for(const [type,name]of [['TEMP_WRITE','workarea-write'],['TEMP_READ','workarea-read']]){selectType(w,type);for(const percent of [0,25,50,75,100]){w.setVisualProgress(.82*percent/100);await snap(`${name}-${String(percent).padStart(3,'0')}`,scene('#workareaTempLab'),w);if(percent===100)check(q('#workareaTempLab [data-premium-resident-blocks] [data-premium-item]'),'Resident copy above glass at reception');}}
    w.reset();
    await c.record('workarea-temp-1x',w,{route:'pga-workareas-temp',toolbar:'#workareaTempLab .workarea-controls',setup:()=>w.setScenario(perf()[1].id),pauseTypes:['TEMP_WRITE']});
    const f=globalThis.OraclePerformanceWhatIfLab;
    await c.record('performance-whatif-1x',f,{route:'performance-what-if',toolbar:'#performanceWhatIfLab .whatif-controls',setup:()=>{f.setScenario(perf()[1].id);f.setVariant('A',{memoryBudgetUnits:32});f.setVariant('B',{memoryBudgetUnits:4});f.setActive('B');f.setSync(true);},pauseTypes:['TEMP_WRITE']});
    const result=c.finish();console.log('ACADEMY RECEPTION COMPLETE',JSON.stringify(result));return result;
  }
  async function run(){try{await screenshots();await videos();const result=C().finish();console.log('ACADEMY EVIDENCE COMPLETE',JSON.stringify(result));return result;}catch(error){C().metadata.error=String(error);const partial=C().finish();console.error('ACADEMY EVIDENCE ERROR',String(error),partial);throw error;}}
  globalThis.OraclePremiumEvidence=Object.freeze({screenshots,videos,reception,run});
})();
