/* Metadata coverage report; runtime OracleI18n.report() also records visible DOM text. */
const fs = require('node:fs');
const vm = require('node:vm');
const context = { navigator: { languages: ['en-US'] }, document: { documentElement: {} } };
vm.createContext(context);
for (const file of [
  'i18n/i18n.js', 'i18n/glossary.js',
  'i18n/locales/common.js', 'i18n/locales/catalog.js',
  'i18n/locales/chapters.js', 'i18n/locales/normalization.js',
  'content/master-release-catalog.js', 'content/expert-release-catalog.js',
  'content/academy-learning-paths.js', 'content/normalization-cases.js',
  'content/normalization-forms.js',
]) vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });

const narrative = new Set([
  'title', 'label', 'description', 'what', 'how', 'why', 'limit', 'prerequisites',
  'definition', 'simple', 'requirements', 'incorrect', 'dependencies', 'keys',
  'transformation', 'result', 'advantage', 'exercise', 'question', 'explanation',
  'summary', 'hint', 'solution', 'note', 'goal',
]);
const listNarrative = new Set(['goals', 'rules', 'anomalies']);
const candidates = new Map();
function collect(value, path = '', parentKey = '') {
  if (typeof value === 'string') {
    if ((narrative.has(parentKey) || listNarrative.has(parentKey)) && /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/.test(value)) {
      if (!candidates.has(value)) candidates.set(value, path);
    }
    return;
  }
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) return value.forEach((item, index) => collect(item, `${path}[${index}]`, parentKey));
  for (const [key, item] of Object.entries(value)) collect(item, `${path}.${key}`, key);
}
collect(context.oracleMasterReleaseCatalog.modules, 'master');
collect(context.oracleExpertReleaseCatalog.modules, 'expert');
collect(context.oracleAcademyLearningCatalog.areas, 'areas');
collect(context.oracleAcademyLearningCatalog.paths, 'paths');
collect(context.oracleNormalizationCases, 'normalizationCases');
collect(context.oracleNormalizationForms, 'normalizationForms');
for (const source of candidates.keys()) context.OracleI18n.translateSource(source);
const result = context.OracleI18n.report();
const missing = result.unknownSources.map(source => ({ source, location: candidates.get(source) }));
const report = { metadataSources: candidates.size, registered: result.registered, missing: missing.length, missingTranslations: result.incomplete, items: missing };
if (process.argv.includes('--json')) process.stdout.write(JSON.stringify(report, null, 2) + '\n');
else {
  console.log(`i18n metadata: ${candidates.size} source strings; ${result.registered} registered translations; ${missing.length} missing source mappings.`);
  for (const item of missing.slice(0, 20)) console.log(`${item.location}: ${item.source}`);
  if (missing.length > 20) console.log(`… ${missing.length - 20} additional strings; use --json for the full report.`);
}
