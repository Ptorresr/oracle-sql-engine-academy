const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),c={};vm.createContext(c);
for(const file of ['simulation/sql-semantic-core.js','content/expert-ml-data.js','simulation/expert-ml-engine.js'])vm.runInContext(fs.readFileSync(file,'utf8'),c);
const E=c.OracleExpertMlEngine,plain=x=>JSON.parse(JSON.stringify(x)),near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} ≈ ${b}`);
const linear=E.linear([0,1,2,3].map(x=>({prepared:[x],target:3+2*x})));near(linear.slope,2);near(linear.intercept,3);near(E.predict(linear,[5]).prediction,13);
assert.deepEqual(plain(E.linear([{prepared:[7],target:2},{prepared:[7],target:8}])),{kind:'linear',slope:0,intercept:5,constantFeature:true});
for(const direction of [1,-1]){const rows=[1,2,8,9].map(x=>({prepared:[x],target:direction===1?Number(x>5):Number(x<5)})),model=E.stump(rows);assert.equal(model.errors,0);rows.forEach(r=>assert.equal(E.predict(model,r.prepared).prediction,r.target));}
const input=[1,3,null,5,1000,2000].map((x,i)=>({id:String(i),features:[x]})),prep=E.prepare(input,4);near(prep.means[0],3);near(prep.rows[2].prepared[0],3);assert.equal(input[2].features[0],null);assert.throws(()=>E.prepare(input.map(r=>({...r,features:[null]})),4));
const zero=E.baseline([{prepared:[5]},{prepared:[5]}],3);assert.deepEqual(plain(E.predict(zero,[5])),{prediction:0,z:null});assert.deepEqual(plain(E.predict(zero,[6])),{prediction:1,z:null});
const m=E.metrics('classification',[{prediction:0,target:0},{prediction:0,target:1}],{});assert.equal(m.precision,null);assert.equal(m.recall,0);assert.equal(m.accuracy,.5);
const reg=E.metrics('regression',[{prediction:2,target:1},{prediction:4,target:1}],{});near(reg.mae,2);near(reg.rmse,Math.sqrt(5));assert.equal(reg.rSquared,null);
for(const data of c.oracleExpertMlDatasets)for(const variant of ['classification','regression','clustering','anomaly'])for(const trainSize of [4,6]){
 const before=JSON.stringify(data),a=E.analyze(data,{variant,trainSize,clusters:3,threshold:2}),t=E.createTimeline(data,{variant,trainSize,clusters:3,threshold:2});
 assert.equal(a.prep.training.length,trainSize);assert.equal(a.prep.validation.length,10-trainSize);assert.ok(!a.prep.training.some(r=>a.scored.some(v=>v.id===r.id)));assert.equal(a.query.target,undefined);assert.equal(t.results.length,a.scored.length+1);assert.equal(t.results.at(-1).values.target,null);
 const changed=plain(data);for(const row of changed.tasks[variant].rows.slice(trainSize)){if(variant==='classification'||variant==='anomaly')row.target=1-row.target;else if(variant==='regression')row.target+=1e6;row.features=row.features.map(x=>x===null?null:x+1000);}
 const b=E.analyze(changed,{variant,trainSize,clusters:3,threshold:2});assert.deepEqual(plain(a.model),plain(b.model),'Changing holdout cannot change fitted model');assert.deepEqual(plain(a.prep.means),plain(b.prep.means));
 for(const row of a.scored){assert.ok(Number.isFinite(row.prediction));if(variant==='clustering'){const ds=a.model.centers.map(center=>Math.hypot(...center.map((x,i)=>x-row.standardized[i])));near(row.distance,Math.min(...ds));}if(variant==='anomaly')near(row.z,(row.prepared[0]-a.model.mean)/a.model.sigma);}
 if(variant==='clustering'){
  assert.ok(a.model.snapshots.length<=12);const last=a.model.snapshots.at(-1);for(let i=0;i<a.model.k;i++){const members=a.prep.training.filter((_,j)=>last.assignments[j]===i);if(members.length)for(let axis=0;axis<2;axis++)near(last.centers[i][axis],members.reduce((n,r)=>n+r.standardized[axis],0)/members.length);}
  near(a.model.inertia,a.prep.training.reduce((sum,r,i)=>sum+r.standardized.reduce((d,x,axis)=>d+(x-a.model.centers[a.model.assignments[i]][axis])**2,0),0));
 }
 const replay=E.createTimeline(data,{variant,trainSize,clusters:3,threshold:2});assert.equal(JSON.stringify(t),JSON.stringify(replay));assert.ok(Object.isFrozen(t));const final=t.events.at(-1).snapshot;assert.equal(final.metrics.rowsRead,10);assert.equal(final.metrics.outputRows,t.results.length);assert.equal(final.facts.metrics.validationCount,10-trainSize);
 t.events.forEach((ev,i)=>{assert.equal(ev.step,i+1);assert.ok(Array.isArray(ev.rowIds)&&Array.isArray(ev.blockIds));assert.deepEqual(plain(c.OracleSqlSemanticCore.stateAt(t,i,.5)),plain(i?t.events[i-1].snapshot:t.initial));});assert.ok(t.sql.includes('DBMS_DATA_MINING.CREATE_MODEL'));assert.equal(JSON.stringify(data),before);
}
const a=E.analyze(c.oracleExpertMlDatasets[0],{variant:'anomaly',threshold:3});assert.equal(a.scored.find(r=>r.id==='TX-8').prediction,1);assert.equal(a.scored.find(r=>r.id==='TX-7').prediction,0);
console.log('Expert ML: actual fit, independent holdout/no leakage, imputation, coefficients/stump, centroid means, z-score edges, derived validation metrics and deterministic timeline passed.');
