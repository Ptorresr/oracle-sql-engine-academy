(() => {
  'use strict';
  const g=globalThis.OraclePremiumGraphics;
  if(!g||g.masterComponent)return;
  const roles={'btree-root':'ROOT','btree-branch':'BRANCH','btree-leaf':'LEAF','window-partition':'PARTITION','window-frame':'FRAME','cte-container':'CTE','px-worker':'PX','px-coordinator':'QC','distribution-engine':'TQ','aggregation-engine':'GROUP','filter-engine':'FILTER','subquery-engine':'SUBQUERY'};
  const text=(x,y,value,color='#d8f1ff',size=12,attrs='')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="650" ${attrs}>${g.escape(value)}</text>`;
  const short=(value,size)=>{const s=String(value);return s.length>size?s.slice(0,size-1)+'…':s;};
  function component(id,n){
    if(!roles[n.type])return null;
    const color=n.state==='absent'?g.colors.absent:n.active?g.colors.transit:'#6fa3c0',x=n.x,y=n.y,w=n.w,h=n.h;
    return `${g.metalModule(id,{...n,type:'memory'})}<path d="M${x+w-64} ${y+13}h40v28h-40Z" fill="#041725" stroke="${color}"/><text x="${x+w-44}" y="${y+31}" text-anchor="middle" style="font-size:8px;fill:${color}">${roles[n.type]}</text><path d="M${x+8} ${y+h-14}h${w-25}" stroke="#bdeeff" stroke-opacity=".3"/><circle cx="${x+w-22}" cy="${y+h-22}" r="3" fill="${color}"/>`;
  }
  // Real snapshot rows, rendered as role-specific interiors. No independent clock or data.
  function content(id,n){
    const v=n.masterVisual;if(!v)return null;
    const {x,y,w,h}=n,left=x+20,top=y+80,width=w-40,step=28,rows=n.rows||[];
    const lit=n.active?g.colors.transit:g.colors.available;
    let svg=`<g data-master-interior="${g.escape(v.kind)}"><rect x="${x+11}" y="${y+48}" width="${w-22}" height="${h-70}" rx="5" fill="#031420" fill-opacity=".92" stroke="#39667d"/><path d="M${x+14} ${y+h-28}V${y+52}H${x+w-14}" fill="none" stroke="#a6e8ff" stroke-opacity=".25"/>${text(left,y+66,short(v.caption,Math.floor(width/6)),lit,11)}`;
    if(!rows.length)svg+=text(left,top+17,v.empty||'Sin filas residentes',g.colors.idle,12);
    rows.forEach((row,i)=>{
      const yy=top+i*step,selected=row.id===v.current,inside=v.frameIds?.includes(row.id),peer=v.peers?.includes(row.id),cycle=row.cycle===true;
      const color=cycle?g.colors.absent:selected||row.active?g.colors.transit:inside||row.received?g.colors.received:g.colors.available;
      const tag=v.kind==='window'?(selected?'ACTUAL':inside?'IN':peer?'PEER':''):(v.kind==='cte-queue'?`d=${row.depth}${cycle?' · CYCLE':''}`:v.kind==='groups'?(row.dept??row.values?.dept??'NULL'):'');
      const reserve=tag?75:8,label=short(row.label||row.id,Math.max(10,Math.floor((width-reserve-12)/6.6)));
      const rowShape=['groups','cte-queue','cte-store'].includes(v.kind)?`<path d="M0 0l5-4h${width-5}l-5 4Z" fill="#345b6e" stroke="#6d9baa" stroke-width=".7"/><path d="M${width-5} 0l5-4v22l-5 4Z" fill="#102b3b"/>`:'';
      svg+=`<g transform="translate(${left} ${yy})" data-premium-item="${g.escape(row.id)}" data-item-type="${g.escape(row.type||'data-row')}" data-row-id="${g.escape(row.rowId||row.id)}" data-window-current="${selected}" data-window-in="${Boolean(inside)}"><title>${g.escape(row.label||row.id)}</title>${rowShape}<rect width="${width-5}" height="22" rx="3" fill="${selected?'#3b3018':inside?'#073c36':'#0a2536'}" stroke="${color}" stroke-width="${selected?1.8:1}"/>${text(7,15,label,color,12)}${tag?text(width-12,15,tag,color,10,'text-anchor="end"'):''}</g>`;
    });
    if(v.kind==='window'){
      const selected=rows.map((r,i)=>v.frameIds?.includes(r.id)?i:-1).filter(i=>i>=0);
      if(selected.length){const a=top+selected[0]*step,b=top+selected.at(-1)*step+22;svg+=`<path data-frame-bracket d="M${x+w-9} ${a}h-5v${b-a}h5" fill="none" stroke="${g.colors.received}" stroke-width="3"/>`;}
    }
    if(v.kind==='comparison'){
      svg+=['TRUE','FALSE','UNKNOWN'].map((value,i)=>{const color=value==='TRUE'?g.colors.received:value==='FALSE'?g.colors.absent:g.colors.transit,xx=left+i*(width/3);return `<g data-truth-value="${value}" data-truth-active="${v.truth===value}"><rect x="${xx}" y="${y+h-54}" width="${width/3-5}" height="22" rx="4" fill="${v.truth===value?color:'#142837'}" stroke="${v.truth===value?color:'#426174'}"/>${text(xx+(width/3-5)/2,y+h-39,value,v.truth===value?'#051524':'#9eb3c2',11,'text-anchor="middle"')}</g>`;}).join('');
    }else if(v.footer)svg+=text(left,y+h-35,short(v.footer,Math.floor(width/6)),g.colors.available,11);
    return svg+'</g>';
  }
  globalThis.OraclePremiumGraphics=Object.freeze({...g,masterComponent:component,masterNodeContent:content,
    bTreeRoot:(id,n)=>component(id,{...n,type:'btree-root'}),branchBlock:(id,n)=>component(id,{...n,type:'btree-branch'}),leafBlock:(id,n)=>component(id,{...n,type:'btree-leaf'}),rowidReference:(o,color)=>g.dataCard(o,color),indexEntry:(o,color)=>g.dataCard(o,color),filterEngine:(id,n)=>component(id,{...n,type:'filter-engine'}),subqueryEngine:(id,n)=>component(id,{...n,type:'subquery-engine'}),cteContainer:(id,n)=>component(id,{...n,type:'cte-container'}),windowPartition:(id,n)=>component(id,{...n,type:'window-partition'}),windowFrame:(id,n)=>component(id,{...n,type:'window-frame'}),aggregationEngine:(id,n)=>component(id,{...n,type:'aggregation-engine'}),pxCoordinator:(id,n)=>component(id,{...n,type:'px-coordinator'}),pxWorker:(id,n)=>component(id,{...n,type:'px-worker'}),distributionEngine:(id,n)=>component(id,{...n,type:'distribution-engine'}),tableQueue:g.metalModule});
})();
