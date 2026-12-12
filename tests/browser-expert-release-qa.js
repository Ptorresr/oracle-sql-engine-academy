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
  async function vector(){
    let positions=0,maxError=0,obstacles=[];
    location.hash='vector-expert-exact';await until(()=>globalThis.OracleExpertRelease?.get('vector-search-expert'),'Vector loaded');
    const entry=OracleExpertRelease.get('vector-search-expert'),api=entry.api;
    for(const variant of ['exact','hnsw','ivf']){
      location.hash='vector-expert-'+variant;await OracleExpertRelease.route();
      for(const scenario of oracleExpertAiDatasets){
        api.setScenario(scenario.id);entry.refresh();const t=api.getTimeline();
        for(let i=0;i<t.events.length;i++)if(t.events[i].moves.length){
          api.select(i);const id=t.events[i].moves[0].id;
          for(const p of [0,.25,.5,.75,1]){
            api.setVisualProgress(p);const v=api.getState().view,o=v.objects[0],route=v.routes.find(r=>r.id===o.routeId),path=api.mount.paths.get(route.id),point=path.getPointAtLength(path.getTotalLength()*(o.direction==='reverse'?1-p:p)),element=api.root.querySelector(`[data-moving-id="${CSS.escape(id)}"]`),matrix=element.transform.baseVal.consolidate().matrix;
            const error=Math.hypot(matrix.e-point.x,matrix.f-point.y);positions++;maxError=Math.max(error,maxError);check(o.id===id&&error<.001,`${scenario.id}/${variant}/${i}/${p}: geometry/identity`);
            const target=v.nodes.find(n=>n.id===t.events[i].target),received=o.type==='search-key'?target.expertVisual.query:target.rows.some(row=>row.id===id);check(Boolean(received)===(p===1),`${scenario.id}/${variant}/${i}/${p}: receipt`);
          }
        }
        const view=api.getState().view;
        for(const route of view.routes){const path=api.mount.paths.get(route.id);for(let i=1;i<100;i++){const p=path.getPointAtLength(path.getTotalLength()*i/100);for(const n of view.nodes.filter(n=>![route.sourceNode,route.targetNode].includes(n.id))){if(p.x>n.x&&p.x<n.x+n.w+28&&p.y>n.y-28&&p.y<n.y+n.h){obstacles.push({scenario:scenario.id,variant,route:route.id,node:n.id});break;}}}}
        api.reset();api.next();const index=api.getState().index;api.previous();check(api.getState().index===index-1,`${scenario.id}/${variant}: step/reset`);
      }
    }
    check(obstacles.length===0,'Vector paths avoid component depth bounds');
    api.setScenario('retail-ai');entry.refresh();api.select(api.getTimeline().events.findIndex(e=>e.moves.length));api.setVisualProgress(.3);api.setSpeed(1);api.play();await until(()=>api.getState().progress>.3,'Vector Play');api.pause();const pause=api.getState().progress;await frame();await frame();check(api.getState().progress===pause,'Vector Pause');api.play();await until(()=>api.getState().progress>pause,'Vector Resume');api.pause();
    const index=api.getState().index,progress=api.getState().progress;location.hash='que';await OracleExpertRelease.route();check(api.mount.paths.size===0&&!api.root.querySelector('svg'),'Inactive scene released');check(api.getState().index===index&&api.getState().progress===progress,'Released scene retains model state');
    location.hash='vector-expert-ivf';await OracleExpertRelease.route();check(api.mount.paths.size>0&&!api.getState().playing,'Scene rebuilt paused');
    api.reset();api.setSpeed(1);return {assertions:assertions.length,failures:[...failures],positions,maxError,obstacles:obstacles.slice(0,20),obstacleCount:obstacles.length};
  }
  async function domain(id){
    const meta=oracleExpertReleaseCatalog.active().find(m=>m.id===id),result={id,assertions:0,failures:[],positions:0,maxError:0,obstacles:[]},verify=(ok,label)=>{result.assertions++;if(!ok)result.failures.push(label);};
    location.hash=meta.variants[0].route;await OracleExpertRelease.route();const entry=OracleExpertRelease.get(id),api=entry.api;
    for(const variant of meta.variants){location.hash=variant.route;await OracleExpertRelease.route();
      for(const scenario of globalThis[meta.datasets]){api.setScenario(scenario.id);entry.refresh();const t=api.getTimeline();
        for(let i=0;i<t.events.length;i++)if(t.events[i].moves.length){api.select(i);for(const p of [0,.25,.5,.75,1]){api.setVisualProgress(p);const v=api.getState().view;
          for(const o of v.objects){const path=api.mount.paths.get(o.routeId),pt=path.getPointAtLength(path.getTotalLength()*(o.direction==='reverse'?1-p:p)),el=api.root.querySelector(`[data-moving-id="${CSS.escape(o.id)}"]`),m=el.transform.baseVal.consolidate().matrix,error=Math.hypot(m.e-pt.x,m.f-pt.y);result.positions++;result.maxError=Math.max(result.maxError,error);verify(error<.001,`${scenario.id}/${variant.id}/${i}/${p}: centre`);verify(path.getAttribute('d')===v.routes.find(r=>r.id===o.routeId).d,'Authored and visible geometry');verify((el.style.visibility==='hidden')===(p===1),'Receipt visibility');}
          verify(JSON.stringify(v.state)===JSON.stringify(OracleSqlSemanticCore.stateAt(t,i,p)),'Single timeline snapshot');
        }}
        const v=api.getState().view;for(const r of v.routes){const path=api.mount.paths.get(r.id);for(let i=1;i<100;i++){const pt=path.getPointAtLength(path.getTotalLength()*i/100);for(const n of v.nodes.filter(n=>![r.sourceNode,r.targetNode].includes(n.id))){if(pt.x>n.x&&pt.x<n.x+n.w+28&&pt.y>n.y-28&&pt.y<n.y+n.h)result.obstacles.push({variant:variant.id,route:r.id,node:n.id});}}}
        api.reset();api.next();const next=api.getState().index;api.previous();verify(api.getState().index===next-1,'Previous/Next/Reset');api.setSpeed(4);verify(api.getState().speed===4,'Speed');api.setSpeed(1);
        for(let i=0;i<t.challenge.length;i++){api.root.querySelector(`[data-domain-answer="${i}"]`).value=t.challenge[i].answer;api.root.querySelector(`[data-domain-check="${i}"]`).click();verify(api.root.querySelector(`[data-domain-feedback="${i}"]`).textContent.startsWith('Correcto'),'Challenge');}
      }
    }
    verify(!result.obstacles.length,'Paths avoid third component depth');api.select(api.getTimeline().events.findIndex(e=>e.moves.length));api.setVisualProgress(.2);api.play();await until(()=>api.getState().progress>.2,'Domain Play');api.pause();const paused=api.getState().progress;await frame();await frame();verify(api.getState().progress===paused,'Exact Pause');api.play();await until(()=>api.getState().progress>paused,'Domain Resume');api.pause();
    const index=api.getState().index,progress=api.getState().progress;location.hash='que';await OracleExpertRelease.route();verify(!api.getState().playing&&!api.mount.paths.size,'Inactive playback and SVG released');location.hash=meta.variants.at(-1).route;await OracleExpertRelease.route();verify(api.getState().index===index&&api.getState().progress===progress&&!api.getState().playing,'Return preserves paused state');api.reset();api.setSpeed(1);return result;
  }
  async function responsive(id){
    const meta=globalThis.oracleExpertReleaseCatalog.active().find(m=>m.id===id);if(!meta)throw Error('Unknown Expert chapter '+id);const results=[];
    for(const width of [375,768,1440])for(const theme of ['light','dark']){
      const iframe=document.createElement('iframe');iframe.title='Temporary local QA viewport';iframe.style.cssText='position:fixed;top:0;left:0;z-index:999999;width:'+width+'px;height:900px;border:0';iframe.src=location.pathname+'#'+meta.variants[0].route;document.body.append(iframe);
      try{await new Promise(resolve=>iframe.onload=resolve);const w=iframe.contentWindow,start=performance.now();while(!w.OracleExpertRelease?.get(id)&&performance.now()-start<8000)await frame();const entry=w.OracleExpertRelease?.get(id);if(!entry)throw Error('Frame did not load '+id);const select=[...w.document.querySelectorAll('select')].find(s=>[...s.options].some(o=>o.value==='dark'));if(!select)throw Error('Theme selector missing');select.value=theme;select.dispatchEvent(new w.Event('change',{bubbles:true}));await frame();const ids=[...entry.api.root.querySelectorAll('[id]')].map(n=>n.id);results.push({width,theme,overflow:w.document.documentElement.scrollWidth>w.document.documentElement.clientWidth+1,duplicateIds:ids.length-new Set(ids).size});}
      finally{iframe.remove();}
    }
    return results;
  }
  globalThis.OracleExpertBrowserQa=Object.freeze({normalization,vector,domain,responsive});
})();
