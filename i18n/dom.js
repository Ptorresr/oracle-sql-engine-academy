(() => {
  'use strict';
  const i18n = globalThis.OracleI18n;
  if (!i18n) return;
  const originalText = new WeakMap(), renderedText = new WeakMap();
  const originalAttrs = new WeakMap(), renderedAttrs = new WeakMap();
  const attributes = ['aria-label', 'aria-description', 'title', 'placeholder', 'alt'];
  const skip = node => node.parentElement?.closest('pre, code, script, style, textarea, [data-i18n-skip]');

  function textNode(node) {
    if (skip(node)) return;
    const current = node.nodeValue;
    if (!originalText.has(node) || current !== renderedText.get(node)) originalText.set(node, current);
    const translated = i18n.translateSource(originalText.get(node));
    renderedText.set(node, translated);
    if (current !== translated) node.nodeValue = translated;
  }
  function elementAttrs(element) {
    if (element.closest('pre, code, script, style, textarea, [data-i18n-skip]')) return;
    let originals = originalAttrs.get(element), rendered = renderedAttrs.get(element);
    if (!originals) { originals = new Map(); originalAttrs.set(element, originals); }
    if (!rendered) { rendered = new Map(); renderedAttrs.set(element, rendered); }
    for (const attr of attributes) {
      if (!element.hasAttribute(attr)) continue;
      const current = element.getAttribute(attr);
      if (!originals.has(attr) || current !== rendered.get(attr)) originals.set(attr, current);
      const translated = i18n.translateSource(originals.get(attr));
      rendered.set(attr, translated);
      if (current !== translated) element.setAttribute(attr, translated);
    }
  }
  function translateTree(root) {
    if (root.nodeType === Node.TEXT_NODE) { textNode(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    if (root.nodeType === Node.ELEMENT_NODE) elementAttrs(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.nodeType === Node.TEXT_NODE) textNode(node);
      else elementAttrs(node);
    }
  }
  function picker() {
    const top = document.querySelector('.top');
    if (!top || document.getElementById('languageSelect')) return;
    const label = document.createElement('label');
    label.className = 'language-picker';
    label.dataset.i18nSkip = '';
    label.htmlFor = 'languageSelect';
    label.innerHTML = '<span class="language-icon" aria-hidden="true">◎</span><span class="language-label"></span><select id="languageSelect"><option value="es">Español · ES</option><option value="en">English · EN</option><option value="pt-BR">Português (Brasil) · PT-BR</option></select>';
    const selector = label.querySelector('select');
    const sync = () => {
      const labels = { es: ['Idioma', 'Idioma:'], en: ['Language', 'Language:'], 'pt-BR': ['Idioma', 'Idioma:'] };
      label.querySelector('.language-label').textContent = labels[i18n.locale][0];
      selector.value = i18n.locale;
      selector.setAttribute('aria-label', `${labels[i18n.locale][1]} ${selector.selectedOptions[0].textContent}`);
    };
    selector.addEventListener('change', () => i18n.setLocale(selector.value));
    i18n.onChange(sync);
    top.insertBefore(label, document.getElementById('resetProgress'));
    sync();
  }
  function install() {
    picker();
    translateTree(document.body);
    translateTree(document.querySelector('title'));
    i18n.onChange(() => {
      translateTree(document.body);
      translateTree(document.querySelector('title'));
      document.dispatchEvent(new CustomEvent('academy:locale-change', { detail: { locale: i18n.locale } }));
    });
    const observer = new MutationObserver(changes => {
      for (const change of changes) {
        if (change.type === 'characterData') textNode(change.target);
        else if (change.type === 'attributes') elementAttrs(change.target);
        else for (const node of change.addedNodes) translateTree(node);
      }
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: attributes });
    const title = document.querySelector('title');
    if (title) observer.observe(title, { subtree: true, childList: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, { once: true });
  else install();
})();
