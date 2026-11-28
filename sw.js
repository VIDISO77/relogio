// Relógio: funciona mesmo sem internet (guarda a última versão da página)
var CACHE = 'relogio-v1';
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(fetch(r).then(function (resp) {
    var copia = resp.clone();
    caches.open(CACHE).then(function (c) { c.put(r, copia); });
    return resp;
  }).catch(function () { return caches.match(r); }));
});
