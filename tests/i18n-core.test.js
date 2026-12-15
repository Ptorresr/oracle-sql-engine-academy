const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('i18n/i18n.js', 'utf8');
function runtime({ saved = null, languages = ['es-MX'] } = {}) {
  const entries = new Map(saved ? [['oracle-sql-academy.language.v1', saved]] : []);
  const context = {
    navigator: { languages },
    localStorage: { getItem: key => entries.get(key) ?? null, setItem: (key, value) => entries.set(key, value) },
    document: { documentElement: { lang: '' } },
  };
  vm.runInNewContext(source, context);
  return { api: context.OracleI18n, context, entries };
}

{
  const { api, context, entries } = runtime({ saved: 'pt-BR', languages: ['en-US'] });
  assert.equal(api.locale, 'pt-BR');
  assert.equal(context.document.documentElement.lang, 'pt-BR');
  api.register('test', {
    message: { source: 'Hola {name}', es: 'Hola {name}', en: 'Hello {name}', 'pt-BR': 'Olá {name}' },
    chapters: { source: '{count} capítulos', es: { one: '{count} capítulo', other: '{count} capítulos' }, en: { one: '{count} chapter', other: '{count} chapters' }, 'pt-BR': { one: '{count} capítulo', other: '{count} capítulos' } },
  });
  assert.equal(api.t('test.message', { name: 'SQL' }), 'Olá SQL');
  assert.equal(api.translateSource('  Hola Ana  '), '  Olá Ana  ');
  assert.equal(api.t('test.chapters', { count: 1 }), '1 capítulo');
  assert.equal(api.t('test.chapters', { count: 3 }), '3 capítulos');
  api.setLocale('en-US');
  assert.equal(api.locale, 'en');
  assert.equal(entries.get(api.storageKey), 'en');
  assert.equal(api.translateSource('Hola Ana'), 'Hello Ana');
  assert.equal(api.t('test.chapters', { count: 1 }), '1 chapter');
  assert.equal(api.formatNumber(1234.5, { maximumFractionDigits: 1 }), '1,234.5');
  assert.equal(api.formatDate(new Date(Date.UTC(2026, 11, 14)), { timeZone: 'UTC', year: 'numeric' }), '2026');
  assert.equal(context.document.documentElement.lang, 'en');
  assert.deepEqual(Array.from(api.report().incomplete), []);
}
{
  const { api } = runtime({ languages: ['fr-FR', 'pt-PT'] });
  assert.equal(api.locale, 'pt-BR');
  api.register('missing', { text: { source: 'Texto', es: 'Texto', en: 'Text' } });
  assert.deepEqual(Array.from(api.report().incomplete), ['pt-BR:missing.text']);
  assert.equal(api.t('missing.text'), 'Texto');
  assert.ok(api.report().missingKeys.includes('pt-BR:missing.text'));
}
{
  const { api, entries } = runtime({ languages: ['fr-FR'] });
  assert.equal(api.locale, 'es');
  api.setLocale('es');
  assert.equal(entries.get(api.storageKey), 'es');
  assert.equal(api.normalize('es-AR'), 'es');
  assert.equal(api.normalize('en-GB'), 'en');
  assert.equal(api.normalize('pt-PT'), 'pt-BR');
}
console.log('i18n-core: passed');
