(() => {
  'use strict';
  const G=globalThis.OraclePremiumGraphics;if(G.expertBackground)return;
  const oldComponent=G.masterComponent,oldContent=G.masterNodeContent,e=G.escape;
  const text=(x,y,value,color='#c7e9fa',size=14,attrs='')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" ${attrs}>${e(value)}</text>`;
  const short=(value,n)=>String(value).length>n?String(value).slice(0,n-1)+'…':String(value);
  function component(id,n){if(!n.expertVisual)return oldComponent?.(id,n)??null;return G.metalModule(id,n)+`<path d="M${n.x+12} ${n.y+48}h${n.w-24}" stroke="#7fdcf1" stroke-opacity=".5"/><rect x="${n.x+12}" y="${n.y+58}" width="${n.w-24}" height="${n.h-76}" rx="5" fill="#031624" stroke="#416c86"/>`;}
  function mlContent(n){
    const {x,y,w,h}=n,v=n.expertVisual,a=v.analysis,m=v.model,color=n.active?'#ffc857':'#76cfe9';let svg='';
    if(v.kind==='ml-metrics'){
      if(!v.metrics)return text(x+20,y+100,'Esperando evaluación del holdout',G.colors.idle,15);
      Object.entries(v.metrics).filter(([_k,value])=>typeof value==='number'||value===null).forEach(([key,value],i)=>{svg+=text(x+20+(i%2)*(w/2),y+95+Math.floor(i/2)*32,key+': '+(value===null?'NULL':Number.isInteger(value)?value:value.toFixed(4)),color,15);});return svg;
    }
    if(!m)return text(x+20,y+110,'Esperando MODEL_FITTED',G.colors.idle,16);
    if(v.kind==='ml-classification'){
      const cx=x+w/2,yy=y+155;svg+=text(x+20,y+83,'FEATURE: '+a.task.featureNames[0],color,13)+`<path d="M${cx} ${yy-43}l80 43-80 43-80-43Z" fill="#14364a" stroke="#67c5e2" stroke-width="2"/>`+text(cx,yy-4,'x '+(m.direction===1?'≥':'<'),G.colors.transit,17,'text-anchor="middle"')+text(cx,yy+19,m.threshold.toFixed(3),G.colors.transit,17,'text-anchor="middle"');
      svg+=`<path d="M${cx-80} ${yy}H${x+70}V${yy+120}M${cx+80} ${yy}H${x+w-70}V${yy+120}" fill="none" stroke="#68bfdc" stroke-width="3"/>`+text(x+25,yy+145,'NO → CLASE0',G.colors.available,17)+text(x+w-190,yy+145,'SÍ → CLASE1',G.colors.transit,17)+text(x+20,y+h-65,'Errores de training: '+m.errors,'#c7e9fa',15)+text(x+20,y+h-35,'Hoja local ≠ probabilidad de abandono',G.colors.idle,13);return svg;
    }
    const rows=a.prep.rows,points=rows.map(r=>({id:r.id,split:r.split,px:v.kind==='ml-clustering'?r.standardized[0]:r.prepared[0],py:v.kind==='ml-clustering'?r.standardized[1]:v.kind==='ml-regression'?r.target:0}));
    if(v.kind==='ml-anomaly'){
      const max=Math.max(...rows.map(r=>r.prepared[0]),a.query.prepared[0],m.mean+m.threshold*m.sigma)*1.08,to=value=>x+35+Math.max(0,value)/max*(w-70),yy=y+210,low=Math.max(0,m.mean-m.threshold*m.sigma),high=m.mean+m.threshold*m.sigma;
      svg+=text(x+20,y+85,'μ='+m.mean.toFixed(2)+' · σ='+m.sigma.toFixed(2),color,17)+text(x+20,y+115,'|z| ≥ '+m.threshold+' → ALERTA LOCAL',G.colors.transit,16)+`<rect x="${to(low)}" y="${yy-45}" width="${Math.max(1,to(high)-to(low))}" height="90" rx="6" fill="#116149" fill-opacity=".35" stroke="#3ee6a0"/><path d="M${x+30} ${yy}H${x+w-25}M${to(m.mean)} ${yy-65}V${yy+65}" stroke="#8ed1e8"/>`;
      rows.forEach((r,i)=>{const px=to(r.prepared[0]),cy=yy+(i%2?18:-18),flag=(v.receivedIds?.includes(r.id)||v.current?.id===r.id)&&a.scored.find(s=>s.id===r.id)?.prediction===1;svg+=`<g data-premium-item="${e(r.id)}" data-item-type="data-row" data-row-id="${e(r.id)}"><title>${e(r.id+' · '+r.prepared[0]+' · '+r.split)}</title><rect x="${px-4}" y="${cy-4}" width="8" height="8" fill="${flag?G.colors.absent:r.split==='train'?G.colors.available:G.colors.transit}"/></g>`;});
      svg+=text(x+20,y+h-110,'Banda: ['+low.toFixed(2)+', '+high.toFixed(2)+']',G.colors.received,16)+text(x+20,y+h-75,'1=alertaJS · no demuestra fraude',G.colors.idle,14)+text(x+20,y+h-42,'ReferenciaOracle anomalía:0; típico:1',G.colors.idle,13);return svg;
    }
    const query=a.query;if(v.kind==='ml-regression'&&v.current?.id==='NEW-1')points.push({id:'NEW-1',split:'inference',px:query.prepared[0],py:query.prediction});
    if(v.kind==='ml-clustering')m.centers.forEach((c,i)=>points.push({id:'C'+i,split:'centroid',px:c[0],py:c[1]}));
    let minX=Math.min(...points.map(r=>r.px)),maxX=Math.max(...points.map(r=>r.px)),minY=Math.min(...points.map(r=>r.py)),maxY=Math.max(...points.map(r=>r.py));
    if(v.kind==='ml-regression'){minY=Math.min(minY,m.intercept+m.slope*minX);maxY=Math.max(maxY,m.intercept+m.slope*maxX);}
    const dx=maxX-minX||1,dy=maxY-minY||1;minX-=dx*.1;maxX+=dx*.1;minY-=dy*.1;maxY+=dy*.1;
    const tx=value=>x+55+(value-minX)/(maxX-minX)*(w-100),ty=value=>y+h-100-(value-minY)/(maxY-minY)*(h-220),top=y+120,bottom=y+h-100;
    svg+=`<path d="M${x+45} ${top}V${bottom+10}H${x+w-30}" fill="none" stroke="#588fa7" stroke-width="2"/>`+text(x+55,y+h-55,a.task.featureNames[0]+(v.kind==='ml-clustering'?' · z-score':''),color,13)+text(x+20,y+83,v.kind==='ml-regression'?'ŷ = '+m.intercept.toFixed(3)+' + '+m.slope.toFixed(3)+'x':'FEATURES ESTANDARIZADAS · K='+m.k,color,15);
    if(v.kind==='ml-regression')svg+=`<path d="M${tx(minX)} ${ty(m.intercept+m.slope*minX)}L${tx(maxX)} ${ty(m.intercept+m.slope*maxX)}" fill="none" stroke="#3ee6a0" stroke-width="3"/>`;
    points.forEach(r=>{const px=tx(r.px),py=ty(r.py),c=r.split==='centroid'?G.colors.received:r.split==='train'?G.colors.available:G.colors.transit;svg+=`<g data-premium-item="${e(r.id)}" data-item-type="${r.split==='centroid'?'centroid':'data-row'}" data-row-id="${e(r.id)}"><title>${e(r.id+' · '+r.split+' · '+r.px.toFixed(3)+','+r.py.toFixed(3))}</title>${r.split==='centroid'?`<path d="M${px-9} ${py}H${px+9}M${px} ${py-9}V${py+9}" stroke="${c}" stroke-width="3"/>`:`<rect x="${px-4}" y="${py-4}" width="8" height="8" rx="1" fill="${c}"/>`}${text(px+7,py-7,r.id,c,10)}</g>`;});
    return svg+text(x+20,y+h-25,'CIAN=train · ÁMBAR=holdout / nuevo · VERDE=modelo',G.colors.idle,11);
  }
  function content(id,n){
    if(!n.expertVisual)return oldContent?.(id,n)??null;
    const v=n.expertVisual,{x,y,w,h}=n,rows=n.rows||[],color=n.state==='absent'?G.colors.absent:n.active?G.colors.transit:G.colors.available;
    let svg=`<g data-expert-interior="${e(v.kind)}">`;
    if(['ml-classification','ml-regression','ml-clustering','ml-anomaly','ml-metrics'].includes(v.kind)){svg+=mlContent(n);
    }else if(v.kind==='vector-register'){
      svg+='<g data-premium-item="query-key" data-item-type="search-key"><title>QUERY · vector sintético de consulta</title>';svg+=text(x+20,y+80,'EMBEDDING SINTÉTICO · '+v.vector.length+'D',color,12);
      v.vector.forEach((number,i)=>{const yy=y+101+i*26;svg+=text(x+20,yy+12,`d${i+1}`,G.colors.idle,12)+`<rect x="${x+57}" y="${yy}" width="${w-125}" height="15" rx="3" fill="#102f45" stroke="#426982"/><rect x="${x+57}" y="${yy}" width="${Math.max(1,Math.abs(number)*(w-125))}" height="15" rx="3" fill="#247b99"/>`+text(x+w-60,yy+12,number.toFixed(2),G.colors.available,12);});
      svg+='</g>';
    }else if(v.kind==='vector-alu'){
      svg+=text(x+20,y+80,v.metric||'DISTANCIA',color,14);
      if(v.current){svg+=text(x+20,y+110,'q = '+JSON.stringify(v.current.query),'#9ed7ef',12)+text(x+20,y+137,'v = '+JSON.stringify(v.current.vector),'#9ed7ef',12)+text(x+20,y+178,v.current.id+' = '+v.current.distance.toFixed(6),G.colors.received,20);if(v.metric==='DOT')svg+=text(x+20,y+205,'producto = '+(-v.current.distance).toFixed(6),G.colors.available,13);}
      else svg+=text(x+20,y+115,'Esperando un vector del evento',G.colors.idle,13);
    }else if(v.kind==='graph-node'||v.kind==='property-vertex'){
      svg+=text(x+16,y+79,v.kind==='property-vertex'?'TYPE · '+v.entityKind:v.distance===undefined?'VECTOR · '+v.docId:'d = '+v.distance.toFixed(4),color,12);
      if(v.kind==='property-vertex')(v.properties||[]).slice(0,3).forEach((line,i)=>{svg+=text(x+16,y+104+i*22,short(line,Math.floor((w-32)/6.4)),'#a6d1e5',11);});
      if(v.query)svg+=`<g data-premium-item="${e(v.queryId||'query-key')}" data-item-type="search-key"><title>QUERY · misma referencia lógica en este vértice</title><path d="M${x+w-40} ${y+5}l10-7 10 7-10 7Z" fill="#ffc857"/>`+text(x+w-30,y+27,'Q',G.colors.transit,10,'text-anchor="middle"')+'</g>';
    }else if(['document-reader','chunker','chunk-vector','sql-terminal','validation'].includes(v.kind)){
      const raw=v.text||rows.at(-1)?.text||'',maxChars=Math.max(18,Math.floor((w-45)/7)),lines=[];
      for(const paragraph of String(raw).split('\n')){let line='';for(const token of paragraph.split(/\s+/))for(const word of token.match(new RegExp('.{1,'+maxChars+'}','gu'))||['']){if((line+' '+word).trim().length>maxChars&&line){lines.push(line);line='';}line=(line+' '+word).trim();}lines.push(line);}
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
