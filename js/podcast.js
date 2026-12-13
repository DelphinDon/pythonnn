/* Pythonnn — « Maîtriser Python, le podcast » : la version audio du livre.
   Un épisode par chapitre (épisode N = chapitre N = section N), lecteur persistant
   pendant la navigation, reprise là où on s'était arrêté, vitesse de lecture,
   commandes sur l'écran verrouillé (Media Session) et écoute hors ligne
   (épisodes gardés dans le navigateur, IndexedDB). Rien n'est envoyé en ligne. */
(function () {
  const EPISODES = [{"n": 0,"title": "Épisode 0 — Bienvenue, et préparer son atelier","short": "Bienvenue, et préparer son atelier","src": "audio/episode-00.mp3","dur": 569,"size": 3414619},{"n": 1,"title": "Épisode 1 — Variables, types et conditions","short": "Variables, types et conditions","src": "audio/episode-01.mp3","dur": 495,"size": 2969510},{"n": 2,"title": "Épisode 2 — Les boucles","short": "Les boucles","src": "audio/episode-02.mp3","dur": 464,"size": 2785315},{"n": 3,"title": "Épisode 3 — Listes, tuples et chaînes","short": "Listes, tuples et chaînes","src": "audio/episode-03.mp3","dur": 447,"size": 2684674},{"n": 4,"title": "Épisode 4 — Dictionnaires et ensembles","short": "Dictionnaires et ensembles","src": "audio/episode-04.mp3","dur": 395,"size": 2369170},{"n": 5,"title": "Épisode 5 — Les fonctions","short": "Les fonctions","src": "audio/episode-05.mp3","dur": 458,"size": 2748453},{"n": 6,"title": "Épisode 6 — Fichiers, erreurs et JSON","short": "Fichiers, erreurs et JSON","src": "audio/episode-06.mp3","dur": 460,"size": 2762001},{"n": 7,"title": "Épisode 7 — Écrire du Python pythonique","short": "Écrire du Python pythonique","src": "audio/episode-07.mp3","dur": 427,"size": 2559828},{"n": 8,"title": "Épisode 8 — Modules, environnements virtuels et code propre","short": "Modules, environnements virtuels et code propre","src": "audio/episode-08.mp3","dur": 425,"size": 2551495},{"n": 9,"title": "Épisode 9 — Tester et déboguer comme un pro","short": "Tester et déboguer comme un pro","src": "audio/episode-09.mp3","dur": 410,"size": 2461192},{"n": 10,"title": "Épisode 10 — La bibliothèque standard","short": "La bibliothèque standard","src": "audio/episode-10.mp3","dur": 392,"size": 2352466},{"n": 11,"title": "Épisode 11 — Classes et objets","short": "Classes et objets","src": "audio/episode-11.mp3","dur": 367,"size": 2201978},{"n": 12,"title": "Épisode 12 — Héritage, polymorphisme et composition","short": "Héritage, polymorphisme et composition","src": "audio/episode-12.mp3","dur": 368,"size": 2210496},{"n": 13,"title": "Épisode 13 — POO avancée","short": "POO avancée","src": "audio/episode-13.mp3","dur": 395,"size": 2370885},{"n": 14,"title": "Épisode 14 — Itérateurs, générateurs et décorateurs","short": "Itérateurs, générateurs et décorateurs","src": "audio/episode-14.mp3","dur": 421,"size": 2526291},{"n": 15,"title": "Épisode 15 — Bases de données et API web","short": "Bases de données et API web","src": "audio/episode-15.mp3","dur": 428,"size": 2570485},{"n": 16,"title": "Épisode 16 — Projet 1 : GitPulse","short": "GitPulse","src": "audio/episode-16.mp3","dur": 350,"size": 2098012},{"n": 17,"title": "Épisode 17 — Projet 2 : l'Observatoire","short": "L'Observatoire","src": "audio/episode-17.mp3","dur": 321,"size": 1929250},{"n": 18,"title": "Épisode 18 — Projet 3 : Neon Escape","short": "Neon Escape","src": "audio/episode-18.mp3","dur": 350,"size": 2103343},{"n": 19,"title": "Épisode 19 — Projet 4 : PyBot","short": "PyBot","src": "audio/episode-19.mp3","dur": 325,"size": 1952281},{"n": 20,"title": "Épisode 20 — Projet 5 : HabitAPI","short": "HabitAPI","src": "audio/episode-20.mp3","dur": 326,"size": 1953580},{"n": 21,"title": "Épisode 21 — Projet 6 : le Sentimètre","short": "Le Sentimètre","src": "audio/episode-21.mp3","dur": 349,"size": 2097154},{"n": 22,"title": "Épisode 22 — Projet 7 : PyApprendre","short": "PyApprendre","src": "audio/episode-22.mp3","dur": 417,"size": 2503087},{"n": 23,"title": "Épisode 23 — Projet 8 : votre portfolio et la mise en ligne","short": "Votre portfolio et la mise en ligne","src": "audio/episode-23.mp3","dur": 386,"size": 2317063}];
  const KEY = "pythonnn:podcast";
  const SPEEDS = [1, 1.25, 1.5, 1.75, 2, 0.8];
  const ICON = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><text x="12" y="15.5" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">15</text></svg>',
    fwd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/><text x="12" y="15.5" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">30</text></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>',
    saved: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20h14"/><path d="M7 11l3.5 3.5L17 8"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    head: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/></svg>',
    spin: '<svg class="pod-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 3a9 9 0 1 0 9 9"/></svg>',
  };

  /* ---------- jaquettes : une par épisode, aux couleurs de sa partie du livre ---------- */
  const PART = (n) => n === 0 ? { name: "Intro", h: [42, 28] } : n <= 6 ? { name: "Les bases", h: [212, 190] } : n <= 10 ? { name: "Intermédiaire", h: [262, 290] }
    : n <= 15 ? { name: "POO et avancé", h: [168, 140] } : { name: "Projets pros", h: [22, 340] };
  function cover(n) {
    const ep = byN(n); if (!ep) return "";
    const pt = PART(n), sh = (n * 7) % 24 - 12, h1 = pt.h[0] + sh, h2 = pt.h[1] + sh, id = "pc" + n;
    const big = n === 0 ? "0" : n <= 15 ? String(n) : "P" + (n - 15), label = n === 0 ? "INTRO" : n <= 15 ? "CHAPITRE" : "PROJET";
    const words = ep.short.split(" "), lines = [""];
    words.forEach((w) => { if ((lines[lines.length - 1] + " " + w).trim().length > 18 && lines.length < 3) lines.push(w); else lines[lines.length - 1] = (lines[lines.length - 1] + " " + w).trim(); });
    let rings = ""; for (let i = 0; i < 6; i++) rings += '<circle cx="250" cy="60" r="' + (40 + i * 34) + '" fill="none" stroke="#fff" stroke-opacity="' + (0.16 - i * 0.022).toFixed(3) + '" stroke-width="' + (i % 2 ? 1 : 2) + '"/>';
    let dots = ""; for (let i = 0; i < 14; i++) { const x = (i * 53 + n * 17) % 300, y = (i * 97 + n * 29) % 300; dots += '<circle cx="' + x + '" cy="' + y + '" r="' + (1 + (i % 3) * 0.6) + '" fill="#fff" fill-opacity=".35"/>'; }
    return '<svg class="pc-svg" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Jaquette de l\'épisode ' + n + '">' +
      '<defs><linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(' + h1 + ' 70% 46%)"/><stop offset="1" stop-color="hsl(' + h2 + ' 75% 18%)"/></linearGradient>' +
      '<radialGradient id="' + id + 'r" cx=".2" cy=".9" r=".8"><stop offset="0" stop-color="hsl(' + (h1 + 40) + ' 90% 60%)" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="300" height="300" fill="url(#' + id + 'g)"/><rect width="300" height="300" fill="url(#' + id + 'r)"/>' + rings + dots +
      '<path d="M26 40c0-6 4-10 10-10h8c4 0 6-2 6-6v-8" stroke="#4f8fd6" stroke-width="5" fill="none" stroke-linecap="round" transform="translate(0 6)"/><path d="M58 18c0 6-4 10-10 10h-8c-4 0-6 2-6 6v8" stroke="#f2c84b" stroke-width="5" fill="none" stroke-linecap="round" transform="translate(0 6)"/>' +
      '<text x="24" y="92" fill="#fff" fill-opacity=".8" font-family="JetBrains Mono, monospace" font-size="15" font-weight="700" letter-spacing="3">' + label + '</text>' +
      '<text x="18" y="200" fill="#fff" font-family="Sora, Segoe UI, sans-serif" font-size="' + (big.length > 2 ? 104 : 124) + '" font-weight="700" letter-spacing="-6">' + big + '</text>' +
      lines.map((l, i) => '<text x="24" y="' + (236 + i * 22) + '" fill="#fff" font-family="Inter, Segoe UI, sans-serif" font-size="19" font-weight="600">' + l.replace(/&/g, "&amp;").replace(/</g, "&lt;") + '</text>').join("") +
      '<text x="276" y="284" text-anchor="end" fill="#fff" fill-opacity=".6" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="1.5">MAÎTRISER PYTHON</text></svg>';
  }

  /* ---------- état mémorisé ---------- */
  let st = { pos: {}, done: {}, last: null, speed: 1, auto: true };
  try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

  /* ---------- épisodes gardés hors ligne (IndexedDB) ---------- */
  let dbp = null;
  function db() {
    if (!dbp) dbp = new Promise((res, rej) => {
      if (!("indexedDB" in window)) return rej(new Error("IndexedDB indisponible"));
      const r = indexedDB.open("pythonnn-podcast", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("episodes", { keyPath: "n" });
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
    return dbp;
  }
  function idb(mode, fn) {
    return db().then((d) => new Promise((res, rej) => {
      const t = d.transaction("episodes", mode), s = t.objectStore("episodes"), r = fn(s);
      t.oncomplete = () => res(r && "result" in r ? r.result : undefined);
      t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error("annulé"));
    }));
  }
  const offline = new Set();      // numéros des épisodes gardés sur l'appareil
  const loading = new Map();      // n -> pourcentage du téléchargement en cours
  idb("readonly", (s) => s.getAllKeys()).then((keys) => { (keys || []).forEach((k) => offline.add(k)); emit(); }).catch(() => {});

  async function download(n) {
    const ep = byN(n); if (!ep || loading.has(n) || offline.has(n)) return;
    loading.set(n, 0); emit();
    try {
      try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) {}
      const res = await fetch(ep.src, { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const total = +res.headers.get("Content-Length") || ep.size || 0;
      let blob;
      if (res.body && res.body.getReader && total) {
        const reader = res.body.getReader(), parts = []; let got = 0;
        for (;;) { const { done, value } = await reader.read(); if (done) break; parts.push(value); got += value.length; loading.set(n, Math.min(99, Math.round(got / total * 100))); emit(); }
        blob = new Blob(parts, { type: "audio/mpeg" });
      } else blob = await res.blob();
      await idb("readwrite", (s) => s.put({ n, blob, saved: Date.now() }));
      offline.add(n); toast("Épisode " + n + " gardé sur cet appareil : écoutable sans connexion.");
    } catch (e) { toast("Téléchargement impossible (connexion ou espace insuffisant)."); }
    loading.delete(n); emit();
  }
  async function forget(n) {
    try { await idb("readwrite", (s) => s.delete(n)); } catch (e) {}
    offline.delete(n); emit(); toast("Épisode " + n + " retiré de cet appareil.");
  }
  const getBlob = (n) => idb("readonly", (s) => s.get(n)).then((r) => (r ? r.blob : null)).catch(() => null);

  /* ---------- lecture ---------- */
  const audio = new Audio();
  audio.preload = "metadata";
  let cur = null, objUrl = null, lastSave = 0;
  const subs = new Set();
  function emit() { subs.forEach((f) => { try { f(); } catch (e) {} }); }
  const byN = (n) => EPISODES.find((e) => e.n === n);

  async function play(n, fromStart) {
    const ep = byN(n); if (!ep) return;
    if (cur !== n) {
      cur = n; st.last = n; save();
      if (objUrl) { URL.revokeObjectURL(objUrl); objUrl = null; }
      const blob = offline.has(n) ? await getBlob(n) : null;
      if (cur !== n) return;
      if (blob) { objUrl = URL.createObjectURL(blob); audio.src = objUrl; } else audio.src = ep.src;
      const p = st.pos[n] || 0, resume = !fromStart && p > 5 && p < (ep.dur || 1e9) - 10;
      const seekTo = () => { if (resume) audio.currentTime = p; audio.removeEventListener("loadedmetadata", seekTo); };
      audio.addEventListener("loadedmetadata", seekTo);
      mediaMeta(ep);
    } else if (fromStart) audio.currentTime = 0;
    audio.playbackRate = st.speed; audio.defaultPlaybackRate = st.speed;
    pauseMusic();
    audio.play().catch(() => toast("Lecture impossible : vérifie ta connexion, ou télécharge l'épisode."));
    showBar(); emit();
  }
  function toggle(n) {
    if (n != null && n !== cur) return play(n);
    if (cur == null) return play(st.last || 1);
    if (audio.paused) { pauseMusic(); audio.play().catch(() => {}); } else audio.pause();
  }
  function skip(sec) { if (cur == null) return; audio.currentTime = Math.max(0, Math.min((audio.duration || 0) - 0.5, audio.currentTime + sec)); }
  function cycleSpeed() { const i = SPEEDS.indexOf(st.speed); st.speed = SPEEDS[(i + 1) % SPEEDS.length]; audio.playbackRate = st.speed; audio.defaultPlaybackRate = st.speed; save(); emit(); }
  function stop() { audio.pause(); storePos(true); cur = null; hideBar(); emit(); }
  function storePos(force) {
    if (cur == null || !isFinite(audio.currentTime)) return;
    const now = Date.now(); if (!force && now - lastSave < 4000) return; lastSave = now;
    st.pos[cur] = Math.floor(audio.currentTime);
    if (audio.duration && audio.currentTime / audio.duration > 0.95) st.done[cur] = 1;
    save();
  }
  audio.addEventListener("timeupdate", () => { storePos(false); paintBar(); tick(); });
  audio.addEventListener("play", () => { emit(); if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "playing"; });
  audio.addEventListener("pause", () => { storePos(true); emit(); if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "paused"; });
  audio.addEventListener("ended", () => {
    if (cur == null) return;
    st.done[cur] = 1; st.pos[cur] = 0; save();
    const next = byN(cur + 1);
    if (st.auto && next) play(next.n, true); else emit();
  });
  audio.addEventListener("error", () => { if (cur != null && audio.src) toast("Épisode indisponible pour le moment (hors ligne ?)."); });
  window.addEventListener("pagehide", () => storePos(true));

  /* Ne jamais superposer le podcast et la musique de travail. */
  function pauseMusic() { try { if (window.Music && Music.snapshot().playing) Music.toggle(); } catch (e) {} }
  try { if (window.Music) Music.subscribe((s, t) => { if (!t && s.playing && !audio.paused) audio.pause(); }); } catch (e) {}

  /* Commandes de l'écran verrouillé, du casque et de la voiture. */
  function mediaMeta(ep) {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: ep.title, artist: "Épisode " + ep.n, album: "Maîtriser Python, le podcast",
        artwork: [{ src: "img/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "img/icon-512.png", sizes: "512x512", type: "image/png" }] });
      const ms = navigator.mediaSession, set = (a, f) => { try { ms.setActionHandler(a, f); } catch (e) {} };
      set("play", () => toggle()); set("pause", () => audio.pause());
      set("seekbackward", (d) => skip(-(d.seekOffset || 15))); set("seekforward", (d) => skip(d.seekOffset || 30));
      set("previoustrack", () => { if (byN(cur - 1)) play(cur - 1, true); });
      set("nexttrack", () => { if (byN(cur + 1)) play(cur + 1, true); });
      set("seekto", (d) => { if (d.seekTime != null) audio.currentTime = d.seekTime; });
    } catch (e) {}
  }

  /* ---------- petits utilitaires ---------- */
  function el(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k]; if (v == null || v === false) continue;
      if (k === "class") e.className = v; else if (k === "text") e.textContent = v; else if (k === "html") e.innerHTML = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? "" : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) e.append(c instanceof Node ? c : document.createTextNode(c));
    return e;
  }
  const fmt = (s) => { s = Math.max(0, Math.floor(s || 0)); const m = Math.floor(s / 60); return m + ":" + String(s % 60).padStart(2, "0"); };
  const mins = (s) => Math.max(1, Math.round((s || 0) / 60)) + " min";
  const mb = (b) => (b / 1048576).toFixed(1).replace(".", ",") + " Mo";
  function toast(msg) {
    let t = document.querySelector(".toast"); if (!t) { t = el("div", { class: "toast", role: "status" }); document.body.append(t); }
    t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 3200);
  }
  const playing = (n) => cur === n && !audio.paused;
  const progress = (n) => { const ep = byN(n); if (st.done[n]) return 1; const p = cur === n ? audio.currentTime : st.pos[n] || 0; return ep && ep.dur ? Math.min(1, p / ep.dur) : 0; };

  /* ---------- barre de lecture persistante ---------- */
  let bar = null;
  function buildBar() {
    bar = el("div", { class: "podbar", role: "region", "aria-label": "Lecteur du podcast", hidden: true });
    bar.innerHTML =
      '<div class="pod-seek" title="Avancer ou reculer"><i></i></div>' +
      '<div class="wrap pod-in">' +
      '<button class="pod-now" type="button" title="Ouvrir le lecteur en grand"><span class="pod-art"></span><span class="pod-txt"><b></b><span class="pod-time"></span></span></button>' +
      '<div class="pod-ctrls">' +
      '<button class="icon-btn pod-b" type="button" aria-label="Reculer de 15 secondes">' + ICON.back + "</button>" +
      '<button class="icon-btn main pod-p" type="button" aria-label="Lecture"></button>' +
      '<button class="icon-btn pod-f" type="button" aria-label="Avancer de 30 secondes">' + ICON.fwd + "</button>" +
      '<button class="pod-speed" type="button" aria-label="Vitesse de lecture"></button>' +
      '<button class="icon-btn pod-x" type="button" aria-label="Fermer le lecteur">' + ICON.close + "</button>" +
      "</div></div>";
    document.body.append(bar);
    bar.querySelector(".pod-b").onclick = () => skip(-15);
    bar.querySelector(".pod-f").onclick = () => skip(30);
    bar.querySelector(".pod-p").onclick = () => toggle();
    bar.querySelector(".pod-speed").onclick = cycleSpeed;
    bar.querySelector(".pod-x").onclick = stop;
    bar.querySelector(".pod-now").onclick = () => (window.NowPlaying ? NowPlaying.open("podcast") : (location.hash = "#podcast"));
    const seek = bar.querySelector(".pod-seek");
    seek.addEventListener("click", (e) => { const r = seek.getBoundingClientRect(); if (audio.duration) audio.currentTime = (e.clientX - r.left) / r.width * audio.duration; });
    subs.add(paintBar);
  }
  function showBar() { if (!bar) buildBar(); bar.hidden = false; document.body.classList.add("pod-on"); paintBar(); }
  function hideBar() { if (bar) bar.hidden = true; document.body.classList.remove("pod-on"); }
  function paintBar() {
    if (!bar || bar.hidden || cur == null) return;
    const ep = byN(cur), d = audio.duration || ep.dur || 0;
    bar.querySelector(".pod-txt b").textContent = "Épisode " + ep.n + " · " + ep.short;
    const art = bar.querySelector(".pod-art"); if (art.dataset.n !== String(ep.n)) { art.dataset.n = ep.n; art.innerHTML = cover(ep.n); }
    bar.classList.toggle("is-playing", !audio.paused);
    bar.querySelector(".pod-time").textContent = fmt(audio.currentTime) + " / " + fmt(d);
    bar.querySelector(".pod-seek i").style.width = (d ? audio.currentTime / d * 100 : 0) + "%";
    const p = bar.querySelector(".pod-p"); p.innerHTML = audio.paused ? ICON.play : ICON.pause; p.setAttribute("aria-label", audio.paused ? "Lecture" : "Pause");
    bar.querySelector(".pod-speed").textContent = String(st.speed).replace(".", ",") + "×";
  }

  /* ---------- page « Podcast » ---------- */
  let ticks = new Set();
  function tick() { ticks.forEach((f) => f()); }
  function view() {
    const totalDur = EPISODES.reduce((a, e) => a + (e.dur || 0), 0), totalSize = EPISODES.reduce((a, e) => a + (e.size || 0), 0);
    const heard = () => EPISODES.filter((e) => st.done[e.n]).length;
    const v = el("section", { class: "view podcast" });
    v.append(el("div", null,
      el("div", { class: "eyebrow", text: "Version audio du livre" }),
      el("h1", { style: "margin-top:6px", text: "Maîtriser Python, le podcast" }),
      el("p", { class: "muted", style: "max-width:68ch;margin-top:6px", text: "Un épisode par chapitre, à écouter dans les transports, en marchant ou avant de coder. L'épisode N correspond au chapitre N du livre et à la section N du site. Le code ne se dicte pas : chaque épisode explique les idées, les mini-projets et les pièges à éviter. Le code exact est dans le livre et dans les défis." })));

    const hero = el("div", { class: "panel pod-hero" });
    const resumeBtn = el("button", { class: "btn go", type: "button" });
    const stats = el("div", { class: "pod-stats" });
    const auto = el("label", { class: "pod-auto" }, el("input", { type: "checkbox", checked: st.auto, onchange: (e) => { st.auto = e.target.checked; save(); } }), el("span", { text: "Enchaîner l'épisode suivant" }));
    let paintHero = function () {
      const n = cur != null ? cur : st.last || 1, ep = byN(n), pos = cur === n ? audio.currentTime : st.pos[n] || 0;
      const label = playing(n) ? "Pause" : pos > 5 && !st.done[n] ? "Reprendre l'épisode " + n + " à " + fmt(pos) : st.last ? "Écouter l'épisode " + n : "Commencer par l'épisode 1";
      resumeBtn.innerHTML = (playing(n) ? ICON.pause : ICON.play) + "<span></span>"; resumeBtn.querySelector("span").textContent = label;
      resumeBtn.onclick = () => toggle(n);
      stats.replaceChildren(
        el("div", { class: "stat" }, el("b", { text: String(EPISODES.length) }), el("span", { text: "épisodes" })),
        el("div", { class: "stat" }, el("b", { text: String(Math.round(totalDur / 3600 * 10) / 10).replace(".", ",") + " h" }), el("span", { text: "d'écoute au total" })),
        el("div", { class: "stat" }, el("b", { text: heard() + " / " + EPISODES.length }), el("span", { text: "épisodes écoutés" })),
        el("div", { class: "stat" }, el("b", { text: String(offline.size) }), el("span", { text: "gardés hors ligne" })));
      if (ep) hero.dataset.ep = ep.n;
    };
    const big = el("button", { class: "pod-cover", type: "button", title: "Ouvrir le lecteur en grand", onclick: () => { const n = cur != null ? cur : st.last || 1; if (cur == null) play(n); if (window.NowPlaying) NowPlaying.open("podcast"); } });
    const heroT = el("div", { class: "pod-hero-t" });
    hero.append(el("div", { class: "pod-hero-bg", "aria-hidden": "true" }), el("div", { class: "pod-hero-top" }, big, el("div", { class: "pod-hero-act" }, heroT, resumeBtn, auto)), stats);
    const paintHero0 = paintHero;
    paintHero = function () {
      paintHero0();
      const n = cur != null ? cur : st.last || 1, ep = byN(n);
      if (big.dataset.n !== String(n)) { big.dataset.n = n; big.innerHTML = cover(n) + '<span class="pod-eq big" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>'; hero.querySelector(".pod-hero-bg").innerHTML = cover(n); }
      heroT.replaceChildren(el("span", { class: "pod-hero-k", text: cur != null ? (playing(n) ? "En cours d'écoute" : "En pause") : st.last ? "Dernier épisode écouté" : "Pour commencer" }), el("b", { text: "Épisode " + n + " · " + (ep ? ep.short : "") }));
      hero.classList.toggle("is-playing", playing(n));
    };
    v.append(hero);

    const list = el("ol", { class: "pod-list" });
    const rows = EPISODES.map((ep) => {
      const btn = el("button", { class: "play", type: "button" });
      const fill = el("i"), meta = el("span", { class: "pod-meta" }), dl = el("button", { class: "icon-btn pod-dl", type: "button" });
      dl.onclick = () => (offline.has(ep.n) ? forget(ep.n) : download(ep.n));
      btn.onclick = () => toggle(ep.n);
      const li = el("li", { class: "pod-ep" },
        el("span", { class: "pod-thumb", html: cover(ep.n) + '<span class="pod-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' }),
        btn,
        el("div", { class: "pod-body" },
          el("div", { class: "pod-title" }, el("span", { class: "pod-num", text: ep.n === 0 ? "Intro" : (ep.n <= 15 ? "Ch. " : "Projet ") + (ep.n <= 15 ? ep.n : ep.n === 23 ? 14 : ep.n - 15) }), el("b", { text: ep.short })),
          el("div", { class: "pod-line" }, el("div", { class: "pod-prog" }, fill), meta)),
        dl);
      function paint() {
        const on = playing(ep.n), pr = progress(ep.n), pos = cur === ep.n ? audio.currentTime : st.pos[ep.n] || 0;
        li.classList.toggle("current", cur === ep.n); li.classList.toggle("done", !!st.done[ep.n]);
        btn.innerHTML = on ? ICON.pause : ICON.play; btn.setAttribute("aria-label", (on ? "Pause : " : "Écouter : ") + ep.title);
        fill.style.width = pr * 100 + "%";
        meta.textContent = st.done[ep.n] ? "Écouté · " + mins(ep.dur) : pos > 5 ? fmt(pos) + " / " + fmt(ep.dur) : mins(ep.dur);
        if (st.done[ep.n]) meta.prepend(el("span", { class: "pod-ok", html: ICON.check }));
        const ld = loading.get(ep.n);
        if (ld != null) { dl.innerHTML = ICON.spin; dl.title = "Téléchargement… " + ld + " %"; dl.setAttribute("aria-label", dl.title); dl.dataset.state = "load"; }
        else if (offline.has(ep.n)) { dl.innerHTML = ICON.saved; dl.title = "Gardé sur l'appareil (cliquer pour le retirer)"; dl.setAttribute("aria-label", "Retirer l'épisode " + ep.n + " de l'appareil"); dl.dataset.state = "saved"; }
        else { dl.innerHTML = ICON.down; dl.title = "Garder pour écouter hors ligne (" + mb(ep.size || 0) + ")"; dl.setAttribute("aria-label", "Télécharger l'épisode " + ep.n + " pour l'écouter hors ligne"); dl.dataset.state = ""; }
      }
      return { li, paint, ep };
    });
    const groups = [["Préparer son atelier", (n) => n === 0], ["Partie 1 · Les bases", (n) => n >= 1 && n <= 6], ["Partie 2 · Le niveau intermédiaire", (n) => n >= 7 && n <= 10], ["Partie 3 · POO et Python avancé", (n) => n >= 11 && n <= 15], ["Partie 4 · Les projets professionnels", (n) => n >= 16]];
    groups.forEach(([name, test]) => {
      list.append(el("li", { class: "pod-group", text: name }));
      rows.filter((r) => test(r.ep.n)).forEach((r) => list.append(r.li));
    });
    v.append(list);
    v.append(el("p", { class: "muted pod-note" },
      "Astuce : sur téléphone, les commandes restent disponibles sur l'écran verrouillé et dans le casque. Le bouton ", el("span", { class: "pod-inline", html: ICON.down }),
      " garde un épisode dans ton navigateur pour l'écouter sans connexion (" + mb(totalSize) + " pour les " + EPISODES.length + "). Textes adaptés du livre pour l'oral, lus par une voix de synthèse française (Kokoro, licence Apache 2.0 ; voix issue du corpus SIWIS, licence CC BY 4.0)."));

    const paintAll = () => { paintHero(); rows.forEach((r) => r.paint()); };
    const light = () => { paintHero(); const r = rows.find((x) => x.ep.n === cur); if (r) r.paint(); };
    paintAll(); subs.add(paintAll); ticks.add(light);
    const mo = new MutationObserver(() => { if (!v.isConnected) { subs.delete(paintAll); ticks.delete(light); mo.disconnect(); } });
    requestAnimationFrame(() => { if (v.parentNode) mo.observe(v.parentNode, { childList: true }); });
    return v;
  }

  /* Pastille « Écouter l'épisode » pour la page d'une section. */
  function chip(n) {
    const ep = byN(n); if (!ep) return null;
    const a = el("button", { class: "book-chip pod-chip", type: "button", title: "Écouter l'épisode " + n + " du podcast (" + mins(ep.dur) + ")" });
    const paint = () => { a.innerHTML = (playing(n) ? ICON.pause : ICON.head) + "<span></span>"; a.querySelector("span").textContent = playing(n) ? "Pause" : "Épisode " + n + " · " + mins(ep.dur); };
    a.onclick = () => toggle(n); paint(); subs.add(paint);
    const mo = new MutationObserver(() => { if (!a.isConnected) { subs.delete(paint); mo.disconnect(); } });
    requestAnimationFrame(() => mo.observe(document.getElementById("app") || document.body, { childList: true, subtree: true }));
    return a;
  }

  function seek(r) { if (audio.duration) audio.currentTime = Math.max(0, Math.min(1, r)) * audio.duration; }
  function state() {
    const n = cur != null ? cur : st.last || 1, ep = byN(n);
    return { n, ep, active: cur != null, playing: cur != null && !audio.paused, time: cur === n ? audio.currentTime : st.pos[n] || 0, duration: (cur === n && audio.duration) || (ep && ep.dur) || 0, speed: st.speed, auto: st.auto, hasPrev: !!byN(n - 1), hasNext: !!byN(n + 1) };
  }
  function onChange(f) { subs.add(f); ticks.add(f); return () => { subs.delete(f); ticks.delete(f); }; }
  window.Podcast = { EPISODES, view, chip, play, toggle, stop, download, forget, cover, seek, skip, cycleSpeed, state, onChange, part: PART, get current() { return cur; } };
})();
