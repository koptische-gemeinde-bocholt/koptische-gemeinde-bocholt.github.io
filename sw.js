// Network first, cache as fallback: always fresh when online, still works offline.
const CACHE = "kopten-bocholt-v30";
const CORE = ["./", "index.html", "assets/style.css?v=38", "assets/app.js?v=38", "assets/cross.svg", "assets/logo-cream.png", "assets/pattern.png", "assets/icons/whatsapp.svg", "assets/icons/instagram.svg", "assets/icons/facebook.svg", "assets/icons/youtube.svg", "assets/icons/tiktok.svg", "assets/icons/linktree.svg", "assets/logo-cream-small.png", "data/church.json", "data/links.json", "data/faq.json", "data/about.json", "data/verses.json",
  "books/index.json", "books/agpeya.json", "books/prayers.json", "data/bible-de.json", "data/bible-en.json", "data/bible-nl.json", "data/bible-ar.json"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin || req.url.endsWith(".pdf")) return;
  e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; })
    .catch(() => caches.match(req, { ignoreSearch: false }).then(r => r || caches.match("index.html"))));
});
