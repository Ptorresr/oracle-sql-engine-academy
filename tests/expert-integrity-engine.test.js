const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto'),c={TextEncoder};vm.createContext(c);for(const file of ['simulation/sql-semantic-core.js','simulation/educational-sha256.js','content/expert-integrity-data.js','simulation/expert-integrity-engine.js'])vm.runInContext(fs.readFileSync(file,'utf8'),c);
const E=c.OracleExpertIntegrityEngine,plain=x=>JSON.parse(JSON.stringify(x));
for(const data of c.oracleExpertIntegrityDatasets){
 const original=JSON.stringify(data),records=E.chain(data.rows),anchor={sequence:records.length,hash:records.at(-1).hash};
 records.forEach((row,i)=>assert.equal(row.hash,crypto.createHash('sha256').update(JSON.stringify([i+1,row.id,row.type,row.amount,row.createdDay,row.previous])).digest('hex')));assert.ok(E.verify(records,anchor).valid);
 const truncated=records.slice(0,-1);assert.ok(E.verify(truncated,anchor).internalValid);assert.equal(E.verify(truncated,anchor).anchorValid,false);const reordered=plain(records);[reordered[1],reordered[2]]=[reordered[2],reordered[1]];assert.equal(E.verify(reordered,anchor).internalValid,false);
 const tamper=E.analyze(data,{attack:'tamper'});assert.equal(tamper.verification.valid,false);assert.equal(tamper.verification.checks[tamper.selected].contentValid,false);assert.equal(tamper.verification.checks[tamper.selected+1].contentValid,true);assert.equal(tamper.verification.checks[tamper.selected+1].trustedPrefix,false,'Later self-consistent hashes cannot restore a broken trusted prefix');
 const rehash=E.analyze(data,{attack:'rehash'});assert.equal(rehash.verification.internalValid,true);assert.equal(rehash.verification.anchorValid,false);assert.equal(rehash.verification.valid,false);
 for(const day of [10,40])for(const retention of [16,30])for(const action of ['none','update','delete'])for(const variant of ['blockchain','immutable','comparison']){
  const t=E.createTimeline(data,{variant,day,retention,action}),a=t.analysis;assert.equal(JSON.stringify(t),JSON.stringify(E.createTimeline(data,{variant,day,retention,action})));assert.ok(Object.isFrozen(t));
  if(action==='update'){assert.equal(a.conventional[a.selected].amount,data.rows[a.selected].amount+10);assert.equal(a.immutable[a.selected].amount,data.rows[a.selected].amount);assert.equal(a.immutableAllowed,false);}
  if(action==='delete'){assert.equal(a.conventional.length,0);assert.equal(a.immutable.length,day===40?0:data.rows.length);assert.equal(a.chainAfter.length,day===40?0:data.rows.length);assert.equal(a.immutableAllowed,day===40);}
  assert.ok(t.sql.includes('HASHING USING "SHA2_512"'));assert.ok(t.sql.includes('NO DELETE UNTIL '+retention+' DAYS'));assert.equal(t.events.at(-1).snapshot.output.length,1);t.events.forEach((event,i)=>{assert.equal(event.step,i+1);assert.ok(Array.isArray(event.rowIds)&&Array.isArray(event.blockIds));});
 }
 assert.equal(JSON.stringify(data),original);
}
assert.equal(E.retention([{id:'x',createdDay:0}],16,16)[0].eligible,false,'Explicit conservative discrete rule');
console.log('Data integrity: independent SHA hash content, link/sequence/tamper/truncation/rehash trust anchor, protected changes, retention batches and deterministic audit/timeline passed.');
