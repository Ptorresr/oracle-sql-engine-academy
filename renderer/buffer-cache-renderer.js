(() => {
  "use strict";

  const escapeHtml = (value) => String(value ?? "NULL").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]);
  const selected = (selection, kind, id) => selection?.kind === kind && selection.id === id;
  const rowsFor = (scenario, rowIds) => scenario.tables.flatMap((table) => table.rows.map((row) => ({ ...row, table: table.name }))).filter((row) => rowIds.includes(row.id));
  const blockFor = (scenario, blockId) => scenario.blockLayout.find((block) => block.blockId === blockId) || null;

  function renderDeveloper(scenario, state, selection) {
    const currentBlockId = state.current?.blockIds?.[0] || scenario.blockLayout[0]?.blockId;
    const currentBlock = blockFor(scenario, currentBlockId);
    const activeRows = new Set(state.current?.rowIds || []);
    const rows = rowsFor(scenario, currentBlock?.rowIds || []);
    const columns = Object.keys(rows[0] || {}).filter((column) => !["id", "table"].includes(column));
    const blocks = scenario.blockLayout.map((block) => `<button type="button" class="buffer-block${state.current?.blockIds?.includes(block.blockId) ? " is-active" : ""}${selected(selection, "block", block.blockId) ? " is-selected" : ""}" data-buffer-block="${escapeHtml(block.blockId)}">${escapeHtml(block.blockId)}<small>${escapeHtml(block.table)} · ${block.rowIds.length} filas</small></button>`).join("");
    const body = rows.length ? rows.map((row) => `<tr class="${activeRows.has(row.id) ? "is-active" : ""}${selected(selection, "row", row.id) ? " is-selected" : ""}" data-buffer-row="${escapeHtml(row.id)}" tabindex="0" role="button" aria-label="Inspeccionar fila ${escapeHtml(row.id)}">${columns.map((column) => `<td>${escapeHtml(row[column])}</td>`).join("")}</tr>`).join("") : '<tr><td>No hay filas representadas para este bloque.</td></tr>';
    return `<div class="buffer-developer"><div class="buffer-block-list" aria-label="Bloques educativos del escenario">${blocks}</div><div class="buffer-current-block"><h4>${escapeHtml(currentBlock?.blockId || "Bloque no disponible")}</h4><p>Tabla: <strong>${escapeHtml(currentBlock?.table || "no informada")}</strong>. Las filas se entregan solo en el paso <code>TABLE_ACCESS</code>.</p><div class="scroll"><table><thead><tr>${columns.map((column) => `<th>${escapeHtml(column)}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table></div></div></div>`;
  }

  function renderPlan(state, selection) {
    const eventType = state.current?.type || "READ_BLOCK";
    const operator = (id, label, types, description) => `<button type="button" class="buffer-operator${types.includes(eventType) ? " is-active" : ""}${selected(selection, "operator", id) ? " is-selected" : ""}" data-buffer-operator="${id}"><strong>${label}</strong><small>${description}</small></button>`;
    return `<div class="buffer-plan" aria-label="Flujo conceptual de acceso a datos">
      ${operator("logical-read", "Solicitud lógica", ["READ_BLOCK"], "El SQL solicita un bloque educativo.")}
      <span aria-hidden="true">→</span>
      ${operator("cache-lookup", "Búsqueda en caché", ["CACHE_HIT", "CACHE_MISS"], "El modelo resuelve hit o miss.")}
      <span aria-hidden="true">→</span>
      ${operator("table-access", "TABLE ACCESS conceptual", ["TABLE_ACCESS"], "Las filas sintéticas quedan disponibles.")}
    </div><p class="buffer-plan-note">Este flujo ayuda a leer un acceso lógico. No es un plan <code>DBMS_XPLAN</code>, no confirma un método real ni atribuye un I/O físico a una cláusula SQL.</p>`;
  }

  function renderInternals(state, selection) {
    return `<figure class="generated-illustration buffer-illustration"><div class="animated-flow-stage"></div><figcaption>Lea, pause e inspeccione el recorrido. El mismo bloque llega a una celda de memoria por la geometría del tubo SVG. Caché FIFO educativa; métricas ilustrativas.</figcaption></figure>`;
  }

  function renderResults(state) {
    const metrics = state.metrics || {};
    const event = state.current || {};
    return `<div class="buffer-results"><p><strong>${escapeHtml(event.type || "Sin evento")}</strong> · ${escapeHtml(event.label || "No hay resultado seleccionado.")}</p><dl><div><dt>Filas entregadas*</dt><dd>${escapeHtml(metrics.rowsDelivered ?? 0)}</dd></div><div><dt>Solicitudes lógicas*</dt><dd>${escapeHtml(metrics.logicalRequests ?? 0)}</dd></div><div><dt>Lecturas físicas conceptuales*</dt><dd>${escapeHtml(metrics.conceptualPhysicalReads ?? 0)}</dd></div></dl><p>Estos contadores proceden del estado actual del modelo. No son Buffer Gets, I/O observados ni métricas de Oracle Database.</p></div>`;
  }

  globalThis.OracleBufferCacheRenderer = Object.freeze({ renderDeveloper, renderPlan, renderInternals, renderResults });
})();
