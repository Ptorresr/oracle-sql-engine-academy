(() => {
  'use strict';
  function create(options){
    const keys=options.keys||['left','right'],controllers={},pending=new Set();let playing=false,generation=0;
    const all=()=>options.getTracks(),event=key=>all()[key].timeline.events[all()[key].index];
    const duration=key=>(options.duration?.(event(key))||3200)/(options.getSpeed?.()||1);
    function notify(){options.onPlaying?.(playing);}
    function pause(){playing=false;generation++;pending.clear();for(const key of keys)controllers[key].pause();notify();}
    function batch(){
      if(!playing)return;
      const token=generation;
      const targets=options.isSync()?keys:[options.getActive()];pending.clear();
      for(const key of targets){const track=all()[key];if(track.progress>=1){if(track.index===track.timeline.events.length-1)continue;track.index++;track.progress=0;}pending.add(key);}
      if(!pending.size){pause();return;}
      options.onChange?.();
      if(!playing||token!==generation)return;
      for(const key of [...pending])controllers[key].play({progress:all()[key].progress,durationMs:duration(key),onComplete:()=>{if(!playing||token!==generation)return;all()[key].progress=1;options.onProgress?.(key,1);pending.delete(key);if(playing&&!pending.size)batch();}});
      notify();
    }
    for(const key of keys)controllers[key]=(options.motionFactory||globalThis.OracleAnimatedDataFlow.createMotionController)(p=>{all()[key].progress=p;options.onProgress?.(key,p);},{isActive:()=>!options.context||globalThis.OraclePlaybackLifecycle?.isActive(options.context)===true});
    function play(){if(playing||options.reduced?.()||(options.context&&globalThis.OraclePlaybackLifecycle?.requestPlay(options.context)!==true))return;playing=true;const targets=options.isSync()?keys:[options.getActive()];if(targets.every(k=>all()[k].index===all()[k].timeline.events.length-1&&all()[k].progress>=1)){for(const k of targets){all()[k].index=0;all()[k].progress=1;}}batch();}
    function move(delta){pause();for(const key of options.isSync()?keys:[options.getActive()]){const t=all()[key];t.index=Math.max(0,Math.min(t.timeline.events.length-1,t.index+delta));t.progress=1;}options.onChange?.();}
    function select(key,index){pause();const t=all()[key];t.index=Math.max(0,Math.min(t.timeline.events.length-1,Math.trunc(Number(index)||0)));t.progress=1;options.onChange?.();}
    function reset(){pause();for(const key of keys){all()[key].index=0;all()[key].progress=1;}options.onChange?.();}
    function setSpeed(){for(const key of keys)controllers[key].setDuration(duration(key));}
    function setVisualProgress(key,p){pause();all()[key].progress=Math.max(0,Math.min(1,Number(p)||0));options.onProgress?.(key,all()[key].progress);}
    return Object.freeze({play,pause,move,select,reset,setSpeed,setVisualProgress,get playing(){return playing;}});
  }
  globalThis.OraclePremiumPairController=Object.freeze({create});
})();
