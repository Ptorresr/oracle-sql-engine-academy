const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),c={};vm.createContext(c);for(const f of ['simulation/sql-semantic-core.js','content/database-expert-data.js','simulation/database-expert-core.js','simulation/expert-dataguard-engine.js','simulation/expert-goldengate-engine.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const plain=x=>JSON.parse(JSON.stringify(x));
for(const data of c.oracleDatabaseExpertDatasets){
 for(const variant of ['transport','apply','protection','switchover','failover'])for(const mode of ['performance','availability','protection'])for(const network of ['healthy','outage'])for(const apply of ['synced','one-step']){
  const p={variant,mode,network,apply},t=c.OracleExpertDataguardEngine.createTimeline(data,p),f=t.events.at(-1).snapshot.facts,stopped=mode==='protection'&&network==='outage';assert.equal(f.committed.length,stopped?2:3);assert.equal(f.received.length,network==='outage'?2:3);assert.equal(f.exposure.length,network==='outage'&&!stopped?1:0);assert.equal(f.halted,stopped);
  for(const e of t.events.filter(e=>e.type==='PRIMARY_COMMIT_ACKNOWLEDGED')){const tx=e.snapshot.facts.committed.at(-1);if(mode!=='performance'&&!(network==='outage'&&tx==='TX3'))assert.ok(e.snapshot.facts.received.includes(tx));}
  if(variant==='switchover'){assert.equal(f.roleResult,network==='healthy'?'completed':'blocked');if(f.roleResult==='completed'){assert.deepEqual(plain(f.primaryRows),plain(f.standbyRows));assert.equal(f.applied.length,f.committed.length);}}
  if(variant==='failover'){assert.equal(f.roles.standby,'PRIMARY');assert.equal(f.roles.primary,'FAILED / ISOLATED');assert.deepEqual(plain(f.lost),plain(f.exposure));assert.equal(f.applied.length,f.received.length);}
  assert.equal(JSON.stringify(t),JSON.stringify(c.OracleExpertDataguardEngine.createTimeline(data,p)));
 }
 for(const variant of ['capture','distribution','apply','comparison'])for(const fault of ['none','disconnect','apply-error'])for(const retry of ['yes','no'])for(const selection of ['all','N']){
  const p={variant,fault,retry,selection},t=c.OracleExpertGoldengateEngine.createTimeline(data,p),f=t.events.at(-1).snapshot.facts,tx3done=fault==='none'||retry==='yes'||(fault==='apply-error'&&selection==='N');assert.ok(!f.captured.includes('TX2'));assert.equal(f.sourceRows.R3,data.rows.find(r=>r.id==='R3').value);assert.equal(f.targetRows.R1,data.rows.find(r=>r.id==='R1').value+10);assert.equal(f.processed.includes('TX3'),tx3done);
  if(selection==='all')assert.equal(f.targetRows.R4,data.rows.find(r=>r.id==='R4').value+(tx3done?7:0));else {assert.equal(Object.keys(f.targetRows).length,3);if(tx3done){assert.ok(f.filtered.includes('TX3'));assert.ok(!t.events.some(e=>e.type==='TARGET_TRANSACTION_COMMITTED'&&e.label.startsWith('TX3')));}}
  assert.equal(new Set(f.applied).size,f.applied.length);if(fault==='apply-error'&&selection==='all'){const blocked=t.events.find(e=>e.type==='TARGET_APPLY_REJECTED').snapshot.facts;assert.equal(blocked.checkpoint,'TX1');assert.equal(blocked.targetRows.R4,data.rows.find(r=>r.id==='R4').value);}
  assert.equal(JSON.stringify(t),JSON.stringify(c.OracleExpertGoldengateEngine.createTimeline(data,p)));
 }
}
console.log('Data Guard/GoldenGate: commit/receive/apply ordering, protection outage semantics, role gates/loss, rollback exclusion, atomic filtered apply, resumable trails and checkpoint retry without duplicate effects passed.');
