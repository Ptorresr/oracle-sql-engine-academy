(() => {
  "use strict";

  const root = document.getElementById("bufferCacheLab");
  if (!root || !globalThis.oraclePerformanceScenarios || !globalThis.OracleBufferCacheEngine || !globalThis.OracleBufferCacheRenderer) return;

  const scenarios = globalThis.oraclePerformanceScenarios;
  const engine = globalThis.OracleBufferCacheEngine;
  const renderer = globalThis.OracleBufferCacheRenderer;
  const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const byId = (id) => document.getElementById(id);
  const reportActivity = (activity) => window.dispatchEvent(new CustomEvent("academy:performance-activity", { detail: { lab: "buffer-cache-io", activity } }));
  const rowLookup = () => scenario.tables.flatMap((table) => table.rows.map((row) => ({ ...row, table: table.name })));
  let scenario = scenarios[0];
  let timeline = null;
  let index = 0;
  let selection = { kind: "event", id: 0 };
  let sqlVisible = false;
  let timer = null;
  let playbackGeneration = 0;
  let playing = false;
  let flowProgress = 1;
  let flowMount = null;
  let pausedMotion = false;
  let waitingAdvance = false;
  const flowMotion = globalThis.OracleAnimatedDataFlow?.createMotionController((progress) => {
    flowProgress = progress;
    flowMount?.setProgress(progress);globalThis.OraclePresentationMode?.refresh("buffer-cache");
  }, {
    requestAnimationFrame: window.requestAnimationFrame?.bind(window),
    cancelAnimationFrame: window.cancelAnimationFrame?.bind(window),
    isActive: () => globalThis.OraclePlaybackLifecycle?.isActive('buffer-cache') === true,
    now: () => window.performance?.now?.() ?? Date.now()
  });

  const components = Object.freeze({
    "Datafiles / blocks": "Representan los bloques y datafiles del escenario educativo. Seleccionarlos conserva el evento activo y no afirma una ubicación física observada.",
    "Database Buffer Cache": "Representa una caché compartida conceptual. Este laboratorio usa una cola FIFO educativa, no el algoritmo interno de Oracle.",
    "SQL Execution Engine": "Representa la solicitud lógica y el acceso conceptual a filas. Las flechas no son una traza física literal."
  });
  const operators = Object.freeze({
    "logical-read": { title: "Solicitud lógica", where: "SQL Execution Engine", how: "Registra que el modelo necesita un bloque antes de decidir hit o miss.", relation: "La cláusula FROM aporta contexto de tabla; no fuerza una lectura física." },
    "cache-lookup": { title: "Búsqueda en caché", where: "Database Buffer Cache educativo", how: "Consulta el estado residente del escenario y aplica FIFO solo cuando hay miss.", relation: "No existe una cláusula SQL que fuerce hit, miss o reemplazo de caché." },
    "table-access": { title: "TABLE ACCESS conceptual", where: "Buffer Cache educativo → SQL Execution Engine", how: "Entrega las filas sintéticas asociadas al bloque solicitado.", relation: "FROM identifica la fuente lógica; el acceso físico depende de la ejecución y no está fijado por esta simulación." }
  });

  function parametersFromControls() {
    return {
      cacheMode: byId("bufferCacheState").value,
      capacityBlocks: Number(byId("bufferCapacity").value),
      accessPattern: byId("bufferPattern").value,
      requestCount: Number(byId("bufferRequestCount").value)
    };
  }

  function stop() {
    pause();
  }

  function buildTimeline() {
    timeline = engine.createTimeline(scenario, parametersFromControls());
    const parameters = timeline.parameters;
    byId("bufferCacheState").value = parameters.cacheMode;
    byId("bufferCapacity").value = String(parameters.capacityBlocks);
    byId("bufferPattern").value = parameters.accessPattern;
    byId("bufferRequestCount").value = String(parameters.requestCount);
  }

  function sqlRelation(event) {
    if (event.type === "TABLE_ACCESS") return "Relación SQL: `FROM` y, cuando existe, `WHERE` describen las fuentes y filtros lógicos. No obligan a que el acceso ocurra desde caché o datafile.";
    return "Relación SQL: la solicitud, hit, miss y política FIFO son decisiones del modelo educativo; no las obliga una cláusula SQL ni representan una traza de Oracle.";
  }

  function eventDetails(state, selectedEvent = state.current) {
    const event = selectedEvent;
    const explanation = event.explanation || {};
    const previousResidents = timeline.events[Math.max(0, index - 1)]?.cacheState?.residentBlockIds || [];
    const evicted = event.type === "CACHE_MISS" ? previousResidents.filter((blockId) => !event.cacheState.residentBlockIds.includes(blockId)) : [];
    const replacement = evicted.length ? ` Al completar la llegada, ${evicted.join(", ")} deja la caché por la regla FIFO educativa; su copia permanece en almacenamiento.` : "";
    if (selection.kind === "row") {
      const row = rowLookup().find((candidate) => candidate.id === selection.id);
      return {
        title: row ? `Fila ${row.id}` : selection.id,
        occurs: "La fila seleccionada se resalta en Developer y conserva el evento actual como contexto.",
        where: row?.table || "Fila no disponible",
        how: "Las filas aparecen cuando un TABLE ACCESS conceptual entrega el bloque correspondiente.",
        why: "Relaciona el bloque solicitado con datos sintéticos visibles.",
        data: row ? JSON.stringify(row) : "Fila no encontrada en el escenario.",
        dba: "La fila del ejemplo no representa una fila física ni una estadística observada.",
        relation: sqlRelation(event)
      };
    }
    if (selection.kind === "block") {
      const block = scenario.blockLayout.find((candidate) => candidate.blockId === selection.id);
      return {
        title: selection.id,
        occurs: "El bloque seleccionado se resalta en Developer e Internals sin cambiar el paso del timeline.",
        where: block?.table || "Bloque educativo",
        how: `El modelo consulta una cola FIFO conceptual de capacidad ${timeline.parameters.capacityBlocks}.`,
        why: "Permite comparar reutilización, hit y miss sobre una secuencia reproducible.",
        data: `Filas: ${block?.rowIds.join(", ") || "ninguna"}. Residentes ahora: ${state.cacheState?.residentBlockIds.join(", ") || "ninguno"}.`,
        dba: "La capacidad y el orden de reemplazo son parámetros educativos, no configuración real de Buffer Cache.",
        relation: sqlRelation(event)
      };
    }
    if (selection.kind === "operator") {
      const operator = operators[selection.id];
      return {
        title: operator.title,
        occurs: "El operador conceptual se resalta sin generar un evento nuevo.",
        where: operator.where,
        how: operator.how,
        why: scenario.purpose,
        data: `Evento sincronizado: ${event.type} · bloques: ${event.blockIds.join(", ") || "ninguno"}.`,
        dba: explanation.dba || "Revisar evidencia real antes de concluir sobre I/O o caché.",
        relation: operator.relation
      };
    }
    if (selection.kind === "component") {
      return {
        title: selection.id,
        occurs: "El componente seleccionado se resalta en Internals y conserva el paso activo.",
        where: selection.id,
        how: components[selection.id],
        why: "Conecta el acceso lógico, el estado de caché y las filas del escenario.",
        data: `Bloques del evento: ${event.blockIds.join(", ") || "ninguno"} · residentes: ${state.cacheState?.residentBlockIds.join(", ") || "ninguno"}.`,
        dba: explanation.dba || "Los componentes son una simplificación visual con métricas ilustrativas.",
        relation: sqlRelation(event)
      };
    }
    return {
      title: `${event.step}/${timeline.events.length} · ${event.type}`,
      occurs: event.label,
      where: explanation.where || `${event.source} → ${event.target}`,
      how: (explanation.how || "El modelo reproduce una secuencia declarada.") + replacement,
      why: explanation.why || scenario.purpose,
      data: `Bloques: ${event.blockIds.join(", ") || "ninguno"} · filas: ${event.rowIds.join(", ") || "ninguna"} · residentes: ${state.cacheState?.residentBlockIds.join(", ") || "ninguno"}.`,
      dba: explanation.dba || "Las métricas son ilustrativas.",
      relation: sqlRelation(event)
    };
  }

  function renderInspector(state, selectedEvent = state.current) {
    const details = eventDetails(state, selectedEvent);
    byId("bufferInspectorTitle").textContent = details.title;
    byId("bufferInspectorOccurs").textContent = details.occurs;
    byId("bufferInspectorWhere").textContent = details.where;
    byId("bufferInspectorHow").textContent = details.how;
    byId("bufferInspectorWhy").textContent = details.why;
    byId("bufferInspectorData").textContent = details.data;
    byId("bufferInspectorDba").textContent = details.dba;
    byId("bufferRelatedSql").textContent = `${scenario.sql}\n\n${details.relation}`;
    byId("bufferRelatedSqlPanel").hidden = !sqlVisible;
    byId("bufferRelatedSqlButton").setAttribute("aria-expanded", String(sqlVisible));
    byId("bufferRelatedSqlButton").textContent = sqlVisible ? "Ocultar SQL relacionado" : "Ver SQL relacionado";
  }

  function updateHypothesis() {
    const parameters = timeline.parameters;
    const cacheState = parameters.cacheMode === "warm" ? "El escenario inicia con bloques residentes declarados." : "El escenario inicia sin bloques residentes.";
    const pattern = parameters.accessPattern === "reused" ? "El patrón repite un bloque para demostrar reutilización en el modelo." : parameters.accessPattern === "sequential" ? "El patrón recorre bloques de forma secuencial dentro del dataset sintético." : "El patrón usa la secuencia declarada del escenario.";
    byId("bufferHypothesis").textContent = `Hipótesis educativa: capacidad ${parameters.capacityBlocks} bloque(s), ${parameters.requestCount} solicitud(es), ${cacheState} ${pattern} La cola FIFO es una regla local y no predice Buffer Cache de Oracle.`;
  }

  function render() {
    const event = timeline.events[index];
    const inTransfer = flowProgress < 1 && globalThis.OracleAnimatedDataFlow?.semanticRoute("buffer-cache", event);
    const committedIndex = inTransfer ? Math.max(0, index - 1) : index;
    const snapshot = engine.stateAt(timeline, committedIndex);
    const state = inTransfer ? { ...snapshot, current: event } : snapshot;
    byId("bufferScenarioPurpose").textContent = `¿Qué es? ${scenario.definition} ¿Cómo funciona? ${scenario.mechanism} ¿Para qué sirve? ${scenario.purpose} Developer: ${scenario.developerFocus} DBA: ${scenario.dbaFocus}`;
    byId("bufferSql").textContent = scenario.sql;
    byId("bufferDeveloperView").innerHTML = renderer.renderDeveloper(scenario, state, selection);
    byId("bufferPlanView").innerHTML = renderer.renderPlan(state, selection);
    byId("bufferInternalsView").innerHTML = renderer.renderInternals(state, selection);
    if (byId("bufferResultsView")) byId("bufferResultsView").innerHTML = renderer.renderResults(state);
    flowMount = globalThis.OracleAnimatedDataFlow?.mount(byId("bufferInternalsView").querySelector(".buffer-illustration"), { kind: "buffer-cache", events: timeline.events, index, progress: flowProgress, residentBlockIds: snapshot.cacheState?.residentBlockIds || [], selection, label: "Buffer Cache & I/O · flujo semántico", onSelect: (next) => { stop(); move(next); } }) || null;
    byId("bufferEventLabel").textContent = `${event.step}/${timeline.events.length} · ${event.type} · ${event.label}`;
    byId("bufferEventExplain").textContent = inTransfer ? `${event.explanation.what} Transferencia visual en curso; el estado del destino se confirma al llegar el bloque.` : event.explanation.what;
    byId("bufferMetrics").textContent = `Solicitudes lógicas*: ${state.metrics.logicalRequests} · hits*: ${state.metrics.cacheHits} · misses*: ${state.metrics.cacheMisses} · lecturas físicas conceptuales*: ${state.metrics.conceptualPhysicalReads} · filas entregadas*: ${state.metrics.rowsDelivered}`;
    byId("bufferPrevious").disabled = index === 0;
    byId("bufferNext").disabled = index === timeline.events.length - 1;
    byId("bufferPlay").disabled = prefersReducedMotion();
    byId("bufferEventList").innerHTML = timeline.events.map((candidate, candidateIndex) => `<button type="button" class="buffer-event${candidateIndex === index ? " is-selected" : ""}" data-buffer-event-index="${candidateIndex}" aria-current="${candidateIndex === index ? "step" : "false"}"><span>${candidate.step}</span>${candidate.type}</button>`).join("");
    renderInspector(state, event);
    updateHypothesis();
    globalThis.OraclePresentationMode?.refresh("buffer-cache");
  }

  function move(nextIndex) {
    cancelPlayback();
    index = Math.max(0, Math.min(nextIndex, timeline.events.length - 1));
    flowProgress = 1;
    selection = { kind: "event", id: index };
    render();
    if (index > 0) reportActivity("buffer-step-inspected");
  }

  function select(kind, id) {
    selection = { kind, id };
    render();
    const selectors = {
      row: ["[data-buffer-row]", "bufferRow"],
      block: ["[data-buffer-block]", "bufferBlock"],
      operator: ["[data-buffer-operator]", "bufferOperator"],
      component: ["[data-buffer-component]", "bufferComponent"]
    };
    const [selector, datasetKey] = selectors[kind] || [];
    const target = selector ? [...root.querySelectorAll(selector)].find((candidate) => candidate.dataset[datasetKey] === id) : null;
    if (target) target.focus();
  }

  function rebuild() {
    cancelPlayback();
    buildTimeline();
    index = 0;
    flowProgress = 1;
    selection = { kind: "event", id: 0 };
    sqlVisible = false;
    render();
  }

  function updatePlaybackControls() {
    byId("bufferPause").disabled = !playing;
    byId("bufferPlay").setAttribute("aria-pressed", String(playing));
  }

  function cancelPlayback() {
    cancelScheduledAdvance();
    playing = false;
    pausedMotion = false;
    waitingAdvance = false;
    flowMotion?.pause();
    updatePlaybackControls();
  }

  function pause() {
    playing = false;
    cancelScheduledAdvance();
    if (flowMotion?.playing) { flowMotion.pause(); pausedMotion = true; }
    updatePlaybackControls();
  }

  function cancelScheduledAdvance() {
    playbackGeneration += 1;
    if (timer !== null) window.clearTimeout(timer);
    timer = null;
  }

  function scheduleAdvance(delay) {
    cancelScheduledAdvance();
    const token = playbackGeneration;
    timer = window.setTimeout(() => {
      if (token !== playbackGeneration || !playing || globalThis.OraclePlaybackLifecycle?.isActive('buffer-cache') === false) return;
      timer = null;
      waitingAdvance = false;
      advancePlayback();
    }, delay);
  }

  function finishPlaybackEvent() {
    if (!playing) return;
    flowProgress = 1;
    pausedMotion = false;
    render();
    if (!playing) return;
    waitingAdvance = true;
    const delay = Math.round(1400 / (Number(byId("bufferSpeed").value) || 1));
    scheduleAdvance(delay);
  }

  function advancePlayback() {
    if (!playing) return;
    if (index >= timeline.events.length - 1) { cancelPlayback(); return; }
    index += 1;
    selection = { kind: "event", id: index };
    const event = timeline.events[index];
    const route = globalThis.OracleAnimatedDataFlow?.semanticRoute("buffer-cache", event);
    flowProgress = route ? 0 : 1;
    render();
    if (!route || prefersReducedMotion()) {
      finishPlaybackEvent();
      return;
    }
    flowMotion?.reset();
    const duration = 4200 / (Number(byId("bufferSpeed").value) || 1);
    flowMotion?.play({ durationMs: duration, onComplete: finishPlaybackEvent });
  }

  function start() {
    if (prefersReducedMotion() || playing || globalThis.OraclePlaybackLifecycle?.requestPlay('buffer-cache') !== true) return;
    playing = true;
    updatePlaybackControls();
    if (pausedMotion) {
      pausedMotion = false;
      const duration = 4200 / (Number(byId("bufferSpeed").value) || 1);
      flowMotion?.setDuration(duration);
      flowMotion?.play({ onComplete: finishPlaybackEvent });
      return;
    }
    if (waitingAdvance) {
      const delay = Math.round(1400 / (Number(byId("bufferSpeed").value) || 1));
      scheduleAdvance(delay);
      return;
    }
    cancelScheduledAdvance();
    if (index >= timeline.events.length - 1) {
      index = 0;
      flowProgress = 1;
      render();
    }
    advancePlayback();
  }

  function setSpeed(value) {
    byId("bufferSpeed").value = String(value);
    flowMotion?.setDuration(4200 / (Number(value) || 1));
    if (timer && playing) {
      scheduleAdvance(Math.round(1400 / (Number(value) || 1)));
    }
  }

  byId("bufferSettingsToggle").addEventListener("click", () => {
    byId("bufferSettings").open = true;
    byId("bufferSettings").scrollIntoView({ block: "start" });
    byId("bufferSettings").querySelector("summary").focus();
  });

  byId("bufferScenario").innerHTML = scenarios.map((candidate) => `<option value="${candidate.id}">${candidate.label}</option>`).join("");
  byId("bufferScenario").addEventListener("change", (event) => {
    scenario = scenarios.find((candidate) => candidate.id === event.target.value) || scenarios[0];
    rebuild();
  });
  ["bufferCacheState", "bufferCapacity", "bufferPattern", "bufferRequestCount"].forEach((id) => byId(id).addEventListener("change", rebuild));
  byId("bufferPrevious").addEventListener("click", () => { stop(); move(index - 1); });
  byId("bufferNext").addEventListener("click", () => { stop(); move(index + 1); });
  byId("bufferReset").addEventListener("click", () => { stop(); move(0); });
  byId("bufferPlay").addEventListener("click", start);
  byId("bufferPause").addEventListener("click", pause);
  byId("bufferSpeed").addEventListener("change", () => setSpeed(Number(byId("bufferSpeed").value)));
  byId("bufferEventList").addEventListener("click", (event) => {
    const target = event.target.closest("[data-buffer-event-index]");
    if (!target) return;
    stop();
    move(Number(target.dataset.bufferEventIndex));
  });
  root.addEventListener("click", (event) => {
    const row = event.target.closest("[data-buffer-row]");
    const block = event.target.closest("[data-buffer-block]");
    const operator = event.target.closest("[data-buffer-operator]");
    const component = event.target.closest("[data-buffer-component]");
    if (row) select("row", row.dataset.bufferRow);
    else if (block) select("block", block.dataset.bufferBlock);
    else if (operator) select("operator", operator.dataset.bufferOperator);
    else if (component) select("component", component.dataset.bufferComponent);
  });
  root.addEventListener("keydown", (event) => {
    if (!["Enter", " "].includes(event.key)) return;
    const row = event.target.closest("[data-buffer-row]");
    const operator = event.target.closest("[data-buffer-operator]");
    const component = event.target.closest("[data-buffer-component]");
    if (!row && !operator && !component) return;
    event.preventDefault();
    if (row) select("row", row.dataset.bufferRow);
    else if (operator) select("operator", operator.dataset.bufferOperator);
    else select("component", component.dataset.bufferComponent);
  });
  byId("bufferRelatedSqlButton").addEventListener("click", () => { sqlVisible = !sqlVisible; render(); });
  byId("bufferTutor").addEventListener("click", () => {
    const event = engine.stateAt(timeline, index).current;
    byId("bufferTutorOutput").textContent = `Tutor local basado en reglas · ${event.type}: ${event.explanation.what} ${event.explanation.dba}`;
  });

  if (prefersReducedMotion()) {
    byId("bufferPlay").disabled = true;
    byId("bufferPlay").title = "Reproducción automática desactivada por preferencia de movimiento reducido";
  }
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", () => { if (prefersReducedMotion()) stop(); render(); });
  buildTimeline();
  render();
  byId("bufferScenario").dataset.performanceFocus = "true";
  const getState = () => {
    const selectedEvent = timeline.events[index];
    const stateIndex = flowProgress < 1 && globalThis.OracleAnimatedDataFlow?.semanticRoute("buffer-cache", selectedEvent) ? Math.max(0, index - 1) : index;
    const state = engine.stateAt(timeline, stateIndex);
    return Object.freeze({ scenario, events: timeline.events, index, event: selectedEvent, progress: flowProgress, state, speed: Number(byId("bufferSpeed").value) || 1, playing, supportsPlayback: !prefersReducedMotion(), component: selectedEvent?.target || "Database Buffer Cache", subtitle: scenario.label });
  };
  const actions = Object.freeze({ play: start, pause: stop, previous: () => { stop(); move(index - 1); }, next: () => { stop(); move(index + 1); }, reset: () => { stop(); move(0); }, setSpeed, select: (next) => { stop(); move(next); } });
  const setVisualProgress = (progress) => {
    if (!globalThis.OracleAnimatedDataFlow?.semanticRoute("buffer-cache", timeline.events[index])) return false;
    cancelPlayback();
    flowProgress = Math.max(0, Math.min(Number(progress) || 0, 1));
    flowMotion?.setProgress(flowProgress);
    pausedMotion=flowProgress<1;
    render();
    return true;
  };
  globalThis.OracleBufferCacheLab = Object.freeze({ getTimeline: () => timeline, getState, move, rebuild, setVisualProgress, ...actions });
  globalThis.OraclePresentationMode?.register({ id: "buffer-cache", root, kind: "buffer-cache", title: "Buffer Cache & I/O", image: "assets/illustrations/buffer-cache-tech.svg", getState, actions });
})();
