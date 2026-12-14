/* Manual same-origin browser QA. Never loaded by the application. No recording or external export. */
(() => {
  'use strict';
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const check=(value,message)=>{if(!value)throw Error(message);};
  const report={catalog:[],routes:[],expertLifecycle:[],errors:[],performance:[]};
  addEventListener('error',event=>report.errors.push({type:'error',message:event.message}));
  addEventListener('unhandledrejection',event=>report.errors.push({type:'rejection',message:String(event.reason)}));
  const until=async(predicate,label)=>{const end=performance.now()+12000;while(!predicate()&&performance.now()<end)await wait(25);check(predicate(),label);};
  const fingerprint=api=>{const s=api.getState();return JSON.stringify({index:s.index,progress:s.progress,state:s.view?.state});};
  const go=async route=>{location.hash=route;await until(()=>location.hash==='#'+route,'Route hash '+route);await OracleExpertRelease.route();await wait(0);};
  const stop=()=>{for(const entry of OracleExpertRelease.entries.values())entry.api.pause();};
  function remember(key,value){sessionStorage.setItem('expert-final-'+key,JSON.stringify(value));return value;}
  async function catalog(){
    for(const width of [375,768,1440])for(const theme of ['light','dark']){
      const frame=document.createElement('iframe');frame.title='Temporary learning catalog QA';frame.style.cssText=`position:fixed;inset:0;z-index:999999;width:${width}px;height:900px;border:0`;frame.src='./?expert-qa='+Date.now()+'#dashboard';document.body.append(frame);
      try{
        await new Promise(resolve=>frame.onload=resolve);const w=frame.contentWindow,d=w.document;
        await until(()=>w.OracleLearningCatalogGraphics&&d.querySelectorAll('[data-area-graphic] svg').length===14,'Catalog materials ready');
        const select=d.getElementById('themeSelect');select.value=theme;select.dispatchEvent(new w.Event('change',{bubbles:true}));
        const host=d.getElementById('moduleCatalog');check(host.querySelectorAll('[data-learning-area]').length===14,'14 areas');check(host.querySelectorAll('[data-learning-chapter]').length===39,'39 chapter links');check(host.querySelectorAll('[data-learning-path]').length===8,'8 paths');
        const ids=[...d.querySelectorAll('[id]')].map(n=>n.id);check(ids.length===new Set(ids).size,'Unique document IDs');
        const search=host.querySelector('[data-learning-search]');search.value='normalizacion';search.dispatchEvent(new w.Event('input',{bubbles:true}));check([...host.querySelectorAll('[data-learning-area]')].filter(n=>!n.hidden).length===1,'Accent-insensitive search');check(host.querySelector('[data-learning-area=modeling] .learning-chapters').open,'Search reveals chapter');
        search.value='';search.dispatchEvent(new w.Event('input',{bubbles:true}));
        for(const mode of ['areas','paths']){host.querySelector(`[data-learning-view=${mode}]`).click();check(!host.querySelector(`[data-learning-panel=${mode}]`).hidden,'View '+mode);check(d.documentElement.scrollWidth<=w.innerWidth+1,'No page overflow '+width+'/'+theme+'/'+mode);}
        const button=host.querySelector('[data-path-prerequisite]');button.click();check(d.activeElement.dataset.learningPath===button.dataset.pathPrerequisite,'Prerequisite focuses target');
        report.catalog.push({width,theme,areas:14,chapters:39,paths:8,search:true,prerequisiteFocus:true,overflow:false,duplicateIds:0});
      }finally{frame.remove();}
    }
    return remember('catalog',report.catalog);
  }
  async function routes(){
    const map=new Map();
    for(const chapter of oracleAcademyRunbook.chapters){map.set(chapter.id,{route:chapter.id,chapter:chapter.id});for(const route of chapter.routes||[])map.set(route,{route,chapter:chapter.id});}
    for(const m of [...oracleMasterReleaseCatalog.active(),...oracleExpertReleaseCatalog.active()])for(const v of m.variants)map.set(v.route,{route:v.route,chapter:m.id,context:m.context,variant:v.id,kind:oracleExpertReleaseCatalog.active().includes(m)?'expert':'master'});
    const aliases=[['nested-loops-join','comparison'],['hash-join-premium','hashjoin'],['sort-merge-join','comparison'],['ai-vector-search','ai-internals'],['hybrid-vector-search','ai-internals'],['select-ai-flow','ai-internals'],['rag-architecture','ai-internals'],['agentic-workflows','ai-internals'],['architecture-retail','architecture-explorer'],['architecture-finance','architecture-explorer'],['architecture-operations','architecture-explorer'],['buffer-cache-io','database-performance'],['pga-workareas-temp','database-performance'],['optimizer-cardinality','database-performance'],['execution-plan-diagnostics','database-performance'],['performance-what-if','database-performance']];
    for(const [route,chapter]of aliases)map.set(route,{route,chapter});
    for(const item of map.values()){
      await go(item.route);if(item.kind==='master')await OracleMasterRelease.ensure(item.chapter);
      await until(()=>document.documentElement.dataset.activeChapter===item.chapter,'Active chapter '+item.route);
      if(item.context){check(OraclePlaybackLifecycle.getState().active===item.context,'Lifecycle owner '+item.route);const entry=item.kind==='expert'?OracleExpertRelease.get(item.chapter):OracleMasterRelease.get(item.chapter);if(entry.variant!==undefined)check(entry.variant===item.variant,'Variant '+item.route);check(!entry.api.getState().playing,'No autoplay '+item.route);}
      report.routes.push(item);
    }
    return remember('routes',report.routes);
  }
  async function expertLifecycle(){
    const modules=oracleExpertReleaseCatalog.active();
    for(const m of modules){
      stop();await go(m.variants[0].route);const a=OracleExpertRelease.get(m.id).api;
      a.reset();a.setSpeed(1);a.select(Math.max(0,a.getTimeline().events.findIndex(e=>e.moves?.length)));a.setVisualProgress(.2);a.play();await until(()=>a.getState().progress>.2,'Play '+m.id);a.pause();const paused=fingerprint(a);await wait(100);check(fingerprint(a)===paused,'Exact Pause '+m.id);a.play();await until(()=>fingerprint(a)!==paused,'Resume '+m.id);a.pause();const frozen=fingerprint(a);
      await go('que');let mutations=0;const observer=new MutationObserver(records=>mutations+=records.length);observer.observe(a.root,{subtree:true,attributes:true,childList:true,characterData:true});a.play();await wait(70);observer.disconnect();check(!a.getState().playing&&!mutations&&fingerprint(a)===frozen,'Inactive state/DOM stable '+m.id);
      history.back();await until(()=>location.hash==='#'+m.variants[0].route,'Back '+m.id);await OracleExpertRelease.route();check(fingerprint(a)===frozen&&!a.getState().playing,'Back paused state '+m.id);
      history.forward();await until(()=>location.hash==='#que','Forward '+m.id);history.back();await until(()=>location.hash==='#'+m.variants[0].route,'Return '+m.id);await OracleExpertRelease.route();check(fingerprint(a)===frozen,'Return state '+m.id);
      OraclePresentationMode.open(m.context);check(OraclePresentationMode.isOpen()&&document.querySelector('#presentationMode .premium-stage svg'),'Functional Presentation SVG '+m.id);check(fingerprint(a)===frozen&&!a.getState().playing,'Presentation paused entry '+m.id);a.play();await until(()=>fingerprint(a)!==frozen,'Presentation same controller '+m.id);a.pause();const modalPause=fingerprint(a);await wait(80);check(fingerprint(a)===modalPause,'Presentation Pause '+m.id);document.querySelector('[data-presentation-action=next]').click();OraclePresentationMode.close();check(!a.getState().playing,'Presentation closes paused '+m.id);
      OraclePresentationMode.open(m.context);a.play();await go('dashboard');check(!OraclePresentationMode.isOpen()&&!a.getState().playing,'Navigation cancels Presentation '+m.id);
      await go(m.variants[0].route);a.next();a.previous();a.setSpeed(4);check(a.getState().speed===4,'Speed '+m.id);a.reset();a.setSpeed(1);check(a.getState().index===0,'Reset '+m.id);
      report.expertLifecycle.push({id:m.id,pause:true,resume:true,inactiveDomMutations:mutations,backForward:true,presentation:true,sameController:true,stepsResetSpeed:true});
    }
    return remember('expert-lifecycle',report.expertLifecycle);
  }
  async function reduced(){
    check(matchMedia('(prefers-reduced-motion: reduce)').matches,'Native reduced-motion emulation required');const results=[];
    for(const m of oracleExpertReleaseCatalog.active()){
      await go(m.variants[0].route);const a=OracleExpertRelease.get(m.id).api;a.reset();a.select(Math.min(1,a.getTimeline().events.length-1));a.setVisualProgress(.35);const before=fingerprint(a);a.play();check(!a.getState().playing&&fingerprint(a)===before,'Reduced blocks Play and preserves state '+m.id);check(a.root.querySelector('[data-action=play]').disabled,'Reduced UI disabled '+m.id);a.next();a.previous();a.reset();check(a.getState().index===0,'Reduced manual controls '+m.id);results.push(m.id);
    }
    check(!document.getAnimations().some(a=>a.playState==='running'),'No independent reduced animations');return remember('reduced',results);
  }
  async function measure(id,ms=3000){
    const m=oracleExpertReleaseCatalog.active().find(m=>m.id===id);await go(m.variants[0].route);const a=OracleExpertRelease.get(id).api;a.reset();a.setSpeed(1);a.select(Math.max(0,a.getTimeline().events.findIndex(e=>e.moves?.length)));a.setVisualProgress(.1);await wait(150);
    const long=[],observer=new PerformanceObserver(list=>long.push(...list.getEntries().map(e=>({start:e.startTime,duration:e.duration}))));observer.observe({type:'longtask'});const before={dom:document.getElementsByTagName('*').length,svg:document.querySelectorAll('svg').length,heap:performance.memory?.usedJSHeapSize};const start=performance.now(),stamps=[];a.play();await new Promise(resolve=>{function frame(now){stamps.push(now);if(now-start>=ms)resolve();else requestAnimationFrame(frame);}requestAnimationFrame(frame);});a.pause();await wait(0);observer.disconnect();const gaps=stamps.slice(1).map((now,i)=>now-stamps[i]).sort((a,b)=>a-b);
    const result={id,userAgent:navigator.userAgent,width:innerWidth,devicePixelRatio,elapsedMs:performance.now()-start,rafCallbacks:stamps.length,medianGap:gaps[Math.floor(gaps.length*.5)],p95Gap:gaps[Math.floor(gaps.length*.95)],maxGap:gaps.at(-1),over50ms:gaps.filter(n=>n>50).length,longTasks:long,before,after:{dom:document.getElementsByTagName('*').length,svg:document.querySelectorAll('svg').length,heap:performance.memory?.usedJSHeapSize}};a.reset();report.performance.push(result);return remember('performance',report.performance);
  }
  async function retention(rounds=4){const results=[];for(let i=0;i<rounds;i++){for(const id of ['data-modeling','vector-search-expert','exadata-expert'])await go(oracleExpertReleaseCatalog.active().find(m=>m.id===id).variants[0].route);await go('dashboard');await wait(100);results.push({round:i+1,dom:document.getElementsByTagName('*').length,svg:document.querySelectorAll('svg').length,heap:performance.memory?.usedJSHeapSize});}return remember('retention',results);}
  async function chapterViewports(){
    const results=[];
    for(const width of [375,768,1440]){
      const frame=document.createElement('iframe');frame.title='Temporary full academy viewport QA';frame.style.cssText=`position:fixed;inset:0;z-index:999999;width:${width}px;height:900px;border:0`;frame.src='./?chapter-qa='+Date.now()+'#dashboard';document.body.append(frame);
      try{
        await new Promise(resolve=>frame.onload=resolve);const w=frame.contentWindow,d=w.document;
        await until(()=>w.OracleExpertRelease&&w.OracleBufferCacheLab&&w.OraclePremiumHashJoinLab,'Frame runtime ready');
        for(const chapter of w.oracleAcademyRunbook.chapters){
          w.location.hash=chapter.id;await w.OracleExpertRelease.route();const master=w.oracleMasterReleaseCatalog.find(chapter.id);if(master)await w.OracleMasterRelease.ensure(chapter.id);
          await until(()=>d.documentElement.dataset.activeChapter===chapter.id,'Frame chapter '+chapter.id);
          for(const theme of ['light','dark']){
            const select=d.getElementById('themeSelect');select.value=theme;select.dispatchEvent(new w.Event('change',{bubbles:true}));await new Promise(r=>w.requestAnimationFrame(r));
            const ids=[...d.querySelectorAll('[id]')].map(n=>n.id),overflow=d.documentElement.scrollWidth>w.innerWidth+1;
            check(!overflow,'Chapter overflow '+chapter.id+'/'+width+'/'+theme);check(ids.length===new Set(ids).size,'Chapter duplicate IDs '+chapter.id+'/'+width+'/'+theme);
            results.push({id:chapter.id,width,theme,overflow,duplicateIds:0});
          }
        }
      }finally{frame.remove();}
    }
    return remember('all-chapter-viewports',results);
  }
  async function comparisonMeasure(ms=6000){
    location.hash='comparison';await wait(150);const a=OracleJoinComparisonLab;a.pause();a.setScenario('retail');a.setAlgorithms('hash','merge');a.setSync(false);
    for(const key of ['left','right']){a.setActive(key);const t=a.getTracks()[key].timeline;a.select(Math.max(0,t.events.findIndex(e=>e.type===(key==='left'?'HASH_BUILD':'SORT_INPUT'))));a.setVisualProgress(key,.1);}
    a.setActive('left');a.setSync(true);a.setSpeed(1);await wait(150);
    const long=[],observer=new PerformanceObserver(list=>long.push(...list.getEntries().map(e=>({start:e.startTime,duration:e.duration}))));observer.observe({type:'longtask'});
    const before=Object.fromEntries(Object.entries(a.getTracks()).map(([key,t])=>[key,{index:t.index,progress:t.progress}])),start=performance.now(),stamps=[];
    a.play();await new Promise(resolve=>{function frame(t){stamps.push(t);if(t-start>=ms)resolve();else requestAnimationFrame(frame);}requestAnimationFrame(frame);});a.pause();await wait(0);observer.disconnect();
    const after=Object.fromEntries(Object.entries(a.getTracks()).map(([key,t])=>[key,{index:t.index,progress:t.progress}])),gaps=stamps.slice(1).map((t,i)=>t-stamps[i]).sort((a,b)=>a-b);
    check(Object.keys(before).every(key=>before[key].index!==after[key].index||before[key].progress!==after[key].progress),'Both comparison tracks advance');
    const result={environment:'Desktop Chrome, two synchronized tracks, retail HASH/MERGE, 1x; DevTools present, no CPU throttling',width:innerWidth,elapsedMs:performance.now()-start,frames:stamps.length,median:gaps[Math.floor(gaps.length*.5)],p95:gaps[Math.floor(gaps.length*.95)],max:gaps.at(-1),over50ms:gaps.filter(n=>n>50).length,longTasks:long,before,after};a.reset();return remember('comparison-two-track-performance',result);
  }
  async function graphicLoads(){
    const results=[];
    for(const name of ['sql-intelligence-tech','buffer-datafile-premium-v2','architecture-explorer-tech','sql-comparison-tech','hash-join-tech','nested-table-premium-v1','ai-internals-tech']){
      const image=new Image(),start=performance.now();image.src='assets/illustrations/'+name+'.png';await image.decode();results.push({path:image.getAttribute('src'),width:image.naturalWidth,height:image.naturalHeight,loadAndDecodeMs:performance.now()-start});
    }
    return remember('graphic-loads',{environment:'Sequential load plus decode in this localhost Chrome session; cache state uncontrolled, not cold network or production performance',results});
  }
  function download(){const data={...report,saved:Object.fromEntries(Object.keys(sessionStorage).filter(k=>/^expert-(qa-|final-)/.test(k)&&k!=='expert-qa-storage-backup').map(k=>[k,JSON.parse(sessionStorage.getItem(k))]))};const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),link=document.createElement('a');link.href=url;link.download='academy-expert-release-browser-validation.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  globalThis.OracleExpertFinalQA=Object.freeze({report,catalog,routes,expertLifecycle,reduced,measure,retention,chapterViewports,comparisonMeasure,graphicLoads,remember,download,stop,go,fingerprint});
})();
