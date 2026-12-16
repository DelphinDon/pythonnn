/* Pythonnn — version pro 3 (16 décembre 2026) : la mise en page des maquettes validées
   (https://claude.ai/artifact/29b3z67tw91Rm2wxC5ncCC) appliquée à tout le site.
   Chargé en DERNIER, avec css/pro3.css. Ce fichier ne change aucune fonction du site :
   il réorganise les pages déjà construites par app.js (mêmes boutons, mêmes événements),
   et ajoute le fond des maquettes, l'accueil « hero », la carte d'en-tête des sections,
   la page d'exercice en blocs numérotés, le sommaire des Paramètres et le pied de page complet. */
(function () {
  "use strict";
  if (window.PRO3) return;
  window.PRO3 = true;
  const root = document.documentElement;
  root.classList.add("pro3");
  const lang = () => (window.I18N && I18N.lang) || "fr";
  const L = (fr, en, de) => (lang() === "en" ? en || fr : lang() === "de" ? de || fr : fr);
  const esc = (t) => String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const mk = (tag, attrs, ...kids) => {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k]; if (v == null || v === false) continue;
      if (k === "html") e.innerHTML = v; else if (k === "text") e.textContent = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? "" : v);
    }
    kids.flat().forEach((c) => c != null && c !== false && e.append(c));
    return e;
  };
  const ICON = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8l4 4-4 4"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.5 2-5 1 1 1.5 2 2 2 0-2.5 0-4.5 1-7z"/></svg>',
  };

  /* ---------- 1. fond des maquettes : grille, deux halos, ruban fin (le code qui défile vient de pro2.js) ---------- */
  function fond() {
    if (document.getElementById("p3-fond")) return;
    const f = mk("div", { id: "p3-fond", "aria-hidden": "true", html:
      '<div class="p3-grille"></div>' +
      '<svg class="p3-ruban" viewBox="0 0 1600 400" preserveAspectRatio="none"><defs>' +
      '<linearGradient id="p3rbB" x1="0" x2="1"><stop offset="0" stop-color="#5b8def" stop-opacity="0"/><stop offset=".5" stop-color="#8fb3f7" stop-opacity=".7"/><stop offset="1" stop-color="#5b8def" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="p3rbJ" x1="0" x2="1"><stop offset="0" stop-color="#e9b949" stop-opacity="0"/><stop offset=".5" stop-color="#f2cb6b" stop-opacity=".5"/><stop offset="1" stop-color="#e9b949" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="M0 220 C300 120 520 300 800 200 S1300 110 1600 190" fill="none" stroke="url(#p3rbB)" stroke-width="1.5" vector-effect="non-scaling-stroke"/>' +
      '<path d="M0 250 C320 170 560 320 820 230 S1320 150 1600 230" fill="none" stroke="url(#p3rbJ)" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>' });
    document.body.prepend(f);
  }

  /* ---------- 2. pied de page complet, comme la maquette ---------- */
  function pied() {
    const foot = document.querySelector("footer.foot");
    if (!foot || foot.dataset.p3) return;
    foot.dataset.p3 = "1";
    const pdf = lang() === "en" ? "livre/Mastering-Python.pdf" : lang() === "de" ? "livre/Python-meistern.pdf" : "livre/Maitriser-Python.pdf";
    const col = (titre, liens) => mk("div", { class: "p3-pied-col" }, mk("div", { class: "p3-pied-t", text: titre }), liens.map(([t, href, extra]) => mk("a", Object.assign({ href, text: t }, extra || {}))));
    const nouveautes = (e) => { const b = document.querySelector(".pro-ib[aria-haspopup]"); if (b) { e.preventDefault(); window.scrollTo(0, 0); b.click(); } };
    foot.replaceChildren(
      mk("div", { class: "p3-pied" },
        mk("div", { class: "p3-pied-marque" },
          mk("a", { class: "p3-pied-nom p4-pied-logo", href: "#accueil", "aria-label": "Pythonnn", html: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#151b27"/><rect x=".5" y=".5" width="31" height="31" rx="7.5" fill="none" stroke="#2a3345"/><path d="M8.5 23.5V14a5.5 5.5 0 0 1 5.5-5.5h6.5" stroke="#5b8def" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M23.5 8.5V18a5.5 5.5 0 0 1-5.5 5.5h-6.5" stroke="#e9b949" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg><span>Pythonnn</span>' }),
          mk("p", { text: L("Apprendre Python en construisant, du premier programme au portfolio en ligne.", "Learn Python by building, from your first program to an online portfolio.", "Python lernen, indem man baut: vom ersten Programm bis zum Online-Portfolio.") }),
          mk("p", { class: "p3-pied-note", text: L("Ton code tourne dans ton navigateur. Tes progrès restent sur ton appareil, ou dans ton compte si tu en crées un.", "Your code runs in your browser. Your progress stays on your device, or in your account if you create one.", "Dein Code läuft im Browser. Dein Fortschritt bleibt auf deinem Gerät oder in deinem Konto, wenn du eines anlegst.") })),
        col(L("Apprendre", "Learn", "Lernen"), [["Parcours", "#parcours"], ["Python Express", "#apprendre"], [L("Écoute", "Listen", "Hören"), "#podcast"], [L("Le livre (PDF)", "The book (PDF)", "Das Buch (PDF)"), pdf, { target: "_blank", rel: "noopener" }]]),
        col("Pythonnn", [[L("À propos", "About", "Über"), "#apropos"], ["FAQ", "#apropos"], [L("Nouveautés", "What's new", "Neuigkeiten"), "#accueil", { onclick: nouveautes }], [L("Paramètres", "Settings", "Einstellungen"), "#parametres"]]),
        col(L("Légal", "Legal", "Rechtliches"), [[L("Mentions légales", "Legal notice", "Impressum"), "#mentions"], [L("Confidentialité", "Privacy", "Datenschutz"), "#mentions"]])),
      mk("div", { class: "p3-pied-bas" }, mk("span", { text: "© 2026 Pythonnn · " + L("projet éducatif personnel", "personal educational project", "persönliches Bildungsprojekt") }), mk("span", { class: "p4-pied-tech", text: "Python 3.12 · " + L("dans ton navigateur", "in your browser", "im Browser") })),
      document.createComment(" Pythonnn · une création de DZ. Don'N "));
  }

  /* ---------- outils ---------- */
  const PN = () => window.PN || {};
  const doneCount = () => { const p = PN(); return p.S && p.BY_ID ? Object.keys(p.S.done).filter((k) => p.BY_ID[k]).length : 0; };
  const PARTIES = [
    { n: 1, nom: ["Les bases", "The basics", "Die Grundlagen"], texte: ["Variables, boucles, listes, dictionnaires, fonctions, fichiers et JSON.", "Variables, loops, lists, dictionaries, functions, files and JSON.", "Variablen, Schleifen, Listen, Dictionaries, Funktionen, Dateien und JSON."] },
    { n: 2, nom: ["Le niveau intermédiaire", "Intermediate level", "Mittelstufe"], texte: ["Code « pythonique », modules et venv, tests et débogage, bibliothèque standard.", "Pythonic code, modules and venv, testing and debugging, the standard library.", "Pythonischer Code, Module und venv, Tests und Debugging, Standardbibliothek."] },
    { n: 3, nom: ["POO et Python avancé", "OOP and advanced Python", "OOP und fortgeschrittenes Python"], texte: ["Classes, héritage, dataclasses, générateurs, décorateurs, bases de données et API.", "Classes, inheritance, dataclasses, generators, decorators, databases and APIs.", "Klassen, Vererbung, Dataclasses, Generatoren, Dekoratoren, Datenbanken und APIs."] },
    { n: 4, nom: ["Les projets professionnels", "Professional projects", "Professionelle Projekte"], texte: ["Git, données publiques, jeu avec IA, bot Discord, API REST, Flask, fraude…", "Git, open data, a game with AI, a Discord bot, REST API, Flask, fraud…", "Git, offene Daten, Spiel mit KI, Discord-Bot, REST-API, Flask, Betrug…"] },
    { n: 5, nom: ["Mise en ligne et portfolio", "Going live and portfolio", "Veröffentlichung und Portfolio"], texte: ["Ton générateur de portfolio, publié sur GitHub Pages.", "Your portfolio generator, published on GitHub Pages.", "Dein Portfolio-Generator, veröffentlicht auf GitHub Pages."] },
  ];
  const pick = (a) => (lang() === "en" ? a[1] : lang() === "de" ? a[2] : a[0]);
  const plage = (secs) => {
    if (!secs.length) return "";
    const a = secs[0].n, b = secs[secs.length - 1].n;
    if (secs[0].phase >= 4) { const pa = a - 15, pb = b - 15; return (pa === pb ? L("Projet ", "Project ", "Projekt ") + pa : L("Projets ", "Projects ", "Projekte ") + pa + "-" + pb); }
    return "Sections " + a + "-" + b;
  };

  /* pro-v4 : l'annonce « Nouveau » vient du centre des mises à jour (js/data/maj.js). Elle ne s'affiche que s'il reste
     une nouveauté non lue ; un clic dessus, la croix ou l'ouverture de la cloche la marquent comme lue : elle ne revient plus. */
  function annonce() {
    const M = window.PRO_MAJ; if (!M) return null;
    const m = M.unread().find((x) => x.bandeau); if (!m) return null;
    const pk = (o) => (window.I18N && I18N.pick ? I18N.pick(o) : (o && o.fr) || "");
    let box = null;
    const vu = () => { M.markAll(); };
    const href = m.livre ? "livre/Maitriser-Python.pdf" : (m.lien || "#accueil");
    const a = mk("a", { class: "p3-annonce", href, "data-noi18n": "", target: m.livre ? "_blank" : null, rel: m.livre ? "noopener" : null,
      html: '<span class="p3-tag">' + esc(L("Nouveau", "New", "Neu")) + '</span><span class="p4-txt">' + esc(pk(m.titre)) + "</span>",
      onclick: (e) => { if (!m.livre && !m.lien) { e.preventDefault(); setTimeout(() => M.open(), 30); } vu(); } });
    box = mk("div", { class: "p4-annonce" }, a, mk("button", { class: "p4-annonce-x", type: "button", "data-noi18n": "", "aria-label": L("Masquer l'annonce", "Dismiss", "Ausblenden"), title: L("Masquer l'annonce", "Dismiss", "Ausblenden"),
      html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>', onclick: vu }));
    return box;
  }

  /* ---------- 3. accueil : hero, chiffres, « Le parcours » ---------- */
  function accueil(view) {
    const p = PN(); if (!p.SECTIONS || view.querySelector(".p3-hero")) return;
    const old = view.querySelector(":scope > .hero"); if (!old) return;
    const hello = old.querySelector(".hello"), cont = old.querySelector(".continue");
    const go = cont && cont.querySelector("a.btn.go");
    const nxId = go && (go.getAttribute("href") || "").replace(/^#defi-/, "");
    const nx = nxId && p.BY_ID ? p.BY_ID[nxId] : null;
    const lv = p.level ? p.level() : { n: 1, title: "" };
    const nb = doneCount(), x = p.xp ? p.xp() : 0, fl = p.flameState ? p.flameState() : { n: 0 };
    const secsOk = p.SECTIONS.filter((s) => p.sectionValid && p.sectionValid(s)).length;

    // colonne gauche
    const eyebrow = hello && hello.querySelector(".eyebrow");
    const h1 = hello && hello.querySelector("h1");
    const sub = hello && hello.querySelector(".hi-sub, p");
    const neuf = nb === 0;
    const titre = neuf
      ? mk("h1", { class: "p3-h1", html: L("Apprends Python<br>comme un <span class=\"p3-accent\">professionnel</span>.", "Learn Python<br>like a <span class=\"p3-accent\">professional</span>.", "Lerne Python<br>wie ein <span class=\"p3-accent\">Profi</span>.") })
      : (h1 ? (h1.classList.add("p3-h1"), h1) : null);
    const gauche = mk("div", { class: "p3-hero-g" },
      annonce(),
      neuf ? null : eyebrow,
      titre,
      neuf ? mk("p", { class: "p3-lead", text: L("Un parcours complet en français, du premier programme au portfolio en ligne. Tu écris du vrai code dans le navigateur, il est vérifié par des tests, et ton travail part sur ton GitHub.", "A complete path, from your first program to an online portfolio. You write real code in the browser, tests check it, and your work goes to your GitHub.", "Ein vollständiger Weg vom ersten Programm bis zum Online-Portfolio. Du schreibst echten Code im Browser, Tests prüfen ihn, und deine Arbeit landet auf deinem GitHub.") }) : (sub ? (sub.classList.add("p3-lead"), sub) : null),
      mk("div", { class: "p3-cta" },
        nx ? mk("a", { class: "btn go p3-btn-l", href: "#defi-" + nx.id, html: esc(neuf ? L("Commencer", "Start", "Starten") : L("Continuer", "Continue", "Weiter")) + ICON.arrow }) : mk("a", { class: "btn go p3-btn-l", href: "#parcours", html: esc(L("Voir le parcours", "See the path", "Lernpfad ansehen")) + ICON.arrow }),
        mk("a", { class: "btn p3-btn-l", href: nx ? "#section-" + nx.section.id : "#journal", text: nx ? L("Revoir la leçon", "Review the lesson", "Lektion ansehen") : L("Mon journal", "My journal", "Mein Journal") })),
      nx ? mk("div", { class: "p3-petit", text: L("Prochaine étape", "Next step", "Nächster Schritt") + " · " + nx.title + " · Section " + nx.section.n }) : null);

    // colonne droite : la fenêtre d'éditeur avec le vrai code de départ du prochain défi
    let code = "", fichier = "frequences.py";
    if (nx) {
      const X = (window.EXTRA || {})[nx.id] || {};
      code = (p.S.code && p.S.code[nx.id]) || X.starter || nx.starter || "";
      fichier = X.file || (nx.id + ".py");
    }
    if (!code.trim()) code = 'def frequences(texte):\n    compte = {}\n    for c in texte.lower():\n        if c.isalpha():\n            compte[c] = compte.get(c, 0) + 1\n    return sorted(compte.items())\n\n# frequences("Abba !") -> [("a", 2), ("b", 2)]';
    const lignes = code.replace(/\n+$/, "").split("\n").slice(0, 10);
    const hl = p.highlight ? p.highlight(lignes.join("\n")).split("\n") : lignes.map(esc);
    const xpv = nx && p.ALL ? (cont.querySelector(".pill.dif") || {}).title || "" : "";
    const pts = (xpv.match(/(\d+)\s*XP/) || [])[1];
    const droite = mk("div", { class: "p3-ide" },
      mk("div", { class: "p3-ide-top", html: '<span class="p3-ide-dots"><i></i><i></i><i></i></span><span class="p3-ide-file">' + esc(fichier) + '</span><span class="p3-ide-v">Python 3.12</span>' }),
      mk("pre", { class: "p3-ide-code", "aria-label": L("Code de départ du prochain exercice", "Starter code of the next exercise", "Startcode der nächsten Übung"), html: hl.map((l, i) => '<span class="p3-ln">' + (i + 1) + "</span>" + (l || " ")).join("\n") }),
      mk("div", { class: "p3-ide-term", html: '<div class="p3-cmd">$ pythonnn verifier</div><div class="p3-ok">' +
        esc(nx ? (nx.title + (pts ? " · +" + pts + " XP" : "")) : L("✓ 3 tests sur 3 réussis · +20 XP", "✓ 3 of 3 tests passed · +20 XP", "✓ 3 von 3 Tests bestanden · +20 XP")) + '<span class="p3-curseur">▍</span></div>' }));
    if (nx) droite.addEventListener("click", (e) => { if (!e.target.closest("a")) location.hash = "#defi-" + nx.id; });
    if (nx) { droite.style.cursor = "pointer"; droite.title = L("Ouvrir l'exercice", "Open the exercise", "Übung öffnen"); }

    const hero = mk("section", { class: "p3-hero" }, gauche, droite);

    // bande de chiffres
    const chiffre = (n, t, href) => mk(href ? "a" : "div", { class: "p3-chiffre", href }, mk("b", { text: n }), mk("span", { text: t }));
    const bande = mk("section", { class: "p3-chiffres", "aria-label": L("Ta progression en chiffres", "Your progress in numbers", "Dein Fortschritt in Zahlen") },
      chiffre(String(fl.n || 0), L("jours de série", "day streak", "Tage in Folge")),
      chiffre(String(x), "XP"),
      chiffre(nb + " / " + (p.ALL ? p.ALL.length : 0), L("défis réussis", "challenges passed", "Aufgaben gelöst")),
      chiffre(secsOk + " / " + p.SECTIONS.length, L("sections validées", "sections completed", "Abschnitte abgeschlossen")),
      chiffre(L("Niveau ", "Level ", "Stufe ") + lv.n, lv.title || "", "#badges"));

    // niveau + badges : gardés tels quels (barre d'XP, lien vers les badges)
    const level = hello && hello.querySelector(".level");
    const niveau = level ? mk("section", { class: "panel p3-niveau" }, level) : null;

    // le parcours en cinq parties
    const parcours = mk("section", { class: "p3-bloc" },
      mk("div", { class: "p3-sur", text: L("Le parcours", "The path", "Der Lernpfad") }),
      mk("h2", { class: "p3-h2", text: L("Cinq parties, dans l'ordre du livre", "Five parts, in the order of the book", "Fünf Teile, in der Reihenfolge des Buchs") }),
      mk("p", { class: "p3-txt", text: L("Chaque section suit un chapitre page pour page. La suivante s'ouvre quand la précédente est validée.", "Each section follows a chapter page by page. The next one opens when the previous one is completed.", "Jeder Abschnitt folgt einem Kapitel Seite für Seite. Der nächste öffnet sich, wenn der vorherige abgeschlossen ist.") }),
      mk("div", { class: "p3-parties" }, PARTIES.map((pa) => {
        const secs = p.SECTIONS.filter((s) => s.phase === pa.n);
        const cs = p.ALL.filter((c) => c.section.phase === pa.n), d = cs.filter((c) => p.isDone(c.id)).length;
        const pc = cs.length ? Math.round(d / cs.length * 100) : 0;
        return mk("a", { class: "p3-partie", href: "#parcours" },
          mk("div", { class: "p3-partie-h", html: "<span>" + esc(L("PARTIE ", "PART ", "TEIL ") + pa.n) + "</span><span>" + esc(plage(secs)) + "</span>" }),
          mk("div", { class: "p3-partie-n", text: pick(pa.nom) }),
          mk("div", { class: "p3-partie-t", text: pick(pa.texte) }),
          mk("div", { class: "p3-partie-b", role: "progressbar", "aria-valuenow": String(pc), "aria-valuemin": "0", "aria-valuemax": "100", "aria-label": pick(pa.nom) + " : " + pc + " %", html: '<i style="width:' + pc + '%"></i>' }));
      })));

    // on remplace l'ancien bloc « hero » ; les anciennes « 5 phases » disparaissent (remplacées par « Le parcours »)
    old.replaceWith(hero);
    hero.after(bande);
    let ancre = bande;
    if (niveau) { ancre.after(niveau); ancre = niveau; }
    ancre.after(parcours);
    const phases = view.querySelector(".phases-mini"); if (phases && phases.parentElement && phases.parentElement !== view) phases.parentElement.remove();
  }

  /* ---------- 4. page de section : carte d'en-tête, sommaire, « Pratique de la section » ---------- */
  function section(view, sid) {
    const p = PN(); if (!p.SECTIONS || view.querySelector(".p3-sec-card")) return;
    const s = p.SECTIONS.find((x) => x.id === sid); if (!s) return;
    const head = view.querySelector(":scope > .sec-head"); if (!head) return;
    const [g, d] = head.children;
    const cs = s.challenges.map((c) => p.BY_ID[c.id] || c);
    const nb = cs.filter((c) => p.isDone(c.id)).length, pc = cs.length ? Math.round(nb / cs.length * 100) : 0;
    const chap = s.phase >= 4 ? L("PROJET ", "PROJECT ", "PROJEKT ") + (s.n - 15) + L(" DU LIVRE", " OF THE BOOK", " DES BUCHS") : L("CHAPITRE ", "CHAPTER ", "KAPITEL ") + s.n + L(" DU LIVRE", " OF THE BOOK", " DES BUCHS");
    const row = g && g.querySelector(".row"), h1 = g && g.querySelector("h1"), sub = g && g.querySelector("p");
    const actions = mk("div", { class: "p3-actions" });
    if (row) row.querySelectorAll(".book-chip, .pod-chip").forEach((b) => { b.classList.add("p3-act"); actions.append(b); });
    if (s.phase <= 3 && s.n <= 15) actions.append(mk("a", { class: "book-chip p3-act", href: "#apprendre-" + s.n, html: ICON.bolt + "<span>Python Express</span>" }));
    const carte = mk("header", { class: "p3-sec-card" },
      mk("div", { class: "p3-sec-g" },
        mk("div", { class: "p3-sur", text: L("PARTIE ", "PART ", "TEIL ") + s.phase + " · SECTION " + s.n + " · " + chap }),
        h1, sub, actions),
      mk("div", { class: "p3-sec-d" },
        mk("div", { class: "p3-prog-l", html: "<span>" + esc(L("Progression", "Progress", "Fortschritt")) + "</span><strong>" + pc + " %</strong>" }),
        mk("div", { class: "p3-prog", role: "progressbar", "aria-valuenow": String(pc), "aria-valuemin": "0", "aria-valuemax": "100", "aria-label": L("Progression de la section", "Section progress", "Fortschritt des Abschnitts"), html: '<i style="width:' + pc + '%"></i>' }),
        mk("div", { class: "p3-prog-s", text: nb + " / " + cs.length + " " + L("défis réussis", "challenges passed", "Aufgaben gelöst") })));
    head.replaceWith(carte);
    if (row) row.remove();
    if (d) d.remove();

    const twos = [...view.querySelectorAll(":scope > .two")];
    const [t1, t2] = twos; if (!t1) return;
    const lesson = t1.querySelector(".lesson"), droite = t1.children[1];
    const list = droite && droite.querySelector(".chal-list");
    const regle = droite && droite.querySelector("p.muted");
    const chals = list ? [...list.querySelectorAll(".chal")] : [];
    const typeDe = (a) => { const pill = a.querySelector(".pill.exercice, .pill.mini, .pill.projet"); return pill ? (pill.classList.contains("mini") ? "mini" : pill.classList.contains("projet") ? "projet" : "exercice") : "exercice"; };
    const exos = chals.filter((a) => typeDe(a) !== "mini"), minis = chals.filter((a) => typeDe(a) === "mini");
    exos.forEach((a) => a.classList.add("p3-tuile"));
    minis.forEach((a) => a.classList.add("p3-ligne"));
    const minisOk = cs.filter((c) => c.type === "mini" && p.isDone(c.id)).length;
    const requis = cs.filter((c) => c.type === "mini").length; // tous les mini-projets sont exigés

    const pratique = mk("section", { class: "panel p3-pratique", id: "p3-pratique" },
      mk("div", { class: "p3-pratique-h" },
        mk("h2", { text: L("Pratique de la section", "Section practice", "Übungen des Abschnitts") }),
        regle ? mk("div", { class: "p3-regle", text: regle.textContent }) : (s.phase >= 4 ? mk("div", { class: "p3-regle", text: L("Les étapes du projet, dans l'ordre", "Project steps, in order", "Projektschritte der Reihe nach") }) : null)),
      exos.length ? mk("div", { class: "p3-tuiles " + (exos[0] && typeDe(exos[0]) === "projet" ? "p3-etapes" : "") }, exos) : null,
      minis.length ? mk("div", { class: "p3-minis", id: "p3-minis" },
        mk("div", { class: "p3-sur gris", text: L("MINI-PROJETS · ", "MINI-PROJECTS · ", "MINI-PROJEKTE · ") + minisOk + L(" SUR ", " OF ", " VON ") + requis + L(" RÉUSSIS", " PASSED", " GELÖST") }),
        minis) : null);

    // sommaire à gauche
    if (lesson) lesson.id = "p3-lecon";
    const ex = lesson && lesson.querySelectorAll(".eyebrow")[1]; const pre = lesson && lesson.querySelector("pre.code");
    if (ex && pre) { const w = mk("div", { class: "p3-exemple", id: "p3-exemple" }); ex.before(w); w.append(ex, pre); }
    if (t2) { t2.id = "p3-vscode"; t2.classList.add("p3-bas"); }
    const nxt = p.SECTIONS[p.SECTIONS.indexOf(s) + 1];
    const point = (etat) => '<span class="p3-pt ' + etat + '" aria-hidden="true"></span>';
    const exEtat = exos.length && exos.every((a) => a.classList.contains("done")) ? "ok" : exos.some((a) => a.classList.contains("done")) ? "mi" : "";
    const miEtat = minisOk >= requis && requis ? "ok" : minisOk ? "mi" : "";
    const lien = (href, txt, etat) => mk("a", { href: "#", "data-cible": href, html: point(etat || "") + "<span>" + esc(txt) + "</span>", onclick: (e) => { e.preventDefault(); const c = document.getElementById(href); if (c) c.scrollIntoView({ behavior: root.dataset.motion === "reduce" ? "auto" : "smooth", block: "start" }); } });
    const aside = mk("nav", { class: "p3-sommaire", "aria-label": L("Sommaire de la section", "Section contents", "Inhalt des Abschnitts") },
      mk("div", { class: "p3-sur gris", text: L("LA LEÇON", "THE LESSON", "DIE LEKTION") }),
      lesson ? lien("p3-lecon", L("L'essentiel à savoir", "Key points", "Das Wichtigste")) : null,
      ex && pre ? lien("p3-exemple", L("Exemple", "Example", "Beispiel")) : null,
      mk("div", { class: "p3-sur gris", text: L("LA PRATIQUE", "PRACTICE", "DIE PRAXIS") }),
      lien("p3-pratique", s.phase >= 4 ? L("Étapes du projet", "Project steps", "Projektschritte") : L("Exercices", "Exercises", "Übungen"), exEtat),
      minis.length ? lien("p3-minis", L("Mini-projets", "Mini-projects", "Mini-Projekte"), miEtat) : null,
      t2 ? lien("p3-vscode", L("VS Code, GitHub et notes", "VS Code, GitHub and notes", "VS Code, GitHub und Notizen")) : null);

    const article = mk("div", { class: "p3-article" }, lesson, pratique);
    if (t2) article.append(t2);
    if (nxt) {
      const ouvert = p.sectionUnlocked && p.sectionUnlocked(nxt);
      article.append(mk(ouvert ? "a" : "div", { class: "p3-suivante" + (ouvert ? " ouverte" : ""), href: ouvert ? "#section-" + nxt.id : null, html: (ouvert ? ICON.next : ICON.lock) +
        "<div><div class=\"p3-suiv-t\">" + esc(nxt.n + ". " + nxt.title) + "</div><div class=\"p3-suiv-s\">" + esc(ouvert ? L("Section suivante, ouverte.", "Next section, open.", "Nächster Abschnitt, offen.") : L("S'ouvre quand cette section est validée.", "Opens when this section is completed.", "Öffnet sich, wenn dieser Abschnitt abgeschlossen ist.")) + "</div></div>" }));
    }
    const corps = mk("div", { class: "p3-corps" }, aside, article);
    t1.replaceWith(corps);
  }

  /* ---------- 5. page d'exercice : titre en grand, blocs numérotés, tests sous l'éditeur ---------- */
  function exercice(view) {
    if (view.querySelector(".p3-ex-titre")) return;
    const layout = view.querySelector(":scope > .chal-layout"); if (!layout) return;
    const side = layout.querySelector(".chal-side"), editor = layout.querySelector(".editor-panel"); if (!side || !editor) return;
    const main = [...side.children].find((el) => el.classList.contains("panel") && el.querySelector(":scope > h1")); if (!main) return;
    const meta = main.querySelector(":scope > .row"), h1 = main.querySelector(":scope > h1");
    const crumbs = view.querySelector(":scope > .crumbs");
    // ligne du haut : fil d'Ariane + type / difficulté / XP à droite
    const top = mk("div", { class: "p3-ex-top" });
    if (crumbs) { crumbs.before(top); top.append(crumbs); } else view.prepend(top);
    if (meta) { meta.classList.add("p3-ex-meta"); meta.removeAttribute("style"); top.append(meta); }
    h1.removeAttribute("style"); h1.classList.add("p3-ex-titre");
    top.after(h1);
    // blocs numérotés
    let n = 0;
    const bloc = (titre, ...els) => { els = els.filter(Boolean); if (!els.length) return null; n++; return mk("div", { class: "panel p3-ex-bloc" }, mk("div", { class: "p3-ex-num", text: n + ". " + titre }), els); };
    const pre = main.querySelector(":scope > .prereq");
    const prompt = main.querySelector(":scope > .prompt");
    const req = main.querySelector(":scope > .required");
    const sample = main.querySelector(":scope > .sample-box");
    const rest = [...main.children].filter((el) => ![pre, prompt, req, sample].includes(el));
    if (pre) { const t = pre.querySelector(":scope > .eyebrow"); if (t) t.remove(); }
    if (sample) { const t = sample.querySelector(":scope > .eyebrow"); if (t) t.classList.add("p3-cache-sr"); }
    const blocs = [
      bloc(L("ÉNONCÉ", "TASK", "AUFGABE"), prompt, req),
      bloc(L("AVANT DE COMMENCER", "BEFORE YOU START", "BEVOR DU BEGINNST"), pre),
      bloc(L("RÉSULTAT ATTENDU EXACT", "EXACT EXPECTED OUTPUT", "GENAU ERWARTETE AUSGABE"), sample),
      bloc(L("INDICES", "HINTS", "TIPPS"), ...rest),
    ].filter(Boolean);
    rest.forEach((el) => el.style && (el.style.marginTop = ""));
    main.replaceWith(...blocs);
    // à droite : l'éditeur puis les résultats des tests (même zone « aria-live »)
    const results = [...side.children].find((el) => el.getAttribute && el.getAttribute("aria-live") === "polite");
    const droite = mk("div", { class: "p3-ex-droite" });
    editor.before(droite); droite.append(editor);
    if (results) { results.classList.add("p3-resultats"); droite.append(results); }
    const file = editor.querySelector(".editor-top .file");
    if (file && !editor.querySelector(".p3-ide-v")) file.after(mk("span", { class: "p3-ide-v", text: "Python 3.12 · " + L("dans ton navigateur", "in your browser", "im Browser") }));
  }

  /* ---------- 6. Paramètres : sommaire des rubriques à gauche ---------- */
  function parametres(view) {
    if (view.querySelector(".p3-rubriques")) return;
    const panels = [...view.querySelectorAll(":scope > .panel, :scope > div > .panel")].filter((pnl) => pnl.querySelector("h2"));
    if (panels.length < 3) return;
    const first = panels[0], conteneur = first.parentElement;
    const nav = mk("nav", { class: "p3-rubriques", "aria-label": L("Rubriques des paramètres", "Settings sections", "Bereiche der Einstellungen") });
    panels.forEach((pnl, i) => {
      const t = pnl.querySelector("h2"); pnl.id = pnl.id || "p3-rub-" + i;
      nav.append(mk("a", { href: "#", "data-cible": pnl.id, text: t.textContent.trim(), onclick: (e) => { e.preventDefault(); nav.querySelectorAll("a").forEach((a) => a.removeAttribute("aria-current")); e.currentTarget.setAttribute("aria-current", "true"); pnl.scrollIntoView({ behavior: root.dataset.motion === "reduce" ? "auto" : "smooth", block: "start" }); } }));
    });
    nav.firstChild.setAttribute("aria-current", "true");
    const col = mk("div", { class: "p3-reg-col" });
    first.before(nav); nav.after(col);
    panels.forEach((pnl) => col.append(pnl));
    const grid = mk("div", { class: "p3-reg" }); nav.before(grid); grid.append(nav, col);
  }

  /* ---------- routeur : après chaque page construite par app.js ---------- */
  function appliquer() {
    const app = document.getElementById("app"); if (!app) return;
    const view = app.firstElementChild; if (!view) return;
    const hash = location.hash.slice(1) || "accueil";
    root.dataset.p3page = hash.split("-")[0];
    try {
      if (hash === "accueil") accueil(view);
      else if (hash.startsWith("section-")) section(view, hash.slice(8));
      else if (hash.startsWith("defi-")) exercice(view);
      else if (hash === "parametres") parametres(view);
    } catch (e) { try { console.warn("pro3", e); } catch (x) {} }
  }
  function start() {
    fond(); pied();
    const app = document.getElementById("app");
    if (app) new MutationObserver(appliquer).observe(app, { childList: true });
    appliquer();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
