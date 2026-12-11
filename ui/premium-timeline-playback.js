(() => {
  'use strict';
  // Presentation time only. The caller owns the sole educational timeline/index.
  function create(c){
    let playing=false;
    const duration=()=>Math.max(100,(c.durationMs?.()||3600)/(c.getSpeed?.()||1));
    const motion=globalThis.OracleAnimatedDataFlow.createMotionController(p=>c.onProgress(p),{isActive:()=>!c.context||globalThis.OraclePlaybackLifecycle?.isActive(c.context)===true});
    const state=()=>c.onPlaying?.(playing);
    function pause(){playing=false;motion.pause();state();}
    function complete(){if(!playing)return;c.onProgress(1);if(c.getIndex()>=c.getEvents().length-1){pause();return;}c.onIndex(c.getIndex()+1,0);run(0);}
    function run(p){motion.play({progress:p,durationMs:duration(),onComplete:complete});state();}
    function play(){if(playing||matchMedia('(prefers-reduced-motion: reduce)').matches||(c.context&&globalThis.OraclePlaybackLifecycle?.requestPlay(c.context)!==true))return;playing=true;let p=c.getProgress();if(p>=1){const i=c.getIndex()>=c.getEvents().length-1?0:c.getIndex()+1;c.onIndex(i,0);p=0;}run(p);}
    return Object.freeze({play,pause,setSpeed:()=>motion.setDuration(duration()),get playing(){return playing;}});
  }
  globalThis.OraclePremiumTimelinePlayback=Object.freeze({create});
})();
