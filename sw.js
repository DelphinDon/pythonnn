/* Pythonnn — service worker : rend le site installable et utilisable hors ligne.
   - Fichiers du site : réseau d'abord (toujours la dernière version), copie de secours hors ligne.
   - Bibliothèques des CDN (versions figées) : cache d'abord, téléchargées une seule fois. */
const VERSION = "pythonnn-v21-pro4";
const SHELL = [
  "css/pro4.css", "js/pro4.js",
  "css/pro3.css", "js/pro3.js",
  "css/pro2.css", "js/pro2.js",
  "css/pro.css", "js/pro.js", "js/notif.js", "js/livre-langue.js", "js/i18n.js", "js/data/langues.js", "js/data/maj.js", "./",
  "index.html", "css/style.css", "favicon.svg", "manifest.webmanifest", "img/fond.svg", "img/fond-clair.svg",
  "img/icon-192.png", "js/app.js", "css/delais.css", "js/data/flash.js", "js/badges.js", "css/badges.css",
  "js/runner.js", "js/py-worker.js", "js/harness.py", "js/music.js", "js/podcast.js", "css/podcast.css",
  "js/data/sections-1.js", "js/data/sections-2.js", "js/data/sections-3.js", "js/data/sections-4.js", "js/data/extra.js", "js/comptes.js",
  "js/data/duels.js", "css/comptes.css", "js/lecteur.js", "css/design.css", "js/atelier.js", "js/data/revisions.js",
  "js/data/quiz-plus.js", "css/atelier.css", "css/ecran.css", "js/vivant.js", "js/data/lecons.js", "js/apprentissage.js",
  "css/apprentissage.css", "css/vivant.css", "css/mobile.css", "js/data/difficulte.js", "css/anim.css", "js/anim.js",
  "css/fonts.css", "vendor/codemirror-5.65.16.min.js", "vendor/codemirror-5.65.16.min.css", "vendor/supabase-2.120.0.js", "fonts/inter-latin-400-normal.woff2", "fonts/inter-latin-500-normal.woff2",
  "fonts/inter-latin-600-normal.woff2", "fonts/inter-tight-latin-600-normal.woff2", "fonts/jetbrains-mono-latin-400-normal.woff2", "js/nb.js", "js/data/langues-plus.js", "js/data/langues-3.js",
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

/* notifications (14 déc. 2026) : rappel du jour et annonces de mise à jour, même site fermé.
   Réveil par Periodic Background Sync (js/notif.js l'inscrit) ; état recopié par la page dans le cache "pn-notif". */
const NOTIF_URL = "/__pythonnn-notif.json";
const NOTIF_TXT = {
  fr: { serie: (n) => "Ta série de " + n + " jour" + (n > 1 ? "s" : "") + " t'attend", serieB: "Un seul défi aujourd'hui suffit pour la garder.",
        heure: "C'est l'heure de coder !", heureB: "Un petit défi Python aujourd'hui ? Dix minutes suffisent.", nouveau: "Nouveau sur Pythonnn" },
  en: { serie: (n) => "Your " + n + "-day streak is waiting", serieB: "Just one challenge today is enough to keep it.",
        heure: "Time to code!", heureB: "A small Python challenge today? Ten minutes is enough.", nouveau: "New on Pythonnn" },
  de: { serie: (n) => "Deine Serie von " + n + " Tag" + (n > 1 ? "en" : "") + " wartet", serieB: "Eine einzige Aufgabe heute reicht, um sie zu halten.",
        heure: "Zeit zum Programmieren!", heureB: "Heute eine kleine Python-Aufgabe? Zehn Minuten reichen.", nouveau: "Neu auf Pythonnn" },
};
const jourCle = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
async function notifEtat() { try { const c = await caches.open("pn-notif"); const r = await c.match(NOTIF_URL); return r ? await r.json() : null; } catch (e) { return null; } }
async function notifGarder(st) { const c = await caches.open("pn-notif"); await c.put(NOTIF_URL, new Response(JSON.stringify(st), { headers: { "Content-Type": "application/json" } })); }
async function notifTour() {
  const st = await notifEtat(); if (!st) return;
  const L = NOTIF_TXT[st.langue] || NOTIF_TXT.fr, now = new Date(), k = jourCle(now), opts = { icon: "img/icon-192.png", badge: "img/icon-192.png", lang: st.langue || "fr" };
  const [hh, mm] = String(st.heure || "19:00").split(":").map(Number);
  if (st.rappel && st.envoye !== k && !(st.faits || []).includes(k) && now.getHours() * 60 + now.getMinutes() >= hh * 60 + mm) {
    st.envoye = k;
    await self.registration.showNotification(st.serie ? L.serie(st.serie) : L.heure, Object.assign({ body: st.serie ? L.serieB : L.heureB, tag: "pythonnn-rappel", data: { url: "./#accueil" } }, opts));
  }
  try {
    const txt = await (await fetch("js/data/maj.js", { cache: "no-store" })).text();
    const m = txt.match(/\{\s*id:\s*"([^"]+)"[\s\S]*?titre:\s*\{([^}]*)\}/);
    if (m) {
      const id = m[1], connu = (st.majs || []).concat(st.lus || [], st.annonces || []);
      if (!connu.includes(id)) {
        const t = (re) => { const x = m[2].match(re); return x ? x[1] : ""; };
        const titre = t(new RegExp((st.langue || "fr") + ':\\s*"([^"]*)"')) || t(/fr:\s*"([^"]*)"/);
        st.annonces = (st.annonces || []).concat(id).slice(-20);
        await self.registration.showNotification(L.nouveau, Object.assign({ body: titre, tag: "pythonnn-maj", data: { url: "./#accueil" } }, opts));
      }
    }
  } catch (e) {}
  await notifGarder(st);
}
self.addEventListener("periodicsync", (e) => { if (e.tag === "pythonnn-quotidien") e.waitUntil(notifTour()); });
