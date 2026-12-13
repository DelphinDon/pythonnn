/* Pythonnn · langue de l'interface (français, anglais, allemand).
   Le site est écrit en français. En anglais ou en allemand, chaque texte de l'interface présent
   dans js/data/langues.js est remplacé à l'affichage (textes, placeholder, title, aria-label).
   Ce qui n'y figure pas (leçons, énoncés, quiz) reste en français.
   Choix enregistré dans localStorage "pythonnn:langue" ; français par défaut. */
(function () {
  const KEY = "pythonnn:langue", LANGS = ["fr", "en", "de"];
  let lang = "fr";
  try {
    lang = localStorage.getItem(KEY) || "";
    if (!LANGS.includes(lang)) lang = "fr";
  } catch (e) { lang = "fr"; }
  const I = (window.I18N = { lang, langs: LANGS, names: { fr: "Français", en: "English", de: "Deutsch" } });
  document.documentElement.setAttribute("lang", lang);
  I.set = (l) => { try { localStorage.setItem(KEY, l); } catch (e) {} location.reload(); };
  const idx = lang === "en" ? 0 : 1;
  /* t(texte fr) : texte traduit, ou le texte d'origine. Pour les textes de pro.js, avec une table { fr, en, de }. */
  I.pick = (o) => (o && (o[lang] || o.fr)) || "";
  const DATES = { lundi: ["Monday", "Montag"], mardi: ["Tuesday", "Dienstag"], mercredi: ["Wednesday", "Mittwoch"], jeudi: ["Thursday", "Donnerstag"], vendredi: ["Friday", "Freitag"], samedi: ["Saturday", "Samstag"], dimanche: ["Sunday", "Sonntag"],
    janvier: ["January", "Januar"], "février": ["February", "Februar"], mars: ["March", "März"], avril: ["April", "April"], mai: ["May", "Mai"], juin: ["June", "Juni"], juillet: ["July", "Juli"], "août": ["August", "August"], septembre: ["September", "September"], octobre: ["October", "Oktober"], novembre: ["November", "November"], "décembre": ["December", "Dezember"],
    "lun.": ["Mon", "Mo"], "mar.": ["Tue", "Di"], "mer.": ["Wed", "Mi"], "jeu.": ["Thu", "Do"], "ven.": ["Fri", "Fr"], "sam.": ["Sat", "Sa"], "dim.": ["Sun", "So"],
    "janv.": ["Jan", "Jan."], "févr.": ["Feb", "Feb."], "avr.": ["Apr", "Apr."], "juil.": ["Jul", "Juli"], "sept.": ["Sep", "Sept."], "oct.": ["Oct", "Okt."], "nov.": ["Nov", "Nov."], "déc.": ["Dec", "Dez."], nov: ["Nov", "Nov."], "déc": ["Dec", "Dez."], janv: ["Jan", "Jan."], oct: ["Oct", "Okt."] };
  const DATE_W = /[A-Za-zÀ-ÿ]+\.?/g;
  const DATE_ONLY = /^(?:(?:lun|mar|mer|jeu|ven|sam|dim)\.|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|\d{1,2})(?:[ ,·]+(?:\d{1,4}|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|(?:janv|févr|avr|juil|sept|oct|nov|déc)\.?))+$/i;
  const norm = (s) => s.replace(/\s+/g, " ").trim();
  function tr(s) {
    if (lang === "fr" || !s) return s;
    const D = window.I18N_DICT || {}, T = window.I18N_TITRES || {};
    const k = norm(s);
    if (D[k]) return D[k][idx];
    if (k.length < 48 && DATE_ONLY.test(k)) return k.replace(DATE_W, (w) => { const x = DATES[w.toLowerCase()]; return x ? (w[0] === w[0].toUpperCase() && w[1] && w[1] === w[1].toUpperCase() ? x[idx].toUpperCase() : x[idx]) : w; });
    if (T[k]) return T[k][idx];
    for (const [re, en, de] of window.I18N_MOTIFS || []) {
      const m = k.match(re);
      if (!m) continue;
      return (idx === 0 ? en : de).replace(/T\(\$(\d)\)/g, (_, n) => { const v = m[+n] || ""; return D[v] ? D[v][idx] : T[v] ? T[v][idx] : v; })
        .replace(/\$(\d)/g, (_, n) => (m[+n] === " (verrouillée)" ? (idx === 0 ? " (locked)" : " (gesperrt)") : m[+n] || ""));
    }
    return s;
  }
  I.t = tr;
  /* message d'accueil (js/vivant.js) : le titre est découpé en mots, on le traduit en entier */
  I.greet = function (h1) {
    if (lang === "fr" || !h1 || h1.dataset.i18n) return;
    const G = window.I18N_ACCUEIL || {}, nm = h1.querySelector(".hi-name");
    const name = nm ? nm.textContent : "", shown = name === "toi" ? (idx === 0 ? "you" : "du") : name;
    let tpl = norm(h1.textContent);
    if (name) tpl = tpl.replace(name, "{n}");
    const g = G[tpl]; if (!g) return;
    h1.dataset.i18n = "1";
    const esc = (x) => x.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
    h1.innerHTML = esc(g[idx]).replace("{n}", '<span class="hi-name">' + esc(shown) + "</span>");
  };
  if (lang === "fr") return;

  const SKIP = "script,style,pre,code,textarea,.CodeMirror,[data-noi18n],.qz-q,.fc-text,.lecon-body,svg";
  /* recherche dans I18N_HTML (js/data/langues-plus.js) : clé exacte, puis clé avec les nombres remplacés par # (remis dans l'ordre) */
  const NUM = /\d+(?:[.,]\d+)?/g;
  function gen(k) {
    const H = window.I18N_HTML || {}; let t = H[k];
    if (t) return t[idx];
    const nums = k.match(NUM); t = nums && H[k.replace(NUM, "#")];
    if (!t) return null;
    let i = 0; return t[idx].replace(/#/g, () => (nums[i++] ?? "#"));
  }
  const ATTRS = ["placeholder", "title", "aria-label"];
  /* Phrases découpées par du code, du gras ou un lien (« Ouvre ton dépôt <code>…</code> sur <a>github.com</a> ») :
     on traduit le bloc entier. Clé = le HTML du bloc sans attributs ni espaces en trop, chiffres remplacés par # si besoin.
     La traduction garde les mêmes balises dans le même ordre : seuls les textes sont remplacés, les liens et boutons restent intacts. */
  const INLINE = "code,b,strong,em,i,kbd,a,u,mark,sup,sub,br,small,span:not([class])";
  const skel = (el) => norm(el.innerHTML.replace(/<(\/?)([a-z0-9]+)[^>]*>/gi, (m, c, t) => "<" + c + t.toLowerCase() + ">").replace(/&nbsp;/g, " "));
  function blockOf(n) { let b = n.parentElement; while (b && b.matches(INLINE) && b.parentElement && b.parentElement !== document.body) b = b.parentElement; return b; }
  function sync(live, tpl) {
    const le = [...live.childNodes].filter((x) => x.nodeType === 1), te = [...tpl.childNodes].filter((x) => x.nodeType === 1);
    if (le.length !== te.length || le.some((x, i) => x.tagName !== te[i].tagName)) return false;
    /* textes entre les éléments : segment k = textes avant l'élément k */
    const seg = (el) => { const out = [[]]; el.childNodes.forEach((x) => { if (x.nodeType === 1) out.push([]); else if (x.nodeType === 3) out[out.length - 1].push(x); }); return out; };
    const ls = seg(live), ts = seg(tpl);
    for (let k = 0; k < ls.length; k++) {
      const txt = ts[k].map((x) => x.nodeValue).join("");
      if (ls[k].length) { ls[k][0].nodeValue = txt; for (let j = 1; j < ls[k].length; j++) ls[k][j].nodeValue = ""; }
      else if (txt) { const ref = k < le.length ? le[k] : null; live.insertBefore(document.createTextNode(txt), ref); }
    }
    for (let i = 0; i < le.length; i++) if (!le[i].closest(SKIP) || le[i].matches("code,kbd")) { if (!le[i].matches("code,kbd")) sync(le[i], te[i]); }
    return true;
  }
  function block(n) {
    const b = blockOf(n);
    if (!b || b === document.body || b.closest(SKIP)) return false;
    const k = skel(b);
    if (b.dataset.i18nb === k) return false;
    const out = gen(k); if (!out) return false;
    const tpl = document.createElement("div"); tpl.innerHTML = out;
    busy = true;
    try { if (!sync(b, tpl)) { if (b.querySelector("button,input,select,textarea,[onclick]")) return false; b.innerHTML = out; } b.dataset.i18nb = skel(b); }
    finally { busy = false; }
    return true;
  }
  function textNode(n) {
    const v = n.nodeValue;
    if (!v || !/[A-Za-zÀ-ÿ]/.test(v)) return;
    const p = n.parentElement;
    if (!p || p.closest(SKIP)) return;
    const hh = p.closest(".hello h1"); if (hh) { I.greet(hh); return; }
    /* phrase avec du code, du gras ou un lien : d'abord le bloc entier, avant que ses morceaux soient traduits un par un */
    const bl = blockOf(n);
    if (bl && bl !== document.body && [...bl.children].some((c) => c.tagName !== "BR") && block(n)) return;
    const out = tr(v);
    if (out !== v && norm(out) !== norm(v)) {
      const lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0];
      n.nodeValue = lead + out + trail;
    } else if (/[A-Za-zÀ-ÿ]{2}/.test(v)) {
      const g = gen(norm(v));
      if (g) { const lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0]; n.nodeValue = lead + g + trail; }
      else block(n);
    }
  }
  I.skel = skel; I.blockOf = blockOf;
  const SKIP_ATTR = SKIP.replace(",svg", "");
  function el(e) {
    if (e.closest && e.closest(SKIP_ATTR)) return;
    for (const a of ATTRS) { const v = e.getAttribute && e.getAttribute(a); if (v) { let o = tr(v); if (o === v) o = gen("@" + norm(v)) || v; if (o !== v) e.setAttribute(a, o); } }
  }
  function walk(root) {
    if (root.nodeType === 3) return textNode(root);
    if (root.nodeType !== 1) return;
    if (root.matches && root.matches(".hello h1")) return I.greet(root);
    root.querySelectorAll && root.querySelectorAll(".hello h1").forEach((x) => I.greet(x));
    el(root);
    root.querySelectorAll("[placeholder],[title],[aria-label]").forEach(el);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), all = [];
    let n; while ((n = w.nextNode())) all.push(n);
    for (const t of all) if (t.isConnected) textNode(t); /* liste figée : une traduction de bloc peut remplacer des nœuds */
  }
  let busy = false;
  const mo = new MutationObserver((list) => {
    if (busy) return; busy = true;
    try {
      for (const m of list) {
        if (m.type === "characterData") textNode(m.target);
        else if (m.type === "attributes") el(m.target);
        else m.addedNodes.forEach(walk);
      }
    } finally { busy = false; }
  });
  function start() {
    walk(document.body);
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    document.title = document.title.replace("Apprendre Python en codant", lang === "en" ? "Learn Python by coding" : "Python lernen durch Programmieren");
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
