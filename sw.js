/* Offline cache for Rashes in the ED. Change CACHE when any file below changes. */
const PREFIX = 'ed-rashes-';
const CACHE = PREFIX + 'v7';
const FILES = [
  './', 'index.html', 'css/app.css', 'manifest.webmanifest',
  'js/theme-init.js', 'js/art.js', 'js/data-emergency.js', 'js/data-urgent.js', 'js/data-common.js', 'js/finder.js', 'js/app.js', 'sw-register.js',
  'images/emevidence-logo.png', 'icons/icon-192.png',
  'images/meningococcal-septicaemia.jpg', 'images/sjs-mucosal.jpg', 'images/eczema-herpeticum.jpg', 'images/kawasaki-strawberry-tongue.jpg',
  'images/dermnet-ssss.jpg', 'images/scarlet-fever.jpg', 'images/hand-foot-mouth.jpg', 'images/dermnet-slapped-cheek.jpg', 'images/dermnet-chickenpox.jpg',
  'images/hsp.jpg', 'images/urticaria.jpg', 'images/impetigo.jpg',
  'images/measles.jpg', 'images/shingles.jpg', 'images/scabies-hand.jpg', 'images/erythema-migrans.jpg', 'images/cellulitis-leg.jpg', 'images/erythema-multiforme.jpg', 'images/pityriasis-rosea.jpg', 'images/dermnet-tinea-corporis.jpg', 'images/erythema-nodosum.jpg', 'images/dermnet-guttate-psoriasis.jpg', 'images/mpox-stages.jpg', 'images/herpes-labialis.jpg', 'images/angioedema-lips.jpg',
  'images/hives-trunk.jpg', 'images/necrotising-fasciitis.jpg', 'images/toxic-shock.jpg', 'images/dress.jpg', 'images/erythroderma.jpg', 'images/pustular-psoriasis.jpg', 'images/neonatal-herpes.jpg', 'images/periorbital-cellulitis.jpg', 'images/petechiae-leg.jpg', 'images/bruise-thigh.jpg', 'images/vasculitis-leg.jpg', 'images/dermnet-bullous-pemphigoid.jpg', 'images/syphilis-palms.jpg', 'images/dermnet-viral-exanthem.jpg', 'images/roseola.jpg', 'images/drug-rash.jpg', 'images/eczema-arm.jpg', 'images/insect-bites.jpg', 'images/venous-eczema.jpg', 'images/dermnet-molluscum.jpg', 'images/gianotti-crosti.jpg'
];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
// Only this guide's own old caches are removed: other EM Evidence tools may share the same site.
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first, so clinical content is always the newest when online; the cache is the fallback when offline, slow or when the server returns an error.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const fresh = await Promise.race([fetch(req), new Promise((_, reject) => setTimeout(() => reject(new Error('slow')), 4000))]);
      if (fresh.ok) cache.put(req, fresh.clone());
      if (fresh.status < 400) return fresh;
      return (await cache.match(req, { ignoreSearch: true })) || fresh;
    } catch (err) {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === 'navigate') return cache.match('index.html');
      throw err;
    }
  })());
});
