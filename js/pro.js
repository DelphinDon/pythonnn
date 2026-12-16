/* Pythonnn · design pro (13 décembre 2026), chargé après app.js.
   1. Par-dessus le fond Python d'origine (img/fond.svg) : mots-clés Python qui montent lentement, halo et grille qui suivent la souris.
   2. Mouvement : halo sur les panneaux, apparition au défilement.
   3. Centre des mises à jour : cloche + panneau (js/data/maj.js), bandeau fin, étiquette « MIS À JOUR » dans le Parcours.
   4. Sélecteur de langue FR / EN / DE (js/i18n.js).
   Respecte « Animations réduites » (data-motion="reduce"), le réglage du système et « Image de fond » désactivée. */
(function () {
  const root = document.documentElement;
  const I = window.I18N || { lang: "fr", pick: (o) => (o && o.fr) || "", t: (s) => s, set() {} };
  const L = (fr, en, de) => (I.lang === "en" ? en : I.lang === "de" ? de : fr);
  const reduced = () => root.getAttribute("data-motion") === "reduce" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mk = (tag, attrs, ...kids) => { const e = document.createElement(tag); for (const k in attrs || {}) { if (k === "html") e.innerHTML = attrs[k]; else if (k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]); } kids.flat().forEach((c) => c != null && e.append(c)); return e; };

  /* ---------- 1. fond ---------- */
  (function bg() {
    if (window.ANIM_BG) return; /* js/anim.js dessine le fond */
    const cv = mk("canvas", { id: "pro-bg", "aria-hidden": "true" });
    document.body.prepend(cv);
    const ctx = cv.getContext("2d");
    const WORDS = ["def", "class", "import", "return", "yield", "lambda", "async", "await", "self", "__init__", "for", "in", "with", "try", "except", "None", "True", "->", "[]", "{}", "f\"\"", "@property", "print()", "len()", "range()", "dict", "list", "pytest", "venv", "pip", ">>>", "if __name__", "dataclass", "enumerate", "zip"];
    let W = 0, H = 0, dpr = 1, words = [], mx = -999, my = -999, tmx = -999, tmy = -999, raf = 0, last = 0;
    const GAP = 28;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(26, (W * H) / 52000));
      words = Array.from({ length: n }, () => ({ w: WORDS[(Math.random() * WORDS.length) | 0], x: Math.random() * W, y: Math.random() * H, v: 6 + Math.random() * 10, a: 0.05 + Math.random() * 0.07, s: 11 + Math.random() * 3 }));
    }
    function colors() { const light = root.getAttribute("data-theme") === "light"; return light ? { dot: "17,21,34", word: "47,95,204", glow: "47,95,204" } : { dot: "231,234,240", word: "143,179,247", glow: "91,141,239" }; }
    function draw(t) {
      const c = colors(), light = root.getAttribute("data-theme") === "light";
      ctx.clearRect(0, 0, W, H);
      mx += (tmx - mx) * 0.08; my += (tmy - my) * 0.08;
      /* grille de points, plus lumineuse près de la souris */
      /* points de grille seulement autour de la souris (le fond Python d'origine reste visible) */
      if (mx > -500) {
        const x0 = Math.max(GAP / 2, Math.floor((mx - 220) / GAP) * GAP + GAP / 2), y0 = Math.max(GAP / 2, Math.floor((my - 220) / GAP) * GAP + GAP / 2);
        for (let y = y0; y < my + 220 && y < H; y += GAP) for (let x = x0; x < mx + 220 && x < W; x += GAP) {
          const d = Math.hypot(x - mx, y - my); if (d >= 220) continue;
          ctx.fillStyle = `rgba(${c.glow},${(1 - d / 220) * (light ? 0.4 : 0.5)})`; ctx.fillRect(x, y, 1.6, 1.6);
        }
      }
      /* halo lumineux qui suit la souris */
      if (mx > -500) { const g = ctx.createRadialGradient(mx, my, 0, mx, my, 360); g.addColorStop(0, `rgba(${c.glow},${light ? 0.06 : 0.07})`); g.addColorStop(1, `rgba(${c.glow},0)`); ctx.fillStyle = g; ctx.fillRect(mx - 360, my - 360, 720, 720); }
      /* mots-clés Python qui montent doucement */
      ctx.font = "500 12px 'JetBrains Mono', monospace";
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t;
      for (const w of words) {
        w.y -= w.v * dt; if (w.y < -20) { w.y = H + 20; w.x = Math.random() * W; w.w = WORDS[(Math.random() * WORDS.length) | 0]; }
        ctx.font = `500 ${w.s}px 'JetBrains Mono', monospace`;
        ctx.fillStyle = `rgba(${c.word},${light ? w.a * 0.9 : w.a})`; ctx.fillText(w.w, w.x, w.y);
      }
    }
    let lastFrame = 0;
    function loop(t) { raf = requestAnimationFrame(loop); if (t - lastFrame < 33) return; lastFrame = t; draw(t); }
    function run() { cancelAnimationFrame(raf); last = 0; if (reduced() || document.hidden) { draw(0); return; } raf = requestAnimationFrame(loop); }
    size(); run();
    addEventListener("resize", () => { size(); run(); });
    document.addEventListener("visibilitychange", run);
    addEventListener("pointermove", (e) => { tmx = e.clientX; tmy = e.clientY; if (mx < -500) { mx = tmx; my = tmy; } if (reduced()) draw(0); }, { passive: true });
    new MutationObserver(run).observe(root, { attributes: true, attributeFilter: ["data-theme", "data-motion", "data-bg"] });
  })();

  /* ---------- 2. mouvement ---------- */
  document.addEventListener("pointermove", (e) => {
    const p = e.target.closest && e.target.closest(".panel");
    if (!p) return;
    const r = p.getBoundingClientRect();
    p.style.setProperty("--mx", e.clientX - r.left + "px"); p.style.setProperty("--my", e.clientY - r.top + "px");
  }, { passive: true });
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("pro-in"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -40px 0px" }) : null;
  function reveal() {
    if (!io || reduced()) return;
    document.querySelectorAll("#app .panel:not(.pro-reveal), #app .phases-mini > *:not(.pro-reveal)").forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight - 20) return; /* déjà visible : animé par l'entrée de la vue */
      el.classList.add("pro-reveal"); io.observe(el);
    });
  }

  /* ---------- 3. mises à jour ---------- */
  const MAJ = (window.MAJ || []).slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const RK = "pythonnn:maj-lus", BK = "pythonnn:maj-bandeau";
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let lus = get(RK, null);
  if (lus === null) {
    /* Première visite avec ce système : un nouveau venu n'a rien « manqué », sauf l'annonce la plus récente s'il avait déjà un parcours. */
    const ancien = !!localStorage.getItem("pythonnn:v1");
    lus = MAJ.filter((m, i) => !(ancien && i === 0)).map((m) => m.id); put(RK, lus);
  }
  const unread = () => MAJ.filter((m) => !lus.includes(m.id));
  const markAll = () => { lus = MAJ.map((m) => m.id); put(RK, lus); paintDot(); };
  /* pro-v4 : l'annonce « Nouveau » de l'accueil (pro3.js) lit et marque l'état ici */
  window.PRO_MAJ = { unread: () => unread(), markAll: () => { markAll(); hideBanner(); }, open: () => { if (bell) openMaj(bell); } };
  const LIVRE = "livre/Maitriser-Python.pdf";
  const KIND = { livre: ["Livre", "Book", "Buch"], section: ["Section", "Section", "Abschnitt"], site: ["Site", "Site", "Website"], podcast: ["Podcast", "Podcast", "Podcast"] };
  const fmt = (d) => { try { return new Date(d + "T12:00:00").toLocaleDateString(I.lang === "en" ? "en-GB" : I.lang === "de" ? "de-DE" : "fr-FR", { day: "numeric", month: "short" }); } catch (e) { return d; } };
  const ic = {
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
  };
  let pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; document.querySelectorAll(".pro-ib[aria-expanded]").forEach((b) => b.setAttribute("aria-expanded", "false")); } }
  function place(el, btn) { /* mobile-ui : le panneau reste toujours dans l'écran */
    const r = btn.getBoundingClientRect(), vw = document.documentElement.clientWidth || innerWidth, m = vw < 560 ? 8 : 12;
    el.style.top = Math.round(r.bottom + 8) + "px"; el.style.right = "auto";
    if (vw < 560) { el.style.left = m + "px"; el.style.width = (vw - 2 * m) + "px"; return; }
    const w = el.offsetWidth; el.style.left = Math.round(Math.max(m, Math.min(r.right - w, vw - w - m))) + "px"; }
  document.addEventListener("click", (e) => { if (pop && !pop.contains(e.target) && !e.target.closest(".pro-ib")) closePop(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePop(); });
  addEventListener("hashchange", closePop);

  function item(m) {
    const isNew = !lus.includes(m.id), k = KIND[m.type] || KIND.site, kk = I.lang === "en" ? k[1] : I.lang === "de" ? k[2] : k[0];
    const act = m.livre ? mk("a", { class: "act", href: LIVRE, download: "Maitriser-Python.pdf" }, I.pick(m.action) || L("Télécharger le livre", "Download the book", "Buch herunterladen"))
      : m.action && m.lien ? mk("a", { class: "act", href: m.lien, onclick: closePop }, I.pick(m.action)) : null;
    const more = !m.action && m.lien ? mk("a", { class: "pro-link", href: m.lien, onclick: closePop }, L("Voir le détail", "See details", "Details ansehen")) : null;
    return mk("div", { class: "pro-item" + (isNew ? " new" : "") }, mk("i"), mk("div", {},
      mk("div", { class: "k" }, kk + " · " + fmt(m.date)), mk("div", { class: "t" }, I.pick(m.titre)), m.texte ? mk("p", {}, I.pick(m.texte)) : null, act, more));
  }
  function openMaj(btn) {
    if (pop) { const was = pop.dataset.k; closePop(); if (was === "maj") return; }
    pop = mk("div", { class: "pro-pop", role: "dialog", "aria-label": L("Mises à jour", "Updates", "Neuigkeiten"), "data-k": "maj", "data-noi18n": "" },
      mk("header", {}, mk("b", {}, L("Mises à jour", "Updates", "Neuigkeiten")), unread().length ? mk("button", { type: "button", onclick: () => { markAll(); openMaj(btn); openMaj(btn); } }, L("Tout marquer comme lu", "Mark all as read", "Alle als gelesen markieren")) : null),
      MAJ.length ? MAJ.map(item) : mk("div", { class: "pro-empty" }, L("Aucune mise à jour pour l'instant.", "No updates yet.", "Noch keine Neuigkeiten.")));
    document.body.append(pop); place(pop, btn); btn.setAttribute("aria-expanded", "true");
    /* ouvrir le panneau = tout lu, le point disparaît (les éléments restent marqués « nouveau » jusqu'à la prochaine ouverture) */
    setTimeout(() => { lus = MAJ.map((m) => m.id); put(RK, lus); paintDot(); hideBanner(); }, 400);
  }
  let bell;
  function paintDot() {
    if (!bell) return;
    const n = unread().length, dot = bell.querySelector(".pro-dot");
    bell.setAttribute("aria-label", L("Mises à jour", "Updates", "Neuigkeiten") + (n ? " · " + n + " " + L("non lue(s)", "unread", "ungelesen") : ""));
    if (n && !dot) bell.append(mk("span", { class: "pro-dot" + (reduced() ? "" : " pulse") })); else if (!n && dot) dot.remove();
  }
  function hideBanner() { document.querySelectorAll(".pro-banner, .p4-annonce").forEach((b) => b.remove()); }
  function banner() {
    const m = unread().find((x) => x.bandeau);
    if (!m || get(BK, "") === m.id) return;
    const top = document.querySelector(".topbar");
    if (!top) return;
    const links = [];
    if (m.livre) links.push(mk("a", { href: LIVRE, download: "Maitriser-Python.pdf" }, I.pick(m.action) || L("Télécharger le livre", "Download the book", "Buch herunterladen")));
    links.push(mk("a", { href: "#", onclick: (e) => { e.preventDefault(); openMaj(bell); } }, L("Ce qui change", "What's new", "Was ist neu")));
    const b = mk("div", { class: "pro-banner", role: "status", "data-noi18n": "" }, mk("div", { class: "wrap" },
      mk("span", { class: "new" }, L("NOUVEAU", "NEW", "NEU")), mk("span", { class: "txt" }, I.pick(m.titre)), ...links,
      mk("button", { class: "x", type: "button", "aria-label": L("Fermer l'annonce", "Dismiss", "Hinweis schließen"), onclick: () => { put(BK, m.id); hideBanner(); } }, "✕")));
    top.after(b);
  }
  function tagSections() {
    const now = Date.now(), recent = {};
    MAJ.forEach((m) => (m.sections || []).forEach((s) => { if (now - new Date(m.date + "T12:00:00").getTime() < 21 * 864e5) recent[s] = true; }));
    if (!Object.keys(recent).length) return;
    document.querySelectorAll('#app a[href^="#section-"]').forEach((a) => {
      const id = a.getAttribute("href").slice(9);
      if (!recent[id] || a.querySelector(".pro-maj")) return;
      const tgt = a.querySelector("h3, h2, b, strong, .t, .title") || a;
      tgt.append(mk("span", { class: "pro-maj", "data-noi18n": "" }, L("MIS À JOUR", "UPDATED", "AKTUALISIERT")));
    });
  }

  /* ---------- 4. langue ---------- */
  function openLang(btn) {
    if (pop) { const was = pop.dataset.k; closePop(); if (was === "lang") return; }
    pop = mk("div", { class: "pro-pop pro-lang-menu", role: "menu", "aria-label": L("Langue", "Language", "Sprache"), "data-k": "lang", "data-noi18n": "" },
      I.langs.map((l) => mk("button", { type: "button", role: "menuitemradio", "aria-checked": String(l === I.lang), onclick: () => { closePop(); if (l !== I.lang) I.set(l); } }, mk("span", {}, I.names[l]), mk("small", {}, l.toUpperCase()))));
    document.body.append(pop); place(pop, btn); btn.setAttribute("aria-expanded", "true");
  }
  function contentNote() {
    if (I.lang === "fr") return;
    const h = location.hash.slice(1);
    if (!/^(section-|defi-|apprendre|cartes|quiz|atelier|flash-)/.test(h)) return;
    const app = document.getElementById("app"), v = app && app.firstElementChild;
    if (!v || v.querySelector(".pro-note")) return;
    /* contenu traduit (js/data/contenu-en.js / contenu-de.js) : on ne prévient que de ce qui reste en français */
    const C = window.I18N_CONTENU, reste = !C || C.restants > 0, defi = /^(defi-|flash-)/.test(h);
    if (!reste && !defi) return;
    const txt = (defi ? L("", "Code and program output stay in French: the checker compares the output word for word, exactly as shown in the example. ", "Code und Programmausgabe bleiben auf Französisch: Die Prüfung vergleicht die Ausgabe Wort für Wort, genau wie im Beispiel. ") : "")
      + (reste ? L("", "Some texts are still being translated and appear in French for now.", "Einige Texte werden noch übersetzt und erscheinen vorerst auf Französisch.") : "");
    v.prepend(mk("div", { class: "pro-note", role: "note", "data-noi18n": "" }, mk("b", {}, "FR"), txt.trim()));
  }

  /* ---------- montage ---------- */
  function mount() {
    const stats = document.querySelector(".top-stats");
    if (!stats || stats.querySelector(".pro-tools")) return;
    const langBtn = mk("button", { class: "pro-ib", type: "button", "aria-haspopup": "menu", "aria-expanded": "false", "aria-label": L("Langue", "Language", "Sprache") + " · " + I.names[I.lang], title: L("Langue", "Language", "Sprache"), "data-noi18n": "", onclick: (e) => { e.stopPropagation(); openLang(langBtn); } }, I.lang.toUpperCase());
    bell = mk("button", { class: "pro-ib", type: "button", "aria-haspopup": "dialog", "aria-expanded": "false", title: L("Mises à jour", "Updates", "Neuigkeiten"), "data-noi18n": "", html: ic.bell, onclick: (e) => { e.stopPropagation(); openMaj(bell); } });
    const tools = mk("div", { class: "pro-tools" }, langBtn, bell);
    const gear = stats.querySelector(".gear");
    gear ? stats.insertBefore(tools, gear) : stats.append(tools);
    paintDot(); /* pro-v4 : plus de bandeau fin ; une seule annonce, sur l'accueil */
  }
  function afterRoute() { setTimeout(() => { reveal(); tagSections(); contentNote(); }, 30); }
  mount(); afterRoute();
  addEventListener("hashchange", afterRoute);
  const app = document.getElementById("app");
  if (app) new MutationObserver(() => { tagSections(); }).observe(app, { childList: true });

  /* mobile-ui : langue + cloche discrètes, cachées quand on descend, de retour quand on remonte */
  (function () {
    let lastY = scrollY, tick = false;
    const tools = () => document.querySelector(".pro-tools");
    function upd() {
      tick = false; const t = tools(); if (!t) return;
      const y = scrollY, dy = y - lastY;
      if (pop || y < 60 || dy < -6) t.classList.remove("pro-hide");
      else if (dy > 6) t.classList.add("pro-hide");
      if (Math.abs(dy) > 6) lastY = y;
    }
    addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener("hashchange", () => { const t = tools(); if (t) t.classList.remove("pro-hide"); lastY = scrollY; });
  })();
  window.ProMaj = { open: () => bell && openMaj(bell), unread };
})();
