(() => {
  'use strict';
  const G=globalThis.OraclePremiumGraphics;if(G.expertBackground)return;
  const oldComponent=G.masterComponent,oldContent=G.masterNodeContent,e=G.escape;
  const text=(x,y,value,color='#c7e9fa',size=14,attrs='')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" ${attrs}>${e(value)}</text>`;
  const short=(value,n)=>String(value).length>n?String(value).slice(0,n-1)+'…':String(value);
  function component(id,n){if(n.expertVisual?.kind==='rac-storage')return G.premiumDatafile(id,n);if(!n.expertVisual)return oldComponent?.(id,n)??null;return G.metalModule(id,n)+`<path d="M${n.x+12} ${n.y+48}h${n.w-24}" stroke="#7fdcf1" stroke-opacity=".5"/><rect x="${n.x+12}" y="${n.y+58}" width="${n.w-24}" height="${n.h-76}" rx="5" fill="#031624" stroke="#416c86"/>`;}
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
  function spatialContent(id,n){
    const {x,y,w,h}=n,v=n.expertVisual,ev=v.evaluation;
    if(v.kind==='spatial-alu')return text(x+20,y+90,v.variant.toUpperCase(),'#76cfe9',18)+(ev?text(x+20,y+135,ev.id+' · '+ev.relation,n.state==='absent'?G.colors.absent:G.colors.received,19)+text(x+20,y+180,ev.distance===null?'Relación topológica local':'d = '+ev.distance.toFixed(6),G.colors.transit,18)+text(x+20,y+225,'Segmentos recibidos: '+ev.segments.length,'#c7e9fa',15):text(x+20,y+130,'Esperando evaluación del evento',G.colors.idle,16))+text(x+20,y+h-55,'Sin índice ni métricasOracle',G.colors.idle,14);
    const left=x+70,top=y+125,ww=w-130,hh=h-245,tx=value=>left+value/10*ww,ty=value=>top+hh-value/10*hh,clip=e(id+'-spatial-clip-'+n.id),colorFor=key=>v.activeIds.includes(key)?G.colors.transit:v.accepted.includes(key)?G.colors.received:v.checked.includes(key)||v.rejectedMBR.includes(key)?G.colors.absent:G.colors.available;
    let svg=`<defs><clipPath id="${clip}"><rect x="${left}" y="${top}" width="${ww}" height="${hh}"/></clipPath></defs><rect x="${left}" y="${top}" width="${ww}" height="${hh}" rx="4" fill="#051b2c" stroke="#4b7d98"/>`;
    for(let i=0;i<=10;i++){svg+=`<path d="M${tx(i)} ${top}V${top+hh}M${left} ${ty(i)}H${left+ww}" stroke="#46738b" stroke-opacity="${i%5===0?.5:.22}"/>`+text(tx(i),top+hh+27,i,'#86afc6',15,'text-anchor="middle"')+text(left-15,ty(i)+5,i,'#86afc6',15,'text-anchor="end"');}
    svg+=`<g clip-path="url(#${clip})">`;
    for(const zone of v.data.polygons){const [a,b,c,d]=zone.bounds,col=colorFor(zone.id);svg+=`<g data-premium-item="${e(zone.id)}" data-item-type="geometry-reference" data-row-id="${e(zone.id)}"><title>${e(zone.id+' · '+zone.label+' · '+zone.bounds.join(', '))}</title><rect x="${tx(a)}" y="${ty(d)}" width="${tx(c)-tx(a)}" height="${ty(b)-ty(d)}" fill="${col}" fill-opacity=".12" stroke="${col}" stroke-width="3"/>${text(tx(a)+12,ty(d)+25,zone.id+' · '+zone.label,col,17)}</g>`;}
    for(const line of v.data.lines){const col=colorFor(line.id),d=line.coordinates.map(([a,b],i)=>(i?'L':'M')+tx(a)+' '+ty(b)).join(' '),point=line.coordinates[Math.floor(line.coordinates.length/2)];svg+=`<g data-premium-item="${e(line.id)}" data-item-type="geometry-reference" data-row-id="${e(line.id)}"><title>${e(line.id+' · '+line.label)}</title><path d="${d}" fill="none" stroke="#143747" stroke-width="9"/><path d="${d}" fill="none" stroke="${col}" stroke-width="3.5"/>${text(tx(point[0])+12,ty(point[1])-18,line.id,col,16)}</g>`;}
    if(v.variant==='intersection'&&ev)for(const segment of ev.segments)svg+=`<path d="M${tx(segment.from[0])} ${ty(segment.from[1])}L${tx(segment.to[0])} ${ty(segment.to[1])}" stroke="#3ee6a0" stroke-width="8" fill="none"><title>Tramo recortado de ${e(ev.id)}</title></path>`;
    if(['distance','index'].includes(v.variant)){const [qx,qy]=v.query;if(v.variant==='index')svg+=`<rect x="${tx(qx-v.radius)}" y="${ty(qy+v.radius)}" width="${v.radius/5*ww}" height="${v.radius/5*hh}" fill="#ffc857" fill-opacity=".04" stroke="#ffc857" stroke-width="3" stroke-dasharray="12 8"/>`;svg+=`<ellipse cx="${tx(qx)}" cy="${ty(qy)}" rx="${v.radius/10*ww}" ry="${v.radius/10*hh}" fill="#247fb0" fill-opacity=".08" stroke="#69c8ed" stroke-width="3"/>`;}
    for(const point of v.data.points){const [a,b]=point.coordinates,px=tx(a),py=ty(b),col=colorFor(point.id),status=v.rejectedMBR.includes(point.id)?'fueraMBR; sin evaluación exacta':v.accepted.includes(point.id)?'coincidencia / recibido':v.checked.includes(point.id)?'evaluado':'dato de entrada';svg+=`<g data-premium-item="${e(point.id)}" data-item-type="geometry-reference" data-row-id="${e(point.id)}"><title>${e(point.id+' · ['+point.coordinates+'] · '+status)}</title><path d="M${px-10} ${py-3}l10-7 10 7-10 7Z" fill="#9bd6e8" stroke="${col}"/><path d="M${px-10} ${py-3}v14l10 7V${py+4}Z" fill="#205473" stroke="${col}"/><path d="M${px} ${py+4}l10-7v14l-10 7Z" fill="${col}"/>${text(px+15,py+20,point.id,col,17)}</g>`;}
    const qx=tx(v.query[0]),qy=ty(v.query[1]);if(v.variant!=='intersection')svg+=`<g data-premium-item="spatial-query" data-item-type="search-key"><title>Consulta local ${e(JSON.stringify(v.query))}</title><path d="M${qx-18} ${qy}H${qx+18}M${qx} ${qy-18}V${qy+18}" stroke="#ffc857" stroke-width="5"/>${text(qx+23,qy-15,'QUERY',G.colors.transit,18)}</g>`;svg+='</g>';
    return svg+text(left,y+h-50,'X / Y · UNIDADES CARTESIANAS SINTÉTICAS · SRIDNULL',G.colors.available,16)+text(left,y+h-22,'P=punto · L=polilínea · Z=rectángulo · geometrías estáticas; referencias en tránsito',G.colors.idle,14);
  }
  function integrityContent(n){
    const {x,y,w,h}=n,v=n.expertVisual,c=n.state==='absent'?G.colors.absent:n.active?G.colors.transit:G.colors.available,hashLines=(hash,yy,label)=>text(x+20,yy,label,'#98bed2',12)+text(x+20,yy+22,hash?hash.slice(0,32):'—','#c1f0ff',12)+text(x+20,yy+42,hash?hash.slice(32):'','#c1f0ff',12);
    let svg='';
    if(v.kind==='hash-record'){
      if(!v.record)return text(x+20,y+110,'Sin registro insertado',G.colors.idle,15);
      const r=v.record,check=v.checks.find(check=>check.id===r.id);svg+=text(x+20,y+82,r.type+' · '+r.amount,c,16)+text(x+20,y+111,'SEQ '+r.sequence+' · DÍA '+r.createdDay,'#c7e9fa',14)+hashLines(r.previous,y+139,'PREVIOUS HASH')+hashLines(r.hash,y+211,'HASH DEL CONTENIDO');
      svg+=`<g data-premium-item="${e(r.id)}" data-item-type="ledger-row" data-row-id="${e(r.id)}"><title>${e(r.id+' · '+r.amount+' · '+r.hash)}</title><path d="M${x+w-46} ${y+h-37}l12-7 12 7-12 7Z" fill="#86cbe1"/><path d="M${x+w-46} ${y+h-37}v15l12 7v-15Z" fill="#275a77"/><path d="M${x+w-34} ${y+h-30}l12-7v15l-12 7Z" fill="${check&&!check.trustedPrefix?G.colors.absent:G.colors.received}"/></g>`;
      return svg;
    }
    if(v.kind==='hash-alu')return text(x+20,y+90,'SHA-256 · CADENA LOCAL',c,16)+(v.current?text(x+20,y+125,v.current.id+' · importe '+v.current.amount,'#d6ecf8',16)+hashLines(v.current.hash,y+160,'RESULTADO CALCULADO'):text(x+20,y+130,'Esperando registro',G.colors.idle,15))+text(x+20,y+h-32,'Oracle:SHA2-512 / otro formato',G.colors.idle,13);
    if(v.kind==='hash-anchor')return text(x+20,y+85,'ANCLA PREVIA · NO REESCRIBIR',c,15)+(v.anchor?text(x+20,y+118,'Secuencia '+v.anchor.sequence,'#d6ecf8',17)+hashLines(v.anchor.hash,y+150,'HASH FINAL ORIGINAL'):text(x+20,y+125,'Aún no guardada',G.colors.idle,15));
    if(v.kind==='hash-verifier'){
      svg+=text(x+20,y+85,'CONTENIDO · ENLACE · PREFIJO',c,14);v.checks.forEach((check,i)=>{const col=check.trustedPrefix?G.colors.received:G.colors.absent;svg+=text(x+20,y+120+i*52,check.id+' · '+(check.contentValid?'contenido OK':'HASH DISTINTO'),col,15)+text(x+20,y+141+i*52,(check.linkValid?'enlace OK':'enlace inválido')+' · '+(check.trustedPrefix?'prefijo confiable':'prefijo comprometido'),col,12);});
      if(v.verification)svg+=text(x+20,y+h-105,'INTERNA: '+(v.verification.internalValid?'OK':'FALLA'),v.verification.internalValid?G.colors.received:G.colors.absent,18)+text(x+20,y+h-70,'ANCLA: '+(v.verification.anchorValid?'COINCIDE':'NO COINCIDE'),v.verification.anchorValid?G.colors.received:G.colors.absent,18)+text(x+20,y+h-35,v.verification.valid?'VERIFICADO EN EL MODELO':'ALTERACIÓN DETECTADA',v.verification.valid?G.colors.received:G.colors.absent,16);return svg;
    }
    if(v.kind==='integrity-policy'){
      svg+=text(x+20,y+90,'DÍA LOCAL '+(v.policy?.now??'—'),c,24)+text(x+20,y+126,'RETENCIÓN '+(v.policy?.retention??'—')+' DÍAS','#d7effa',18)+text(x+20,y+158,'Elegible:edad > retención',G.colors.idle,14);
      v.retention.slice(0,5).forEach((row,i)=>{svg+=text(x+20,y+195+i*28,row.id+' · edad '+row.age+' · '+(row.eligible?'ELEGIBLE':'PROTEGIDA'),row.eligible?G.colors.transit:G.colors.available,14);});return svg;
    }
    if(v.kind==='integrity-guard'){
      const cx=x+w-65;svg+=`<path d="M${cx-35} ${y+100}V${y+80}a28 28 0 0 1 56 0v20" fill="none" stroke="#8bc4d9" stroke-width="8"/><rect x="${cx-44}" y="${y+100}" width="74" height="62" rx="9" fill="#14384c" stroke="${c}" stroke-width="3"/>`+text(x+20,y+92,'NO UPDATE',G.colors.available,18)+text(x+20,y+137,'DÍA / API / PRIVILEGIO',c,13)+text(x+20,y+205,'SOLICITUD: '+(v.request||'—').toUpperCase(),c,18);
      if(v.allowed!==undefined)svg+=text(x+20,y+248,v.allowed?'EXPIRADAS ELEGIBLES':'SIN CAMBIO PROTEGIDO',v.allowed?G.colors.received:G.colors.absent,17);svg+=text(x+20,y+h-65,'Auditoría local: '+v.audit.length+' decisión(es)',G.colors.idle,14)+text(x+20,y+h-30,'No ejecuta procedimientosOracle',G.colors.idle,13);return svg;
    }
    // Policy-specific ledgers. These cells represent inserted records only.
    const hashed=v.kind==='ledger-chain',vault=v.kind==='integrity-vault',offset=vault?145:100,step=hashed?90:62;
    if(vault){svg+=`<path d="M${x+w-90} ${y+83}v-18a21 21 0 0 1 42 0v18" fill="none" stroke="#9bd6e8" stroke-width="7"/><rect x="${x+w-100}" y="${y+83}" width="62" height="45" rx="6" fill="#21465d" stroke="${c}"/>`+text(x+20,y+90,'INSERT / RETENCIÓN',c,17)+text(x+20,y+122,'UPDATE PROTEGIDO · SIN HASH CADENA',G.colors.idle,12);}
    else svg+=text(x+20,y+82,hashed?'HASH DE FILA + PREDECESOR':v.kind==='ledger-input'?'REGISTROS DE ENTRADA':'EJEMPLO SIN CADENA AUTOMÁTICA',c,13);
    (n.rows||[]).slice(0,Math.floor((h-offset-30)/step)).forEach((row,i)=>{const yy=y+offset+i*step,col=row.received?G.colors.received:c;svg+=`<g data-premium-item="${e(row.id)}" data-item-type="ledger-row" data-row-id="${e(row.rowId||row.id)}"><title>${e((row.sourceId||row.id)+' · '+row.amount+(row.hash?' · '+row.hash:''))}</title><path d="M${x+20} ${yy-6}l9-7h${w-58}l-9 7Z" fill="#315c77"/><rect x="${x+20}" y="${yy-6}" width="${w-58}" height="${hashed?76:48}" rx="5" fill="#09283c" stroke="${col}"/>${text(x+31,yy+17,(row.sourceId||row.id)+' · '+row.amount+' · día'+row.createdDay,col,16)}${hashed?text(x+31,yy+42,'H: '+String(row.hash||'').slice(0,26),'#bbdfed',12)+text(x+31,yy+61,'PREV: '+String(row.previous||'').slice(0,23),'#83b3cd',11):''}</g>`;});
    if(!(n.rows||[]).length)svg+=text(x+20,y+offset+30,v.empty,G.colors.idle,16);return svg;
  }
  function agenticContent(n){
    const {x,y,w,h}=n,v=n.expertVisual,c=n.active?G.colors.transit:G.colors.available;let svg='';
    if(v.kind==='agent-control'){
      svg+=`<path d="M${x+35} ${y+83}l24-15h${w-118}l24 15v95l-24 15H${x+59}l-24-15Z" fill="#15394f" stroke="${c}" stroke-width="2"/>`+text(x+w/2,y+115,'LOCAL POLICY CORE',c,23,'text-anchor="middle"')+text(x+w/2,y+150,'NO LLM · NO CADENA DE PENSAMIENTO','#bde6f7',15,'text-anchor="middle"');
      (v.plan||[]).forEach((line,i)=>{const yy=y+230+i*31;svg+=`<rect x="${x+25}" y="${yy-19}" width="${w-50}" height="25" rx="4" fill="#0c2b40" stroke="#497a96"/>`+text(x+38,yy,(i+1)+' · '+line,'#bde6f7',15);});
      (v.trace||[]).slice(-5).forEach((line,i)=>{svg+=text(x+25,y+h-146+i*24,short(line,Math.floor((w-50)/7)),line.startsWith('ANSWER')?G.colors.received:c,13);});
    }else{
      ['TOOLS · ACCIONES','RESOURCES · URI','PROMPTS · PLANTILLAS'].forEach((line,i)=>{const yy=y+100+i*65;svg+=`<path d="M${x+25} ${yy-12}l12-8h${w-74}l-12 8Z" fill="#315f79"/><rect x="${x+25}" y="${yy-12}" width="${w-62}" height="45" rx="4" fill="#0c2d41" stroke="${c}"/>`+text(x+42,yy+15,line,c,18);});
      svg+=text(x+25,y+330,'JSON-RPC · ÚLTIMO MENSAJE','#bde6f7',15);const json=JSON.stringify(v.lastMessage||{state:'await initialize'},null,2).split('\n');json.slice(0,8).forEach((line,i)=>{svg+=text(x+25,y+365+i*23,short(line,Math.floor((w-50)/7)),'#a8d9ec',13);});
    }
    return svg;
  }
  function content(id,n){
    if(!n.expertVisual)return oldContent?.(id,n)??null;
    const v=n.expertVisual,{x,y,w,h}=n,rows=n.rows||[],color=n.state==='absent'?G.colors.absent:n.active?G.colors.transit:G.colors.available;
    let svg=`<g data-expert-interior="${e(v.kind)}">`;
    if(['agent-control','mcp-server'].includes(v.kind)){svg+=agenticContent(n);
    }else if(['hash-record','hash-alu','hash-anchor','hash-verifier','integrity-policy','integrity-guard','ledger-input','ledger-regular','integrity-vault','ledger-chain'].includes(v.kind)){svg+=integrityContent(n);
    }else if(v.kind==='spatial-map'||v.kind==='spatial-alu'){svg+=spatialContent(id,n);
    }else if(['ml-classification','ml-regression','ml-clustering','ml-anomaly','ml-metrics'].includes(v.kind)){svg+=mlContent(n);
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
