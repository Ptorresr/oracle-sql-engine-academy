/* Manual localhost QA: load from DevTools; no recording, network export or permissions. */
(() => {
  const assert=(v,m)=>{if(!v)throw Error(m);};
  async function module(id,{allVariants=true}={}){
    const m=oracleMasterReleaseCatalog.modules.find(x=>x.id===id);assert(m?.enabled,`Module disabled: ${id}`);
    location.hash=m.variants[0].route;
    const entry=await OracleMasterRelease.ensure(id);let positions=0,transfers=0,maxError=0;
    const variants=allVariants?m.variants:[m.variants[0]];
    for(const variant of variants){entry.setVariant(variant.id);const api=entry.api;if(!api.mount)continue;const t=api.getTimeline();
      for(let i=0;i<t.events.length;i++){if(!t.events[i].moves.length)continue;transfers++;api.select(i);for(const p of [0,.25,.5,.75,1]){api.setVisualProgress(p);const v=api.getState().view;for(const o of v.objects){const path=api.mount.paths.get(o.routeId),route=v.routes.find(r=>r.id===o.routeId);const expected=path.getPointAtLength(path.getTotalLength()*(route.direction==='reverse'?1-p:p));const el=[...api.root.querySelectorAll('[data-moving-id]')].find(n=>n.dataset.movingId===o.id);assert(el,`${id}: moving object missing`);const matrix=el.transform.baseVal.consolidate().matrix,error=Math.hypot(matrix.e-expected.x,matrix.f-expected.y);maxError=Math.max(maxError,error);positions++;assert(error<.001,`${id}: off-centre ${error}`);assert((p===1)===(el.style.visibility==='hidden'),`${id}: premature receipt`);}}}
      api.next();api.previous();api.setSpeed(4);api.reset();api.setSpeed(1);assert(api.getState().index===0&&!api.getState().playing,`${id}: reset`);
    }
    entry.setVariant(m.variants[0].id);entry.api.reset();entry.api.setSpeed(1);
    return {id,variants:variants.length,transfers,positions,maxError};
  }
  async function responsive(id){const results=[];for(const width of [375,768,1440]){const f=document.createElement('iframe');f.title=`QA ${width}`;f.style.cssText=`position:fixed;inset:0;z-index:99999;width:${width}px;height:900px;border:0;`;f.src=`./#${id}`;document.body.append(f);try{await new Promise((resolve,reject)=>{f.onload=resolve;f.onerror=reject;});await new Promise(r=>setTimeout(r,1800));const w=f.contentWindow,d=f.contentDocument;for(const theme of ['dark','light']){d.documentElement.dataset.theme=theme;const overflow=d.documentElement.scrollWidth>w.innerWidth;assert(!overflow,`${id}: page overflow ${width}/${theme} (${d.documentElement.scrollWidth})`);results.push({width,theme,pageWidth:d.documentElement.scrollWidth,viewport:w.innerWidth});}}finally{f.remove();}}return results;}
  globalThis.OracleMasterBrowserQA={module,responsive};
})();
