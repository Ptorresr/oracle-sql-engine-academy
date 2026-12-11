const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const c={globalThis:{}};
for(const file of ['renderer/buffer-cache-scene.js','renderer/premium-graphics-components.js','renderer/premium-execution-scene.js','renderer/premium-concept-graphics.js'])vm.runInNewContext(fs.readFileSync(file,'utf8'),c);
const html=fs.readFileSync('index.html','utf8');
const values=html.slice(html.indexOf('const clients='),html.indexOf('const types='));
const dataset=html.slice(html.indexOf('function dataset('),html.indexOf('function sql('));
vm.runInNewContext(values+dataset+';globalThis.dataset=dataset',c);
const R=c.globalThis.OraclePremiumConceptGraphics,D=c.globalThis.dataset;
const all=[];
for(const [type,count,nulls]of [['INNER',3,0],['LEFT',4,1],['RIGHT',4,1],['FULL',5,2],['CROSS',12,0],['SELF',3,1]]){
 const d=D(type),before=JSON.stringify(d);assert.equal(d.rows.length,count);let n=0;
 for(let i=0;i<count;i++)for(let p=0;p<4;p++){
  const v=R.snapshot(type,d,p,i);assert.equal(v.count,count);assert.deepEqual(v.result,d.rows[i]);assert.equal(v.phase,p);assert.equal(v.hasNull,d.rows[i].some(x=>x===null));
  if(p===3)n+=Number(v.hasNull);
  if(v.left>=0)assert.equal(d.a[v.left][1],d.rows[i][0]);
  if(v.right>=0)assert.equal(d.b[v.right][type==='SELF'?1:0],d.rows[i][1]);
  if(type==='CROSS'){assert.equal(v.unmatchedA.length,0);assert.equal(v.unmatchedB.length,0);assert.ok(v.condition.includes('SIN ON'));}
  const svg=R.join(type,d,p,i);assert.ok(svg.includes('premium-metal-module'));assert.ok(svg.includes('buffer-data-pipeline'));assert.ok(!svg.includes('data-source-node="undefined"'));assert.ok(!svg.includes('data-target-node="undefined"'));assert.ok(!/animateMotion|<animate\b|setInterval|requestAnimationFrame/.test(svg));all.push(...[...svg.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]));
 }
 assert.equal(n,nulls);assert.equal(JSON.stringify(d),before);
}
assert.equal(all.length,new Set(all).size,'All six cards and rerenders isolate their SVG paint servers');
assert.ok(R.join('INNER',{a:[[1,'<script>']],b:[[2,1,5]],ah:['<img>'],bh:['ID'],rows:[['<script>',2,5]],rh:['NAME']},3).includes('&lt;script&gt;'));
for(const file of ['ui/premium-concept-guide.js','ui/premium-visual-unification.js'])new vm.Script(fs.readFileSync(file,'utf8'));
console.log('Premium conceptual JOIN guide: native six datasets, all result rows, NULL/provenance, CROSS without false mismatches, isolated SVGs and no extra timeline.');
