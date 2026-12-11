"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const context = { console, Object, Set, Map, JSON };
context.globalThis = context;
vm.createContext(context);
for (const file of ["content/execution-comparison-scenarios.js", "simulation/join-comparison-engine.js", "renderer/join-comparison-renderer.js"]) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", file), "utf8"), context, { filename: file });
}

const scenario = context.oracleExecutionComparisonScenarios[0];
const timeline = context.OracleJoinComparisonEngine.createTimeline(scenario, "nested");
const state = context.OracleJoinComparisonEngine.stateAt(timeline, 3);
const card = context.OracleJoinComparisonRenderer.renderAlgorithmCard(scenario, "left", timeline, state, { track: "left" });
assert.match(card, /NESTED LOOPS/);
assert.match(card, /data-comparison-event=/);
assert.match(card, /data-comparison-operator="nested"/);
assert.match(card, /comparison-card is-selected/);
const isometric = context.OracleJoinComparisonRenderer.renderIsometricOverview();
assert.match(isometric, /role="img"/);
assert.match(isometric, /isométrica conceptual/);

// Native event types select one operator even if the explanation has no operator name.
for (const s of context.oracleExecutionComparisonScenarios) for (const method of ['hash','nested','merge']) {
  const t=context.OracleJoinComparisonEngine.createTimeline(s,method);
  for (let i=0;i<t.events.length;i++) {
    const state=context.OracleJoinComparisonEngine.stateAt(t,i);
    const html=context.OracleJoinComparisonRenderer.renderAlgorithmCard(s,'left',t,{...state,current:{...state.current,label:'Explicación independiente del nombre del operador'}},{});
    assert.equal((html.match(/comparison-operator is-active/g)||[]).length,1,method+' '+state.current.type);
    assert.equal((html.match(/aria-current="step"/g)||[]).length,1);
    assert.match(html,new RegExp('aria-label="'+state.current.step+' · '+state.current.type+'"'));
  }
}

console.log("join-comparison-renderer: passed");
