/* Pythonnn — collection de badges : un badge par niveau (11) et 6 exploits.
   Tout est calculé à partir de la progression existante (défis réussis, XP, flamme, leçons Express, défis
   entre joueurs) : quelqu'un qui avait déjà avancé retrouve ses badges dès sa prochaine visite.
   Badges déjà montrés : localStorage "pythonnn:badges" ({ id: date }). Page : #badges.
   Chargé AVANT app.js ; s'enregistre dans window.PN. Branché par outils/badges/patch_site.py. */
(function () {
  "use strict";
  const PN = (window.PN = window.PN || {});
  PN.hooks = Object.assign({ save: [], prefs: [], challenge: [], ready: [] }, PN.hooks || {});
  PN.views = PN.views || {};
  PN.hooks.ready.push(init);

  const KEY = "pythonnn:badges", KEY_DUEL = "pythonnn:badge-duel";
  const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  // comptes.js appelle ceci quand un défi entre joueurs se termine par une victoire
  PN.badgeDuelWon = () => { if (!ls.get(KEY_DUEL, null)) ls.set(KEY_DUEL, new Date().toISOString()); };

  /* ---------- dessin des badges (SVG, sans emoji) ---------- */
  const TIERS = [
    { id: "bronze", name: "Bronze", a: "#c98a5a", b: "#c98a5a", c: "#c98a5a", glow: "#c98a5a" },
    { id: "argent", name: "Argent", a: "#b7becb", b: "#b7becb", c: "#b7becb", glow: "#b7becb" },
    { id: "or", name: "Or", a: "#e9b949", b: "#e9b949", c: "#e9b949", glow: "#e9b949" },
    { id: "platine", name: "Platine", a: "#8fb3f7", b: "#8fb3f7", c: "#8fb3f7", glow: "#8fb3f7" },
    { id: "pythonnn", name: "Légendaire", a: "#5b8def", b: "#e9b949", c: "#e9b949", glow: "#5b8def" },
  ];
  const tierOfLevel = (n) => (n <= 3 ? 0 : n <= 6 ? 1 : n <= 9 ? 2 : n === 10 ? 3 : 4);
  const ICONS = {
    flag: '<path d="M46 80V40m0 2c9-5 17 5 28 0v20c-11 5-19-5-28 0"/>',
    flame: '<path d="M60 36c2 8 12 12 12 24a12 12 0 0 1-24 0c0-5 2.5-8 4.5-10.5 0 4.5 2.5 7 4.5 7 0-7-2-13 3-20.5z"/>',
    check: '<path d="M44 62l11 11 22-24"/>',
    book: '<path d="M40 44c7-3 13-3 20 2v34c-7-5-13-5-20-2zM80 44c-7-3-13-3-20 2v34c7-5 13-5 20-2z"/>',
    swords: '<path d="M44 44l30 30M76 44L46 74M68 78l10-10M42 68l10 10"/>',
    star: '<path d="M60 40l6 12 13 2-9.5 9.5 2.5 13L60 70l-12 6.5 2.5-13L41 54l13-2z"/>',
  };
  // pro-v4 (17/12/2026) : médaillon professionnel. Niveaux = rond, exploits = écusson hexagonal.
  // Gagné : disque teinté à la couleur du rang, anneau plein, reflet discret. À gagner : anneau en pointillés, gris, petit cadenas.
  let MID = 0;
  function forme(r, hex) {
    if (!hex) return { tag: "circle", attr: 'cx="60" cy="60" r="' + r + '"' };
    const pts = [];
    for (let i = 0; i < 6; i++) { const a = Math.PI / 180 * (60 * i - 90); pts.push((60 + r * Math.cos(a)).toFixed(1) + "," + (60 + r * Math.sin(a)).toFixed(1)); }
    return { tag: "polygon", attr: 'points="' + pts.join(" ") + '" stroke-linejoin="round"' };
  }
  function medal({ tier, shape, label, icon, sub, locked }) {
    const t = TIERS[tier], hex = shape === "hex", legend = tier === 4 && !locked, id = "bm" + ++MID;
    const col = locked ? "#5d6679" : t.c;
    const ext = forme(hex ? 58 : 55, hex), inn = forme(hex ? 47 : 45, hex);
    const center = icon
      ? '<g fill="none" stroke="' + col + '" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 ' + (sub ? -4 : 0) + ')">' + ICONS[icon] + "</g>"
      : '<text x="60" y="' + (sub ? 68 : 73) + '" text-anchor="middle" font-family="Inter Tight, Inter, system-ui, sans-serif" font-weight="600" font-size="' + (label.length > 1 ? 34 : 40) + '" letter-spacing="-1" fill="' + col + '">' + label + "</text>";
    const defs = locked ? "" : '<defs><radialGradient id="' + id + 'g" cx="50%" cy="28%" r="75%"><stop offset="0" stop-color="' + t.c + '" stop-opacity=".30"/><stop offset=".62" stop-color="' + t.c + '" stop-opacity=".06"/><stop offset="1" stop-color="#0b0f17" stop-opacity="0"/></radialGradient>' +
      (legend ? '<linearGradient id="' + id + 'l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b8def"/><stop offset="1" stop-color="#e9b949"/></linearGradient>' : "") + "</defs>";
    const ring = legend ? "url(#" + id + "l)" : col;
    return '<svg class="bdg-svg" viewBox="0 0 120 120" aria-hidden="true">' + defs +
      "<" + ext.tag + " " + ext.attr + ' fill="#0f141d"/>' +
      (locked ? "" : "<" + ext.tag + " " + ext.attr + ' fill="url(#' + id + 'g)"/>') +
      "<" + ext.tag + " " + ext.attr + ' fill="none" stroke="' + (locked ? "#2f3849" : ring) + '" stroke-width="' + (locked ? 2 : 3) + '"' + (locked ? ' stroke-dasharray="3 6" stroke-linecap="round"' : "") + "/>" +
      "<" + inn.tag + " " + inn.attr + ' fill="none" stroke="' + (locked ? "#252d3c" : col) + '" stroke-opacity="' + (locked ? 1 : 0.32) + '" stroke-width="1"/>' +
      (locked ? "" : '<path d="M24 44a40 40 0 0 1 72 0" fill="none" stroke="#fff" stroke-opacity=".10" stroke-width="2" stroke-linecap="round"/>') +
      center +
      (sub ? '<text x="60" y="' + (icon ? 88 : 88) + '" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-weight="600" font-size="10" letter-spacing="1.5" fill="' + col + '">' + sub + "</text>" : "") +
      (locked ? '<g transform="translate(60 101)"><circle r="11" fill="#10151f" stroke="#2f3849" stroke-width="1.5"/><rect x="-4.5" y="-1.5" width="9" height="7" rx="1.5" fill="#5d6679"/><path d="M-2.8 -1.5v-2.2a2.8 2.8 0 0 1 5.6 0v2.2" fill="none" stroke="#5d6679" stroke-width="1.6"/></g>' : "") +
      "</svg>";
  }

  function init() {
    const { h, toast, confetti, Sfx, SECTIONS, isDone } = PN;
    const REDUCED = () => document.documentElement.dataset.motion === "reduce";
    const S = () => PN.S;

    /* ---------- les badges ---------- */
    const TITLES = PN.LEVEL_TITLES || [];
    const LEVELS = TITLES.map((title, i) => {
      const n = i + 1, tier = tierOfLevel(n);
      return {
        id: "niv-" + n, group: "niveau", title: "Niveau " + n, name: title, tier,
        how: n === 1 ? "Offert dès ton arrivée sur Pythonnn." : n === TITLES.length ? "Termine tout le parcours : les " + PN.ALL.length + " défis." : "Atteins " + PN.LV_T[i].toLocaleString("fr-FR") + " XP.",
        svg: (lk) => medal({ tier, label: String(n), sub: n === TITLES.length ? "MAX" : "", locked: lk }),
        prog: () => { const x = PN.xp(); return [Math.min(x, PN.LV_T[i]), PN.LV_T[i]]; },
        ok: () => PN.level().n >= n,
      };
    });
    const doneCount = () => Object.keys(S().done || {}).filter((k) => PN.BY_ID[k]).length;
    function bestStreak() {
      let best = 0; const days = S().days || {};
      for (const k in days) if (PN.dayDone(k)) best = Math.max(best, PN.runEnding(k));
      return Math.max(best, PN.flameState().n || 0);
    }
    const nbLecons = () => Object.keys(window.LECONS || {}).length || 15;
    const lecLues = () => Object.keys(ls.get("pythonnn:lecons", {})).filter((n) => (window.LECONS || {})[n]).length;
    const EXPLOITS = [
      { id: "premier-defi", title: "Premier pas", name: "Ton premier défi réussi", tier: 0, icon: "flag", how: "Réussis ton premier défi.", prog: () => [Math.min(1, doneCount()), 1], ok: () => doneCount() >= 1 },
      { id: "flamme-7", title: "Semaine de feu", name: "7 jours de flamme d'affilée", tier: 1, icon: "flame", sub: "7 J", how: "Réussis au moins un défi par jour pendant 7 jours de suite.", prog: () => [Math.min(7, bestStreak()), 7], ok: () => bestStreak() >= 7 },
      { id: "flamme-30", title: "Flamme éternelle", name: "30 jours de flamme d'affilée", tier: 2, icon: "flame", sub: "30 J", how: "Garde ta flamme allumée 30 jours de suite.", prog: () => [Math.min(30, bestStreak()), 30], ok: () => bestStreak() >= 30 },
      { id: "section", title: "Section bouclée", name: "Une section terminée", tier: 1, icon: "check", how: "Réussis tous les défis d'une section.", prog: () => { const s = SECTIONS.find((x) => !x.challenges.every((c) => isDone(c.id))) || SECTIONS[0]; const n = s.challenges.filter((c) => isDone(c.id)).length; return SECTIONS.some((x) => x.challenges.every((c) => isDone(c.id))) ? [1, 1] : [n, s.challenges.length]; }, ok: () => SECTIONS.some((s) => s.challenges.every((c) => isDone(c.id))) },
      { id: "express", title: "Lecteur express", name: "Toutes les leçons Express lues", tier: 3, icon: "book", how: "Lis les " + nbLecons() + " leçons de Python Express jusqu'au bout.", prog: () => [lecLues(), nbLecons()], ok: () => lecLues() >= nbLecons() },
      { id: "duel", title: "Première victoire", name: "Ton premier défi entre joueurs gagné", tier: 2, icon: "swords", how: "Gagne un défi contre un autre joueur (onglet Défis, compte gratuit).", prog: () => [ls.get(KEY_DUEL, null) ? 1 : 0, 1], ok: () => !!ls.get(KEY_DUEL, null) },
    ].map((b) => Object.assign(b, { group: "exploit", svg: (lk) => medal({ tier: b.tier, shape: "hex", icon: b.icon, sub: b.sub, locked: lk }) }));
    const ALLB = LEVELS.concat(EXPLOITS);
    PN.badges = ALLB;

    const earned = () => ALLB.filter((b) => { try { return b.ok(); } catch (e) { return false; } });

    /* ---------- révélation animée ---------- */
    let checking = false;
    function check() {
      if (checking || !S()) return;
      const seen = ls.get(KEY, null), got = earned(), now = new Date().toISOString();
      if (seen === null) { // première visite depuis l'arrivée des badges : on range ce qui est déjà gagné, et on le montre une fois
        const m = {}; got.forEach((b) => (m[b.id] = now)); ls.set(KEY, m);
        const real = got.filter((b) => b.id !== "niv-1");
        if (real.length) later(() => revealMany(got));
        return;
      }
      const fresh = got.filter((b) => !seen[b.id]);
      if (!fresh.length) return;
      fresh.forEach((b) => (seen[b.id] = now)); ls.set(KEY, seen);
      later(() => (fresh.length === 1 ? reveal(fresh[0]) : revealMany(fresh)));
    }
    // attend que l'écran de réussite d'un défi (ou une autre fenêtre) soit fermé
    function later(fn, tries = 0) {
      checking = true;
      setTimeout(() => {
        if (document.querySelector(".overlay, .tour-spot, .tour-bubble") && tries < 120) return later(fn, tries + 1);
        checking = false; fn();
      }, tries ? 1000 : 1400);
    }
    function reveal(b) {
      Sfx && Sfx.play("unlock");
      if (!REDUCED()) confetti(2);
      PN.modal((close) => [
        h("div", { class: "bdg-reveal" },
          h("div", { class: "bdg-rays", "aria-hidden": "true" }),
          h("div", { class: "bdg-big t-" + TIERS[b.tier].id, html: b.svg() })),
        h("div", { class: "eyebrow", text: "Nouveau badge · " + TIERS[b.tier].name }),
        h("h2", { text: b.group === "niveau" ? b.title + " · " + b.name : b.title }),
        h("p", { class: "muted", text: b.group === "niveau" ? "Tu passes au niveau " + b.title.replace("Niveau ", "") + ". Ce badge rejoint ta collection." : b.name + ". Ce badge rejoint ta collection." }),
        h("div", { class: "row", style: "justify-content:center;gap:10px;flex-wrap:wrap" },
          h("a", { class: "btn", href: "#badges", text: "Voir ma collection", onclick: () => close() }),
          h("button", { class: "btn go primary", type: "button", text: "Continuer", onclick: () => close() })),
      ]);
    }
    function revealMany(list) {
      Sfx && Sfx.play("level");
      if (!REDUCED()) confetti(1);
      PN.modal((close) => [
        h("div", { class: "eyebrow", text: "Ta collection de badges" }),
        h("h2", { text: list.length + " badges gagnés" }),
        h("p", { class: "muted", text: "Pythonnn a maintenant des badges : un par niveau et d'autres pour tes exploits. Voici ceux que ta progression t'a déjà rapportés." }),
        h("div", { class: "bdg-many" }, list.map((b, i) => h("div", { class: "bdg-mini t-" + TIERS[b.tier].id, style: "--i:" + i, title: b.title, html: b.svg() }))),
        h("div", { class: "row", style: "justify-content:center;gap:10px;flex-wrap:wrap" },
          h("a", { class: "btn", href: "#badges", text: "Voir ma collection", onclick: () => close() }),
          h("button", { class: "btn go primary", type: "button", text: "Continuer", onclick: () => close() })),
      ]);
    }
    PN.hooks.save.push(() => setTimeout(check, 50));
    window.addEventListener("hashchange", () => setTimeout(check, 300));
    setTimeout(check, 1500);

    /* ---------- lien sur l'accueil (sous le niveau) ---------- */
    PN.badgesLink = () => {
      const got = earned(), last = got.slice().sort((a, b) => (ls.get(KEY, {})[b.id] || "").localeCompare(ls.get(KEY, {})[a.id] || "") || ALLB.indexOf(b) - ALLB.indexOf(a)).slice(0, 4);
      return h("a", { class: "bdg-link", href: "#badges", "aria-label": "Mes badges : " + got.length + " sur " + ALLB.length },
        h("span", { class: "bdg-link-row" }, last.map((b) => h("span", { class: "bdg-chip", html: b.svg() }))),
        h("span", { class: "bdg-link-t", text: "Mes badges · " + got.length + " / " + ALLB.length }),
        h("span", { class: "bdg-link-go", "aria-hidden": "true", text: "›" }));
    };

    /* ---------- page #badges (pro-v4, 17/12/2026 : cartes en ligne, rang, prochain badge, progression) ---------- */
    const lg = () => (window.I18N && I18N.lang) || "fr";
    const L3 = (fr, en, de) => (lg() === "en" ? en : lg() === "de" ? de : fr);
    const LOC = () => (lg() === "en" ? "en-GB" : lg() === "de" ? "de-DE" : "fr-FR");
    const RANG = [["Bronze", "Bronze", "Bronze"], ["Argent", "Silver", "Silber"], ["Or", "Gold", "Gold"], ["Platine", "Platinum", "Platin"], ["Légendaire", "Legendary", "Legendär"]];
    const rang = (b) => L3(...RANG[b.tier]);
    const COCHE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    function card(b, suivant) {
      const ok = b.ok(), seen = ls.get(KEY, {})[b.id];
      const [p, max] = b.prog ? b.prog() : [0, 1];
      return h("div", { class: "bdg-card t-" + TIERS[b.tier].id + (ok ? " ok" : " locked") + (suivant ? " p4-suivant" : ""), "aria-label": b.title + " · " + (ok ? L3("obtenu", "earned", "erhalten") : L3("à gagner", "to earn", "noch offen")) },
        h("div", { class: "bdg-art", html: b.svg(!ok) }),
        h("div", { class: "p4-bt" },
          h("span", { class: "p4-tier", "data-noi18n": "", text: rang(b) + (b.group === "niveau" ? "" : " · " + L3("exploit", "achievement", "Erfolg")) }),
          h("b", { text: b.title }),
          h("span", { class: "bdg-name", text: b.name }),
          ok ? h("span", { class: "bdg-when" }, h("i", { html: COCHE, style: "display:inline-flex" }), h("span", { text: seen ? "Gagné le " + new Date(seen).toLocaleDateString(LOC(), { day: "numeric", month: "long" }) : "Gagné" }))
            : [h("span", { class: "bdg-how muted", text: b.how }),
              max > 1 ? h("div", { class: "bar bdg-bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(max), "aria-valuenow": String(p) }, h("i", { style: "width:" + Math.round((p / max) * 100) + "%" })) : null,
              max > 1 ? h("span", { class: "bdg-p", text: p.toLocaleString(LOC()) + " / " + max.toLocaleString(LOC()) }) : null]));
    }
    function view() {
      const got = earned(), total = ALLB.length, pct = Math.round((got.length / total) * 100);
      const next = LEVELS.find((b) => !b.ok());
      const v = h("section", { class: "view badges" });
      let nextCard = null;
      if (next) {
        const [p, max] = next.prog(), dernier = next === LEVELS[LEVELS.length - 1];
        nextCard = h("div", { class: "p4-next" },
          h("div", { class: "bdg-art", html: next.svg(true) }),
          h("div", { class: "t" },
            h("div", { class: "k", "data-noi18n": "", text: L3("Prochain badge", "Next badge", "Nächstes Abzeichen") }),
            h("h3", { "data-noi18n": "", text: next.title.replace("Niveau", L3("Niveau", "Level", "Stufe")) + " · " + (window.I18N && I18N.t ? I18N.t(next.name) : next.name) }),
            h("p", { "data-noi18n": "", text: dernier ? L3("Termine tout le parcours pour l'obtenir.", "Finish the whole path to earn it.", "Schließe den ganzen Lernpfad ab, um es zu erhalten.")
              : L3("Encore " + Math.max(0, max - p).toLocaleString(LOC()) + " XP à gagner.", Math.max(0, max - p).toLocaleString(LOC()) + " XP to go.", "Noch " + Math.max(0, max - p).toLocaleString(LOC()) + " XP.") }),
            h("div", { class: "bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(max), "aria-valuenow": String(p) }, h("i", { style: "width:" + Math.round((p / max) * 100) + "%" }))));
      }
      const nbOk = (list) => list.filter((b) => b.ok()).length;
      v.append(
        h("div", { class: "bdg-head" },
          h("div", null,
            h("div", { class: "eyebrow", text: "Ta collection" }),
            h("h1", { text: "Mes badges" }),
            h("p", { class: "muted", "data-noi18n": "", text: L3("Chaque niveau atteint et chaque exploit te rapporte un badge. Ceux qui restent à gagner t'indiquent comment les obtenir.", "Every level you reach and every achievement earns you a badge. The ones still to earn tell you how to get them.", "Jede erreichte Stufe und jeder Erfolg bringt dir ein Abzeichen. Die noch offenen zeigen dir, wie du sie bekommst.") })),
          h("div", { class: "p4-bdg-sum", "data-noi18n": "" },
            h("div", { class: "n" }, h("b", { text: String(got.length) }), h("span", { text: "/ " + total + " badges" })),
            h("div", { class: "bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(total), "aria-valuenow": String(got.length) }, h("i", { style: "width:" + pct + "%" })),
            h("small", { text: pct + " % " + L3("de la collection", "of the collection", "der Sammlung") }))),
        nextCard,
        h("h2", { class: "bdg-h2" }, h("span", { text: "Badges de niveau" }), h("small", { "data-noi18n": "", text: nbOk(LEVELS) + " / " + LEVELS.length })),
        h("div", { class: "bdg-grid" }, LEVELS.map((b) => card(b, b === next))),
        h("h2", { class: "bdg-h2" }, h("span", { text: "Exploits" }), h("small", { "data-noi18n": "", text: nbOk(EXPLOITS) + " / " + EXPLOITS.length })),
        h("div", { class: "bdg-grid" }, EXPLOITS.map((b) => card(b, false))));
      return v;
    }
    PN.views.badges = () => ({ node: view(), view: "badges" });
  }
})();
