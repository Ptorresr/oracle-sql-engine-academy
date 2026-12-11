(() => {
  'use strict';
  function hashScenario(s){const side=k=>({name:s[k].name,key:s[k].key,blocks:[...new Set(s[k].rows.map(r=>r.block))].map(id=>({id,rows:s[k].rows.filter(r=>r.block===id)}))});return {id:s.id,build:side('left'),probe:side('right'),memoryCapacity:Infinity};}
  function project(t,index,p){
    if(!t.nativeKind)return globalThis.OracleMasterPremiumRenderer.project(null,t,index,p);
    const s=t.nativeScenario,base=t.nativeTimeline;
    if(t.nativeKind==='optimizer')return globalThis.OraclePremiumOptimizerRenderer.project(s,base,index,p);
    if(t.nativeKind==='workarea')return globalThis.OraclePremiumWorkareaRenderer.project(s,base,index,p);
    const algorithm=base.algorithm;let v,routes;
    if(algorithm==='nested'){v=globalThis.OracleNestedLoopsRenderer.viewAt(s,base,index,p);routes=globalThis.OracleNestedLoopsRenderer.routesFor(base,index);}
    else if(algorithm==='hash'){const h=hashScenario(s);v=globalThis.OraclePremiumHashJoinRenderer.viewAt(h,base,index,p);routes=globalThis.OraclePremiumHashJoinRenderer.routesFor(h,base,index);}
    else return globalThis.OraclePremiumSortMergeRenderer.project(s,base,index,p);
    return {...v,routes,output:v.state.output,limit:t.limit};
  }
  function mount(stage,getTrack,onSelect){const track=getTrack(),t=track.timeline,s=t.nativeScenario,base=t.nativeTimeline;if(!t.nativeKind&&stage.closest('.presentation-figure')){stage.classList.add('master-presentation-stage');stage.style.setProperty('--master-scene-width',project(t,track.index,track.progress).bounds.width+'px');}
    if(t.nativeKind==='join'&&base.algorithm==='nested')return globalThis.OracleNestedLoopsRenderer.mount(stage,s,base,track.index,track.progress,onSelect);
    if(t.nativeKind==='join'&&base.algorithm==='hash')return globalThis.OraclePremiumHashJoinRenderer.mount(stage,hashScenario(s),base,track.index,track.progress,onSelect);
    return globalThis.OraclePremiumExecutionScene.mount(stage,p=>{const current=getTrack();return project(current.timeline,current.index,p);},{progress:track.progress,boundsAwareFollow:!t.nativeKind,onSelect});
  }
  globalThis.OracleMasterTuningRenderer=Object.freeze({project,mount});
})();
