const CACHE_NAME = 'eaclepe-cruz-cosmica-maya-v3';
const ASSETS = [
  './',
  './index.html',
  './assets/css/styles.css',
  './assets/js/app.js',
  './manifest.json',
  './assets/images/mayan_cosmic_bg.png',
  './assets/images/icon-192.png',
  './assets/images/icon-512.png',
  './assets/images/glifos-3d/ajpu.png',
  './assets/images/glifos-3d/imox.png',
  './assets/images/glifos-3d/iq.png',
  './assets/images/glifos-3d/aqabal.png',
  './assets/images/glifos-3d/kat.png',
  './assets/images/glifos-3d/kan.png',
  './assets/images/glifos-3d/kame.png',
  './assets/images/glifos-3d/kej.png',
  './assets/images/glifos-3d/qanil.png',
  './assets/images/glifos-3d/toj.png',
  './assets/images/glifos-3d/tzi.png',
  './assets/images/glifos-3d/batz.png',
  './assets/images/glifos-3d/e.png',
  './assets/images/glifos-3d/aj.png',
  './assets/images/glifos-3d/ix.png',
  './assets/images/glifos-3d/tzikin.png',
  './assets/images/glifos-3d/ajmaq.png',
  './assets/images/glifos-3d/noj.png',
  './assets/images/glifos-3d/tijax.png',
  './assets/images/glifos-3d/kawoq.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith('eaclepe-cruz-cosmica-maya-') && key !== CACHE_NAME).map((key) => caches.delete(key)))));
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.open(CACHE_NAME).then((cache) => cache.match(event.request)).then((cached) => cached || fetch(event.request)));
});
