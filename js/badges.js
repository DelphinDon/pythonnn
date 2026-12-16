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
  // Médaillon sobre : disque sombre, anneau fin à la couleur du rang, chiffre ou icône au trait.
  function medal({ tier, shape, label, icon, sub }) {
    const t = TIERS[tier], col = t.c, legend = tier === 4;
    const center = icon
      ? '<g fill="none" stroke="' + col + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">' + ICONS[icon] + "</g>"
      : '<text x="60" y="' + (sub ? 70 : 74) + '" text-anchor="middle" font-family="Inter Tight, Inter, system-ui, sans-serif" font-weight="600" font-size="' + (label.length > 1 ? 34 : 40) + '" letter-spacing="-1" fill="' + col + '">' + label + "</text>";
    let ticks = "";
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, r1 = 49, r2 = i % 6 === 0 ? 45 : 47;
      ticks += '<line x1="' + (60 + r1 * Math.sin(a)).toFixed(1) + '" y1="' + (60 - r1 * Math.cos(a)).toFixed(1) + '" x2="' + (60 + r2 * Math.sin(a)).toFixed(1) + '" y2="' + (60 - r2 * Math.cos(a)).toFixed(1) + '"/>'; }
    return '<svg class="bdg-svg" viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle cx="60" cy="60" r="56" fill="#10151f" stroke="#1e2533" stroke-width="2"/>' +
      '<circle cx="60" cy="60" r="53" fill="none" stroke="' + (legend ? t.a : col) + '" stroke-width="2.5"/>' +
      '<g stroke="' + col + '" stroke-opacity=".45" stroke-width="1.5" stroke-linecap="round">' + ticks + "</g>" +
      (legend ? '<circle cx="60" cy="60" r="40" fill="none" stroke="' + t.b + '" stroke-opacity=".5" stroke-width="1"/>' : "") +
      center +
      (sub ? '<text x="60" y="90" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-weight="600" font-size="10" letter-spacing="1.5" fill="' + col + '">' + sub + "</text>" : "") +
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
        svg: () => medal({ tier, shape: tier, label: String(n), sub: n === TITLES.length ? "MAX" : "" }),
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
    ].map((b) => Object.assign(b, { group: "exploit", svg: () => medal({ tier: b.tier, shape: 1, icon: b.icon, sub: b.sub }) }));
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

    /* ---------- page #badges ---------- */
    function card(b) {
      const ok = b.ok(), seen = ls.get(KEY, {})[b.id];
      const [p, max] = b.prog ? b.prog() : [0, 1];
      return h("div", { class: "bdg-card t-" + TIERS[b.tier].id + (ok ? " ok" : " locked") },
        h("div", { class: "bdg-art", html: b.svg() }),
        h("b", { text: b.title }),
        h("span", { class: "bdg-name", text: b.group === "niveau" ? b.name : b.name }),
        ok ? h("span", { class: "bdg-when", text: seen ? "Gagné le " + new Date(seen).toLocaleDateString((window.I18N && I18N.lang === "en" ? "en-GB" : window.I18N && I18N.lang === "de" ? "de-DE" : "fr-FR"), { day: "numeric", month: "long" }) : "Gagné" })
          : [h("span", { class: "bdg-how", text: b.how }),
            max > 1 ? h("div", { class: "bar bdg-bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(max), "aria-valuenow": String(p) }, h("i", { style: "width:" + Math.round((p / max) * 100) + "%" })) : null,
            max > 1 ? h("span", { class: "bdg-p", text: p.toLocaleString("fr-FR") + " / " + max.toLocaleString("fr-FR") }) : null]);
    }
    function view() {
      const got = earned();
      const v = h("section", { class: "view badges" });
      v.append(
        h("div", { class: "bdg-head" },
          h("div", null,
            h("div", { class: "eyebrow", text: "Ta collection" }),
            h("h1", { text: "Mes badges" }),
            h("p", { class: "muted", text: "Un badge par niveau atteint, et des badges d'exploit pour ta régularité, tes sections terminées, tes lectures et tes victoires. Les badges grisés t'indiquent comment les obtenir." })),
          h("div", { class: "bdg-count" }, h("b", { text: String(got.length) }), h("span", { text: "/ " + ALLB.length + " badges" }))),
        h("h2", { class: "bdg-h2", text: "Badges de niveau" }),
        h("div", { class: "bdg-grid" }, LEVELS.map(card)),
        h("h2", { class: "bdg-h2", text: "Exploits" }),
        h("div", { class: "bdg-grid" }, EXPLOITS.map(card)));
      return v;
    }
    PN.views.badges = () => ({ node: view(), view: "accueil" });
  }
})();
