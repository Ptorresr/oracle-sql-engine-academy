const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),c={};vm.createContext(c);for(const f of ['simulation/sql-semantic-core.js','content/expert-agentic-data.js','simulation/expert-agentic-engine.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const E=c.OracleExpertAgenticEngine;
for(const d of c.oracleExpertAgenticDatasets) {
 for(const variant of ['workflow','authorization'])for(const decision of ['pending','approve','reject'])for(const permission of ['read','write'])for(const error of ['none','tool','validation']) {
  const p={variant,decision,permission,error},t=E.createTimeline(d,p),s=t.events.at(-1).snapshot,applied=error==='none'&&decision==='approve'&&permission==='write';
  assert.equal(!!s.facts.actionApplied,applied);assert.equal(t.events.some(e=>e.type==='AUTHORIZED_LOCAL_ACTION'),applied);assert.equal(t.results.length,1);assert.equal(t.events.some(e=>e.type==='HUMAN_APPROVAL_REQUESTED'),error==='none');assert.equal(JSON.stringify(t),JSON.stringify(E.createTimeline(d,p)));
  if(error!=='none')assert.equal(s.facts.validated,false);
 }
 for(const primitive of ['tools','resources','prompts','unknown'])for(const error of ['none','tool'])for(const authorization of ['allowed','denied']) {
  const t=E.createTimeline(d,{variant:'mcp',primitive,mcpError:error,authorization}),s=t.events.at(-1).snapshot,m=s.facts.messages;
  if(authorization==='denied'){assert.equal(m.length,0);assert.equal(t.results.length,0);continue;}
  const requests=m.filter(x=>x.method&&x.id),responses=m.filter(x=>!x.method&&x.id);assert.equal(requests.length,3);assert.equal(responses.length,3);for(const r of requests)assert.equal(responses.filter(x=>x.id===r.id).length,1);
  const notification=m.find(x=>x.method==='notifications/initialized');assert.ok(!Object.hasOwn(notification,'id'));
  if(primitive==='unknown')assert.equal(responses.at(-1).error.code,-32601);else if(primitive==='tools')assert.equal(responses.at(-1).result.isError,error==='tool');
 }
}
console.log('Agentic/MCP: exhaustive policy gates, error blocking, deterministic replay, JSON-RPC correlation, notifications, capability dispatch and protocol/tool errors passed.');
