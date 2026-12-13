/* Pythonnn — comptes (Supabase), synchronisation entre appareils, défis entre joueurs, envoi vers GitHub.
   Chargé AVANT app.js : il s'enregistre dans window.PN, puis app.js l'appelle quand tout est prêt.
   Le site reste utilisable sans compte : sans connexion, rien n'est envoyé en ligne. */
(function () {
  "use strict";
  const SB_URL = "https://gcfzydftsfoxxcoywjar.supabase.co";
  const SB_KEY = "sb_publishable_UVd2Ry8Hy-EiO2QJWg5chA_JtzzJOKE"; // clé publique (faite pour être dans le site)
  const SITE = location.origin + location.pathname.replace(/index\.html$/, "");
  const GH_KEY = "pythonnn:gh", GH_SCOPE = "public_repo", DUEL_LIMIT_MIN = 30, PENALTY = 30;
  const SYNC_PREFS = ["theme", "text", "motion", "bg", "edSize", "edWrap", "sound", "vol", "git"];

  const PN = (window.PN = window.PN || {});
  PN.views = PN.views || {};
  PN.hooks = Object.assign({ save: [], prefs: [], challenge: [], ready: [] }, PN.hooks || {});

  let sb = null, user = null, profile = null, recovering = false, authMode = "signup", h, $, toast;
  const sync = { state: "off", at: null, msg: "" };

  /* ================= outils ================= */
  const IC = {
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    swords: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/><path d="M14.5 6.5 18 3h3v3l-3.5 3.5M5 14l4 4M7 17l-3 3M3 19l2 2"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18a5 5 0 0 1-.6-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"/><path d="M9 13l2 2 4-4"/></svg>',
    gh: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5a10.5 10.5 0 0 0-3.3 20.5c.5.1.7-.2.7-.5v-1.9c-2.9.6-3.5-1.3-3.5-1.3-.5-1.2-1.2-1.5-1.2-1.5-.9-.7.1-.6.1-.6 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.5 1.1 3.1.8.1-.7.4-1.1.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.4.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.3 0c2-1.4 2.9-1.1 2.9-1.1.6 1.4.2 2.5.1 2.8.7.8 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 2v2.9c0 .3.2.6.7.5A10.5 10.5 0 0 0 12 1.5z"/></svg>',
    vscode: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M17 2.5 21.5 4.7v14.6L17 21.5 7 12.5l-4 3-1.5-1V9.5L3 8.5l4 3z"/><path d="M17 2.5v19M7 11.5l10-7.5M7 12.5l10 7.5"/></svg>',
    timer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  };
  const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };
  const stable = (o) => JSON.stringify(o, (k, v) => (v && typeof v === "object" && !Array.isArray(v) ? Object.keys(v).sort().reduce((a, x) => ((a[x] = v[x]), a), {}) : v));
  const clone = (o) => JSON.parse(JSON.stringify(o || {}));
  const fmtDur = (s) => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60); return (m ? m + " min " : "") + String(s % 60).padStart(m ? 2 : 1, "0") + " s"; };
  const fmtClock = (s) => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const ago = (t) => { const s = (Date.now() - t) / 1000; return s < 50 ? "à l'instant" : s < 3600 ? "il y a " + Math.round(s / 60) + " min" : s < 86400 ? "il y a " + Math.round(s / 3600) + " h" : "le " + new Date(t).toLocaleDateString((window.I18N && I18N.lang === "en" ? "en-GB" : window.I18N && I18N.lang === "de" ? "de-DE" : "fr-FR")); };
  const ready = () => !!sb;
  const DUELS = () => window.DUELS || [];
  const duelDef = (id) => DUELS().find((d) => d.id === id);
  const LEVELS = { 1: "Échauffement", 2: "Intermédiaire", 3: "Expert" };
  const PSEUDO_RE = /^[A-Za-z0-9À-ÖØ-öø-ÿ_.-]{3,20}$/;
  const PSEUDO_HELP = "3 à 20 caractères : lettres, chiffres, _ . ou - (sans espace).";
  const WELCOME_KEY = "pythonnn:accueil-compte", AV_KEY = "pythonnn:avatar";
  let welcomeClose = null;
  const isAuthErr = (e) => e && (e.status === 401 || /JWT|not authenticated/i.test(e.message || ""));

  function frError(e) {
    const m = String((e && (e.message || e.error_description)) || e || "");
    const T = [
      [/Invalid login credentials/i, "Email ou mot de passe incorrect."],
      [/User already registered|already been registered/i, "Un compte existe déjà avec cet email : connecte-toi (ou utilise « Mot de passe oublié »)."],
      [/Password should be at least|password.*(short|characters)/i, "Mot de passe trop court : 8 caractères minimum."],
      [/weak|pwned|leaked/i, "Ce mot de passe est trop facile à deviner : choisis-en un autre."],
      [/Email not confirmed/i, "Ton adresse email n'est pas encore confirmée : ouvre le lien reçu par email."],
      [/not authorized|Email address .* invalid|invalid email|validate email/i, "Cette adresse email n'est pas acceptée. Vérifie-la."],
      [/rate limit|too many|security purposes/i, "Trop de tentatives d'un coup : patiente une minute puis réessaie."],
      [/same.*password|different from the old/i, "Le nouveau mot de passe doit être différent de l'ancien."],
      [/manual linking|identity.*(disabled|not enabled)/i, "La connexion GitHub n'est pas encore activée sur le site (réglage « Allow manual linking » dans Supabase)."],
      [/provider is not enabled|Unsupported provider/i, "La connexion GitHub n'est pas encore activée sur le site."],
      [/already linked|identity_already_exists|Identity is already linked/i, "Ce compte GitHub est déjà relié à un autre compte Pythonnn."],
      [/profiles_pseudo_unique|duplicate key.*pseudo/i, "Ce pseudo est déjà pris : choisis-en un autre."],
      [/Pseudo invalide/i, "Pseudo invalide : 3 à 20 caractères, lettres, chiffres, _ . ou - (sans espace)."],
      [/Failed to fetch|NetworkError|Load failed/i, "Pas de connexion internet (ou le serveur ne répond pas). Réessaie dans un instant."],
      [/relation .* does not exist|Could not find the (table|function)|PGRST20[25]/i, "La base de données du site n'est pas encore prête (script SQL à lancer dans Supabase)."],
      [/plus disponible|déjà|Impossible|attendre|Tu as déjà|Connexion requise|introuvable|participes/i, null],
    ];
    for (const [re, fr] of T) if (re.test(m)) return fr || m;
    return m || "Une erreur inattendue s'est produite.";
  }

  /* ================= démarrage ================= */
  PN.hooks.ready.push(init);
  // L'écran d'accueil (créer un compte / se connecter / sans compte) remplace la petite fenêtre « Ton prénom ».
  if (window.supabase && window.supabase.createClient) PN.welcome = true;
  function init() {
    ({ h, $, toast } = PN);
    // Lien « Défis » dans la barre de navigation, bouton Compte à côté des réglages.
    const nav = $("#nav");
    if (nav && !nav.querySelector('[data-v="duels"]')) {
      const a = h("a", { href: "#duels", "data-v": "duels", html: IC.swords + "<span>Défis</span>" });
      const music = nav.querySelector('[data-v="musique"]');
      music ? nav.insertBefore(a, music) : nav.append(a);
    }
    const gear = $(".top-stats .gear");
    const btn = h("a", { class: "icon-btn gear acct", href: "#compte", "data-v": "compte", title: "Mon compte", "aria-label": "Mon compte", html: IC.user });
    gear ? gear.before(btn) : $(".top-stats").append(btn);
    window.addEventListener("hashchange", markCurrent);

    if (!window.supabase || !window.supabase.createClient) { PN.welcome = false; paintAcct(); return; }
    try {
      sb = window.supabase.createClient(SB_URL, SB_KEY, {
        auth: { flowType: "pkce", detectSessionInUrl: true, persistSession: true, autoRefreshToken: true, storageKey: "pythonnn:auth" },
      });
    } catch (e) { console.error(e); sb = null; PN.welcome = false; paintAcct(); return; }

    // Retour d'un lien reçu par email ou de GitHub : ?code=… ou ?error=…
    const qs = new URLSearchParams(location.search);
    const err = qs.get("error_description") || qs.get("error");
    if (err) { setTimeout(() => toast(frError(err.replace(/\+/g, " "))), 400); cleanUrl(); }
    const fromGh = qs.has("gh"), hadCode = qs.has("code");

    sb.auth.onAuthStateChange((ev, session) => {
      if (session && session.provider_token) captureGhToken(session.provider_token);
      if (ev === "PASSWORD_RECOVERY") { recovering = true; setTimeout(() => { location.hash = "#compte"; PN.route(); }, 0); }
      const nu = session ? session.user : null, changed = (nu && nu.id) !== (user && user.id);
      user = nu;
      paintAcct();
      if (changed) setTimeout(() => (user ? onLogin() : onLogout()), 0);
      else if (ev === "USER_UPDATED" && /^#compte/.test(location.hash)) setTimeout(PN.route, 0);
    });
    sb.auth.getSession().then(({ data }) => {
      const special = /[?&](code|gh|error)=?/.test(location.search);
      if (special) cleanUrl();
      if (!special && !(data && data.session) && !ls.get(WELCOME_KEY, false) && !/^#(compte|mentions|apropos)/.test(location.hash)) setTimeout(showWelcome, 250);
      if (fromGh) afterGhReturn(data && data.session);
      else if (hadCode && !err && !(data && data.session)) {
        // Lien de l'email ouvert dans un autre navigateur (ou une autre appli) que celui de la demande.
        authMode = "login";
        setTimeout(() => {
          location.hash = "#compte"; PN.route();
          PN.modal((close) => [h("div", { class: "eyebrow", text: "Lien ouvert" }), h("h2", { text: "Adresse email confirmée" }),
            h("p", { class: "muted", text: "Ton adresse est confirmée : connecte-toi avec ton email et ton mot de passe. (Si tu voulais changer de mot de passe, refais la demande « Mot de passe oublié » depuis ce navigateur-ci : le lien doit s'ouvrir dans le même navigateur que la demande.)" }),
            h("div", { class: "actions" }, h("button", { class: "btn go", type: "button", text: "Se connecter", onclick: close }))]);
        }, 300);
      } else if (hadCode && data && data.session && !recovering) setTimeout(() => toast("Adresse confirmée, bienvenue sur Pythonnn !"), 500);
    });
    document.addEventListener("visibilitychange", () => {
      if (!user) return;
      if (document.visibilityState === "hidden") { if (sync.dirty) syncNow(); }
      else if (!sync.at || Date.now() - sync.at > 20000) syncNow();
    });
    window.addEventListener("online", () => user && syncNow());
    PN.hooks.save.push(markDirty);
    PN.hooks.prefs.push(markDirty);
    paintAcct();
  }
  function cleanUrl() { try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) {} }
  function markCurrent() {
    const b = $(".top-stats .acct"); if (!b) return;
    if (/^#compte/.test(location.hash)) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    const d = document.querySelector('#nav a[data-v="duels"]');
    if (d) { if (/^#duels?(-|$)/.test(location.hash)) d.setAttribute("aria-current", "page"); else if (d.getAttribute("aria-current") && !/^#duel/.test(location.hash)) d.removeAttribute("aria-current"); }
  }
  function paintAcct() {
    const b = $(".top-stats .acct"); if (!b) return;
    const meta = (user && user.user_metadata) || {};
    const ini = user ? ((meta.first_name || "").charAt(0) + (meta.last_name || "").charAt(0)).toUpperCase() || (user.email || "?").charAt(0).toUpperCase() : "";
    b.classList.toggle("on", !!user);
    const av = user ? ls.get(AV_KEY, null) : null;
    b.innerHTML = user ? (av ? '<span class="acct-ini acct-av"><img alt="" src="' + PN.esc(av) + '"></span>' : '<span class="acct-ini">' + PN.esc(ini) + "</span>") : IC.user;
    b.title = user ? "Mon compte (" + (meta.first_name || user.email) + ") · " + syncLabel() : "Créer un compte ou se connecter";
    b.dataset.sync = sync.state;
    markCurrent();
  }
  function syncLabel() {
    return { off: "synchronisation inactive", busy: "synchronisation…", ok: "progression synchronisée", error: "synchronisation en échec", dirty: "modifications à envoyer" }[sync.state] || "";
  }
  function setSync(state, msg) { sync.state = state; sync.msg = msg || ""; paintAcct(); const el = $("#syncLine"); if (el) el.replaceWith(syncLine()); }

  // La colonne avatar_url n'existe qu'après la mise à jour n°2 du SQL : sans elle, on lit les profils sans photo.
  let hasAvatarCol = true;
  async function selProfiles(cols, build) {
    if (hasAvatarCol) {
      const r = await build(sb.from("profiles").select(cols + ",avatar_url"));
      if (!r.error || !/avatar_url/.test(r.error.message || "")) return r;
      hasAvatarCol = false;
    }
    return build(sb.from("profiles").select(cols));
  }
  async function onLogin() {
    if (welcomeClose) { welcomeClose(); welcomeClose = null; }
    loadProfile().then((p) => {
      const want = user && user.user_metadata && user.user_metadata.pseudo;
      if (p && want && PSEUDO_RE.test(want) && p.pseudo.toLowerCase() !== want.toLowerCase() && !ls.get("pythonnn:pseudo-pose:" + user.id, false)) {
        ls.set("pythonnn:pseudo-pose:" + user.id, true);
        sb.from("profiles").update({ pseudo: want }).eq("id", user.id).then(({ error }) => { if (!error) profile.pseudo = want; });
      }
    });
    if (!PN.S.name && user.user_metadata && user.user_metadata.first_name) { PN.S.name = user.user_metadata.first_name; PN.save(true); }
    await syncNow(true);
    if (/^#(compte|duel)/.test(location.hash)) PN.route();
  }
  function onLogout() { profile = null; ls.del(AV_KEY); setSync("off"); if (/^#(compte|duel)/.test(location.hash)) PN.route(); }
  async function loadProfile() {
    if (!user) return null;
    const { data } = await selProfiles("id,pseudo,rating,wins,losses,draws", (q) => q.eq("id", user.id).maybeSingle());
    profile = data || null;
    if (profile) { ls.set(AV_KEY, profile.avatar_url || null); paintAcct(); }
    return profile;
  }

  /* ================= synchronisation de la progression ================= */
  let pushT = null, busy = false, again = false;
  function markDirty() { if (!user) return; sync.dirty = true; if (sync.state !== "busy") setSync("dirty"); clearTimeout(pushT); pushT = setTimeout(syncNow, 4000); }

  function maxMap(a, b) { const o = Object.assign({}, a); for (const k in b) o[k] = Math.max(+o[k] || 0, +b[k] || 0); return o; }
  // Fusion de deux progressions (cet appareil + le compte) sans rien perdre d'important.
  function mergeState(L, R) {
    L = clone(L); R = clone(R);
    const lu = L.u || 0, ru = R.u || 0;
    // « Tout recommencer » ou « Importer » fait sur un appareil remplace la progression partout.
    if (R.resetAt && R.resetAt > lu && R.resetAt > (L.resetAt || 0)) return R;
    if (L.resetAt && L.resetAt > ru && L.resetAt > (R.resetAt || 0)) return L;
    const N = lu >= ru ? L : R, O = N === L ? R : L; // N = le plus récent
    const out = Object.assign({}, O, N);
    out.name = N.name || O.name || "";
    out.done = Object.assign({}, O.done, N.done);
    for (const k in O.done || {}) if (N.done && N.done[k] && O.done[k].at && (!N.done[k].at || O.done[k].at < N.done[k].at)) out.done[k] = O.done[k];
    out.tries = maxMap(O.tries, N.tries);
    out.hints = maxMap(O.hints, N.hints);
    ["code", "notes", "diff", "conf"].forEach((k) => (out[k] = Object.assign({}, O[k], N[k])));
    out.vs = Object.assign({}, O.vs, N.vs);
    out.days = Object.assign({}, O.days);
    for (const k in N.days || {}) {
      const a = O.days && O.days[k], b = N.days[k];
      if (!a) { out.days[k] = b; continue; }
      const m = Object.assign({}, a, b);
      ["a", "m"].forEach((x) => { if (a[x] != null || b[x] != null) m[x] = Math.max(a[x] || 0, b[x] || 0); });
      ["d", "r", "g"].forEach((x) => { if (a[x] || b[x]) m[x] = Math.max(+a[x] || 0, +b[x] || 0) || 1; });
      out.days[k] = m;
    }
    out.fc = Object.assign({}, O.fc);
    for (const k in N.fc || {}) if (!out.fc[k] || (N.fc[k].t || 0) >= (out.fc[k].t || 0)) out.fc[k] = N.fc[k];
    out.qz = Object.assign({}, O.qz);
    for (const k in N.qz || {}) if (!out.qz[k] || (N.qz[k].b || 0) >= (out.qz[k].b || 0)) out.qz[k] = N.qz[k];
    out.qzErr = Object.assign({}, N.qzErr || O.qzErr);
    out.jdel = Object.assign({}, O.jdel, N.jdel);
    const J = {};
    (O.journal || []).concat(N.journal || []).forEach((e) => { if (e && e.id && !out.jdel[e.id]) J[e.id] = e; }); // N après O : N gagne
    out.journal = Object.values(J).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    if (O.flameFrom && N.flameFrom) out.flameFrom = O.flameFrom < N.flameFrom ? O.flameFrom : N.flameFrom;
    if ("mission" in N) out.mission = N.mission; else delete out.mission;
    // délais : on garde le compte à rebours lancé en premier, et la date de livraison connue.
    out.chantiers = Object.assign({}, N.chantiers);
    for (const k in O.chantiers || {}) { const a = O.chantiers[k], b = out.chantiers[k]; out.chantiers[k] = !b ? a : Object.assign({}, b, a.from < b.from ? { from: a.from, end: a.end } : {}, { done: b.done || a.done }); }
    if (O.notified && N.notified) out.notified = O.notified > N.notified ? O.notified : N.notified;
    out.u = Math.max(lu, ru) || undefined;
    if (O.resetAt || N.resetAt) out.resetAt = Math.max(O.resetAt || 0, N.resetAt || 0);
    return out;
  }
  const pickPrefs = (P) => SYNC_PREFS.reduce((o, k) => (P[k] !== undefined && (o[k] = P[k]), o), { u: P.u || 0 });
  function mergePrefs(L, R) {
    if (!R || !R.u || (L.u || 0) >= R.u) return L;
    const out = Object.assign({}, L); SYNC_PREFS.forEach((k) => { if (R[k] !== undefined) out[k] = R[k]; }); out.u = R.u;
    return out;
  }

  async function syncNow(first) {
    if (!sb || !user) return;
    if (busy) { again = true; return; }
    busy = true; clearTimeout(pushT); sync.dirty = false; setSync("busy");
    try {
      const { data: row, error } = await sb.from("progress").select("data,prefs").eq("user_id", user.id).maybeSingle();
      if (error) throw error;
      const before = stable(PN.S), beforeP = stable(PN.P);
      if (row) {
        const mS = mergeState(PN.S, row.data || {}), mP = mergePrefs(PN.P, row.prefs || {});
        if (stable(mS) !== before) PN.setS(mS);
        if (stable(mP) !== beforeP) PN.setP(mP);
      }
      const data = PN.S, prefs = pickPrefs(PN.P);
      if (!row || stable(row.data) !== stable(data) || stable(row.prefs) !== stable(prefs)) {
        const { error: e2 } = await sb.from("progress").upsert({ user_id: user.id, data, prefs, updated_at: new Date().toISOString() });
        if (e2) throw e2;
      }
      sync.at = Date.now();
      setSync(sync.dirty ? "dirty" : "ok");
      if (stable(PN.S) !== before) refreshAfterMerge(first);
    } catch (e) {
      console.warn("Synchronisation :", e);
      setSync("error", frError(e));
      if (isAuthErr(e)) { /* session expirée : la bibliothèque la renouvelle d'elle-même */ }
      clearTimeout(pushT); pushT = setTimeout(syncNow, 30000);
    } finally {
      busy = false;
      if (again || sync.dirty) { again = false; clearTimeout(pushT); pushT = setTimeout(syncNow, 1500); }
    }
  }
  function refreshAfterMerge(first) {
    if (/^#defi-/.test(location.hash)) { PN.renderTop("parcours"); if (first) toast("Progression du compte récupérée."); return; }
    PN.route();
    if (first) toast("Progression synchronisée avec ton compte.");
  }

  /* ================= écran d'accueil (première visite) ================= */
  function showWelcome(startMode) {
    if (welcomeClose || user) return;
    ls.set(WELCOME_KEY, true);
    const ov = h("div", { class: "welcome-ov", role: "dialog", "aria-modal": "true", "aria-labelledby": "wlc-t" });
    const close = () => { ov.classList.add("out"); document.removeEventListener("keydown", onKey); setTimeout(() => ov.remove(), 220); welcomeClose = null; document.documentElement.classList.remove("wlc-lock"); };
    const onKey = (e) => { if (e.key === "Escape") (side.dataset.step === "name" ? close() : noAccount()); };
    welcomeClose = close;
    const side = h("div", { class: "wlc-side" });
    const nb = (n, t) => h("li", null, h("b", { text: n }), h("span", { text: t }));
    const hero = h("div", { class: "wlc-hero" },
      h("div", { class: "wlc-logo", html: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#182437"/><path d="M9 21c0-3 2-5 5-5h4c2 0 3-1 3-3V9" stroke="#4f8fd6" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M23 11c0 3-2 5-5 5h-4c-2 0-3 1-3 3v4" stroke="#f2c84b" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="21" cy="7.5" r="1.6" fill="#4f8fd6"/><circle cx="11" cy="24.5" r="1.6" fill="#f2c84b"/></svg><span>Python<b>nn</b></span>' }),
      h("div", { class: "eyebrow", text: "Bienvenue" }),
      h("h1", { id: "wlc-t", html: "Apprends Python en écrivant <em>du vrai code</em>" }),
      h("p", { class: "muted", text: "Des premières lignes aux projets professionnels : chaque défi est vérifié automatiquement dans ton navigateur, et la suite se débloque quand ton code fonctionne." }),
      h("ul", { class: "wlc-nums" }, nb(String(PN.SECTIONS.length), "sections"), nb(String(PN.ALL.length), "défis corrigés"), nb(String(PN.SECTIONS.filter((s) => s.phase >= 4).length), "grands projets"), nb("24", "épisodes audio")),
      h("pre", { class: "wlc-code", "aria-hidden": "true", html: '<span class="k">def</span> <span class="f">apprendre</span>(toi):\n    <span class="k">while</span> toi.motivation:\n        toi.code()\n    <span class="k">return</span> <span class="s">"pro"</span>' }));
    function choices() {
      side.dataset.step = "";
      const card = (cls, ic, title, text, fn, badge) => {
        const b = h("button", { type: "button", class: "wlc-choice " + cls }, h("span", { class: "wlc-ic", html: ic }), h("span", { class: "wlc-ct" }, h("b", null, title, badge ? h("i", { class: "wlc-badge", text: badge }) : null), h("small", { text })), h("span", { class: "wlc-arrow", "aria-hidden": "true", text: "→" }));
        b.addEventListener("click", fn); return b;
      };
      side.replaceChildren(
        h("h2", { text: "Comment veux-tu commencer ?" }),
        card("c1", IC.user, "Créer un compte", "Gratuit. Ta progression sur tous tes appareils, les défis entre joueurs et l'envoi de ton code sur GitHub.", () => auth("signup"), "Conseillé"),
        card("c2", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5M15 12H3"/></svg>', "Se connecter", "J'ai déjà un compte Pythonnn.", () => auth("login")),
        card("c3", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>', "Continuer sans compte", "Tout reste sur cet appareil. Tu pourras créer un compte plus tard (silhouette en haut à droite).", noAccount),
        h("p", { class: "wlc-legal muted", html: 'En continuant, tu acceptes la page <a href="#mentions" target="_blank">confidentialité</a>. Aucune publicité.' }));
      const f = side.querySelector(".wlc-choice"); if (f) f.focus();
    }
    function auth(mode) {
      const back = h("button", { type: "button", class: "linkbtn wlc-back", text: "← Retour aux choix", onclick: choices });
      side.replaceChildren(back, authPanel(mode, { bare: true, onDone: close, onPending: close }));
      const i = side.querySelector("input"); if (i) i.focus();
    }
    function noAccount() {
      if (PN.S.name) { close(); return; }
      side.dataset.step = "name";
      const inp = h("input", { type: "text", placeholder: "Ton prénom (facultatif)", maxlength: "30", autocomplete: "given-name", "aria-label": "Ton prénom" });
      const go = () => { const n = inp.value.trim(); if (n) { PN.S.name = n; PN.save(true); } close(); PN.route(); };
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
      side.replaceChildren(h("button", { type: "button", class: "linkbtn wlc-back", text: "← Retour aux choix", onclick: choices }),
        h("h2", { text: "Comment t'appelles-tu ?" }), h("p", { class: "muted", text: "Juste pour te saluer sur l'accueil. Il reste sur cet appareil." }), inp,
        h("div", { class: "row" }, h("button", { class: "btn go", type: "button", text: "C'est parti", onclick: go }), h("a", { class: "btn ghost", href: "#apropos", onclick: () => close(), text: "Comment ça marche ?" })));
      inp.focus();
    }
    ov.append(h("div", { class: "wlc-card" }, hero, side));
    ov.addEventListener("click", (e) => { if (e.target === ov) noAccount(); });
    document.addEventListener("keydown", onKey);
    document.body.append(ov); document.documentElement.classList.add("wlc-lock");
    startMode ? auth(startMode) : choices();
  }
  PN.showWelcome = showWelcome;

  /* ================= photo de profil ================= */
  function avatarEl(url, name, size) {
    const ini = String(name || "?").trim().charAt(0).toUpperCase() || "?";
    const el = h("span", { class: "avatar" + (size ? " " + size : ""), "aria-hidden": "true" });
    if (url) { const img = h("img", { alt: "", src: url, loading: "lazy" }); img.onerror = () => { el.textContent = ini; }; el.append(img); } else el.textContent = ini;
    return el;
  }
  // Recadrage carré (glisser + zoom) puis compression en WebP 256 × 256 dans le navigateur.
  function cropAvatar(file) {
    return new Promise((resolve) => {
      if (!/^image\//.test(file.type)) { toast("Choisis une image (JPG, PNG, WebP…)."); return resolve(null); }
      if (file.size > 15 * 1048576) { toast("Image trop lourde (15 Mo maximum)."); return resolve(null); }
      const url = URL.createObjectURL(file), img = new Image();
      img.onerror = () => { URL.revokeObjectURL(url); toast("Cette image ne peut pas être lue."); resolve(null); };
      img.onload = () => {
        const V = 240; let zoom = 1, ox = 0, oy = 0, done = false;
        const base = V / Math.min(img.width, img.height);
        const cv = h("canvas", { class: "av-crop", width: String(V * 2), height: String(V * 2) });
        const ctx = cv.getContext("2d");
        const clamp = () => { const sc = base * zoom, w = img.width * sc, hh = img.height * sc; ox = Math.min(0, Math.max(V - w, ox)); oy = Math.min(0, Math.max(V - hh, oy)); };
        const center = () => { const sc = base * zoom; ox = (V - img.width * sc) / 2; oy = (V - img.height * sc) / 2; };
        const draw = () => { clamp(); ctx.setTransform(2, 0, 0, 2, 0, 0); ctx.clearRect(0, 0, V, V); const sc = base * zoom; ctx.drawImage(img, ox, oy, img.width * sc, img.height * sc); };
        center(); draw();
        let drag = null;
        cv.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, ox, oy }; cv.setPointerCapture(e.pointerId); });
        cv.addEventListener("pointermove", (e) => { if (!drag) return; const r = V / cv.getBoundingClientRect().width; ox = drag.ox + (e.clientX - drag.x) * r; oy = drag.oy + (e.clientY - drag.y) * r; draw(); });
        cv.addEventListener("pointerup", () => (drag = null));
        const zr = h("input", { type: "range", min: "1", max: "3", step: "0.01", value: "1", "aria-label": "Zoom" });
        zr.addEventListener("input", () => { const c = V / 2, sc0 = base * zoom; zoom = +zr.value; const sc1 = base * zoom; ox = c - (c - ox) * (sc1 / sc0); oy = c - (c - oy) * (sc1 / sc0); draw(); });
        const end = (v) => { if (done) return; done = true; URL.revokeObjectURL(url); resolve(v); };
        const close = PN.modal((close) => {
          const ok = h("button", { class: "btn go", type: "button", text: "Utiliser cette photo" });
          ok.addEventListener("click", () => {
            const out = h("canvas", { width: "256", height: "256" }), o = out.getContext("2d"), k = 256 / V, sc = base * zoom;
            o.imageSmoothingQuality = "high"; o.drawImage(img, ox * k, oy * k, img.width * sc * k, img.height * sc * k);
            const tryType = (type, q) => new Promise((r) => out.toBlob((b) => r(b && b.type === type ? b : null), type, q));
            (async () => { let b = await tryType("image/webp", 0.86); if (!b) b = await tryType("image/jpeg", 0.86); close(); end(b); })();
          });
          return [h("div", { class: "eyebrow", text: "Photo de profil" }), h("h2", { text: "Cadre ta photo" }),
            h("p", { class: "muted", text: "Fais glisser l'image et règle le zoom." }), h("div", { class: "av-crop-wrap" }, cv), zr,
            h("div", { class: "actions" }, h("button", { class: "btn ghost", type: "button", text: "Annuler", onclick: () => { close(); end(null); } }), ok)];
        });
        const ov = document.querySelector(".overlay:last-of-type");
        if (ov) new MutationObserver((m, o) => { if (!ov.isConnected) { o.disconnect(); end(null); } }).observe(document.body, { childList: true });
      };
      img.src = url;
    });
  }
  async function removeAvatarFiles(except) {
    try {
      const { data } = await sb.storage.from("avatars").list(user.id, { limit: 50 });
      const names = (data || []).map((f) => user.id + "/" + f.name).filter((n) => n !== except);
      if (names.length) await sb.storage.from("avatars").remove(names);
    } catch (e) {}
  }
  async function setAvatar(blob) {
    const path = user.id + "/photo-" + Date.now() + (blob.type === "image/webp" ? ".webp" : ".jpg");
    const up = await sb.storage.from("avatars").upload(path, blob, { contentType: blob.type, cacheControl: "31536000", upsert: false });
    if (up.error) throw up.error;
    const url = sb.storage.from("avatars").getPublicUrl(path).data.publicUrl;
    const { error } = await sb.from("profiles").update({ avatar_url: url }).eq("id", user.id);
    if (error) throw error;
    profile = Object.assign(profile || {}, { avatar_url: url }); ls.set(AV_KEY, url); paintAcct();
    removeAvatarFiles(path);
  }
  async function clearAvatar() {
    const { error } = await sb.from("profiles").update({ avatar_url: null }).eq("id", user.id);
    if (error) throw error;
    profile = Object.assign(profile || {}, { avatar_url: null }); ls.del(AV_KEY); paintAcct();
    removeAvatarFiles(null);
  }
  function avatarRow() {
    const pic = h("div", { class: "av-big" }, avatarEl(profile && profile.avatar_url, (profile && profile.pseudo) || (user.user_metadata || {}).first_name, "lg"));
    const input = h("input", { type: "file", accept: "image/*", hidden: true });
    const pick = h("button", { class: "btn small", type: "button", text: profile && profile.avatar_url ? "Changer" : "Ajouter une photo" });
    const rm = h("button", { class: "btn small ghost", type: "button", text: "Retirer", hidden: !(profile && profile.avatar_url) });
    pick.addEventListener("click", () => input.click());
    input.addEventListener("change", async () => {
      const f = input.files && input.files[0]; input.value = ""; if (!f) return;
      const blob = await cropAvatar(f); if (!blob) return;
      await busyBtn(pick, "Envoi…", async () => {
        try { await setAvatar(blob); toast("Photo de profil enregistrée."); PN.route(); }
        catch (e) { toast(/bucket|not found|avatar_url|row-level/i.test(e.message || "") ? "Les photos ne sont pas encore activées sur le site (mise à jour n°2 du SQL à lancer dans Supabase)." : frError(e)); }
      });
    });
    rm.addEventListener("click", () => busyBtn(rm, "…", async () => { try { await clearAvatar(); toast("Photo retirée."); PN.route(); } catch (e) { toast(frError(e)); } }));
    return row("Photo de profil", "Facultative. Visible par les autres joueurs (classement, défis). Recadrée en carré et allégée avant l'envoi.", pic, pick, rm, input);
  }

  /* ================= pseudo ================= */
  async function pseudoFree(p) {
    if (!sb || !PSEUDO_RE.test(p)) return false;
    try { const { data, error } = await sb.rpc("pseudo_disponible", { p }); return error ? null : !!data; } catch (e) { return null; }
  }
  // Champ « Pseudo » qui dit en direct s'il est libre.
  function pseudoField(value, current) {
    const inp = h("input", { id: "f-pseudo", name: "pseudo", type: "text", value: value || "", maxlength: "20", minlength: "3", required: true, autocomplete: "nickname", spellcheck: "false", autocapitalize: "off", placeholder: "ex. lea_codeuse" });
    const hint = h("small", { class: "acc-hint", "aria-live": "polite", text: PSEUDO_HELP });
    let t = null, seq = 0;
    const check = async () => {
      const p = inp.value.trim(), my = ++seq;
      inp.dataset.ok = "";
      if (!p) { hint.textContent = PSEUDO_HELP; hint.className = "acc-hint"; return; }
      if (!PSEUDO_RE.test(p)) { hint.textContent = PSEUDO_HELP; hint.className = "acc-hint err"; inp.dataset.ok = "0"; return; }
      if (current && p.toLowerCase() === current.toLowerCase()) { hint.textContent = "C'est ton pseudo actuel."; hint.className = "acc-hint"; inp.dataset.ok = "1"; return; }
      hint.textContent = "Vérification…"; hint.className = "acc-hint";
      const free = await pseudoFree(p); if (my !== seq) return;
      if (free === false) { hint.textContent = "« " + p + " » est déjà pris : essaie une variante."; hint.className = "acc-hint err"; inp.dataset.ok = "0"; }
      else { hint.textContent = free ? "« " + p + " » est libre !" : PSEUDO_HELP; hint.className = "acc-hint" + (free ? " ok" : ""); inp.dataset.ok = free ? "1" : ""; }
    };
    inp.addEventListener("input", () => { clearTimeout(t); t = setTimeout(check, 350); });
    inp.check = check;
    const wrap = h("label", { class: "acc-field", for: "f-pseudo" }, h("span", { text: "Pseudo (visible par les autres joueurs)" }), inp, hint);
    wrap.input = inp;
    return wrap;
  }

  /* ================= page Compte ================= */
  PN.views.compte = () => ({ node: viewAccount(), view: "compte" });
  const field = (label, attrs) => {
    const id = "f-" + attrs.name;
    return h("label", { class: "acc-field", for: id }, h("span", { text: label }), h("input", Object.assign({ id, required: true }, attrs)));
  };
  const pwField = (label, name, auto) => {
    const inp = h("input", { id: "f-" + name, name, type: "password", minlength: auto === "new-password" ? "8" : null, required: true, autocomplete: auto });
    const eye = h("button", { type: "button", class: "acc-eye", text: "Voir", "aria-label": "Afficher le mot de passe" });
    eye.addEventListener("click", () => { const show = inp.type === "password"; inp.type = show ? "text" : "password"; eye.textContent = show ? "Cacher" : "Voir"; });
    return h("label", { class: "acc-field", for: "f-" + name }, h("span", { text: label }), h("div", { class: "acc-pw" }, inp, eye));
  };
  const msgBox = () => h("div", { class: "acc-msg", role: "status", "aria-live": "polite" });
  const say = (box, text, ok) => { box.textContent = text || ""; box.className = "acc-msg" + (text ? (ok ? " ok" : " err") : ""); };
  async function busyBtn(btn, label, fn) {
    const old = btn.textContent; btn.disabled = true; btn.textContent = label;
    try { return await fn(); } finally { btn.disabled = false; btn.textContent = old; }
  }

  function viewAccount() {
    const v = h("section", { class: "view acc" });
    v.append(h("div", null, h("div", { class: "eyebrow", text: user ? "Compte" : "Facultatif" }), h("h1", { style: "margin-top:6px", text: user ? "Mon compte" : "Ton compte Pythonnn" }),
      h("p", { class: "muted", style: "max-width:65ch;margin-top:6px", text: user ? "Ta progression est enregistrée dans ton compte et se met à jour sur tous tes appareils." : "Crée un compte gratuit pour retrouver ta progression sur ton ordinateur, ta tablette et ton téléphone, et pour affronter d'autres joueurs. Sans compte, le site marche aussi : tout reste sur cet appareil." })));
    if (!ready()) { v.append(h("div", { class: "panel" }, h("p", { text: "Les comptes ne sont pas disponibles pour le moment : vérifie ta connexion internet, puis recharge la page." }))); return v; }
    if (recovering && user) { v.append(recoveryPanel()); return v; }
    if (!user) { v.append(authPanel()); return v; }
    v.append(profilePanel(), syncPanel(), ghPanel(), securityPanel());
    return v;
  }

  function authPanel(startMode, opts) {
    opts = opts || {};
    let mode = startMode || authMode;
    const wrap = h("div", { class: "panel acc-auth" + (opts.bare ? " bare" : "") });
    function render() {
      const msg = msgBox();
      const tabs = h("div", { class: "seg acc-tabs", role: "radiogroup", "aria-label": "Choisir" },
        [["signup", "Créer un compte"], ["login", "Se connecter"]].map(([k, l]) => h("button", { type: "button", role: "radio", "aria-checked": String(mode === k), text: l, onclick: () => { mode = k; render(); } })));
      let form;
      if (mode === "signup") {
        form = h("form", { class: "acc-form", novalidate: false },
          h("div", { class: "acc-two" }, field("Prénom", { name: "first", type: "text", autocomplete: "given-name", maxlength: "40" }), field("Nom", { name: "last", type: "text", autocomplete: "family-name", maxlength: "40" })),
          pseudoField(""),
          field("Adresse email", { name: "email", type: "email", autocomplete: "email", inputmode: "email" }),
          pwField("Mot de passe (8 caractères minimum)", "password", "new-password"),
          h("label", { class: "acc-check" }, h("input", { type: "checkbox", name: "ok", required: true }), h("span", { html: "J'ai lu la page <a href=\"#mentions\" target=\"_blank\">confidentialité</a> : seuls mon pseudo et mes résultats aux défis sont visibles par les autres membres (jamais mon nom ni mon email)." })),
          h("button", { class: "btn go", type: "submit", text: "Créer mon compte" }), msg);
        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          const f = form.elements, first = f.first.value.trim(), last = f.last.value.trim(), pseudo = f.pseudo.value.trim(), email = f.email.value.trim(), pw = f.password.value;
          if (!first || !last) return say(msg, "Indique ton prénom et ton nom (ils restent privés).");
          if (!PSEUDO_RE.test(pseudo)) { f.pseudo.focus(); return say(msg, "Choisis un pseudo : " + PSEUDO_HELP); }
          if (pw.length < 8) return say(msg, "Mot de passe trop court : 8 caractères minimum.");
          if (!f.ok.checked) return say(msg, "Coche la case pour confirmer que tu as lu la page confidentialité.");
          await busyBtn(form.querySelector("button[type=submit]"), "Création…", async () => {
            if ((await pseudoFree(pseudo)) === false) { f.pseudo.focus(); f.pseudo.check && f.pseudo.check(); return say(msg, "Ce pseudo est déjà pris : choisis-en un autre."); }
            const { data, error } = await sb.auth.signUp({ email, password: pw, options: { data: { first_name: first, last_name: last, pseudo }, emailRedirectTo: SITE } });
            if (error) return say(msg, frError(error));
            if (data && data.user && Array.isArray(data.user.identities) && !data.user.identities.length) return say(msg, frError("User already registered"));
            if (!PN.S.name) { PN.S.name = first; PN.save(true); }
            if (!data.session) {
              say(msg, "Presque fini, " + first + " : ouvre l'email que tu viens de recevoir et clique sur le lien pour activer ton compte (regarde aussi dans les spams). Ouvre-le de préférence sur cet appareil, dans ce navigateur.", true); msg.append(" ", resendBtn(email, msg));
              if (opts.onPending) msg.append(h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "btn ghost", type: "button", text: "Explorer le site en attendant", onclick: opts.onPending })));
              return;
            }
            toast("Bienvenue " + first + " ! Ton compte est créé."); PN.Sfx && PN.Sfx.play && PN.Sfx.play("success"); opts.onDone && opts.onDone();
          });
        });
      } else {
        const forgot = h("button", { type: "button", class: "linkbtn", text: "Mot de passe oublié ?" });
        form = h("form", { class: "acc-form" },
          field("Adresse email", { name: "email", type: "email", autocomplete: "email", inputmode: "email" }),
          pwField("Mot de passe", "password", "current-password"),
          h("div", { class: "row" }, h("button", { class: "btn go", type: "submit", text: "Se connecter" }), h("div", { class: "spacer" }), forgot), msg);
        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          const email = form.elements.email.value.trim(), pw = form.elements.password.value;
          await busyBtn(form.querySelector("button[type=submit]"), "Connexion…", async () => {
            const { error } = await sb.auth.signInWithPassword({ email, password: pw });
            if (error) { say(msg, frError(error)); if (/not confirmed/i.test(error.message || "")) msg.append(" ", resendBtn(email, msg)); return; }
            toast("Te revoilà ! Synchronisation de ta progression…"); opts.onDone && opts.onDone();
          });
        });
        forgot.addEventListener("click", async () => {
          const email = form.elements.email.value.trim();
          if (!/.+@.+\..+/.test(email)) { say(msg, "Écris d'abord ton adresse email dans le champ ci-dessus."); form.elements.email.focus(); return; }
          await busyBtn(forgot, "Envoi…", async () => {
            const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: SITE });
            say(msg, error ? frError(error) : "Si un compte existe pour cette adresse, un email vient de partir. Ouvre le lien dans CE navigateur pour choisir un nouveau mot de passe (regarde aussi dans les spams).", !error);
          });
        });
      }
      wrap.replaceChildren(...(opts.head ? [opts.head] : []), tabs, form, opts.bare ? "" :
        h("ul", { class: "acc-perks" },
          h("li", { html: IC.cloud + "<span>Ta progression sur tous tes appareils, fusionnée avec celle de cet appareil.</span>" }),
          h("li", { html: IC.swords + "<span>Les défis entre joueurs et le classement.</span>" }),
          h("li", { html: IC.gh + "<span>L'envoi de ton code vers ton GitHub en un clic.</span>" })));
    }
    render();
    return wrap;
  }

  function resendBtn(email, msg) {
    const b = h("button", { type: "button", class: "linkbtn", style: "text-decoration:underline", text: "Renvoyer l'email" });
    b.addEventListener("click", () => busyBtn(b, "Envoi…", async () => {
      const { error } = await sb.auth.resend({ type: "signup", email, options: { emailRedirectTo: SITE } });
      say(msg, error ? frError(error) : "Email renvoyé à " + email + ". Regarde aussi dans les spams.", !error);
    }));
    return b;
  }
  function recoveryPanel() {
    const msg = msgBox();
    const form = h("form", { class: "panel acc-form" }, h("h2", { text: "Choisis un nouveau mot de passe" }), pwField("Nouveau mot de passe (8 caractères minimum)", "newpw", "new-password"),
      h("button", { class: "btn go", type: "submit", text: "Enregistrer" }), msg);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const pw = form.elements.newpw.value; if (pw.length < 8) return say(msg, "8 caractères minimum.");
      await busyBtn(form.querySelector("button"), "Enregistrement…", async () => {
        const { error } = await sb.auth.updateUser({ password: pw });
        if (error) return say(msg, frError(error));
        recovering = false; toast("Mot de passe changé : tu es connecté."); PN.route();
      });
    });
    return form;
  }

  const panel = (icon, title, ...rows) => h("div", { class: "panel set-panel" }, h("h2", { html: '<span class="set-ic">' + icon + "</span>" + PN.esc(title) }), ...rows);
  const row = (title, desc, ...ctl) => h("div", { class: "set-row" }, h("div", { class: "set-txt" }, h("b", { text: title }), desc ? h("span", { class: "muted", html: desc }) : null), h("div", { class: "set-ctl" }, ...ctl));

  function profilePanel() {
    const meta = user.user_metadata || {};
    const first = h("input", { type: "text", value: meta.first_name || "", maxlength: "40", "aria-label": "Prénom", autocomplete: "given-name" });
    const last = h("input", { type: "text", value: meta.last_name || "", maxlength: "40", "aria-label": "Nom", autocomplete: "family-name" });
    const saveName = h("button", { class: "btn small", type: "button", text: "Enregistrer" });
    saveName.addEventListener("click", () => busyBtn(saveName, "…", async () => {
      if (!first.value.trim() || !last.value.trim()) { toast("Le prénom et le nom sont obligatoires."); return; }
      const { error } = await sb.auth.updateUser({ data: { first_name: first.value.trim(), last_name: last.value.trim() } });
      toast(error ? frError(error) : "Nom enregistré.");
    }));
    const pf = pseudoField((profile && profile.pseudo) || "", profile && profile.pseudo), pseudo = pf.input;
    pf.classList.add("acc-inline"); pf.querySelector("span").remove(); pseudo.setAttribute("aria-label", "Pseudo");
    const savePseudo = h("button", { class: "btn small", type: "button", text: "Enregistrer" });
    savePseudo.addEventListener("click", () => busyBtn(savePseudo, "…", async () => {
      const p = pseudo.value.trim();
      if (profile && p === profile.pseudo) { toast("C'est déjà ton pseudo."); return; }
      if (!PSEUDO_RE.test(p)) { toast("Pseudo : " + PSEUDO_HELP); return; }
      const { error } = await sb.from("profiles").update({ pseudo: p }).eq("id", user.id);
      if (!error) { profile = Object.assign(profile || {}, { pseudo: p }); sb.auth.updateUser({ data: { pseudo: p } }).catch(() => {}); pseudo.check(); }
      toast(error ? frError(error) : "Pseudo enregistré : « " + p + " ».");
    }));
    if (!profile) loadProfile().then((p) => { if (p && !pseudo.value) { pseudo.value = p.pseudo; } });
    return panel(IC.user, "Profil",
      avatarRow(),
      row("Adresse email", PN.esc(user.email || ""), null),
      row("Prénom et nom", "Privés : jamais montrés aux autres membres.", first, last, saveName),
      row("Pseudo", "Unique : c'est ce que les autres joueurs voient dans les défis et le classement.", pf, savePseudo));
  }

  function syncLine() {
    const t = sync.state === "error" ? "Échec : " + sync.msg : sync.state === "busy" ? "Synchronisation en cours…" : sync.state === "dirty" ? "Modifications en attente d'envoi…" : sync.at ? "À jour (" + ago(sync.at) + ")." : "Pas encore synchronisée.";
    return h("span", { id: "syncLine", class: "acc-sync", "data-s": sync.state, text: t });
  }
  function syncPanel() {
    const now = h("button", { class: "btn small", type: "button", text: "Synchroniser maintenant" });
    now.addEventListener("click", () => syncNow());
    return panel(IC.cloud, "Synchronisation",
      row("État", "Chaque modification est envoyée quelques secondes plus tard ; à l'ouverture du site, les progrès faits ailleurs sont récupérés et fusionnés (rien n'est perdu : défis réussis, journal, jours de la flamme…).", syncLine(), now),
      row("Ce qui est synchronisé", "Défis réussis, code, notes, journal, flamme, et tes réglages d'affichage (thème, taille du texte, sons…). La musique ajoutée reste sur chaque appareil.", null));
  }

  function securityPanel() {
    const pw = h("input", { type: "password", minlength: "8", placeholder: "Nouveau mot de passe", autocomplete: "new-password", "aria-label": "Nouveau mot de passe" });
    const pwBtn = h("button", { class: "btn small", type: "button", text: "Changer" });
    pwBtn.addEventListener("click", () => busyBtn(pwBtn, "…", async () => {
      if (pw.value.length < 8) { toast("8 caractères minimum."); return; }
      const { error } = await sb.auth.updateUser({ password: pw.value });
      if (!error) pw.value = "";
      toast(error ? frError(error) : "Mot de passe changé.");
    }));
    const out = h("button", { class: "btn small ghost", type: "button", text: "Se déconnecter" });
    out.addEventListener("click", () => busyBtn(out, "…", async () => {
      if (sync.dirty) await syncNow();
      await sb.auth.signOut({ scope: "local" });
      toast("Déconnecté. Ta progression reste aussi sur cet appareil.");
    }));
    const del = h("button", { class: "btn small danger", type: "button", text: "Supprimer mon compte" });
    del.addEventListener("click", () => PN.modal((close) => {
      const inp = h("input", { type: "text", placeholder: "SUPPRIMER", "aria-label": "Écris SUPPRIMER pour confirmer" });
      const go = h("button", { class: "btn danger", type: "button", text: "Supprimer définitivement" });
      go.addEventListener("click", () => busyBtn(go, "Suppression…", async () => {
        if (inp.value.trim().toUpperCase() !== "SUPPRIMER") { toast("Écris SUPPRIMER pour confirmer."); return; }
        await removeAvatarFiles(null);
        const { error } = await sb.rpc("supprimer_mon_compte");
        if (error) { toast(frError(error)); return; }
        ls.del(GH_KEY); ls.del(AV_KEY); await sb.auth.signOut({ scope: "local" }); close(); toast("Ton compte et ses données en ligne sont supprimés.");
      }));
      return [h("div", { class: "eyebrow", text: "Attention" }), h("h2", { text: "Supprimer ton compte ?" }),
        h("p", { class: "muted", text: "Ton compte, ta progression en ligne, ton pseudo et tes résultats aux défis seront effacés tout de suite, sans retour possible. La copie de ta progression sur cet appareil reste en place." }),
        inp, h("div", { class: "actions" }, h("button", { class: "btn ghost", type: "button", text: "Annuler", onclick: close }), go)];
    }));
    return panel('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>', "Sécurité",
      row("Mot de passe", null, pw, pwBtn),
      row("Se déconnecter", "Sur cet appareil seulement.", out),
      row("Supprimer mon compte", "Efface ton compte et toutes ses données en ligne (RGPD).", del));
  }

  /* ================= GitHub ================= */
  // Le code va dans un dépôt choisi par l'utilisateur (ou créé pour lui), rangé comme dans le livre :
  // chapitre-06/6.2-compteur-de-fichier.py, gitpulse/etape-1-….py, avec des README de qualité « portfolio ».
  const gh = () => ls.get(GH_KEY, null);
  const ghRepoName = () => (gh() && gh().repo) || null;
  const ghSet = (patch) => { const g = Object.assign(gh() || {}, patch); ls.set(GH_KEY, g); return g; };
  const MARK = "<!-- pythonnn -->";
  const b64 = (s) => btoa(unescape(encodeURIComponent(s)));
  const unb64 = (s) => { try { return decodeURIComponent(escape(atob(String(s).replace(/\s/g, "")))); } catch (e) { return ""; } };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  async function ghApi(path, opts = {}) {
    const g = gh(); if (!g || !g.token) throw new Error("GitHub n'est pas connecté.");
    const res = await fetch("https://api.github.com" + path, Object.assign({}, opts, {
      headers: Object.assign({ Accept: "application/vnd.github+json", Authorization: "Bearer " + g.token, "X-GitHub-Api-Version": "2022-11-28" }, opts.body ? { "Content-Type": "application/json" } : {}),
    }));
    if (res.status === 401) { const g2 = gh(); if (g2) { delete g2.token; ls.set(GH_KEY, g2); } throw new Error("L'accès GitHub a expiré ou a été retiré : reconnecte GitHub depuis la page Compte."); }
    if (res.status === 204) return null;
    const body = await res.json().catch(() => ({}));
    if (!res.ok) { const e = new Error(body.message || "Erreur GitHub " + res.status); e.status = res.status; throw e; }
    return body;
  }
  function captureGhToken(token) {
    const g = gh() || {};
    if (g.token === token) return;
    ls.set(GH_KEY, Object.assign(g, { token }));
    fetch("https://api.github.com/user", { headers: { Authorization: "Bearer " + token, Accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : null)).then((u) => {
        if (!u || !u.login) return;
        const old = gh() || {};
        // Autre compte GitHub que la dernière fois : le dépôt choisi ne lui appartient pas.
        ls.set(GH_KEY, Object.assign(old, { login: u.login }, old.login && old.login !== u.login ? { repo: null, branch: null, dir: "", own: false } : {}));
        if (/^#compte/.test(location.hash)) PN.route();
      }).catch(() => {});
  }
  function afterGhReturn(session) {
    const back = ls.get("pythonnn:ghback", "#compte"); ls.del("pythonnn:ghback");
    setTimeout(() => {
      const g = gh();
      if (g && g.token) toast(g.repo ? "GitHub est connecté : tu peux envoyer ton code." : "GitHub est connecté ! Au premier envoi, tu choisiras le dépôt où ranger ton code.");
      else if (session) toast("GitHub est relié à ton compte. Clique encore une fois sur « Connecter GitHub » pour autoriser l'envoi du code.");
      if (location.hash !== back) location.hash = back; else PN.route();
    }, 600);
  }
  async function connectGitHub() {
    if (!user) { location.hash = "#compte"; toast("Connecte-toi d'abord à ton compte Pythonnn."); return; }
    ls.set("pythonnn:ghback", location.hash || "#compte");
    const linked = (user.identities || []).some((i) => i.provider === "github");
    const options = { redirectTo: SITE + "?gh=1", scopes: GH_SCOPE };
    const { error } = linked ? await sb.auth.signInWithOAuth({ provider: "github", options }) : await sb.auth.linkIdentity({ provider: "github", options });
    if (error) { ls.del("pythonnn:ghback"); toast(frError(error)); }
  }
  async function ghLogin() {
    const g = gh(); if (!g || !g.token) throw new Error("GitHub n'est pas connecté.");
    if (!g.login) { const u = await ghApi("/user"); return ghSet({ login: u.login }); }
    return g;
  }

  /* ----- noms des fichiers, comme dans le livre ----- */
  const pad2 = (n) => String(n).padStart(2, "0");
  const slug = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48).replace(/-+$/, "") || "code";
  const isProject = (s) => s.n > 15;
  const sChals = (s) => PN.ALL.filter((x) => x.section === s);
  const DEPOTS = { s16: "gitpulse", s17: "observatoire-donnees", s18: "neon-escape", s19: "pybot-discord", s20: "habitapi", s21: "sentimetre", s22: "pyapprendre", s23: "portfolio", s24: "assistant-emploi", s25: "detection-fraude", s26: "surveillance-sites", s27: "assistant-documents", s28: "finances-perso", s29: "reservation-restaurant" };
  const projSlug = (s) => { if (DEPOTS[s.id]) return DEPOTS[s.id]; const m = /\(([a-z0-9-]+)\)\s*$/.exec(s.title || ""); return m ? m[1] : "projet-" + (s.n - 15); };
  const projName = (s) => String(s.title || "").replace(/^Projet \d+\s*:\s*/, "").replace(/\s*\([a-z0-9-]+\)\s*$/, "");
  const shortTitle = (c) => String(c.title || "").split("·").slice(1).join("·").trim() || c.title;
  const bookNum = (c) => { const m = /(\d+\.\d+)/.exec(c.title || ""); return m ? m[1] : null; };
  const ghDir = (g) => ((g && g.dir) || "").replace(/^\/+|\/+$/g, "");
  const inDir = (g, p) => (ghDir(g) ? ghDir(g) + "/" : "") + p;
  const folderOf = (s) => (isProject(s) ? projSlug(s) : "chapitre-" + pad2(s.n));
  function relPath(c) {
    const s = c.section;
    if (isProject(s)) return folderOf(s) + "/etape-" + (c.ci + 1) + "-" + slug(shortTitle(c)) + ".py";
    return folderOf(s) + "/" + (bookNum(c) || "ex" + (c.ci + 1)) + "-" + slug(shortTitle(c)) + ".py";
  }
  const ghPath = (c, g) => inDir(g || gh(), relPath(c));
  const kindOf = (c) => (isProject(c.section) ? "Projet " + (c.section.n - 15) + " · étape " + (c.ci + 1) : c.type === "exercice" ? "Exercice" : c.type === "projet" ? "Projet" : "Mini-projet");
  const chapLabel = (s) => (isProject(s) ? "Projet " + (s.n - 15) + " : " + projName(s) : "Chapitre " + s.n + " : " + s.title);
  const fileFor = (c, code, g) => ({ path: ghPath(c, g), content:
    "# " + c.title + "\n# Maîtriser Python · " + chapLabel(c.section) + "\n# " + (PN.isDone(c.id) ? "Statut : réussi (tous les tests automatiques passent)" : "Statut : en cours") +
    "\n# Écrit et vérifié sur Pythonnn : https://pythonnn-eight.vercel.app/#defi-" + c.id + "\n\n" + String(code || "").replace(/\s+$/, "") + "\n" });
  const vscodeUrl = (g, path) => "https://vscode.dev/github/" + g.login + "/" + g.repo + (path ? "/blob/" + (g.branch || "main") + "/" + path : "");
  const repoUrl = (g) => "https://github.com/" + g.login + "/" + g.repo;
  function startersOf(c) { const X = window.EXTRA && window.EXTRA[c.id]; return [c.starter, X && X.starter, X && X.prev].filter(Boolean).map((s) => s.trim()); }
  const hasCode = (c) => { const code = PN.S.code[c.id]; return !!(code && code.trim() && !startersOf(c).includes(code.trim())); };

  /* ----- README de qualité portfolio (régénérés à chaque envoi) ----- */
  const PARTS = [["Les bases", 1, 6], ["Le niveau intermédiaire", 7, 10], ["POO et Python avancé", 11, 15]];
  const badge = (label, msg, color, logo) => "![" + label + "](https://img.shields.io/badge/" + encodeURIComponent(label.replace(/-/g, "--").replace(/ /g, "_")) + "-" + encodeURIComponent(msg.replace(/-/g, "--").replace(/ /g, "_")) + "-" + color + (logo ? "?logo=" + logo + "&logoColor=white" : "") + ")";
  const bar = (k, n) => { const f = n ? Math.round((k / n) * 20) : 0; return "`" + "█".repeat(f) + "░".repeat(20 - f) + "` " + (n ? Math.round((k / n) * 100) : 0) + " %"; };
  const plain = (t) => String(t || "").replace(/\*\*|`/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
  const cell = (t) => String(t).replace(/\|/g, "-");
  const mdLink = (text, path) => "[" + cell(text) + "](" + encodeURI(path) + ")";
  const stat = (c) => (PN.isDone(c.id) ? "✅ réussi" : "🚧 en cours");
  const today = () => new Date().toLocaleDateString((window.I18N && I18N.lang === "en" ? "en-GB" : window.I18N && I18N.lang === "de" ? "de-DE" : "fr-FR"), { day: "numeric", month: "long", year: "numeric" });

  function readmeRoot(g, has) {
    const secs = PN.SECTIONS, all = PN.ALL;
    const done = all.filter((c) => PN.isDone(c.id)).length;
    const chapIn = secs.filter((s) => !isProject(s) && sChals(s).some(has)), projIn = secs.filter((s) => isProject(s) && sChals(s).some(has));
    const chapDone = secs.filter((s) => !isProject(s) && sChals(s).every((c) => PN.isDone(c.id))).length;
    const projDone = secs.filter((s) => isProject(s) && sChals(s).every((c) => PN.isDone(c.id))).length;
    const nFiles = all.filter(has).length;
    const L = [MARK, "# Python : du premier script aux projets professionnels", "",
      badge("Python", "3.10+", "3776AB", "python") + " " + badge("défis réussis", done + "/" + all.length, "46c48a") + " " + badge("projets", projDone + "/8", "f2c84b") + " " + badge("code", "vérifié par des tests", "4f8fd6"), "",
      "> Mon parcours pour maîtriser Python, chapitre par chapitre : " + nFiles + " programme" + (nFiles > 1 ? "s" : "") + " écrit" + (nFiles > 1 ? "s" : "") + " à la main, puis vérifié" + (nFiles > 1 ? "s" : "") + " par des tests automatiques, jusqu'à des projets complets (outil en ligne de commande, analyse de données, jeu avec IA, bot, API REST, apprentissage automatique, site web).", "",
      "## En bref", "",
      "| | Avancement |", "|---|---|",
      "| Défis réussis | " + done + " / " + all.length + " " + bar(done, all.length) + " |",
      "| Chapitres terminés | " + chapDone + " / 15 |",
      "| Grands projets terminés | " + projDone + " / 8 |", ""];
    if (projIn.length) {
      L.push("## Projets", "");
      projIn.forEach((s) => {
        const d = sChals(s).filter((c) => PN.isDone(c.id)).length;
        L.push("### " + mdLink(projName(s), inDirRel(g, folderOf(s)) + "/"), "", plain(s.goal), "", "Étapes réussies : **" + d + " / " + sChals(s).length + "** · " + mdLink("voir le code", inDirRel(g, folderOf(s)) + "/README.md"), "");
      });
    }
    if (chapIn.length) {
      L.push("## Exercices et mini-projets", "", "Rangés comme dans le livre : le dossier `chapitre-06` contient les exercices 6.x du chapitre 6, et chaque fichier porte le numéro de l'exercice.", "");
      PARTS.forEach(([name, a, b]) => {
        const ss = chapIn.filter((s) => s.n >= a && s.n <= b); if (!ss.length) return;
        L.push("### " + name, "", "| Chapitre | Notions | Programmes |", "|---|---|---|");
        ss.forEach((s) => {
          const cs = sChals(s).filter(has), d = cs.filter((c) => PN.isDone(c.id)).length;
          L.push("| " + mdLink(String(s.n), inDirRel(g, folderOf(s)) + "/") + " | " + cell(s.title) + " | " + cs.length + " (" + d + " réussi" + (d > 1 ? "s" : "") + ") |");
        });
        L.push("");
      });
    }
    L.push("## Compétences mises en pratique", "",
      ...[["Bases solides", "variables, conditions, boucles, listes, dictionnaires, fonctions, fichiers, gestion des erreurs, JSON et CSV", 1, 6],
        ["Code professionnel", "code « pythonique », modules et environnements virtuels, PEP 8, tests avec pytest, débogage, bibliothèque standard", 7, 10],
        ["Programmation objet", "classes, héritage, polymorphisme, composition, méthodes spéciales, dataclasses", 11, 13],
        ["Python avancé", "itérateurs, générateurs, décorateurs, gestionnaires de contexte, SQL (SQLite) et API web", 14, 15],
        ["Projets réels", "ligne de commande, analyse de données, algorithmes (A*), bot, API REST, apprentissage automatique, site web et mise en ligne", 16, 23]]
        .filter(([, , a, b]) => secs.some((s) => s.n >= a && s.n <= b && sChals(s).some(has))).map(([t, d]) => "- **" + t + "** : " + d), "",
      "## Lancer le code", "", "```bash", "git clone " + repoUrl(g) + ".git", "cd " + g.repo + (ghDir(g) ? "/" + ghDir(g) : ""), "python " + (chapIn.length ? relPath(sChals(chapIn[0]).find(has)) : projIn.length ? relPath(sChals(projIn[0]).find(has)) : "chapitre-01/1.1-presentation.py"), "```", "",
      "Il faut Python 3.10 ou plus récent. Certains projets utilisent des bibliothèques externes (pytest, pygame, flask…) : le README de leur dossier l'indique.", "",
      "## Méthode", "",
      "Chaque programme suit le livre **« Maîtriser Python, de zéro au niveau professionnel »** et a été écrit sur [Pythonnn](https://pythonnn-eight.vercel.app), où des tests automatiques le vérifient. « ✅ réussi » signifie que tous les tests passent ; « 🚧 en cours », que le travail continue.", "",
      "---", "", "<sub>Mis à jour le " + today() + " depuis Pythonnn.</sub>", "");
    return L.join("\n");
  }
  const inDirRel = (g, p) => p; // les liens d'un README sont relatifs à son dossier
  function readmeFolder(s, has) {
    const cs = sChals(s).filter(has), d = sChals(s).filter((c) => PN.isDone(c.id)).length;
    const L = [MARK];
    if (isProject(s)) {
      L.push("# " + projName(s), "", "> " + plain(s.goal), "", "Projet " + (s.n - 15) + " du livre « Maîtriser Python ». Étapes réussies : **" + d + " / " + sChals(s).length + "**.", "", "## Étapes", "", "| Étape | Fichier | Statut |", "|---|---|---|");
      sChals(s).forEach((c, i) => L.push("| " + (i + 1) + " · " + cell(shortTitle(c)) + " | " + (has(c) ? mdLink(relPath(c).split("/").pop(), relPath(c).split("/").pop()) : "à venir") + " | " + (has(c) ? stat(c) : "") + " |"));
    } else {
      L.push("# Chapitre " + s.n + " · " + s.title, "", "> " + plain(s.goal), "", "Défis réussis : **" + d + " / " + sChals(s).length + "**.", "", "| N° | Programme | Type | Statut |", "|---|---|---|---|");
      cs.forEach((c) => L.push("| " + (bookNum(c) || "") + " | " + mdLink(shortTitle(c), relPath(c).split("/").pop()) + " | " + kindOf(c) + " | " + stat(c) + " |"));
    }
    const pts = ((s.lesson && s.lesson.points) || []).filter((p) => !/Chapitre 0|installe Python/i.test(p)).slice(0, 6).map((p) => "- " + String(p).replace(/\n/g, " "));
    if (pts.length) L.push("", "## Ce que ce " + (isProject(s) ? "projet" : "chapitre") + " met en pratique", "", ...pts);
    L.push("", "Pour lancer un programme : `python " + (cs[0] ? relPath(cs[0]).split("/").pop() : "nom-du-fichier.py") + "` depuis ce dossier.", "", "<sub>Mis à jour le " + today() + " depuis Pythonnn.</sub>", "");
    return L.join("\n");
  }
  // Tous les fichiers à envoyer : code (ids donnés ou tout), plus les README à jour.
  function buildFiles(g, ids, existing) {
    const sent = new Set(ids ? ids : PN.ALL.filter(hasCode).map((c) => c.id));
    const files = [];
    PN.ALL.forEach((c) => { if (sent.has(c.id) && hasCode(c)) files.push(fileFor(c, PN.S.code[c.id], g)); });
    const inRepo = (c) => (sent.has(c.id) && hasCode(c)) || existing.has(ghPath(c, g));
    const touched = new Set(PN.ALL.filter((c) => sent.has(c.id)).map((c) => c.section));
    touched.forEach((s) => files.push({ path: inDir(g, folderOf(s) + "/README.md"), content: readmeFolder(s, inRepo) }));
    files.push({ path: inDir(g, "README.md"), content: readmeRoot(g, inRepo) });
    return { files, count: files.filter((f) => !/README\.md$/.test(f.path)).length };
  }

  /* ----- choisir (ou créer) le dépôt ----- */
  async function listRepos() {
    const out = [];
    for (let page = 1; page <= 3; page++) {
      const r = await ghApi("/user/repos?affiliation=owner&sort=updated&per_page=100&page=" + page);
      out.push(...r); if (r.length < 100) break;
    }
    return out.filter((r) => !r.archived && !r.private && (!r.permissions || r.permissions.push));
  }
  const freeName = (repos, base) => { const names = new Set(repos.map((r) => r.name.toLowerCase())); let n = base, i = 2; while (names.has(n.toLowerCase())) n = base + "-" + i++; return n; };
  function pickRepo(reason) {
    return new Promise((resolve) => {
      let settled = false;
      const finish = (v) => { if (!settled) { settled = true; resolve(v); } };
      const closeFn = PN.modal((close) => {
        const box = h("div", { class: "ghp" });
        const body = h("div", { class: "ghp-body" }, h("p", { class: "muted", text: "Chargement de tes dépôts GitHub…" }));
        const msg = msgBox();
        const ok = h("button", { class: "btn go", type: "button", text: "Choisir ce dépôt", disabled: true });
        const cancel = h("button", { class: "btn ghost", type: "button", text: "Annuler", onclick: () => { close(); finish(null); } });
        box.append(h("div", { class: "eyebrow", text: "GitHub" }), h("h2", { text: "Où ranger ton code ?" }),
          h("p", { class: "muted", text: reason || "Choisis l'un de tes dépôts, ou crée-en un nouveau. Ton code y sera rangé comme dans le livre (chapitre-06/6.2-….py, un dossier par grand projet), avec un README soigné à montrer à un recruteur." }),
          body, msg, h("div", { class: "actions" }, cancel, ok));
        (async () => {
          let repos = [];
          try { await ghLogin(); repos = await listRepos(); }
          catch (e) { say(msg, e.message); body.replaceChildren(); return; }
          let choice = repos.length ? null : "__new";
          const nameIn = h("input", { type: "text", value: freeName(repos, "python-projets"), maxlength: "60", "aria-label": "Nom du nouveau dépôt", spellcheck: "false" });
          const dirIn = h("input", { type: "text", value: "", maxlength: "60", placeholder: "(à la racine)", "aria-label": "Dossier dans le dépôt", spellcheck: "false" });
          const opts = h("div", { class: "ghp-list", role: "radiogroup", "aria-label": "Dépôts" });
          const mk = (key, title, sub, extra) => {
            const b = h("button", { type: "button", role: "radio", class: "ghp-opt" + (key === "__new" ? " new" : ""), "aria-checked": "false" },
              h("span", { class: "ghp-ic", html: key === "__new" ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>' : IC.gh }),
              h("span", { class: "ghp-t" }, h("b", { text: title }), sub ? h("small", { text: sub }) : null), extra || null);
            b.addEventListener("click", () => { choice = key; paint(); });
            b.dataset.k = key; return b;
          };
          const newOpt = mk("__new", "Créer un nouveau dépôt", repos.length ? "Conseillé : un dépôt rien que pour ce parcours." : "Tu n'as pas encore de dépôt public : Pythonnn va en créer un pour toi.");
          opts.append(newOpt, ...repos.map((r) => mk(r.name, r.name, (r.description ? r.description.slice(0, 70) + " · " : "") + (r.size ? "modifié " + ago(new Date(r.pushed_at || r.updated_at).getTime()) : "dépôt vide"))));
          const newBox = h("label", { class: "acc-field ghp-field" }, h("span", { text: "Nom du nouveau dépôt" }), nameIn, h("small", { class: "muted", text: "Lettres, chiffres, - et _ (sans espace). Il sera public : c'est ta vitrine." }));
          const dirBox = h("label", { class: "acc-field ghp-field" }, h("span", { text: "Dossier dans ce dépôt (facultatif)" }), dirIn, h("small", { class: "muted", text: "Pour ne pas mélanger avec ce qui s'y trouve déjà. Vide = à la racine." }));
          function paint() {
            opts.querySelectorAll(".ghp-opt").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.k === choice)));
            const r = repos.find((x) => x.name === choice);
            newBox.hidden = choice !== "__new"; dirBox.hidden = !r;
            if (r && dirIn.dataset.for !== r.name) { dirIn.dataset.for = r.name; dirIn.value = r.size ? "maitriser-python" : ""; }
            ok.disabled = !choice; ok.textContent = choice === "__new" ? "Créer le dépôt" : "Choisir ce dépôt"; say(msg, "");
          }
          body.replaceChildren(opts, newBox, dirBox); paint();
          ok.onclick = () => busyBtn(ok, "Un instant…", async () => {
            try {
              const g = gh(); let repo, own = false, dir = "";
              if (choice === "__new") {
                const name = nameIn.value.trim().replace(/\s+/g, "-").replace(/[^A-Za-z0-9._-]/g, "");
                if (!name) return say(msg, "Donne un nom à ton dépôt.");
                if (repos.some((r) => r.name.toLowerCase() === name.toLowerCase())) return say(msg, "Tu as déjà un dépôt « " + name + " » : choisis-le dans la liste, ou change de nom.");
                repo = await ghApi("/user/repos", { method: "POST", body: JSON.stringify({ name, description: "Mon parcours Python, des bases aux projets professionnels : exercices du livre « Maîtriser Python » et 14 grands projets, vérifiés par des tests.", homepage: "https://pythonnn-eight.vercel.app", auto_init: true, private: false, has_wiki: false }) });
                own = true;
                ghApi("/repos/" + g.login + "/" + name + "/topics", { method: "PUT", body: JSON.stringify({ names: ["python", "python3", "portfolio", "apprendre-python", "exercices"] }) }).catch(() => {});
                await sleep(1200);
              } else {
                repo = repos.find((r) => r.name === choice);
                dir = dirIn.value.trim().replace(/\\/g, "/").replace(/[^A-Za-z0-9._\/-]/g, "-").replace(/\/{2,}/g, "/").replace(/^\/+|\/+$/g, "");
              }
              ghSet({ repo: repo.name, branch: repo.default_branch || "main", dir, own });
              close(); finish(gh());
              toast("Ton code ira dans " + repo.name + (dir ? "/" + dir : "") + ". Tu peux changer de dépôt dans la page Compte.");
            } catch (e) { say(msg, e.status === 422 ? "Ce nom de dépôt n'est pas accepté par GitHub (déjà pris ou invalide)." : e.message); }
          });
        })();
        return [box];
      });
      // Fermeture par Échap ou clic à côté : on considère que c'est « Annuler ».
      const ov = document.querySelector(".overlay:last-of-type");
      if (ov) new MutationObserver((m, o) => { if (!ov.isConnected) { o.disconnect(); finish(null); } }).observe(document.body, { childList: true });
      return closeFn;
    });
  }
  async function ensureRepo() {
    let g = await ghLogin();
    if (!g.repo) { g = await pickRepo(); if (!g) { const e = new Error("cancel"); e.cancel = true; throw e; } }
    try { const r = await ghApi("/repos/" + g.login + "/" + g.repo); if (r.default_branch && r.default_branch !== g.branch) g = ghSet({ branch: r.default_branch }); }
    catch (e) {
      if (e.status !== 404) throw e;
      ghSet({ repo: null });
      g = await pickRepo("Le dépôt « " + g.repo + " » est introuvable (supprimé ou renommé ?). Choisis-en un autre.");
      if (!g) { const e2 = new Error("cancel"); e2.cancel = true; throw e2; }
    }
    return g;
  }
  async function existingPaths(base, treeSha) {
    try { const t = await ghApi(base + "/git/trees/" + treeSha + "?recursive=1"); return new Set((t.tree || []).filter((x) => x.type === "blob").map((x) => x.path)); }
    catch (e) { return new Set(); }
  }
  // Un seul « commit » pour tous les fichiers (code + README).
  async function ghCommit(ids, message) {
    const g = await ensureRepo(), base = "/repos/" + g.login + "/" + g.repo;
    let ref = null;
    for (let i = 0; i < 4 && !ref; i++) {
      try { ref = await ghApi(base + "/git/ref/heads/" + g.branch); }
      catch (e) {
        if (e.status === 409 || (e.status === 404 && i === 1)) {
          // Dépôt vide : on crée le premier fichier (le README) pour pouvoir ensuite tout envoyer d'un coup.
          const first = buildFiles(g, ids, new Set()).files.find((f) => f.path === inDir(g, "README.md"));
          await ghApi(base + "/contents/" + encodeURI(first.path), { method: "PUT", body: JSON.stringify({ message: "Pythonnn : premier envoi", content: b64(first.content) }) }).catch(() => {});
        }
        if (i === 3) throw e; await sleep(1200);
      }
    }
    const parent = await ghApi(base + "/git/commits/" + ref.object.sha);
    const existing = await existingPaths(base, parent.tree.sha);
    let { files, count } = buildFiles(g, ids, existing);
    // Ne jamais écraser un README écrit par quelqu'un d'autre que Pythonnn.
    let skipped = 0;
    if (!g.own) {
      const foreign = await Promise.all(files.filter((f) => /README\.md$/.test(f.path) && existing.has(f.path)).map(async (f) => {
        try { const r = await ghApi(base + "/contents/" + encodeURI(f.path) + "?ref=" + encodeURIComponent(g.branch)); return unb64(r.content).includes(MARK) ? null : f.path; } catch (e) { return null; }
      }));
      const bad = new Set(foreign.filter(Boolean)); skipped = bad.size;
      if (bad.size) files = files.filter((f) => !bad.has(f.path));
    }
    if (!files.length) return { g, unchanged: true, count: 0, skipped };
    const tree = await ghApi(base + "/git/trees", { method: "POST", body: JSON.stringify({ base_tree: parent.tree.sha, tree: files.map((f) => ({ path: f.path, mode: "100644", type: "blob", content: f.content })) }) });
    if (tree.sha === parent.tree.sha) return { g, unchanged: true, count, skipped };
    const commit = await ghApi(base + "/git/commits", { method: "POST", body: JSON.stringify({ message, tree: tree.sha, parents: [ref.object.sha] }) });
    await ghApi(base + "/git/refs/heads/" + g.branch, { method: "PATCH", body: JSON.stringify({ sha: commit.sha }) });
    return { g, commit, count, skipped };
  }
  const ghFail = (e) => { if (!e || !e.cancel) toast((e && e.message) || "Envoi impossible."); };
  const skipNote = (r) => (r.skipped ? " (ton README existant n'a pas été touché)" : "");

  function ghPanel() {
    const g = gh();
    const rows = [];
    if (!g || !g.token) {
      const b = h("button", { class: "btn small go", type: "button", html: IC.gh + "Connecter GitHub" });
      b.addEventListener("click", connectGitHub);
      rows.push(row("Envoyer ton code sur GitHub", "Relie ton compte GitHub pour enregistrer ton code dans le dépôt de ton choix (ou un nouveau), rangé comme dans le livre, avec un README prêt à montrer à un recruteur. Il te faut un compte GitHub (gratuit).", b));
    } else {
      const change = h("button", { class: "btn small", type: "button", html: IC.gh + (g.repo ? "Changer de dépôt" : "Choisir le dépôt") });
      change.addEventListener("click", async () => { try { await ghLogin(); const r = await pickRepo(); if (r) PN.route(); } catch (e) { ghFail(e); } });
      const all = h("button", { class: "btn small go", type: "button", html: IC.gh + "Envoyer tout mon code" });
      all.addEventListener("click", () => busyBtn(all, "Envoi…", async () => {
        try { const r = await ghCommit(null, "Pythonnn : mise à jour de mon parcours Python"); toast(r.unchanged ? "Rien de nouveau : ton dépôt est déjà à jour." : r.count + " programme" + (r.count > 1 ? "s" : "") + " envoyé" + (r.count > 1 ? "s" : "") + " sur GitHub, avec les README à jour" + skipNote(r) + "."); PN.route(); }
        catch (e) { ghFail(e); }
      }));
      const off = h("button", { class: "btn small ghost", type: "button", text: "Déconnecter GitHub" });
      off.addEventListener("click", () => { ls.del(GH_KEY); toast("GitHub est déconnecté de cet appareil. Pour retirer complètement l'accès : GitHub, Settings, Applications."); PN.route(); });
      const links = g.login && g.repo ? h("div", { class: "acc-links" },
        h("a", { class: "btn small ghost", href: repoUrl(g) + (ghDir(g) ? "/tree/" + (g.branch || "main") + "/" + ghDir(g) : ""), target: "_blank", rel: "noopener", html: IC.gh + "Voir le dépôt" }),
        h("a", { class: "btn small ghost", href: vscodeUrl(g), target: "_blank", rel: "noopener", html: IC.vscode + "Ouvrir dans VS Code (navigateur)" }),
        h("a", { class: "btn small ghost", href: "vscode://vscode.git/clone?url=" + encodeURIComponent(repoUrl(g) + ".git"), html: IC.vscode + "Cloner dans VS Code (ordinateur)" })) : null;
      rows.push(row("Compte GitHub", g.login ? "Connecté en tant que <b>" + PN.esc(g.login) + "</b> sur cet appareil." : "Connecté.", off));
      rows.push(row("Dépôt", g.repo ? "Ton code va dans <b>" + PN.esc((g.login ? g.login + "/" : "") + g.repo + (ghDir(g) ? "/" + ghDir(g) : "")) + "</b>, rangé comme dans le livre : <code>chapitre-06/6.2-….py</code>, un dossier par grand projet (<code>gitpulse/</code>, <code>neon-escape/</code>…)." : "Pas encore choisi : tu choisiras l'un de tes dépôts, ou en créeras un, au premier envoi.", change));
      rows.push(row("Tout envoyer", "Envoie le code de tous tes défis commencés en un seul « commit », avec un README de présentation (avancement, projets, compétences) et un README par dossier.", all));
      if (links) rows.push(h("div", { class: "set-row" }, links));
    }
    return panel(IC.gh, "GitHub et VS Code", ...rows,
      h("p", { class: "muted small-note", text: "Dans chaque défi, les boutons « GitHub » et « VS Code » sous l'éditeur envoient ou ouvrent ton code directement." }));
  }

  // Boutons sous l'éditeur de chaque défi
  PN.hooks.challenge.push(({ c, actions, getCode }) => {
    if (!actions) return;
    const ghBtn = h("button", { class: "btn small ghost", type: "button", title: "Enregistrer ce code dans ton dépôt GitHub", html: IC.gh + "GitHub" });
    const vsBtn = h("button", { class: "btn small ghost", type: "button", title: "Ouvrir ce code dans VS Code", html: IC.vscode + "VS Code" });
    actions.after(h("div", { class: "acc-coderow" }, h("span", { class: "muted", text: "Ton code :" }), ghBtn, vsBtn));
    const keep = () => { const code = getCode(); if (code && code.trim()) { PN.S.code[c.id] = code; PN.save(true); } };
    ghBtn.addEventListener("click", async () => {
      const g = gh();
      if (!user || !g || !g.token) { toast(user ? "Connecte d'abord GitHub (page Compte)." : "Crée un compte (gratuit) puis connecte GitHub pour enregistrer ton code."); if (user) connectGitHub(); else location.hash = "#compte"; return; }
      keep();
      if (!hasCode(c)) { toast("Écris d'abord ton code : le code de départ n'est pas envoyé."); return; }
      await busyBtn(ghBtn, "Envoi…", async () => {
        try { const r = await ghCommit([c.id], "Pythonnn : " + c.title); toast(r.unchanged ? "Déjà à jour sur GitHub." : "Enregistré sur GitHub : " + r.g.repo + "/" + ghPath(c, r.g) + skipNote(r)); }
        catch (e) { ghFail(e); }
      });
    });
    vsBtn.addEventListener("click", async () => {
      const g = gh(), code = getCode();
      if (user && g && g.token && g.repo) {
        keep();
        const w = window.open("about:blank", "_blank");
        try { const r = await ghCommit(hasCode(c) ? [c.id] : [], "Pythonnn : " + c.title); const url = vscodeUrl(r.g, hasCode(c) ? ghPath(c, r.g) : ""); if (w) w.location = url; else location.href = url; }
        catch (e) { if (w) w.close(); ghFail(e); }
        return;
      }
      try { await navigator.clipboard.writeText(code); } catch (e) {}
      window.open("https://vscode.dev/", "_blank", "noopener");
      toast(user && g && g.token ? "Code copié. Choisis d'abord ton dépôt (bouton GitHub) pour ouvrir ton code directement dans VS Code." : "Code copié. Dans VS Code : Fichier, Nouveau fichier, puis colle (Ctrl+V). Connecte GitHub pour l'ouvrir directement.");
    });
  });

  /* ================= Défis entre joueurs ================= */
  PN.views.duels = () => ({ node: viewDuels(), view: "duels" });
  PN.views.duel = (id) => ({ node: viewDuel(id), view: "duels" });
  const pseudoOf = (map, id) => (map[id] && map[id].pseudo) || "Joueur";
  async function profilesFor(ids) {
    ids = [...new Set(ids.filter(Boolean))]; if (!ids.length) return {};
    const { data } = await selProfiles("id,pseudo,rating", (q) => q.in("id", ids));
    return Object.fromEntries((data || []).map((p) => [p.id, p]));
  }
  const side = (d) => (d.creator === user.id ? "c" : "o"), other = (d) => (d.creator === user.id ? "o" : "c");
  const scoreOf = (d, s) => (d[s + "_start"] && d[s + "_end"] ? (new Date(d[s + "_end"]) - new Date(d[s + "_start"])) / 1000 + PENALTY * (d[s + "_tries"] || 0) : null);
  function duelState(d) {
    const me = side(d), op = other(d);
    if (d.status === "done" && d.winner && d.winner === user.id && PN.badgeDuelWon) PN.badgeDuelWon();
    if (d.status === "done") return { k: "done", label: !d.winner ? "Match nul" : d.winner === user.id ? "Victoire" : "Défaite", cls: !d.winner ? "" : d.winner === user.id ? "win" : "lose" };
    if (!d[me + "_end"]) return { k: "play", label: d[me + "_start"] ? "Partie en cours" : "À toi de jouer", cls: "go" };
    if (d.status === "open") return { k: "wait", label: "En attente d'un adversaire", cls: "" };
    return { k: "wait", label: d[op + "_start"] ? "L'adversaire joue" : "En attente de l'adversaire", cls: "" };
  }
  function needAccount(v, text) {
    v.append(h("div", { class: "panel duel-cta" }, h("div", { class: "duel-cta-ic", html: IC.swords }), h("div", null,
      h("h2", { text: "Crée un compte pour jouer" }), h("p", { class: "muted", text }),
      h("a", { class: "btn go", href: "#compte", text: ready() ? "Créer un compte ou se connecter" : "Comptes indisponibles pour le moment" }))));
  }
  function rulesBox() {
    return h("details", { class: "panel duel-rules" }, h("summary", { text: "Comment ça marche ?" }),
      h("ul", null,
        h("li", { text: "Choisis un problème préparé à l'avance : son énoncé reste caché jusqu'au début de ta partie." }),
        h("li", { text: "Ton adversaire et toi résolvez le même problème, chacun quand il veut, comme une partie d'échecs par correspondance." }),
        h("li", { text: "Le chrono démarre quand tu cliques sur « Commencer » et il est mesuré par le serveur. Tu as " + DUEL_LIMIT_MIN + " minutes." }),
        h("li", { text: "Score = temps + " + PENALTY + " secondes par vérification ratée. Le plus petit score gagne ; à moins d'une seconde d'écart, c'est un match nul." }),
        h("li", { text: "Le classement fonctionne comme aux échecs (Elo) : battre un joueur mieux classé rapporte plus de points." }),
        h("li", { text: "Après la partie, vous voyez le code l'un de l'autre : c'est la meilleure façon d'apprendre." }),
        h("li", { text: "C'est un jeu d'honneur : joue sans aide extérieure." })));
  }

  function viewDuels() {
    const v = h("section", { class: "view duels" });
    v.append(h("div", null, h("div", { class: "eyebrow", text: "Entre joueurs" }), h("h1", { style: "margin-top:6px", text: "Défis" }),
      h("p", { class: "muted", style: "max-width:65ch;margin-top:6px", text: "Affronte d'autres apprentis sur des problèmes préparés à l'avance : même énoncé, chacun son chrono, le plus rapide et le plus précis gagne." })));
    if (!ready() || !user) { needAccount(v, "Les défis opposent des joueurs inscrits : il faut un compte (gratuit) pour enregistrer les parties et le classement."); v.append(rulesBox()); return v; }

    const mine = h("div", { class: "panel" }, h("h2", { text: "Mes parties" }), h("p", { class: "muted", text: "Chargement…" }));
    const open = h("div", { class: "panel" }, h("h2", { text: "Défis ouverts" }), h("p", { class: "muted", text: "Chargement…" }));
    const board = h("div", { class: "panel" }, h("h2", { html: IC.trophy + "Classement" }), h("p", { class: "muted", text: "Chargement…" }));
    v.append(createPanel(), h("div", { class: "duel-grid" }, h("div", { class: "duel-col" }, mine, open), board), rulesBox());

    async function load() {
      try {
        const [m, o, b] = await Promise.all([
          sb.from("duels").select("*").or("creator.eq." + user.id + ",opponent.eq." + user.id).order("created_at", { ascending: false }).limit(40),
          sb.from("duels").select("*").eq("status", "open").eq("is_public", true).neq("creator", user.id).order("created_at", { ascending: false }).limit(30),
          selProfiles("id,pseudo,rating,wins,losses,draws", (q) => q.order("rating", { ascending: false }).limit(60)),
        ]);
        const err = m.error || o.error || b.error; if (err) throw err;
        const P = await profilesFor([].concat(m.data, o.data).flatMap((d) => [d.creator, d.opponent]));
        renderMine(m.data, P); renderOpen(o.data, P); renderBoard(b.data);
      } catch (e) { mine.replaceChildren(h("h2", { text: "Mes parties" }), h("p", { class: "acc-msg err", text: frError(e) })); }
    }
    function duelRow(d, P, actions) {
      const def = duelDef(d.challenge) || { title: d.challenge, level: 1 };
      return h("div", { class: "duel-row" },
        h("span", { class: "duel-lv lv" + def.level, text: LEVELS[def.level] || "" }),
        h("div", { class: "duel-main" }, h("b", { text: def.title }), h("span", { class: "muted", text: actions.sub })),
        h("div", { class: "duel-act" }, ...actions.btns));
    }
    function renderMine(list, P) {
      const kids = [h("h2", { text: "Mes parties" })];
      if (!list.length) kids.push(h("p", { class: "muted", text: "Aucune partie pour l'instant : lance un défi ou relève-en un ci-dessous." }));
      const order = { play: 0, wait: 1, done: 2 };
      list.slice().sort((a, b) => order[duelState(a).k] - order[duelState(b).k]).forEach((d) => {
        const st = duelState(d), opp = d.creator === user.id ? d.opponent : d.creator;
        const sub = (opp ? "contre " + pseudoOf(P, opp) : d.is_public ? "public" : "sur invitation") + " · " + ago(new Date(d.created_at).getTime());
        const btns = [h("span", { class: "pill " + st.cls, text: st.label })];
        if (st.k === "play") btns.push(h("a", { class: "btn small go", href: "#duel-" + d.id, text: "Jouer" }));
        else btns.push(h("a", { class: "btn small ghost", href: "#duel-" + d.id, text: "Voir" }));
        kids.push(duelRow(d, P, { sub, btns }));
      });
      mine.replaceChildren(...kids);
    }
    function renderOpen(list, P) {
      const kids = [h("h2", { text: "Défis ouverts" })];
      if (!list.length) kids.push(h("p", { class: "muted", text: "Personne n'attend d'adversaire pour le moment. Lance ton propre défi : il apparaîtra ici pour les autres." }));
      list.forEach((d) => {
        const c = P[d.creator] || {};
        const join = h("button", { class: "btn small go", type: "button", text: "Relever" });
        join.addEventListener("click", () => busyBtn(join, "…", async () => {
          const { error } = await sb.rpc("duel_rejoindre", { p_id: d.id });
          if (error) { toast(frError(error)); load(); return; }
          location.hash = "#duel-" + d.id;
        }));
        kids.push(duelRow(d, P, { sub: "lancé par " + (c.pseudo || "Joueur") + " (" + (c.rating || 1000) + ") · " + ago(new Date(d.created_at).getTime()), btns: [join] }));
      });
      open.replaceChildren(...kids);
    }
    function renderBoard(list) {
      const played = list.filter((p) => p.wins + p.losses + p.draws > 0 || p.id === user.id).slice(0, 20);
      const t = h("ol", { class: "duel-board" }, played.map((p, i) => h("li", { class: p.id === user.id ? "me" : "" },
        h("span", { class: "rk", text: String(i + 1) }), avatarEl(p.avatar_url, p.pseudo, "sm"), h("b", { text: p.pseudo }), h("span", { class: "muted", text: p.wins + " V · " + p.draws + " N · " + p.losses + " D" }), h("span", { class: "elo", text: String(p.rating) }))));
      board.replaceChildren(h("h2", { html: IC.trophy + "Classement" }), played.length ? t : h("p", { class: "muted", text: "Pas encore de partie jouée." }));
    }
    load();
    const timer = setInterval(() => { if (document.visibilityState === "visible") load(); }, 20000);
    PN.setCleanup(() => clearInterval(timer));
    return v;
  }

  function createPanel() {
    let pick = null, pub = true;
    const list = h("div", { class: "duel-pick", role: "radiogroup", "aria-label": "Choisir un problème" });
    [1, 2, 3].forEach((lv) => {
      list.append(h("div", { class: "duel-pick-h" }, h("span", { class: "duel-lv lv" + lv, text: LEVELS[lv] })));
      DUELS().filter((d) => d.level === lv).forEach((d) => {
        const b = h("button", { type: "button", role: "radio", "aria-checked": "false", class: "duel-opt", text: d.title });
        b.addEventListener("click", () => { pick = d.id; list.querySelectorAll(".duel-opt").forEach((x) => x.setAttribute("aria-checked", String(x === b))); });
        list.append(b);
      });
    });
    const surprise = h("button", { type: "button", class: "btn small ghost", text: "Au hasard" });
    surprise.addEventListener("click", () => { const opts = [...list.querySelectorAll(".duel-opt")]; opts[(Math.random() * opts.length) | 0].click(); });
    const vis = h("div", { class: "seg", role: "radiogroup", "aria-label": "Visibilité" },
      [[true, "Public"], [false, "Sur invitation (lien)"]].map(([k, l]) => h("button", { type: "button", role: "radio", "aria-checked": String(pub === k), text: l, onclick: (e) => { pub = k; e.target.parentElement.querySelectorAll("button").forEach((x) => x.setAttribute("aria-checked", String(x === e.target))); } })));
    const go = h("button", { class: "btn go", type: "button", html: IC.swords + "Lancer le défi" });
    go.addEventListener("click", () => busyBtn(go, "Création…", async () => {
      if (!pick) { toast("Choisis d'abord un problème (ou « Au hasard »)."); return; }
      const { data, error } = await sb.rpc("duel_creer", { p_challenge: pick, p_public: pub });
      if (error) { toast(frError(error)); return; }
      inviteModal(data, pub);
      location.hash = "#duel-" + data;
    }));
    return h("div", { class: "panel duel-new" }, h("h2", { text: "Lancer un défi" }),
      h("p", { class: "muted", text: "Choisis un problème. Tu pourras jouer ta partie tout de suite ; ton adversaire jouera la sienne quand il voudra." }),
      list, h("div", { class: "row", style: "margin-top:12px;flex-wrap:wrap;gap:10px" }, surprise, vis, h("div", { class: "spacer" }), go));
  }
  function inviteModal(id, pub) {
    const url = SITE + "#duel-" + id;
    PN.modal((close) => {
      const inp = h("input", { type: "text", value: url, readonly: true, "aria-label": "Lien d'invitation", onclick: (e) => e.target.select() });
      const copy = h("button", { class: "btn", type: "button", html: IC.link + "Copier le lien" });
      copy.addEventListener("click", async () => { try { await navigator.clipboard.writeText(url); toast("Lien copié."); } catch (e) { inp.select(); } });
      const share = navigator.share ? h("button", { class: "btn ghost", type: "button", text: "Partager", onclick: () => navigator.share({ title: "Défi Pythonnn", text: "Je te défie sur Pythonnn !", url }).catch(() => {}) }) : null;
      return [h("div", { class: "eyebrow", text: "Défi lancé" }), h("h2", { text: pub ? "Ton défi est en ligne" : "Envoie ce lien à ton adversaire" }),
        h("p", { class: "muted", text: pub ? "Il apparaît dans les défis ouverts. Tu peux aussi envoyer ce lien à quelqu'un en particulier." : "Seules les personnes qui ont ce lien peuvent relever ton défi." }),
        inp, h("div", { class: "actions" }, copy, share, h("button", { class: "btn go", type: "button", text: "Jouer ma partie", onclick: close }))];
    });
  }

  function viewDuel(id) {
    const v = h("section", { class: "view duel" });
    v.append(h("nav", { class: "crumbs" }, h("a", { href: "#duels", text: "Défis" }), "›", h("span", { text: "Partie" })));
    if (!ready() || !user) { needAccount(v, "On t'a lancé un défi ? Crée un compte gratuit (ou connecte-toi), puis rouvre le lien pour le relever."); return v; }
    if (!/^[0-9a-f-]{36}$/i.test(id)) { v.append(h("div", { class: "panel" }, h("p", { text: "Ce lien de défi n'est pas valide." }))); return v; }
    const body = h("div", { class: "duel-body" }, h("div", { class: "panel" }, h("p", { class: "muted", text: "Chargement de la partie…" })));
    v.append(body);
    let stop = [];
    PN.setCleanup(() => stop.forEach((f) => f()));
    const clear = () => { stop.forEach((f) => f()); stop = []; };

    async function load() {
      clear();
      const { data: d, error } = await sb.from("duels").select("*").eq("id", id).maybeSingle();
      if (error) { body.replaceChildren(h("div", { class: "panel" }, h("p", { class: "acc-msg err", text: frError(error) }))); return; }
      if (!d) return peek();
      const def = duelDef(d.challenge);
      if (!def) { body.replaceChildren(h("div", { class: "panel" }, h("p", { text: "Ce problème n'existe plus sur cette version du site. Recharge la page." }))); return; }
      const me = d.creator === user.id ? "c" : d.opponent === user.id ? "o" : null;
      const P = await profilesFor([d.creator, d.opponent]);
      if (!me) return spectate(d, def, P);
      if (d.status === "done") return result(d, def, P);
      if (!d[me + "_start"]) return lobby(d, def, P, me);
      if (!d[me + "_end"]) return play(d, def, me);
      return waiting(d, def, P, me);
    }
    async function peek() {
      const { data, error } = await sb.rpc("duel_voir", { p_id: id });
      const d = data && data[0];
      if (error || !d) { body.replaceChildren(h("div", { class: "panel" }, h("p", { text: error ? frError(error) : "Ce défi n'existe pas ou a été annulé." }), h("a", { class: "btn", href: "#duels", text: "Voir les défis" }))); return; }
      const def = duelDef(d.challenge) || { title: d.challenge, level: 1 };
      if (d.status !== "open" || d.opponent_set) { body.replaceChildren(h("div", { class: "panel" }, h("p", { text: "Ce défi a déjà été relevé par quelqu'un d'autre." }), h("a", { class: "btn", href: "#duels", text: "Voir les autres défis" }))); return; }
      const join = h("button", { class: "btn go", type: "button", html: IC.swords + "Relever le défi" });
      join.addEventListener("click", () => busyBtn(join, "…", async () => { const { error: e } = await sb.rpc("duel_rejoindre", { p_id: id }); if (e) toast(frError(e)); load(); }));
      body.replaceChildren(h("div", { class: "panel duel-hero" }, h("div", { class: "duel-cta-ic", html: IC.swords }),
        h("div", null, h("div", { class: "eyebrow", text: "Invitation" }), h("h2", { text: d.creator_pseudo + " (" + d.creator_rating + ") te défie !" }),
          h("p", { class: "muted", html: "Problème : <b>" + PN.esc(def.title) + "</b> · niveau " + PN.esc(LEVELS[def.level] || "") + ". Tu as " + DUEL_LIMIT_MIN + " minutes une fois la partie commencée." }), join)), rulesBox());
    }
    function lobby(d, def, P, me) {
      const startBtn = h("button", { class: "btn go big-btn", type: "button", html: IC.timer + "Commencer (le chrono démarre)" });
      startBtn.addEventListener("click", () => busyBtn(startBtn, "…", async () => { const { error } = await sb.rpc("duel_commencer", { p_id: id }); if (error) { toast(frError(error)); return; } load(); }));
      const opp = me === "c" ? d.opponent : d.creator;
      const extra = [];
      if (d.status === "open" && me === "c") {
        const inv = h("button", { class: "btn small ghost", type: "button", html: IC.link + "Lien d'invitation", onclick: () => inviteModal(id, d.is_public) });
        const cancel = h("button", { class: "btn small danger", type: "button", text: "Annuler le défi" });
        cancel.addEventListener("click", () => busyBtn(cancel, "…", async () => { const { error } = await sb.rpc("duel_annuler", { p_id: id }); if (error) { toast(frError(error)); return; } toast("Défi annulé."); location.hash = "#duels"; }));
        extra.push(h("div", { class: "row", style: "gap:8px;margin-top:12px;flex-wrap:wrap" }, inv, cancel));
      }
      body.replaceChildren(h("div", { class: "panel duel-hero" }, h("div", { class: "duel-cta-ic", html: IC.timer }),
        h("div", null, h("div", { class: "eyebrow", text: LEVELS[def.level] }), h("h2", { text: def.title }),
          h("p", { class: "muted", text: opp ? "Contre " + pseudoOf(P, opp) + ". " + "L'énoncé s'affichera au moment où tu commences. Prépare-toi : " + DUEL_LIMIT_MIN + " minutes maximum, " + PENALTY + " secondes de pénalité par vérification ratée." : "Personne n'a encore relevé ton défi, mais tu peux déjà jouer ta partie : ton adversaire jouera la sienne plus tard. " + DUEL_LIMIT_MIN + " minutes maximum." }),
          startBtn, ...extra)), rulesBox());
    }
    function play(d, def, me) {
      PyRunner.warmup();
      const t0 = new Date(d[me + "_start"]).getTime(), KEYC = "pythonnn:duel:" + id;
      let tries = d[me + "_tries"] || 0, finished = false;
      const starter = def.solution.split("\n")[0] + "\n    # À toi de jouer !\n    pass\n";
      const clock = h("div", { class: "duel-clock", html: IC.timer + "<b>0:00</b>" });
      const triesEl = h("span", { class: "muted", text: "" });
      const paintTries = () => (triesEl.textContent = tries ? tries + " vérification" + (tries > 1 ? "s" : "") + " ratée" + (tries > 1 ? "s" : "") + " (+" + tries * PENALTY + " s)" : "Aucune pénalité");
      paintTries();
      const ex = def.test.cases.slice(0, 2).map((c) => ">>> " + c.call + "\n" + c.expect).join("\n");
      const results = h("div", { "aria-live": "polite" });
      const host = h("div", { class: "editor-host" });
      const checkBtn = h("button", { class: "btn go", type: "button", html: (PN.I.check || "") + "Vérifier" });
      const giveUp = h("button", { class: "btn small ghost", type: "button", text: "Abandonner" });
      const consoleEl = h("pre", { class: "console", html: '<span class="placeholder">Ce que ton code affiche (print) apparaîtra ici.</span>' });
      body.replaceChildren(h("div", { class: "chal-layout" },
        h("div", { class: "chal-side" }, h("div", { class: "panel" },
          h("div", { class: "row" }, h("span", { class: "duel-lv lv" + def.level, text: LEVELS[def.level] }), h("div", { class: "spacer" }), clock),
          h("h1", { style: "margin:10px 0 12px;font-size:1.5rem", text: def.title }),
          h("div", { class: "prompt md", html: PN.md(def.prompt) }),
          h("div", { class: "sample-box" }, h("div", { class: "eyebrow", text: "Exemples" }), h("pre", { class: "code", html: PN.highlight(ex) })),
          h("div", { class: "row", style: "margin-top:12px" }, triesEl)), results),
        h("div", { class: "panel editor-panel" },
          h("div", { class: "editor-top" }, h("div", { class: "dots", html: "<i></i><i></i><i></i>" }), h("span", { class: "file", text: "duel.py" })),
          host, h("div", { class: "editor-actions" }, checkBtn, h("span", { class: "kbd", text: "Ctrl + Entrée" }), h("div", { class: "spacer" }), giveUp), consoleEl)));
      let editor = null, ta = null;
      const getCode = () => (editor ? editor.getValue() : ta ? ta.value : "");
      const initial = ls.get(KEYC, starter);
      if (window.CodeMirror) {
        editor = CodeMirror(host, { value: initial, mode: "python", lineNumbers: true, indentUnit: 4, tabSize: 4, indentWithTabs: false, matchBrackets: true, autoCloseBrackets: true, styleActiveLine: true, viewportMargin: Infinity, inputStyle: "contenteditable", spellcheck: false,
          extraKeys: { Tab: (cm) => (cm.somethingSelected() ? cm.indentSelection("add") : cm.replaceSelection("    ", "end")), "Shift-Tab": (cm) => cm.indentSelection("subtract"), "Ctrl-Enter": () => check(), "Cmd-Enter": () => check() } });
        editor.on("change", () => ls.set(KEYC, editor.getValue()));
        setTimeout(() => editor.refresh(), 50);
      } else {
        ta = h("textarea", { class: "fallback", spellcheck: "false", "aria-label": "Ton code" }); ta.value = initial; host.append(ta);
        ta.addEventListener("input", () => ls.set(KEYC, ta.value));
      }
      const tick = () => {
        const s = (Date.now() - t0) / 1000, left = DUEL_LIMIT_MIN * 60 - s;
        clock.querySelector("b").textContent = fmtClock(s);
        clock.classList.toggle("late", left < 300);
        if (left <= 0 && !finished) finish(false, "Temps écoulé !");
      };
      tick(); const iv = setInterval(tick, 500); stop.push(() => clearInterval(iv));
      async function finish(ok, msg) {
        if (finished) return; finished = true; clearInterval(iv);
        const { error } = await sb.rpc("duel_terminer", { p_id: id, p_ok: ok, p_code: getCode() });
        if (error) { finished = false; toast(frError(error)); return; }
        ls.del(KEYC);
        if (ok) { PN.confetti && PN.confetti(1); PN.Sfx && PN.Sfx.play("success"); }
        toast(msg); load();
      }
      async function check() {
        if (checkBtn.disabled || finished) return;
        checkBtn.disabled = true;
        const r = await PyRunner.test(getCode(), def.test);
        checkBtn.disabled = false;
        consoleEl.textContent = r.stdout || "";
        if (r.ok) return finish(true, "Tous les tests sont réussis !");
        if (r.stage === "internal") { results.replaceChildren(h("div", { class: "verdict err" }, h("div", { class: "head", text: r.error ? r.error.type : "Erreur" }), h("p", { text: r.error ? r.error.explain || r.error.message : "" }))); return; }
        tries++; paintTries(); sb.rpc("duel_essai", { p_id: id }).then(() => {}, () => {});
        PN.Sfx && PN.Sfx.play("error");
        const passed = (r.tests || []).filter((t) => t.ok).length;
        results.replaceChildren(h("div", { class: "verdict err shake" },
          h("div", { class: "head", text: r.error && !(r.tests || []).length ? r.error.type + (r.error.line ? " à la ligne " + r.error.line : "") + " : " + r.error.message : "Pas encore : " + passed + " / " + (r.tests || []).length + " tests réussis (+" + PENALTY + " s)" }),
          h("div", { class: "tests" }, (r.tests || []).map((t) => h("div", { class: "test " + (t.ok ? "ok" : "ko") }, h("span", { class: "ic", text: t.ok ? "✓" : "✗" }),
            h("div", { style: "min-width:0" }, h("code", { text: t.label }), t.ok ? null : h("div", { class: "det", text: t.error ? "Erreur " + t.error.type + " : " + t.error.message : "Attendu : " + t.expected + "\nObtenu  : " + (t.got || "(rien)") })))))));
      }
      checkBtn.addEventListener("click", check);
      giveUp.addEventListener("click", () => {
        if (giveUp.dataset.armed) return finish(false, "Partie abandonnée.");
        giveUp.dataset.armed = "1"; giveUp.textContent = "Confirmer l'abandon ?";
        setTimeout(() => { if (giveUp.isConnected) { delete giveUp.dataset.armed; giveUp.textContent = "Abandonner"; } }, 3000);
      });
    }
    function myLine(d, s) {
      const sc = scoreOf(d, s);
      if (!d[s + "_end"]) return d[s + "_start"] ? "en train de jouer…" : "pas encore joué";
      if (!d[s + "_ok"]) return "non résolu (abandon ou temps écoulé)";
      return fmtDur(sc) + " (temps " + fmtDur(sc - PENALTY * (d[s + "_tries"] || 0)) + " + " + (d[s + "_tries"] || 0) + " pénalité" + ((d[s + "_tries"] || 0) > 1 ? "s" : "") + ")";
    }
    function waiting(d, def, P, me) {
      const op = me === "c" ? "o" : "c", oppId = me === "c" ? d.opponent : d.creator;
      const kids = [h("div", { class: "eyebrow", text: def.title }), h("h2", { text: d[me + "_ok"] ? "Partie terminée, bravo !" : "Partie terminée" }),
        h("p", { html: "<b>Ton score :</b> " + PN.esc(myLine(d, me)) }),
        h("p", { class: "muted", text: oppId ? pseudoOf(P, oppId) + " : " + myLine(d, op) + ". Le résultat s'affichera dès que sa partie sera finie." : "Personne n'a encore relevé ton défi. Le résultat s'affichera dès qu'un adversaire aura joué." })];
      if (d.status === "open") kids.push(h("button", { class: "btn small ghost", type: "button", html: IC.link + "Lien d'invitation", onclick: () => inviteModal(id, d.is_public) }));
      const myEnd = new Date(d[me + "_end"]).getTime();
      if (d.status === "playing" && Date.now() - Math.max(myEnd, new Date(d.created_at).getTime()) > 3 * 864e5) {
        const claim = h("button", { class: "btn small", type: "button", text: "Clore la partie (3 jours sans réponse)" });
        claim.addEventListener("click", () => busyBtn(claim, "…", async () => { const { error } = await sb.rpc("duel_reclamer", { p_id: id }); if (error) toast(frError(error)); load(); }));
        kids.push(claim);
      }
      kids.push(h("a", { class: "btn small ghost", href: "#duels", text: "Retour aux défis" }));
      body.replaceChildren(h("div", { class: "panel duel-hero" }, h("div", { class: "duel-cta-ic", html: IC.timer }), h("div", { class: "duel-wait" }, ...kids)));
      const iv = setInterval(() => { if (document.visibilityState === "visible") load(); }, 15000); stop.push(() => clearInterval(iv));
    }
    async function result(d, def, P) {
      const me = d.creator === user.id ? "c" : "o", op = me === "c" ? "o" : "c";
      const oppId = me === "c" ? d.opponent : d.creator, delta = d[me + "_delta"] || 0;
      const st = duelState(d);
      const { data: codes } = await sb.from("duel_codes").select("player,code").eq("duel_id", id);
      const codeOf = (pid) => ((codes || []).find((x) => x.player === pid) || {}).code || "";
      const col = (title, s, pid) => h("div", { class: "duel-res-col" + (d.winner === pid ? " winner" : "") }, h("b", { text: title + (d.winner === pid ? " 🏆" : "") }), h("span", { class: "muted", text: myLine(d, s) }),
        h("pre", { class: "code", html: PN.highlight(codeOf(pid) || "# (pas de code)") }));
      const again = h("button", { class: "btn go", type: "button", text: "Revanche" });
      again.addEventListener("click", () => busyBtn(again, "…", async () => { const { data, error } = await sb.rpc("duel_creer", { p_challenge: d.challenge, p_public: false }); if (error) { toast(frError(error)); return; } inviteModal(data, false); location.hash = "#duel-" + data; }));
      body.replaceChildren(h("div", { class: "panel duel-result " + st.cls },
        h("div", { class: "eyebrow", text: def.title }), h("h2", { text: st.label + (st.k === "done" ? (delta ? " (" + (delta > 0 ? "+" : "") + delta + " points)" : "") : "") }),
        h("div", { class: "duel-res" }, col("Toi", me, user.id), col(pseudoOf(P, oppId), op, oppId)),
        h("details", { class: "duel-sol" }, h("summary", { text: "Voir une solution de référence" }), h("pre", { class: "code", html: PN.highlight(def.solution) })),
        h("div", { class: "row", style: "gap:8px;margin-top:12px;flex-wrap:wrap" }, again, h("a", { class: "btn ghost", href: "#duels", text: "Retour aux défis" }))));
      if (st.cls === "win" && !ls.get("pythonnn:duelseen:" + id)) { ls.set("pythonnn:duelseen:" + id, 1); PN.confetti && PN.confetti(2); }
    }
    function spectate(d, def, P) {
      body.replaceChildren(h("div", { class: "panel" }, h("h2", { text: def.title }),
        h("p", { class: "muted", text: pseudoOf(P, d.creator) + " contre " + (d.opponent ? pseudoOf(P, d.opponent) : "personne pour l'instant") + (d.status === "done" ? " · partie terminée." : ".") }),
        d.status === "open" ? (() => { const j = h("button", { class: "btn go", type: "button", text: "Relever le défi" }); j.addEventListener("click", () => busyBtn(j, "…", async () => { const { error } = await sb.rpc("duel_rejoindre", { p_id: id }); if (error) toast(frError(error)); load(); })); return j; })() : h("a", { class: "btn", href: "#duels", text: "Voir les défis" })));
    }
    load();
    return v;
  }

  // Pour les tests automatiques
  PN._comptes = { mergeState, mergePrefs, stable, frError, allFiles: () => allFiles(), ghPath };
})();
