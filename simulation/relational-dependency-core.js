(() => {
  'use strict';

  // Classical finite relations under set semantics. This is not an Oracle SQL engine.
  const limits = Object.freeze({attributes:12, dependencies:64, fragments:12, rows:200, joinedRows:10000, violationWitnesses:200});
  const models = new WeakSet();
  const freeze = value => {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  const subset = (a,b) => a.every(x => b.includes(x));
  const sameValue = (a,b) => a === b;
  const ordered = (model,values) => model.attributes.filter(x => values.includes(x));
  const identifier = x => typeof x === 'string' && /^[A-Za-z][A-Za-z0-9_]{0,31}$/.test(x);
  function requireModel(model) {
    if (!models.has(model)) throw new TypeError('Use createModel() before analysis.');
  }
  function attributes(model,values,label,allowEmpty=true) {
    if (!Array.isArray(values) || (!allowEmpty && !values.length) || values.some(x => !model.attributes.includes(x))) {
      throw new TypeError(`${label}: expected known attributes${allowEmpty ? '' : ' (nonempty)'}.`);
    }
    return ordered(model,values);
  }
  function createModel({attributes:attrs,dependencies=[]}={}) {
    if (!Array.isArray(attrs) || !attrs.length || attrs.length > limits.attributes ||
        attrs.some(x => !identifier(x)) || new Set(attrs).size !== attrs.length) {
      throw new TypeError(`Expected 1–${limits.attributes} distinct attribute identifiers.`);
    }
    if (!Array.isArray(dependencies) || dependencies.length > limits.dependencies) {
      throw new TypeError(`Expected at most ${limits.dependencies} functional dependencies.`);
    }
    const model = {attributes:[...attrs],dependencies:[]}, ids = new Set();
    model.dependencies = dependencies.map((fd,i) => {
      if (!fd || typeof fd !== 'object') throw new TypeError('Invalid functional dependency.');
      const id = fd.id === undefined ? `fd${i+1}` : fd.id;
      if (!identifier(id) || ids.has(id)) throw new TypeError('Dependency IDs must be distinct identifiers.');
      ids.add(id);
      return {id,left:attributes(model,fd.left,'FD determinant'),right:attributes(model,fd.right,'FD dependent',false)};
    });
    models.add(model);
    return freeze(model);
  }
  function close(model,seed) {
    let result = [...seed], changed = true;
    const derivation = [];
    while (changed) {
      changed = false;
      for (const fd of model.dependencies) {
        if (!subset(fd.left,result)) continue;
        const added = fd.right.filter(x => !result.includes(x));
        if (!added.length) continue;
        const before = result;
        result = ordered(model,[...result,...added]);
        derivation.push({fdId:fd.id,before,added,after:result});
        changed = true;
      }
    }
    return {attributes:result,derivation};
  }
  function closure(model,seed) {
    requireModel(model);
    return freeze(close(model,attributes(model,seed,'Closure seed')));
  }
  function entails(model,left,right) {
    requireModel(model);
    const proof = close(model,attributes(model,left,'FD determinant'));
    return freeze({implied:subset(attributes(model,right,'FD dependent'),proof.attributes),...proof});
  }
  function candidateKeys(model) {
    requireModel(model);
    const keys = [], attrs = model.attributes;
    function visit(start,size,seed) {
      if (keys.some(key => subset(key,seed))) return;
      if (!size) {
        if (close(model,seed).attributes.length === attrs.length) keys.push([...seed]);
        return;
      }
      for (let i=start;i<=attrs.length-size;i++) visit(i+1,size-1,[...seed,attrs[i]]);
    }
    for (let size=0;size<=attrs.length;size++) visit(0,size,[]);
    return freeze(keys);
  }
  function decomposition(model,fragments) {
    if (!Array.isArray(fragments) || !fragments.length || fragments.length > limits.fragments) {
      throw new TypeError(`Expected 1–${limits.fragments} decomposition fragments.`);
    }
    const parts = fragments.map(f => attributes(model,f,'Fragment',false));
    if (!subset(model.attributes,parts.flat())) throw new TypeError('Decomposition must cover the whole schema.');
    return parts;
  }
  function dependencyPreservation(model,fragments) {
    requireModel(model);
    const parts = decomposition(model,fragments);
    const checks = model.dependencies.map(fd => {
      let result = [...fd.left], changed = true;
      const derivation = [];
      // Fixed point under the union of the projected FDs, without materializing F+.
      while (changed) {
        changed = false;
        parts.forEach((part,fragment) => {
          const seed = result.filter(x => part.includes(x));
          const proof = close(model,seed);
          const added = proof.attributes.filter(x => part.includes(x) && !result.includes(x));
          if (!added.length) return;
          result = ordered(model,[...result,...added]);
          derivation.push({fragment,seed,added,after:result,closureProof:proof.derivation});
          changed = true;
        });
      }
      return {fdId:fd.id,preserved:subset(fd.right,result),attributes:result,derivation};
    });
    return freeze({scope:'all-relations-under-declared-fds',preserved:checks.every(c => c.preserved),checks});
  }
  function losslessDecomposition(model,fragments) {
    requireModel(model);
    const parts = decomposition(model,fragments), attrs = model.attributes;
    const distinguished = attrs.map((_,i) => `a:${i}`), parent = new Map();
    const tableau = parts.map((part,row) => attrs.map((attr,col) => part.includes(attr) ? distinguished[col] : `b:${row}:${col}`));
    for (const row of tableau) for (const cell of row) parent.set(cell,cell);
    const find = symbol => {
      let root = symbol;
      while (parent.get(root) !== root) root = parent.get(root);
      return root;
    };
    const snapshot = () => tableau.map(row => row.map(find));
    const initial = snapshot(), derivation = [];
    let changed = true;
    while (changed) {
      changed = false;
      for (const fd of model.dependencies) {
        const left = fd.left.map(x => attrs.indexOf(x));
        for (let a=0;a<tableau.length;a++) for (let b=a+1;b<tableau.length;b++) {
          if (!left.every(col => find(tableau[a][col]) === find(tableau[b][col]))) continue;
          for (const attr of fd.right) {
            const col = attrs.indexOf(attr), x = find(tableau[a][col]), y = find(tableau[b][col]);
            if (x === y) continue;
            const keep = x === distinguished[col] || y === distinguished[col] ? distinguished[col] : [x,y].sort()[0];
            parent.set(keep === x ? y : x,keep);
            derivation.push({fdId:fd.id,rows:[a,b],attribute:attr,merged:[x,y],symbol:keep,tableau:snapshot()});
            changed = true;
          }
        }
      }
    }
    const final = snapshot(), witnessRow = final.findIndex(row => row.every((cell,col) => cell === distinguished[col]));
    const lossless = witnessRow !== -1;
    const asRow = row => Object.fromEntries(attrs.map((attr,col) => [attr,row[col]]));
    return freeze({scope:'all-relations-under-declared-fds',lossless,initial,final,derivation,witnessRow,
      counterexample:lossless ? null : {rows:final.map(asRow),spuriousTuple:asRow(distinguished)}});
  }
  function instance(model,rows) {
    if (!Array.isArray(rows) || rows.length > limits.rows) throw new TypeError(`Expected at most ${limits.rows} rows.`);
    return rows.map(row => {
      if (!row || typeof row !== 'object' || Array.isArray(row)) throw new TypeError('Expected a row object.');
      return Object.fromEntries(model.attributes.map(attr => {
        const value = row[attr];
        if (!Object.hasOwn(row,attr) || !['string','number','boolean'].includes(typeof value) || value === '' ||
            (typeof value === 'number' && !Number.isFinite(value))) {
          throw new TypeError('Classical FD instances require complete, non-NULL, nonempty scalar values.');
        }
        return [attr,value];
      }));
    });
  }
  function verifyInstance(model,rows) {
    requireModel(model);
    const data = instance(model,rows), violations = [];
    let violationCount = 0;
    for (const fd of model.dependencies) for (let a=0;a<data.length;a++) for (let b=a+1;b<data.length;b++) {
      if (fd.left.every(attr => sameValue(data[a][attr],data[b][attr]))) {
        const different = fd.right.filter(attr => !sameValue(data[a][attr],data[b][attr]));
        if (different.length) {
          violationCount++;
          if (violations.length < limits.violationWitnesses) violations.push({fdId:fd.id,rows:[a,b],attributes:different});
        }
      }
    }
    return freeze({scope:'provided-instance-only',satisfies:!violationCount,violationCount,
      violationsTruncated:violationCount > violations.length,violations});
  }
  const tupleKey = (row,attrs) => JSON.stringify(attrs.map(attr => row[attr]));
  const unique = (rows,attrs) => [...new Map(rows.map(row => [tupleKey(row,attrs),row])).values()];
  function reconstructInstance(model,rows,fragments) {
    requireModel(model);
    const data = instance(model,rows), parts = decomposition(model,fragments), attrs = model.attributes;
    const original = unique(data,attrs);
    const projections = parts.map(part => unique(original.map(row => Object.fromEntries(part.map(attr => [attr,row[attr]]))),part));
    let joined = [{}], known = [];
    for (let i=0;i<parts.length;i++) {
      const part = parts[i], common = part.filter(attr => known.includes(attr));
      const nextAttrs = ordered(model,[...known,...part]), next = new Map();
      for (const a of joined) for (const b of projections[i]) {
        if (!common.every(attr => sameValue(a[attr],b[attr]))) continue;
        const row = {...a,...b};
        next.set(tupleKey(row,nextAttrs),row);
        if (next.size > limits.joinedRows) return freeze({scope:'provided-instance-only',status:'limit-exceeded',
          limit:limits.joinedRows,stage:i,projections,equal:null});
      }
      joined = [...next.values()];
      known = nextAttrs;
    }
    const originalKeys = new Set(original.map(row => tupleKey(row,attrs)));
    const joinedKeys = new Set(joined.map(row => tupleKey(row,attrs)));
    const spurious = joined.filter(row => !originalKeys.has(tupleKey(row,attrs)));
    const missing = original.filter(row => !joinedKeys.has(tupleKey(row,attrs)));
    return freeze({scope:'provided-instance-only',status:'verified-instance',equal:!spurious.length && !missing.length,
      duplicateRowsRemoved:data.length-original.length,projections,joined,spurious,missing});
  }

  function subsets(values) {
    return Array.from({length:2**values.length},(_,mask) => values.filter((_,i) => mask & 2**i));
  }
  function normalForms(model,{atomic=false}={}) {
    requireModel(model);
    const keys = candidateKeys(model), prime = ordered(model,keys.flat()), violations = {second:[],third:[],bcnf:[]};
    const counts = {second:0,third:0,bcnf:0};
    for (const left of subsets(model.attributes)) {
      const proof = close(model,left), superkey = proof.attributes.length === model.attributes.length;
      for (const right of proof.attributes.filter(x => !left.includes(x))) {
        const item = {left,right,proof:proof.derivation};
        const partial = !prime.includes(right) && keys.some(key => left.length < key.length && subset(left,key));
        for (const [kind,fails] of Object.entries({second:partial,third:!superkey && !prime.includes(right),bcnf:!superkey})) {
          if (fails) { counts[kind]++; if (violations[kind].length < 128) violations[kind].push(item); }
        }
      }
    }
    return freeze({scope:'all-relations-under-declared-fds',atomicity:atomic?'declared-domain-atomicity':'not-verified',
      keys,prime,nonprime:model.attributes.filter(x => !prime.includes(x)),
      first:atomic?true:null,second:atomic?!counts.second:null,third:atomic?!counts.third:null,bcnf:atomic?!counts.bcnf:null,
      violations,violationCounts:counts,higherForms:'not-verified-by-fd-classifier'});
  }
  function minimalCover(model) {
    requireModel(model);
    let work = model.dependencies.flatMap(fd => fd.right.filter(attr => !fd.left.includes(attr)).map(attr => ({left:[...fd.left],right:[attr]})));
    work = [...new Map(work.map(fd => [JSON.stringify([fd.left,fd.right]),fd])).values()];
    const derivation = [];
    let changed = true;
    while (changed) {
      changed = false;
      for (let i=0;i<work.length;i++) {
        const fd = work[i];
        for (const attr of [...fd.left]) {
          const reduced = fd.left.filter(x => x !== attr);
          if (close({...model,dependencies:work},reduced).attributes.includes(fd.right[0])) {
            derivation.push({operation:'remove-extraneous',attribute:attr,before:[...fd.left],right:[...fd.right],after:reduced});
            fd.left = reduced; changed = true;
          }
        }
      }
      for (let i=work.length-1;i>=0;i--) {
        const fd = work[i], remaining = work.filter((_,j) => j !== i);
        if (close({...model,dependencies:remaining},fd.left).attributes.includes(fd.right[0])) {
          derivation.push({operation:'remove-redundant',left:[...fd.left],right:[...fd.right]});
          work.splice(i,1); changed = true;
        }
      }
    }
    return freeze({scope:'all-relations-under-declared-fds',dependencies:work.map((fd,i) => ({id:`cover${i+1}`,...fd})),derivation});
  }
  function synthesize3NF(model) {
    requireModel(model);
    const cover = minimalCover(model), grouped = new Map();
    for (const fd of cover.dependencies) {
      const key = JSON.stringify(fd.left);
      grouped.set(key,ordered(model,[...(grouped.get(key)||[]),...fd.left,...fd.right]));
    }
    let fragments = [...grouped.values()].filter((part,i,all) => !all.some((other,j) => i!==j && subset(part,other) && (part.length<other.length || j<i)));
    const keys = candidateKeys(model);
    if (!keys.some(key => fragments.some(part => subset(key,part)))) fragments.push([...keys[0]]);
    // A schema entirely fixed by empty determinants still needs its nonempty relation.
    if (!fragments.length || fragments.every(part => !part.length)) fragments = [[...model.attributes]];
    if (fragments.length > limits.fragments) throw new RangeError('Synthesis exceeds the supported fragment limit.');
    return freeze({fragments,cover,lossless:losslessDecomposition(model,fragments),preservation:dependencyPreservation(model,fragments)});
  }
  function decomposeBCNF(model) {
    requireModel(model);
    let fragments = [[...model.attributes]];
    const derivation = [];
    for (let i=0;i<fragments.length;i++) {
      const part = fragments[i];
      const violation = subsets(part).map(left => ({left,closure:close(model,left).attributes.filter(x => part.includes(x))}))
        .find(fd => fd.closure.length < part.length && fd.closure.some(x => !fd.left.includes(x)));
      if (!violation) continue;
      const removed = violation.closure.filter(x => !violation.left.includes(x));
      const a = violation.closure, b = part.filter(x => !removed.includes(x));
      derivation.push({before:part,left:violation.left,right:removed,after:[a,b]});
      fragments.splice(i,1,a,b); i--;
      if (fragments.length > limits.fragments) throw new RangeError('BCNF decomposition exceeds the supported fragment limit.');
    }
    return freeze({fragments,derivation,lossless:losslessDecomposition(model,fragments),preservation:dependencyPreservation(model,fragments)});
  }
  function verifyMultivaluedDependency(model,rows,left,right) {
    requireModel(model);
    const data = unique(instance(model,rows),model.attributes), x = attributes(model,left,'MVD determinant'), y = attributes(model,right,'MVD dependent');
    const z = model.attributes.filter(attr => !x.includes(attr) && !y.includes(attr));
    const keys = new Set(data.map(row => tupleKey(row,model.attributes))), missing = new Map();
    for (const a of data) for (const b of data) if (x.every(attr => sameValue(a[attr],b[attr]))) {
      const row = Object.fromEntries(model.attributes.map(attr => [attr,z.includes(attr)?b[attr]:a[attr]]));
      const key = tupleKey(row,model.attributes);
      if (!keys.has(key)) missing.set(key,row);
    }
    return freeze({scope:'provided-instance-only',satisfies:!missing.size,trivial:subset(y,x)||!z.length,missingCount:missing.size,
      missing:[...missing.values()].slice(0,limits.violationWitnesses)});
  }
  globalThis.OracleRelationalDependencyCore = freeze({limits,createModel,closure,entails,candidateKeys,
    dependencyPreservation,losslessDecomposition,verifyInstance,reconstructInstance,normalForms,minimalCover,synthesize3NF,decomposeBCNF,verifyMultivaluedDependency});
})();
