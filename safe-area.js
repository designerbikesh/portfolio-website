/*
 * Plus 2 Guru — safe-area controller
 * Loads the tiny HTML layer and measures the fixed navbar.
 * Deliberately does not modify hero sections or their spacing.
 */
(() => {
  'use strict';

  const root = document.documentElement;

  function installSafeAreaMarkup(markup) {
    if (document.getElementById('app-safe-area-top')) return;

    const holder = document.createElement('div');
    holder.innerHTML = markup;
    while (holder.firstChild) {
      document.body.appendChild(holder.firstChild);
    }
  }

  function fallbackMarkup() {
    installSafeAreaMarkup(
      '<div id="app-safe-area-top" aria-hidden="true"></div>' +
      '<div id="app-safe-area-bottom" aria-hidden="true"></div>'
    );
  }

  function updateNavbarMetrics() {
    const navbar = document.querySelector(
      '.navbar, #navbar, .site-header, header.site-header, .top-navbar, .main-navbar'
    );

    if (!navbar) {
      root.style.setProperty('--app-nav-height', '0px');
      return;
    }

    const rect = navbar.getBoundingClientRect();
    root.style.setProperty('--app-nav-height', Math.max(0, rect.height) + 'px');
  }

  function start() {
    const loadMarkup = fetch(new URL('safe-area.html', document.currentScript?.src || window.location.href))
      .then(response => {
        if (!response.ok) throw new Error('Safe-area markup unavailable');
        return response.text();
      })
      .then(installSafeAreaMarkup)
      .catch(fallbackMarkup);

    loadMarkup.finally(() => {
      updateNavbarMetrics();

      const navbar = document.querySelector(
        '.navbar, #navbar, .site-header, header.site-header, .top-navbar, .main-navbar'
      );

      if ('ResizeObserver' in window && navbar) {
        const observer = new ResizeObserver(updateNavbarMetrics);
        observer.observe(navbar);
      }

      window.addEventListener('resize', updateNavbarMetrics, { passive: true });
      window.addEventListener('orientationchange', updateNavbarMetrics, { passive: true });
      window.addEventListener('load', updateNavbarMetrics, { once: true });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
