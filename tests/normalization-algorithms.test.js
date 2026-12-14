const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),c={};vm.createContext(c);
vm.runInContext(fs.readFileSync('simulation/relational-dependency-core.js','utf8'),c);
const C=c.OracleRelationalDependencyCore,fd=(a,b)=>({left:[...a],right:[...b]}),model=(attrs,deps)=>C.createModel({attributes:[...attrs],dependencies:deps}),json=x=>JSON.parse(JSON.stringify(x));
const university=model('SAP',[fd('SA','P'),fd('P','A')]),n=C.normalForms(university,{atomic:true});
assert.equal(n.third,true);assert.equal(n.bcnf,false);assert.equal(n.second,true);
assert.deepEqual(json(n.keys),[['S','A'],['S','P']]);assert.ok(n.prime.includes('A'));
const split=C.decomposeBCNF(university);assert.equal(split.lossless.lossless,true);assert.equal(split.preservation.preserved,false);
const partial=model('ABCD',[fd('AB','C'),fd('A','D')]);assert.equal(C.normalForms(partial,{atomic:true}).second,false);
const transitive=model('ABC',[fd('A','B'),fd('B','C')]);assert.equal(C.normalForms(transitive,{atomic:true}).second,true);assert.equal(C.normalForms(transitive,{atomic:true}).third,false);
assert.equal(C.normalForms(transitive).first,null,'Atomicity is a domain declaration, not a deduction from FDs');
assert.equal(C.normalForms(transitive,{atomic:true}).higherForms,'not-verified-by-fd-classifier');
const redundant=model('ABCD',[fd('AB','CD'),fd('A','B'),fd('B','C'),fd('AC','D'),fd('D','D')]);
const cover=C.minimalCover(redundant),cm=C.createModel({attributes:redundant.attributes,dependencies:cover.dependencies});
for(const f of redundant.dependencies)assert.equal(C.entails(cm,f.left,f.right).implied,true);
for(const f of cm.dependencies){assert.equal(f.right.length,1);assert.equal(C.entails(redundant,f.left,f.right).implied,true);for(const attr of f.left)assert.equal(C.entails(cm,f.left.filter(x=>x!==attr),f.right).implied,false);}
for(let i=0;i<cm.dependencies.length;i++){const rest=C.createModel({attributes:cm.attributes,dependencies:cm.dependencies.filter((_,j)=>i!==j)});assert.equal(C.entails(rest,cm.dependencies[i].left,cm.dependencies[i].right).implied,false);}
const allSets=Array.from({length:16},(_,mask)=>['A','B','C','D'].filter((_,i)=>mask&(1<<i)));
for(let sample=0;sample<24;sample++){
 const original=model('ABCD',[...(sample&1?[fd('A','B')]:[]),...(sample&2?[fd('B','C')]:[]),...(sample&4?[fd('C','D')]:[]),...(sample&8?[fd('D','A')]:[]),...(sample>=16?[fd('AC','B')]:[])]);
 const cv=C.minimalCover(original),m=C.createModel({attributes:original.attributes,dependencies:cv.dependencies});
 for(const set of allSets)assert.deepEqual(json(C.closure(m,set).attributes),json(C.closure(original,set).attributes));
 const t=C.synthesize3NF(original);assert.equal(t.lossless.lossless,true);assert.equal(t.preservation.preserved,true);
 for(const part of t.fragments){const projected=[];for(const set of allSets.filter(s=>s.every(x=>part.includes(x)))){const right=C.closure(original,set).attributes.filter(x=>part.includes(x)&&!set.includes(x));if(right.length)projected.push({left:set,right});}const p=C.createModel({attributes:part,dependencies:projected});assert.equal(C.normalForms(p,{atomic:true}).third,true);}
 assert.equal(C.decomposeBCNF(original).lossless.lossless,true);
}
const hr=model('EHI',[]),rows=[{E:1,H:'SQL',I:'ES'},{E:1,H:'SQL',I:'EN'},{E:1,H:'PY',I:'ES'},{E:1,H:'PY',I:'EN'}];
assert.equal(C.verifyMultivaluedDependency(hr,rows,['E'],['H']).satisfies,true);
const broken=C.verifyMultivaluedDependency(hr,rows.slice(0,3),['E'],['H']);assert.equal(broken.satisfies,false);assert.deepEqual(json(broken.missing),[{E:1,H:'PY',I:'EN'}]);
assert.equal(C.verifyMultivaluedDependency(hr,rows,[],['E','H','I']).trivial,true);
const constants=model('AB',[fd('','AB')]);assert.equal(C.synthesize3NF(constants).lossless.lossless,true);assert.equal(C.synthesize3NF(model('ABC',[])).preservation.preserved,true);
console.log('Normalization algorithms: 2NF/3NF/BCNF over F+, prime attributes, minimal cover equivalence/minimality, 3NF synthesis, lossless BCNF, MVD instance witnesses and explicit proof scope passed.');
