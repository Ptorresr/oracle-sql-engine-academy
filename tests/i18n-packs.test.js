const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const context = { navigator: { languages: ['es-MX'] }, document: { documentElement: {} } };
vm.createContext(context);
for (const file of [
  'i18n/i18n.js', 'i18n/glossary.js', 'i18n/locales/common.js',
  'i18n/locales/catalog.js', 'i18n/locales/chapters.js',
  'i18n/locales/normalization.js',
]) vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
const i18n = context.OracleI18n;
assert.deepEqual(Array.from(i18n.report().incomplete), []);
assert.ok(i18n.report().registered >= 200);
assert.equal(i18n.translateSource('Data Modeling & Normalization'), 'Modelado de datos y normalización');
i18n.setLocale('en');
assert.equal(i18n.translateSource('01 · Diseñar'), '01 · Design');
assert.equal(i18n.translateSource('¿Qué es? · Oracle AI Database Academy'), 'What is it? · Oracle AI Database Academy');
assert.equal(i18n.translateSource('02 · Universidad · 3NF / BCNF'), '02 · University · 3NF / BCNF');
assert.equal(i18n.translateSource('7 capítulos'), '7 chapters');
i18n.setLocale('pt-BR');
assert.equal(i18n.translateSource('01 · Diseñar'), '01 · Projetar');
assert.equal(i18n.translateSource('02 · Universidad · 3NF / BCNF'), '02 · Universidade · 3NF / BCNF');
assert.equal(i18n.translateSource('7 capítulos'), '7 capítulos');
assert.equal(i18n.translateSource('HASH JOIN'), 'HASH JOIN');
console.log('i18n-packs: passed');
