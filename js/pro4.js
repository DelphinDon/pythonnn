/* Pythonnn — version pro 4 (17 décembre 2026) : navigation complète sur téléphone et sur ordinateur.
   Chargé en DERNIER (après pro3.js), avec css/pro4.css.
   - Bouton « Plus » dans la barre de navigation : un seul menu qui mène à TOUT le site
     (Écoute, Défis, Atelier, badges, journal, compte, Paramètres, nouveautés, livre, aide, langue).
     Sur téléphone, la barre du bas garde 4 onglets + « Plus » ; sur ordinateur, « Plus » s'ajoute à la fin.
   - Le bandeau « Nouveau » de l'accueil et le pied de page sont gérés par pro3.js et pro.js (patch pro-v4). */
(function () {
  "use strict";
  if (window.PRO4) return;
  window.PRO4 = true;
  const root = document.documentElement;
  root.classList.add("pro4");
  const lang = () => (window.I18N && I18N.lang) || "fr";
  const L = (fr, en, de) => (lang() === "en" ? en || fr : lang() === "de" ? de || fr : fr);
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
  const svg = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>";
  const IC = {
    plus: svg('<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'),
    home: svg('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'),
    path: svg('<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>'),
    bolt: svg('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
    grid: svg('<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><path d="M17.25 13.5v7.5M13.5 17.25H21"/>'),
    head: svg('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>'),
    swords: svg('<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/><path d="M14.5 6.5 18 3h3v3l-3.5 3.5M5 14l4 4M7 17l-3 3M3 19l2 2"/>'),
    medal: svg('<circle cx="12" cy="14" r="6"/><path d="M8.5 9.2L6 3h4l2 4 2-4h4l-2.5 6.2"/>'),
    note: svg('<path d="M5 3h11l3 3v15H5z"/><path d="M9 9h6M9 13h6M9 17h4"/>'),
    git: svg('<circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="9" r="2"/><path d="M6 8v8M18 11c0 3-3 4-6 4H8"/>'),
    cards: svg('<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>'),
    quiz: svg('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17.5h.01"/>'),
    user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    gear: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
    bell: svg('<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>'),
    book: svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5"/>'),
    help: svg('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>'),
    doc: svg('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/>'),
    x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  };
  const PDF = "livre/Maitriser-Python.pdf"; /* livre-langue.js ouvre la version EN/DE quand le site est dans cette langue */

  /* Tout le site, rangé en trois groupes. [libellé, lien, icône, onglets « actifs » pour ce lien] */
  function groupes() {
    return [
      [L("Apprendre", "Learn", "Lernen"), [
        [L("Accueil", "Home", "Start"), "#accueil", IC.home, ["accueil"]],
        [L("Parcours", "Path", "Lernpfad"), "#parcours", IC.path, ["parcours", "section", "defi", "phase"]],
        ["Python Express", "#apprendre", IC.bolt, ["apprendre"]],
        [L("Atelier", "Workshop", "Werkstatt"), "#atelier", IC.grid, ["atelier"]],
        [L("Cartes de révision", "Review cards", "Lernkarten"), "#cartes", IC.cards, ["cartes"]],
        ["Quiz", "#quiz", IC.quiz, ["quiz"]],
        [L("Écoute (podcast, musique)", "Listen (podcast, music)", "Hören (Podcast, Musik)"), "#ecoute", IC.head, ["ecoute", "podcast", "musique"]],
        [L("Défis entre joueurs", "Player challenges", "Duelle"), "#duels", IC.swords, ["duels"]],
      ]],
      [L("Mon espace", "My space", "Mein Bereich"), [
        [L("Mon compte", "My account", "Mein Konto"), "#compte", IC.user, ["compte"]],
        [L("Mes badges", "My badges", "Meine Abzeichen"), "#badges", IC.medal, ["badges"]],
        [L("Mon journal", "My journal", "Mein Journal"), "#journal", IC.note, ["journal"]],
        [L("Publier sur GitHub", "Publish on GitHub", "Auf GitHub veröffentlichen"), "#git", IC.git, ["git"]],
        [L("Paramètres", "Settings", "Einstellungen"), "#parametres", IC.gear, ["parametres"]],
      ]],
      [L("Infos", "Info", "Infos"), [
        [L("Nouveautés", "What's new", "Neuigkeiten"), "#nouveautes", IC.bell, []],
        [L("Le livre (PDF)", "The book (PDF)", "Das Buch (PDF)"), PDF, IC.book, []],
        [L("À propos et FAQ", "About and FAQ", "Über und FAQ"), "#apropos", IC.help, ["apropos"]],
        [L("Mentions légales et confidentialité", "Legal notice and privacy", "Impressum und Datenschutz"), "#mentions", IC.doc, ["mentions"]],
      ]],
    ];
  }
  const page = () => (location.hash.slice(1) || "accueil").split("-")[0];
  /* onglets visibles dans la barre du bas sur téléphone (le reste est dans « Plus ») */
  const BARRE_TEL = ["accueil", "parcours", "apprendre", "atelier"];

  let menu = null, btn = null;
  function fermer(focus) {
    if (!menu) return;
    const m = menu; menu = null;
    m.classList.add("p4-out");
    setTimeout(() => m.remove(), root.dataset.motion === "reduce" ? 0 : 180);
    document.body.classList.remove("p4-menu-ouvert");
    if (btn) btn.setAttribute("aria-expanded", "false");
    if (focus && btn) btn.focus();
  }
  function nouveautes() {
    const bell = document.querySelector(".pro-ib[aria-haspopup='dialog']");
    if (window.PRO_MAJ && PRO_MAJ.open) { window.scrollTo(0, 0); setTimeout(() => PRO_MAJ.open(), 60); }
    else if (bell) { window.scrollTo(0, 0); bell.click(); }
  }
  function ouvrir() {
    if (menu) { fermer(true); return; }
    const cur = page();
    const liste = groupes().map(([titre, liens]) => mk("div", { class: "p4-g" },
      mk("div", { class: "p4-gt", text: titre }),
      mk("div", { class: "p4-gl" }, liens.map(([t, href, ic, pages]) => {
        const actif = pages.includes(cur);
        const extra = href === "#nouveautes" ? { href: "#", onclick: (e) => { e.preventDefault(); fermer(); nouveautes(); } }
          : href === PDF ? { href, target: "_blank", rel: "noopener", onclick: () => fermer() }
          : { href, onclick: () => fermer() };
        return mk("a", Object.assign({ class: "p4-l", "aria-current": actif ? "page" : null, html: ic + "<span></span>" }, extra));
      }))));
    // libellés posés en texte (pas en HTML) pour la traduction automatique
    menu = mk("div", { class: "p4-menu", role: "dialog", "aria-modal": "true", "aria-label": L("Menu du site", "Site menu", "Website-Menü"), "data-noi18n": "" },
      mk("div", { class: "p4-voile", onclick: () => fermer(true) }),
      mk("div", { class: "p4-feuille" },
        mk("div", { class: "p4-tete" },
          mk("b", { text: L("Menu", "Menu", "Menü") }),
          mk("button", { class: "p4-x", type: "button", "aria-label": L("Fermer le menu", "Close menu", "Menü schließen"), html: IC.x, onclick: () => fermer(true) })),
        mk("div", { class: "p4-corps" }, liste,
          mk("div", { class: "p4-g p4-langue" },
            mk("div", { class: "p4-gt", text: L("Langue", "Language", "Sprache") }),
            mk("div", { class: "p4-seg", role: "group" }, (window.I18N ? I18N.langs : ["fr"]).map((l) => mk("button", { type: "button", "aria-pressed": String(l === lang()), text: (window.I18N ? I18N.names[l] : l), onclick: () => { if (l !== lang() && window.I18N) I18N.set(l); } })))))));
    // textes des liens
    let i = 0; const flat = groupes().flatMap((g) => g[1]);
    menu.querySelectorAll(".p4-l span").forEach((s) => { s.textContent = flat[i++][0]; });
    document.body.append(menu);
    document.body.classList.add("p4-menu-ouvert");
    btn.setAttribute("aria-expanded", "true");
    if (!matchMedia("(max-width: 860px)").matches) placer();
    const premier = menu.querySelector(".p4-l[aria-current]") || menu.querySelector(".p4-l");
    setTimeout(() => premier && premier.focus({ preventScroll: true }), 30);
  }
  /* sur ordinateur : panneau déroulant sous le bouton */
  function placer() {
    const f = menu && menu.querySelector(".p4-feuille"); if (!f || !btn) return;
    const r = btn.getBoundingClientRect(), vw = document.documentElement.clientWidth;
    const w = Math.min(560, vw - 24);
    f.style.width = w + "px";
    f.style.top = Math.round(r.bottom + 10) + "px";
    f.style.left = Math.round(Math.max(12, Math.min(r.left + r.width / 2 - w / 2, vw - w - 12))) + "px";
  }
  document.addEventListener("keydown", (e) => {
    if (!menu) return;
    if (e.key === "Escape") { e.preventDefault(); fermer(true); return; }
    if (e.key === "Tab") { // garder le focus dans le menu
      const f = [...menu.querySelectorAll("a, button")]; if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  addEventListener("resize", () => { if (menu && !matchMedia("(max-width: 860px)").matches) placer(); });
  addEventListener("hashchange", () => { fermer(); marquer(); });

  function marquer() {
    const nav = document.getElementById("nav"); if (!nav || !btn) return;
    const cur = page();
    const dansBarre = [...nav.querySelectorAll("a[data-v]")].some((a) => a.getAttribute("aria-current") === "page" && BARRE_TEL.includes(a.dataset.v));
    const tel = matchMedia("(max-width: 860px)").matches;
    const dansPlus = tel ? !dansBarre && !["section", "defi", "phase"].includes(cur) : !nav.querySelector("a[aria-current='page']") && !document.querySelector(".top-stats [aria-current='page']");
    btn.classList.toggle("p4-actif", !!dansPlus);
  }
  function monter() {
    const nav = document.getElementById("nav");
    if (!nav || nav.querySelector(".p4-plus")) return;
    nav.querySelectorAll("a[data-v]").forEach((a) => { if (!BARRE_TEL.includes(a.dataset.v)) a.classList.add("p4-pc"); });
    btn = mk("button", { class: "p4-plus", type: "button", "aria-haspopup": "dialog", "aria-expanded": "false", "data-noi18n": "", html: IC.plus + "<span>" + L("Plus", "More", "Mehr") + "</span>", title: L("Tout le site : Écoute, Défis, badges, compte, Paramètres…", "Everything: Listen, Challenges, badges, account, Settings…", "Alles: Hören, Duelle, Abzeichen, Konto, Einstellungen…"), onclick: (e) => { e.stopPropagation(); ouvrir(); } });
    nav.append(btn);
    marquer();
  }
  function start() {
    monter();
    // comptes.js ajoute « Défis » un peu plus tard : on range ce lien aussi
    const nav = document.getElementById("nav");
    if (nav) new MutationObserver(() => {
      nav.querySelectorAll("a[data-v]").forEach((a) => { if (!BARRE_TEL.includes(a.dataset.v)) a.classList.add("p4-pc"); });
      if (btn && nav.lastElementChild !== btn) nav.append(btn);
      marquer();
    }).observe(nav, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-current"] });
    addEventListener("resize", marquer);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
