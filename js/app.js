/* Pythonnn — application (vues, progression, défis, journal, musique). */
(function () {
  "use strict";
  const SECTIONS = window.SECTIONS;
  const PHASES = [
    { id: 1, name: "Les bases", sub: "Partie 1 du livre" },
    { id: 2, name: "Le niveau intermédiaire", sub: "Partie 2 du livre" },
    { id: 3, name: "POO et Python avancé", sub: "Partie 3 du livre" },
    { id: 4, name: "Les projets professionnels", sub: "Partie 4 du livre" },
    { id: 5, name: "Mise en ligne et portfolio", sub: "Partie 4 du livre" },
  ];
  SECTIONS.forEach((s, i) => { s.n = i + 1; });
  const NB_SECTIONS = SECTIONS.length;
  const bookLabel = (s) => "Livre : " + s.book.charAt(0).toLowerCase() + s.book.slice(1);
  const XP = { exercice: 10, mini: 25, projet: 50 };
  const LIVRE_PDF = "livre/Maitriser-Python.pdf";
  const TYPE_LABEL = { exercice: "Exercice", mini: "Mini-projet", projet: "Projet" };
  const LEVEL_XP = 150;
  const LEVEL_TITLES = ["Curieux", "Débutant", "Apprenti", "Apprenti confirmé", "Codeur", "Codeur confirmé", "Développeur junior", "Développeur", "Développeur confirmé", "Expert en herbe", "Pythonnn"];
  const ALL = [];
  SECTIONS.forEach((s, si) => s.challenges.forEach((c, ci) => ALL.push({ ...c, section: s, si, ci })));
  const BY_ID = Object.fromEntries(ALL.map((c) => [c.id, c]));
  const TOTAL_XP = ALL.reduce((a, c) => a + XP[c.type], 0);

  /* ---------- icônes ---------- */
  const I = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
    path: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h11"/></svg>',
    git: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="9" r="2.2"/><path d="M6 8.2v7.6M18 11.2c0 3-3 4-9.5 5.3"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6L2.5 9.3l6.6-.8z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 5v14l10-7zM16 5h3v14h-3z"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 5v14L9 12zM5 5h3v14H5z"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
    repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>',
    vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    run: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
    bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  };

  /* ---------- état ---------- */
  const KEY = "pythonnn:v1";
  const EMPTY = () => ({ v: 1, name: "", done: {}, tries: {}, code: {}, hints: {}, vs: {}, notes: {}, diff: {}, conf: {}, days: {}, journal: [] });
  let S = EMPTY();
  try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(EMPTY(), JSON.parse(raw)); } catch (e) {}
  let saveT = null;
  function save(now) {
    clearTimeout(saveT);
    const w = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Impossible d'enregistrer : la mémoire du navigateur est pleine ou bloquée."); } };
    if (now) w(); else saveT = setTimeout(w, 400);
  }
  window.addEventListener("pagehide", () => save(true));

  /* ---------- réglages (propres à chaque appareil) ---------- */
  const PKEY = "pythonnn:prefs";
  const PDEF = { theme: "dark", text: "normal", motion: "auto", bg: true, edSize: 14, edWrap: false, sound: true, vol: 0.6, playerMin: false, git: "web", remind: false, remindAt: "19:00" };
  let P = Object.assign({}, PDEF);
  try { const raw = localStorage.getItem(PKEY); if (raw) P = Object.assign({}, PDEF, JSON.parse(raw)); } catch (e) {}
  const mq = (q) => (window.matchMedia ? window.matchMedia(q) : { matches: false });
  const darkMQ = mq("(prefers-color-scheme: dark)"), motionMQ = mq("(prefers-reduced-motion: reduce)");
  const REDUCED = () => P.motion === "reduce" || (P.motion === "auto" && motionMQ.matches);
  function applyPrefs() {
    const root = document.documentElement;
    const theme = P.theme === "auto" ? (darkMQ.matches ? "dark" : "light") : P.theme;
    root.dataset.theme = theme;
    root.dataset.text = P.text;
    root.dataset.motion = REDUCED() ? "reduce" : "full";
    root.dataset.bg = P.bg ? "on" : "off";
    root.style.setProperty("--ed-size", P.edSize + "px");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f4f6fa" : "#0a101b");
  }
  function savePrefs() { try { localStorage.setItem(PKEY, JSON.stringify(P)); } catch (e) {} applyPrefs(); }
  [darkMQ, motionMQ].forEach((m) => m.addEventListener && m.addEventListener("change", applyPrefs));
  applyPrefs();

  /* ---------- sons (synthétisés, aucun fichier à télécharger) ---------- */
  const Sfx = (function () {
    let ac = null;
    function ctx() {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
      if (!ac) ac = new A();
      if (ac.state === "suspended") ac.resume();
      return ac;
    }
    // [fréquence, début (s), durée (s), forme, volume, glissando]
    const SONS = {
      success: [[523.25, 0, 0.14], [659.25, 0.09, 0.14], [783.99, 0.18, 0.34]],
      error: [[329.63, 0, 0.16, "triangle", 0.45], [246.94, 0.13, 0.34, "triangle", 0.45, 220]],
      unlock: [[523.25, 0, 0.12], [659.25, 0.08, 0.12], [783.99, 0.16, 0.12], [1046.5, 0.24, 0.55], [1318.5, 0.38, 0.6, "sine", 0.22]],
      level: [[392, 0, 0.12], [523.25, 0.1, 0.12], [659.25, 0.2, 0.12], [783.99, 0.3, 0.12], [1046.5, 0.42, 0.7, "triangle", 0.5], [1567.98, 0.42, 0.7, "sine", 0.15]],
      hint: [[880, 0, 0.18, "sine", 0.28], [1174.66, 0.08, 0.28, "sine", 0.2]],
      tap: [[740, 0, 0.07, "sine", 0.22]],
      timer: [[880, 0, 0.2, "sine", 0.4], [880, 0.25, 0.2, "sine", 0.4], [1174.66, 0.5, 0.45, "sine", 0.4]],
    };
    function note(a, out, f, t, d, type, g, f2) {
      const o = a.createOscillator(), e = a.createGain(), t0 = a.currentTime + 0.01 + t;
      o.type = type || "triangle"; o.frequency.setValueAtTime(f, t0);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
      e.gain.setValueAtTime(0.0001, t0);
      e.gain.exponentialRampToValueAtTime(g || 0.5, t0 + 0.015);
      e.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
      o.connect(e).connect(out); o.start(t0); o.stop(t0 + d + 0.05);
    }
    function play(name, force) {
      if (!P.sound && !force) return;
      try {
        const a = ctx(); if (!a) return;
        const out = a.createGain(); out.gain.value = Math.max(0, Math.min(1, +P.vol || 0)) * 0.55; out.connect(a.destination);
        (SONS[name] || []).forEach(([f, t, d, type, g, f2]) => note(a, out, f, t, d, type, g, f2));
      } catch (e) {}
    }
    return { play };
  })();

  /* ---------- outils ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k === "html") el.innerHTML = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) el.append(c instanceof Node ? c : document.createTextNode(c));
    return el;
  }
  const todayKey = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  function bumpDay(kind, amount = 1) {
    const k = todayKey(); const d = S.days[k] || { a: 0, m: 0 };
    d[kind] = (d[kind] || 0) + amount; S.days[k] = d; save();
  }
  function md(text) {
    // Mini Markdown : blocs ```, `code`, **gras**, listes « - », retours à la ligne.
    const parts = String(text).split(/```/);
    return parts.map((p, i) => {
      if (i % 2) return "<pre>" + esc(p.replace(/^\w*\n/, "")) + "</pre>";
      const lines = esc(p).split("\n");
      let out = "", inList = false;
      for (const line of lines) {
        const inline = line.split(/(`[^`]+`)/).map((seg, k) => k % 2 ? "<code>" + seg.slice(1, -1) + "</code>"
          : seg.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[\s(«'’;])\*([^*\s][^*]*?)\*(?=[\s.,;:!?)»]|$)/g, "$1<em>$2</em>")).join("");
        if (/^\s*- /.test(line)) { if (!inList) { out += "<ul>"; inList = true; } out += "<li>" + inline.replace(/^\s*- /, "") + "</li>"; }
        else { if (inList) { out += "</ul>"; inList = false; } out += inline + "<br>"; }
      }
      if (inList) out += "</ul>";
      return out.replace(/(<br>)+$/, "");
    }).join("");
  }
  function highlight(code) {
    const re = /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|[rfb]?"(?:\\.|[^"\\\n])*"|[rfb]?'(?:\\.|[^'\\\n])*')|\b(def|class|return|if|elif|else|for|while|in|import|from|as|with|try|except|finally|raise|True|False|None|and|or|not|lambda|yield|pass|break|continue|is|global)\b|\b(\d[\d_]*(?:\.\d+)?)\b|\b(print|len|range|input|int|str|float|list|dict|set|sum|min|max|sorted|open|super|isinstance|enumerate|zip)\b/g;
    let out = "", last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : m[4] ? "n" : "f";
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }
  let toastT = null;
  function toast(msg) {
    let t = $(".toast"); if (!t) { t = h("div", { class: "toast", role: "status" }); document.body.append(t); }
    t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), 3200);
  }
  function fmtTime(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function fmtSize(b) { return b > 1e6 ? (b / 1e6).toFixed(1).replace(".", ",") + " Mo" : Math.round(b / 1e3) + " Ko"; }

  /* ---------- progression ---------- */
  const isDone = (cid) => !!S.done[cid];
  const sectionDone = (s) => s.challenges.every((c) => isDone(c.id));
  const sectionCount = (s) => s.challenges.filter((c) => isDone(c.id)).length;
  function sectionUnlocked(s) { const i = SECTIONS.indexOf(s); return i === 0 || sectionDone(SECTIONS[i - 1]); }
  function challengeUnlocked(c) { return sectionUnlocked(c.section) && (c.ci === 0 || isDone(c.section.challenges[c.ci - 1].id)); }
  const earnedXp = () => ALL.filter((c) => isDone(c.id)).reduce((a, c) => a + XP[c.type], 0);
  const xp = () => Math.max(0, earnedXp() - (S.repair ? S.repair.xp : 0));
  const nextChallenge = () => ALL.find((c) => !isDone(c.id));
  function level() { const x = xp(); const n = Math.floor(x / LEVEL_XP) + 1; return { n, title: LEVEL_TITLES[Math.min(n - 1, LEVEL_TITLES.length - 1)], into: x % LEVEL_XP }; }
  function streak() {
    let n = 0; const d = new Date();
    if (!S.days[todayKey(d)]) d.setDate(d.getDate() - 1);
    while (S.days[todayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  /* ---------- série : jour manqué et mission de rattrapage ----------
     Rater un jour arrête la série et retire des XP (10 par jour manqué, 30 au plus).
     Pour les récupérer : réussir à nouveau, de mémoire, un défi déjà réussi.
     Si au plus 2 jours manquent, la mission comble aussi les trous et la série continue. */
  const addDays = (k, n) => { const d = new Date(k + "T12:00:00"); d.setDate(d.getDate() + n); return todayKey(d); };
  const dayDiff = (a, b) => Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 864e5);
  function streakEnding(k) { let n = 0; while (S.days[k]) { n++; k = addDays(k, -1); } return n; }
  function holesSince(from) { const out = [], today = todayKey(); for (let k = addDays(from, 1); k < today; k = addDays(k, 1)) if (!S.days[k]) out.push(k); return out; }
  function pickRepair(not) {
    const done = ALL.filter((c) => isDone(c.id) && c.id !== not);
    const pool = done.filter((c) => c.type !== "projet");
    const list = (pool.length ? pool : done).slice(-30);
    return list.length ? list[(Math.random() * list.length) | 0].id : null;
  }
  function checkStreak() {
    if (S.repair && !BY_ID[S.repair.cid]) delete S.repair;
    const today = todayKey();
    let L = null; for (const d in S.days) if (d < today && (!L || d > L)) L = d;
    if (!L || dayDiff(L, today) - 1 < 1) return;
    if (S.gapFrom && L <= S.gapFrom) return;
    S.gapFrom = L;
    const missed = dayDiff(L, today) - 1, earned = earnedXp();
    if (earned > 0) {
      const prev = S.repair, cid = prev ? prev.cid : pickRepair();
      if (cid) S.repair = { cid, xp: Math.min((prev ? prev.xp : 0) + Math.min(10 * missed, 30), 50, earned), from: L, missed, prevStreak: streakEnding(L), started: prev ? prev.started : false, tries: prev ? prev.tries || 0 : 0, backup: prev ? prev.backup : undefined };
    }
    save(true);
  }
  function completeRepair() {
    const r = S.repair, holes = holesSince(r.from), saved = holes.length > 0 && holes.length <= 2;
    if (saved) holes.forEach((k) => { S.days[k] = { a: 0, m: 0, r: 1 }; });
    delete S.repair; save(true);
    return { xp: r.xp, saved, missed: holes.length };
  }
  checkStreak();

  /* ---------- en-tête ---------- */
  const NAV = [["accueil", "Accueil", I.home], ["parcours", "Parcours", I.path], ["journal", "Journal", I.book], ["git", "Git", I.git], ["musique", "Musique", I.music]];
  $("#nav").append(...NAV.map(([id, label, icon]) => h("a", { href: "#" + id, "data-v": id, html: icon + "<span>" + label + "</span>" })));
  $(".top-stats").append(h("a", { class: "icon-btn gear", href: "#parametres", "data-v": "parametres", title: "Paramètres", "aria-label": "Paramètres", html: I.gear }));
  let lastXp = null, justUnlocked = null;
  /* Animations d'entrée : décalage en cascade, barres qui se remplissent, compteurs qui défilent. */
  function animateView(root) {
    [...root.children].forEach((el, i) => el.style.setProperty("--i", i));
    root.querySelectorAll(".path, .chal-list, .tests, .phases-mini, .stats").forEach((list) => {
      [...list.children].forEach((el, i) => el.style.setProperty("--i", Math.min(i, 14)));
    });
    if (REDUCED()) return;
    root.querySelectorAll(".bar > i").forEach((bar) => {
      const target = bar.style.width; bar.style.width = "0%";
      requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = target; }));
    });
    root.querySelectorAll(".stat b").forEach((b) => {
      const m = b.textContent.match(/^(\d+)(.*)$/); if (!m || +m[1] === 0) return;
      const end = +m[1], rest = m[2], t0 = performance.now(), dur = 900;
      (function tick(t) {
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        b.textContent = Math.round(end * e) + rest;
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }
  function renderTop(view) {
    document.querySelectorAll("#nav a, .gear").forEach((a) => a.removeAttribute("aria-current"));
    const cur = document.querySelector(`#nav a[data-v="${view}"], .gear[data-v="${view}"]`); if (cur) cur.setAttribute("aria-current", "page");
    $("#chipStreak").innerHTML = I.flame + streak();
    const x = xp(), chip = $("#chipXp");
    chip.innerHTML = I.star + x + '<span class="lbl"> XP</span>';
    if (lastXp !== null && x > lastXp && !REDUCED()) {
      chip.classList.remove("bump"); void chip.offsetWidth; chip.classList.add("bump");
      const r = chip.getBoundingClientRect();
      const f = h("div", { class: "xp-float", text: "+" + (x - lastXp) + " XP", style: "left:" + (r.left + r.width / 2) + "px;top:" + (r.bottom + 4) + "px" });
      document.body.append(f); setTimeout(() => f.remove(), 1400);
    }
    lastXp = x;
  }
  PyRunner.onState((s) => { const e = $("#engine"); e.dataset.s = s; e.title = { idle: "Python pas encore chargé", loading: "Chargement de Python…", ready: "Python est prêt", error: "Python n'a pas pu se charger" }[s] || ""; });

  /* ---------- routeur ---------- */
  const app = $("#app");
  let cleanup = null;
  function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    const hash = location.hash.slice(1) || "accueil";
    if (hash === "accueil") checkStreak();
    let view = hash, node;
    if (hash.startsWith("section-")) { const s = SECTIONS.find((x) => x.id === hash.slice(8)); node = s ? viewSection(s) : null; view = "parcours"; }
    else if (hash.startsWith("defi-")) { const c = BY_ID[hash.slice(5)]; node = c ? viewChallenge(c) : null; view = "parcours"; }
    else node = ({ accueil: viewHome, parcours: viewPath, journal: viewJournal, git: viewGit, musique: viewMusic, apropos: viewAbout, mentions: viewLegal, parametres: viewSettings }[hash] || (() => null))();
    if (!node) { location.replace("#accueil"); return; }
    app.replaceChildren(node);
    animateView(node);
    renderTop(view);
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  /* Crédit caché : 5 clics rapides sur le logo, ou taper « delphinZdonn » au clavier. */
  (function () {
    let clics = [], tape = "";
    const reveler = () => {
      if (document.querySelector(".secret-credit")) return;
      const el = h("div", { class: "secret-credit", role: "status", html: "Pythonnn a été imaginé et créé par <b>DZ. Don'N</b>" });
      document.body.append(el); confetti(1); setTimeout(() => el.remove(), 4500);
    };
    const mark = document.querySelector(".logo-mark");
    if (mark) mark.addEventListener("click", (e) => {
      const t = Date.now(); clics = clics.filter((x) => t - x < 2000); clics.push(t);
      if (clics.length >= 5) { e.preventDefault(); clics = []; reveler(); }
    });
    document.addEventListener("keydown", (e) => {
      if (e.target.closest && e.target.closest("input, textarea, .CodeMirror")) return;
      tape = (tape + (e.key || "")).slice(-12).toLowerCase();
      if (tape === "delphinzdonn") reveler();
    });
    try { console.log("%cPythonnn%c · une création de DZ. Don'N", "color:#f2c84b;font-weight:700", "color:#77aef0"); } catch (e) {}
  })();

  /* ---------- à propos & FAQ ---------- */
  function viewAbout() {
    const faq = [
      ["Faut-il déjà savoir programmer ?", "Non. La section 1 part de zéro : afficher un texte, utiliser des variables, prendre des décisions. Chaque notion est expliquée avant d'être utilisée."],
      ["Combien ça coûte ?", "Rien. Le site et le livre en PDF sont gratuits, sans publicité et sans compte à créer."],
      ["Faut-il installer quelque chose ?", "Non pour commencer : Python s'exécute directement dans ton navigateur (environ 10 Mo téléchargés au premier défi). Pour les projets, le livre explique comment installer Python et VS Code sur ton ordinateur."],
      ["Comment mes réponses sont-elles corrigées ?", "Chaque défi a des tests automatiques. Quand tu cliques sur « Vérifier », ton code est exécuté et comparé aux résultats attendus. En cas d'erreur, le site t'explique le problème en français."],
      ["Je suis bloqué sur un défi, que faire ?", "Ouvre les indices, un par un. Après trois essais, une solution possible devient consultable. Note ton blocage dans le journal : relire ses difficultés résolues est très motivant."],
      ["Où sont enregistrés mes progrès ?", "Uniquement dans ton navigateur, sur ton appareil. Pour changer d'appareil, utilise « Exporter ma progression » dans les Paramètres (roue dentée en haut), puis « Importer » sur l'autre appareil."],
      ["Que se passe-t-il si je rate un jour ?", "Ta série de jours d'affilée s'arrête et tu perds quelques XP (10 par jour manqué, 30 au plus), jamais tes défis réussis. Une mission de rattrapage apparaît sur l'accueil : réussis à nouveau, de mémoire, un défi déjà fait pour récupérer tes XP. Si tu as manqué 2 jours ou moins, la mission sauve aussi ta série."],
      ["Peut-on installer Pythonnn comme une application ?", "Oui. Dans les Paramètres, section « Application », un bouton l'installe sur ton ordinateur ou ton téléphone (Android, ou iPhone via Partager puis « Sur l'écran d'accueil »). Il s'ouvre alors en plein écran, comme une vraie application."],
      ["Combien de temps faut-il ?", "À raison de quelques heures par semaine, compte quelques mois pour tout le parcours. Mieux vaut un peu chaque jour qu'une longue séance par semaine."],
      ["Ça marche sur téléphone ?", "Oui, tout le site fonctionne sur téléphone. Pour écrire beaucoup de code, un ordinateur reste plus confortable."],
    ];
    return h("section", { class: "view" },
      h("div", null, h("div", { class: "eyebrow", text: "À propos" }), h("h1", { style: "margin-top:6px", text: "Apprendre Python, vraiment" }),
        h("p", { class: "muted", style: "max-width:65ch;margin-top:6px", text: "Pythonnn s'adresse à toute personne qui veut apprendre Python : débutant complet, étudiant, professionnel en reconversion ou simple curieux. On apprend en écrivant du vrai code, pas en regardant des vidéos." })),
      h("div", { class: "three" },
        aboutStep("1", "Lis le chapitre", "Le livre « Maîtriser Python » explique chaque notion pas à pas. Chaque chapitre correspond à une section du site."),
        aboutStep("2", "Relève les défis", "Écris ton code dans le navigateur. Il est exécuté et vérifié immédiatement, et la section suivante se débloque quand tout fonctionne."),
        aboutStep("3", "Construis tes projets", "Des mini-projets dans chaque section, puis 8 grands projets professionnels, jusqu'à ton propre portfolio en ligne.")),
      h("div", { class: "panel book-panel" },
        h("div", { class: "book-cover", "aria-hidden": "true", html: '<span>Maîtriser</span><b>Python</b><i></i>' }),
        h("div", { class: "book-info" },
          h("h2", { text: "Le livre est gratuit" }),
          h("p", { class: "muted", text: "Télécharge-le et garde-le à côté de toi : 15 chapitres, des centaines d'exemples et 8 grands projets, dans le même ordre que le parcours." }),
          h("div", { class: "row" }, h("a", { class: "btn go", href: LIVRE_PDF, download: "Maitriser-Python.pdf", target: "_blank", rel: "noopener", html: I.book + "Télécharger le livre (PDF)" })))),
      h("div", { class: "panel" }, h("h2", { text: "Questions fréquentes" }),
        h("div", { class: "faq" }, faq.map(([q, r]) => h("details", null, h("summary", { text: q }), h("p", { class: "muted", text: r }))))),
      h("div", { class: "row", style: "justify-content:center" }, h("a", { class: "btn go", href: "#parcours", html: I.play + "Commencer le parcours" })));
  }
  const aboutStep = (n, t, d) => h("div", { class: "panel about-step" }, h("span", { class: "about-n", text: n }), h("h3", { text: t }), h("p", { class: "muted", text: d }));

  /* ---------- mentions légales & confidentialité ---------- */
  function viewLegal() {
    const bloc = (titre, paras) => h("div", { class: "panel legal" }, h("h2", { text: titre }), paras.map((p) => h("p", { html: p })));
    return h("section", { class: "view" },
      h("div", null, h("div", { class: "eyebrow", text: "Informations" }), h("h1", { style: "margin-top:6px", text: "Mentions légales et confidentialité" }),
        h("p", { class: "muted", style: "max-width:65ch;margin-top:6px", text: "En bref : pas de compte, pas de cookie publicitaire, pas de mesure d'audience. Tes progrès restent sur ton appareil." })),
      bloc("Éditeur", ["Pythonnn est un projet éducatif personnel et non commercial, proposé gratuitement."]),
      bloc("Hébergement", ["Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com)."]),
      bloc("Tes données", [
        "Pythonnn ne possède <b>aucun serveur ni base de données</b> : rien de ce que tu écris n'est envoyé à l'éditeur du site.",
        "Ta progression, ton code, ton journal et tes réglages sont enregistrés dans le <b>stockage local de ton navigateur</b> (localStorage). Les morceaux de musique que tu ajoutes restent dans ton navigateur (IndexedDB) et ne sont jamais envoyés en ligne.",
        "Tu peux tout effacer à tout moment avec « Tout recommencer » dans les Paramètres, ou en supprimant les données du site dans les réglages de ton navigateur.",
      ]),
      bloc("Services tiers", [
        "Pour fonctionner, le site charge des fichiers depuis des services publics : les polices de caractères (Google Fonts), l'éditeur de code (cdnjs, Cloudflare) et le moteur Python (jsDelivr). Comme pour tout site web, ces services reçoivent l'adresse IP de ton appareil au moment du téléchargement.",
        "L'hébergeur peut conserver des journaux techniques (adresse IP, date, page demandée) pour la sécurité du service.",
      ]),
      bloc("Cookies", ["Pythonnn n'utilise aucun cookie publicitaire ni outil de mesure d'audience. Aucun bandeau de consentement n'est donc nécessaire."]),
      bloc("Propriété intellectuelle", ["Les textes, exercices et le livre « Maîtriser Python » sont mis à disposition pour un usage personnel et éducatif. Le code que tu écris t'appartient."]),
      h("p", { class: "muted", style: "font-size:0.8667rem", text: "Dernière mise à jour : novembre 2026." }));
  }

  /* ---------- accueil ---------- */
  function viewHome() {
    const lv = level(), nx = nextChallenge(), x = xp();
    const doneCount = Object.keys(S.done).filter((k) => BY_ID[k]).length;
    const v = h("section", { class: "view" });
    const hero = h("div", { class: "hero" },
      h("div", { class: "panel hello" },
        h("div", { class: "eyebrow", text: new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) }),
        h("h1", { html: "Salut <span>" + esc(S.name || "toi") + "</span>, prêt à coder ?" }),
        h("div", { class: "level" },
          h("div", { class: "level-badge", text: String(lv.n) }),
          h("div", { class: "level-info" },
            h("b", { text: "Niveau " + lv.n + " · " + lv.title }),
            h("div", { class: "muted", style: "font-size:0.8667rem", text: lv.into + " / " + LEVEL_XP + " XP avant le niveau suivant" }),
            h("div", { class: "bar" }, h("i", { style: "width:" + (lv.into / LEVEL_XP * 100) + "%" })))),
        h("div", { class: "stats" },
          stat(streak(), "jours d'affilée"), stat(x, "XP sur " + TOTAL_XP), stat(doneCount + "/" + ALL.length, "défis réussis"), stat(SECTIONS.filter(sectionDone).length + "/" + SECTIONS.length, "sections terminées"))),
      h("div", { class: "panel continue" },
        h("div", { class: "eyebrow", text: nx ? "Ta prochaine étape" : "Parcours terminé" }),
        nx ? [
          h("div", { class: "row" }, h("span", { class: "pill " + nx.type, text: TYPE_LABEL[nx.type] }), h("span", { class: "muted", style: "font-size:0.8667rem", text: "Section " + nx.section.n + " · " + nx.section.title + " · " + bookLabel(nx.section) })),
          h("h2", { text: nx.title }),
          h("p", { class: "muted", text: nx.section.goal }),
          h("a", { class: "btn go", href: "#defi-" + nx.id, html: I.play + "Continuer" }),
        ] : [h("h2", { text: "Bravo, tu as terminé les " + NB_SECTIONS + " sections !" }), h("p", { class: "muted", text: "Ton portfolio est en ligne : partage-le ! Relis ton journal pour mesurer le chemin parcouru." })]));
    v.append(hero);
    const sc = streakCard(); if (sc) v.append(sc);
    v.append(h("div", { class: "panel book-panel" },
      h("div", { class: "book-cover", "aria-hidden": "true", html: '<span>Maîtriser</span><b>Python</b><i></i>' }),
      h("div", { class: "book-info" },
        h("div", { class: "eyebrow", text: "Le livre du parcours" }),
        h("h2", { text: "Maîtriser Python, de zéro au niveau professionnel" }),
        h("p", { class: "muted", text: "Télécharge le livre avant de commencer : chaque chapitre correspond à une section du site, avec les explications, les exercices et les projets." }),
        h("div", { class: "row", style: "gap:10px;flex-wrap:wrap" },
          h("a", { class: "btn go", href: LIVRE_PDF, download: "Maitriser-Python.pdf", target: "_blank", rel: "noopener", html: I.book + "Télécharger le livre (PDF)" })))));

    const heat = h("div", { class: "heat", "aria-label": "Jours d'activité sur les 26 dernières semaines" });
    const end = new Date(), start = new Date(); start.setDate(end.getDate() - 7 * 26 + 1); start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    for (const d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const k = todayKey(d), e = S.days[k], score = e ? (e.a || 0) + Math.floor((e.m || 0) / 15) : 0;
      const lvl = score === 0 ? "" : score < 2 ? "l1" : score < 4 ? "l2" : score < 7 ? "l3" : "l4";
      heat.append(h("i", { class: (lvl + (k === todayKey() ? " today" : "")).trim() || null, title: d.toLocaleDateString("fr-FR", { day: "numeric", month: "long" }) + (e ? ` : ${e.a || 0} action(s), ${e.m || 0} min de concentration` : " : rien") }));
    }
    const heatWrap = h("div", { class: "heat-wrap" }, heat);
    v.append(h("div", { class: "panel" },
      h("div", { class: "row" }, h("div", null, h("div", { class: "eyebrow", text: "Régularité" }), h("h2", { style: "margin-top:4px", text: "Mes jours de pratique" })), h("div", { class: "spacer" }), h("a", { class: "btn small", href: "#musique", text: "Lancer une séance de concentration" })),
      h("p", { class: "muted", style: "margin:8px 0 14px;font-size:0.9333rem", text: "Chaque défi réussi, case cochée ou séance de concentration colore la journée. Vise un peu chaque jour plutôt que beaucoup une fois par semaine." }),
      heatWrap,
      h("div", { class: "legend", html: 'Moins <i></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i> Plus'  })));
    requestAnimationFrame(() => (heatWrap.scrollLeft = heatWrap.scrollWidth));

    v.append(h("div", null, h("div", { class: "eyebrow", style: "margin-bottom:10px", text: "Les 5 phases" }),
      h("div", { class: "phases-mini" }, PHASES.map((p) => {
        const cs = ALL.filter((c) => c.section.phase === p.id), d = cs.filter((c) => isDone(c.id)).length, pc = Math.round(d / cs.length * 100);
        return h("a", { class: "panel phase-mini", href: "#parcours", style: "text-decoration:none;color:inherit" },
          h("div", { class: "n", text: "Phase " + p.id + " · " + pc + " %" }), h("h3", { text: p.name }), h("div", { class: "bar" }, h("i", { style: "width:" + pc + "%" })));
      }))));

    return v;
  }
  const stat = (b, s) => h("div", { class: "stat" }, h("b", { text: String(b) }), h("span", { text: s }));

  /* ---------- carte « série » de l'accueil ---------- */
  function streakCard() {
    const r = S.repair && BY_ID[S.repair.cid] ? S.repair : null;
    if (r) {
      const c = BY_ID[r.cid], holes = holesSince(r.from).length, saveable = holes > 0 && holes <= 2;
      const jours = r.missed + " jour" + (r.missed > 1 ? "s" : "");
      return h("div", { class: "panel mission" },
        h("div", { class: "mission-ic", html: I.flame }),
        h("div", { class: "mission-txt" },
          h("div", { class: "eyebrow", text: "Mission de rattrapage" }),
          h("h2", { text: "Récupère tes " + r.xp + " XP" }),
          h("p", { class: "muted", text: "Tu n'as pas pratiqué pendant " + jours + " : ta série s'est arrêtée et tu as perdu " + r.xp + " XP. Réussis à nouveau « " + c.title + " » (section " + c.section.n + "), de mémoire, pour les récupérer" + (saveable ? " et sauver ta série de " + r.prevStreak + " jour" + (r.prevStreak > 1 ? "s" : "") + "." : ".") }),
          h("div", { class: "row", style: "margin-top:4px" },
            h("a", { class: "btn go", href: "#defi-" + c.id, html: I.play + "Relever la mission" }),
            r.started ? null : h("button", { class: "btn small ghost", type: "button", text: "Un autre défi", onclick: () => { const n = pickRepair(r.cid); if (n) { r.cid = n; save(true); route(); } } }))));
    }
    const n = streak();
    if (n > 0 && !S.days[todayKey()]) {
      const nx = nextChallenge();
      return h("div", { class: "panel mission warn" },
        h("div", { class: "mission-ic", html: I.flame }),
        h("div", { class: "mission-txt" },
          h("div", { class: "eyebrow", text: "Ta série est en jeu" }),
          h("h2", { text: n + " jour" + (n > 1 ? "s" : "") + " d'affilée : ne t'arrête pas !" }),
          h("p", { class: "muted", text: "Un seul défi réussi, une case cochée ou une séance de concentration aujourd'hui suffit. Sinon, la série s'arrête à minuit et tu perds des XP." }),
          h("div", { class: "row", style: "margin-top:4px" },
            nx ? h("a", { class: "btn go", href: "#defi-" + nx.id, html: I.play + "Faire un défi" }) : null,
            P.remind ? null : h("a", { class: "btn small ghost", href: "#parametres", html: I.bell + "Me le rappeler chaque jour" }))));
    }
    return null;
  }

  /* ---------- rappels ---------- */
  const notifOK = () => "Notification" in window;
  function notify(title, body) {
    const opts = { body, icon: "img/icon-192.png", badge: "img/icon-192.png", tag: "pythonnn-rappel", lang: "fr" };
    const fallback = () => { try { new Notification(title, opts); } catch (e) {} };
    if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.ready.then((reg) => reg.showNotification(title, opts)).catch(fallback);
    else fallback();
  }
  function reminderTick() {
    if (!P.remind || !notifOK() || Notification.permission !== "granted") return;
    const now = new Date(), [hh, mm] = String(P.remindAt || "19:00").split(":").map(Number), k = todayKey();
    if (now.getHours() * 60 + now.getMinutes() < hh * 60 + mm || S.days[k] || S.notified === k) return;
    S.notified = k; save(true);
    const n = streak();
    notify(n ? "Ta série de " + n + " jour" + (n > 1 ? "s" : "") + " t'attend" : "C'est l'heure de coder !", n ? "Un seul défi aujourd'hui suffit pour la garder." : "Un petit défi Python aujourd'hui ? Dix minutes suffisent.");
  }
  setInterval(reminderTick, 60000); setTimeout(reminderTick, 5000);
  function siteUrl() { return /^https?:$/.test(location.protocol) && !/claude/.test(location.hostname) ? location.origin + location.pathname : "https://pythonnn.vercel.app/"; }
  function downloadIcs() {
    const [hh, mm] = String(P.remindAt || "19:00").split(":"), d = new Date(), p2 = (x) => String(x).padStart(2, "0");
    const day = d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate());
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Pythonnn//Rappel quotidien//FR", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
      "UID:pythonnn-rappel-" + Date.now() + "@pythonnn", "DTSTAMP:" + stamp, "DTSTART:" + day + "T" + p2(hh) + p2(mm) + "00", "DURATION:PT20M", "RRULE:FREQ=DAILY",
      "SUMMARY:Pythonnn : ma séance de Python", "DESCRIPTION:Un défi par jour pour garder ta série. " + siteUrl(), "URL:" + siteUrl(),
      "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:PT0M", "DESCRIPTION:C'est l'heure de coder sur Pythonnn !", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = h("a", { href: URL.createObjectURL(new Blob([ics], { type: "text/calendar" })), download: "rappel-pythonnn.ics" });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast("Ouvre le fichier téléchargé pour ajouter le rappel à ton agenda.");
  }

  /* ---------- application installable ---------- */
  let installEvt = null;
  const isStandalone = () => mq("(display-mode: standalone)").matches || navigator.standalone === true;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; const b = document.getElementById("installBox"); if (b) paintInstall(b); });
  window.addEventListener("appinstalled", () => { installEvt = null; Sfx.play("unlock"); toast("Pythonnn est installé : retrouve-le sur ton écran d'accueil."); const b = document.getElementById("installBox"); if (b) paintInstall(b); });
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost") && !/claude/.test(location.hostname)) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
  function paintInstall(box) {
    let kids;
    if (isStandalone()) kids = [h("p", { class: "ok-line", html: I.check + "Pythonnn est installé et ouvert comme une application." })];
    else if (installEvt) kids = [
      h("p", { class: "muted", text: "Ajoute Pythonnn à ton écran d'accueil ou à ton bureau : il s'ouvre en plein écran, sans barre d'adresse, et se lance même sans connexion une fois Python chargé." }),
      h("div", null, h("button", { class: "btn go", type: "button", html: I.phone + "Installer l'application", onclick: async () => { const ev = installEvt; installEvt = null; ev.prompt(); try { await ev.userChoice; } catch (e) {} paintInstall(box); } }))];
    else if (isIOS()) kids = [
      h("p", { class: "muted", text: "Sur iPhone et iPad, l'installation se fait depuis Safari, en trois gestes :" }),
      h("ol", { class: "steps", html: "<li>Touche le bouton <b>Partager</b> (le carré avec une flèche vers le haut).</li><li>Choisis <b>Sur l'écran d'accueil</b>.</li><li>Touche <b>Ajouter</b> : l'icône Pythonnn apparaît à côté de tes autres applis.</li>" })];
    else kids = [
      h("p", { class: "muted", text: "Pythonnn peut s'installer comme une application. Selon ton navigateur :" }),
      h("ul", { class: "steps", style: "list-style:disc", html: "<li><b>Chrome, Edge (ordinateur)</b> : l'icône d'installation à droite de la barre d'adresse, ou menu ⋮ puis « Installer Pythonnn ».</li><li><b>Android</b> : menu ⋮ puis « Ajouter à l'écran d'accueil » ou « Installer l'application ».</li><li><b>iPhone</b> : dans Safari, Partager puis « Sur l'écran d'accueil ».</li>" })];
    box.replaceChildren(...kids);
  }

  /* ---------- paramètres ---------- */
  function seg(label, options, value, onpick) {
    const g = h("div", { class: "seg", role: "radiogroup", "aria-label": label });
    options.forEach(([v, t]) => g.append(h("button", { type: "button", role: "radio", "aria-checked": String(v === value), text: t, onclick: () => {
      g.querySelectorAll("button").forEach((b) => b.setAttribute("aria-checked", String(b.textContent === t)));
      onpick(v); Sfx.play("tap");
    } })));
    return g;
  }
  function toggle(label, on, onchange) {
    const b = h("button", { class: "switch", type: "button", role: "switch", "aria-checked": String(!!on), "aria-label": label });
    b.addEventListener("click", () => { const v = b.getAttribute("aria-checked") !== "true"; b.setAttribute("aria-checked", String(v)); onchange(v); });
    return b;
  }
  const setRow = (title, desc, ...ctl) => h("div", { class: "set-row" },
    h("div", { class: "set-txt" }, h("b", { text: title }), desc ? h("span", { class: "muted", text: desc }) : null),
    h("div", { class: "set-ctl" }, ...ctl));
  const setPanel = (icon, title, ...rows) => h("div", { class: "panel set-panel" }, h("h2", { html: '<span class="set-ic">' + icon + "</span>" + esc(title) }), ...rows);
  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const CODE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg>';
  const USER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';

  function viewSettings() {
    const v = h("section", { class: "view settings" },
      h("div", null, h("div", { class: "eyebrow", text: "Réglages de cet appareil" }), h("h1", { style: "margin-top:6px", text: "Paramètres" }),
        h("p", { class: "muted", style: "max-width:65ch;margin-top:6px", text: "Adapte Pythonnn à ta façon de travailler. Les réglages sont enregistrés dans ce navigateur et s'appliquent tout de suite." })));

    // Profil
    v.append(setPanel(USER, "Profil",
      setRow("Prénom", "Affiché sur l'accueil.", h("input", { type: "text", id: "nameInput", value: S.name, maxlength: "30", autocomplete: "given-name", "aria-label": "Prénom", onchange: (e) => { S.name = e.target.value.trim(); save(); toast("Prénom enregistré."); } }))));

    // Apparence
    v.append(setPanel(SUN, "Apparence",
      setRow("Thème", "Le mode automatique suit le réglage de ton appareil.", seg("Thème", [["dark", "Sombre"], ["light", "Clair"], ["auto", "Automatique"]], P.theme, (x) => { P.theme = x; savePrefs(); })),
      setRow("Taille du texte", "Agrandis le texte pour lire plus confortablement.", seg("Taille du texte", [["small", "Petite"], ["normal", "Normale"], ["large", "Grande"], ["xlarge", "Très grande"]], P.text, (x) => { P.text = x; savePrefs(); })),
      setRow("Animations", "« Réduites » coupe les mouvements et les confettis.", seg("Animations", [["auto", "Automatiques"], ["reduce", "Réduites"]], P.motion, (x) => { P.motion = x; savePrefs(); })),
      setRow("Image de fond", "La constellation de code derrière les pages.", toggle("Image de fond", P.bg, (x) => { P.bg = x; savePrefs(); }))));

    // Éditeur
    const sample = h("pre", { class: "code ed-sample", html: highlight('def saluer(prenom):\n    return f"Bonjour {prenom} !"  # une longue ligne pour voir le retour à la ligne automatique') });
    const paintSample = () => { sample.style.fontSize = P.edSize + "px"; sample.style.whiteSpace = P.edWrap ? "pre-wrap" : "pre"; };
    paintSample();
    v.append(setPanel(CODE, "Éditeur de code",
      setRow("Taille du code", null, h("select", { "aria-label": "Taille du code", onchange: (e) => { P.edSize = +e.target.value; savePrefs(); paintSample(); } },
        [12, 13, 14, 15, 16, 18, 20].map((n) => h("option", { value: n, text: n + " px" + (n === 14 ? " (par défaut)" : ""), selected: n === P.edSize })))),
      setRow("Retour à la ligne automatique", "Pratique sur téléphone : plus besoin de défiler sur le côté.", toggle("Retour à la ligne automatique", P.edWrap, (x) => { P.edWrap = x; savePrefs(); paintSample(); })),
      sample));

    // Sons
    const vol = h("input", { type: "range", min: "0", max: "1", step: "0.05", value: P.vol, "aria-label": "Volume des sons", class: "vol" });
    vol.addEventListener("input", () => { P.vol = +vol.value; savePrefs(); });
    vol.addEventListener("change", () => Sfx.play("success"));
    v.append(setPanel(I.vol, "Sons",
      setRow("Effets sonores", "Un son quand tu réussis, quand ton code a une erreur, quand une section se débloque ou que tu passes un niveau.", toggle("Effets sonores", P.sound, (x) => { P.sound = x; savePrefs(); if (x) Sfx.play("success"); })),
      setRow("Volume des effets", null, vol),
      setRow("Écouter", null, h("div", { class: "row" },
        [["success", "Réussite"], ["error", "Erreur"], ["unlock", "Section débloquée"], ["level", "Niveau"]].map(([k, t]) => h("button", { class: "btn small", type: "button", text: t, onclick: () => Sfx.play(k, true) }))))));

    // Musique
    v.append(setPanel(I.music, "Musique de travail",
      setRow("Lecteur en bas de l'écran", "Réduit, il devient une petite bulle que tu touches pour le rouvrir. La musique continue.", seg("Lecteur", [[false, "Affiché"], [true, "Réduit"]], !!P.playerMin, (x) => { P.playerMin = x; savePrefs(); paintPlayer(); })),
      setRow("Ma playlist", "Ajoute ou retire tes morceaux.", h("a", { class: "btn small", href: "#musique", text: "Ouvrir ma musique" }))));

    // Git
    v.append(setPanel(I.git, "Git et GitHub",
      setRow("Ma méthode pour publier", "Choisis ce qui te convient, tu pourras changer à tout moment. Les sections afficheront les étapes de cette méthode.",
        h("select", { "aria-label": "Méthode Git", onchange: (e) => { P.git = e.target.value; savePrefs(); } }, GIT_LEVELS.map((g) => h("option", { value: g.id, text: g.short, selected: g.id === P.git })))),
      setRow("Le guide complet", null, h("a", { class: "btn small", href: "#git", text: "Ouvrir le guide Git" }))));

    // Rappels
    const permTxt = h("p", { class: "muted small-note" });
    const paintPerm = () => {
      permTxt.textContent = !notifOK() ? "Ce navigateur ne gère pas les notifications : utilise le rappel dans ton agenda, juste en dessous."
        : Notification.permission === "granted" ? (P.remind ? "Notifications autorisées. Tu seras prévenu à " + P.remindAt + " si tu n'as pas encore pratiqué, tant que Pythonnn est ouvert ou installé." : "Notifications autorisées.")
        : Notification.permission === "denied" ? "Les notifications sont bloquées pour ce site : autorise-les dans les réglages du navigateur, ou utilise le rappel dans ton agenda."
        : "Ton navigateur te demandera l'autorisation d'afficher des notifications.";
    };
    paintPerm();
    v.append(setPanel(I.bell, "Rappels et série",
      setRow("Rappel quotidien", "Si tu n'as pas encore pratiqué à l'heure choisie, Pythonnn t'envoie une notification pour ne pas perdre ta série.", toggle("Rappel quotidien", P.remind, async (x) => {
        P.remind = x; savePrefs();
        if (x && notifOK() && Notification.permission === "default") { try { await Notification.requestPermission(); } catch (e) {} }
        paintPerm(); if (x) reminderTick();
      })),
      setRow("Heure du rappel", null, h("input", { type: "time", value: P.remindAt, "aria-label": "Heure du rappel", onchange: (e) => { P.remindAt = e.target.value || "19:00"; savePrefs(); paintPerm(); } })),
      setRow("Rappel dans mon agenda", "Le plus fiable : un événement quotidien dans l'agenda de ton téléphone ou de ton ordinateur, qui sonne même quand le site est fermé.", h("button", { class: "btn small", type: "button", html: I.cal + "Ajouter à mon agenda", onclick: downloadIcs })),
      permTxt,
      h("details", { class: "set-more" }, h("summary", { text: "Comment fonctionnent les rappels ?" }),
        h("p", { class: "muted", text: "Pythonnn n'a pas de serveur et ne connaît ni ton adresse e-mail ni ton téléphone : c'est ce qui protège ta vie privée. Les notifications sont donc envoyées par ton navigateur lui-même, quand Pythonnn est ouvert, même dans un autre onglet, ou installé comme application. Sur iPhone, elles demandent d'installer l'application. Pour un rappel garanti chaque jour, même téléphone verrouillé, ajoute l'événement à ton agenda." }),
        h("p", { class: "muted", text: "La règle de la série : chaque jour où tu réussis un défi, coches une case ou termines une séance de concentration compte. Si tu rates un jour, la série s'arrête et tu perds 10 XP par jour manqué (30 au plus). Une mission de rattrapage te permet de les récupérer, et de sauver ta série si tu as manqué 2 jours ou moins." }))));

    // Application
    const installBox = h("div", { id: "installBox", class: "install-box" });
    paintInstall(installBox);
    v.append(setPanel(I.phone, "Application", installBox));

    // Données
    const msg = h("p", { class: "muted small-note", text: "Tes progrès sont enregistrés dans ce navigateur. Exporte une copie pour les garder ou les passer sur un autre appareil." });
    const file = h("input", { type: "file", accept: "application/json,.json", hidden: true, id: "importFile" });
    file.addEventListener("change", async () => {
      const f = file.files[0]; if (!f) return;
      try { const d = JSON.parse(await f.text()); if (!d || typeof d.done !== "object") throw 0; S = Object.assign(EMPTY(), d); save(true); route(); toast("Progression importée."); }
      catch (e) { msg.textContent = "Ce fichier n'est pas une sauvegarde Pythonnn valide."; }
      file.value = "";
    });
    const armed = (label, confirmLabel, act) => {
      const b = h("button", { class: "btn small danger", type: "button", text: label });
      b.addEventListener("click", () => {
        if (b.dataset.armed) { act(); return; }
        b.dataset.armed = "1"; b.textContent = confirmLabel;
        setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = label; } }, 4000);
      });
      return b;
    };
    v.append(setPanel(I.shield, "Mes données",
      setRow("Sauvegarde", "Un fichier .json avec tout ton parcours, ton code et ton journal.", h("div", { class: "row" },
        h("button", { class: "btn small", type: "button", text: "Exporter ma progression", onclick: exportData }),
        h("label", { class: "btn small", for: "importFile", text: "Importer" }), file)),
      setRow("Réglages", "Remet l'apparence, les sons et les rappels comme au premier jour.", armed("Réinitialiser les réglages", "Confirmer ?", () => { P = Object.assign({}, PDEF); savePrefs(); paintPlayer(); route(); toast("Réglages réinitialisés."); })),
      setRow("Tout recommencer", "Efface les défis réussis, le code, le journal et la série. Irréversible.", armed("Tout recommencer", "Confirmer : tout effacer ?", () => { const name = S.name; S = EMPTY(); S.name = name; save(true); route(); toast("Progression remise à zéro."); })),
      msg));
    return v;
  }
  function exportData() {
    const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
    const a = h("a", { href: URL.createObjectURL(blob), download: "pythonnn-" + todayKey() + ".json" });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  /* ---------- parcours ---------- */
  function viewPath() {
    const v = h("section", { class: "view" },
      h("div", null, h("div", { class: "eyebrow", text: NB_SECTIONS + " sections · " + ALL.length + " défis · un chapitre du livre par section" }), h("h1", { style: "margin-top:6px", text: "Ton parcours" }),
        h("p", { class: "muted", style: "max-width:65ch;margin-top:6px", text: "Chaque section se débloque quand tous les défis de la précédente sont réussis. Écris ton code, lance la vérification, et avance." })));
    for (const p of PHASES) {
      const secs = SECTIONS.filter((s) => s.phase === p.id);
      const cs = secs.flatMap((s) => s.challenges), d = cs.filter((c) => isDone(c.id)).length;
      const path = h("div", { class: "path" });
      for (const s of secs) {
        const st = sectionDone(s) ? "done" : sectionUnlocked(s) ? "available" : "locked";
        const cnt = sectionCount(s), tot = s.challenges.length;
        const ring = st === "available" && cnt > 0 ? ringSvg(cnt / tot) : "";
        const a = h("a", { class: "node " + st, href: st === "locked" ? "#parcours" : "#section-" + s.id, "aria-label": "Section " + s.n + " : " + s.title + (st === "locked" ? " (verrouillée)" : "") },
          h("span", { class: "disc", html: (st === "locked" ? I.lock : st === "done" ? I.check : String(s.n)) + ring }),
          h("span", { class: "label" }, h("b", { text: s.n + ". " + s.title }), h("span", { class: "book-tag", text: bookLabel(s) }), h("span", { text: st === "locked" ? "Termine la section " + (s.n - 1) + " pour débloquer" : cnt + " / " + tot + " défis" })));
        if (justUnlocked === s.id && st !== "locked") { a.classList.add("unlocking"); justUnlocked = null; }
        if (st === "locked") a.addEventListener("click", (e) => { e.preventDefault(); toast("Section verrouillée : réussis d'abord tous les défis de la section " + (s.n - 1) + "."); });
        path.append(a);
      }
      v.append(h("div", { class: "path-phase" },
        h("div", { class: "phase-banner" }, h("span", { class: "num", text: "Phase " + p.id + " · " + p.sub }), h("h2", { text: p.name }), h("span", { class: "pct", text: d + " / " + cs.length + " défis" })),
        path));
    }
    return v;
  }
  function ringSvg(f) {
    const r = 44, c = 2 * Math.PI * r;
    return `<svg class="ring" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="${r}" fill="none" stroke="#f2c84b" stroke-width="4" stroke-linecap="round" stroke-dasharray="${c * f} ${c}" transform="rotate(-90 48 48)"/></svg>`;
  }

  /* ---------- section ---------- */
  function viewSection(s) {
    if (!sectionUnlocked(s)) { toast("Cette section est encore verrouillée."); return viewPath(); }
    const cnt = sectionCount(s), tot = s.challenges.length, phase = PHASES.find((p) => p.id === s.phase);
    const v = h("section", { class: "view" });
    v.append(h("nav", { class: "crumbs" }, h("a", { href: "#parcours", text: "Parcours" }), "›", h("span", { text: "Phase " + phase.id + " · " + phase.name })));
    v.append(h("div", { class: "sec-head" },
      h("div", { style: "flex:1;min-width:240px" }, h("div", { class: "row", style: "gap:8px" }, h("span", { class: "eyebrow", text: "Section " + s.n }), h("a", { class: "book-chip", href: LIVRE_PDF, target: "_blank", rel: "noopener", title: "Ouvrir le livre (PDF)", html: I.book + esc(bookLabel(s)) })), h("h1", { style: "margin-top:4px", text: s.title }), h("p", { class: "muted", style: "margin-top:6px", text: s.goal })),
      h("div", null, h("div", { class: "muted", style: "font-size:0.8667rem;margin-bottom:6px", text: cnt + " / " + tot + " défis réussis" }), h("div", { class: "bar" }, h("i", { style: "width:" + (cnt / tot * 100) + "%" })))));

    const lesson = h("div", { class: "panel lesson" },
      h("div", { class: "eyebrow", text: "L'essentiel à savoir" }),
      h("ul", null, s.lesson.points.map((p) => h("li", { html: md(p) }))),
      h("div", { class: "eyebrow", style: "margin:18px 0 8px", text: "Exemple" }),
      h("pre", { class: "code", html: highlight(s.lesson.example) }));

    const list = h("div", { class: "chal-list" }, s.challenges.map((c0) => {
      const c = BY_ID[c0.id], st = isDone(c.id) ? "done" : challengeUnlocked(c) ? "available" : "locked";
      const a = h("a", { class: "chal " + st, href: st === "locked" ? "#section-" + s.id : "#defi-" + c.id },
        h("span", { class: "st", html: st === "done" ? I.check : st === "locked" ? I.lock : I.play }),
        h("span", { class: "t" }, h("b", { text: c.title }), h("span", { class: "pill " + c.type, text: TYPE_LABEL[c.type] })),
        h("span", { class: "xp", text: "+" + XP[c.type] + " XP" }));
      if (st === "locked") a.addEventListener("click", (e) => { e.preventDefault(); toast("Réussis d'abord le défi précédent."); });
      return a;
    }));

    v.append(h("div", { class: "two" }, lesson, h("div", { style: "display:flex;flex-direction:column;gap:12px" }, h("h2", { text: "Défis à réussir" }), list)));

    const chk = (key, label) => h("li", null, h("label", null,
      h("input", { type: "checkbox", id: "vs-" + s.id + key, checked: !!S.vs[s.id + key], onchange: (e) => { if (e.target.checked) { S.vs[s.id + key] = true; bumpDay("a"); } else delete S.vs[s.id + key]; save(); renderTop("parcours"); } }),
      h("span", { text: label })));
    v.append(h("div", { class: "two" },
      h("div", { class: "panel" },
        h("div", { class: "eyebrow", text: "À faire dans VS Code" }),
        h("p", { style: "margin-top:8px;color:var(--fg-2)", text: s.vscode.todo }),
        ...gitBlock(s),
        h("ul", { class: "checks" }, chk("-todo", "J'ai fait le projet dans VS Code"), P.git === "off" ? null : chk("-git", "Je l'ai publié sur GitHub (facultatif)"))),
      h("div", { class: "panel", style: "display:flex;flex-direction:column;gap:12px" },
        h("div", { class: "eyebrow", text: "Mes notes" }),
        h("textarea", { id: "notes-" + s.id, placeholder: "Ce que j'ai retenu, mes propres exemples…", oninput: (e) => { S.notes[s.id] = e.target.value; save(); } }),
        h("div", { class: "eyebrow", text: "Mes difficultés" }),
        h("textarea", { id: "diff-" + s.id, placeholder: "Ce qui bloque, les erreurs qui reviennent…", oninput: (e) => { S.diff[s.id] = e.target.value; save(); } }),
        h("div", { class: "row" },
          h("div", { class: "conf", role: "group", "aria-label": "Je me sens" }, ["Perdu", "Fragile", "Ça va", "Solide", "Maîtrisé"].map((lab, i) =>
            h("button", { type: "button", "aria-pressed": String(S.conf[s.id] === i + 1), text: lab, onclick: (e) => { S.conf[s.id] = S.conf[s.id] === i + 1 ? 0 : i + 1; save(); e.target.parentElement.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", String(S.conf[s.id] === j + 1))); } }))),
          h("div", { class: "spacer" }),
          h("button", { class: "btn small", type: "button", text: "Envoyer au journal", onclick: () => {
            const t = (S.diff[s.id] || "").trim(); if (!t) { toast("Écris d'abord ta difficulté."); return; }
            addEntry("diff", s.id, t); S.diff[s.id] = ""; $("#diff-" + s.id).value = ""; save(); toast("Ajouté au journal.");
          } })))));
    $("#notes-" + s.id, v).value = S.notes[s.id] || "";
    $("#diff-" + s.id, v).value = S.diff[s.id] || "";
    return v;
  }

  /* ---------- défi ---------- */
  function viewChallenge(c) {
    if (!challengeUnlocked(c)) { toast("Ce défi est encore verrouillé."); return sectionUnlocked(c.section) ? viewSection(c.section) : viewPath(); }
    PyRunner.warmup();
    const s = c.section, isIO = c.test.kind === "io";
    const repairing = !!(S.repair && S.repair.cid === c.id);
    if (repairing && !S.repair.started) { S.repair.started = true; S.repair.backup = S.code[c.id]; S.repair.tries = 0; S.code[c.id] = c.starter; save(true); }
    const v = h("section", { class: "view" });
    v.append(h("nav", { class: "crumbs" }, h("a", { href: "#parcours", text: "Parcours" }), "›", h("a", { href: "#section-" + s.id, text: "Section " + s.n + " · " + s.title }), "›", h("span", { text: c.title })));

    const tries = () => S.tries[c.id] || 0;
    const hintsBox = h("div", { style: "display:flex;flex-direction:column;gap:8px" });
    const hintBtn = h("button", { class: "btn small", type: "button", html: I.bulb + "Indice" });
    const solBox = h("div");
    function renderHints() {
      const n = Math.min(S.hints[c.id] || 0, c.hints.length);
      hintsBox.replaceChildren(...c.hints.slice(0, n).map((t, i) => h("div", { class: "hint", html: "<b>Indice " + (i + 1) + ".</b> " + md(t) })));
      hintBtn.hidden = n >= c.hints.length;
      hintBtn.lastChild.textContent = n ? "Indice suivant" : "Un indice ?";
      solBox.replaceChildren();
      if (repairing ? (S.repair && S.repair.tries >= 3) : (isDone(c.id) || tries() >= 3)) {
        const pre = h("pre", { class: "code", html: highlight(c.solution), hidden: true });
        const b = h("button", { class: "btn small ghost", type: "button", text: isDone(c.id) && !repairing ? "Voir une solution possible" : "Bloqué ? Voir une solution" });
        b.addEventListener("click", () => { pre.hidden = !pre.hidden; b.textContent = pre.hidden ? "Voir une solution" : "Cacher la solution"; });
        solBox.append(h("div", { style: "display:flex;flex-direction:column;gap:8px" }, b, pre,
          isDone(c.id) && !repairing ? null : h("p", { class: "muted", style: "font-size:0.8667rem", text: "Lis-la, comprends-la, puis essaie de la réécrire toi-même sans regarder : c'est comme ça qu'on apprend." })));
      }
    }
    hintBtn.addEventListener("click", () => { S.hints[c.id] = (S.hints[c.id] || 0) + 1; save(); renderHints(); Sfx.play("hint"); });

    const results = h("div", { "aria-live": "polite" });
    const side = h("div", { class: "chal-side" },
      repairing ? h("div", { class: "panel mission compact" }, h("div", { class: "mission-ic", html: I.flame }), h("div", { class: "mission-txt" },
        h("b", { text: "Mission de rattrapage" }),
        h("p", { class: "muted", text: "Réécris ce défi de mémoire, sans regarder ton ancienne solution. Réussis-le pour récupérer tes " + S.repair.xp + " XP" + (holesSince(S.repair.from).length && holesSince(S.repair.from).length <= 2 ? " et sauver ta série." : ".") }))) : null,
      h("div", { class: "panel" },
        h("div", { class: "row" }, h("span", { class: "pill " + c.type, text: TYPE_LABEL[c.type] }), h("span", { class: "muted", style: "font-size:0.8667rem", text: "+" + XP[c.type] + " XP" }), h("div", { class: "spacer" }), isDone(c.id) ? h("span", { class: "pill win", text: "Réussi" }) : null),
        h("h1", { style: "margin:10px 0 12px;font-size:1.6rem", text: c.title }),
        h("div", { class: "prompt md", html: md(c.prompt) }),
        h("div", { class: "row", style: "margin-top:16px" }, hintBtn),
        h("div", { style: "margin-top:10px;display:flex;flex-direction:column;gap:10px" }, hintsBox, solBox)),
      results);
    renderHints();

    // Éditeur
    const host = h("div", { class: "editor-host" });
    const initial = S.code[c.id] != null ? S.code[c.id] : c.starter;
    let editor = null, fallback = null;
    const getCode = () => (editor ? editor.getValue() : fallback.value);
    const setCode = (t) => (editor ? editor.setValue(t) : (fallback.value = t));
    const consoleEl = h("pre", { class: "console", html: '<span class="placeholder">La sortie de ton programme s\'affichera ici.</span>' });
    const inputsTa = h("textarea", { id: "inputs-" + c.id, placeholder: "Une saisie par ligne, par exemple :\nAna", spellcheck: "false" });
    if (isIO) inputsTa.value = (c.test.cases[0].inputs || []).join("\n");
    const runBtn = h("button", { class: "btn", type: "button", html: I.run + "Exécuter" });
    const checkBtn = h("button", { class: "btn go", type: "button", html: I.check + "Vérifier" });
    const resetBtn = h("button", { class: "btn small ghost", type: "button", text: "Réinitialiser" });
    const editorPanel = h("div", { class: "panel editor-panel" },
      h("div", { class: "editor-top" }, h("div", { class: "dots", html: "<i></i><i></i><i></i>" }), h("span", { class: "file", text: c.id.replace("-", "_") + ".py" }), h("div", { class: "spacer" }), h("span", { class: "engine", id: "engine2" })),
      host,
      isIO ? h("div", { class: "inputs-row" }, h("label", { class: "eyebrow", for: "inputs-" + c.id, text: "Saisies pour « Exécuter » (input)" }), inputsTa) : null,
      h("div", { class: "editor-actions" }, runBtn, checkBtn, h("span", { class: "kbd", text: "Ctrl + Entrée pour vérifier" }), h("div", { class: "spacer" }), resetBtn),
      consoleEl);
    v.append(h("div", { class: "chal-layout" }, side, editorPanel));

    const offEngine = PyRunner.onState((st) => {
      const e = $("#engine2", editorPanel); if (!e) return;
      e.dataset.s = st; e.textContent = { idle: "", loading: "Chargement de Python…", ready: "Python prêt", error: "Python indisponible" }[st] || "";
    });

    requestAnimationFrame(() => {
      if (window.CodeMirror) {
        editor = CodeMirror(host, {
          value: initial, mode: "python", lineNumbers: true, indentUnit: 4, tabSize: 4, indentWithTabs: false,
          matchBrackets: true, autoCloseBrackets: true, styleActiveLine: true, lineWrapping: !!P.edWrap, viewportMargin: Infinity,
          inputStyle: "contenteditable", spellcheck: false, autocorrect: false, autocapitalize: false,
          extraKeys: {
            Tab: (cm) => (cm.somethingSelected() ? cm.indentSelection("add") : cm.replaceSelection("    ", "end")),
            "Shift-Tab": (cm) => cm.indentSelection("subtract"),
            "Ctrl-Enter": () => check(), "Cmd-Enter": () => check(),
          },
        });
        editor.on("change", () => { S.code[c.id] = editor.getValue(); save(); clearErrLine(); });
      } else {
        fallback = h("textarea", { class: "fallback", spellcheck: "false", "aria-label": "Ton code Python" });
        fallback.value = initial; host.append(fallback);
        fallback.addEventListener("input", () => { S.code[c.id] = fallback.value; save(); });
        fallback.addEventListener("keydown", (e) => {
          if (e.key === "Tab") { e.preventDefault(); const p = fallback.selectionStart; fallback.setRangeText("    ", p, fallback.selectionEnd, "end"); }
          if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); check(); }
        });
      }
    });
    let errLine = null;
    function clearErrLine() { if (editor && errLine != null) { editor.removeLineClass(errLine, "background", "cm-errline"); errLine = null; } }
    function markErr(line) { clearErrLine(); if (editor && line) { errLine = line - 1; editor.addLineClass(errLine, "background", "cm-errline"); } }

    function showOutput(text, err) {
      consoleEl.replaceChildren();
      if (!text && !err) { consoleEl.append(h("span", { class: "placeholder", text: "(aucun affichage)" })); return; }
      if (text) consoleEl.append(document.createTextNode(text));
      if (err) consoleEl.append(h("span", { style: "color:var(--err)", text: (text && !text.endsWith("\n") ? "\n" : "") + err }));
    }
    function errorBox(e, title) {
      return h("div", { class: "verdict err shake" },
        h("div", { class: "head", html: I.x + esc(title || "Erreur") }),
        h("div", { class: "raw", text: e.type + (e.line ? " à la ligne " + e.line : "") + (e.message ? " : " + e.message : "") }),
        e.explain ? h("p", { style: "color:var(--fg-2);font-size:0.9333rem", text: e.explain }) : null);
    }

    async function run() {
      runBtn.disabled = checkBtn.disabled = true; runBtn.lastChild.textContent = "Exécution…";
      const r = await PyRunner.run(getCode(), isIO ? inputsTa.value.split("\n").filter((l, i, arr) => l !== "" || i < arr.length - 1) : []);
      runBtn.disabled = checkBtn.disabled = false; runBtn.lastChild.textContent = "Exécuter";
      showOutput(r.stdout, r.error ? r.error.type + (r.error.line ? " (ligne " + r.error.line + ")" : "") + " : " + r.error.message : "");
      if (r.error) { markErr(r.error.line); results.replaceChildren(errorBox(r.error)); Sfx.play("error"); }
      else results.replaceChildren();
    }
    async function check() {
      if (checkBtn.disabled) return;
      runBtn.disabled = checkBtn.disabled = true; checkBtn.lastChild.textContent = "Vérification…";
      const r = await PyRunner.test(getCode(), c.test);
      runBtn.disabled = checkBtn.disabled = false; checkBtn.lastChild.textContent = "Vérifier";
      showOutput(r.stdout, r.error && r.stage !== "forbid" ? r.error.type + (r.error.line ? " (ligne " + r.error.line + ")" : "") + " : " + r.error.message : "");
      if (r.ok) return success(r);
      if (r.stage !== "internal") { S.tries[c.id] = tries() + 1; if (repairing && S.repair) S.repair.tries = (S.repair.tries || 0) + 1; save(); renderHints(); Sfx.play("error"); }
      const box = r.error ? errorBox(r.error, r.stage === "forbid" ? "Règle du défi non respectée" : r.stage === "timeout" ? "Temps dépassé" : "Erreur") : null;
      if (r.error) markErr(r.error.line);
      const passed = (r.tests || []).filter((t) => t.ok).length, total = (r.tests || []).length;
      const testsBox = total ? h("div", { class: "verdict err" + (box ? "" : " shake") },
        box ? null : h("div", { class: "head", html: I.x + "Pas encore : " + passed + " / " + total + " tests réussis" }),
        box ? h("div", { class: "muted", style: "font-size:0.8667rem", text: passed + " / " + total + " tests réussis" }) : null,
        h("div", { class: "tests" }, r.tests.map(testRow)),
        h("p", { class: "muted", style: "font-size:0.8667rem", text: tries() >= 3 ? "Tu peux consulter les indices ou la solution juste au-dessus." : "Corrige ton code et vérifie à nouveau. Erreur après erreur, tu y arrives." })) : null;
      results.replaceChildren(...[box, testsBox].filter(Boolean));
      results.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    function testRow(t) {
      return h("div", { class: "test " + (t.ok ? "ok" : "ko") },
        h("span", { class: "ic", text: t.ok ? "✓" : "✗" }),
        h("div", { style: "min-width:0" },
          h("code", { text: t.label }),
          t.ok ? null : h("div", { class: "det", text: t.error ? "Erreur " + t.error.type + " : " + t.error.message + (t.error.explain ? "\n" + t.error.explain : "") : (t.detail ? t.detail + "\n" : "") + "Attendu : " + t.expected + "\nObtenu  : " + ((t.got || "").replace(/^\n+/, "") || "(rien)") })));
    }
    function success(r) {
      const first = !isDone(c.id), lvBefore = level().n;
      if (first) { S.done[c.id] = { at: new Date().toISOString(), tries: tries() + 1 }; bumpDay("a"); save(true); }
      clearErrLine();
      results.replaceChildren(h("div", { class: "verdict ok" },
        h("div", { class: "head", html: I.check + "Tous les tests sont réussis" }),
        h("div", { class: "tests" }, (r.tests || []).map(testRow))));
      if (S.repair && S.repair.cid === c.id && S.repair.started) {
        bumpDay("a"); const res = completeRepair();
        renderTop("parcours"); renderHints(); Sfx.play("unlock"); confetti(2);
        modal((close) => [
          h("div", { class: "eyebrow", text: "Mission de rattrapage réussie" }),
          h("div", { class: "big", text: "+" + res.xp + " XP" }),
          h("h2", { text: res.saved ? "Ta série est sauvée !" : "XP récupérés !" }),
          h("p", { class: "muted", text: res.saved ? "Les jours manqués sont comblés : tu en es à " + streak() + " jours d'affilée. Continue demain !" : "Ta nouvelle série commence aujourd'hui. Reviens demain pour la faire grandir." }),
          h("div", { class: "actions" },
            h("a", { class: "btn ghost", href: "#accueil", onclick: close, text: "Accueil" }),
            nextChallenge() ? h("a", { class: "btn go", href: "#defi-" + nextChallenge().id, onclick: close, text: "Reprendre le parcours" }) : null),
        ]);
        return;
      }
      renderTop("parcours"); renderHints();
      const idx = ALL.indexOf(c), nxt = ALL[idx + 1];
      const unlockedSection = nxt && nxt.section !== s && first;
      if (unlockedSection) justUnlocked = nxt.section.id;
      const levelUp = first && level().n > lvBefore;
      Sfx.play(unlockedSection ? "unlock" : levelUp ? "level" : "success");
      confetti(unlockedSection || levelUp ? 2 : 1);
      modal((close) => [
        h("div", { class: "eyebrow", text: TYPE_LABEL[c.type] + " réussi" }),
        h("div", { class: "big", text: first ? "+" + XP[c.type] + " XP" : "Bien joué" }),
        levelUp ? h("div", { class: "pill win", style: "align-self:center", text: "Niveau " + level().n + " · " + level().title }) : null,
        h("h2", { text: unlockedSection ? "Section " + nxt.section.n + " débloquée !" : first ? "Défi réussi !" : "Toujours correct !" }),
        h("p", { class: "muted", text: unlockedSection ? "Tu as terminé « " + s.title + " ». Pense à faire le projet dans VS Code" + (P.git === "off" ? "." : " et, si tu veux, à le publier sur GitHub.") : nxt ? "Prochain défi : " + nxt.title : "Tu as terminé tout le parcours. Bravo !" }),
        h("div", { class: "actions" },
          h("button", { class: "btn ghost", type: "button", text: "Rester ici", onclick: close }),
          nxt ? h("a", { class: "btn go", href: unlockedSection ? "#section-" + nxt.section.id : "#defi-" + nxt.id, onclick: close, text: unlockedSection ? "Voir la section " + nxt.section.n : "Défi suivant" }) : h("a", { class: "btn go", href: "#accueil", onclick: close, text: "Tableau de bord" })),
      ]);
    }
    runBtn.addEventListener("click", run);
    checkBtn.addEventListener("click", check);
    resetBtn.addEventListener("click", () => {
      if (resetBtn.dataset.armed) { setCode(c.starter); S.code[c.id] = c.starter; save(); resetBtn.textContent = "Réinitialiser"; delete resetBtn.dataset.armed; return; }
      resetBtn.dataset.armed = "1"; resetBtn.textContent = "Confirmer ?";
      setTimeout(() => { if (resetBtn.isConnected) { delete resetBtn.dataset.armed; resetBtn.textContent = "Réinitialiser"; } }, 3000);
    });
    cleanup = () => { offEngine(); save(true); };
    return v;
  }

  /* ---------- modale & confettis ---------- */
  function modal(build) {
    const ov = h("div", { class: "overlay", role: "dialog", "aria-modal": "true" });
    const close = () => { ov.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    const box = h("div", { class: "modal" }, build(close));
    ov.append(box); ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    document.addEventListener("keydown", onKey);
    document.body.append(ov);
    const f = box.querySelector("input, .btn.go, .btn"); if (f) f.focus();
    return close;
  }
  function confetti(force = 1) {
    if (REDUCED()) return;
    const cv = h("canvas", { class: "confetti" }); document.body.append(cv);
    const ctx = cv.getContext("2d"), W = (cv.width = innerWidth), H = (cv.height = innerHeight);
    const colors = ["#4f8fd6", "#f2c84b", "#46c48a", "#77aef0", "#ffd970"];
    const ps = Array.from({ length: 120 * force }, (_, i) => ({ x: force > 1 ? (i % 2 ? W * 0.15 : W * 0.85) : W / 2 + (Math.random() - 0.5) * 200, y: force > 1 ? H * 0.6 : H * 0.35, vx: force > 1 ? (i % 2 ? 1 : -1) * (Math.random() * 8 + 3) : (Math.random() - 0.5) * 12, vy: force > 1 ? -Math.random() * 14 - 8 : -Math.random() * 12 - 4, r: Math.random() * 6 + 3, c: colors[(Math.random() * colors.length) | 0], a: Math.random() * 6 }));
    let t = 0;
    (function frame() {
      ctx.clearRect(0, 0, W, H);
      ps.forEach((p) => { p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.a += 0.2; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore(); });
      if (++t < 110 + 40 * (force - 1)) requestAnimationFrame(frame); else cv.remove();
    })();
  }

  /* ---------- journal ---------- */
  let jFilter = "all";
  function addEntry(type, sid, text) { S.journal.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), date: new Date().toISOString(), sid, type, text, resolved: false }); bumpDay("a"); save(); }
  function viewJournal() {
    const v = h("section", { class: "view" },
      h("div", null, h("div", { class: "eyebrow", text: "Difficultés, victoires, idées" }), h("h1", { style: "margin-top:6px", text: "Journal d'apprentissage" }),
        h("p", { class: "muted", style: "max-width:65ch;margin-top:6px", text: "Note chaque blocage et chaque réussite. Relire tes difficultés résolues est la meilleure preuve de tes progrès." })));
    const type = h("select", { id: "jType", "aria-label": "Type" }, h("option", { value: "diff", text: "Difficulté" }), h("option", { value: "win", text: "Victoire" }), h("option", { value: "note", text: "Note" }));
    const cur = nextChallenge();
    const sec = h("select", { id: "jSec", "aria-label": "Section" }, h("option", { value: "", text: "Sans section" }), SECTIONS.map((s) => h("option", { value: s.id, text: "S" + s.n + " · " + s.title, selected: cur && cur.section === s })));
    const ta = h("textarea", { id: "jText", placeholder: "Ex. : je confonds encore return et print…" });
    const form = h("form", { class: "panel", style: "display:flex;flex-direction:column;gap:10px" },
      h("div", { class: "row" }, h("div", { style: "flex:1;min-width:140px" }, type), h("div", { style: "flex:2;min-width:200px" }, sec)), ta,
      h("div", null, h("button", { class: "btn primary", type: "submit", text: "Ajouter au journal" })));
    form.addEventListener("submit", (e) => { e.preventDefault(); const t = ta.value.trim(); if (!t) { ta.focus(); return; } addEntry(type.value, sec.value, t); ta.value = ""; renderList(); renderTop("journal"); });
    const filters = h("div", { class: "filters" }, [["all", "Tout"], ["open", "Difficultés ouvertes"], ["win", "Victoires"], ["note", "Notes"]].map(([f, l]) =>
      h("button", { class: "btn small", type: "button", "aria-pressed": String(jFilter === f), text: l, onclick: (e) => { jFilter = f; filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === e.currentTarget))); renderList(); } })));
    const count = h("span", { class: "muted", style: "font-size:0.8667rem" });
    const list = h("div", { class: "entries" });
    const L = { diff: "Difficulté", win: "Victoire", note: "Note" };
    function renderList() {
      const items = S.journal.filter((e) => jFilter === "all" || (jFilter === "open" ? e.type === "diff" && !e.resolved : e.type === jFilter));
      count.textContent = items.length + " entrée" + (items.length > 1 ? "s" : "");
      if (!items.length) { list.replaceChildren(h("div", { class: "empty", text: S.journal.length ? "Aucune entrée pour ce filtre." : "Ton journal est vide pour l'instant. Ta première difficulté ou ta première victoire commence ici." })); return; }
      list.replaceChildren(...items.map((e) => {
        const s = SECTIONS.find((x) => x.id === e.sid);
        const del = h("button", { class: "linkbtn", type: "button", text: "Supprimer" });
        del.addEventListener("click", () => {
          if (del.dataset.armed) { S.journal = S.journal.filter((x) => x !== e); save(); renderList(); return; }
          del.dataset.armed = "1"; del.textContent = "Confirmer ?"; del.style.color = "var(--err)";
          setTimeout(() => { if (del.isConnected) { delete del.dataset.armed; del.textContent = "Supprimer"; del.style.color = ""; } }, 3000);
        });
        return h("div", { class: "entry" + (e.resolved ? " resolved" : "") },
          h("span", { class: "pill " + e.type, text: e.resolved ? "Résolue" : L[e.type] }),
          h("div", { style: "min-width:0" }, h("p", { text: e.text }), h("div", { class: "meta", text: [new Date(e.date).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }), s ? "Section " + s.n + " · " + s.title : ""].filter(Boolean).join(" · ") })),
          h("div", { class: "acts" },
            e.type === "diff" ? h("button", { class: "linkbtn", type: "button", text: e.resolved ? "Rouvrir" : "Marquer résolue", onclick: () => { e.resolved = !e.resolved; if (e.resolved) bumpDay("a"); save(); renderList(); } }) : null, del));
      }));
    }
    renderList();
    v.append(form, h("div", { class: "row" }, filters, h("div", { class: "spacer" }), count), list);
    return v;
  }

  /* ---------- Git & GitHub : trois façons de publier, au choix ---------- */
  const GIT_LEVELS = [
    { id: "web", short: "Dans le navigateur (le plus simple)", title: "Dans le navigateur", tag: "Sans rien installer", desc: "Tu déposes tes fichiers sur github.com, comme une pièce jointe. Marche aussi sur téléphone." },
    { id: "desktop", short: "Avec GitHub Desktop (sans commandes)", title: "GitHub Desktop", tag: "Une application, des boutons", desc: "Une appli gratuite enregistre et envoie tes changements en deux clics, avec l'historique de ton code." },
    { id: "cli", short: "Avec le terminal (comme en entreprise)", title: "Le terminal", tag: "Le niveau professionnel", desc: "Les commandes git utilisées dans toutes les équipes de développeurs. Le livre les explique pas à pas." },
    { id: "off", short: "Plus tard (masquer Git pour l'instant)", title: "Plus tard", tag: "Concentre-toi sur Python", desc: "Les étapes Git sont masquées dans les sections. Tu pourras t'y mettre quand tu veux." },
  ];
  // Extrait le message de commit, les dossiers à ajouter et le dépôt depuis les commandes de la section.
  function gitInfo(s) {
    const g = s.vscode.git || "";
    const msg = (g.match(/git commit -m "((?:\\"|[^"])*)"/) || [])[1] || "Section " + s.n;
    const add = (g.match(/git add ([^\n]+)/) || [])[1] || ".";
    const what = add.split(/\s+/).filter((x) => x && x !== "." && x !== ".gitignore");
    const repo = s.n <= 15 ? "python-apprentissage" : null;
    return { msg, what, repo };
  }
  function gitBlock(s) {
    const lvl = P.git, info = gitInfo(s);
    const files = info.what.length ? info.what.map((x) => "<code>" + esc(x) + "</code>").join(", ") : "tes fichiers";
    const repo = info.repo ? "ton dépôt <code>" + info.repo + "</code>" : "le dépôt du projet";
    const change = h("a", { class: "linkbtn git-change", href: "#parametres", text: "Changer de méthode" });
    const head = (t) => h("div", { class: "row", style: "margin:16px 0 8px;gap:8px" }, h("span", { class: "eyebrow", text: t }), h("span", { class: "pill opt", text: "Facultatif" }), h("div", { class: "spacer" }), change);
    if (lvl === "off") return [h("p", { class: "muted small-note", style: "margin-top:14px", html: "Étapes Git masquées. Quand tu voudras montrer ton code, <a href=\"#git\">choisis une méthode</a>." })];
    if (lvl === "cli") return [head("Publier sur GitHub · terminal"), h("pre", { class: "code", text: s.vscode.git })];
    const steps = lvl === "web" ? [
      "Ouvre " + repo + " sur <b>github.com</b> (la première fois : bouton <b>New</b> pour le créer).",
      "Clique sur <b>Add file</b> puis <b>Upload files</b>, et glisse " + files + ".",
      "Écris le message <b>« " + esc(info.msg) + " »</b> puis clique sur <b>Commit changes</b>.",
    ] : [
      "Ouvre <b>GitHub Desktop</b> : " + repo + " est sélectionné, tes fichiers modifiés apparaissent à gauche.",
      "Dans <b>Summary</b>, écris <b>« " + esc(info.msg) + " »</b> puis clique sur <b>Commit to main</b>.",
      "Clique sur <b>Push origin</b> : ton code est en ligne.",
    ];
    return [head("Publier sur GitHub · " + (lvl === "web" ? "navigateur" : "GitHub Desktop")), h("ol", { class: "steps compact", html: steps.map((x) => "<li>" + x + "</li>").join("") })];
  }

  function viewGit() {
    const published = SECTIONS.filter((s) => S.vs[s.id + "-git"]).length;
    const cards = h("div", { class: "git-levels", role: "radiogroup", "aria-label": "Ma méthode pour publier" });
    const body = h("div", { class: "git-body" });
    function paint() {
      cards.querySelectorAll(".git-level").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.id === P.git)));
      body.replaceChildren(...gitGuide(P.git));
    }
    GIT_LEVELS.forEach((g, i) => cards.append(h("button", { class: "git-level", type: "button", role: "radio", "data-id": g.id, onclick: () => { P.git = g.id; savePrefs(); Sfx.play("tap"); paint(); } },
      h("span", { class: "git-n", text: g.id === "off" ? "–" : String(i + 1) }), h("b", { text: g.title }), h("span", { class: "git-tag", text: g.tag }), h("span", { class: "muted", text: g.desc }))));
    paint();
    return h("section", { class: "view" },
      h("div", null, h("div", { class: "eyebrow", text: "Git & GitHub · facultatif mais précieux" }), h("h1", { style: "margin-top:6px", text: "Montre ton code au monde" }),
        h("p", { class: "muted", style: "max-width:68ch;margin-top:6px", text: "Tu peux suivre tout le parcours sans Git. Mais publier tes projets sur GitHub, c'est ce qui transforme des exercices en portfolio : recruteurs, écoles et clients regardent ton profil GitHub avant ton CV. Choisis la méthode qui te correspond aujourd'hui, tu pourras monter d'un cran plus tard." })),
      h("div", { class: "panel git-why" },
        h("div", { class: "git-stat" }, h("b", { text: published + " / " + NB_SECTIONS }), h("span", { class: "muted", text: "sections publiées" })),
        h("ul", { class: "steps", style: "list-style:disc;margin:0", html: "<li><b>Git</b> garde l'historique de ton code : tu peux revenir en arrière à tout moment.</li><li><b>GitHub</b> l'héberge en ligne : un lien à partager, une vitrine de ton travail.</li><li>Les trois méthodes publient au même endroit : commence simple, le résultat est le même.</li>" })),
      h("div", null, h("div", { class: "eyebrow", style: "margin-bottom:10px", text: "Ma méthode" }), cards),
      body);
  }
  function gitGuide(lvl) {
    const ol = (items) => h("ol", { class: "steps", html: items.map((x) => "<li>" + x + "</li>").join("") });
    const panel = (title, ...kids) => h("div", { class: "panel" }, h("h2", { text: title }), ...kids);
    const tips = panel("Les bons réflexes d'un GitHub pro", h("ul", { class: "steps", style: "list-style:disc", html: [
      "Un commit = une petite étape qui fonctionne, avec un message clair : « Ajoute la sauvegarde JSON ».",
      "Chaque projet a un <code>README.md</code> : à quoi il sert, comment le lancer, une capture, ce que tu as appris.",
      "Ne publie jamais de mot de passe ni de clé secrète : mets-les dans un fichier <code>.env</code>, listé dans <code>.gitignore</code>.",
      "Épingle tes 4 à 6 meilleurs projets sur ton profil (<b>Customize your pins</b>).",
    ].map((x) => "<li>" + x + "</li>").join("") }));
    const account = 'Crée un compte gratuit sur <a href="https://github.com" target="_blank" rel="noopener">github.com</a>, avec un pseudo sérieux : il apparaîtra sur ton CV.';
    if (lvl === "off") return [panel("Git attendra", h("p", { class: "muted", text: "Les étapes Git sont masquées dans les sections : concentre-toi sur Python. Le jour où tu veux montrer ton travail, choisis « Dans le navigateur » : cinq minutes suffisent pour publier ton premier projet." }))];
    if (lvl === "web") return [
      h("div", { class: "two" },
        panel("Une seule fois : ton dépôt", ol([account,
          "Clique sur <b>New</b> (nouveau dépôt). Nom : <code>python-apprentissage</code>. Laisse <b>Public</b>, coche <b>Add a README file</b>, puis <b>Create repository</b>."])),
        panel("À la fin de chaque section", ol([
          "Ouvre ton dépôt sur github.com.",
          "<b>Add file</b> puis <b>Upload files</b> : glisse le dossier de la section (par exemple <code>chapitre-01</code>) ou ses fichiers <code>.py</code>.",
          "Écris un message qui dit ce que tu as fait, puis <b>Commit changes</b>. C'est en ligne !",
          "Pour corriger un fichier plus tard : ouvre-le et clique sur le crayon ✎.",
        ]))),
      h("div", { class: "panel git-next" }, h("p", { html: "<b>Prochaine marche :</b> quand tu seras à l'aise, essaie <b>GitHub Desktop</b>. Tu garderas l'historique complet de ton code sur ton ordinateur, sans taper de commandes." })),
      tips];
    if (lvl === "desktop") return [
      h("div", { class: "two" },
        panel("Une seule fois : installer", ol([account,
          'Installe <a href="https://desktop.github.com" target="_blank" rel="noopener">GitHub Desktop</a> (Windows et Mac), puis connecte-toi avec ton compte GitHub.',
          "<b>File</b> puis <b>New repository</b> : nom <code>python-apprentissage</code>, choisis où le ranger, coche <b>Initialize with a README</b>.",
          "Clique sur <b>Publish repository</b> : ton dépôt existe maintenant aussi sur GitHub.",
          "<b>Repository</b> puis <b>Open in Visual Studio Code</b> pour coder dans ce dossier."])),
        panel("À la fin de chaque section", ol([
          "Reviens dans GitHub Desktop : la liste à gauche montre tes fichiers modifiés, et à droite les lignes changées.",
          "En bas à gauche, dans <b>Summary</b>, écris un message clair, puis <b>Commit to main</b>.",
          "Clique sur <b>Push origin</b> en haut : ton code est en ligne.",
          "L'onglet <b>History</b> montre toutes tes étapes : tu peux revenir sur n'importe laquelle.",
        ]))),
      h("div", { class: "panel git-next" }, h("p", { html: "<b>Prochaine marche :</b> les commandes du terminal. Dans GitHub Desktop, <b>Repository</b> puis <b>Open in Command Prompt</b> (ou Terminal) te place directement dans ton projet pour t'entraîner." })),
      tips];
    const cmds = [
      ["git status", "Montre les fichiers modifiés. Tape-la tout le temps."],
      ["git add <fichier>", "Prépare un fichier pour le prochain commit. « git add . » prend tout."],
      ["git commit -m \"message\"", "Enregistre une étape avec un message clair."],
      ["git push", "Envoie tes commits sur GitHub."],
      ["git pull", "Récupère les changements depuis GitHub."],
      ["git clone <adresse>", "Copie un dépôt GitHub sur ton ordinateur."],
      ["git log --oneline", "Affiche l'historique des commits."],
      ["git diff", "Montre les lignes modifiées pas encore préparées."],
      ["git switch -c <nom>", "Crée une branche et va dessus."],
      ["git merge <nom>", "Fusionne une branche dans la branche actuelle."],
      ["git restore <fichier>", "Annule tes modifications non enregistrées."],
      ["git tag v1.0", "Marque une version (puis git push --tags)."],
    ];
    return [
      h("div", { class: "two" },
        panel("Une seule fois : installer", ol([
          'Installe Git depuis <a href="https://git-scm.com/downloads" target="_blank" rel="noopener">git-scm.com</a> (garde les options par défaut).', account,
          'Dans un terminal : <code>git config --global user.name "Ton Nom"</code> puis <code>git config --global user.email "ton@email.com"</code>.',
          "Dans VS Code, connecte ton compte GitHub (icône de compte en bas à gauche) pour ne pas retaper de mot de passe."])),
        panel("À chaque nouveau projet", ol([
          "Sur GitHub : bouton <b>New</b>, un nom (ex. <code>python-apprentissage</code>), coche <b>Add a README</b> et le <b>.gitignore Python</b>.",
          "Copie l'adresse (bouton vert <b>Code</b>), puis <code>git clone &lt;adresse&gt;</code>.",
          "Ouvre le dossier dans VS Code : <code>cd python-apprentissage</code> puis <code>code .</code>",
          "Code, puis <code>git add .</code> et <code>git commit -m \"S1 : nombre mystère\"</code>.",
          "<code>git push</code> et rafraîchis la page GitHub : ton code est en ligne."]))),
      panel("À chaque séance", h("pre", { class: "code", style: "margin-top:12px", text: "git pull                  # récupérer la dernière version\n# ... tu codes ...\ngit status                # voir ce qui a changé\ngit add .                 # tout préparer\ngit commit -m \"message\"   # enregistrer une étape\ngit push                  # envoyer sur GitHub" })),
      h("div", null, h("div", { class: "eyebrow", style: "margin-bottom:10px", text: "Les commandes à connaître" }),
        h("div", { class: "cmds" }, cmds.map(([c, d]) => h("div", { class: "panel cmd" }, h("code", { text: c }), h("p", { text: d }))))),
      h("div", { class: "panel git-next" }, h("p", { html: "<b>En entreprise :</b> chaque nouvelle fonctionnalité se fait sur une branche, puis une <b>Pull Request</b> sur GitHub, relue avant d'être fusionnée. Les projets 1 à 8 te font pratiquer exactement ce circuit." })),
      tips];
  }

  /* ---------- musique ---------- */
  const musicInput = $("#musicInput");
  musicInput.addEventListener("change", async () => {
    if (!musicInput.files.length) return;
    toast("Ajout en cours…");
    const r = await Music.add(musicInput.files);
    musicInput.value = "";
    toast(r.added ? r.added + " morceau" + (r.added > 1 ? "x ajoutés" : " ajouté") + (r.skipped ? " (" + r.skipped + " fichier(s) ignoré(s) : pas de l'audio)" : "") : r.failed ? "Impossible d'enregistrer : mémoire du navigateur pleine ?" : "Aucun fichier audio reconnu.");
  });

  let timer = { mode: 25, left: 25 * 60, running: false, t: null };
  function viewMusic() {
    const v = h("section", { class: "view" },
      h("div", null, h("div", { class: "eyebrow", text: "Concentration" }), h("h1", { style: "margin-top:6px", text: "Ma musique de travail" }),
        h("p", { class: "muted", style: "max-width:65ch;margin-top:6px", text: "Ajoute tes propres morceaux depuis ton ordinateur ou ton téléphone. Ils restent sur cet appareil, dans ton navigateur : rien n'est envoyé sur internet. La musique continue pendant que tu navigues dans les défis." })));

    const drop = h("div", { class: "drop" },
      h("span", { html: I.upload }),
      h("b", { text: "Ajoute tes morceaux" }),
      h("span", { class: "muted", style: "font-size:0.9333rem", text: "MP3, M4A, OGG, WAV… Sur ordinateur, tu peux aussi glisser les fichiers ici." }),
      h("button", { class: "btn primary", type: "button", html: I.upload + "Choisir des fichiers", onclick: () => musicInput.click() }));
    ["dragenter", "dragover"].forEach((e) => drop.addEventListener(e, (ev) => { ev.preventDefault(); drop.classList.add("over"); }));
    ["dragleave", "drop"].forEach((e) => drop.addEventListener(e, () => drop.classList.remove("over")));
    drop.addEventListener("drop", async (ev) => { ev.preventDefault(); if (ev.dataTransfer.files.length) { const r = await Music.add(ev.dataTransfer.files); toast(r.added ? r.added + " morceau(x) ajouté(s)" : "Aucun fichier audio reconnu."); } });

    const list = h("ul", { class: "tracklist" });
    const usage = h("p", { class: "muted", style: "font-size:0.8667rem" });
    const unsub = Music.subscribe((st, tick) => {
      if (tick) return;
      if (st.error) { list.replaceChildren(h("div", { class: "empty", text: st.error })); return; }
      if (!st.tracks.length) { list.replaceChildren(h("div", { class: "empty", text: "Ta playlist est vide. Ajoute des morceaux calmes (lo-fi, piano, sons de pluie…) pour tes séances." })); }
      else list.replaceChildren(...st.tracks.map((t, i) => {
        const cur = i === st.current;
        const del = h("button", { class: "icon-btn", type: "button", title: "Retirer", "aria-label": "Retirer " + t.name, html: I.trash });
        del.addEventListener("click", () => {
          if (del.dataset.armed) { Music.remove(t.id); return; }
          del.dataset.armed = "1"; del.style.color = "var(--err)"; del.title = "Cliquer encore pour retirer";
          setTimeout(() => { if (del.isConnected) { delete del.dataset.armed; del.style.color = ""; } }, 3000);
        });
        return h("li", { class: "track" + (cur ? " current" : "") },
          h("button", { class: "play", type: "button", "aria-label": (cur && st.playing ? "Pause " : "Lire ") + t.name, html: cur && st.playing ? I.pause : I.play, onclick: () => (cur ? Music.toggle() : Music.play(i)) }),
          h("div", { style: "min-width:0" }, h("div", { class: "nm", text: t.name }), h("div", { class: "sz", text: fmtSize(t.size) })),
          del);
      }));
      Music.usage().then((u) => { usage.textContent = u && u.quota ? "Espace utilisé dans le navigateur : " + fmtSize(u.used) + " sur environ " + fmtSize(u.quota) + "." : ""; });
    });

    // Minuteur de concentration (méthode Pomodoro)
    const face = h("div", { class: "timer-face", "aria-live": "off" });
    const startBtn = h("button", { class: "btn go", type: "button" });
    const modes = h("div", { class: "timer-mode" }, [[25, "Travail 25 min"], [50, "Travail 50 min"], [5, "Pause 5 min"]].map(([m, l]) =>
      h("button", { class: "btn small", type: "button", "aria-pressed": String(timer.mode === m), text: l, onclick: (e) => { stopTimer(); timer.mode = m; timer.left = m * 60; modes.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === e.currentTarget))); paint(); } })));
    function paint() { face.textContent = fmtTime(timer.left); startBtn.innerHTML = (timer.running ? I.pause + "Pause" : I.play + "Démarrer"); document.title = timer.running ? fmtTime(timer.left) + " · Pythonnn" : "Pythonnn · Apprendre Python en codant"; }
    function stopTimer() { timer.running = false; clearInterval(timer.t); paint(); }
    startBtn.addEventListener("click", () => {
      if (timer.running) return stopTimer();
      timer.running = true; const end = Date.now() + timer.left * 1000;
      timer.t = setInterval(() => {
        timer.left = Math.max(0, Math.round((end - Date.now()) / 1000));
        if (face.isConnected) paint();
        if (timer.left === 0) {
          stopTimer(); Sfx.play("timer");
          if (timer.mode !== 5) { bumpDay("m", timer.mode); toast("Séance terminée : " + timer.mode + " minutes ajoutées à ta journée. Fais une pause !"); }
          else toast("Pause terminée, on s'y remet !");
          timer.left = timer.mode * 60; if (face.isConnected) paint(); renderTop(currentView());
        }
      }, 500);
      paint();
    });
    paint();

    v.append(h("div", { class: "two" },
      h("div", { class: "panel", style: "display:flex;flex-direction:column;gap:14px" }, drop, h("h2", { text: "Ma playlist" }), list, usage),
      h("div", { class: "panel", style: "display:flex;flex-direction:column;gap:16px;align-self:start" },
        h("div", { class: "eyebrow", text: "Minuteur de concentration" }), modes, face,
        h("div", { class: "row", style: "justify-content:center" }, startBtn, h("button", { class: "btn ghost", type: "button", text: "Remettre à zéro", onclick: () => { stopTimer(); timer.left = timer.mode * 60; paint(); } })),
        h("p", { class: "muted", style: "font-size:0.8667rem;text-align:center", text: "Les minutes de travail terminées s'ajoutent à ta grille de régularité." }))));
    cleanup = () => unsub();
    return v;
  }
  const currentView = () => { const hsh = location.hash.slice(1) || "accueil"; return hsh.startsWith("section-") || hsh.startsWith("defi-") ? "parcours" : hsh; };

  /* ---------- mini-lecteur ---------- */
  const player = $("#player");
  const pl = {
    seek: h("div", { class: "seek", title: "Avancer" }, h("i")),
    name: h("b"), time: h("span"),
    play: h("button", { class: "icon-btn main", type: "button", "aria-label": "Lecture" }),
    shuffle: h("button", { class: "icon-btn opt", type: "button", "aria-label": "Aléatoire", html: I.shuffle }),
    repeat: h("button", { class: "icon-btn opt", type: "button", "aria-label": "Répéter", html: I.repeat }),
    vol: h("input", { type: "range", min: "0", max: "1", step: "0.05", "aria-label": "Volume" }),
  };
  player.append(pl.seek, h("div", { class: "wrap" },
    h("div", { class: "now" }, h("a", { class: "art", href: "#musique", "aria-label": "Ouvrir ma musique", html: I.music }), h("div", { style: "min-width:0" }, pl.name, pl.time)),
    h("div", { class: "ctrls" }, pl.shuffle, h("button", { class: "icon-btn", type: "button", "aria-label": "Précédent", html: I.prev, onclick: () => Music.prev() }), pl.play, h("button", { class: "icon-btn", type: "button", "aria-label": "Suivant", html: I.next, onclick: () => Music.next() }), pl.repeat),
    h("div", { class: "right" }, h("span", { class: "volwrap" }, h("span", { class: "muted", html: I.vol, style: "display:grid;width:18px" }), pl.vol),
      h("button", { class: "icon-btn", type: "button", title: "Réduire le lecteur", "aria-label": "Réduire le lecteur", html: I.down, onclick: () => {
        P.playerMin = true; savePrefs(); paintPlayer();
        if (!localStorage.getItem(KEY + ":bulle")) { try { localStorage.setItem(KEY + ":bulle", "1"); } catch (e) {} toast("Lecteur réduit : touche la bulle en bas à droite pour le rouvrir."); }
        bubble.focus();
      } }))));
  const bubble = h("button", { class: "player-bubble", type: "button", hidden: true, title: "Afficher le lecteur", "aria-label": "Afficher le lecteur de musique", html: I.music + '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>', onclick: () => { P.playerMin = false; savePrefs(); paintPlayer(); } });
  document.body.append(bubble);
  pl.play.addEventListener("click", () => Music.toggle());
  pl.shuffle.addEventListener("click", () => Music.toggleShuffle());
  pl.repeat.addEventListener("click", () => Music.cycleRepeat());
  pl.vol.addEventListener("input", () => Music.setVolume(+pl.vol.value));
  pl.seek.addEventListener("click", (e) => { const r = pl.seek.getBoundingClientRect(); Music.seek((e.clientX - r.left) / r.width); });
  let lastMusic = null;
  function paintPlayer(st) {
    st = st || lastMusic; if (!st) return; lastMusic = st;
    const has = st.tracks.length > 0, show = has && !P.playerMin;
    player.hidden = !show;
    bubble.hidden = !(has && P.playerMin);
    bubble.classList.toggle("playing", !!st.playing);
    document.documentElement.style.setProperty("--player-h", show ? (innerWidth <= 640 ? "60px" : "64px") : "0px");
    if (!show) return;
    const t = st.tracks[st.current];
    pl.name.textContent = t ? t.name : st.tracks.length + " morceau" + (st.tracks.length > 1 ? "x" : "") + " dans ta playlist";
    pl.time.textContent = t ? fmtTime(st.time) + " / " + fmtTime(st.duration) : "Appuie sur lecture";
    pl.seek.firstChild.style.width = (st.duration ? (st.time / st.duration) * 100 : 0) + "%";
    pl.play.innerHTML = st.playing ? I.pause : I.play;
    pl.play.setAttribute("aria-label", st.playing ? "Pause" : "Lecture");
    pl.shuffle.setAttribute("aria-pressed", String(st.shuffle));
    pl.repeat.setAttribute("aria-pressed", String(st.repeat !== "off"));
    pl.repeat.title = { all: "Répéter la playlist", one: "Répéter ce morceau", off: "Pas de répétition" }[st.repeat];
    pl.repeat.style.opacity = st.repeat === "one" ? "1" : "";
    pl.repeat.innerHTML = I.repeat + (st.repeat === "one" ? '<span style="position:absolute;font-size:0.6rem;font-weight:700">1</span>' : "");
    pl.repeat.style.position = "relative";
    if (document.activeElement !== pl.vol) pl.vol.value = st.volume;
  }
  Music.subscribe((st) => paintPlayer(st));
  Music.load();

  /* ---------- démarrage ---------- */
  function onboarding() {
    modal((close) => {
      const inp = h("input", { type: "text", id: "onbName", placeholder: "Ton prénom", maxlength: "30", autocomplete: "given-name" });
      const go = () => { S.name = inp.value.trim(); save(true); close(); route(); };
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
      return [
        h("div", { class: "eyebrow", text: "Bienvenue sur Pythonnn" }),
        h("h2", { text: "Apprends Python en écrivant du vrai code" }),
        h("p", { class: "muted", text: "23 sections, des premières lignes de code aux projets professionnels, avec un livre gratuit. Chaque défi est vérifié automatiquement : la suite se débloque quand ton code fonctionne." }),
        inp,
        h("div", { class: "actions" }, h("a", { class: "btn ghost", href: "#apropos", onclick: () => close(), text: "Comment ça marche ?" }), h("button", { class: "btn go", type: "button", text: "C'est parti", onclick: go })),
      ];
    });
  }
  route();
  if (!S.name && !localStorage.getItem(KEY + ":vu")) { try { localStorage.setItem(KEY + ":vu", "1"); } catch (e) {} onboarding(); }
  // Précharge Python en arrière-plan après l'affichage.
  setTimeout(() => PyRunner.warmup(), 1500);
})();
