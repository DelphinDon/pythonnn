/* Pythonnn — service worker : rend le site installable et utilisable hors ligne.
   - Fichiers du site : réseau d'abord (toujours la dernière version), copie de secours hors ligne.
   - Bibliothèques des CDN (versions figées) : cache d'abord, téléchargées une seule fois. */
const VERSION = "pythonnn-v14-rapide";
const SHELL = [
  "css/pro.css", "js/pro.js", "js/i18n.js", "js/data/langues.js", "js/data/maj.js", "./",
  "index.html", "css/style.css", "favicon.svg", "manifest.webmanifest", "img/fond.svg", "img/fond-clair.svg",
  "img/icon-192.png", "js/app.js", "css/delais.css", "js/data/flash.js", "js/badges.js", "css/badges.css",
  "js/runner.js", "js/py-worker.js", "js/harness.py", "js/music.js", "js/podcast.js", "css/podcast.css",
  "js/data/sections-1.js", "js/data/sections-2.js", "js/data/sections-3.js", "js/data/sections-4.js", "js/data/extra.js", "js/comptes.js",
  "js/data/duels.js", "css/comptes.css", "js/lecteur.js", "css/design.css", "js/atelier.js", "js/data/revisions.js",
  "js/data/quiz-plus.js", "css/atelier.css", "css/ecran.css", "js/vivant.js", "js/data/lecons.js", "js/apprentissage.js",
  "css/apprentissage.css", "css/vivant.css", "css/mobile.css", "js/data/difficulte.js", "css/anim.css", "js/anim.js",
  "css/fonts.css", "vendor/codemirror-5.65.16.min.js", "vendor/codemirror-5.65.16.min.css", "vendor/supabase-2.120.0.js", "fonts/inter-latin-400-normal.woff2", "fonts/inter-latin-500-normal.woff2",
  "fonts/inter-latin-600-normal.woff2", "fonts/inter-tight-latin-600-normal.woff2", "fonts/jetbrains-mono-latin-400-normal.woff2", "js/nb.js", "js/data/langues-plus.js",
];
const CDN = /^https:\/\/(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("pythonnn-") && k !== VERSION && k !== "pythonnn-cdn").map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (CDN.test(req.url)) {
    e.respondWith(caches.open("pythonnn-cdn").then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  if (url.origin !== location.origin || url.pathname.startsWith("/_vercel/") || url.pathname.endsWith(".pdf") || url.pathname.includes("/audio/")) return;
  /* Fichiers du site : réponse immédiate depuis le cache, puis mise à jour en arrière-plan
     (la version suivante s'affiche au prochain chargement). Sans copie en cache : réseau. */
  const net = fetch(req).then((res) => {
    if (res.ok && res.type === "basic") { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
    return res;
  });
  e.respondWith(caches.match(req, { ignoreSearch: req.mode === "navigate" }).then((hit) => {
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net.catch(() => (req.mode === "navigate" ? caches.match("index.html") : Response.error()));
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    for (const c of list) if ("focus" in c) return c.focus();
    return self.clients.openWindow("./#accueil");
  }));
});
