/* Plus 2 Guru — Safe Area ONLY
   Create the cover layers immediately to prevent content flashing into safe areas.
   Does not modify any existing page layout, section, or navigation.
*/
(() => {
  'use strict';

  function ensureLayer(id) {
    if (document.getElementById(id)) return;
    const layer = document.createElement('div');
    layer.id = id;
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);
  }

  function mountSafeArea() {
    ensureLayer('app-safe-area-top');
    ensureLayer('app-safe-area-bottom');
  }

  if (document.body) {
    mountSafeArea();
  } else {
    document.addEventListener('DOMContentLoaded', mountSafeArea, { once: true });
  }
})();
