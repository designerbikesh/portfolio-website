/*
 * Plus 2 Guru — Safe Area ONLY
 * Loads safe-area.html and inserts its two system-inset layers.
 * Does not modify any existing page element, section, spacing, or navigation.
 */
(() => {
  'use strict';

  const scriptURL = document.currentScript ? document.currentScript.src : document.baseURI;

  function addSafeArea(markup) {
    if (
      document.getElementById('app-safe-area-top') ||
      document.getElementById('app-safe-area-bottom')
    ) return;

    const template = document.createElement('template');
    template.innerHTML = markup.trim();
    document.body.appendChild(template.content);
  }

  function addFallback() {
    addSafeArea(
      '<div id="app-safe-area-top" aria-hidden="true"></div>' +
      '<div id="app-safe-area-bottom" aria-hidden="true"></div>'
    );
  }

  function initSafeArea() {
    const fragmentURL = new URL('safe-area.html', scriptURL);

    fetch(fragmentURL, { cache: 'no-cache' })
      .then(response => {
        if (!response.ok) throw new Error('Safe-area HTML could not be loaded');
        return response.text();
      })
      .then(addSafeArea)
      .catch(addFallback);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSafeArea, { once: true });
  } else {
    initSafeArea();
  }
})();
