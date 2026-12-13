/* Pythonnn — l'Atelier : cartes de révision (répétition espacée), quiz, journal et Git, réunis dans un seul onglet.
   Chargé AVANT app.js (comme comptes.js) : il s'enregistre dans window.PN, puis app.js l'appelle quand tout est prêt.
   Contenu : window.REVISIONS (js/data/revisions.js). */
(function () {
  "use strict";
  const PN = (window.PN = window.PN || {});
  PN.hooks = Object.assign({ save: [], prefs: [], challenge: [], ready: [] }, PN.hooks || {});
  PN.views = PN.views || {};
  PN.hooks.ready.push(init);
  function init() {
  const { h, md, toast, confetti, Sfx, SECTIONS, todayKey } = PN;
  const REV = window.REVISIONS || {};
  const S = () => PN.S;
  const REDUCED = () => document.documentElement.dataset.motion === "reduce";

  /* ---------- icônes ---------- */
  const IC = {
    atelier: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><path d="M17.25 13.5v7.5M13.5 17.25H21"/></svg>',
    cartes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="3" width="13" height="16" rx="2.5" transform="rotate(8 13.5 11)"/><rect x="3.5" y="5" width="13" height="16" rx="2.5"/><path d="M7.5 11h5M7.5 14.5h3"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.3 9.3a2.8 2.8 0 0 1 5.4 1c0 1.9-2.7 2.4-2.7 4"/><circle cx="12" cy="17.4" r=".6" fill="currentColor"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    mix: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>',
    book: PN.I.book, git: PN.I.git, check: PN.I.check, x: PN.I.x, lock: PN.I.lock, star: PN.I.star, play: PN.I.play, repeat: PN.I.repeat,
  };

  /* ---------- données ---------- */
  const CARDS = [], QUESTIONS = [];
  SECTIONS.forEach((s) => {
    const r = REV[s.id]; if (!r) return;
    const niv = (window.REVISIONS_NIVEAUX || {})[s.id] || { k: [], q: [] };
    (r.cartes || []).forEach(([f, b], i) => CARDS.push({ id: s.id + "-k" + i, s, lvl: niv.k[i] || 0, front: f, back: b }));
    (r.quiz || []).forEach(([q, c, a, e], i) => QUESTIONS.push({ id: s.id + "-q" + i, s, lvl: niv.q[i] || 0, q, c, a, e }));
  });
  const unlocked = (s) => { if (PN.sectionUnlocked) return PN.sectionUnlocked(s); const i = SECTIONS.indexOf(s); return i === 0 || SECTIONS[i - 1].challenges.every((c) => PN.isDone(c.id)); };
  /* Progression : une section terminée donne toutes ses cartes ; dans la section en cours, seulement celles
     des défis déjà réussis, du défi en cours et du suivant. Les sections verrouillées ne donnent rien. */
  const secDone = (s) => s.challenges.every((c) => PN.isDone(c.id));
  function levelIn(s) { if (secDone(s)) return Infinity; if (!unlocked(s)) return -1; const i = s.challenges.findIndex((c) => !PN.isDone(c.id)); return i < 0 ? Infinity : i; }
  const reached = (x) => { const l = levelIn(x.s); return l >= 0 && x.lvl <= l + 1; };
  function currentSection() { const ok = (s) => (PN.sectionValid ? PN.sectionValid(s) : secDone(s)); return SECTIONS.find((s) => unlocked(s) && !ok(s)) || SECTIONS[SECTIONS.length - 1]; }
  function whereLabel() {
    const s = currentSection(), i = levelIn(s);
    if (i === Infinity) return "tout le parcours";
    const c = s.challenges[i], nx = s.challenges[i + 1];
    const short = (t) => t.split("·")[0].trim().replace(/^Exercices?/, "exercice").replace(/^Mini-projet/, "mini-projet").replace(/^Projet/, "projet");
    return "section " + s.n + ", jusqu'à " + (nx ? "l'" + short(nx.title) : "la fin de la section").replace("l'mini", "le mini").replace("l'projet", "le projet");
  }
  PN.revisionLevel = { reached, currentSection, whereLabel };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const addDays = (k, n) => { const d = new Date(k + "T12:00:00"); d.setDate(d.getDate() + n); return todayKey(d); };
  const plural = (n, w) => n + " " + w + (n > 1 ? "s" : "");
  /* Tirage des questions : les moins récemment vues d'abord (un peu de hasard), pour ne pas revoir toujours les mêmes. */
  const KEY_VUS = "pythonnn:quiz-vus";
  function vus() { try { return JSON.parse(localStorage.getItem(KEY_VUS) || "{}"); } catch (e) { return {}; } }
  function marquerVue(id) { const v = vus(); v[id] = Date.now(); try { localStorage.setItem(KEY_VUS, JSON.stringify(v)); } catch (e) {} }
  function pickFresh(pool, n) { const v = vus(); return shuffle(shuffle(pool).sort((a, b) => (v[a.id] || 0) - (v[b.id] || 0)).slice(0, n)); }
  PN.quizVus = { vus, marquerVue };
  function store() {
    const st = S();
    st.fc = st.fc || {}; st.qz = st.qz || {}; st.qzErr = st.qzErr || {};
    return st;
  }
  function activity() { // compte dans la courbe « Régularité » (comme une entrée de journal)
    const st = S(), k = todayKey(), d = st.days[k] || { a: 0, m: 0 };
    d.a = (d.a || 0) + 1; st.days[k] = d;
  }

  /* ---------- répétition espacée (boîtes de Leitner) ---------- */
  // Boîte 1 → revue demain, 2 → dans 3 jours, 3 → 7, 4 → 14, 5 (maîtrisée) → 30.
  const BOX_DAYS = [0, 1, 3, 7, 14, 30];
  const NEW_PER_DAY = 12;
  const cardState = (c) => store().fc[c.id];
  function poolFor(scope) {
    if (scope === "all") return CARDS;
    if (scope && scope !== "mine") return CARDS.filter((c) => c.s.id === scope);
    return CARDS.filter(reached);
  }
  function dueOf(pool) {
    const t = todayKey(), st = store();
    const due = pool.filter((c) => st.fc[c.id] && st.fc[c.id].due <= t);
    const cur = currentSection();
    const fresh = pool.filter((c) => !st.fc[c.id]).sort((a, b) => (b.s === cur) - (a.s === cur) || SECTIONS.indexOf(a.s) - SECTIONS.indexOf(b.s) || a.lvl - b.lvl);
    const seenToday = Object.values(st.fc).filter((x) => x.first === t).length;
    return { due, fresh: fresh.slice(0, Math.max(0, NEW_PER_DAY - seenToday)), freshAll: fresh.length };
  }
  function grade(c, ok) {
    const st = store(), t = todayKey(), cur = st.fc[c.id] || { b: 0, first: t };
    const b = ok ? Math.min(5, (cur.b || 0) + 1) : 1;
    st.fc[c.id] = { b, due: addDays(t, BOX_DAYS[b]), first: cur.first || t, n: (cur.n || 0) + 1, t: Date.now() };
  }
  function boxes(pool) {
    const st = store(), out = [0, 0, 0, 0, 0, 0];
    pool.forEach((c) => out[st.fc[c.id] ? st.fc[c.id].b : 0]++);
    return out;
  }

  /* ---------- vue principale ---------- */
  const TABS = [
    ["cartes", "Cartes", IC.cartes],
    ["quiz", "Quiz", IC.quiz],
    ["journal", "Journal", IC.book],
    ["git", "Git", IC.git],
  ];
  const LAST = "pythonnn:atelier";
  function badge(tab) {
    const st = store();
    return badgeInfo(tab, st)[0];
  }
  function badgeInfo(tab, st) {
    const n0 = (x) => (x ? x : "");
    if (tab === "cartes") { const d = dueOf(poolFor("mine")); const n = d.due.length + d.fresh.length; return [n0(n), n ? plural(n, "carte") + " à réviser aujourd'hui" : "", " à réviser"]; }
    if (tab === "quiz") { const n = Object.keys(st.qzErr).length; return [n0(n), n ? plural(n, "question") + " ratée" + (n > 1 ? "s" : "") + " à revoir dans « Mes erreurs »" : "", " à revoir"]; }
    if (tab === "journal") { const n = (st.journal || []).filter((e) => e.type === "diff" && !e.resolved).length; return [n0(n), n ? plural(n, "difficulté") + " pas encore résolue" + (n > 1 ? "s" : "") : "", ""]; }
    if (tab === "git") { const n = SECTIONS.filter((s) => st.vs[s.id + "-git"]).length; return [n ? n + "/" + SECTIONS.length : "", n ? n + " section" + (n > 1 ? "s" : "") + " publiée" + (n > 1 ? "s" : "") + " sur GitHub" : "", ""]; }
    return ["", "", ""];
  }
  function badgeOld(tab) {
    const st = store();
    if (tab === "cartes") { const d = dueOf(poolFor("mine")); const n = d.due.length + d.fresh.length; return n ? String(n) : ""; }
    if (tab === "quiz") { const n = Object.keys(st.qzErr).length; return n ? String(n) : ""; }
    if (tab === "journal") { const n = (st.journal || []).filter((e) => e.type === "diff" && !e.resolved).length; return n ? String(n) : ""; }
    if (tab === "git") { const n = SECTIONS.filter((s) => st.vs[s.id + "-git"]).length; return n ? n + "/" + SECTIONS.length : ""; }
    return "";
  }
  function view(tab, sub) {
    if (!TABS.some((t) => t[0] === tab)) tab = localStorage.getItem(LAST) || "cartes";
    try { localStorage.setItem(LAST, tab); } catch (e) {}
    const v = h("section", { class: "view atelier" });
    const head = h("div", { class: "at-head" },
      h("div", null, h("div", { class: "eyebrow", text: "Réviser · noter · publier" }), h("h1", { text: "Atelier" }),
        h("p", { class: "muted", text: "Tout ce qui t'aide à retenir et à montrer ton travail : les cartes et les quiz pour réviser chaque section, ton journal de bord, et la publication de ton code sur GitHub." })));
    const tabs = h("nav", { class: "at-tabs", role: "tablist", "aria-label": "Rubriques de l'atelier" },
      TABS.map(([id, label, icon]) => {
        const [b, tip, suffix] = badgeInfo(id, store());
        return h("a", { class: "at-tab", role: "tab", href: "#" + id, title: tip || null, "aria-label": tip ? label + " : " + tip : null, "aria-selected": String(id === tab), html: icon + "<span>" + label + "</span>" + (b ? '<em class="at-badge">' + PN.esc(b) + (suffix ? '<span class="at-badge-l">' + suffix + "</span>" : "") + "</em>" : "") });
      }));
    const body = h("div", { class: "at-body" });
    v.append(head, tabs, body);
    let node;
    if (tab === "cartes") node = viewCards(sub);
    else if (tab === "quiz") node = viewQuiz(sub);
    else node = PN.atelierSub[tab]();
    if (node) {
      // Les anciennes pages Journal et Git deviennent des rubriques : leur grand titre passe au niveau 2.
      const t1 = node.querySelector("h1"); if (t1) { const t2 = h("h2", { class: "at-subtitle", text: t1.textContent }); t1.replaceWith(t2); }
      node.classList.add("at-pane");
      body.append(node);
    }
    return v;
  }
  // Routes : #atelier (dernière rubrique ouverte), #cartes, #quiz, #journal, #git.
  ["atelier", "cartes", "quiz", "journal", "git"].forEach((k) => { PN.views[k] = (rest) => ({ node: view(k === "atelier" ? null : k, rest), view: "atelier" }); });

  /* ---------- Bandeau du jour : une notion à se rappeler + une citation ---------- */
  // Change tout seul à minuit (vérifié chaque minute, et au retour sur l'onglet).
  const CIT = window.CITATIONS || [];
  const HIDE = "pythonnn:jour-masque";
  const dayNum = (k) => Math.floor(new Date(k + "T12:00:00").getTime() / 864e5);
  function hashStr(t) { let x = 2166136261; for (let i = 0; i < t.length; i++) { x ^= t.charCodeAt(i); x = Math.imul(x, 16777619); } return x >>> 0; }
  function notionOfDay(k) {
    const st = store(), pool = CARDS.filter(reached); if (!pool.length) return null;
    // Deux jours sur trois : une notion de la section en cours (jusqu'au défi suivant).
    // Le troisième : une notion plus ancienne encore fragile (boîtes 1 à 2), pour ne pas l'oublier.
    const cur = currentSection(), here = pool.filter((c) => c.s === cur);
    const oldWeak = pool.filter((c) => c.s !== cur && st.fc[c.id] && st.fc[c.id].b <= 2);
    const list = (dayNum(k) % 3 === 2 && oldWeak.length) || !here.length ? (oldWeak.length ? oldWeak : pool) : here;
    return list[hashStr(k + ":" + list.length) % list.length];
  }
  let dailyKey = null, dailyOpen = false;
  function renderDaily(force) {
    let el = document.getElementById("daily");
    const main = document.getElementById("app"); if (!main) return;
    if (!el) { el = h("aside", { id: "daily", class: "daily wrap", "aria-label": "Le rappel et la citation du jour" }); main.before(el); }
    const k = todayKey(), hash = location.hash.slice(1);
    const hidden = localStorage.getItem(HIDE) === k || /^(defi|duel)-/.test(hash) || document.querySelector(".wlc, .welcome-screen");
    el.hidden = !!hidden;
    if (hidden || (!force && dailyKey === k && el.childElementCount)) return;
    if (dailyKey !== k) dailyOpen = false;
    dailyKey = k;
    const c = notionOfDay(k), q = CIT.length ? CIT[((dayNum(k) % CIT.length) + CIT.length) % CIT.length] : null;
    const date = new Date().toLocaleDateString((window.I18N && I18N.lang === "en" ? "en-GB" : window.I18N && I18N.lang === "de" ? "de-DE" : "fr-FR"), { weekday: "long", day: "numeric", month: "long" });
    const ans = c ? h("div", { class: "daily-ans", hidden: !dailyOpen, html: md(c.back) }) : null;
    const tog = c ? h("button", { class: "linkbtn daily-tog", type: "button", text: dailyOpen ? "Cacher la réponse" : "Voir la réponse", "aria-expanded": String(dailyOpen),
      onclick: () => { dailyOpen = !dailyOpen; ans.hidden = !dailyOpen; tog.textContent = dailyOpen ? "Cacher la réponse" : "Voir la réponse"; tog.setAttribute("aria-expanded", String(dailyOpen)); Sfx.play("flip"); } }) : null;
    el.replaceChildren(h("div", { class: "daily-in" + (c && q ? "" : " one") },
      c ? h("div", { class: "daily-notion" },
        h("span", { class: "daily-ic", html: PN.I.bulb }),
        h("div", { class: "daily-body" },
          h("div", { class: "daily-eyebrow", text: "Rappel du jour · section " + c.s.n }),
          h("div", { class: "daily-q", html: md(c.front) }), ans,
          h("div", { class: "daily-acts" }, tog, h("a", { href: "#cartes", text: "Réviser mes cartes" }), window.LECONS && window.LECONS[c.s.n] ? h("a", { href: "#apprendre-" + c.s.n, text: "Revoir la leçon express" }) : null))) : null,
      q ? h("figure", { class: "daily-quote" },
        h("div", { class: "daily-eyebrow", text: "Citation du jour · " + date }),
        h("blockquote", { text: "« " + q[0] + " »" }), h("figcaption", { text: q[1] })) : null,
      h("button", { class: "daily-x", type: "button", title: "Masquer jusqu'à demain", "aria-label": "Masquer le bandeau jusqu'à demain", html: PN.I.x,
        onclick: () => { try { localStorage.setItem(HIDE, k); } catch (e) {} el.hidden = true; toast("Bandeau masqué jusqu'à demain."); } })));
  }
  PN.renderDaily = renderDaily;
  renderDaily(true);
  window.addEventListener("hashchange", () => renderDaily());
  setInterval(() => { if (dailyKey !== todayKey()) renderDaily(true); }, 60000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && dailyKey !== todayKey()) renderDaily(true); });

  /* ---------- Accueil : carte « Révision du jour » ---------- */
  PN.atelierHome = function () {
    const st = store(), d = dueOf(poolFor("mine")), n = d.due.length + d.fresh.length;
    const errs = Object.keys(st.qzErr).length;
    const starsN = SECTIONS.reduce((a, s) => a + (st.qz[s.id] ? stars(st.qz[s.id].b, st.qz[s.id].n) : 0), 0);
    const reviewedToday = Object.values(st.fc).some((x) => x.t && todayKey(new Date(x.t)) === todayKey());
    return h("div", { class: "panel at-home" },
      h("div", { class: "at-home-ic", html: IC.cartes }),
      h("div", { class: "at-home-txt" },
        h("div", { class: "eyebrow", text: "Révision du jour · 5 minutes" }),
        h("h2", { text: n ? plural(n, "carte") + " t'attend" + (n > 1 ? "ent" : "") : reviewedToday ? "Révision du jour faite, bravo !" : "Aucune carte à revoir aujourd'hui" }),
        h("p", { class: "muted", text: "Les cartes reviennent au bon moment pour que tu n'oublies pas ce que tu as appris." + (errs ? " " + plural(errs, "question") + " de quiz à retravailler." : "") + " " + starsN + " étoile" + (starsN > 1 ? "s" : "") + " de quiz gagnée" + (starsN > 1 ? "s" : "") + "." }),
        h("div", { class: "row" },
          h("a", { class: "btn " + (n ? "primary" : ""), href: "#cartes", html: IC.cartes + (n ? " Réviser mes cartes" : " Voir mes cartes") }),
          h("a", { class: "btn", href: "#quiz", html: IC.quiz + " Faire un quiz" }))));
  };

  /* ---------- Cartes ---------- */
  let cardScope = "mine";
  function viewCards() {
    const wrap = h("div", { class: "at-cards" });
    const pool = poolFor(cardScope), d = dueOf(pool), bx = boxes(pool);
    const total = d.due.length + d.fresh.length;
    const scopeSel = h("select", { class: "at-select", "aria-label": "Cartes de quelles sections ?" },
      h("option", { value: "mine", text: "Selon ma progression", selected: cardScope === "mine" }),
      h("option", { value: "all", text: "Toutes les sections (aperçu)", selected: cardScope === "all" }),
      SECTIONS.filter((s) => REV[s.id]).map((s) => h("option", { value: s.id, text: "Section " + s.n + " · " + s.title, selected: cardScope === s.id })));
    scopeSel.addEventListener("change", () => { cardScope = scopeSel.value; PN.route(); });
    const mastered = bx[5], seen = pool.length - bx[0];
    const pct = pool.length ? Math.round((mastered / pool.length) * 100) : 0;
    const next = Object.entries(store().fc).filter(([id]) => pool.some((c) => c.id === id)).map(([, x]) => x.due).sort()[0];
    const hero = h("div", { class: "panel at-hero" },
      h("div", { class: "at-ring", style: "--p:" + pct, "aria-hidden": "true" }, h("b", { text: pct + "%" }), h("span", { text: "maîtrisées" })),
      h("div", { class: "at-hero-txt" },
        h("div", { class: "eyebrow", text: cardScope === "mine" ? "Cartes du jour · " + whereLabel() : "Cartes du jour" }),
        h("h2", { text: total ? plural(total, "carte") + " à réviser" : "Tout est à jour !" }),
        h("p", { class: "muted", text: total
          ? (d.due.length ? plural(d.due.length, "carte") + " à revoir" : "Aucune carte en retard") + (d.fresh.length ? " · " + plural(d.fresh.length, "nouvelle") : "") + ". Cinq minutes par jour suffisent : chaque carte revient juste avant que tu l'oublies."
          : (next ? "Prochaine révision le " + new Date(next + "T12:00:00").toLocaleDateString((window.I18N && I18N.lang === "en" ? "en-GB" : window.I18N && I18N.lang === "de" ? "de-DE" : "fr-FR"), { weekday: "long", day: "numeric", month: "long" }) + ". " : "") + "Tu peux t'entraîner librement en attendant, sans changer ton planning." }),
        h("div", { class: "row at-actions" },
          total ? h("button", { class: "btn primary", type: "button", html: IC.play + " Réviser maintenant", onclick: () => startCards(wrap, shuffle(d.due).concat(shuffle(d.fresh)), true) }) : null,
          h("button", { class: "btn", type: "button", html: IC.repeat + " Entraînement libre", disabled: !pool.length, onclick: () => startCards(wrap, shuffle(pool).slice(0, 20), false) }),
          scopeSel)));
    const labels = ["Nouvelles", "Boîte 1", "Boîte 2", "Boîte 3", "Boîte 4", "Maîtrisées"];
    const hints = ["jamais vues", "demain", "dans 3 jours", "dans 7 jours", "dans 14 jours", "dans 30 jours"];
    const max = Math.max(1, ...bx);
    const shelf = h("div", { class: "panel at-shelf" },
      h("div", { class: "row" }, h("div", null, h("div", { class: "eyebrow", text: "Tes boîtes de révision" }), h("h3", { text: plural(seen, "carte") + " vue" + (seen > 1 ? "s" : "") + " sur " + pool.length })), h("div", { class: "spacer" }),
        h("span", { class: "muted at-small", text: "Juste : la carte monte d'une boîte. Raté : elle retourne en boîte 1." })),
      h("div", { class: "at-boxes" }, bx.map((n, i) => h("div", { class: "at-box b" + i, title: labels[i] + " : revue " + hints[i] },
        h("div", { class: "at-box-bar" }, h("i", { style: "height:" + Math.max(4, (n / max) * 100) + "%" })),
        h("b", { text: String(n) }), h("span", { text: labels[i] }), h("small", { text: hints[i] })))));
    wrap.append(hero, shelf);
    if (cardScope === "mine") {
      const later = CARDS.length - pool.length;
      if (later) wrap.append(h("p", { class: "muted at-small at-note", text: "Tes cartes suivent ta progression : elles portent sur ce que tu as déjà vu, jusqu'au défi en cours et au suivant. " + plural(later, "autre carte") + " s'ajouteront au fur et à mesure que tu avances. Pour tout voir dès maintenant, choisis « Toutes les sections (aperçu) »." }));
    }
    return wrap;
  }

  function startCards(wrap, queue, scheduled) {
    if (!queue.length) return;
    const total = queue.length, res = { ok: 0, ko: 0 }, again = new Set();
    let i = 0, flipped = false, card = null, busy = false;
    const bar = h("div", { class: "at-progress" }, h("i"));
    const count = h("span", { class: "at-count" });
    const stage = h("div", { class: "fc-stage" });
    const koBtn = h("button", { class: "btn fc-ko", type: "button", html: IC.x + "<span>À revoir</span><kbd>←</kbd>", onclick: () => answer(false) });
    const okBtn = h("button", { class: "btn fc-ok", type: "button", html: IC.check + "<span>Je savais</span><kbd>→</kbd>", onclick: () => answer(true) });
    const flipBtn = h("button", { class: "btn primary fc-flip", type: "button", html: "<span>Voir la réponse</span><kbd>Espace</kbd>", onclick: () => flip() });
    const btns = h("div", { class: "fc-btns" }, flipBtn, koBtn, okBtn);
    const quit = h("button", { class: "linkbtn", type: "button", text: "Arrêter", onclick: () => finish(true) });
    const session = h("div", { class: "fc-session" },
      h("div", { class: "row fc-top" }, h("span", { class: "eyebrow", text: scheduled ? "Révision du jour" : "Entraînement libre" }), h("div", { class: "spacer" }), count, quit), bar, stage, btns,
      h("p", { class: "muted at-small fc-help", text: "Astuce : sur téléphone, touche la carte pour la retourner puis glisse-la à droite (je savais) ou à gauche (à revoir)." }));
    wrap.replaceChildren(session);
    wrap.scrollIntoView({ block: "start", behavior: REDUCED() ? "auto" : "smooth" });
    function paintBtns() { flipBtn.hidden = flipped; koBtn.hidden = okBtn.hidden = !flipped; }
    function show() {
      const c = queue[i]; flipped = false; paintBtns();
      count.textContent = Math.min(i + 1, queue.length) + " / " + queue.length;
      bar.firstChild.style.width = (i / queue.length) * 100 + "%";
      const st = cardState(c);
      card = h("div", { class: "fc-card", tabindex: "0", role: "button", "aria-label": "Carte : touche pour retourner" },
        h("div", { class: "fc-inner" },
          h("div", { class: "fc-face fc-front" }, h("div", { class: "fc-meta" }, h("span", { class: "fc-chip", text: "Section " + c.s.n }), h("span", { class: "fc-box", text: st ? (st.b === 5 ? "Maîtrisée" : "Boîte " + st.b) : "Nouvelle" })),
            h("div", { class: "fc-text" }, h("div", { html: md(c.front) })), h("div", { class: "fc-hint", text: "Réfléchis, puis retourne la carte" })),
          h("div", { class: "fc-face fc-back" }, h("div", { class: "fc-meta" }, h("span", { class: "fc-chip", text: "Réponse" }), h("span", { class: "fc-box", text: c.s.title })),
            h("div", { class: "fc-text" }, h("div", { html: md(c.back) })), h("a", { class: "fc-link", href: window.LECONS && window.LECONS[c.s.n] ? "#apprendre-" + c.s.n : "#section-" + c.s.id, text: "Revoir la leçon du chapitre " + c.s.n }))));
      card.addEventListener("click", (e) => { if (e.target.closest("a")) return; if (!dragMoved) flip(); });
      swipe(card);
      stage.replaceChildren(card);
      requestAnimationFrame(() => card.classList.add("in"));
    }
    function flip() { if (!card || busy) return; flipped = !flipped; card.classList.toggle("flipped", flipped); paintBtns(); Sfx.play("flip"); if (flipped) okBtn.focus({ preventScroll: true }); }
    function answer(ok) {
      if (!flipped || busy) return;
      busy = true;
      const c = queue[i];
      if (scheduled && !again.has(c.id)) grade(c, ok); // une carte ratée revient en fin de séance, sans être notée deux fois
      if (ok) res.ok++; else { res.ko++; if (!again.has(c.id)) { again.add(c.id); queue.push(c); } }
      Sfx.play(ok ? "good" : "bad");
      card.classList.add(ok ? "out-right" : "out-left");
      setTimeout(() => { busy = false; i++; if (i >= queue.length) finish(); else show(); }, REDUCED() ? 0 : 320);
    }
    let dragMoved = false;
    function swipe(el) {
      let x0 = null, dx = 0, id = null;
      el.addEventListener("pointerdown", (e) => { if (!flipped || e.button) return; x0 = e.clientX; dx = 0; id = e.pointerId; dragMoved = false; });
      el.addEventListener("pointermove", (e) => {
        if (x0 == null || e.pointerId !== id) return; dx = e.clientX - x0;
        if (Math.abs(dx) > 6) { dragMoved = true; el.setPointerCapture(id); }
        el.style.transform = "translateX(" + dx + "px) rotate(" + dx / 18 + "deg)";
        el.dataset.lean = dx > 40 ? "ok" : dx < -40 ? "ko" : "";
      });
      const end = () => {
        if (x0 == null) return; x0 = null; el.dataset.lean = "";
        if (Math.abs(dx) > 90) { el.style.transform = ""; answer(dx > 0); } else el.style.transform = "";
        setTimeout(() => { dragMoved = false; }, 0);
      };
      el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
    }
    function onKey(e) {
      if (!session.isConnected) { document.removeEventListener("keydown", onKey); return; }
      if (e.target.closest("input, textarea, select")) return;
      if (e.key === " " || e.key === "Enter") { if (e.target.closest("a, .fc-btns button") && e.key === "Enter") return; e.preventDefault(); if (!flipped) flip(); else if (e.key === " ") flip(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); answer(true); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); answer(false); }
    }
    document.addEventListener("keydown", onKey);
    PN.setCleanup(() => { document.removeEventListener("keydown", onKey); if (res.ok + res.ko) PN.save(true); });
    function finish(stopped) {
      document.removeEventListener("keydown", onKey);
      if (res.ok + res.ko) { activity(); PN.save(true); }
      const seen = res.ok + res.ko, rate = seen ? Math.round((res.ok / seen) * 100) : 0;
      if (!stopped && rate >= 80 && seen >= 3) { confetti(1); Sfx.play("level"); }
      const d = dueOf(poolFor(cardScope));
      wrap.replaceChildren(h("div", { class: "panel at-done" },
        h("div", { class: "at-ring big", style: "--p:" + rate }, h("b", { text: rate + "%" }), h("span", { text: "de réussite" })),
        h("div", null,
          h("div", { class: "eyebrow", text: stopped ? "Séance interrompue" : "Séance terminée" }),
          h("h2", { text: !seen ? "À bientôt !" : rate === 100 ? "Sans faute, bravo !" : rate >= 80 ? "Très bonne séance !" : rate >= 50 ? "Bon travail, ça rentre !" : "Courage : c'est en se trompant qu'on retient." }),
          h("p", { class: "muted", text: seen ? plural(res.ok, "bonne réponse") + ", " + plural(res.ko, "carte") + " à revoir." + (scheduled ? " Tes cartes sont replanifiées : les plus difficiles reviennent demain." : "") : "Aucune carte notée." }),
          h("div", { class: "row at-actions" },
            d.due.length + d.fresh.length ? h("button", { class: "btn primary", type: "button", text: "Continuer (" + (d.due.length + d.fresh.length) + " carte" + (d.due.length + d.fresh.length > 1 ? "s" : "") + ")", onclick: () => startCards(wrap, shuffle(d.due).concat(shuffle(d.fresh)), true) }) : null,
            h("a", { class: "btn" + (d.due.length + d.fresh.length ? "" : " primary"), href: "#quiz", html: IC.quiz + " Faire un quiz" }),
            h("button", { class: "btn", type: "button", text: "Retour aux cartes", onclick: () => PN.route() })))));
    }
    show();
  }

  /* ---------- Quiz ---------- */
  const CHRONO_S = 60;
  function stars(score, n) { const r = score / n; return r >= 1 ? 3 : r >= 0.8 ? 2 : r >= 0.6 ? 1 : 0; }
  function starHTML(k) { return '<span class="qz-stars" aria-label="' + k + ' étoile' + (k > 1 ? "s" : "") + ' sur 3">' + [0, 1, 2].map((i) => '<i class="' + (i < k ? "on" : "") + '">' + IC.star + "</i>").join("") + "</span>"; }
  function viewQuiz() {
    const st = store(), wrap = h("div", { class: "at-quiz" });
    const mine = QUESTIONS.filter((q) => unlocked(q.s)), cur = currentSection();
    const mixPick = () => { const a = pickFresh(mine.filter((q) => q.s === cur), 6), b = pickFresh(mine.filter((q) => q.s !== cur), 10 - a.length); return shuffle(a.concat(b.length ? b : pickFresh(mine.filter((q) => q.s === cur && !a.includes(q)), 10 - a.length))); };
    const errs = QUESTIONS.filter((q) => st.qzErr[q.id]);
    const totalStars = SECTIONS.reduce((a, s) => a + (st.qz[s.id] ? stars(st.qz[s.id].b, st.qz[s.id].n) : 0), 0);
    const best = st.qz.chrono ? st.qz.chrono.b : 0;
    const mode = (cls, icon, title, text, meta, fn, disabled) => h("button", { class: "qz-mode " + cls, type: "button", disabled: !!disabled, onclick: fn },
      h("span", { class: "qz-mode-ic", html: icon }), h("b", { text: title }), h("span", { class: "muted", text: text }), meta ? h("em", { text: meta }) : null);
    const modes = h("div", { class: "qz-modes" },
      mode("mix", IC.mix, "Quiz mélangé", "10 questions tirées dans les sections que tu as débloquées, surtout ta section en cours (" + whereLabel() + "). Les questions déjà vues reviennent moins souvent.", plural(mine.length, "question") + " disponible" + (mine.length > 1 ? "s" : ""), () => play(wrap, "mix", mixPick(), mixPick), mine.length < 2),
      mode("chrono", IC.bolt, "Contre-la-montre", "60 secondes pour enchaîner un maximum de bonnes réponses. Une erreur coûte 5 secondes.", best ? "Record : " + best : "Pas encore de record", () => play(wrap, "chrono", pickFresh(mine, mine.length), () => pickFresh(mine, mine.length)), mine.length < 2),
      mode("errs", IC.target, "Mes erreurs", "Les questions ratées reviennent jusqu'à ce que tu les réussisses.", errs.length ? plural(errs.length, "question") + " à revoir" : "Aucune erreur à revoir", () => play(wrap, "errs", shuffle(errs)), !errs.length));
    const grid = h("div", { class: "qz-secs" }, SECTIONS.filter((s) => REV[s.id] && REV[s.id].quiz).map((s) => {
      const r = st.qz[s.id], all = QUESTIONS.filter((q) => q.s === s), avail = unlocked(s) ? all : [], ok = avail.length > 0, partial = false, k = r ? stars(r.b, r.n) : 0;
      const b = h("button", { class: "qz-sec" + (ok ? "" : " locked") + (k === 3 ? " perfect" : ""), type: "button", "aria-label": "Quiz de la section " + s.n + " : " + s.title + (ok ? "" : " (verrouillée)") },
        h("span", { class: "qz-n", html: ok ? String(s.n) : IC.lock }),
        h("span", { class: "qz-t" }, h("b", { text: s.title.replace(/\s*\([^)]*\)$/, "") }), h("small", { class: "muted", text: ok && !r ? all.length + " questions · 10 par partie" : partial ? avail.length + " question" + (avail.length > 1 ? "s" : "") + " sur " + all.length + " débloquée" + (avail.length > 1 ? "s" : "") : r ? "Meilleur score : " + r.b + "/" + r.n : ok ? "Pas encore joué" : unlocked(s) ? "Avance un peu dans la section" : "Section verrouillée" })),
        h("span", { html: starHTML(k) }));
      b.addEventListener("click", () => ok ? play(wrap, s.id, pickFresh(avail, 10), () => pickFresh(avail, 10)) : toast(unlocked(s) ? "Réussis le premier défi de cette section pour débloquer ses questions." : "Termine d'abord la section " + (s.n - 1) + " pour débloquer ce quiz."));
      return b;
    }));
    if (errs.length) wrap.append(h("p", { class: "qz-hint muted", html: "Le chiffre <b>" + errs.length + "</b> sur l'onglet Quiz, ce sont tes questions ratées : elles t'attendent dans <b>« Mes erreurs »</b>. Réussis-les pour le faire baisser." }));
    wrap.append(modes, h("div", { class: "panel qz-secs-panel" },
      h("div", { class: "row" }, h("div", null, h("div", { class: "eyebrow", text: "Un quiz par section" }), h("h3", { text: "Gagne les 3 étoiles de chaque section" })), h("div", { class: "spacer" }),
        h("span", { class: "qz-total", html: IC.star + "<b>" + totalStars + "</b> / " + SECTIONS.filter((s) => REV[s.id]).length * 3 })), grid));
    return wrap;
  }

  function play(wrap, key, questions, draw) {
    if (!questions.length) return;
    const chrono = key === "chrono", isSec = /^s\d+$/.test(key);
    const st = store();
    let i = 0, score = 0, combo = 0, bestCombo = 0, answered = false, left = CHRONO_S, timer = null, done = false;
    const wrong = [];
    const dots = h("div", { class: "qz-dots" }, chrono ? null : questions.map(() => h("i")));
    const tbar = chrono ? h("div", { class: "qz-time" }, h("i")) : null;
    const comboEl = h("span", { class: "qz-combo", "aria-live": "polite" });
    const scoreEl = h("span", { class: "qz-score" });
    const card = h("div", { class: "panel qz-card" });
    const quit = h("button", { class: "linkbtn", type: "button", text: "Arrêter", onclick: () => end(true) });
    const title = chrono ? "Contre-la-montre" : key === "mix" ? "Quiz mélangé" : key === "errs" ? "Mes erreurs" : "Section " + questions[0].s.n + " · " + questions[0].s.title;
    const box = h("div", { class: "qz-play" + (chrono ? " is-chrono" : "") },
      h("div", { class: "row qz-top" }, h("span", { class: "eyebrow", text: title }), h("div", { class: "spacer" }), comboEl, scoreEl, quit), dots, tbar, card);
    wrap.replaceChildren(box);
    wrap.scrollIntoView({ block: "start", behavior: REDUCED() ? "auto" : "smooth" });
    function paintScore() { scoreEl.innerHTML = chrono ? "<b>" + score + "</b> pts · " + Math.ceil(left) + " s" : "<b>" + score + "</b> / " + questions.length; comboEl.textContent = combo >= 3 ? "Série ×" + combo : ""; comboEl.classList.toggle("hot", combo >= 3); }
    function show() {
      answered = false;
      const q = questions[i % questions.length];
      marquerVue(q.id);
      const order = shuffle(q.c.map((_, k) => k));
      const letters = "ABCD";
      const choices = h("div", { class: "qz-choices", role: "group", "aria-label": "Réponses" }, order.map((k, j) =>
        h("button", { class: "qz-choice", type: "button", "data-k": k, onclick: () => pick(k) }, h("kbd", { text: letters[j] }), h("span", { html: md(q.c[k]) }))));
      card.replaceChildren(
        h("div", { class: "qz-meta" }, h("span", { class: "fc-chip", text: "Section " + q.s.n }), chrono ? null : h("span", { class: "muted", text: "Question " + (i + 1) + " sur " + questions.length })),
        h("div", { class: "qz-q", html: md(q.q) }), choices, h("div", { class: "qz-explain", "aria-live": "polite" }));
      card.classList.remove("in"); void card.offsetWidth; card.classList.add("in");
      if (!chrono) [...dots.children].forEach((d, k) => d.classList.toggle("cur", k === i));
      paintScore();
      const first = choices.querySelector("button"); if (first && !("ontouchstart" in window)) first.focus({ preventScroll: true });
    }
    function pick(k) {
      if (answered || done) return; answered = true;
      const q = questions[i % questions.length], ok = k === q.a;
      card.querySelectorAll(".qz-choice").forEach((b) => { b.disabled = true; const bk = +b.dataset.k; if (bk === q.a) b.classList.add("right"); else if (bk === k) b.classList.add("wrong"); });
      if (ok) { score++; combo++; bestCombo = Math.max(bestCombo, combo); if (st.qzErr[q.id] && key === "errs") delete st.qzErr[q.id]; }
      else { combo = 0; wrong.push({ q, k }); st.qzErr[q.id] = 1; if (chrono) { left = Math.max(0, left - 5); card.classList.add("shake"); } }
      Sfx.play(ok ? (combo >= 3 && combo % 3 === 0 ? "combo" : "good") : "bad");
      if (!chrono) { const d = dots.children[i]; if (d) d.classList.add(ok ? "ok" : "ko"); }
      paintScore();
      if (chrono) { setTimeout(() => { card.classList.remove("shake"); if (!done) { i++; show(); } }, ok ? 380 : 700); return; }
      const ex = card.querySelector(".qz-explain");
      ex.className = "qz-explain show " + (ok ? "ok" : "ko");
      ex.replaceChildren(h("b", { text: ok ? (combo >= 3 ? "Excellent, " + combo + " d'affilée !" : "Bonne réponse !") : "Pas tout à fait." }), h("div", { html: md(q.e) }),
        h("button", { class: "btn primary qz-next", type: "button", html: (i + 1 < questions.length ? "Question suivante" : "Voir mon score") + " <kbd>Entrée</kbd>", onclick: next }));
      ex.querySelector(".qz-next").focus({ preventScroll: true });
    }
    function next() { if (!answered) return; i++; if (i >= questions.length) end(); else show(); }
    function onKey(e) {
      if (!box.isConnected) { document.removeEventListener("keydown", onKey); return; }
      if (e.target.closest("input, textarea, select")) return;
      const map = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 }, j = map[e.key.toLowerCase()];
      if (j != null && !answered) { const b = card.querySelectorAll(".qz-choice")[j]; if (b) { e.preventDefault(); b.click(); } }
      else if (e.key === "Enter" && answered && !chrono && !e.target.closest("button")) { e.preventDefault(); next(); }
    }
    document.addEventListener("keydown", onKey);
    if (chrono) {
      let last = performance.now();
      timer = setInterval(() => {
        const now = performance.now(); left -= (now - last) / 1000; last = now;
        if (tbar) { tbar.firstChild.style.width = Math.max(0, (left / CHRONO_S) * 100) + "%"; tbar.classList.toggle("low", left < 10); }
        paintScore();
        if (left <= 0) end();
      }, 100);
    }
    PN.setCleanup(() => { clearInterval(timer); document.removeEventListener("keydown", onKey); PN.save(true); });
    function end(stopped) {
      if (done) return; done = true; clearInterval(timer); document.removeEventListener("keydown", onKey);
      const n = chrono ? score + wrong.length : stopped ? i + (answered ? 1 : 0) : questions.length;
      let record = false;
      const fullSet = isSec && questions.length >= Math.min(10, QUESTIONS.filter((q) => q.s.id === key).length);
      if (isSec && !stopped && fullSet) { const r = st.qz[key]; if (!r || score > r.b) { st.qz[key] = { b: score, n: questions.length, t: Date.now() }; record = !!r || score > 0; } }
      if (chrono) { const r = st.qz.chrono; if (!r || score > r.b) { st.qz.chrono = { b: score, t: Date.now() }; record = score > 0; } }
      if (n) activity();
      PN.save(true);
      const rate = n ? Math.round((score / n) * 100) : 0;
      const k = isSec && !stopped && fullSet ? stars(score, questions.length) : 0;
      if (!stopped && (rate === 100 || record) && n >= 3) { confetti(rate === 100 ? 2 : 1); Sfx.play(rate === 100 ? "unlock" : "level"); }
      const msg = chrono ? (record ? "Nouveau record !" : score >= 10 ? "Quelle rapidité !" : "Bien joué !") : rate === 100 ? "Parfait, sans aucune erreur !" : rate >= 80 ? "Très bien, presque parfait !" : rate >= 60 ? "Pas mal : encore un petit effort." : "Revois la leçon, puis retente ta chance.";
      const recap = wrong.length ? h("div", { class: "qz-recap" }, h("h3", { text: "À retenir" }), wrong.map(({ q, k: kk }) => h("div", { class: "qz-recap-item" },
        h("div", { class: "qz-q small", html: md(q.q) }),
        h("div", { class: "qz-recap-ans" }, h("span", { class: "ko", html: IC.x + md(q.c[kk]) }), h("span", { class: "ok", html: IC.check + md(q.c[q.a]) })),
        h("p", { class: "muted", html: md(q.e) }),
        h("a", { href: "#section-" + q.s.id, class: "fc-link", text: "Revoir la section " + q.s.n })))) : null;
      wrap.replaceChildren(h("div", { class: "panel at-done" },
        h("div", { class: "at-ring big" + (chrono ? " chrono" : ""), style: "--p:" + (chrono ? Math.min(100, score * 5) : rate) }, h("b", { text: chrono ? String(score) : score + "/" + n }), h("span", { text: chrono ? "bonnes réponses" : rate + " %" })),
        h("div", null,
          h("div", { class: "eyebrow", text: stopped ? "Quiz interrompu" : title }),
          h("h2", { text: msg }),
          k ? h("div", { html: starHTML(k) }) : null,
          h("p", { class: "muted", text: (bestCombo >= 3 ? "Meilleure série : " + bestCombo + " d'affilée. " : "") + (wrong.length ? plural(wrong.length, "question") + " ajoutée" + (wrong.length > 1 ? "s" : "") + " à « Mes erreurs »." : stopped ? "" : "Aucune erreur.") }),
          h("div", { class: "row at-actions" },
            h("button", { class: "btn primary", type: "button", html: IC.repeat + " Rejouer", onclick: () => play(wrap, key, key === "errs" ? shuffle(QUESTIONS.filter((q) => st.qzErr[q.id])) : draw ? draw() : shuffle(questions), draw), disabled: key === "errs" && !Object.keys(st.qzErr).length }),
            h("button", { class: "btn", type: "button", text: "Tous les quiz", onclick: () => PN.route() }),
            h("a", { class: "btn", href: "#cartes", html: IC.cartes + " Réviser les cartes" })))), ...(recap ? [recap] : []));
    }
    show();
  }
  }
})();
