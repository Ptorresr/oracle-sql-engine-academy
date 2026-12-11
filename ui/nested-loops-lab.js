(() => {
  "use strict";
  const host = document.getElementById("comparison"), engine = globalThis.OracleJoinComparisonEngine, renderer = globalThis.OracleNestedLoopsRenderer;
  if (!host || !engine || !renderer || !globalThis.OraclePremiumGraphics || document.getElementById("nested-loops-join")) return;
  const scenarios = globalThis.oracleExecutionComparisonScenarios, esc = renderer.escape;
  const root = document.createElement("section");
  root.id = "nested-loops-join"; root.className = "nl-lab"; root.setAttribute("aria-labelledby", "nestedTitle");
  root.innerHTML = `<header class="nl-header"><div><span class="kicker">SPRINT 9.2.1 · PREMIUM ALGORITHM LAB</span><h2 id="nestedTitle">Nested Loops · una fila, una búsqueda, cada coincidencia</h2><p>Observa el flujo lógico de filas, las claves comparadas y la procedencia de cada resultado.</p></div><a href="#comparison" class="nl-comparison-link">Comparar métodos ↑</a></header>
    <div class="nl-simulator"><div class="nl-controls" role="group" aria-label="Reproducción de Nested Loops"><button class="btn primary" id="nestedPlay" type="button" aria-pressed="false">▶ Play</button><button class="btn" id="nestedPause" type="button">Ⅱ Pause</button><button class="btn" id="nestedPrevious" type="button">← Previous</button><button class="btn" id="nestedNext" type="button">Next →</button><button class="btn" id="nestedReset" type="button">↻ Reset</button><label>Velocidad<select id="nestedSpeed"><option value="1">1×</option><option value="2">2×</option><option value="4">4×</option></select></label><label class="nl-scenario-label">Escenario<select id="nestedScenario"></select></label></div>
    <figure class="nl-architecture"><div id="nestedStage" class="nl-stage" role="region" tabindex="0" aria-label="Arquitectura Nested Loops; en móvil use flechas para desplazar"></div><figcaption>Los conductos muestran flujo lógico de filas y claves. No representan transporte físico entre memorias. En móvil, desliza para explorar; Play sigue el paquete.</figcaption></figure>
    <div class="nl-live-operation"><div><span id="nestedEventType" class="nl-event-type"></span><strong id="nestedPhase"></strong></div><p id="nestedOperation" aria-live="polite"></p><div class="nl-live-metrics" id="nestedMetrics"></div></div>
    <section class="nl-timeline-section" aria-labelledby="nestedTimelineTitle"><div class="nl-section-heading"><h3 id="nestedTimelineTitle">Execution Timeline</h3><span id="nestedPosition"></span></div><div id="nestedTimeline" class="nl-timeline" aria-label="Eventos deterministas de Nested Loops"></div></section>
    <div class="nl-evidence-grid"><section class="nl-inspector" aria-labelledby="nestedInspectorHeading"><span class="kicker">EVENT INSPECTOR</span><h3 id="nestedInspectorHeading">Evento y contexto sincronizado</h3><strong id="nestedInspectorTitle"></strong><dl><div><dt>Qué ocurre</dt><dd id="nestedInspectorWhat"></dd></div><div><dt>Dónde</dt><dd id="nestedInspectorWhere"></dd></div><div><dt>Datos del evento</dt><dd id="nestedInspectorData"></dd></div><div><dt>Interpretación</dt><dd id="nestedInspectorHow"></dd></div></dl><p id="nestedComponentInfo" class="nl-component-info"></p></section>
    <section class="nl-results" aria-labelledby="nestedResultsTitle"><span class="kicker">RESULTS · PROCEDENCIA PERSISTENTE</span><h3 id="nestedResultsTitle">Filas emitidas</h3><div id="nestedResults"></div><p>La llegada confirma la incorporación al resultado. El orden de emisión es didáctico; el SQL conserva su ORDER BY.</p></section></div>
    <details class="nl-support" open><summary>Developer · SQL · Execution Plan</summary><div class="nl-support-grid"><section><h3>Developer</h3><div id="nestedDeveloper" class="nl-developer"></div></section><section><h3>SQL del escenario</h3><pre><code id="nestedSql"></code></pre><p class="nl-join-condition" id="nestedJoinCondition"></p><h3>Execution Plan · conceptual</h3><ol class="nl-plan" id="nestedPlan"></ol><p>Este esquema no es un plan estimado ni observado de Oracle. Las comparaciones y lecturas son ilustrativas.</p></section></div></details>
    <details class="nl-support"><summary>Qué es · cómo funciona · propósito · perspectiva DBA</summary><p>Nested Loops mantiene una fila externa y solicita las coincidencias de la entrada interna; repite la búsqueda para cada fila externa. Permite estudiar selectividad, multiplicidad y acceso interno.</p><p id="nestedPurpose"></p><p id="nestedLimits"></p><p>Developer: sigue IDs, claves y pares de salida. DBA: revisa cardinalidades, selectividad, Starts y acceso real con estadísticas de ejecución; este laboratorio no predice el plan del optimizador. Ningún método JOIN es universalmente mejor.</p><p>Los tres casos seleccionables son Retail (clientes/pedidos), Finanzas (conciliación con referencias repetidas) y Data Warehouse (dimensión/hechos y NULL). Cada uno conserva el SQL y resultados de su motor existente.</p><label class="nl-check">Chequeo: si una fila externa tiene dos coincidencias, ¿cuántas filas emite este INNER JOIN?<select id="nestedCheck"><option value="">Selecciona</option><option value="1">Una</option><option value="2">Dos</option><option value="0">Ninguna</option></select></label><p id="nestedCheckResult" aria-live="polite"></p></details></div>`;
  host.append(root);
  const launch = document.createElement("a"); launch.href = "#nested-loops-join"; launch.className = "btn primary nl-launch"; launch.textContent = "Abrir Premium Nested Loops →";
  host.querySelector("p").after(launch);
  const byId = (id) => document.getElementById(id), reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let scenario = scenarios[0], timeline = engine.createTimeline(scenario, "nested"), index = 0, progress = 1, playing = false, mount = null, speed = 1, textKey = "";
  const duration = (event) => event.type === "NESTED_OUTER_ROW" ? 3400 : event.type === "INDEX_LOOKUP" ? 3300 + Math.max(0,event.rowIds.length-1)*1600 : event.type === "EMIT_ROW" ? 3400 : 650;
  const motion = globalThis.OracleAnimatedDataFlow.createMotionController((p) => {
    progress = p;
    const view = mount?.setProgress(p);
    if (view) syncViews(view);globalThis.OraclePresentationMode?.refresh("nested-loops");
  }, {isActive:()=>globalThis.OraclePlaybackLifecycle?.isActive('nested-loops')===true});
  function controls() {
    byId("nestedPlay").disabled = reduced.matches;
    byId("nestedPlay").setAttribute("aria-pressed", String(playing));
    byId("nestedPlay").textContent = !playing && progress < 1 ? "▶ Resume" : "▶ Play";
    byId("nestedPlay").title = reduced.matches ? "Reproducción automática desactivada por movimiento reducido" : "Reproducir el timeline";
    byId("nestedPause").disabled = !playing;
    byId("nestedPrevious").disabled = index === 0;
    byId("nestedNext").disabled = index === timeline.events.length-1;
  }
  function syncViews(view) {
    const key = JSON.stringify([view.event.step,view.phase,view.inner?.id,view.settled,view.verdict]);
    if(key===textKey)return;
    textKey=key;
    byId("nestedEventType").textContent = view.event.type;
    byId("nestedPhase").textContent = view.phase;
    byId("nestedOperation").textContent = view.detail;
    const m=view.state.metrics;
    byId("nestedMetrics").textContent = `Outer ${view.outer?.id || "—"} · Inner ${view.inner?.id || "—"} · Iteración ${view.iteration}/${scenario.left.rows.length} · Salida ${view.state.output.length} · Comparaciones*: ${m.comparisons} · Lecturas lógicas*: ${m.logicalReads} · *ilustrativas`;
    byId("nestedInspectorTitle").textContent = `${view.event.step}/${timeline.events.length} · ${view.event.type}`;
    byId("nestedInspectorWhat").textContent = view.event.label;
    byId("nestedInspectorWhere").textContent = `${view.event.source} → ${view.event.target}`;
    byId("nestedInspectorData").textContent = `Filas: ${view.event.rowIds.join(", ") || "ninguna"} · bloques: ${view.event.blockIds.join(", ") || "ninguno"}`;
    byId("nestedInspectorHow").textContent = `${view.event.explanation} ${view.detail}`;
    byId("nestedPosition").textContent = `Evento ${index+1} / ${timeline.events.length} · un único estado`;
    byId("nestedDeveloper").innerHTML = renderer.developer(scenario,view);
    const output=view.state.output;
    byId("nestedResults").innerHTML = output.length ? `<div class="nl-table-scroll"><table><thead><tr><th>Outer</th><th>Inner</th><th>Clave JOIN</th></tr></thead><tbody>${output.map(r=>`<tr data-result-pair="${esc(r.leftId)}:${esc(r.rightId)}"><td>${esc(r.leftId)}</td><td>${esc(r.rightId)}</td><td>${esc(scenario.left.rows.find(a=>a.id===r.leftId)[scenario.left.key])}</td></tr>`).join("")}</tbody></table></div>` : '<p class="nl-empty">Ninguna fila emitida todavía.</p>';
    const planActive=view.event.type==='READ_BLOCK'||view.event.type==='TABLE_ACCESS'?'outer':view.event.type==='NESTED_OUTER_ROW'?'nested':view.event.type==='INDEX_LOOKUP'?'inner':'emit';
    byId("nestedPlan").innerHTML = [['outer',`TABLE ACCESS · ${scenario.left.name}`],['nested','NESTED LOOPS · fila externa retenida'],['inner',scenario.right.indexed?`Índice conceptual · ${scenario.right.name}`:`Búsqueda conceptual en tabla · ${scenario.right.name}`],['emit','Emisión de fila lógica']].map(([kind,label])=>`<li class="${kind===planActive?'is-active':''}">${esc(label)}</li>`).join('');
    controls();
  }
  function componentInfo(side) {
    const table = scenario[side];
    byId("nestedComponentInfo").textContent=`${side==='left'?'Outer':'Inner'} Table · ${table.name}: ${table.rows.length} filas; clave ${table.key}. ${side==='right'?(table.indexed?'El escenario declara un índice conceptual; no garantiza un acceso real de Oracle.':'El escenario no supone índice.'): 'La fila externa se conserva durante la búsqueda interna.'}`;
  }
  function render() {
    textKey="";
    mount=renderer.mount(byId("nestedStage"),scenario,timeline,index,progress,componentInfo);
    byId("nestedTimeline").innerHTML=timeline.events.map((e,i)=>`<button type="button" data-nested-event="${i}" aria-current="${i===index?'step':'false'}" title="${esc(e.label)}"><span>${e.step}</span>${e.type}</button>`).join('');
    syncViews(renderer.viewAt(scenario,timeline,index,progress));
    controls();
  }
  function pause(){playing=false;motion.pause();controls();}
  function complete(){if(!playing)return;progress=1;syncViews(mount.setProgress(1));if(playing){if(index===timeline.events.length-1){playing=false;controls();}else begin(index+1);}}
  function begin(next){index=next;progress=0;render();motion.play({progress:0,durationMs:duration(timeline.events[index])/speed,onComplete:complete});}
  function play(){
    if(reduced.matches||playing||globalThis.OraclePlaybackLifecycle?.requestPlay('nested-loops')!==true)return;
    playing=true;
    if(progress<1){motion.play({progress,durationMs:duration(timeline.events[index])/speed,onComplete:complete});controls();return;}
    if(index===timeline.events.length-1){index=0;progress=1;}
    begin(Math.min(index+1,timeline.events.length-1));
  }
  function select(next){pause();index=Math.max(0,Math.min(timeline.events.length-1,Math.trunc(Number(next)||0)));progress=1;render();}
  function reset(){pause();index=0;progress=1;byId('nestedComponentInfo').textContent='';render();}
  function setSpeed(value){speed=[1,2,4].includes(Number(value))?Number(value):1;byId('nestedSpeed').value=String(speed);motion.setDuration(duration(timeline.events[index])/speed);}
  function setVisualProgress(value){pause();progress=Math.max(0,Math.min(1,Number(value)||0));syncViews(mount.setProgress(progress));controls();}
  function setScenario(id){pause();scenario=scenarios.find(s=>s.id===id)||scenarios[0];timeline=engine.createTimeline(scenario,'nested');byId('nestedScenario').value=scenario.id;byId('nestedSql').textContent=scenario.sql;byId('nestedJoinCondition').textContent=`JOIN: outer.${scenario.left.key} = inner.${scenario.right.key}`;byId('nestedPurpose').textContent=`${scenario.question} ${scenario.purpose} ${scenario.performance}`;byId('nestedLimits').textContent=`El motor agrupa la búsqueda en un evento INDEX_LOOKUP que identifica la fila externa y sus coincidencias. No enumera cada comparación fallida. ${scenario.right.indexed?'El índice es una hipótesis declarada.':'El nombre del evento se conserva por contrato; aquí representa búsqueda en tabla, sin índice.'} La escena no añade eventos ni candidatos.`;reset();}
  byId('nestedScenario').innerHTML=scenarios.map(s=>`<option value="${esc(s.id)}">${esc(s.label)}</option>`).join('');
  byId('nestedScenario').addEventListener('change',e=>setScenario(e.target.value));
  byId('nestedPlay').addEventListener('click',play);byId('nestedPause').addEventListener('click',pause);
  byId('nestedPrevious').addEventListener('click',()=>select(index-1));byId('nestedNext').addEventListener('click',()=>select(index+1));byId('nestedReset').addEventListener('click',reset);
  byId('nestedSpeed').addEventListener('change',e=>setSpeed(e.target.value));
  byId('nestedTimeline').addEventListener('click',e=>{const button=e.target.closest('[data-nested-event]');if(button)select(Number(button.dataset.nestedEvent));});
  byId('nestedCheck').addEventListener('change',e=>{byId('nestedCheckResult').textContent=e.target.value==='2'?'Correcto: cada coincidencia emite un par, conservando la misma fila externa.':e.target.value?'Revisa la relación 1:N: se emite una fila por coincidencia.':'';});
  reduced.addEventListener('change',()=>{if(reduced.matches){pause();render();}else controls();});
  setScenario(scenario.id);
  globalThis.OracleNestedLoopsLab=Object.freeze({getTimeline:()=>timeline,getState:()=>({events:timeline.events,index,event:timeline.events[index],progress,speed,playing,scenario,state:renderer.viewAt(scenario,timeline,index,progress).state,view:renderer.viewAt(scenario,timeline,index,progress)}),play,pause,previous:()=>select(index-1),next:()=>select(index+1),reset,select,setSpeed,setScenario,setVisualProgress});
  window.dispatchEvent(new CustomEvent('academy:nested-loops-ready'));
})();
