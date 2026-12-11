(() => {
  "use strict";
  const esc = (value) => String(value ?? "NULL").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const clamp = (p) => Math.max(0, Math.min(1, Number(p) || 0));
  const routes = Object.freeze([
    { id: "outer-to-nested", sourceNode: "outer-table", targetNode: "nested-loops", d: "M 315 310 H 365 Q 398 310 398 277 Q 398 246 429 246 H 444 Q 475 246 475 277 V 288 Q 475 310 497 310 H 550", eventTypes: ["NESTED_OUTER_ROW"], objectType: "data-row" },
    { id: "nested-to-inner", sourceNode: "nested-loops", targetNode: "inner-table", d: "M 555 425 V 447 Q 555 475 527 475 H 440 Q 390 475 390 525 V 549 Q 390 590 349 590 H 315", eventTypes: ["INDEX_LOOKUP"], objectType: "lookup-key" },
    { id: "inner-to-compare", sourceNode: "inner-table", targetNode: "comparison-unit", d: "M 315 590 H 352 Q 415 590 415 625 H 704 Q 752 625 752 577 V 500 Q 752 450 802 450 H 850", eventTypes: ["INDEX_LOOKUP"], objectType: "data-row" },
    { id: "compare-to-results", sourceNode: "comparison-unit", targetNode: "results", d: "M 972 520 V 548 Q 972 574 998 574 H 1001 Q 1027 574 1027 590 V 596 Q 1027 620 1051 620 H 1072", eventTypes: ["EMIT_ROW"], objectType: "result-row" }
  ].map((r) => Object.freeze({ ...r, direction: "forward", transportField: "rowIds", eventTypes: Object.freeze(r.eventTypes) })));
  const routeById = (id) => routes.find((route) => route.id === id);
  const rowOf = (scenario, side, id) => scenario[side].rows.find((row) => row.id === id);
  function routesFor(timeline, index) {
    const emitted = timeline.events.slice(0,index).filter(e=>e.type==='EMIT_ROW').length;
    const slot = timeline.events[index]?.type==='EMIT_ROW' ? emitted : Math.max(0,emitted-1);
    return routes.map(r=>r.id==='compare-to-results' ? Object.freeze({...r,slot,d:r.d.replace('V 596 Q 1027 620 1051 620 H 1072',`V ${596+slot*19} Q 1027 ${620+slot*19} 1051 ${620+slot*19} H 1072`)}) : r);
  }


  // Presentation phases subdivide an existing event; they never add educational events.
  function viewAt(scenario, timeline, index, progress = 1) {
    const safeIndex = Math.max(0, Math.min(timeline.events.length - 1, index));
    const event = timeline.events[safeIndex], p = clamp(progress);
    const history = timeline.events.slice(0, safeIndex + 1);
    const outerEvent = [...history].reverse().find((e) => e.type === "NESTED_OUTER_ROW");
    const outer = outerEvent ? rowOf(scenario, "left", outerEvent.rowIds[0]) : null;
    const lookup = [...history].reverse().find((e) => e.type === "INDEX_LOOKUP" && e.rowIds[0] === outer?.id);
    const matches = (event.type === "INDEX_LOOKUP" ? event : lookup)?.rowIds.slice(1).map((id) => rowOf(scenario, "right", id)).filter(Boolean) || [];
    const iteration = history.filter((e) => e.type === "NESTED_OUTER_ROW").length;
    let phase = "Preparación", detail = event.label, activeRoute = null, routeProgress = 0, object = null, inner = null, verdict = "waiting", settled = p >= 1;
    if (event.type === "READ_BLOCK") {
      phase = "Solicitud lógica";
      detail = `${event.label} Este evento no declara una lectura física ni un Cache Miss.`;
    } else if (event.type === "TABLE_ACCESS") {
      phase = "Filas disponibles";
      detail = `${event.label} Se prepara la entrada externa del operador.`;
    } else if (event.type === "NESTED_OUTER_ROW") {
      activeRoute = "outer-to-nested"; routeProgress = clamp(p / .82); settled = p >= .82;
      phase = settled ? "Outer retenida" : p === 0 ? "Selección de fila externa" : "Fila externa en tránsito";
      detail = `Iteración ${iteration}: ${outer.id}, ${scenario.left.key} = ${outer[scenario.left.key] ?? "NULL"}. ${settled ? "El operador conserva esta fila mientras busca coincidencias internas." : "La fila sigue el conducto hasta Nested Loops."}`;
      object = { id: `left:${outer.id}`, rowIds: [outer.id], label: outer.id, kind: "row" };
    } else if (event.type === "INDEX_LOOKUP") {
      const requestEnd = matches.length ? .28 : .58;
      if (p <= requestEnd && p < 1) {
        activeRoute = "nested-to-inner"; routeProgress = clamp(p / requestEnd);
        phase = "Búsqueda interna";
        detail = `Clave ${outer[scenario.left.key] ?? "NULL"} hacia ${scenario.right.name}. ${scenario.right.indexed ? "Índice conceptual declarado por el escenario." : "Búsqueda conceptual sobre la tabla; sin índice supuesto."}`;
        object = { id: `key:${outer.id}`, rowIds: [outer.id], label: String(outer[scenario.left.key] ?? "NULL"), kind: "key" };
      } else if (matches.length) {
        const cursor = Math.min(matches.length - Number.EPSILON, (p - requestEnd) / (1 - requestEnd) * matches.length);
        const candidate = Math.min(matches.length - 1, Math.floor(cursor));
        const local = p >= 1 ? 1 : cursor - candidate;
        inner = matches[candidate]; activeRoute = "inner-to-compare"; routeProgress = clamp(local / .72);
        verdict = routeProgress >= 1 ? "match" : "comparing";
        phase = verdict === "match" ? "Claves coincidentes" : "Fila interna en tránsito";
        detail = `${inner.id}: ${scenario.right.key} = ${inner[scenario.right.key] ?? "NULL"}. ${verdict === "match" ? `Coincidencia ${candidate + 1} de ${matches.length} con ${outer.id}; la emisión tiene su propio evento.` : `Viaja a la unidad de comparación. Outer ${outer.id} permanece retenida.`}`;
        object = { id: `right:${inner.id}`, rowIds: [inner.id], label: inner.id, kind: "row" };
      } else {
        verdict = "no-match"; phase = "Sin coincidencia";
        detail = `${outer.id}, clave ${outer[scenario.left.key] ?? "NULL"}: la búsqueda no devuelve filas internas. No se emite ningún resultado para esta iteración.`;
      }
      settled = p >= 1;
    } else if (event.type === "EMIT_ROW") {
      inner = rowOf(scenario, "right", event.result.rightId); verdict = "match";
      activeRoute = "compare-to-results"; routeProgress = clamp(p / .82); settled = p >= .82;
      phase = settled ? "Resultado recibido" : "Emisión de la fila combinada";
      detail = `${event.result.leftId} + ${event.result.rightId} → Results. ${settled ? "La fila lógica se incorpora al resultado, conservando ambos IDs de origen." : "El resultado se confirma cuando el paquete llega al contenedor."}`;
      object = { id: `result:${event.result.leftId}:${event.result.rightId}`, rowIds: [...event.rowIds], label: `${event.result.leftId}+${event.result.rightId}`, kind: "result" };
    }
    const stateIndex = settled ? safeIndex : Math.max(0, safeIndex - 1);
    const state = globalThis.OracleJoinComparisonEngine.stateAt(timeline, stateIndex);
    return Object.freeze({ index: safeIndex, event, progress: p, outer, inner, matches, iteration, phase, detail, activeRoute, routeProgress, object, verdict, settled, state });
  }

  const colors = Object.freeze({ available: "#67e8f9", transit: "#ffc857", match: "#3ee6a0", absent: "#ff7a90" });
  function packet(id, object, color = colors.transit) {
    const received = color === colors.match;
    const paint = received ? { top: "#b8ffdc", front: "#08795b", side: "#034f45" } : { top: "#ffe7a6", front: "#a76913", side: "#63400f" };
    return `<g class="nl-packet" style="--packet-color:${color}" data-object-id="${esc(object.id)}" data-row-ids="${esc(object.rowIds.join(","))}" role="img" aria-label="${esc(object.kind === "result" ? "Resultado " : object.kind === "key" ? "Clave de búsqueda " : "Fila ")}${esc(object.label)}"><title>${esc(object.label)}</title><path d="M-18-5L-12-12H18L12-5Z" fill="${paint.top}" stroke="${color}"/><path d="M12-5L18-12V6L12 13Z" fill="${paint.side}" stroke="${color}"/><rect x="-18" y="-5" width="30" height="18" rx="2" fill="${paint.front}" stroke="${color}" stroke-width="1.3"/><path d="M-14-1H7M-14 9H7" stroke="${color}" stroke-opacity=".45"/><text x="-3" y="6" text-anchor="middle" fill="#f2fbff" font-size="${object.label.length > 7 ? 5 : 8}" font-weight="800">${esc(object.label)}</text></g>`;
  }
  function hardware(id, x, y, w, h) {
    return `<g class="nl-hardware" filter="url(#${id}-shadow)"><ellipse cx="${x+w/2}" cy="${y+h+13}" rx="${w*.66}" ry="18" fill="#010613" opacity=".8"/><path d="M${x} ${y}l32-32h${w}l-32 32Z" fill="url(#${id}-top)" stroke="#94b8ce"/><path d="M${x+w} ${y}l32-32v${h}l-32 32Z" fill="url(#${id}-metal)" stroke="#487c9b"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="url(#${id}-metal)" stroke="#84adc3"/><rect x="${x+8}" y="${y+8}" width="${w-16}" height="${h-16}" rx="5" fill="url(#${id}-panel)" stroke="#102333" stroke-width="3"/><rect x="${x+14}" y="${y+14}" width="${w-28}" height="${h-28}" rx="3" fill="url(#${id}-pcb)"/><path d="M${x+8} ${y+28}V${y+h-8}H${x+w-9}" fill="none" stroke="#48dfff" stroke-width="1.4"/><path d="M${x+8} ${y+5}H${x+w-8}" stroke="#e3f5ff" stroke-opacity=".7"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${x+w+8} ${y+12+i*16}l15-15" stroke="#2d6e8d" stroke-width="3"/>`).join("")}${[[x+5,y+5],[x+w-5,y+5],[x+5,y+h-5],[x+w-5,y+h-5]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2.8" fill="#b5d5e3"/><path d="M${a-1.5} ${b}h3" stroke="#152e42"/>`).join("")}</g>`;
  }
  function source(id, scenario, side, y) {
    const table = scenario[side], name = side === "left" ? "OUTER TABLE" : "INNER TABLE";
    return `<g data-source="${side}" role="button" tabindex="0" data-nl-component="${side}" aria-label="Inspeccionar ${name}: ${esc(table.name)}"><title>${esc(table.name)}, columna ${esc(table.key)}</title><text x="45" y="${y+7}" class="nl-section">${name}</text><text x="45" y="${y+27}" class="nl-table-name">${esc(table.name)}</text><image href="assets/illustrations/nested-table-premium-v1.png" x="16" y="${y+4}" width="340" height="255"/><rect class="nl-source-light" x="49" y="${y+109}" width="214" height="82" rx="7" fill="#020d1a" fill-opacity=".55" stroke="#5edcfb" stroke-opacity=".6"/><text x="60" y="${y+120}" class="nl-source-column">ID · ${esc(table.key)}</text><g data-source-rows="${side}"></g><text x="60" y="${y+215}" class="nl-mini" data-source-page="${side}"></text></g>`;
  }
  function svgMarkup(id, scenario) {
    const g = globalThis.OraclePremiumGraphics;
    return `<title>Nested Loops Join · filas, búsqueda y resultados</title><desc>Flujo lógico educativo de filas. Outer Table, Inner Table, operador Nested Loops, unidad de comparación y Results. Los tubos comparten la geometría de los paquetes; no representan transporte físico entre memorias.</desc>${g.definitions(id)}<g transform="scale(1 1.17)">${g.technologyBackground(id)}</g>
      <text x="38" y="37" class="nl-eyebrow">ORACLE AI DATABASE ACADEMY / PREMIUM INTERACTIVE LAB</text><text x="38" y="80" class="nl-title">Nested Loops Join</text><text x="40" y="106" class="nl-subtitle">Una fila externa. Una búsqueda interna. Cada coincidencia conserva su origen.</text>
      <g transform="translate(795 29)"><rect width="442" height="94" rx="8" fill="#071b30" stroke="#356581"/><text x="17" y="24" class="nl-eyebrow">CONDICIÓN JOIN · IGUALDAD</text><text x="17" y="52" class="nl-condition">outer.${esc(scenario.left.key)} = inner.${esc(scenario.right.key)}</text><text x="17" y="76" class="nl-mini">NULL no satisface esta igualdad · duplicados conservan multiplicidad</text></g>
      ${source(id, scenario, "left", 155)}${source(id, scenario, "right", 435)}
      ${hardware(id,475,225,230,200)}${hardware(id,805,300,210,220)}${hardware(id,1035,580,198,145)}
      <g data-nl-pipelines></g><g data-nl-reflections></g>
      <text x="493" y="250" class="nl-section">NESTED LOOPS</text><text x="493" y="271" class="nl-mini">Outer retenida durante la búsqueda</text><rect x="503" y="284" width="178" height="52" rx="5" fill="#02101d" stroke="#34708b"/><text x="589" y="306" text-anchor="middle" class="nl-key" data-held-outer>—</text><text x="589" y="325" text-anchor="middle" class="nl-mini" data-held-label>Esperando fila externa</text>
      <rect x="492" y="353" width="196" height="47" rx="5" fill="#071426" stroke="#27516f"/><text x="505" y="372" class="nl-mini">ITERACIÓN</text><text x="505" y="390" class="nl-value" data-iteration>0</text><path d="M652 362h19v20h-17m0-5-5 5 5 5" fill="none" stroke="#65cfe8" stroke-width="1.5"/>
      <path d="M710 306H744Q775 306 775 337H802" class="nl-reference"/><text x="757" y="290" text-anchor="middle" class="nl-mini">Referencia outer</text>
      <text x="823" y="325" class="nl-section">COMPARE UNIT</text><rect x="825" y="338" width="169" height="50" rx="5" fill="#03111e" stroke="#24516d"/><text x="838" y="355" class="nl-mini">OUTER · <tspan data-compare-outer>—</tspan></text><text x="838" y="377" class="nl-key" data-outer-key>—</text><text x="982" y="402" text-anchor="end" class="nl-mini">=</text><rect x="825" y="407" width="169" height="62" rx="5" fill="#03111e" stroke="#24516d"/><text x="838" y="425" class="nl-mini">INNER · <tspan data-compare-inner>—</tspan></text><text x="883" y="453" class="nl-key" data-inner-key>—</text><rect x="823" y="483" width="173" height="22" rx="4" fill="#082136" data-verdict-bg/><text x="909" y="498" text-anchor="middle" class="nl-verdict" data-verdict>EN ESPERA</text>
      <text x="1052" y="604" class="nl-section">RESULTS</text><text x="1215" y="604" text-anchor="end" class="nl-mini" data-result-count>0 filas</text><g data-result-slots></g>
      <text x="450" y="656" class="nl-mini">FLUJO LÓGICO DE FILAS · NO ES UNA TRAZA FÍSICA</text><text x="450" y="674" class="nl-mini">${scenario.right.indexed ? "Índice conceptual declarado por el escenario" : "Acceso interno conceptual a tabla · sin índice supuesto"}</text>
      <g transform="translate(39 733)" class="nl-legend"><rect width="7" height="7" fill="${colors.available}"/><text x="15" y="7">Disponible</text><rect x="125" width="7" height="7" fill="${colors.transit}"/><text x="140" y="7">Tránsito / comparación</text><rect x="337" width="7" height="7" fill="${colors.match}"/><text x="352" y="7">Coincidencia / resultado</text><rect x="559" width="7" height="7" fill="${colors.absent}"/><text x="574" y="7">Sin coincidencia</text><text x="1195" y="7" text-anchor="end">MÉTRICAS ILUSTRATIVAS</text></g>
      <g data-nl-objects></g>`;
  }

  function mount(stage, scenario, timeline, index, progress = 1, onComponent = () => {}) {
    const id = `nl-${++mount.instance}`;
    stage.innerHTML = `<svg class="nl-scene" viewBox="0 0 1280 760" role="group" aria-label="Arquitectura interactiva de Nested Loops Join">${svgMarkup(id, scenario)}</svg>`;
    const svg = stage.querySelector("svg"), graphics = globalThis.OraclePremiumGraphics, mountedRoutes = routesFor(timeline,index);
    const pipelineOptions = (r) => ({
      key: r.id, bounds: { x: 270, y: 180, width: 900, height: 560 }, diameter: 40,
      material: "reinforced-glass", color: r.objectType === "result-row" ? colors.match : colors.transit,
      intensity: 0.52, direction: r.direction, couplings: true, state: "IDLE"
    });
    svg.querySelector("[data-nl-pipelines]").innerHTML = mountedRoutes.map((r) => graphics.pipeline(id,r,false,"nl-pipeline",pipelineOptions(r))).join("");
    const paths = new Map(mountedRoutes.map(r=>[r.id,svg.querySelector(`[data-route-path="${r.id}"]`)]));
    svg.querySelector("[data-nl-reflections]").innerHTML = mountedRoutes.map(r=>graphics.reflections(id,r,[0,.32,.68,1].map(p=>globalThis.OracleAnimatedDataFlow.routePoint(paths.get(r.id),p,r.direction)),`${id}-${r.id}`,pipelineOptions(r))).join("");
    const text = (selector, value) => { const node=svg.querySelector(selector); if (node.textContent!==String(value)) node.textContent=value; };
    let sourceKey = "", resultKey = "", objectKey = "";
    const objectLayer=svg.querySelector("[data-nl-objects]");
    const setProgress = (p) => {
      const view=viewAt(scenario,timeline,index,p), {event,outer,inner}=view;
      svg.querySelector('[data-source="left"]').classList.toggle("is-active",event.type==="NESTED_OUTER_ROW");
      svg.querySelector('[data-source="right"]').classList.toggle("is-active",event.type==="INDEX_LOOKUP");
      text('[data-held-outer]', outer ? `${outer.id} · ${outer[scenario.left.key] ?? "NULL"}` : '—');
      text('[data-held-label]',outer ? outer.label : 'Esperando fila externa');
      text('[data-iteration]',`${view.iteration} / ${scenario.left.rows.length}`);
      text('[data-compare-outer]',outer?.id || '—');text('[data-outer-key]',outer ? outer[scenario.left.key] ?? 'NULL' : '—');
      text('[data-compare-inner]',inner?.id || (view.verdict==='no-match' ? 'ninguna fila devuelta' : 'pendiente'));
      text('[data-inner-key]',inner ? inner[scenario.right.key] ?? 'NULL' : '—');
      const verdict=view.verdict==='match'?'✓ COINCIDENCIA':view.verdict==='no-match'?'× SIN COINCIDENCIA':view.verdict==='comparing'?'RECIBIENDO FILA':'EN ESPERA';
      const color=view.verdict==='match'?colors.match:view.verdict==='no-match'?colors.absent:colors.transit;
      text('[data-verdict]',verdict);svg.querySelector('[data-verdict]').style.fill=view.verdict==='waiting'?colors.available:color;
      svg.querySelector('[data-verdict-bg]').setAttribute('stroke',view.verdict==='waiting'?'#24516d':color);
      svg.querySelector('[data-outer-key]').style.fill=color;svg.querySelector('[data-inner-key]').style.fill=color;
      const sourceState=JSON.stringify([outer?.id,inner?.id,event.type,event.rowIds,view.verdict]);
      if(sourceState!==sourceKey){
        sourceKey=sourceState;
        for(const side of ['left','right']){
          const active=side==='left'?outer:inner, rows=scenario[side].rows;
          const activeIndex=rows.findIndex(r=>r.id===active?.id), page=Math.max(0,Math.floor(activeIndex/4)), y=side==='left'?155:435;
          svg.querySelector(`[data-source-rows="${side}"]`).innerHTML=rows.slice(page*4,page*4+4).map((r,i)=>{
            const activeRow=r.id===active?.id,c=activeRow?(side==='right'&&view.verdict==='match'?colors.match:colors.transit):colors.available;
            return `<g data-row-id="${side}:${esc(r.id)}" class="nl-source-row${activeRow?' is-active':''}"><path d="M59 ${y+128+i*16}l4-4h182l-4 4Z" fill="#477189"/><rect x="59" y="${y+128+i*16}" width="182" height="14" rx="2" fill="${activeRow?'#1c3945':'#062132'}" stroke="${c}" stroke-opacity="${activeRow?'1':'.35'}"/><text x="67" y="${y+140+i*16}" fill="${c}">${esc(r.id)}</text><text x="113" y="${y+140+i*16}" class="nl-row-key" fill="${c}">${esc(r[scenario[side].key])}</text><text x="164" y="${y+140+i*16}" fill="#c4dbe9">${esc(String(r.label).slice(0,12))}</text></g>`;
          }).join('');
          text(`[data-source-page="${side}"]`,`${rows.length} filas · ${page*4+1}–${Math.min(rows.length,page*4+4)} visibles${side==='right'&&scenario.right.indexed?' · índice conceptual':''}`);
        }
      }
      for(const r of routes){
        const group=paths.get(r.id).closest('[data-route-id]'), active=r.id===view.activeRoute;
        const routeProgress=active?view.routeProgress:0;
        const state=!active?'IDLE':routeProgress<=0?'REQUEST':routeProgress<.12?'ACTIVE':routeProgress>=1?'ARRIVED':'TRANSFERRING';
        const connectors=svg.querySelector(`[data-pipeline-connectors="${r.id}"]`);
        const point=active?globalThis.OracleAnimatedDataFlow.routePoint(paths.get(r.id),routeProgress,r.direction):null;
        graphics.updatePipeline(group,{state,progress:routeProgress,point,intensity:active?1:.42,connectors});
      }
      if(view.object){
        const key=view.object.id+':'+color;
        if(key!==objectKey){objectLayer.innerHTML=packet(id,view.object,color);objectKey=key;}
        const path=paths.get(view.activeRoute), route=routes.find((candidate)=>candidate.id===view.activeRoute), point=globalThis.OracleAnimatedDataFlow.routePoint(path,view.routeProgress,route?.direction);
        const node=objectLayer.firstElementChild;node.setAttribute('transform',`translate(${point.x} ${point.y}) rotate(${point.angle}) scale(.9)`);
        node.dataset.routeId=view.activeRoute;node.dataset.routeProgress=String(view.routeProgress);
        if(stage.scrollWidth>stage.clientWidth){stage.scrollLeft=Math.max(0,point.x/1280*svg.clientWidth-stage.clientWidth/2);stage.scrollTop=Math.max(0,point.y/760*svg.clientHeight-stage.clientHeight*.58);}
      }else{objectLayer.innerHTML='';objectKey='';}
      const outputs=view.state.output, nextResultKey=JSON.stringify(outputs);
      if(nextResultKey!==resultKey){
        resultKey=nextResultKey;
        svg.querySelector('[data-result-slots]').innerHTML=outputs.map((r,i)=>`<g data-result-id="${esc(r.leftId)}:${esc(r.rightId)}"><rect x="1051" y="${615+i*19}" width="162" height="16" rx="2" fill="#0c3b3f" stroke="${colors.match}" stroke-width=".7"/><text x="1087" y="${627+i*19}" class="nl-result-row">${esc(r.leftId)} + ${esc(r.rightId)}</text><path d="M1058 ${622+i*19}l3 3 5-6" fill="none" stroke="${colors.match}"/></g>`).join('') || '<text x="1135" y="654" text-anchor="middle" class="nl-mini">Sin filas emitidas</text>';
        text('[data-result-count]',`${outputs.length} filas`);
      }
      svg.dataset.phase=view.phase;svg.dataset.event=event.type;svg.dataset.progress=String(p);svg.dataset.verdict=view.verdict;
      return view;
    };
    stage.onclick=(e)=>{const component=e.target.closest('[data-nl-component]');if(component)onComponent(component.dataset.nlComponent);};
    stage.onkeydown=(e)=>{const component=e.target.closest('[data-nl-component]');if(component&&(e.key==='Enter'||e.key===' ')){e.preventDefault();onComponent(component.dataset.nlComponent);}};
    setProgress(progress);
    return Object.freeze({ setProgress, paths });
  }
  mount.instance=0;

  function developer(scenario, view) {
    const table=(side)=>`<section><h4>${side==='left'?'Outer':'Inner'} · ${esc(scenario[side].name)}</h4><div class="nl-table-scroll"><table><thead><tr><th>Fila</th><th>${esc(scenario[side].key)}</th><th>Dato</th></tr></thead><tbody>${scenario[side].rows.map(r=>`<tr class="${(side==='left'?view.outer:view.inner)?.id===r.id?'is-active':''}"><td>${esc(r.id)}</td><td><strong>${esc(r[scenario[side].key])}</strong></td><td>${esc(r.label)}</td></tr>`).join('')}</tbody></table></div></section>`;
    return table('left')+table('right');
  }
  globalThis.OracleNestedLoopsRenderer=Object.freeze({ routes, routesFor, routeById, viewAt, mount, developer, escape:esc });
})();
