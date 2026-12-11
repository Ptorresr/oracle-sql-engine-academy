(() => {
  'use strict';
  function source(track,index){const stage=Object.keys(track.ranges).find(k=>index>=track.ranges[k].start&&index<=track.ranges[k].end)||'optimizer';return {stage,timeline:track.sourceTimelines[stage],index:index-track.ranges[stage].start};}
  function project(s,track,index,p=1){
    const x=source(track,index);let view;
    if(x.stage==='optimizer')view=globalThis.OraclePremiumOptimizerRenderer.project(s,x.timeline,x.index,p);
    else if(x.stage==='workarea')view=globalThis.OraclePremiumWorkareaRenderer.project(s,x.timeline,x.index,p);
    else {const event=x.timeline.events[x.index],route=globalThis.OracleAnimatedDataFlow.semanticRoute('buffer-cache',event),arrived=!route||p>=1,state=globalThis.OracleBufferCacheEngine.stateAt(x.timeline,arrived?x.index:Math.max(0,x.index-1));view={event,phase:event.explanation.what,detail:event.explanation.how,state,arrived,objects:[],routes:route?[route]:[],nodes:[],output:state.deliveredRowIds||[],limit:'Cache educativa. Su alcance de métricas se mantiene separado de Optimizer y Workarea.'};}
    return {...view,event:track.events[index],stage:x.stage,sourceIndex:x.index,sourceTimeline:x.timeline};
  }
  function mount(target,getScenario,getTrack,getIndex,progress=1,onSelect){
    let phase='',scene=null,key='',bufferFigure=null,currentProgress=progress;
    function setProgress(p){
      currentProgress=p;const track=getTrack(),i=getIndex(),v=project(getScenario(),track,i,p),nextKey=`${v.stage}:${i}`;
      if(phase!==v.stage){target.innerHTML='';phase=v.stage;scene=null;key='';target.classList.toggle('has-buffer',phase==='bufferCache');}
      if(phase==='bufferCache'){
        if(key!==nextKey){target.innerHTML='<figure class="buffer-illustration"><div class="animated-flow-stage"></div></figure>';bufferFigure=target.firstElementChild;const x=source(track,i);scene=globalThis.OracleAnimatedDataFlow.mount(bufferFigure,{kind:'buffer-cache',events:x.timeline.events,index:x.index,progress:p,residentBlockIds:v.state.cacheState?.residentBlockIds||[],onSelect});key=nextKey;}
        scene?.setProgress(p);
      }else {
        if(!scene)scene=globalThis.OraclePremiumExecutionScene.mount(target,q=>project(getScenario(),getTrack(),getIndex(),q),{progress:p,follow:false,onSelect});
        else scene.setProgress(p);
      }
      return v;
    }
    setProgress(progress);return Object.freeze({setProgress,getView:()=>project(getScenario(),getTrack(),getIndex(),currentProgress)});
  }
  globalThis.OraclePremiumPerformanceRenderer=Object.freeze({source,project,mount});
})();
