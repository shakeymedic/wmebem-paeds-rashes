// Registers the offline cache. Skipped when the guide is shown inside another page (the emevidence.org viewer).
(function () {
  if (!('serviceWorker' in navigator)) return;
  if (window.top !== window.self) return;
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
})();
