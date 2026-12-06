/* Pythonnn — lecteur plein écran (« en cours de lecture ») pour la musique de travail et le podcast.
   Fond d'écran animé tiré de la jaquette (pochette du morceau si le fichier en contient une, sinon un visuel
   généré ; jaquette de l'épisode pour le podcast), visualiseur, grandes commandes, raccourcis clavier.
   Rien n'est envoyé en ligne. Chargé après music.js et podcast.js, avant app.js. */
(function () {
  "use strict";
  const I = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14M18.5 5.8v12.4a.8.8 0 0 1-1.2.7L9 12.7a.8.8 0 0 1 0-1.4l8.3-6.2a.8.8 0 0 1 1.2.7z"/><rect x="5" y="5" width="2.4" height="14" rx="1"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5.5 5.8v12.4a.8.8 0 0 0 1.2.7L15 12.7a.8.8 0 0 0 0-1.4L6.7 5.1a.8.8 0 0 0-1.2.7z"/><rect x="16.6" y="5" width="2.4" height="14" rx="1"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><text x="12" y="15.5" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">15</text></svg>',
    fwd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/><text x="12" y="15.5" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">30</text></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
    repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
    vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  };
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (s) => { s = Math.max(0, Math.floor(s || 0)); const m = Math.floor(s / 60); return m + ":" + String(s % 60).padStart(2, "0"); };
  const hash = (t) => { let x = 2166136261; for (const ch of String(t)) { x ^= ch.codePointAt(0); x = Math.imul(x, 16777619); } return x >>> 0; };
  const REDUCED = () => document.documentElement.dataset.motion === "reduce" || matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Visuel généré pour un morceau sans pochette : couleurs tirées de son nom, formes douces, note de musique.
  function genArt(name) {
    const hs = hash(name || "?"), h1 = hs % 360, h2 = (h1 + 40 + (hs >> 8) % 80) % 360, h3 = (h1 + 180) % 360, id = "ga" + (hs % 100000);
    const blobs = [0, 1, 2].map((i) => { const x = 40 + ((hs >> (i * 5)) % 220), y = 40 + ((hs >> (i * 7 + 3)) % 220), r = 70 + ((hs >> (i * 3)) % 60); return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="hsl(' + [h2, h3, h1][i] + ' 85% 60%)" opacity=".55"/>'; }).join("");
    const ini = esc(String(name || "♪").trim().charAt(0).toUpperCase() || "♪");
    return '<svg class="ga-svg" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(' + h1 + ' 70% 38%)"/><stop offset="1" stop-color="hsl(' + h2 + ' 70% 14%)"/></linearGradient><filter id="' + id + 'b"><feGaussianBlur stdDeviation="28"/></filter></defs>' +
      '<rect width="300" height="300" fill="url(#' + id + ')"/><g filter="url(#' + id + 'b)">' + blobs + '</g>' +
      '<g transform="translate(62 50) scale(7.4)" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity=".93"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3" fill="#fff"/><circle cx="18" cy="16" r="3" fill="#fff"/></g>' +
      '<text x="270" y="282" text-anchor="end" font-family="Sora, sans-serif" font-size="40" font-weight="700" fill="#fff" fill-opacity=".22">' + ini + "</text></svg>";
  }
  // Petite vignette (barre du bas, playlist) : pochette du fichier si elle existe, sinon le visuel généré.
  function trackArt(el, t) {
    if (!t) { el.innerHTML = genArt("♪"); return; }
    if (el.dataset.tid === t.id) return;
    el.dataset.tid = t.id; el.innerHTML = genArt(t.name);
    if (window.Music && Music.cover) Music.cover(t.id).then((u) => { if (u && el.dataset.tid === t.id) el.innerHTML = '<img alt="" src="' + u + '">'; });
  }

  /* ---------- sources ---------- */
  const SRC = {
    music: {
      label: "Ma musique de travail", page: "#musique",
      state() { const s = Music.snapshot(), t = s.tracks[s.current] || s.tracks[0]; return { s, t, title: t ? t.name : "Ta playlist est vide", sub: t ? "Morceau " + ((s.current >= 0 ? s.current : 0) + 1) + " sur " + s.tracks.length : "Ajoute des morceaux dans « Musique »", playing: s.playing, time: s.time, duration: s.duration, key: t ? "m" + t.id : "m" }; },
      art(box, st) { trackArt(box, st.t); box.classList.toggle("gen", !box.querySelector("img")); },
      bg(st) { return st.t ? st.t.id : ""; },
      toggle() { Music.toggle(); }, prev() { Music.prev(); }, next() { Music.next(); }, seek(r) { Music.seek(r); },
      sub(fn) { return Music.subscribe(() => fn()); },
      extras(st) {
        return '<button class="np-x np-shuf" type="button" aria-label="Lecture aléatoire" aria-pressed="' + st.s.shuffle + '">' + I.shuffle + "</button>" +
          '<label class="np-vol" title="Volume">' + I.vol + '<input type="range" min="0" max="1" step="0.05" value="' + st.s.volume + '" aria-label="Volume"></label>' +
          '<button class="np-x np-rep" type="button" aria-label="Répéter" aria-pressed="' + (st.s.repeat !== "off") + '">' + I.repeat + (st.s.repeat === "one" ? "<sup>1</sup>" : "") + "</button>";
      },
      wire(root) {
        root.querySelector(".np-shuf").onclick = () => Music.toggleShuffle();
        root.querySelector(".np-rep").onclick = () => Music.cycleRepeat();
        root.querySelector(".np-vol input").oninput = (e) => Music.setVolume(+e.target.value);
      },
      btns: { left: ["prev", I.prev, "Morceau précédent"], right: ["next", I.next, "Morceau suivant"] },
    },
    podcast: {
      label: "Maîtriser Python, le podcast", page: "#podcast",
      state() { const p = Podcast.state(), ep = p.ep || {}; const part = Podcast.part(p.n); return { p, title: ep.short || "", sub: "Épisode " + p.n + " · " + part.name, playing: p.playing, time: p.time, duration: p.duration, key: "p" + p.n }; },
      art(box, st) { box.innerHTML = Podcast.cover(st.p.n); box.classList.remove("gen"); },
      bg(st) { return "p" + st.p.n; },
      toggle() { const p = Podcast.state(); Podcast.toggle(p.active ? undefined : p.n); },
      prev() { const p = Podcast.state(); if (p.hasPrev) Podcast.play(p.n - 1, true); }, next() { const p = Podcast.state(); if (p.hasNext) Podcast.play(p.n + 1, true); },
      seek(r) { Podcast.seek(r); },
      sub(fn) { return Podcast.onChange(fn); },
      extras(st) {
        return '<button class="np-x np-b" type="button" aria-label="Reculer de 15 secondes">' + I.back + "</button>" +
          '<button class="np-speed" type="button" aria-label="Vitesse de lecture">' + String(st.p.speed).replace(".", ",") + "×</button>" +
          '<button class="np-x np-f" type="button" aria-label="Avancer de 30 secondes">' + I.fwd + "</button>";
      },
      wire(root) {
        root.querySelector(".np-b").onclick = () => Podcast.skip(-15);
        root.querySelector(".np-f").onclick = () => Podcast.skip(30);
        root.querySelector(".np-speed").onclick = () => Podcast.cycleSpeed();
      },
      btns: { left: ["prev", I.prev, "Épisode précédent"], right: ["next", I.next, "Épisode suivant"] },
    },
  };

  /* ---------- l'écran ---------- */
  let root = null, kind = null, unsub = null, lastKey = "", lastExtras = "", lastFocus = null;
  function open(k) {
    if (!SRC[k] || (k === "music" && !window.Music) || (k === "podcast" && !window.Podcast)) return;
    if (root) close(true);
    kind = k; const src = SRC[k];
    lastFocus = document.activeElement;
    root = document.createElement("div");
    root.className = "np np-" + k; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "Lecteur en grand : " + src.label);
    const bars = Array.from({ length: 28 }, (_, i) => '<i style="--d:' + (0.55 + ((i * 37) % 23) / 30).toFixed(2) + "s;--o:" + (-((i * 53) % 17) / 10).toFixed(2) + 's"></i>').join("");
    root.innerHTML =
      '<div class="np-bg" aria-hidden="true"><div class="np-bg-art"></div><div class="np-aurora"><span></span><span></span><span></span></div><div class="np-shade"></div></div>' +
      '<div class="np-top"><button class="np-x np-close" type="button" aria-label="Réduire le lecteur" title="Réduire (Échap)">' + I.down + '</button><div class="np-src"><small>Lecture en cours</small><b>' + esc(src.label) + '</b></div><a class="np-x np-list" href="' + src.page + '" aria-label="Voir la liste" title="Voir la liste">' + I.list + "</a></div>" +
      '<div class="np-main"><div class="np-art-wrap"><div class="np-glow"></div><div class="np-art"></div></div>' +
      '<div class="np-viz" aria-hidden="true">' + bars + "</div>" +
      '<div class="np-meta"><h2 class="np-title"></h2><p class="np-sub"></p></div>' +
      '<div class="np-seek"><div class="np-track" role="slider" tabindex="0" aria-label="Position dans la lecture"><i class="np-fill"></i><i class="np-knob"></i></div><div class="np-times"><span class="np-t1">0:00</span><span class="np-t2">0:00</span></div></div>' +
      '<div class="np-ctrls"><button class="np-x np-l" type="button"></button><button class="np-play" type="button" aria-label="Lecture"></button><button class="np-x np-r" type="button"></button></div>' +
      '<div class="np-extras"></div></div>';
    document.body.append(root);
    document.documentElement.classList.add("np-lock");
    const L = src.btns.left, R = src.btns.right;
    const l = root.querySelector(".np-l"), r = root.querySelector(".np-r");
    l.innerHTML = L[1]; l.setAttribute("aria-label", L[2]); l.onclick = () => src[L[0]]();
    r.innerHTML = R[1]; r.setAttribute("aria-label", R[2]); r.onclick = () => src[R[0]]();
    root.querySelector(".np-play").onclick = () => src.toggle();
    root.querySelector(".np-close").onclick = () => close();
    root.querySelector(".np-list").onclick = () => close();
    const track = root.querySelector(".np-track");
    let dragging = false;
    const at = (e) => { const b = track.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)); };
    track.addEventListener("pointerdown", (e) => { dragging = true; track.setPointerCapture(e.pointerId); root.classList.add("seeking"); preview(at(e)); });
    track.addEventListener("pointermove", (e) => { if (dragging) preview(at(e)); });
    track.addEventListener("pointerup", (e) => { if (!dragging) return; dragging = false; root.classList.remove("seeking"); src.seek(at(e)); });
    track.addEventListener("keydown", (e) => { const st = src.state(); if (!st.duration) return; if (e.key === "ArrowRight") src.seek((st.time + 5) / st.duration); if (e.key === "ArrowLeft") src.seek((st.time - 5) / st.duration); });
    function preview(rv) { const st = src.state(); root.querySelector(".np-fill").style.width = rv * 100 + "%"; root.querySelector(".np-knob").style.left = rv * 100 + "%"; root.querySelector(".np-t1").textContent = fmt(rv * st.duration); }
    root.paint = () => { if (!dragging) paint(); };
    lastKey = ""; lastExtras = "";
    unsub = src.sub(() => root && root.paint());
    paint();
    document.addEventListener("keydown", onKey);
    requestAnimationFrame(() => root && root.classList.add("in"));
    root.querySelector(".np-play").focus({ preventScroll: true });
  }
  function paint() {
    if (!root) return;
    const src = SRC[kind], st = src.state();
    root.classList.toggle("playing", !!st.playing);
    if (st.key !== lastKey) {
      lastKey = st.key;
      const art = root.querySelector(".np-art"); delete art.dataset.tid; src.art(art, st);
      root.querySelector(".np-title").textContent = st.title;
      root.querySelector(".np-sub").textContent = st.sub;
      const bg = root.querySelector(".np-bg-art");
      const setBg = () => { bg.innerHTML = art.innerHTML; bg.classList.remove("swap"); void bg.offsetWidth; bg.classList.add("swap"); };
      setBg();
      // la pochette d'un morceau arrive un instant plus tard (lue dans le fichier)
      if (kind === "music") [250, 700, 1500, 3000].forEach((ms) => setTimeout(() => { if (root && root.contains(art) && art.querySelector("img") && !bg.querySelector("img")) { art.classList.remove("gen"); setBg(); } }, ms));
    }
    root.querySelector(".np-sub").textContent = st.sub;
    const d = st.duration || 0, p = d ? Math.min(1, st.time / d) : 0;
    root.querySelector(".np-fill").style.width = p * 100 + "%";
    root.querySelector(".np-knob").style.left = p * 100 + "%";
    root.querySelector(".np-t1").textContent = fmt(st.time);
    root.querySelector(".np-t2").textContent = "-" + fmt(Math.max(0, d - st.time));
    root.querySelector(".np-track").setAttribute("aria-valuetext", fmt(st.time) + " sur " + fmt(d));
    const pl = root.querySelector(".np-play"); const want = st.playing ? "pause" : "play";
    if (pl.dataset.s !== want) { pl.dataset.s = want; pl.innerHTML = I[want]; pl.setAttribute("aria-label", st.playing ? "Pause" : "Lecture"); }
    const ex = src.extras(st);
    if (ex !== lastExtras && !(document.activeElement && document.activeElement.closest && document.activeElement.closest(".np-vol"))) { lastExtras = ex; root.querySelector(".np-extras").innerHTML = ex; src.wire(root); }
  }
  function onKey(e) {
    if (!root) return;
    const src = SRC[kind];
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === " " && !/INPUT|TEXTAREA|BUTTON/.test(e.target.tagName)) { e.preventDefault(); src.toggle(); }
  }
  function close(now) {
    if (!root) return;
    const r = root; root = null;
    if (unsub) { unsub(); unsub = null; }
    document.removeEventListener("keydown", onKey);
    document.documentElement.classList.remove("np-lock");
    if (now || REDUCED()) r.remove(); else { r.classList.remove("in"); r.classList.add("out"); setTimeout(() => r.remove(), 320); }
    if (lastFocus && lastFocus.focus && lastFocus.isConnected) try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
  }
  window.addEventListener("hashchange", () => { if (root) close(true); });

  window.NowPlaying = { open, close, genArt, trackArt, get open_() { return !!root; } };
})();
