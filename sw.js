/* Service worker: Network-First agar data & kode terbaru selalu tampil di semua HP, tetap bisa jalan saat offline. */
var CACHE = 'website-rt-v3';
var BERKAS = ['./', './index.html', './tema.css', './tema.js', './style.css', './supabase-config.js', './data.js', './app.js', './manifest.webmanifest', './ikon.svg', './img/logo03.ico', './img/hero-lingkungan.svg', './img/pengurus-1.svg', './img/pengurus-2.svg', './img/pengurus-3.svg', './img/pengurus-4.svg', './img/galeri-1.svg', './img/galeri-2.svg', './img/galeri-3.svg', './img/galeri-4.svg'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(BERKAS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(function (res) {
      var salin = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, salin); });
      return res;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('./index.html'); });
    })
  );
});
