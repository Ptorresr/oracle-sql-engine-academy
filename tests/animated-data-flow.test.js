const assert = require("assert");
const fs = require("fs");
const vm = require("vm");

const source = fs.readFileSync("renderer/animated-data-flow-renderer.js", "utf8");
const context = { globalThis: {}, document: {}, window: {} };
vm.runInNewContext(source, context);
const layer = context.globalThis.OracleAnimatedDataFlow;

assert.deepStrictEqual(Array.from(layer.EVENT_CONTRACT), ["step", "type", "source", "target", "rowIds", "blockIds", "label", "illustrativeMetrics"]);
assert.deepStrictEqual(Array.from(layer.eventRoute("hash", { source: "Datafile · B1", target: "Database Buffer Cache" }).start), [12, 54]);
assert.deepStrictEqual(Array.from(layer.eventRoute("hash", { source: "PGA Hash Workarea", target: "TEMP" }).end), [72, 84]);
assert.notStrictEqual(layer.eventRoute("buffer-cache", { source: "SQL Execution Engine", target: "Datafile · ORDERS-B01" }), null);
assert.notStrictEqual(layer.eventRoute("workarea-temp", { source: "PGA / Work Area", target: "TEMP" }), null);
assert.notStrictEqual(layer.eventRoute("optimizer-cardinality", { source: "Cardinality Estimator", target: "Access / JOIN Alternative" }), null);
assert.strictEqual(layer.eventRoute("hash", { source: "unknown", target: "TEMP" }), null);
assert.notStrictEqual(layer.eventRoute("comparison", { source: "TABLE ACCESS · CLIENTES", target: "SQL Execution Engine" }), null);
assert.notStrictEqual(layer.eventRoute("architecture", { source: "retail-user", target: "retail-web" }), null);

const missRoute = layer.semanticRoute("buffer-cache", { type: "CACHE_MISS", blockIds: ["ORDERS-B01"] });
assert.deepStrictEqual({ id: missRoute.id, source: missRoute.sourceNode, target: missRoute.targetNode, direction: missRoute.direction, objectType: missRoute.objectType }, {
  id: "datafile-to-buffer-cache", source: "datafiles", target: "buffer-cache", direction: "forward", objectType: "data-block"
});
assert.ok(missRoute.d.includes("Q"), "Buffer Cache route geometry is explicit and curved");
assert.deepStrictEqual(Array.from(missRoute.eventTypes), ["CACHE_MISS"]);
assert.strictEqual(layer.semanticRoute("buffer-cache", { type: "CACHE_HIT" }), null, "unverified event types have no animated route");
// Replay must dock the same event block in the cell chosen by the engine snapshot.
for (let slot = 0; slot < 4; slot += 1) {
  const residents = Array.from({ length: slot }, (_, i) => `resident-${i}`).concat("arriving-block");
  const route = layer.semanticRoute("buffer-cache", { type: "CACHE_MISS", blockIds: ["arriving-block"], cacheState: { residentBlockIds: residents } });
  assert.strictEqual(route.slot, slot);
  assert.ok(route.d.endsWith(`744 ${260 + slot * 56} H 780`));
}
vm.runInNewContext(fs.readFileSync("renderer/buffer-cache-scene.js", "utf8"), context);
const scene = context.globalThis.OracleBufferCacheScene;
assert.ok(!scene.scene("test-a", { type: "CACHE_HIT", blockIds: ["B1"] }, ["B1"], 3).includes("<img"));
assert.ok(scene.dataBlock("test-a", '<block id="B1">').includes("&lt;block id=&quot;B1&quot;&gt;"));
for (const component of ["datafile", "buffer-cache", "data-block", "memory-slot", "pipeline-junction", "pipeline-port", "pipeline-branch", "processing-operator", "results-container"]) {
  assert.ok(scene.definitions("test-a").includes(`id="test-a-${component}"`));
  assert.ok(!scene.definitions("test-b").includes(`id="test-a-${component}"`));
}

// Color is an object identity, independent of ordering and transport state.
const blockIds = ["ORDERS-B01", "ORDERS-B02", "ITEMS-B01", "PRODUCTS-B01", "LEDGER-B01", "LEDGER-B02", "SETTLE-B01", "SETTLE-B02", "FACT-B01", "FACT-B02", "DIM-PRODUCT-B01"];
const palette = scene.createBlockPalette(blockIds);
assert.deepStrictEqual(scene.createBlockPalette([...blockIds].reverse()), palette);
assert.strictEqual(new Set(Object.values(palette).map((color) => color.light)).size, blockIds.length);
for (const blockId of blockIds) {
  const storage = scene.dataBlock("color-test", blockId, "buffer-source-block", "", palette);
  const moving = scene.dataBlock("color-test", blockId, "animated-flow-object", "", palette);
  const resident = scene.dataBlock("color-test", blockId, "", "", palette);
  for (const markup of [storage, moving, resident]) assert.ok(markup.includes(`data-block-color="${palette[blockId].light}"`));
  assert.strictEqual(storage.match(/href="([^"]+)/)[1], resident.match(/href="([^"]+)/)[1]);
}
const readEvents = [{ type: "READ_BLOCK" }, { type: "CACHE_MISS" }, { type: "TABLE_ACCESS" }, { type: "CACHE_HIT" }];
assert.strictEqual(scene.diskRotation(readEvents, 0, 1), 0, "logical requests do not imply physical disk rotation");
assert.ok(scene.diskRotation(readEvents, 1, .75) > scene.diskRotation(readEvents, 1, .25));
assert.strictEqual(scene.diskRotation(readEvents, 1, 1), scene.diskRotation(readEvents, 2, 0), "arrival preserves the completed rotation");
assert.strictEqual(scene.diskRotation(readEvents, 3, 0), scene.diskRotation(readEvents, 3, 1), "Cache Hit does not spin storage");
assert.strictEqual(scene.diskRotation(readEvents, 1, .5, true), 0, "reduced motion keeps the disks stationary");

const sampledPoint = layer.routePoint({ getTotalLength: () => 100, getPointAtLength: (length) => ({ x: length, y: length / 2 }) }, 0.25);
assert.strictEqual(sampledPoint.x, 25);
assert.strictEqual(sampledPoint.y, 12.5);
const reversePoint = layer.routePoint({ getTotalLength: () => 100, getPointAtLength: (length) => ({ x: length, y: length / 2 }) }, 0.25, "reverse");
assert.strictEqual(reversePoint.x, 75, "reverse travel samples the same geometry from its endpoint");
assert.strictEqual(reversePoint.y, 37.5);
assert.ok(reversePoint.angle > 180 && reversePoint.angle < 210, "reverse travel reverses the sampled tangent");

let frameId = 0;
const frames = new Map();
const motionSamples = [];
const motion = layer.createMotionController((progress) => motionSamples.push(progress), {
  requestAnimationFrame: (callback) => { const id = ++frameId; frames.set(id, callback); return id; },
  cancelAnimationFrame: (id) => frames.delete(id),
  now: () => 0
});
const flushFrame = (timestamp) => {
  const entry = frames.entries().next().value;
  assert.ok(entry, "a frame is queued");
  frames.delete(entry[0]);
  entry[1](timestamp);
};
motion.play({ durationMs: 1000 });
flushFrame(0);
flushFrame(250);
assert.ok(Math.abs(motion.progress - 0.25) < 0.0001);
motion.pause();
assert.strictEqual(frames.size, 0, "pause cancels the pending frame");
motion.play();
flushFrame(500);
assert.ok(Math.abs(motion.progress - 0.25) < 0.0001, "resume continues from the paused progress");
flushFrame(750);
assert.ok(Math.abs(motion.progress - 0.5) < 0.0001);
motion.setDuration(500);
flushFrame(1000);
flushFrame(1250);
assert.strictEqual(motion.progress, 1, "speed changes preserve logical completion");
assert.strictEqual(motion.playing, false);

const imported = layer.planTimeline({ nodes: [{ id: "1", operation: "TABLE ACCESS", object: "CLIENTES" }, { id: "2", operation: "HASH JOIN", parentId: "1" }] });
assert.strictEqual(imported.events.length, 2);
assert.strictEqual(imported.events[1].target, "HASH JOIN");
assert.strictEqual(imported.events[1].illustrativeMetrics.imported, true);

const empty = layer.planTimeline({ nodes: [] });
assert.strictEqual(empty.events.length, 3);
assert.strictEqual(empty.events[0].illustrativeMetrics.imported, false);
assert.strictEqual(fs.readFileSync("assets/animated-data-flow.css", "utf8").includes("prefers-reduced-motion"), true);
assert.strictEqual(fs.readFileSync("assets/animated-data-flow.css", "utf8").includes(".architecture-hero-art .animated-flow-stage"), true);
assert.strictEqual(fs.readFileSync("renderer/animated-data-flow-renderer.js", "utf8").includes("aria-pressed"), true);
assert.strictEqual(fs.readFileSync("ui/oracle-ai-internals-lab.js", "utf8").includes('id="aiPlay" aria-pressed="false"'), true);
assert.strictEqual(fs.readFileSync("index.html", "utf8").includes("renderer/animated-data-flow-renderer.js"), true);
for (const file of ["ui/hash-join-visualizer.js", "ui/join-comparison-lab.js", "ui/sql-intelligence-lab.js", "ui/oracle-ai-internals-lab.js", "ui/architecture-explorer.js", "ui/buffer-cache-lab.js", "ui/workarea-temp-lab.js", "ui/optimizer-cardinality-lab.js", "ui/performance-what-if-lab.js"]) {
  assert.strictEqual(fs.readFileSync(file, "utf8").includes("OracleAnimatedDataFlow"), true, `${file} must integrate the animated layer`);
}
console.log("animated-data-flow: passed");
