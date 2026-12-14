(() => {
  "use strict";
  const clamp=p=>Math.max(0,Math.min(1,Number(p)||0));
  // Rounded orthogonal geometry, authored once for material, connectors and motion.
  function pathThrough(points,radius=30){
    if(points.length<2)throw Error('A route requires two ports');
    let d=`M ${points[0][0]} ${points[0][1]}`;
    for(let i=1;i<points.length-1;i++){
      const a=points[i-1],b=points[i],c=points[i+1],ab=Math.hypot(b[0]-a[0],b[1]-a[1]),bc=Math.hypot(c[0]-b[0],c[1]-b[1]);
      if(!ab||!bc)continue;
      const r=Math.min(radius,ab/2,bc/2),p=[b[0]-(b[0]-a[0])/ab*r,b[1]-(b[1]-a[1])/ab*r],q=[b[0]+(c[0]-b[0])/bc*r,b[1]+(c[1]-b[1])/bc*r];
      d+=` L ${p[0]} ${p[1]} Q ${b[0]} ${b[1]} ${q[0]} ${q[1]}`;
    }
    return d+` L ${points.at(-1)[0]} ${points.at(-1)[1]}`;
  }
  function route(id,sourceNode,targetNode,points,eventTypes,objectType='data-row'){
    return Object.freeze({id,sourceNode,targetNode,d:pathThrough(points),direction:'forward',eventTypes:Object.freeze(eventTypes),objectType,transportField:objectType==='data-block'?'blockIds':'rowIds'});
  }
  function nodeMarkup(id,n,palette={}){
    const g=globalThis.OraclePremiumGraphics,e=g.escape;
    const body=g.masterComponent?.(id,n)??(n.type==='table'?g.premiumTable(id,n):n.type==='temp'||n.type==='datafile'?g.premiumDatafile(id,n):g.metalModule(id,n));
    const titleY=n.type==='table'||n.type==='datafile'||n.type==='temp'?n.y-13:n.y+26;
    const detailY=['temp','datafile'].includes(n.type)?n.y+n.h+14:titleY+21;
    const textX=n.type==='table'||n.type==='temp'||n.type==='datafile'?n.x+10:n.x+18;
    const rowX=n.type==='table'?n.x+n.w*.13:n.x+18,rowY=n.type==='table'?n.y+n.h*126/255:n.y+72;
    const rowStep=n.type==='table'?n.h*15/255:(n.rowHeight||24),rowH=n.type==='table'?n.h*14/255:18,rowFont=n.type==='table'?n.h*11/255:10;
    return `<g class="premium-component ${n.active?'is-active':''} ${n.state||''}" data-premium-component="${e(n.id)}" data-object-id="${e(n.id)}" ${n.rowIds?.length?`data-row-ids="${e(n.rowIds.join(','))}"`: ''} role="button" tabindex="0" aria-label="${e(n.label)}"><title>${e(n.label)}</title>${body}<text x="${textX}" y="${titleY}" class="premium-component-title">${e(n.label)}</text>${(n.lines||[]).map((line,i)=>`<text x="${textX}" y="${detailY+i*18}" class="premium-node-line">${e(line)}</text>`).join('')}<g data-node-rows="${e(n.id)}">${g.masterNodeContent?.(id,n)??(n.rows||[]).map((row,i)=>`<g data-premium-item="${e(row.id)}" data-item-type="${e(row.type||'data-row')}" data-row-id="${e(row.rowId||row.id)}" class="premium-resident ${row.active?'is-active':''}" transform="translate(${rowX} ${rowY+i*rowStep})"><path d="M0 0l5-5h${n.type==='table'?n.w*.5:n.w-44}l-5 5Z" fill="#416b83"/><rect width="${n.type==='table'?n.w*.5:n.w-44}" height="${rowH}" rx="2" fill="#05202f" stroke="${row.active?g.colors.transit:row.received?g.colors.received:'#4a7085'}"/><text x="7" y="${rowH*.76}" style="font-size:${rowFont}px" class="premium-row-label" fill="${row.active?g.colors.transit:row.received?g.colors.received:g.colors.available}">${e(row.label||row.id)}</text></g>`).join('')}</g>${(n.blockIds||[]).map((b,i)=>`<g transform="translate(${n.blockPort?.x??(n.x+n.w*.5+i*30)} ${n.blockPort?.y??(n.y+n.h*.56)})">${g.dataBlock(id,b,'',`data-premium-item="${e(b)}" data-item-type="data-block"`,palette)}</g>`).join('')}</g>`;
  }
  function mount(stage,project,options={}){
    const g=globalThis.OraclePremiumGraphics,e=g.escape,id=`premium-${++mount.instance}`;
    let current=null,geometryKey='',nodeKey='',objectKey='';
    let svg,paths=new Map(),packetLayer;const pipelineStates=new Map();
    function rebuild(v){
      geometryKey=JSON.stringify([v.title,v.bounds,v.routes,v.nodes.map(n=>[n.id,n.x,n.y,n.w,n.h])]);
      const width=v.bounds?.width||1280,height=v.bounds?.height||800;
      stage.style.setProperty("--scene-ratio",`${width} / ${height}`);if(options.boundsAwareFollow)stage.style.setProperty("--scene-content-width",width+"px");
      stage.innerHTML=`<svg class="premium-execution-svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="${id}-title ${id}-desc"><title id="${id}-title">${e(v.title)}</title><desc id="${id}-desc">${e(v.limit||'Flujo lógico educativo; no es una traza física.')}</desc>${g.definitions(id,v.blockPalette||{})}<g transform="scale(${width/1280} ${height/650})">${g.technologyBackground(id)}</g>${g.expertBackground?.(id,v)||''}<text x="38" y="35" class="premium-eyebrow">ORACLE AI DATABASE ACADEMY / PREMIUM EXECUTION LAB</text><text x="38" y="78" class="premium-title">${e(v.title)}</text><text x="40" y="105" class="premium-subtitle">${e(v.subtitle||'')}</text><g data-premium-nodes></g><g data-premium-pipes></g><g data-premium-connectors></g><g data-premium-resident-blocks></g><g data-premium-objects></g><g transform="translate(40 ${height-67})"><rect width="${width-90}" height="33" rx="5" fill="#05182b" stroke="#235273"/><text x="13" y="21" class="premium-status" data-premium-phase></text></g><g transform="translate(40 ${height-16})" class="premium-legend"><text>AZUL / CIAN · disponible</text><text x="215" fill="#ffc857">ÁMBAR · tránsito</text><text x="415" fill="#3ee6a0">ESMERALDA · recepción</text><text x="650" fill="#ff7a90">CORAL · ausencia / advertencia</text><text x="1190" text-anchor="end">${e(v.legendNote||'MÉTRICAS ILUSTRATIVAS')}</text></g></svg>`;
      svg=stage.firstElementChild;paths=new Map();pipelineStates.clear();packetLayer=svg.querySelector('[data-premium-objects]');
      for(const r of v.routes){
        const opts={key:r.id,bounds:{x:0,y:0,width,height},diameter:r.kind==='dependency'?8:40,material:'reinforced-glass',color:g.colors.transit,direction:r.direction,state:'IDLE'};
        svg.querySelector('[data-premium-pipes]').insertAdjacentHTML('beforeend',v.logicalRelations&&r.kind==='dependency'&&g.expertLogicalConnection?g.expertLogicalConnection(id,r):g.pipeline(id,r,false,'',opts));
        const path=svg.querySelector(`[data-route-path="${r.id}"]`);path.closest('.buffer-data-pipeline').setAttribute('aria-label',r.label||`${r.sourceNode} → ${r.targetNode}`);paths.set(r.id,path);
        svg.querySelector('[data-premium-connectors]').insertAdjacentHTML('beforeend',`<g data-connectors="${e(r.id)}">${v.logicalRelations&&r.kind==='dependency'?'':g.reflections(id,r,[0,.5,1].map(p=>globalThis.OracleAnimatedDataFlow.routePoint(path,p,r.direction)),`${id}-${r.id}`,opts)}</g>`);
      }
      nodeKey='';objectKey='';
    }
    function setProgress(progress){
      const v=project(clamp(progress));current=v;
      const k=JSON.stringify([v.title,v.bounds,v.routes,v.nodes.map(n=>[n.id,n.x,n.y,n.w,n.h])]);if(k!==geometryKey)rebuild(v);
      const nk=JSON.stringify(v.nodes);if(nk!==nodeKey){svg.querySelector('[data-premium-nodes]').innerHTML=v.nodes.map(n=>nodeMarkup(id,n,v.blockPalette)).join('');const residents=svg.querySelector('[data-premium-resident-blocks]');residents.replaceChildren();for(const block of svg.querySelectorAll('[data-premium-nodes] [data-item-type="data-block"]'))residents.append(block.parentElement);nodeKey=nk;}
      svg.querySelector('[data-premium-phase]').textContent=`${v.stageLabel||`${v.event?.step||0} · ${v.event?.type||'CONTEXT'}`} · ${v.phase||''}`;
      svg.dataset.event=v.event?.type||'';svg.dataset.progress=String(progress);
      for(const r of v.routes){const moving=(v.objects||[]).find(o=>o.routeId===r.id),rp=moving?moving.progress:(v.activeRoutes?.[r.id]??0),active=Boolean(moving)||r.id in (v.activeRoutes||{}),path=paths.get(r.id);const pipelineKey=active?`${rp}:${moving?.direction||r.direction}`:'IDLE';if(v.optimizeIdleRoutes&&pipelineStates.get(r.id)===pipelineKey)continue;pipelineStates.set(r.id,pipelineKey);const group=path.closest('.buffer-data-pipeline');if(moving?.direction)group.dataset.direction=moving.direction;const point=active?globalThis.OracleAnimatedDataFlow.routePoint(path,rp,moving?.direction||r.direction):null;g.updatePipeline(path.closest('.buffer-data-pipeline'),{state:!active?'IDLE':rp<=0?'REQUEST':rp>=1?'ARRIVED':'TRANSFERRING',progress:rp,point,intensity:active?1:.4,connectors:svg.querySelector(`[data-connectors="${r.id}"]`)});if(moving?.direction){const glow=group.querySelector('.buffer-pipe-progress'),band=group.querySelector('.buffer-pipe-current');if(glow)glow.style.strokeDashoffset=moving.direction==='reverse'?String(rp-1):'0';if(band)band.style.strokeDashoffset=String(-Math.max(0,(moving.direction==='reverse'?1-rp:rp)-.035));}}
      const ok=JSON.stringify((v.objects||[]).map(o=>[o.id,o.color,o.type,o.label,o.rowIds,o.blockIds]));if(ok!==objectKey){packetLayer.innerHTML=(v.objects||[]).map(o=>`<g data-moving-id="${e(o.id)}">${o.type==='data-block'?g.dataBlock(id,o.id,'premium-packet',`data-object-type="data-block" data-block-ids="${e((o.blockIds||[]).join(','))}"`,v.blockPalette):g.dataCard(o,o.color||g.colors.transit)}</g>`).join('');objectKey=ok;}
      for(const o of v.objects||[]){const path=paths.get(o.routeId);if(!path)throw Error(`Missing semantic route ${o.routeId}`);const point=globalThis.OracleAnimatedDataFlow.routePoint(path,clamp(o.progress),o.direction||v.routes.find(r=>r.id===o.routeId).direction);const n=[...packetLayer.children].find(n=>n.dataset.movingId===o.id);n.setAttribute('transform',`translate(${point.x} ${point.y}) rotate(${point.angle}) scale(.9)`);n.dataset.routeId=o.routeId;n.dataset.routeProgress=String(o.progress);n.style.visibility=o.hide?'hidden':'visible';if(stage.scrollWidth>stage.clientWidth&&options.follow!==false&&!stage.classList.contains('is-overview')){stage.scrollLeft=Math.max(0,point.x/(options.boundsAwareFollow?(v.bounds?.width||1280):1280)*svg.clientWidth-stage.clientWidth/2);stage.scrollTop=Math.max(0,point.y/(options.boundsAwareFollow?(v.bounds?.height||800):800)*svg.clientHeight-stage.clientHeight*.5);}}
      return v;
    }
    const select=target=>{const item=target.closest('[data-premium-item]'),component=target.closest('[data-premium-component]'),moving=target.closest('[data-moving-id]'),pipe=target.closest('.buffer-data-pipeline');const selected=item?{id:item.dataset.premiumItem,type:item.dataset.itemType}:moving?{id:moving.dataset.movingId,type:'moving-object'}:component?{id:component.dataset.premiumComponent,type:'component'}:pipe?{id:pipe.dataset.routeId,type:'connection'}:null;if(selected)options.onSelect?.(selected,current);};
    stage.onclick=e=>select(e.target);stage.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target!==stage){e.preventDefault();select(e.target);}};
    setProgress(options.progress??1);
    function release(){stage.replaceChildren();paths.clear();pipelineStates.clear();svg=null;packetLayer=null;current=null;geometryKey='';nodeKey='';objectKey='';}
    return Object.freeze({setProgress,release,getView:()=>current,get paths(){return paths;}});
  }
  mount.instance=0;
  globalThis.OraclePremiumExecutionScene=Object.freeze({pathThrough,route,mount,nodeMarkup,clamp});
})();
