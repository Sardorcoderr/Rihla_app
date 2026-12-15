// Rihla — service worker (oflayn ishlash)
const VERSION = "rihla-v6";
const SHELL = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "data.js",
  "manifest.webmanifest",
  "icons/icon.svg",
  // suratlar — oflayn ham ko'rinishi uchun
  "images/amir-timur.jpg",
  "images/ark.jpg",
  "images/chorsu.jpg",
  "images/hazrati-imam.jpg",
  "images/tash-hauli.jpg",
  "images/bibi-khanym.jpg",
  "images/gur-emir.jpg",
  "images/itchan-kala.jpg",
  "images/juma-khiva.jpg",
  "images/kalta-minor.jpg",
  "images/kukeldash.jpg",
  "images/lyabi-hauz.jpg",
  "images/poi-kalon.jpg",
  "images/registan.jpg",
  "images/samanid.jpg",
  "images/shahi-zinda.jpg",
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Sahifa: avval tarmoq, internet bo'lmasa — keshdagi index.html
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then(res => { put("index.html", res.clone()); return res; })
        .catch(() => caches.match("index.html"))
    );
    return;
  }

  // Shriftlar (Google Fonts): keshdan, fonda yangilab
  if (url.host.includes("fonts.googleapis.com") || url.host.includes("fonts.gstatic.com")) {
    e.respondWith(
      caches.match(req).then(hit => {
        const net = fetch(req).then(res => { put(req, res.clone()); return res; }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  if (url.origin !== location.origin) return;

  // API (kirish, joylar, sozlamalar) — hech qachon keshlanmaydi
  if (url.pathname.startsWith("/api/") || url.pathname.endsWith("/config.js")) return;

  // Audio: Range so'rovlarini keshlab bo'lmaydi — butun faylni keshdan beramiz
  if (url.pathname.includes("/audio/")) {
    e.respondWith(
      caches.match(url.pathname, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
        if (res.status === 200) put(url.pathname, res.clone());
        return res;
      }))
    );
    return;
  }

  // Qolganlari: avval kesh, keyin tarmoq
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) put(req, res.clone());
      return res;
    }))
  );
});

function put(key, res) {
  caches.open(VERSION).then(c => c.put(key, res)).catch(() => {});
}
