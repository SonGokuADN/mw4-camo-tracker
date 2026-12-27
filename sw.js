const CACHE = 'mw4-camo-tracker-v5';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './assets/m4.jpg', './assets/oden.jpg', './assets/type73.jpg', './assets/rpg-8.webp', './assets/mojave.webp', './assets/oden.webp', './assets/oris.webp', './assets/patriot-xmr.webp', './assets/pila.webp', './assets/pm40.webp', './assets/ppsh.webp', './assets/sang-9mm.webp'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))));
self.addEventListener('fetch', event => event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request))));
