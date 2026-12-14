(() => {
  "use strict";
  const escape = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const slotY = (slot) => 260 + slot * 56;
  // Paint servers, masks and components belong to each mounted SVG instance.
  const blockSymbolId = (id, blockId) => `${id}-data-block-${Array.from(String(blockId), (c) => c.codePointAt(0).toString(16)).join("-")}`;
  function createBlockPalette(blockIds) {
    const hues = [190, 32, 270, 150, 215, 325, 50, 175, 8, 290, 90];
    return Object.freeze(Object.fromEntries([...new Set(blockIds.map(String))].sort().map((blockId, index) => {
      const hue = hues[index] ?? (index * 137.508) % 360;
      return [blockId, Object.freeze({
        top: `hsl(${hue} 90% 84%)`, light: `hsl(${hue} 90% 66%)`,
        front: `hsl(${hue} 78% 48%)`, side: `hsl(${hue} 62% 28%)`,
        edge: `hsl(${hue} 96% 79%)`
      })];
    })));
  }
  function cubeSymbol(symbolId, color) {
    return `<linearGradient id="${symbolId}-front" x2=".8" y2="1"><stop stop-color="${color.top}"/><stop offset=".25" stop-color="${color.light}"/><stop offset="1" stop-color="${color.front}"/></linearGradient><symbol id="${symbolId}" viewBox="-22 -22 44 44"><path d="M0-17L17-8L0 1L-17-8Z" fill="${color.top}" stroke="${color.edge}" stroke-width=".8"/><path d="M-17-8L0 1V19L-17 10Z" fill="url(#${symbolId}-front)" stroke="${color.edge}" stroke-width=".8"/><path d="M0 1L17-8V10L0 19Z" fill="${color.side}" stroke="${color.edge}" stroke-width=".8"/><path d="M-12-3L-5 1V10M5 2L12-2V6M-11 3L-7 5M-11 7L-7 9M-5-10L0-13L10-8L5-5Z" fill="none" stroke="#083c4e" stroke-opacity=".6" stroke-width="1.1"/><path d="M-17-8L0 1L17-8M0 1V19" fill="none" stroke="${color.edge}" stroke-width="1.3"/></symbol>`;
  }
  // Rotation is a view of the existing event progress, with no separate clock.
  function diskRotation(events, index, progress, reducedMotion = false) {
    if (reducedMotion) return 0;
    const completedReads = events.slice(0, index).filter((event) => event.type === "CACHE_MISS").length;
    const currentRead = events[index]?.type === "CACHE_MISS" ? Math.max(0, Math.min(1, progress)) : 0;
    return (completedReads + currentRead) * 1080;
  }
  function diskReflections(id) {
    return `<g class="buffer-disk-spin" aria-hidden="true" clip-path="url(#${id}-platter-window)">${[312, 365, 418, 471].map((y, disk) => `<g transform="translate(123 ${y}) scale(1 .31)"><g data-disk-rotor="${disk}"><path class="buffer-disk-sweep" d="M22-5L52-13A54 54 0 0 1 36 40L15 17A23 23 0 0 0 22-5Z"/><path class="buffer-disk-sweep buffer-disk-sweep--secondary" d="M-22 5L-52 13A54 54 0 0 1-36-40L-15-17A23 23 0 0 0-22 5Z"/><circle r="43" class="buffer-disk-groove"/><circle r="51" class="buffer-disk-track"/><path class="buffer-disk-spokes" d="M24 0H51M-24 0H-51M0 24V51M0-24V-51M17 17L36 36M-17-17L-36-36"/></g></g>`).join("")}</g>`;
  }
  const pipelineMaterials = Object.freeze({
    "reinforced-glass": Object.freeze({ metal: ["#06162a", "#8fbcd1", "#e7fbff", "#19446a", "#06162a"], glass: "#7feaff" }),
    "optical-glass": Object.freeze({ metal: ["#071a30", "#5d9eb8", "#d5fbff", "#126486", "#06162a"], glass: "#8ef8ff" }),
    "titanium-glass": Object.freeze({ metal: ["#0b1625", "#8ca0b1", "#f2fbff", "#344d67", "#081523"], glass: "#a8e9ff" })
  });
  const pipeClamp = (value, min, max, fallback) => Number.isFinite(Number(value)) ? Math.max(min, Math.min(max, Number(value))) : fallback;
  const pipeColor = (value, fallback) => typeof value === "string" && /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(value) ? value : fallback;
  const pipeId = (value) => String(value ?? "route").replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "route";
  const pipeState = (value, fallback = "IDLE") => ["IDLE", "REQUEST", "ACTIVE", "TRANSFERRING", "ARRIVED"].includes(value) ? value : fallback;
  function definitions(id, palette = {}) {
    return `<defs>
      <linearGradient id="${id}-metal"><stop stop-color="#071c31"/><stop offset=".12" stop-color="#2f597b"/><stop offset=".28" stop-color="#a9c9df"/><stop offset=".34" stop-color="#e5f9ff"/><stop offset=".42" stop-color="#69849b"/><stop offset=".63" stop-color="#142d48"/><stop offset=".82" stop-color="#405e78"/><stop offset="1" stop-color="#071528"/></linearGradient>
      <linearGradient id="${id}-top" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="#1a3b62"/><stop offset=".23" stop-color="#a3c3d8"/><stop offset=".3" stop-color="#e1f6ff"/><stop offset=".34" stop-color="#3b6485"/><stop offset="1" stop-color="#071329"/></linearGradient>
      <linearGradient id="${id}-panel" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0c2444"/><stop offset=".4" stop-color="#112e4b"/><stop offset=".7" stop-color="#071326"/><stop offset="1" stop-color="#173d58"/></linearGradient>
      <linearGradient id="${id}-glass" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e9ffff" stop-opacity=".9"/><stop offset=".08" stop-color="#79dcff" stop-opacity=".7"/><stop offset=".2" stop-color="#218db3" stop-opacity=".16"/><stop offset=".45" stop-color="#d2fcff" stop-opacity=".08"/><stop offset=".65" stop-color="#0073b8" stop-opacity=".28"/><stop offset=".88" stop-color="#56e1ff" stop-opacity=".7"/><stop offset="1" stop-color="#d8ffff" stop-opacity=".9"/></linearGradient>
      <linearGradient id="${id}-glass-face" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#83edff" stop-opacity=".2"/><stop offset=".36" stop-color="#459ff2" stop-opacity=".03"/><stop offset=".38" stop-color="#b8f7ff" stop-opacity=".12"/><stop offset=".6" stop-color="#1b73af" stop-opacity=".03"/><stop offset="1" stop-color="#81efff" stop-opacity=".15"/></linearGradient>
      <linearGradient id="${id}-slot"><stop stop-color="#4f88a9"/><stop offset=".12" stop-color="#122d47"/><stop offset=".4" stop-color="#040e1d"/><stop offset=".85" stop-color="#0b1e34"/><stop offset="1" stop-color="#3a6884"/></linearGradient>
      <radialGradient id="${id}-bg" cx=".5" cy=".65" r=".75"><stop stop-color="#0a2b50"/><stop offset=".5" stop-color="#071a35"/><stop offset="1" stop-color="#020818"/></radialGradient>
      <radialGradient id="${id}-aura"><stop stop-color="#00cfff" stop-opacity=".44"/><stop offset=".5" stop-color="#007af1" stop-opacity=".12"/><stop offset="1" stop-color="#0062cc" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}-floor-fade"><stop stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
      <filter id="${id}-shadow" x="-40%" y="-50%" width="190%" height="220%"><feDropShadow dx="0" dy="15" stdDeviation="9" flood-color="#000611" flood-opacity=".9"/></filter>
      <filter id="${id}-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
      <filter id="${id}-glass-specular" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="bump"/><feSpecularLighting in="bump" surfaceScale="3" specularConstant=".6" specularExponent="22" lighting-color="#c5faff" result="light"><feDistantLight azimuth="235" elevation="50"/></feSpecularLighting><feComposite in="light" in2="SourceAlpha" operator="in" result="shine"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shine"/></feMerge></filter>
      <pattern id="${id}-grid" width="55" height="55" patternUnits="userSpaceOnUse" patternTransform="matrix(1 .26 -1 .26 640 340)"><path d="M55 0H0V55" fill="none" stroke="#248bd5" stroke-opacity=".3" stroke-width="1"/></pattern>
      <pattern id="${id}-pcb" width="42" height="34" patternUnits="userSpaceOnUse"><path d="M0 14H13L21 6H42M8 34V27L26 9V0" fill="none" stroke="#2e8fb2" stroke-opacity=".18" stroke-width=".7"/><rect x="17" y="14" width="13" height="9" rx="1" fill="#01101d" stroke="#2e637c" stroke-width=".5"/></pattern>
      <mask id="${id}-floor-mask"><rect y="300" width="1280" height="340" fill="url(#${id}-floor-fade)"/></mask>
      <clipPath id="${id}-platter-window"><rect x="63" y="289" width="120" height="205" rx="5"/></clipPath>
      ${cubeSymbol(`${id}-data-block`, { top: "#b5ffed", light: "#4ee8ba", front: "#09847e", side: "#08536c", edge: "#b9ffef" })}
      ${Object.entries(palette).map(([blockId, color]) => cubeSymbol(blockSymbolId(id, blockId), color)).join("")}
      <symbol id="${id}-pipeline-junction" viewBox="-18 -38 36 76"><path d="M-12-28H12V28H-12Z" fill="#041426" opacity=".86"/><ellipse rx="15" ry="33" fill="none" stroke="#020a15" stroke-width="9"/><ellipse rx="13" ry="31" fill="none" stroke="url(#${id}-metal)" stroke-width="6"/><ellipse rx="9" ry="28" fill="none" stroke="#b7f7ff" stroke-opacity=".74" stroke-width="1.5"/><path d="M-10-23H10M-10 23H10" stroke="#6fdcf3" stroke-opacity=".85" stroke-width="2"/></symbol>
      <symbol id="${id}-pipeline-port" viewBox="-22 -40 44 80"><path d="M-12-37H12V37H-12Z" fill="#06182c" stroke="#567c97" stroke-width="1.2"/><ellipse rx="19" ry="36" fill="#06182c" stroke="#020a16" stroke-width="8"/><ellipse rx="16" ry="33" fill="none" stroke="url(#${id}-metal)" stroke-width="6"/><ellipse rx="11" ry="29" fill="none" stroke="#b9f7ff" stroke-opacity=".75" stroke-width="1.4"/><ellipse rx="7" ry="25" fill="#062139" fill-opacity=".58" stroke="#54d7ed" stroke-opacity=".5" stroke-width="1.2"/><path d="M-10-22H10M-10 22H10" stroke="#e6fdff" stroke-opacity=".62" stroke-width="1.2"/></symbol>
      <symbol id="${id}-pipeline-branch" viewBox="-44 -42 88 84"><path d="M0 39V3Q0-9-11-18L-26-32" fill="none" stroke="#03101c" stroke-width="25" stroke-linecap="round"/><path d="M0 39V3Q0-9-11-18L-26-32" fill="none" stroke="url(#${id}-metal)" stroke-width="19" stroke-linecap="round"/><path d="M0 39V3Q0-9-11-18L-26-32" fill="none" stroke="#b7f7ff" stroke-opacity=".62" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="0" cy="4" rx="14" ry="12" fill="#07192b" stroke="url(#${id}-metal)" stroke-width="5"/><ellipse cx="0" cy="4" rx="8" ry="8" fill="#53d9ef" fill-opacity=".12" stroke="#b7f7ff" stroke-opacity=".72" stroke-width="1.3"/></symbol>
      <symbol id="${id}-memory-slot" viewBox="0 0 190 44"><path d="M0 7L9 0H190L181 7Z" fill="url(#${id}-top)" stroke="#5e8ba7" stroke-width=".7"/><path d="M181 7L190 0V36L181 43Z" fill="#061323" stroke="#3a627d"/><rect y="7" width="181" height="36" rx="4" fill="url(#${id}-slot)" stroke="#6e9ab2" stroke-width=".8"/><rect x="6" y="12" width="167" height="23" rx="2" fill="#010b16" stroke="#12364c"/><path d="M9 11H173" stroke="#7cdbf5" stroke-opacity=".5"/><path d="M12 38V42M23 38V42M34 38V42M45 38V42M56 38V42M67 38V42M78 38V42M89 38V42M100 38V42M111 38V42M122 38V42M133 38V42M144 38V42M155 38V42" stroke="#a99452" stroke-width="2"/><path d="M9 20H20M9 25H17M9 30H20" stroke="#305772" stroke-width="1"/></symbol>
      <symbol id="${id}-datafile" viewBox="0 0 280 420"><image href="assets/illustrations/buffer-datafile-premium-v2.png" x="0" y="0" width="280" height="420" preserveAspectRatio="xMidYMid meet"/></symbol>
      <symbol id="${id}-buffer-cache" viewBox="700 150 320 370"><path d="M702 491L747 456H1011L968 502Z" fill="#02070e" opacity=".8"/><path d="M705 210L752 163H1008L961 210Z" fill="url(#${id}-top)" stroke="#8cadc6"/><path d="M961 210L1008 163V456L961 503Z" fill="url(#${id}-metal)" stroke="#547993"/><path d="M971 231L997 205V441L971 468Z" fill="#061122"/><path d="M978 249L990 237M978 261L990 249M978 273L990 261M978 285L990 273M978 297L990 285M978 309L990 297M978 321L990 309M978 333L990 321M978 345L990 333M978 357L990 345M978 369L990 357M978 381L990 369M978 393L990 381M978 405L990 393M978 417L990 405" stroke="#397896" stroke-width="3"/><rect x="705" y="210" width="256" height="293" rx="9" fill="url(#${id}-metal)" stroke="#83b6d0"/><rect x="716" y="222" width="233" height="265" rx="5" fill="#020a18" stroke="#2b5f80" stroke-width="2"/><rect x="721" y="228" width="222" height="253" rx="3" fill="url(#${id}-pcb)"/><path d="M719 476V229H943" fill="none" stroke="#007feb" stroke-width="4"/><path class="buffer-cache-rim" d="M714 238V488H947" fill="none" stroke="#65eaff" stroke-width="1.5"/><path d="M755 176H981M745 186H971M735 196H961" stroke="#0a2640" stroke-width="3"/><path d="M755 174H981M745 184H971M735 194H961" stroke="#82b9d4" stroke-opacity=".5"/><path d="M725 237H934" stroke="#2c6989"/><rect x="729" y="215" width="199" height="20" rx="3" fill="#061426" stroke="#385a73" stroke-width=".6"/><text x="737" y="229" class="buffer-cache-nameplate" fill="#ffe29a" font-size="11" font-weight="800" letter-spacing=".9">SGA / BUFFER CACHE</text><path d="M712 216H954" stroke="#d3f6ff" stroke-opacity=".8"/><path d="M711 492H955" stroke="#03101c" stroke-width="4"/>${[[711,216],[955,216],[711,495],[955,495]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#8ca9b9"/><path d="M${x-1.5} ${y}H${x+1.5}" stroke="#142638"/>`).join("")}</symbol>
      <symbol id="${id}-processing-operator" viewBox="0 0 180 200"><path d="M5 48L46 13H170L129 48Z" fill="url(#${id}-top)" stroke="#6ba4c6"/><path d="M129 48L170 13V156L129 191Z" fill="url(#${id}-metal)" stroke="#4f8bac"/><rect x="5" y="48" width="124" height="143" rx="6" fill="url(#${id}-panel)" stroke="#91c5df"/><rect x="14" y="60" width="105" height="92" rx="3" fill="#020d20" stroke="#225b7b"/><rect x="18" y="64" width="97" height="84" fill="url(#${id}-pcb)"/><path d="M30 20H151M20 30H141" stroke="#4c87aa"/><rect x="40" y="78" width="54" height="54" rx="3" fill="#0b2b4d" stroke="#3e9dc2"/><path d="M47 86H87V124H47Z" fill="url(#${id}-top)" stroke="#a0e9ff"/><path d="M53 91H81V119H53Z" fill="#092345" stroke="#2bcdfa"/><path d="M45 73V66M55 73V66M65 73V66M75 73V66M85 73V66M45 138V145M55 138V145M65 138V145M75 138V145M85 138V145M35 84H28M35 95H28M35 106H28M35 117H28M99 84H106M99 95H106M99 106H106M99 117H106" stroke="#adc0a0" stroke-width="2"/><path d="M139 67L160 48M139 78L160 59M139 89L160 70M139 100L160 81M139 111L160 92M139 122L160 103M139 133L160 114M139 144L160 125M139 155L160 136" stroke="#194866" stroke-width="5"/><rect x="19" y="164" width="96" height="17" rx="3" fill="#040f1d" stroke="#286280"/><text x="67" y="176" text-anchor="middle" fill="#cbf3ff" font-size="10" letter-spacing="1.5">SQL ENGINE</text></symbol>
      <symbol id="${id}-results-container" viewBox="0 0 180 100"><path d="M5 24L39 4H175L141 24Z" fill="url(#${id}-top)" stroke="#94c7de"/><path d="M141 24L175 4V70L141 90Z" fill="url(#${id}-metal)" stroke="#4d839f"/><path d="M5 24H141V90H5Z" fill="url(#${id}-panel)" stroke="#6999b5"/><rect x="14" y="34" width="117" height="45" rx="3" fill="#020b18" stroke="#23536a"/><path d="M9 88H138" stroke="#46cfe2" stroke-opacity=".4"/></symbol>
    </defs>`;
  }
  function dataBlock(id, blockId, className = "", attributes = "", palette = {}) {
    const color = palette[blockId];
    const symbolId = color ? blockSymbolId(id, blockId) : `${id}-data-block`;
    return `<g class="buffer-data-block ${className}" data-object-id="${escape(blockId)}" data-block-color="${color?.light || "#4ee8ba"}" style="--block-glow:${color?.light || "#4ee8ba"}" ${attributes}><title>${escape(blockId)}</title><use href="#${symbolId}" x="-16.5" y="-16.5" width="33" height="33"/></g>`;
  }
  // Pure SVG primitives: state and progress remain owned by the existing lab/controller.
  function technologyBackground(id) {
    return `<rect width="1280" height="650" fill="url(#${id}-bg)"/><ellipse cx="605" cy="375" rx="635" ry="270" fill="url(#${id}-aura)" opacity=".65"/><rect y="300" width="1280" height="340" fill="url(#${id}-grid)" mask="url(#${id}-floor-mask)"/>
      <path d="M25 559L391 650M67 540L471 650M874 650L1270 508M1020 650L1280 557" fill="none" stroke="#119dd9" stroke-opacity=".13"/>`;
  }
  function dataRow(rowId, i = 0) {
    return `<g aria-label="Fila ${escape(rowId)}"><rect x="1076" y="${516+i*11}" width="94" height="7" rx="1" fill="#0b4654" stroke="#46d3ba" stroke-width=".6"/><path d="M1081 ${519+i*11}H1095M1100 ${519+i*11}H1119M1124 ${519+i*11}H1162" stroke="#84dfd6" stroke-width=".8"/></g>`;
  }
  function semanticLighting(event) {
    const type = event?.type || "READ_BLOCK";
    const miss = type === "CACHE_MISS", hit = type === "CACHE_HIT", access = type === "TABLE_ACCESS";
    return `<g data-storage-led><rect x="220" y="309" width="5" height="12" rx="1" fill="${miss ? "#ffce58" : "#51e9b0"}"/></g><g data-cache-led><rect x="935" y="226" width="10" height="5" rx="1" fill="${hit ? "#59e4b6" : miss ? "#ff786f" : "#497085"}"/></g><g data-operator-led><rect x="1154" y="368" width="8" height="5" rx="1" fill="${access ? "#59e4b6" : "#497085"}"/></g>`;
  }
  function activeEventIndicator(event, palette = {}) {
    const type = event?.type || "READ_BLOCK";
    const miss = type === "CACHE_MISS", hit = type === "CACHE_HIT", access = type === "TABLE_ACCESS";
    const blockId = event?.blockIds?.[0] || "";
    return `<g class="buffer-state-pill" transform="translate(338 479)"><path d="M0 9L9 0H292V88H0Z" fill="#06172d" stroke="#2c678a"/><path d="M0 9V88H292" fill="none" stroke="#028dbd" stroke-opacity=".6"/><rect x="14" y="14" width="4" height="13" rx="1" fill="${miss ? "#ffce58" : hit ? "#59e4b6" : "#53c7ff"}"/><text x="28" y="25" class="buffer-scene-small">${escape(type)}</text><text x="14" y="48" class="buffer-scene-sub" data-transfer-phase>${miss ? "Bloque identificado en Datafile" : hit ? "Acceso desde memoria · sin I/O" : access ? "Filas disponibles para SQL" : "Solicitud lógica · comprobar caché"}</text><rect x="270" y="59" width="10" height="10" rx="2" fill="${palette[blockId]?.light || "#4ee8ba"}"/><text x="14" y="73" class="buffer-active-block-label">${escape(blockId)}</text></g>`;
  }
  function scene(id, event, residents, capacity, selection, previousResidents = [], palette = {}) {
    const type = event?.type || "READ_BLOCK";
    const miss = type === "CACHE_MISS", hit = type === "CACHE_HIT", access = type === "TABLE_ACCESS";
    const blockId = event?.blockIds?.[0] || "";
    const evicted = miss ? previousResidents.filter((block) => !event.cacheState.residentBlockIds.includes(block)) : [];
    const component = (name, label, body, active) => `<g class="buffer-scene-component${active ? " is-active" : ""}${selection?.id === name ? " is-selected" : ""}" data-buffer-component="${name}" role="button" tabindex="0" aria-label="${label}">${body}</g>`;

    return `${technologyBackground(id)}
      <g class="buffer-scene-head"><path d="M35 31H50M35 31V46M1243 31H1228M1243 31V46" fill="none" stroke="#2a96d2"/><text x="55" y="46" class="buffer-scene-eyebrow">ORACLE AI DATABASE ACADEMY / INTERACTIVE LAB</text><text x="42" y="91" class="buffer-scene-title">Buffer Cache &amp; I/O</text><text x="42" y="118" class="buffer-scene-sub">Sigue la identidad del bloque, del Datafile a la memoria compartida.</text><rect x="1030" y="48" width="210" height="36" rx="6" fill="#0a2537" stroke="#246782"/><rect x="1044" y="62" width="6" height="6" rx="1" fill="#54e6b5"/><text x="1061" y="70" class="buffer-scene-small">MODELO EDUCATIVO</text></g>
      <ellipse cx="154" cy="559" rx="136" ry="26" fill="#000811" opacity=".9"/><ellipse cx="157" cy="552" rx="148" ry="42" fill="url(#${id}-aura)"/><ellipse cx="851" cy="513" rx="190" ry="37" fill="#010613" opacity=".7"/>
      <g class="buffer-component-aura" data-storage-aura opacity="${miss ? 1 : 0}"><ellipse cx="156" cy="368" rx="175" ry="221" fill="url(#${id}-aura)"/></g>
      <g filter="url(#${id}-shadow)">${component("Datafiles / blocks", "Inspeccionar Datafile y bloque activo", `<use href="#${id}-datafile" x="12" y="190" width="260" height="390"/>${diskReflections(id)}<g class="buffer-storage-read-light"><path d="M55 319V482Q55 508 90 518" fill="none" stroke="#39e7ff" stroke-width="2"/></g>`, miss)}
      ${component("Database Buffer Cache", "Inspeccionar Buffer Cache y celdas residentes", `<use href="#${id}-buffer-cache" x="700" y="150" width="320" height="370"/>`, hit || access)}
      ${component("SQL Execution Engine", "Inspeccionar operador TABLE ACCESS", `<use href="#${id}-processing-operator" x="1045" y="208" width="180" height="200"/>`, access || type === "READ_BLOCK")}</g>
      <g class="buffer-memory-slots">${Array.from({ length: capacity }, (_, slot) => `<g data-memory-slot="${slot}" class="buffer-memory-slot${residents[slot] ? (evicted.includes(residents[slot]) ? " is-replacing" : " is-occupied") : ""}"><use href="#${id}-memory-slot" x="742" y="${slotY(slot) - 22}" width="190" height="44"/><rect class="buffer-cell-light" x="806" y="${slotY(slot) + 10}" width="106" height="2" rx="1"/><rect class="buffer-cell-led" x="921" y="${slotY(slot) - 7}" width="4" height="9" rx="1"/><text x="912" y="${slotY(slot) - 6}" text-anchor="end" class="buffer-slot-number">0${slot + 1}</text></g>`).join("")}</g>
      ${evicted.length ? `<g class="buffer-replacement-note"><text x="742" y="471">FIFO · sale ${escape(evicted.join(", "))}</text><text x="742" y="482">Su copia permanece en Datafile.</text></g>` : ""}
      <g class="buffer-cache-glass"><path d="M723 244H936V475H723Z" fill="url(#${id}-glass-face)" stroke="#8af5ff" stroke-opacity=".15"/><path d="M728 246L734 246V467H728" fill="#a1f4ff" opacity=".06"/></g>
      <g data-pipelines></g><g data-resident-blocks></g><g data-traveling-block></g><g data-pipeline-reflections></g>
      <g class="buffer-logical-connections" aria-label="Relaciones lógicas, sin transferencia física de bloques"><path class="buffer-logical-link${hit || access ? " is-active" : ""}" d="M996 277H1045"/><path d="M1037 273L1045 277L1037 281" fill="none" stroke="#719db9" stroke-width="1.4"/><text x="1020" y="261" text-anchor="middle">LÓGICO</text><path class="buffer-logical-link${access ? " is-active" : ""}" d="M1136 411V473"/><path d="M1132 465L1136 473L1140 465" fill="none" stroke="#719db9" stroke-width="1.4"/><text x="1146" y="443">FILA(S)</text></g>
      <g class="buffer-results-module"><use href="#${id}-results-container" x="1055" y="475" width="174" height="97"/>${access ? event.rowIds.slice(0,3).map(dataRow).join("") : '<text x="1126" y="535" text-anchor="middle" class="buffer-result-empty">Sin filas todavía</text>'}<text x="1140" y="590" text-anchor="middle" class="buffer-component-title buffer-results-title">Results</text><text x="1140" y="610" text-anchor="middle" class="buffer-scene-sub">${access ? `${event.rowIds.length} filas disponibles` : "Resultado lógico"}</text></g>
      <g class="buffer-scene-labels"><text x="145" y="587" text-anchor="middle" class="buffer-component-title">Datafile</text><text x="145" y="608" text-anchor="middle" class="buffer-scene-sub">Almacenamiento persistente</text><text x="842" y="550" text-anchor="middle" class="buffer-component-title">Buffer Cache</text><text x="842" y="575" text-anchor="middle" class="buffer-scene-sub" data-cache-label>${residents.length} / ${capacity} celdas · FIFO educativo</text><text x="1130" y="426" text-anchor="middle" class="buffer-component-title buffer-engine-title">SQL Engine</text></g>
      <g class="buffer-scene-indicator" transform="translate(42 633)"><rect width="7" height="7" rx="1" fill="#59e4b6"/><text x="15" y="7">Disponible</text><rect x="125" width="7" height="7" rx="1" fill="#ffce58"/><text x="140" y="7">Transferencia</text><rect x="278" width="7" height="7" rx="1" fill="#ff786f"/><text x="293" y="7">Ausente</text><path d="M389 4H410" stroke="#7c9cbe" stroke-dasharray="3 3"/><text x="420" y="7">Relación lógica</text><text x="610" y="7">Color del cubo = identidad</text><text x="1198" y="7" text-anchor="end">MÉTRICAS ILUSTRATIVAS</text></g>
      ${semanticLighting(event)}
      ${activeEventIndicator(event, palette)}`;
  }
  function connector(id, point, options = {}) {
    if (!point || !Number.isFinite(Number(point.x)) || !Number.isFinite(Number(point.y))) return "";
    const role = ["source", "destination", "coupling", "branch"].includes(options.role) ? options.role : "coupling";
    const symbol = role === "branch" ? "pipeline-branch" : role === "coupling" ? "pipeline-junction" : "pipeline-port";
    const color = pipeColor(options.color, "#68ddf3"), intensity = pipeClamp(options.intensity, 0, 1.5, 0.8);
    const direction = options.direction === "reverse" ? "reverse" : "forward";
    const branch = role === "branch", useBox = branch ? 'x="-36" y="-30" width="72" height="60"' : 'x="-16" y="-24" width="32" height="48"';
    return `<g class="buffer-pipe-connector buffer-pipe-connector--${role}" data-pipeline-connector="true" data-connector-role="${role}" data-direction="${direction}" aria-hidden="true" transform="translate(${Number(point.x)} ${Number(point.y)}) rotate(${Number(point.angle) || 0})" style="--pipe-color:${color};--pipe-intensity:${intensity}"><use href="#${id}-${symbol}" ${useBox}/><circle class="buffer-pipe-port-led" cx="12" cy="0" r="2.8"/><circle class="buffer-pipe-port-pulse" cx="12" cy="0" r="5"/></g>`;
  }
  function pipeline(id, route, active, className = "", options = {}) {
    const key = options.key ? `-${pipeId(options.key)}` : "";
    const prefix = `${pipeId(id)}${key}`, pathId = `${prefix}-pipe-path`;
    const shell = `${prefix}-pipe-shell`, edge = `${prefix}-pipe-edge`, channel = `${prefix}-pipe-channel-mask`;
    const bounds = options.bounds || { x: 180, y: 170, width: 660, height: 340 };
    const diameter = pipeClamp(options.diameter, 28, 56, 40), bore = diameter * 0.8;
    const coreLight = Math.max(3, bore * 0.7), routeGlow = Math.max(3, diameter * 0.16), packetGlow = Math.max(3, diameter * 0.3);
    const materialName = Object.hasOwn(pipelineMaterials, options.material) ? options.material : "reinforced-glass";
    const material = pipelineMaterials[materialName], color = pipeColor(options.color, "#68ddf3");
    const intensity = pipeClamp(options.intensity, 0, 1.5, 0.85), direction = options.direction === "reverse" || route.direction === "reverse" ? "reverse" : "forward";
    const state = pipeState(options.state, active ? "ACTIVE" : "IDLE");
    const metals = material.metal.map((stop, i) => `<stop offset="${i / (material.metal.length - 1)}" stop-color="${stop}"/>`).join("");
    const branches = Array.isArray(options.branches) ? options.branches.map((branch) => connector(id, branch.point || branch, { role: "branch", color, intensity, direction })).join("") : "";
    return `<g class="buffer-data-pipeline ${active ? "is-active" : ""} ${className}" data-route-id="${escape(route.id)}" data-source-node="${escape(route.sourceNode)}" data-target-node="${escape(route.targetNode)}" data-direction="${direction}" data-material="${materialName}" data-diameter="${diameter}" data-pipeline-state="${state}" style="--pipe-color:${color};--pipe-intensity:${intensity};--pipe-diameter:${diameter}px"><defs>
      <path id="${pathId}" data-route-path="${escape(route.id)}" d="${escape(route.d)}" fill="none" pathLength="1"/>
      <linearGradient id="${prefix}-pipe-metal" x1="0" y1="0" x2="0" y2="1">${metals}</linearGradient>
      <linearGradient id="${prefix}-pipe-glass" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f2ffff" stop-opacity=".92"/><stop offset=".13" stop-color="${material.glass}" stop-opacity=".74"/><stop offset=".35" stop-color="#eefeff" stop-opacity=".12"/><stop offset=".64" stop-color="#147eb8" stop-opacity=".28"/><stop offset=".88" stop-color="${material.glass}" stop-opacity=".74"/><stop offset="1" stop-color="#eafcff" stop-opacity=".88"/></linearGradient>
      <linearGradient id="${prefix}-pipe-active" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#efffff"/><stop offset=".2" stop-color="${color}" style="stop-color:var(--pipe-state-color,${color})"/><stop offset=".8" stop-color="${color}" style="stop-color:var(--pipe-state-color,${color})"/><stop offset="1" stop-color="#efffff"/></linearGradient>
      <radialGradient id="${prefix}-pipe-halo"><stop stop-color="${color}" stop-opacity=".48" style="stop-color:var(--pipe-state-color,${color})"/><stop offset=".42" stop-color="${color}" stop-opacity=".16" style="stop-color:var(--pipe-state-color,${color})"/><stop offset="1" stop-color="${color}" stop-opacity="0" style="stop-color:var(--pipe-state-color,${color})"/></radialGradient>
      <mask id="${shell}" maskUnits="userSpaceOnUse" x="${bounds.x}" y="${bounds.y}" width="${bounds.width}" height="${bounds.height}"><use href="#${pathId}" stroke="#fff" stroke-width="${diameter}" stroke-linecap="round" stroke-linejoin="round"/><use href="#${pathId}" stroke="#000" stroke-width="${bore}" stroke-linecap="round" stroke-linejoin="round"/></mask>
      <mask id="${edge}" maskUnits="userSpaceOnUse" x="${bounds.x}" y="${bounds.y}" width="${bounds.width}" height="${bounds.height}"><use href="#${pathId}" stroke="#fff" stroke-width="${diameter - 2}" stroke-linecap="round" stroke-linejoin="round"/><use href="#${pathId}" stroke="#000" stroke-width="${diameter - 6}" stroke-linecap="round" stroke-linejoin="round"/></mask>
      <mask id="${channel}" maskUnits="userSpaceOnUse" x="${bounds.x}" y="${bounds.y}" width="${bounds.width}" height="${bounds.height}"><use href="#${pathId}" stroke="#fff" stroke-width="${bore}" stroke-linecap="round" stroke-linejoin="round"/><use href="#${pathId}" stroke="#000" stroke-width="${bore - 4}" stroke-linecap="round" stroke-linejoin="round"/></mask>
      <filter id="${prefix}-pipe-shadow" x="${bounds.x - diameter}" y="${bounds.y - diameter}" width="${bounds.width + diameter * 2}" height="${bounds.height + diameter * 2}" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="3"/></filter>
      <filter id="${prefix}-pipe-glow" x="-80%" y="-80%" width="260%" height="260%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${Math.max(3, diameter * 0.2)}"/></filter>
    </defs>
      <use class="buffer-pipe-shadow" href="#${pathId}" stroke-width="${diameter + 12}"/>
      <use class="buffer-pipe-structure" href="#${pathId}" stroke-width="${diameter + 4}"/>
      <use class="buffer-pipe-wall" href="#${pathId}" stroke-width="${diameter - 4}"/>
      <use class="buffer-pipe-glass" href="#${pathId}" stroke="url(#${prefix}-pipe-glass)" stroke-width="${diameter - 6}"/>
      <use class="buffer-pipe-metal-edge" href="#${pathId}" stroke="url(#${prefix}-pipe-metal)" stroke-width="${diameter}" mask="url(#${shell})"/>
      <use class="buffer-pipe-metal-inlay" href="#${pathId}" stroke="url(#${prefix}-pipe-metal)" stroke-width="${diameter - 2}" mask="url(#${edge})"/>
      <use class="buffer-pipe-channel" href="#${pathId}" stroke-width="${bore}"/>
      <use class="buffer-pipe-inner-light" href="#${pathId}" stroke="${color}" stroke-width="${coreLight}"/>
      <use class="buffer-pipe-edge-reflection" href="#${pathId}" stroke-width="${diameter - 1}" mask="url(#${edge})"/>
      <use class="buffer-pipe-specular" href="#${pathId}" stroke-width="1.35"/>
      <use class="buffer-pipe-progress" href="#${pathId}" pathLength="1" stroke="url(#${prefix}-pipe-active)" stroke-width="${routeGlow}"/>
      <use class="buffer-pipe-current" href="#${pathId}" pathLength="1" stroke="url(#${prefix}-pipe-active)" stroke-width="${packetGlow}"/>
      <circle class="buffer-pipe-halo" data-pipeline-halo cx="0" cy="0" r="${diameter * .85}" fill="url(#${prefix}-pipe-halo)" opacity="0"/>
      ${branches}
    </g>`;
  }
  function reflections(id, route, collars, prefix = id, options = {}) {
    const pathPrefix = pipeId(prefix);
    const color = pipeColor(options.color, "#68ddf3"), intensity = pipeClamp(options.intensity, 0, 1.5, 0.85);
    const points = Array.isArray(collars) ? collars : [], direction = options.direction === "reverse" || route.direction === "reverse" ? "reverse" : "forward";
    const source = points[0], destination = points.length > 1 ? points[points.length - 1] : null;
    const internal = points.slice(1, -1).map((point) => connector(id, point, { role: "coupling", color, intensity, direction })).join("");
    const sourceRole = direction === "forward" ? "source" : "destination", destinationRole = direction === "forward" ? "destination" : "source";
    const sourcePort = options.couplings === false ? "" : connector(id, source, { role: sourceRole, color, intensity, direction });
    const destinationPort = options.couplings === false ? "" : connector(id, destination, { role: destinationRole, color, intensity, direction });
    const branches = Array.isArray(options.branches) ? options.branches.map((branch) => connector(id, branch.point || branch, { role: "branch", color, intensity, direction })).join("") : "";
    return `<g class="buffer-pipe-front-reflection" data-pipeline-connectors="${escape(route.id)}"><use class="buffer-pipe-reflection" href="#${pathPrefix}-pipe-path"/>${sourcePort}${internal}${destinationPort}${branches}</g>`;
  }
  function updatePipeline(group, options = {}) {
    if (!group) return;
    const state = pipeState(options.state), progress = pipeClamp(options.progress, 0, 1, 0), active = state !== "IDLE";
    group.dataset.pipelineState = state;
    group.dataset.progress = String(progress);
    group.classList.toggle("is-active", active);
    group.classList.toggle("is-transferring", state === "TRANSFERRING");
    group.classList.toggle("is-arrived", state === "ARRIVED");
    if (Number.isFinite(Number(options.intensity))) group.style.setProperty("--pipe-intensity", String(pipeClamp(options.intensity, 0, 1.5, 0.85)));
    const glow = group.querySelector(".buffer-pipe-progress"), current = group.querySelector(".buffer-pipe-current"), halo = group.querySelector("[data-pipeline-halo]");
    if (glow) { glow.style.strokeDasharray = `${active ? progress : 0} 1`; glow.style.opacity = active && progress > 0 ? String(Math.min(1, 0.42 + pipeClamp(options.intensity, 0, 1.5, 0.85) * 0.32)) : "0"; }
    if (current) { current.style.strokeDashoffset = String(-Math.max(0, progress - 0.035)); current.style.opacity = active && progress > 0 && progress < 1 ? String(Math.min(1, pipeClamp(options.intensity, 0, 1.5, 0.85))) : "0"; }
    if (halo) {
      if (options.point && active) { halo.setAttribute("cx", String(options.point.x)); halo.setAttribute("cy", String(options.point.y)); halo.style.opacity = String(Math.min(1, pipeClamp(options.intensity, 0, 1.5, 0.85) * (progress > 0 && progress < 1 ? 0.82 : 0.34))); }
      else halo.style.opacity = "0";
    }
    const connectorRoots = [group, options.connectors].filter((root) => root?.querySelectorAll);
    if (connectorRoots.length) {
      const pulse = progress > 0.9 && progress < 1 ? Math.sin((progress - 0.9) * Math.PI * 10) : 0;
      const reverse = group.dataset.direction === "reverse";
      const sender = reverse ? "destination" : "source", receiver = reverse ? "source" : "destination";
      const connectors = [...new Set(connectorRoots.flatMap((root) => [...root.querySelectorAll("[data-pipeline-connector]")]))];
      connectors.forEach((node) => {
        const role = node.dataset.connectorRole, receiving = role === receiver && progress > 0.9;
        node.classList.toggle("is-lit", active && ((role === sender && progress < 0.12) || receiving || role === "branch"));
        node.classList.toggle("is-receiving", receiving && pulse > 0);
        node.classList.toggle("is-arrived", role === receiver && state === "ARRIVED");
        node.style.setProperty("--connector-pulse", String(pulse));
      });
    }
  }
  // The library stays in this file to preserve loading order and the approved compositor.
  // Symbols are instance-prefixed; consumers use definitions(id, palette) once per SVG.
  globalThis.OraclePremiumGraphics = Object.freeze({
    definitions, dataBlock, dataRow, pipeline, reflections, connector, updatePipeline, technologyBackground,
    semanticLighting, activeEventIndicator, createBlockPalette,
    symbols: Object.freeze({
      premiumDatafile: "datafile", memoryModule: "buffer-cache", memorySlot: "memory-slot",
      pipelineConnector: "pipeline-junction", pipelinePort: "pipeline-port", pipelineBranch: "pipeline-branch", sqlProcessingEngine: "processing-operator",
      resultsContainer: "results-container"
    })
  });
  globalThis.OracleBufferCacheScene = Object.freeze({ definitions, scene, dataBlock, pipeline, reflections, connector, updatePipeline, slotY, createBlockPalette, diskRotation });
})();
