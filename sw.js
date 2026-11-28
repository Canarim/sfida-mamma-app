/* Service worker — Sfida Mamma in Forma. Cambiare VERSIONE a ogni modifica dell'app. */
var VERSIONE = "0.4.4";
var SHELL = "smf28app-shell-" + VERSIONE;
var MEDIA = "smf28app-media-" + VERSIONE; // versionato: un video sostituito con lo stesso nome viene scaricato di nuovo
var V = "?v=" + VERSIONE;
var FILES = [
  "./", "index.html", "manifest.webmanifest",
  "css/app.css" + V, "js/config.js" + V, "js/icons.js" + V, "data/programma.js" + V, "data/contenuti.js" + V, "data/bumps/bump1.js" + V, "data/bumps/bump2.js" + V, "js/acesso.js" + V, "js/guided.js" + V, "js/trainer.js" + V, "js/bumps.js" + V, "js/bump2.js" + V, "js/app.js" + V,
  "fonts/inter-latin.woff2", "fonts/jakarta-latin.woff2",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(SHELL).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return (k.indexOf("smf28app-shell-") === 0 && k !== SHELL) || (k.indexOf("smf28app-media-") === 0 && k !== MEDIA); }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// Risposta 206 da una risposta completa in cache (Safari chiede i video a pezzi).
function parziale(req, resp) {
  return resp.blob().then(function (blob) {
    var m = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range") || ""), size = blob.size;
    var start = m && m[1] ? +m[1] : 0, end = m && m[2] ? Math.min(+m[2], size - 1) : size - 1;
    if (m && !m[1] && m[2]) { start = Math.max(0, size - +m[2]); end = size - 1; }
    if (start >= size || start > end) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + size } });
    return new Response(blob.slice(start, end + 1, "video/mp4"), { status: 206, statusText: "Partial Content", headers: {
      "Content-Type": "video/mp4", "Content-Range": "bytes " + start + "-" + end + "/" + size,
      "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" } });
  });
}
function cerca(req) { return caches.match(req, { ignoreSearch: false }).then(function (r) { return r || caches.match(req.url.split("#")[0]); }); }

self.addEventListener("fetch", function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return; // API di accesso e altri domini: sempre rete
  var path = url.pathname;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(function (r) {
      var cp = r.clone(); caches.open(SHELL).then(function (c) { c.put("index.html", cp); }); return r;
    }).catch(function () { return caches.match("index.html", { ignoreSearch: true }); }));
    return;
  }
  if (/\.(mp4|webm|m4v)$/i.test(path)) {
    // Online: rete (Chromium gestisce male i 206 sintetici mentre il video è in riproduzione). Offline: copia salvata, con 206.
    e.respondWith(fetch(req).catch(function () {
      return caches.match(req.url.split("#")[0], { ignoreSearch: false }).then(function (hit) {
        if (!hit) return Response.error();
        return req.headers.has("range") ? parziale(req, hit) : hit;
      });
    }));
    return;
  }
  e.respondWith(cerca(req).then(function (hit) {
    return hit || fetch(req).then(function (r) {
      if (r.ok && /\.(pdf|jpg|jpeg|png|webp|svg)$/i.test(path)) { var cp = r.clone(); caches.open(MEDIA).then(function (c) { c.put(req, cp); }); }
      return r;
    });
  }));
});

// L'app chiede di salvare i video del giorno aperto (download completo, senza Range).
self.addEventListener("message", function (e) {
  var d = e.data || {};
  if (d.tipo !== "cacheMedia" || !Array.isArray(d.urls)) return;
  e.waitUntil(caches.open(MEDIA).then(function (c) {
    return Promise.all(d.urls.map(function (u) {
      var abs = new URL(u, self.location.href).href;
      return caches.match(abs, { ignoreSearch: false }).then(function (hit) {
        if (hit) return;
        return fetch(abs).then(function (r) { if (r.ok && r.status === 200) return c.put(abs, r); }).catch(function () {});
      });
    }));
  }));
});
