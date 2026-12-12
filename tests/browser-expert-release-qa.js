/* Manual browser QA only. Load from DevTools on localhost, never from runtime. */
(() => {
  'use strict';
  const assertions=[],failures=[];
  const check=(condition,label)=>{assertions.push(label);if(!condition)failures.push(label);};
  const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
  async function until(test,label){const start=performance.now();while(!test()&&performance.now()-start<4000)await frame();check(Boolean(test()),label);}
  async function normalization(){
    location.hash='normalization-studio';await until(()=>globalThis.OracleExpertRelease?.get('data-modeling'),'Normalization loaded');
    const entry=OracleExpertRelease.get('data-modeling'),api=entry.api;api.pause();let positions=0,maxError=0,obstacles=0;
    const initial=api.getState();
    for(const scenario of oracleNormalizationCases){
      api.setScenario(scenario.id);entry.refresh();const t=api.getTimeline();
      for(let index=0;index<t.events.length;index++)if(t.events[index].moves.length){
        api.select(index);const id=t.events[index].moves[0].id;
        for(const p of [0,.25,.5,.75,1]){
          api.setVisualProgress(p);const v=api.getState().view,o=v.objects[0],route=v.routes.find(r=>r.id===o.routeId),path=api.mount.paths.get(o.routeId);
          const point=path.getPointAtLength(path.getTotalLength()*p),packet=api.root.querySelector(`[data-moving-id="${CSS.escape(id)}"]`),matrix=packet.transform.baseVal.consolidate().matrix;
          const error=Math.hypot(matrix.e-point.x,matrix.f-point.y);maxError=Math.max(maxError,error);positions++;
          check(o.id===id&&error<.001,`${scenario.id}/${index}/${p}: identity and visible path centre`);
          check(path.getAttribute('d')===route.d,`${scenario.id}/${index}: authored/visible geometry`);
          const destination=v.nodes.find(n=>n.id===route.targetNode);
          check(Boolean(destination.rows.some(row=>row.id===id))===(p===1),`${scenario.id}/${index}/${p}: receipt threshold`);
        }
      }
      // Sample complete native curves against every third component, not just vertices.
      for(const route of api.getState().view.routes){const path=api.mount.paths.get(route.id),nodes=api.getState().view.nodes;for(let sample=1;sample<100;sample++){const p=path.getPointAtLength(path.getTotalLength()*sample/100);for(const node of nodes.filter(n=>![route.sourceNode,route.targetNode].includes(n.id))){if(p.x>node.x&&p.x<node.x+node.w&&p.y>node.y&&p.y<node.y+node.h)obstacles++;}}}
      api.reset();check(api.getState().index===0&&api.getState().progress===1,`${scenario.id}: reset`);api.next();const i=api.getState().index;api.previous();check(api.getState().index===i-1,`${scenario.id}: previous/next`);api.setSpeed(4);check(api.getState().speed===4,`${scenario.id}: speed`);api.setSpeed(1);
    }
    api.setScenario('commercial');entry.refresh();const index=api.getTimeline().events.findIndex(e=>e.moves.length);api.select(index);api.setVisualProgress(.25);api.play();await until(()=>api.getState().progress>.25,'Play advances');api.pause();const paused=api.getState().progress;await frame();await frame();check(api.getState().progress===paused,'Pause exact');api.play();await until(()=>api.getState().progress>paused,'Resume advances');api.pause();
    const preserved=api.getState().progress;location.hash='que';await frame();await frame();check(!api.getState().playing,'Navigation cancels playback');location.hash='normalization-studio';await until(()=>location.hash==='#normalization-studio','Return route');check(!api.getState().playing,'Return has no autoplay');
    check(obstacles===0,'No route crosses a third component');api.reset();api.setSpeed(1);
    return {assertions:assertions.length,failures:[...failures],positions,maxError,obstacles,initialScenario:initial.scenario.id};
  }
  globalThis.OracleExpertBrowserQa=Object.freeze({normalization});
})();
