const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = {};
vm.createContext(context);
vm.runInContext(fs.readFileSync('simulation/relational-dependency-core.js','utf8'),context);
const C = context.OracleRelationalDependencyCore;
const plain = value => JSON.parse(JSON.stringify(value));
const fd = (left,right) => ({left:[...left],right:[...right]});
const model = (attrs,fds) => C.createModel({attributes:[...attrs],dependencies:fds});
const eq = (actual,expected) => assert.deepEqual(plain(actual),expected);

const input = {attributes:['A','B','C','D'],dependencies:[fd('B','C'),fd('A','B'),fd('C','D'),fd('D','A')]};
const chain = C.createModel(input), saved = JSON.stringify(chain);
eq(C.closure(chain,['A']).attributes,['A','B','C','D']);
eq(C.closure(chain,['A']).derivation.map(step => step.fdId),['fd2','fd1','fd3']);
assert.equal(C.entails(chain,['B'],['D']).implied,true);
eq(C.candidateKeys(chain),[['A'],['B'],['C'],['D']]);
assert.equal(C.entails(model('AB',[]),['A'],['B']).implied,false);
eq(C.closure(model('AB',[fd('A','A')]),['B','B']).attributes,['B']);
eq(C.candidateKeys(model('ABC',[fd('','ABC')])),[[]]);
eq(C.candidateKeys(model('ABC',[])),[['A','B','C']]);
assert.ok(Object.isFrozen(chain.dependencies[0].left));
assert.ok(Object.isFrozen(C.closure(chain,['A']).derivation[0].after));
assert.ok(!Object.isFrozen(input.attributes),'The caller retains ownership of its input');
input.attributes.push('E');
input.dependencies[0].right.push('A');
assert.equal(JSON.stringify(chain),saved,'Caller mutations cannot alter a model');

// Losslessness and dependency preservation are distinct properties.
const bcnf = model('ABC',[fd('AB','C'),fd('C','B')]);
eq(C.candidateKeys(bcnf),[['A','B'],['A','C']]);
const split = [['C','B'],['A','C']];
const proof = C.losslessDecomposition(bcnf,split);
assert.equal(proof.lossless,true);
assert.ok(proof.witnessRow >= 0);
assert.equal(proof.counterexample,null);
const preservation = C.dependencyPreservation(bcnf,split);
assert.equal(preservation.preserved,false);
eq(preservation.checks.map(c => c.preserved),[false,true]);

// A projected implication may require attributes outside a fragment in its proof.
const projected = model('ABC',[fd('A','B'),fd('B','C'),fd('C','A')]);
assert.equal(C.dependencyPreservation(projected,[['A','B'],['A','C']]).preserved,true);
const multi = model('ABCD',[fd('A','B'),fd('B','C'),fd('C','D')]);
const parts = [['A','B'],['B','C'],['C','D']];
assert.equal(C.losslessDecomposition(multi,parts).lossless,true);
assert.equal(C.dependencyPreservation(multi,parts).preserved,true);
assert.equal(C.losslessDecomposition(model('AB',[fd('','A')]),[['A'],['B']]).lossless,true);
const cyclicModel = model('ABC',[]), cyclicParts = [['A','B'],['B','C'],['A','C']];
const cyclic = C.losslessDecomposition(cyclicModel,cyclicParts);
assert.equal(cyclic.lossless,false,'Pairwise overlap alone does not establish a multiway lossless join');
assert.equal(C.verifyInstance(cyclicModel,cyclic.counterexample.rows).satisfies,true);
assert.equal(C.reconstructInstance(cyclicModel,cyclic.counterexample.rows,cyclicParts).equal,false);

const lossy = model('ABC',[fd('A','B')]), fragments = [['A','B'],['B','C']];
const failed = C.losslessDecomposition(lossy,fragments);
assert.equal(failed.lossless,false);
assert.equal(failed.witnessRow,-1);
assert.equal(C.verifyInstance(lossy,failed.counterexample.rows).satisfies,true);
const counter = C.reconstructInstance(lossy,failed.counterexample.rows,fragments);
assert.equal(counter.equal,false);
assert.ok(counter.spurious.some(row => JSON.stringify(row) === JSON.stringify(failed.counterexample.spuriousTuple)));
eq(counter.missing,[]);
const accidental = C.reconstructInstance(lossy,[{A:1,B:2,C:3}],fragments);
assert.equal(accidental.equal,true);
assert.equal(accidental.scope,'provided-instance-only','One successful sample does not prove losslessness');
assert.equal(failed.scope,'all-relations-under-declared-fds');

const data = [{A:1,B:'x',C:10,D:true},{A:2,B:'y',C:20,D:false},{A:2,B:'y',C:20,D:false}];
const reconstructed = C.reconstructInstance(multi,data,parts);
assert.equal(reconstructed.equal,true);
assert.equal(reconstructed.duplicateRowsRemoved,1,'The formal model uses sets, not SQL bags');
assert.equal(data.length,3);
assert.equal(C.verifyInstance(multi,data).satisfies,true);
const invalid = C.verifyInstance(lossy,[{A:1,B:2,C:3},{A:1,B:4,C:5}]);
assert.equal(invalid.satisfies,false);
eq(invalid.violations,[{fdId:'fd1',rows:[0,1],attributes:['B']}]);
assert.equal(C.verifyInstance(lossy,[]).satisfies,true,'The empty sample cannot establish a business rule');
eq(C.reconstructInstance(lossy,[],fragments).joined,[]);
const typed = C.reconstructInstance(model('AB',[]),[{A:1,B:'x'},{A:'1',B:'y'}],[['A','B']]);
assert.equal(typed.joined.length,2,'Scalar types remain distinct');

// Differential check: the general chase must agree with the binary lossless-join theorem.
// Every reported lossy case also produces a genuine FD-satisfying counterexample.
const attrs = ['A','B','C','D'];
const allParts = Array.from({length:15},(_,mask) => attrs.filter((_,i) => (mask+1)&(1<<i)));
let checked = 0, counterexamples = 0;
for (let sample=0;sample<24;sample++) {
  const fds = attrs.flatMap((attr,i) => sample&(1<<i) ? [fd(attr,attrs[(i+1)%4])] : []);
  if (sample >= 16) fds.push(fd('AB','D'));
  const m = model('ABCD',fds);
  for (let i=0;i<allParts.length;i++) for (let j=i;j<allParts.length;j++) {
    const a = allParts[i], b = allParts[j];
    if (!attrs.every(x => a.includes(x) || b.includes(x))) continue;
    const commonClosure = C.closure(m,a.filter(x => b.includes(x))).attributes;
    const expected = a.every(x => commonClosure.includes(x)) || b.every(x => commonClosure.includes(x));
    const chased = C.losslessDecomposition(m,[a,b]);
    assert.equal(chased.lossless,expected,`Binary theorem: sample ${sample}, fragments ${a}/${b}`);
    if (!expected) {
      assert.equal(C.verifyInstance(m,chased.counterexample.rows).satisfies,true);
      assert.equal(C.reconstructInstance(m,chased.counterexample.rows,[a,b]).equal,false);
      counterexamples++;
    }
    checked++;
  }
}

// Projection oracle: enumerate all implied projected FDs for small schemas, then
// compare preservation with closure under that explicit union (different algorithm).
for (let sample=0;sample<8;sample++) {
  const m = model('ABC',[...(sample&1 ? [fd('A','B')] : []),...(sample&2 ? [fd('B','C')] : []),...(sample&4 ? [fd('C','A')] : [])]);
  for (const d of [[['A','B'],['B','C']],[['A','B'],['A','C']],[['A'],['B'],['C']]]) {
    const projectedFds = [];
    for (const part of d) for (let mask=0;mask<2**part.length;mask++) {
      const left = part.filter((_,i) => mask&(1<<i));
      const right = C.closure(m,left).attributes.filter(x => part.includes(x) && !left.includes(x));
      if (right.length) projectedFds.push({left,right});
    }
    const projectedModel = model('ABC',projectedFds);
    const expected = m.dependencies.every(f => C.entails(projectedModel,f.left,f.right).implied);
    assert.equal(C.dependencyPreservation(m,d).preserved,expected);
  }
}

// Resource bounds are explicit; partial computation must never be labelled verified.
const many = Array.from({length:200},(_,i) => ({A:i,B:i}));
const bounded = C.reconstructInstance(model('AB',[]),many,[['A'],['B']]);
assert.equal(bounded.status,'limit-exceeded');
assert.equal(bounded.equal,null);
assert.equal(bounded.limit,10000);
const violations = C.verifyInstance(model('AB',[fd('','A')]),many);
assert.equal(violations.violationCount,19900);
assert.equal(violations.violations.length,200);
assert.equal(violations.violationsTruncated,true);
for (const value of [null,undefined,'',NaN,Infinity,{},[]]) {
  assert.throws(() => C.verifyInstance(model('A',[]),[{A:value}]),/non-NULL/);
}
assert.throws(() => C.closure({},[]),/createModel/);
assert.throws(() => C.createModel({attributes:['A','A']}),/distinct/);
assert.throws(() => model('AB',[fd('C','A')]),/known attributes/);
assert.throws(() => model('AB',[fd('A','')]),/nonempty/);
assert.throws(() => C.closure(lossy,['Z']),/known attributes/);
assert.throws(() => C.losslessDecomposition(lossy,[['A','B']]),/cover/);
assert.throws(() => C.losslessDecomposition(lossy,[[]]),/nonempty/);
assert.throws(() => C.createModel({attributes:Array.from({length:13},(_,i) => `A${i}`)}),/1–12/);
assert.equal(JSON.stringify(chain),saved,'Every proof leaves the model unchanged');
assert.equal(JSON.stringify(C.losslessDecomposition(bcnf,split)),JSON.stringify(proof),'Proof replay is deterministic');
console.log(`Relational dependency core: closure, minimal keys, projected FDs, chase, ${checked} binary theorem checks, ${counterexamples} counterexamples, set reconstruction, typed values and explicit limits passed.`);
