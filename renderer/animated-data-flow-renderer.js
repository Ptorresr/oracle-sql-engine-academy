(() => {
  "use strict";

  const EVENT_CONTRACT = Object.freeze(["step", "type", "source", "target", "rowIds", "blockIds", "label", "illustrativeMetrics"]);
  let overlaySequence = 0;
  const anchors = Object.freeze({
    hash: Object.freeze({
      datafile: [12, 54], buffer: [31, 54], engine: [51, 54], workarea: [73, 54], temp: [72, 84], result: [90, 54],
      components: Object.freeze(["Datafiles / blocks", "Database Buffer Cache", "SQL Execution Engine", "PGA Hash Workarea", "TEMP"])
    }),
    "buffer-cache": Object.freeze({
      datafile: [16, 56], buffer: [50, 46], engine: [82, 55],
      components: Object.freeze(["Datafiles / blocks", "Database Buffer Cache", "SQL Execution Engine"])
    }),
    "workarea-temp": Object.freeze({
      sql: [14, 55], workarea: [47, 43], temp: [50, 78], results: [84, 55],
      components: Object.freeze(["SQL Operation", "PGA / Work Area", "TEMP", "Results"])
    }),
    "optimizer-cardinality": Object.freeze({
      statistics: [14, 55], estimator: [38, 45], alternative: [63, 55], results: [86, 55],
      components: Object.freeze(["Statistics & Predicate Inputs", "Cardinality Estimator", "Access / JOIN Alternative", "Logical Result Set"])
    }),
    "performance-what-if": Object.freeze({
      inputs: [12, 48], cache: [39, 42], workarea: [62, 42], temp: [62, 77], results: [88, 48],
      components: Object.freeze(["Entradas declaradas", "Buffer Cache", "PGA / Work Area", "TEMP condicional", "Resultado lógico"])
    }),
    comparison: Object.freeze({
      left: [16, 42], right: [16, 68], join: [51, 52], workarea: [68, 76], result: [88, 52],
      components: Object.freeze(["Entrada izquierda", "Entrada derecha", "Operador seleccionado", "Workarea", "Resultado lógico"])
    }),
    intelligence: Object.freeze({
      sql: [14, 62], plan: [36, 42], operator: [55, 42], statistics: [73, 42], analysis: [72, 70], inspector: [89, 52],
      components: Object.freeze(["SQL", "Plan de ejecución", "Operadores", "Estadísticas", "Análisis", "Event Inspector"])
    }),
    "ai-internals": Object.freeze({
      query: [14, 58], application: [33, 58], database: [55, 40], vector: [72, 38], context: [70, 66], result: [89, 56],
      components: Object.freeze(["Consulta", "Aplicación", "Oracle AI Database", "Vector Search", "Contexto", "Resultado"])
    }),
    architecture: Object.freeze({
      user: [12, 54], app: [28, 41], api: [40, 54], security: [40, 76], database: [58, 40], capability: [73, 34],
      workflow: [50, 59], external: [73, 70], operations: [86, 40], audit: [85, 76],
      components: Object.freeze(["Origen", "Aplicación", "Seguridad", "Base de datos", "Capacidad", "Procesamiento", "Servicios externos", "Operaciones"])
    })
  });

  const aliases = Object.freeze({
    hash: Object.freeze({
      datafile: ["datafile", "storage", "datafiles", "block"], buffer: ["buffer cache", "sga"], engine: ["sql execution engine", "table access", "hash join"],
      workarea: ["pga", "workarea", "hash probe", "hash build"], temp: ["temp"], result: ["resultado"]
    }),
    "buffer-cache": Object.freeze({
      datafile: ["datafile", "datafiles", "block", "bloque"], buffer: ["buffer cache", "sga", "cache"], engine: ["sql execution engine", "table access", "sql engine"]
    }),
    "workarea-temp": Object.freeze({
      sql: ["sql operation", "hash join", "sort"], workarea: ["pga", "work area", "workarea", "workarea allocate", "workarea process", "workarea complete"],
      temp: ["temp", "temp write", "temp read"], results: ["results", "result", "workarea complete"]
    }),
    "optimizer-cardinality": Object.freeze({
      statistics: ["statistics", "statistic", "predicate", "selectivity", "selectividad"], estimator: ["cardinality", "estimator", "estimate", "estimación"],
      alternative: ["access", "join", "alternative", "index", "scan", "acceso"], results: ["logical result", "results", "result", "resultado", "emit"]
    }),
    "performance-what-if": Object.freeze({
      inputs: ["statistics", "predicate", "selectivity", "cardinality", "estimator", "access", "alternative", "sql execution engine"],
      cache: ["buffer cache", "cache", "datafile", "block", "table access"],
      workarea: ["pga", "work area", "workarea", "sort", "hash join"],
      temp: ["temp"], results: ["results", "result", "resultado", "emit", "logical result"]
    }),
    comparison: Object.freeze({
      left: ["left", "entrada izquierda", "comparación a", "customers", "clientes", "source"], right: ["right", "entrada derecha", "comparación b", "orders", "pedidos", "target"], join: ["hash", "nested", "merge", "join", "loops", "sql execution engine", "operador seleccionado"],
      workarea: ["workarea", "sort"], result: ["resultado", "resultado lógico"]
    }),
    intelligence: Object.freeze({
      sql: ["sql", "query"], plan: ["plan", "execution plan"], operator: ["operator", "table access", "join", "scan", "sort"],
      statistics: ["statistics", "e-rows", "a-rows", "starts", "buffers", "reads", "a-time"], analysis: ["analysis", "insight", "what if"], inspector: ["inspector", "tutor"]
    }),
    "ai-internals": Object.freeze({
      query: ["query", "pregunta", "usuario", "prompt"], application: ["application", "aplicación", "policy", "política"], database: ["database", "base de datos", "sql", "storage"],
      vector: ["vector", "embedding", "distance", "ranking", "index"], context: ["context", "contexto", "chunk", "retriev"], result: ["result", "resultado", "response", "respuesta"]
    }),
    architecture: Object.freeze({
      user: ["user", "cliente", "analista", "operador", "origen"], app: ["web", "app", "portal", "aplicación"], api: ["api"], security: ["auth", "iam", "vault", "security", "seguridad"],
      database: ["database", "db", "oracle", "autonomous"], capability: ["vector", "capability", "search"], workflow: ["agent", "rag", "tool", "orchestrator", "procesamiento"],
      external: ["embed", "genai", "external", "llm", "model", "servicio externo"], operations: ["log", "audit", "monitor", "observability", "operaciones"]
    })
  });

  const semanticRoutes = Object.freeze({
    "buffer-cache": Object.freeze([
      Object.freeze({
        id: "datafile-to-buffer-cache",
        sourceNode: "datafiles",
        targetNode: "buffer-cache",
        d: "M 240 340 H 330 Q 375 340 375 295 V 280 Q 375 235 420 235 H 455 Q 500 235 500 280 V 345 Q 500 390 545 390 H 640 C 692 390 692 260 744 260 H 780",
        direction: "forward",
        eventTypes: Object.freeze(["CACHE_MISS"]),
        objectType: "data-block",
        transportField: "blockIds"
      })
    ])
  });

  const escape = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  const clamp = (value, min, max) => Math.max(min, Math.min(Number(value) || 0, max));
  const text = (value) => String(value ?? "").toLowerCase();

  function resolveAnchor(kind, value) {
    const config = anchors[kind];
    const map = aliases[kind];
    if (!config || !map) return null;
    const candidate = text(value);
    const match = Object.entries(map).find(([, terms]) => terms.some((term) => candidate.includes(term)));
    return match ? config[match[0]] : null;
  }

  function pathFor(start, end) {
    const bend = Math.max(8, Math.abs(end[0] - start[0]) * 0.38);
    const direction = end[0] >= start[0] ? 1 : -1;
    return `M ${start[0]} ${start[1]} C ${start[0] + bend * direction} ${start[1]}, ${end[0] - bend * direction} ${end[1]}, ${end[0]} ${end[1]}`;
  }

  function eventRoute(kind, event) {
    if (!event) return null;
    const start = resolveAnchor(kind, event.source);
    const end = resolveAnchor(kind, event.target);
    return start && end ? { start, end, path: pathFor(start, end) } : null;
  }

  function componentEventIndex(kind, events, component) {
    const componentText = text(component);
    const match = Object.entries(aliases[kind] || {}).find(([, terms]) => terms.some((term) => componentText.includes(term) || term.includes(componentText)));
    const terms = match ? match[1] : [componentText];
    return events.findIndex((event) => terms.some((term) => `${event.source} ${event.target} ${event.label}`.toLowerCase().includes(term)));
  }

  function createOverlay(figure, kind, label) {
    const image = figure.querySelector("img");
    if (!image && kind !== "buffer-cache") return null;
    let stage = figure.querySelector(".animated-flow-stage");
    if (!stage) {
      stage = document.createElement("div");
      stage.className = "animated-flow-stage";
      if (image) { image.parentNode.insertBefore(stage, image); stage.append(image); }
      else figure.prepend(stage);
    }
    let overlay = stage.querySelector(".animated-flow-overlay");
    if (!overlay) {
      overlay = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      overlay.classList.add("animated-flow-overlay");
      overlay.setAttribute("viewBox", "0 0 100 100");
      overlay.setAttribute("preserveAspectRatio", "xMidYMid slice");
      overlay.setAttribute("role", "img");
      stage.append(overlay);
    }
    if (!overlay.dataset.flowInstanceId) overlay.dataset.flowInstanceId = `animated-flow-${++overlaySequence}`;
    overlay.setAttribute("viewBox", kind === "buffer-cache" ? "0 0 1280 650" : "0 0 100 100");
    overlay.setAttribute("preserveAspectRatio", "xMidYMid meet");
    let componentNav = figure.querySelector(".animated-flow-components");
    if (!componentNav) {
      componentNav = document.createElement("div");
      componentNav.className = "animated-flow-components";
      componentNav.setAttribute("role", "group");
      const caption = figure.querySelector("figcaption");
      figure.insertBefore(componentNav, caption || null);
    }
    let status = figure.querySelector(".animated-flow-status");
    if (!status) {
      status = document.createElement("p");
      status.className = "animated-flow-status";
      status.setAttribute("aria-live", "polite");
      const caption = figure.querySelector("figcaption");
      figure.insertBefore(status, caption || null);
    }
    return { stage, overlay, componentNav, status, label };
  }

  function semanticRoute(kind, event) {
    if (!event) return null;
    const route = (semanticRoutes[kind] || []).find((candidate) => candidate.eventTypes.includes(event.type));
    if (!route) return null;
    if (kind !== "buffer-cache") return route;
    const slot = Math.max(0, Math.min(3, event.cacheState?.residentBlockIds?.indexOf(event.blockIds?.[0]) ?? 0));
    const y = 260 + slot * 56;
    return Object.freeze({ ...route, slot, d: route.d.replace("C 692 390 692 260 744 260 H 780", `C 692 390 692 ${y} 744 ${y} H 780`) });
  }

  function routePoint(path, progress, direction = "forward") {
    const length = path.getTotalLength(), reverse = direction === "reverse";
    const distance = length * (reverse ? 1 - clamp(progress, 0, 1) : clamp(progress, 0, 1));
    const point = path.getPointAtLength(distance);
    const before = path.getPointAtLength(Math.max(0, distance - 0.5));
    const after = path.getPointAtLength(Math.min(length, distance + 0.5));
    const angle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI + (reverse ? 180 : 0);
    return { x: point.x, y: point.y, angle, length };
  }

  function drawSemanticBufferCache(figure, events, index, options = {}) {
    const scene = globalThis.OracleBufferCacheScene;
    const surface = createOverlay(figure, "buffer-cache", options.label || "Buffer Cache & I/O");
    if (!surface || !scene) return null;
    const event = events?.[clamp(index, 0, Math.max(0, events.length - 1))];
    const route = semanticRoute("buffer-cache", event);
    const blockId = event?.blockIds?.[0] || "";
    const residents = options.residentBlockIds || event?.cacheState?.residentBlockIds || [];
    const capacity = event?.cacheState?.capacityBlocks || 3;
    surface.stage.setAttribute("tabindex", "0");
    surface.stage.setAttribute("role", "region");
    surface.stage.setAttribute("aria-label", "Arquitectura de Buffer Cache. En móvil, use las flechas para desplazar. Play sigue el bloque activo.");
    const followBlock = (x) => {
      if (surface.stage.clientWidth < surface.overlay.clientWidth) {
        surface.stage.scrollLeft = Math.max(0, x / 1280 * surface.overlay.clientWidth - surface.stage.clientWidth / 2);
      }
    };
    const id = surface.overlay.dataset.flowInstanceId;
    const activeSlot = event?.cacheState?.residentBlockIds?.indexOf(blockId) ?? -1;
    const catalogIds = (globalThis.oraclePerformanceScenarios || []).flatMap((scenario) => scenario.blockLayout.map((block) => block.blockId));
    const palette = scene.createBlockPalette([...catalogIds, ...events.flatMap((candidate) => candidate.blockIds || []), ...residents]);
    const reducedMotion = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches || false;
    surface.overlay.setAttribute("role", "group");
    surface.overlay.setAttribute("aria-label", `Arquitectura interactiva de Buffer Cache. ${event?.type || ""}. Bloque ${blockId}.`);
    surface.overlay.innerHTML = `<title>Buffer Cache · recorrido educativo del bloque</title><desc>Datafile metálico, tubo transparente y memoria compartida. Cada bloque conserva su color e identidad. El giro ilustrativo de los discos sigue la lectura y se detiene con Pause; no representa RPM observadas. Seleccione un componente para inspeccionarlo.</desc>${scene.definitions(id, palette)}${scene.scene(id, event, residents, capacity, options.selection, events[Math.max(0, index - 1)]?.cacheState?.residentBlockIds || [], palette)}`;
    // The route itself is the only geometry source for all tube layers and block positions.
    const visibleRoute = route || semanticRoute("buffer-cache", { type: "CACHE_MISS", blockIds: [blockId], cacheState: event?.cacheState });
    surface.overlay.querySelector("[data-pipelines]").innerHTML = scene.pipeline(id, visibleRoute, false, "", {
      diameter: 40, material: "reinforced-glass", color: "#ffc857", intensity: route ? 0.72 : 0.48,
      direction: visibleRoute.direction, state: "IDLE"
    });
    const path = surface.overlay.querySelector("[data-route-path]");
    // Structural glass couplings use the same sampled centerline as the data cube.
    const connectorRoot = surface.overlay.querySelector("[data-pipeline-reflections]");
    connectorRoot.innerHTML = scene.reflections(id, visibleRoute, [0, .32, .62, 1].map((p) => routePoint(path, p, visibleRoute.direction)), id, {
      color: "#ffc857", intensity: route ? 0.72 : 0.48, direction: visibleRoute.direction, couplings: true
    });
    const pipelineGroup = surface.overlay.querySelector(".buffer-data-pipeline");
    const residentLayer = surface.overlay.querySelector("[data-resident-blocks]");
    const memory = route ? residents.filter((resident) => resident !== blockId) : residents;
    residentLayer.innerHTML = memory.map((resident) => {
      const slot = residents.indexOf(resident);
      return `${scene.dataBlock(id, resident, resident === blockId ? "is-selected" : "", `transform="translate(780 ${scene.slotY(slot)})"`, palette)}<text x="815" y="${scene.slotY(slot) + 5}" style="fill:${palette[resident].edge}" class="buffer-resident-label">${escape(resident)}</text>`;
    }).join("");
    const objectLayer = surface.overlay.querySelector("[data-traveling-block]");
    if (route) objectLayer.innerHTML = scene.dataBlock(id, blockId, "animated-flow-object", 'data-object-type="data-block"', palette);
    else if (event?.type === "READ_BLOCK" && !residents.includes(blockId)) objectLayer.innerHTML = scene.dataBlock(id, blockId, "buffer-source-block", 'transform="translate(240 340)"', palette);
    if (event?.type === "CACHE_HIT" && activeSlot >= 0) {
      surface.overlay.querySelector(`[data-memory-slot="${activeSlot}"]`).classList.add("is-hit");
    }
    surface.componentNav.hidden = true;
    surface.status.removeAttribute("aria-live");
    const rotors = [...surface.overlay.querySelectorAll("[data-disk-rotor]")];
    const setProgress = (value) => {
      const progress = clamp(value, 0, 1);
      figure.dataset.animatedFlowProgress = String(progress);
      const diskAngle = scene.diskRotation(events, index, progress, reducedMotion);
      rotors.forEach((rotor, disk) => rotor.setAttribute("transform", `rotate(${diskAngle + (reducedMotion ? 0 : disk * 37)})`));
      surface.overlay.querySelector(".buffer-disk-spin").dataset.diskAngle = String(diskAngle);
      surface.status.textContent = `${event?.step || 0} · ${event?.type || ""} · ${blockId}${route ? ` · ${Math.round(progress * 100)} %` : ""}. ${event?.explanation?.what || ""}`;
      if (!route) {
        scene.updatePipeline(pipelineGroup, { state: "IDLE", progress: 0, intensity: 0.48, connectors: connectorRoot });
        followBlock(event?.type === "READ_BLOCK" ? 240 : 900); return null;
      }
      const state = progress <= 0 ? "REQUEST" : progress < 0.12 ? "ACTIVE" : progress < 1 ? "TRANSFERRING" : "ARRIVED";
      const point = routePoint(path, progress, visibleRoute.direction);
      scene.updatePipeline(pipelineGroup, { state, progress, point, intensity: 0.95, connectors: connectorRoot });
      followBlock(point.x);
      const object = objectLayer.querySelector(".animated-flow-object");
      object.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${point.angle})`);
      object.classList.toggle("is-delivered", progress >= 1);
      surface.overlay.querySelector("[data-storage-aura]").style.opacity = String(progress < 1 ? .8 : .25);
      surface.overlay.querySelector("[data-cache-led] rect").setAttribute("fill", progress >= 1 ? "#59e4b6" : "#f08072");
      surface.overlay.querySelector(".buffer-cache-rim").style.stroke = progress >= 1 ? "#59e4b6" : "#4fd7eb";
      surface.overlay.querySelector("[data-transfer-phase]").textContent = progress === 0 ? "Bloque identificado en Datafile" : progress < .14 ? "Salida del almacenamiento" : progress < .9 ? "En tránsito por el tubo" : progress < 1 ? "Entrada en la celda de memoria" : `Recibido en celda 0${route.slot + 1}`;
      surface.overlay.querySelector("[data-cache-label]").textContent = `${progress >= 1 ? event.cacheState.residentBlockIds.length : residents.length} / ${capacity} celdas · FIFO educativo`;
      const slot = surface.overlay.querySelector(`[data-memory-slot="${route.slot}"]`);
      slot?.classList.toggle("is-receiving", progress > .9);
      slot?.classList.toggle("is-occupied", progress >= 1 || Boolean(residents[route.slot]));
      let label = surface.overlay.querySelector("[data-arrived-label]");
      if (progress >= 1 && !label) {
        residentLayer.insertAdjacentHTML("beforeend", `<text data-arrived-label style="fill:${palette[blockId].edge}" x="815" y="${scene.slotY(route.slot) + 5}" class="buffer-resident-label">${escape(blockId)}</text>`);
      } else if (progress < 1) label?.remove();
      return point;
    };
    figure.dataset.animatedFlow = "buffer-cache";
    figure.dataset.animatedFlowStep = String(event?.step || 0);
    setProgress(options.progress ?? 1);
    return Object.freeze({ route, path: route ? path : null, setProgress });
  }

  function draw(figure, kind, events, index, onSelect, label) {
    const surface = createOverlay(figure, kind, label);
    if (!surface) return;
    const config = anchors[kind] || anchors.hash;
    const safeEvents = Array.isArray(events) ? events : [];
    const safeIndex = safeEvents.length && Number(index) >= 0 ? clamp(index, 0, safeEvents.length - 1) : -1;
    const event = safeEvents[safeIndex] || null;
    const route = eventRoute(kind, event);
    const stepLabel = event ? `Paso ${event.step} · ${event.type.replaceAll("_", " ")}` : "Sin evento seleccionado";
    surface.overlay.setAttribute("aria-label", `${label}. ${stepLabel}. La ruta es conceptual y las métricas son ilustrativas.`);
    surface.overlay.innerHTML=`<title>${escape(label)}</title><desc>${escape(event?.label||'Seleccione un evento.')}</desc>`;

    surface.componentNav.innerHTML = config.components.map((component) => {
      const active = event && componentEventIndex(kind, [event], component) === 0;
      return `<button type="button" class="animated-flow-component${active ? " is-active" : ""}" data-animated-component="${escape(component)}" aria-pressed="${active}">${escape(component)}</button>`;
    }).join("");
    surface.componentNav.querySelectorAll("[data-animated-component]").forEach((button) => button.addEventListener("click", () => {
      const next = componentEventIndex(kind, safeEvents, button.dataset.animatedComponent);
      if (next >= 0 && typeof onSelect === "function") onSelect(next);
    }));
    const context = event ? `${event.source} → ${event.target}. ${event.label}${event.explanation?.what ? ` ${event.explanation.what}` : ""}${event.explanation?.why ? ` ${event.explanation.why}` : ""}${event.rowIds?.length ? ` Datos: ${event.rowIds.join(", ")}.` : ""}` : "Seleccione un evento desde el timeline para activar el flujo y su explicación.";
    surface.status.textContent = `${stepLabel}. ${context} Seleccione un componente conceptual como alternativa al movimiento.`;
    figure.dataset.animatedFlow = kind;
    figure.dataset.animatedFlowStep = event ? String(event.step) : "0";
  }

  function mount(figure, options = {}) {
    if (!figure || !options.kind) return null;
    const events = Array.isArray(options.events) ? options.events : options.timeline?.events || [];
    if (options.kind === "buffer-cache") return drawSemanticBufferCache(figure, events, options.index, options);
    if(globalThis.OraclePremiumEventRenderer){figure.innerHTML='<div class="premium-stage" tabindex="0" role="region" aria-label="Flujo del evento existente"></div>';return globalThis.OraclePremiumEventRenderer.mount(figure.firstElementChild,events,options.index,options.progress??1,options.label,options.onSelect);}
    draw(figure, options.kind, events, options.index, options.onSelect, options.label || "Flujo de datos educativo");
    return Object.freeze({ update: (next = {}) => draw(figure, next.kind || options.kind, next.events || events, next.index ?? options.index, next.onSelect || options.onSelect, next.label || options.label || "Flujo de datos educativo") });
  }

  function planTimeline(plan) {
    const nodes = Array.isArray(plan?.nodes) && plan.nodes.length ? plan.nodes : [];
    const events = nodes.length ? nodes.map((node, index) => {
      const parent = nodes.find((candidate) => candidate.id === node.parentId);
      return Object.freeze({ step: index + 1, type: "PLAN_OPERATOR", source: parent?.operation || "SQL Editor", target: node.operation, rowIds: Object.freeze([]), blockIds: Object.freeze([]), label: `${node.operation}${node.object ? ` · ${node.object}` : ""}`, illustrativeMetrics: Object.freeze({ illustrative: true, imported: true }), explanation: Object.freeze({ what: `Operador identificado en el plan importado: ${node.operation}.`, where: "Plan importado", why: "Permite recorrer la estructura reconocida sin atribuir una ejecución física literal.", dba: "Las estadísticas solo existen si fueron importadas; no se derivan métricas nuevas." }) });
    }) : [
      Object.freeze({ step: 1, type: "SQL_CONTEXT", source: "SQL Editor", target: "Plan", rowIds: Object.freeze([]), blockIds: Object.freeze([]), label: "El SQL aporta el contexto educativo.", illustrativeMetrics: Object.freeze({ illustrative: true, imported: false }) }),
      Object.freeze({ step: 2, type: "PLAN_CONTEXT", source: "Plan", target: "Analysis", rowIds: Object.freeze([]), blockIds: Object.freeze([]), label: "Se presenta una secuencia ilustrativa sin plan importado.", illustrativeMetrics: Object.freeze({ illustrative: true, imported: false }) }),
      Object.freeze({ step: 3, type: "INSPECTOR_CONTEXT", source: "Analysis", target: "Event Inspector", rowIds: Object.freeze([]), blockIds: Object.freeze([]), label: "El inspector explica límites y evidencia disponible.", illustrativeMetrics: Object.freeze({ illustrative: true, imported: false }) })
    ];
    return Object.freeze({ events: Object.freeze(events) });
  }

  function createMotionController(onProgress = () => {}, scheduler = {}) {
    const requestFrame = scheduler.requestAnimationFrame || globalThis.requestAnimationFrame?.bind(globalThis) || ((callback) => globalThis.setTimeout(() => callback(Date.now()), 16));
    const cancelFrame = scheduler.cancelAnimationFrame || globalThis.cancelAnimationFrame?.bind(globalThis) || globalThis.clearTimeout?.bind(globalThis);
    const now = scheduler.now || (() => globalThis.performance?.now?.() ?? Date.now());
    let frameId = null;
    let playing = false;
    let progress = 0;
    let duration = 1100;
    let startedAt = null;
    let startProgress = 0;
    let generation = 0;
    let onComplete = () => {};
    const cancel = () => { generation += 1; if (frameId !== null) cancelFrame?.(frameId); frameId = null; };
    const queue = () => { const token = generation; frameId = requestFrame(timestamp => tick(timestamp, token)); };
    const tick = (timestamp, token) => {
      if (!playing || token !== generation) return;
      if (scheduler.isActive && !scheduler.isActive()) { pause(); return; }
      frameId = null;
      if (startedAt === null) startedAt = Number.isFinite(timestamp) ? timestamp : now();
      progress = Math.min(1, startProgress + Math.max(0, (timestamp - startedAt) / duration));
      onProgress(progress);
      if (!playing || token !== generation) return;
      if (progress >= 1) {
        playing = false;
        frameId = null;
        onComplete();
        return;
      }
      queue();
    };
    const play = (options = {}) => {
      if (options.onComplete) onComplete = options.onComplete;
      if (Number.isFinite(options.durationMs)) duration = Math.max(1, options.durationMs);
      if (Number.isFinite(options.progress)) progress = clamp(options.progress, 0, 1);
      if (playing || progress >= 1) return;
      playing = true;
      startProgress = progress;
      startedAt = null;
      queue();
    };
    const pause = () => { playing = false; cancel(); };
    const setDuration = (durationMs) => {
      if (!Number.isFinite(durationMs)) return;
      duration = Math.max(1, durationMs);
      if (playing) { startProgress = progress; startedAt = null; cancel(); queue(); }
    };
    const setProgress = (next) => { pause(); progress = clamp(next, 0, 1); onProgress(progress); };
    const reset = () => { pause(); progress = 0; startProgress = 0; startedAt = null; onProgress(progress); };
    return Object.freeze({ play, pause, resume: () => play(), setDuration, setProgress, reset, get progress() { return progress; }, get playing() { return playing; } });
  }

  globalThis.OracleAnimatedDataFlow = Object.freeze({ EVENT_CONTRACT, anchors, semanticRoutes, semanticRoute, eventRoute, mount, planTimeline, createMotionController, routePoint });
})();
