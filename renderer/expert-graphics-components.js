(() => {
  'use strict';
  const G=globalThis.OraclePremiumGraphics;if(G.expertBackground)return;
  const oldComponent=G.masterComponent,oldContent=G.masterNodeContent,e=G.escape;
  const text=(x,y,value,color='#c7e9fa',size=14,attrs='')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" ${attrs}>${e(value)}</text>`;
  const short=(value,n)=>String(value).length>n?String(value).slice(0,n-1)+'…':String(value);
  function component(id,n){if(!n.expertVisual)return oldComponent?.(id,n)??null;return G.metalModule(id,n)+`<path d="M${n.x+12} ${n.y+48}h${n.w-24}" stroke="#7fdcf1" stroke-opacity=".5"/><rect x="${n.x+12}" y="${n.y+58}" width="${n.w-24}" height="${n.h-76}" rx="5" fill="#031624" stroke="#416c86"/>`;}
  function content(id,n){
    if(!n.expertVisual)return oldContent?.(id,n)??null;
    const v=n.expertVisual,{x,y,w,h}=n,rows=n.rows||[],color=n.state==='absent'?G.colors.absent:n.active?G.colors.transit:G.colors.available;
    let svg=`<g data-expert-interior="${e(v.kind)}">`;
    if(v.kind==='vector-register'){
      svg+='<g data-premium-item="query-key" data-item-type="search-key"><title>QUERY · vector sintético de consulta</title>';svg+=text(x+20,y+80,'EMBEDDING SINTÉTICO · '+v.vector.length+'D',color,12);
      v.vector.forEach((number,i)=>{const yy=y+101+i*26;svg+=text(x+20,yy+12,`d${i+1}`,G.colors.idle,12)+`<rect x="${x+57}" y="${yy}" width="${w-125}" height="15" rx="3" fill="#102f45" stroke="#426982"/><rect x="${x+57}" y="${yy}" width="${Math.max(1,Math.abs(number)*(w-125))}" height="15" rx="3" fill="#247b99"/>`+text(x+w-60,yy+12,number.toFixed(2),G.colors.available,12);});
      svg+='</g>';
    }else if(v.kind==='vector-alu'){
      svg+=text(x+20,y+80,v.metric||'DISTANCIA',color,14);
      if(v.current){svg+=text(x+20,y+110,'q = '+JSON.stringify(v.current.query),'#9ed7ef',12)+text(x+20,y+137,'v = '+JSON.stringify(v.current.vector),'#9ed7ef',12)+text(x+20,y+178,v.current.id+' = '+v.current.distance.toFixed(6),G.colors.received,20);if(v.metric==='DOT')svg+=text(x+20,y+205,'producto = '+(-v.current.distance).toFixed(6),G.colors.available,13);}
      else svg+=text(x+20,y+115,'Esperando un vector del evento',G.colors.idle,13);
    }else if(v.kind==='graph-node'){
      svg+=text(x+16,y+79,v.distance===undefined?'VECTOR · '+v.docId:'d = '+v.distance.toFixed(4),color,12);
      if(v.query)svg+=`<g data-premium-item="query-key" data-item-type="search-key"><title>QUERY · misma consulta en este nodo</title><path d="M${x+w-40} ${y+5}l10-7 10 7-10 7Z" fill="#ffc857"/>`+text(x+w-30,y+27,'Q',G.colors.transit,10,'text-anchor="middle"')+'</g>';
    }else if(['document-reader','chunker','chunk-vector','sql-terminal','validation'].includes(v.kind)){
      const raw=v.text||rows.at(-1)?.text||'',maxChars=Math.max(18,Math.floor((w-45)/7)),lines=[];
      for(const paragraph of String(raw).split('\n')){let line='';for(const word of paragraph.split(/\s+/)){if((line+' '+word).trim().length>maxChars&&line){lines.push(line);line='';}line=(line+' '+word).trim();}lines.push(line);}
      const maxLines=Math.max(1,Math.floor((h-125)/22));
      svg+=text(x+20,y+80,v.caption||({'chunker':'CHUNKING · PUNTUACIÓN LOCAL','chunk-vector':'VECTOR SINTÉTICO HEREDADO','sql-terminal':'CANDIDATO · NO EJECUTADO','validation':'METADATOS / INTENCIÓN / POLÍTICA'}[v.kind]||'CONTENIDO DEL EVENTO'),color,11);
      lines.slice(0,maxLines).forEach((line,i)=>{svg+=text(x+20,y+108+i*22,line,n.state==='absent'?G.colors.absent:'#c7e9fa',13,v.kind==='sql-terminal'?'font-family="monospace"':'');});
      if(lines.length>maxLines)svg+=text(x+20,y+h-22,'Texto completo en Internals / Developer',G.colors.idle,11);
      if(!raw&&!rows.length)svg+=text(x+20,y+115,v.empty||'Esperando contenido',G.colors.idle,12);
      if(v.kind==='chunk-vector'&&rows.at(-1)?.vector)svg+=text(x+20,y+h-30,'['+rows.at(-1).vector.join(', ')+']',G.colors.received,16);
      rows.slice(-1).forEach(row=>{svg+=`<g data-premium-item="${e(row.id)}" data-item-type="${e(row.type||'document-reference')}" data-row-id="${e(row.id)}"><title>${e(row.label||row.id)}</title><path d="M${x+w-50} ${y+h-52}l14-8 14 8-14 8Z" fill="#67b1ce"/><path d="M${x+w-50} ${y+h-52}v19l14 8v-19Z" fill="#215f7a"/><path d="M${x+w-36} ${y+h-44}l14-8v19l-14 8Z" fill="${n.state==='absent'?G.colors.absent:G.colors.received}"/></g>`;});
    }else{
      if(v.caption)svg+=text(x+20,y+79,short(v.caption,Math.floor((w-40)/7)),color,12);
      const offset=v.caption?103:82,max=Math.max(0,Math.floor((h-offset-26)/27));
      rows.slice(0,max).forEach((row,i)=>{const yy=y+offset+i*27,c=row.received?G.colors.received:row.active?G.colors.transit:color;svg+=`<g data-premium-item="${e(row.id)}" data-item-type="${e(row.type||'vector-reference')}" data-row-id="${e(row.rowId||row.id)}"><title>${e(row.label||row.id)}</title><path d="M${x+20} ${yy-13}l5-4h${w-50}l-5 4Z" fill="#3b677d"/><rect x="${x+20}" y="${yy-13}" width="${w-50}" height="22" rx="3" fill="#0d2b40" stroke="${c}"/>${text(x+28,yy+3,short(row.label||row.id,Math.floor((w-60)/6.8)),c,13)}</g>`;});
      if(!rows.length)svg+=text(x+20,y+offset+15,v.empty||'Sin objetos recibidos',G.colors.idle,13);
      if(rows.length>max)svg+=text(x+20,y+h-22,`${max}/${rows.length} visibles · datos completos en Developer`,G.colors.idle,11);
    }
    return svg+'</g>';
  }
  function background(id,v){return (v.zones||[]).map(zone=>`<g><path d="M${zone.x} ${zone.y}l35-22h${zone.w}l-35 22Z" fill="#315d7c" fill-opacity=".35" stroke="#7ab5d0" stroke-opacity=".4"/><rect x="${zone.x}" y="${zone.y}" width="${zone.w}" height="${zone.h}" rx="15" fill="#103252" fill-opacity=".28" stroke="#6399bb" stroke-opacity=".35"/>${text(zone.x+20,zone.y-12,zone.label,'#9ccee8',16)}</g>`).join('');}
  function logicalConnection(id,route){
    const key=e(`${id}-logical-${route.id}`);
    return `<g class="buffer-data-pipeline expert-logical-edge" data-route-id="${e(route.id)}" data-source-node="${e(route.sourceNode)}" data-target-node="${e(route.targetNode)}" data-direction="forward" data-material="logical-relation" data-pipeline-state="IDLE"><defs><path id="${key}" data-route-path="${e(route.id)}" d="${e(route.d)}" pathLength="1"/></defs><use href="#${key}" fill="none" stroke="#071628" stroke-width="9"/><use href="#${key}" fill="none" stroke="#2c718e" stroke-width="5"/><use href="#${key}" fill="none" stroke="#9ceafb" stroke-opacity=".75" stroke-width="1.6"/><use href="#${key}" class="buffer-pipe-progress" pathLength="1" fill="none" stroke="#ffc857" stroke-width="4"/><use href="#${key}" class="buffer-pipe-current" pathLength="1" fill="none" stroke="#ffe5a3" stroke-width="5" stroke-dasharray=".06 1"/><circle data-pipeline-halo r="8" fill="#ffc857" opacity="0"/></g>`;
  }
  globalThis.OraclePremiumGraphics=Object.freeze({...G,masterComponent:component,masterNodeContent:content,expertBackground:background,expertLogicalConnection:logicalConnection,expertText:text});
})();
