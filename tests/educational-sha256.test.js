const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto'),c={TextEncoder};vm.createContext(c);vm.runInContext(fs.readFileSync('simulation/educational-sha256.js','utf8'),c);
for(const value of ['', 'abc','a'.repeat(55),'a'.repeat(56),'a'.repeat(63),'a'.repeat(64),'a'.repeat(65),'a'.repeat(1000),'México · Bogotá 🧩','\u0000\u00ff\u{1f600}'])assert.equal(c.OracleEducationalHash.sha256(value),crypto.createHash('sha256').update(value).digest('hex'));
for(let length=0;length<350;length+=7){const value=Array.from({length},(_,i)=>String.fromCharCode(32+(i*17+length)%91)).join('');assert.equal(c.OracleEducationalHash.sha256(value),crypto.createHash('sha256').update(value).digest('hex'));}
assert.throws(()=>c.OracleEducationalHash.sha256('a'.repeat(1048577)));
console.log('Educational SHA-256: independently checked against Node crypto for UTF-8, padding boundaries, multiblock messages and input bound; not Oracle row hashing.');
