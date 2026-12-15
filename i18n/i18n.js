/* Local, dependency-free internationalization. Educational models remain locale-neutral. */
((root, factory) => {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root?.document) root.OracleI18n = api;
})(typeof globalThis === 'object' ? globalThis : this, root => {
  'use strict';
  const storageKey = 'oracle-sql-academy.language.v1';
  const supported = Object.freeze(['es', 'en', 'pt-BR']);
  const registry = new Map();
  const bySource = new Map();
  const patterns = [];
  const missingKeys = new Set();
  const unknownSources = new Set();
  const listeners = new Set();
  const escapePattern = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const normalize = value => {
    const tag = String(value || '').toLowerCase();
    if (tag === 'es' || tag.startsWith('es-')) return 'es';
    if (tag === 'en' || tag.startsWith('en-')) return 'en';
    if (tag === 'pt' || tag.startsWith('pt-')) return 'pt-BR';
    return null;
  };
  const initial = () => {
    try {
      const saved = root.localStorage?.getItem(storageKey);
      if (supported.includes(saved)) return saved;
    } catch { /* Local storage is optional. */ }
    for (const value of root.navigator?.languages || [root.navigator?.language]) {
      const locale = normalize(value);
      if (locale) return locale;
    }
    return 'es';
  };
  let locale = initial();
  if (root.document) root.document.documentElement.lang = locale;

  function register(namespace, messages) {
    for (const [id, item] of Object.entries(messages)) {
      const key = `${namespace}.${id}`;
      if (registry.has(key)) throw Error(`Duplicate translation ID: ${key}`);
      if (!item || typeof item.source !== 'string') throw Error(`Missing source: ${key}`);
      const record = Object.freeze({ ...item });
      registry.set(key, record);
      if (item.source.includes('{')) {
        const names = [...item.source.matchAll(/\{([a-zA-Z][\w]*)\}/g)].map(match => match[1]);
        const regex = new RegExp('^' + item.source.split(/\{[a-zA-Z][\w]*\}/).map(escapePattern).join('(.+?)') + '$');
        patterns.push({ key, names, regex });
      } else if (!bySource.has(item.source)) bySource.set(item.source, key);
    }
  }
  function interpolate(message, params) {
    return String(message).replace(/\{([a-zA-Z][\w]*)\}/g, (_, name) => params?.[name] === undefined ? `{${name}}` : String(params[name]));
  }
  function t(key, params = {}) {
    const entry = registry.get(key);
    if (!entry) { missingKeys.add(key); return key; }
    let message = entry[locale] ?? entry.es ?? entry.source;
    if (entry[locale] === undefined && locale !== 'es') missingKeys.add(`${locale}:${key}`);
    if (message && typeof message === 'object') {
      const count = Number(params.count);
      const form = new Intl.PluralRules(locale).select(count);
      message = message[form] ?? message.other ?? message.one;
    }
    return interpolate(message, params);
  }
  function translateSource(raw) {
    const value = String(raw);
    const match = /^(\s*)([\s\S]*?)(\s*)$/.exec(value);
    const source = match[2];
    if (!source) return value;
    const exact = bySource.get(source);
    if (exact) return match[1] + t(exact) + match[3];
    const titleSuffix = ' · Oracle AI Database Academy';
    if (source.endsWith(titleSuffix)) {
      const heading = source.slice(0, -titleSuffix.length);
      const localized = translateSource(heading);
      if (localized !== heading) return match[1] + localized + titleSuffix + match[3];
    }
    const numbered = /^(\d{2}\s*·\s*)(.+)$/.exec(source);
    if (numbered) {
      const rest = translateSource(numbered[2]);
      if (rest !== numbered[2]) return match[1] + numbered[1] + rest + match[3];
    }
    for (const pattern of patterns) {
      const parts = pattern.regex.exec(source);
      if (parts) return match[1] + t(pattern.key, Object.fromEntries(pattern.names.map((name, i) => [name, parts[i + 1]]))) + match[3];
    }
    if (/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/.test(source) && !root.OracleI18nGlossary?.terms.has(source)) unknownSources.add(source);
    return value;
  }
  function setLocale(next, persist = true) {
    const chosen = normalize(next) || 'es';
    const changed = locale !== chosen;
    locale = chosen;
    if (root.document) root.document.documentElement.lang = locale;
    if (persist) try { root.localStorage?.setItem(storageKey, locale); } catch { /* Best effort. */ }
    if (changed) for (const listener of listeners) listener(locale);
    return locale;
  }
  function onChange(listener) { listeners.add(listener); return () => listeners.delete(listener); }
  function report() {
    const incomplete = [];
    for (const [key, entry] of registry) for (const language of supported) if (entry[language] === undefined) incomplete.push(`${language}:${key}`);
    return { locale, registered: registry.size, incomplete, missingKeys: [...missingKeys], unknownSources: [...unknownSources] };
  }
  return Object.freeze({ storageKey, supported, normalize, register, t, translateSource, setLocale, onChange,
    get locale() { return locale; },
    formatNumber: (value, options) => new Intl.NumberFormat(locale, options).format(value),
    formatDate: (value, options) => new Intl.DateTimeFormat(locale, options).format(value),
    report });
});
