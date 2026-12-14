(() => {
  "use strict";
  const esc = value => String(value ?? "NULL").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const clamp = p => Math.max(0, Math.min(1, Number(p) || 0));
  const colors = Object.freeze({available:"#67e8f9",transit:"#ffc857",match:"#3ee6a0",absent:"#ff7a90",idle:"#8298aa"});
  const buildId=result=>result?.buildId??result?.leftId;
  const probeId=result=>result?.probeId??result?.rightId;
  const rows = (s, side) => s[side].blocks.flatMap(b => b.rows);
  const rowOf = (s, side, id) => rows(s,side).find(r => r.id === id);
  // These are the actual non-null Map keys used by the educational engine.
  // No invented hash function, numbered buckets, failed candidates or collisions.
  function bucketCatalog(s, timeline) {
    const keys = new Map();
    for (const e of timeline.events) if (e.type === "HASH_BUILD") {
      const key = rowOf(s,"build",e.rowIds[0])[s.build.key];
      if (!keys.has(key)) keys.set(key, {key, slot:keys.size, rowIds:[]});
      keys.get(key).rowIds.push(e.rowIds[0]);
    }
    return [...keys.values()].map(b => Object.freeze({...b, y:260+b.slot*66, id:`key:${typeof b.key}:${b.key}`, rowIds:Object.freeze(b.rowIds)}));
  }
  const semantic = (id, sourceNode, targetNode, d, eventTypes, objectType="data-row") => Object.freeze({id,sourceNode,targetNode,d,eventTypes:Object.freeze(eventTypes),objectType,direction:"forward",transportField:"rowIds"});
  function routesFor(s, timeline, index) {
    const e = timeline.events[index], catalog = bucketCatalog(s,timeline);
    const probeEvent = [...timeline.events.slice(0,index+1)].reverse().find(a=>a.type==="HASH_PROBE");
    const row = e.type==="HASH_BUILD" ? rowOf(s,"build",e.rowIds[0]) : probeEvent ? rowOf(s,"probe",probeEvent.rowIds[0]) : null;
    const key = row?.[e.type==="HASH_BUILD"?s.build.key:s.probe.key];
    const bucket = catalog.find(b=>b.key===key)||(!row?catalog[0]:null);
    const targetX=e.type==="HASH_BUILD"?978+68*Math.max(0,bucket.rowIds.indexOf(e.rowIds[0])):835;
    // Unknown/NULL keys stop at the lookup gate, never at an invented bucket.
    const y = bucket?.y ?? 524;
    const bend=Math.min(32,Math.abs(y-550)/2), sign=y>550?1:-1;
    const emitted = timeline.events.slice(0,index).filter(a=>a.type==="EMIT_ROW").length;
    const resultSlot = e.type==="EMIT_ROW" ? emitted : Math.max(0,emitted-1), resultY=734+resultSlot*21;
    return Object.freeze([
      semantic("build-input","build-table","hash-engine","M 315 310 H 345 Q 390 310 390 355 V 505 Q 390 550 435 550 H 470",["HASH_BUILD"]),
      semantic("probe-input","probe-table","hash-engine","M 315 645 H 345 Q 390 645 390 600 V 595 Q 390 550 435 550 H 470",["HASH_PROBE"]),
      semantic("hash-to-bucket","hash-engine",bucket?.id||"lookup-gate",`M 470 550 H 675 Q 715 550 715 ${550+sign*bend} V ${y-sign*bend} Q 715 ${y} ${715+bend} ${y} H ${targetX}`,["HASH_BUILD","HASH_PROBE"]),
      Object.freeze({...semantic("compare-to-results","compare-unit","results",`M 980 680 H 1000 Q 1040 680 1040 720 V ${resultY-20} Q 1040 ${resultY} 1060 ${resultY} H 1110`,["EMIT_ROW"],"result-row"),slot:resultSlot})
    ]);
  }
  function viewAt(s,timeline,index,progress=1) {
    index=Math.max(0,Math.min(timeline.events.length-1,index));
    const event=timeline.events[index], p=clamp(progress), catalog=bucketCatalog(s,timeline);
    const history=timeline.events.slice(0,index+1);
    const lastProbe=[...history].reverse().find(e=>e.type==="HASH_PROBE");
    const build=event.type==="HASH_BUILD"?rowOf(s,"build",event.rowIds[0]):null;
    const probe=event.type==="HASH_PROBE"?rowOf(s,"probe",event.rowIds[0]):event.type==="EMIT_ROW"?rowOf(s,"probe",probeId(event.result)):null;
    const key=build?build[s.build.key]:probe?.[s.probe.key];
    const bucket=catalog.find(b=>b.key===key)||null;
    const matches=event.type==="HASH_PROBE"?event.matches||event.rowIds.slice(1):event.type==="EMIT_ROW"?[buildId(event.result)]:[];
    let activeRoute=null, routeProgress=0, object=null, settled=p>=1, verdict="waiting", phase="Preparación", detail=event.label, candidate=null;
    if(build||probe&&event.type==="HASH_PROBE") {
      object={id:`${build?"build":"probe"}:${(build||probe).id}`,rowIds:[(build||probe).id],label:(build||probe).id,kind:"row"};
      if(p<.3){activeRoute=build?"build-input":"probe-input";routeProgress=p/.3;phase=build?"Build · fila en tránsito":"Probe · fila en tránsito";}
      else {activeRoute="hash-to-bucket";routeProgress=clamp((p-.3)/.52);phase=build?(p>=.82?"Build · fila almacenada":"Build · asignación por clave"):"Probe · consulta de clave";}
      settled=p>=.82;
      if(build) {verdict=settled?"received":"transit";detail=`${build.id} · ${s.build.key} = ${key}. ${settled?"La fila permanece en su bucket educativo.":"La fila sigue el canal hasta el grupo de su clave."}`;}
      else {
        if(settled){phase=matches.length?"Probe · claves coincidentes":"Probe · sin coincidencia";verdict=matches.length?"match":"no-match";const slot=Math.min(matches.length-1,Math.floor((p-.82)/.18*matches.length));candidate=matches[Math.max(0,slot)]||null;}
        else verdict="transit";
        detail=`${probe.id} · ${s.probe.key} = ${key??"NULL"}. ${settled?(matches.length?`${matches.length} coincidencia(s) declarada(s); ${candidate} conserva su posición en memoria. La emisión tiene su propio evento.`:"Sin coincidencia. No se crea ninguna fila de resultado."):(bucket?"Consulta el bucket; la unidad compara por referencia lógica. Las filas Build no se extraen.":"La clave se consulta en la compuerta; no se asigna un bucket nuevo.")}`;
      }
    } else if(event.type==="EMIT_ROW") {
      activeRoute="compare-to-results";routeProgress=clamp(p/.82);settled=p>=.82;verdict=settled?"received":"transit";
      candidate=buildId(event.result);
      object={id:`result:${buildId(event.result)}:${probeId(event.result)}`,rowIds:[...event.rowIds],label:`${buildId(event.result)}+${probeId(event.result)}`,kind:"result"};
      phase=settled?"Resultado recibido":"Emisión del par coincidente";detail=`${object.label} → Results. ${settled?"Recepción confirmada; se conservan ambos IDs.":"El par se confirma al llegar a su posición de resultado."}`;
    } else if(event.type==="SPILL_TEMP") {
      phase="Workarea · marca TEMP";verdict="warning";detail=`${event.label} El modelo marca una partición; no describe escritura, expulsión ni relectura. Las filas Build siguen visibles en la estructura conceptual.`;
    } else {
      phase=event.type==="READ_BLOCK"?"Solicitud lógica":event.type==="CACHE_HIT"?"Cache Hit · sin lectura de disco":event.type==="CACHE_MISS"?"Cache Miss conceptual":"Filas disponibles";
      detail=`${event.label} Este panel muestra el flujo lógico de Hash Join; no anima transferencias físicas de bloques.`;
    }
    const stateIndex=settled?index:Math.max(0,index-1), state=globalThis.OracleHashJoinEngine.stateAt(timeline,stateIndex);
    const buckets=catalog.map(b=>({...b,stored:b.rowIds.filter(id=>state.hashRows.includes(id))}));
    return Object.freeze({index,event,progress:p,phase,detail,activeRoute,routeProgress,object,settled,verdict,candidate,build,probe,key,bucket,matches,buckets,state,lastProbe});
  }
  function hardware(id,x,y,w,h) {
    return `<g class="hj-hardware" filter="url(#${id}-shadow)"><ellipse cx="${x+w/2}" cy="${y+h+14}" rx="${w*.63}" ry="17" fill="#010613"/><path d="M${x} ${y}l28-28h${w}l-28 28Z" fill="url(#${id}-top)" stroke="#96b5c9"/><path d="M${x+w} ${y}l28-28v${h}l-28 28Z" fill="url(#${id}-metal)" stroke="#476a84"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="url(#${id}-metal)" stroke="#9dbdd2"/><rect x="${x+8}" y="${y+9}" width="${w-16}" height="${h-18}" rx="4" fill="url(#${id}-panel)" stroke="#071324" stroke-width="3"/><rect x="${x+14}" y="${y+16}" width="${w-28}" height="${h-32}" fill="url(#${id}-pcb)"/><path d="M${x+9} ${y+24}V${y+h-10}H${x+w-10}" fill="none" stroke="#64dcf1" stroke-opacity=".55"/><path d="M${x+8} ${y+5}H${x+w-8}" stroke="#e9fcff" stroke-opacity=".8"/>${Array.from({length:Math.floor((h-20)/18)},(_,i)=>`<path d="M${x+w+6} ${y+16+i*18}l16-16" stroke="#285777" stroke-width="3"/>`).join("")}${[[x+5,y+5],[x+w-5,y+5],[x+5,y+h-5],[x+w-5,y+h-5]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2.5" fill="#b2c8d7"/><path d="M${a-1.5} ${b}h3" stroke="#183148"/>`).join("")}</g>`;
  }
  function packet(o,color) {
    const green=color===colors.match, absent=color===colors.absent;
    return `<g class="hj-packet" style="--packet-color:${color}" data-object-id="${esc(o.id)}" data-row-ids="${esc(o.rowIds.join(","))}" role="img" aria-label="${o.kind==="result"?"Resultado":"Fila"} ${esc(o.label)}"><title>${esc(o.label)}</title><path d="M-18-5L-12-12H18L12-5Z" fill="${green?"#b8ffdc":absent?"#ffb2c2":"#ffe7a6"}" stroke="${color}"/><path d="M12-5L18-12V6L12 13Z" fill="${green?"#034f45":absent?"#4f2134":"#63400f"}" stroke="${color}"/><rect x="-18" y="-5" width="30" height="18" rx="2" fill="${green?"#08795b":absent?"#843747":"#a76913"}" stroke="${color}" stroke-width="1.3"/><path d="M-14-1H7M-14 9H7" stroke="${color}" stroke-opacity=".5"/><text x="-3" y="6" text-anchor="middle" fill="#fff" font-size="${o.label.length>7?5:8}" font-weight="800">${esc(o.label)}</text></g>`;
  }
  function source(s,side,y) {
    return `<g data-hj-source="${side}" data-hj-component="${side}" role="button" tabindex="0" aria-label="Inspeccionar ${side} ${esc(s[side].name)}"><text x="45" y="${y+7}" class="hj-section">${side.toUpperCase()} TABLE</text><text x="45" y="${y+27}" class="hj-table-name">${esc(s[side].name)}</text><image href="assets/illustrations/nested-table-premium-v1.png" x="16" y="${y+4}" width="340" height="255"/><rect class="hj-source-light" x="49" y="${y+109}" width="214" height="82" rx="7" fill="#020d1a" fill-opacity=".6" stroke="#8298aa"/><text x="60" y="${y+120}" class="hj-source-column">ID · ${esc(s[side].key)}</text><g data-source-rows="${side}"></g><text x="60" y="${y+215}" class="hj-mini" data-source-page="${side}"></text></g>`;
  }
  function svgMarkup(id,s,timeline) {
    const g=globalThis.OraclePremiumGraphics;
    return `<title>Premium Hash Join · Build, Probe, buckets y resultados</title><desc>Flujo lógico educativo de filas; no es una traza física. Las filas Build permanecen visibles. Buckets por clave del Map del motor, sin función hash ni colisiones simuladas.</desc>${g.definitions(id)}<g transform="scale(1 1.385)">${g.technologyBackground(id)}</g>
      <text x="38" y="37" class="hj-eyebrow">ORACLE AI DATABASE ACADEMY / PREMIUM INTERACTIVE LAB</text><text x="38" y="80" class="hj-title">Hash Join</text><text x="40" y="106" class="hj-subtitle">Construye una vez. Consulta por clave. Conserva cada coincidencia.</text>
      <g transform="translate(810 28)"><rect width="425" height="91" rx="7" fill="#061a2e" stroke="#335b75"/><text x="16" y="23" class="hj-eyebrow">UN ÚNICO TIMELINE · INNER JOIN</text><text x="16" y="48" class="hj-condition">build.${esc(s.build.key)} = probe.${esc(s.probe.key)}</text><text x="16" y="72" class="hj-mini">NULL no coincide · duplicados conservan multiplicidad</text></g>
      ${source(s,"build",155)}${source(s,"probe",490)}
      ${hardware(id,470,340,205,240)}${hardware(id,800,180,400,330)}${hardware(id,800,590,200,120)}${hardware(id,1080,680,145,165)}
      <text x="490" y="365" class="hj-section">HASH ENGINE</text><text x="490" y="386" class="hj-mini">Asignación / consulta por clave</text><rect x="502" y="405" width="140" height="58" rx="5" fill="#031120" stroke="#476279"/><text x="572" y="429" text-anchor="middle" class="hj-mini">CLAVE ACTIVA</text><text x="572" y="451" text-anchor="middle" class="hj-key" data-key>—</text><rect x="493" y="479" width="157" height="24" rx="4" fill="#031120" stroke="#446078" data-phase-bg/><text x="572" y="495" text-anchor="middle" class="hj-verdict" data-phase-label>EN ESPERA</text>
      <text x="820" y="204" class="hj-section">HASH TABLE · MEMORIA</text><text x="820" y="224" class="hj-mini">Buckets por clave · Map educativo</text><g data-hj-buckets></g><text x="818" y="494" class="hj-mini" data-hash-count>0 filas almacenadas</text>
      <g data-hj-pipelines></g><g data-hj-reflections></g><g data-bucket-content pointer-events="none"></g><path d="M 990 510 V 575" class="hj-reference"/><text x="1003" y="574" class="hj-tiny">Referencia lógica</text>
      <g data-lookup-gate><rect x="809" y="510" width="290" height="28" rx="4" fill="#07172a" stroke="#5a738b"/><text x="821" y="528" class="hj-mini" data-gate-label>Consulta sin bucket: NULL / clave ausente</text></g>
      <text x="818" y="612" class="hj-section">COMPARE UNIT</text><text x="819" y="634" class="hj-mini">PROBE <tspan data-probe-id>—</tspan></text><text x="972" y="634" text-anchor="end" class="hj-value" data-probe-key>—</text><text x="819" y="655" class="hj-mini">BUILD <tspan data-build-id>—</tspan></text><text x="972" y="655" text-anchor="end" class="hj-value" data-build-key>—</text><rect x="817" y="686" width="165" height="16" rx="3" fill="#031120" stroke="#51677c" data-verdict-bg/><text x="899" y="697" text-anchor="middle" class="hj-verdict" data-verdict>EN ESPERA</text>
      <text x="1096" y="705" class="hj-section">RESULTS</text><g data-result-slots></g><text x="1096" y="835" class="hj-mini" data-result-count>0 filas</text>
      <g transform="translate(455 740)"><rect width="515" height="85" rx="6" fill="#041327" stroke="#235779"/><rect x="13" y="15" width="4" height="53" fill="#ffc857" data-event-led/><text x="29" y="25" class="hj-eyebrow" data-event-type></text><text x="29" y="47" class="hj-value" data-object-label>—</text><text x="29" y="68" class="hj-mini" data-event-caption>Esperando el evento</text></g>
      <text x="46" y="795" class="hj-mini">FLUJO LÓGICO · NO ES UNA TRAZA FÍSICA</text><text x="46" y="814" class="hj-mini">Sin función hash ni colisiones modeladas</text><text x="46" y="833" class="hj-mini" data-temp-note></text>
      <g transform="translate(39 875)" class="hj-legend">${[[0,colors.available,"Conductos / disponible"],[228,colors.transit,"En tránsito"],[390,colors.match,"Coincidencia / recepción"],[650,colors.absent,"Sin coincidencia"],[850,colors.idle,"Inactivo"]].map(([x,c,label])=>`<rect x="${x}" width="7" height="7" fill="${c}"/><text x="${x+15}" y="7">${label}</text>`).join("")}<text x="1190" y="7" text-anchor="end">MÉTRICAS ILUSTRATIVAS</text></g>`;
  }
  function mount(stage,s,timeline,index,progress,onComponent=()=>{}) {
    const id=`hj-${++mount.instance}`, g=globalThis.OraclePremiumGraphics, routes=routesFor(s,timeline,index);
    stage.innerHTML=`<svg class="hj-scene" viewBox="0 0 1280 900" role="img" aria-labelledby="${id}-title ${id}-desc">${svgMarkup(id,s,timeline).replace('<title>',`<title id="${id}-title">`).replace('<desc>',`<desc id="${id}-desc">`)}</svg>`;
    const svg=stage.firstElementChild, paths=new Map();
    const opts=r=>({key:r.id,bounds:{x:0,y:0,width:1280,height:900},diameter:40,material:"reinforced-glass",color:colors.transit,intensity:.6,direction:r.direction,couplings:true,state:"IDLE"});
    svg.querySelector('[data-hj-pipelines]').innerHTML=routes.map(r=>g.pipeline(id,r,false,"",opts(r))).join('');
    for(const r of routes){const path=svg.querySelector(`[data-route-path="${r.id}"]`);paths.set(r.id,path);const samples=[0,.45,1].map(p=>globalThis.OracleAnimatedDataFlow.routePoint(path,p,r.direction));svg.querySelector('[data-hj-reflections]').insertAdjacentHTML('beforeend',`<g data-route-connectors="${r.id}">${g.reflections(id,r,samples,`${id}-${r.id}`,opts(r))}</g>`);}
    // Resident cards are separate from the shared conduit; Probe compares by reference.
    const objectLayer=document.createElementNS('http://www.w3.org/2000/svg','g');objectLayer.setAttribute('data-moving-object','');svg.append(objectLayer);
    let stateKey="",objectKey="";
    const text=(selector,value)=>{svg.querySelector(selector).textContent=String(value??"—");};
    function setProgress(p){
      const v=viewAt(s,timeline,index,p), c=v.verdict==="match"||v.verdict==="received"?colors.match:v.verdict==="no-match"||v.verdict==="warning"?colors.absent:v.verdict==="waiting"?colors.idle:colors.transit;
      for(const r of routes){const group=paths.get(r.id).closest('.buffer-data-pipeline'),active=r.id===v.activeRoute,point=active?globalThis.OracleAnimatedDataFlow.routePoint(paths.get(r.id),v.routeProgress,r.direction):null;g.updatePipeline(group,{state:!active?"IDLE":v.routeProgress<=0?"REQUEST":v.routeProgress>=1?"ARRIVED":"TRANSFERRING",progress:active?v.routeProgress:0,point,intensity:active?1:.4,connectors:svg.querySelector(`[data-route-connectors="${r.id}"]`)});}
      const key=JSON.stringify([v.phase,v.candidate,v.settled,v.state.hashRows,v.state.output,v.verdict]);
      if(key!==stateKey){stateKey=key;
        text('[data-key]',v.key??(v.probe?"NULL":"—"));svg.querySelector('[data-key]').style.fill=c;text('[data-phase-label]',v.build?"HASH BUILD":v.probe?"HASH PROBE":"EN ESPERA");svg.querySelector('[data-phase-bg]').setAttribute('stroke',c);
        text('[data-probe-id]',v.probe?.id||'—');text('[data-probe-key]',v.probe?v.key??"NULL":"—");text('[data-build-id]',v.candidate||'—');text('[data-build-key]',v.candidate?rowOf(s,"build",v.candidate)[s.build.key]:'—');
        const compareColor=v.probe?c:colors.idle; text('[data-verdict]',!v.probe?'EN ESPERA':v.verdict==="match"||v.event.type==='EMIT_ROW'?'✓ COINCIDENCIA':v.verdict==="no-match"?'× SIN COINCIDENCIA':'CONSULTANDO');svg.querySelector('[data-verdict]').style.fill=compareColor;svg.querySelector('[data-verdict-bg]').setAttribute('stroke',compareColor);
        svg.querySelector('[data-hj-buckets]').innerHTML=v.buckets.map(b=>`<g data-bucket-id="${esc(b.id)}" class="hj-bucket${v.bucket?.id===b.id?' is-active':''}" role="button" tabindex="0" data-hj-component="${esc(b.id)}" aria-label="${b.stored.length?'Bucket clave '+esc(b.key)+': '+esc(b.stored.join(', ')):'Posición pendiente de Build'}"><use href="#${id}-memory-slot" x="819" y="${b.y-23}" width="365" height="50"/><rect x="842" y="${b.y-14}" width="320" height="27" rx="3" fill="#020c19" stroke="${v.bucket?.id===b.id?c:b.stored.length?colors.match:'#5b7186'}"/></g>`).join('');
        svg.querySelector('[data-bucket-content]').innerHTML=v.buckets.map(b=>`<g><text x="849" y="${b.y-23}" class="hj-bucket-label">${b.stored.length?'BUCKET · CLAVE '+esc(b.key):'PENDIENTE BUILD'}</text>${b.stored.map((rid,i)=>`<g data-resident-id="build:${esc(rid)}" transform="translate(${978+i*68} ${b.y}) scale(.9)">${packet({id:'build:'+rid,rowIds:[rid],label:rid,kind:'row'},colors.match).replace('class="hj-packet"','class="hj-resident-packet"')}</g>`).join('')}<text x="849" y="${b.y+26}" class="hj-tiny">${b.stored.length?'Residentes: '+b.stored.length:'Sin filas recibidas'}</text></g>`).join('');
        text('[data-hash-count]',`${v.state.hashRows.length} filas Build · ${v.buckets.filter(b=>b.stored.length).length} buckets por clave`);
        text('[data-result-count]',`${v.state.output.length} filas recibidas`);svg.querySelector('[data-result-slots]').innerHTML=v.state.output.map((r,i)=>`<g data-result-id="${esc(buildId(r))}:${esc(probeId(r))}"><path d="M1097 ${725+i*21}l5-5h104l-5 5Z" fill="#74cdb0"/><rect x="1097" y="${725+i*21}" width="104" height="18" rx="2" fill="#093d38" stroke="${colors.match}"/><g transform="translate(1110 ${734+i*21}) scale(.65)">${packet({id:`result:${buildId(r)}:${probeId(r)}`,rowIds:[buildId(r),probeId(r)],label:`${buildId(r)}+${probeId(r)}`,kind:"result"},colors.match).replace('class="hj-packet"','class="hj-resident-packet"')}</g><text x="1129" y="${738+i*21}" class="hj-result-pair">${esc(buildId(r))}+${esc(probeId(r))}</text></g>`).join('');
        for(const side of ['build','probe']){const active=side==='build'?v.build?.id:v.probe?.id,all=rows(s,side),n=Math.max(0,all.findIndex(r=>r.id===active)),page=Math.floor(n/4),y=side==='build'?155:490;svg.querySelector(`[data-hj-source="${side}"]`).classList.toggle('is-active',Boolean(active));svg.querySelector(`[data-source-rows="${side}"]`).innerHTML=all.slice(page*4,page*4+4).map((r,i)=>`<g data-row-id="${side}:${esc(r.id)}"><rect x="59" y="${y+128+i*16}" width="182" height="14" rx="2" fill="${r.id===active?'#34382a':'#062132'}" stroke="${r.id===active?c:'#466579'}" stroke-opacity=".75"/><text x="67" y="${y+140+i*16}" class="hj-source-row" fill="${r.id===active?c:colors.available}">${esc(r.id)}</text><text x="120" y="${y+140+i*16}" class="hj-source-row" fill="#d8eef7">${esc(r[s[side].key])}</text></g>`).join('');text(`[data-source-page="${side}"]`,`${all.length} filas · ${page*4+1}–${Math.min(all.length,page*4+4)} visibles`);}
        text('[data-event-type]',v.event.type);text('[data-object-label]',v.object?.label||v.event.blockIds.join(', '));text('[data-event-caption]',v.phase);svg.querySelector('[data-event-led]').setAttribute('fill',c);
        text('[data-temp-note]',v.state.metrics.tempPartitions?`TEMP*: ${v.state.metrics.tempPartitions} marcas ilustrativas; sin I/O animado`:'PGA conceptual · métricas ilustrativas');
        svg.querySelector('[data-lookup-gate] rect').setAttribute('stroke',v.probe&&!v.bucket?c:'#5a738b');
      }
      if(v.object){const k=v.object.id+':'+c;if(k!==objectKey){objectLayer.innerHTML=packet(v.object,c);objectKey=k;}const path=paths.get(v.activeRoute),point=globalThis.OracleAnimatedDataFlow.routePoint(path,v.routeProgress),o=objectLayer.firstElementChild;o.setAttribute('transform',`translate(${point.x} ${point.y}) rotate(${point.angle}) scale(${v.object.kind==='result'?.65:.9})`);o.style.visibility=(v.build||v.event.type==='EMIT_ROW')&&v.settled?'hidden':'visible';o.dataset.routeId=v.activeRoute;o.dataset.routeProgress=String(v.routeProgress);if(stage.scrollWidth>stage.clientWidth){stage.scrollLeft=Math.max(0,point.x/1280*svg.clientWidth-stage.clientWidth/2);stage.scrollTop=Math.max(0,point.y/900*svg.clientHeight-stage.clientHeight*.55);}}
      else{objectLayer.innerHTML='';objectKey='';}
      svg.dataset.phase=v.phase;svg.dataset.event=v.event.type;svg.dataset.verdict=v.verdict;svg.dataset.progress=String(p);return v;
    }
    stage.onclick=e=>{const c=e.target.closest('[data-hj-component]');if(c)onComponent(c.dataset.hjComponent);};
    stage.onkeydown=e=>{const c=e.target.closest('[data-hj-component]');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();onComponent(c.dataset.hjComponent);}};
    setProgress(progress);return Object.freeze({setProgress,paths});
  }
  mount.instance=0;
  function developer(s,v){return ['build','probe'].map(side=>`<section><h4>${side.toUpperCase()} · ${esc(s[side].name)}</h4><div class="hj-table-scroll"><table><thead><tr><th>Fila</th><th>${esc(s[side].key)}</th><th>Datos</th></tr></thead><tbody>${rows(s,side).map(r=>`<tr class="${v.event.rowIds.includes(r.id)?'is-active':''}"><td>${esc(r.id)}</td><td>${esc(r[s[side].key])}</td><td>${esc(Object.entries(r).filter(([k])=>!['id',s[side].key].includes(k)).map(([k,val])=>k+': '+val).join(' · '))}</td></tr>`).join('')}</tbody></table></div></section>`).join('');}
  globalThis.OraclePremiumHashJoinRenderer=Object.freeze({bucketCatalog,routesFor,viewAt,mount,developer,escape:esc});
})();
