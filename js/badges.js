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
    { id: "bronze", name: "Bronze", a: "#f0b27a", b: "#a0582a", c: "#5c2f12", glow: "#e39a5c" },
    { id: "argent", name: "Argent", a: "#f4f7fb", b: "#9aa7b8", c: "#4a5566", glow: "#c9d3e0" },
    { id: "or", name: "Or", a: "#ffe58a", b: "#d9a521", c: "#7a5300", glow: "#f5c84b" },
    { id: "platine", name: "Platine", a: "#d8fbff", b: "#5fb8d6", c: "#1d4e66", glow: "#8fdcf0" },
    { id: "pythonnn", name: "Légendaire", a: "#ffd84d", b: "#4f8fd6", c: "#14294d", glow: "#7fb2ff" },
  ];
  const tierOfLevel = (n) => (n <= 3 ? 0 : n <= 6 ? 1 : n <= 9 ? 2 : n === 10 ? 3 : 4);
  const SHAPES = [
    "M60 8a52 52 0 1 1 0 104A52 52 0 0 1 60 8z", // cercle
    "M60 6l46.8 27v54L60 114 13.2 87V33z", // hexagone
    "M60 6l44 14v34c0 30-18.5 50.5-44 60C34.5 104.5 16 84 16 54V20z", // écu
    "M60 4l14 14h20v20l14 14-14 14v20H74l-14 14-14-14H26V66L12 52l14-14V18h20z", // étoile à 8 pointes
    "M60 4l14 14h20v20l14 14-14 14v20H74l-14 14-14-14H26V66L12 52l14-14V18h20z",
  ];
  const ICONS = {
    flag: '<path d="M44 82V38m0 2c10-6 18 6 30 0v22c-12 6-20-6-30 0"/>',
    flame: '<path d="M60 34c2 9 13 13 13 26a13 13 0 0 1-26 0c0-5 2.5-9 5-11.5 0 5 2.5 7.5 5 7.5 0-7.5-2.5-14 3-22z"/>',
    check: '<path d="M40 52h40M40 64h40M40 76h24"/><path d="M45 40l5 5 10-10"/>',
    book: '<path d="M38 40c8-3 15-3 22 2v40c-7-5-14-5-22-2zM82 40c-8-3-15-3-22 2v40c7-5 14-5 22-2z"/>',
    swords: '<path d="M40 40l32 32M80 40L48 72M66 78l12-12M42 66l12 12M38 82l6-6M82 82l-6-6"/>',
    star: '<path d="M60 36l7 14 15 2-11 11 3 15-14-7-14 7 3-15-11-11 15-2z"/>',
  };
  let uid = 0;
  function medal({ tier, shape, label, icon, sub }) {
    const t = TIERS[tier], id = "bg" + ++uid;
    const shp = SHAPES[shape];
    const center = icon
      ? '<g fill="none" stroke="' + t.c + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' + ICONS[icon] + "</g>"
      : '<text x="60" y="' + (label.length > 1 ? 72 : 74) + '" text-anchor="middle" font-family="Sora, Inter, system-ui, sans-serif" font-weight="800" font-size="' + (label.length > 1 ? 38 : 44) + '" fill="' + t.c + '">' + label + "</text>";
    return '<svg class="bdg-svg" viewBox="0 0 120 120" aria-hidden="true">' +
      "<defs>" +
      '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + t.a + '"/><stop offset=".55" stop-color="' + t.b + '"/><stop offset="1" stop-color="' + t.c + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="' + t.a + '" stop-opacity=".9"/></linearGradient>' +
      '<clipPath id="' + id + 'c"><path d="' + shp + '"/></clipPath>' +
      "</defs>" +
      '<path d="' + shp + '" fill="url(#' + id + 'g)"/>' +
      '<g clip-path="url(#' + id + 'c)"><path class="bdg-shine" d="M-20 120L60 -20h22L2 120z" fill="#fff" opacity=".22"/></g>' +
      '<g transform="translate(60 60) scale(.74) translate(-60 -60)"><path d="' + shp + '" fill="url(#' + id + 'i)" stroke="' + t.c + '" stroke-opacity=".35" stroke-width="2"/></g>' +
      center +
      (sub ? '<text x="60" y="98" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-weight="700" font-size="11" letter-spacing="1" fill="' + t.c + '">' + sub + "</text>" : "") +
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
