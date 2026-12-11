const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),c={globalThis:{}};
for(const f of ['renderer/buffer-cache-scene.js','renderer/premium-graphics-components.js','renderer/premium-execution-scene.js','renderer/legacy-premium-renderer.js','content/premium-lab-catalog.js','content/runbook-chapters.js'])vm.runInNewContext(fs.readFileSync(f,'utf8'),c);
const g=c.globalThis,d={a:[[1,'A']],b:[[101,1]],rows:[['A',101]]};for(let i=0;i<4;i++){const v=g.OraclePremiumLegacyRenderer.join('INNER',d,i,.5);assert.equal(v.event,null);assert.equal(v.objects.length,0);assert.equal(v.output.length,i===3?1:0);if(i===3)assert.equal(v.output,d.rows);}
const stages=[{msg:'Etapa declarada',block:3,rows:5,out:2}];const v=g.OraclePremiumLegacyRenderer.engine(stages,0,.5);assert.equal(v.phase,stages[0].msg);assert.equal(v.objects.length,0);assert.equal(v.event,null);assert.ok(v.nodes.find(n=>n.id==='results').lines[0].includes('2'));
assert.equal(g.oracleAcademyRunbook.chapters.length,15);assert.equal(new Set(g.oraclePremiumLabCatalog.map(l=>l.route)).size,g.oraclePremiumLabCatalog.length);
const loader=fs.readFileSync('assets/portal.js','utf8');assert.ok(loader.includes('runtimeScriptPromises.has(source)'));assert.ok(loader.includes('runtimeScriptPromises.set(source, request)'));
assert.ok(!fs.readFileSync('renderer/animated-data-flow-renderer.js','utf8').includes('<animateMotion'));
assert.ok(!fs.readFileSync('ui/presentation-mode.js','utf8').includes('requestAnimationFrame'),'Presentation follows the original controller updates');
console.log('Premium integration: fifteen chapters, native snapshots without fabricated events, unique catalog, idempotent loader and shared presentation clock.');

const port=g.OraclePremiumGraphics.datafilePort({x:12,y:190,w:260,h:390});assert.ok(Math.abs(port.x-240)<1e-9&&Math.abs(port.y-340)<1e-9,'Raster symbol ports scale from the approved SVG placement');
