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
  const ago = (t) => { const s = (Date.now() - t) / 1000; return s < 50 ? "à l'instant" : s < 3600 ? "il y a " + Math.round(s / 60) + " min" : s < 86400 ? "il y a " + Math.round(s / 3600) + " h" : "le " + new Date(t).toLocaleDateString("fr-FR"); };
  const ready = () => !!sb;
  const DUELS = () => window.DUELS || [];
  const duelDef = (id) => DUELS().find((d) => d.id === id);
  const LEVELS = { 1: "Échauffement", 2: "Intermédiaire", 3: "Expert" };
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
      [/Failed to fetch|NetworkError|Load failed/i, "Pas de connexion internet (ou le serveur ne répond pas). Réessaie dans un instant."],
      [/relation .* does not exist|Could not find the (table|function)|PGRST20[25]/i, "La base de données du site n'est pas encore prête (script SQL à lancer dans Supabase)."],
      [/plus disponible|déjà|Impossible|attendre|Tu as déjà|Connexion requise|introuvable|participes/i, null],
    ];
    for (const [re, fr] of T) if (re.test(m)) return fr || m;
    return m || "Une erreur inattendue s'est produite.";
  }

  /* ================= démarrage ================= */
  PN.hooks.ready.push(init);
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

    if (!window.supabase || !window.supabase.createClient) { paintAcct(); return; }
    try {
      sb = window.supabase.createClient(SB_URL, SB_KEY, {
        auth: { flowType: "pkce", detectSessionInUrl: true, persistSession: true, autoRefreshToken: true, storageKey: "pythonnn:auth" },
      });
    } catch (e) { console.error(e); sb = null; paintAcct(); return; }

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
      if (/[?&](code|gh|error)=?/.test(location.search)) cleanUrl();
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
    b.innerHTML = user ? '<span class="acct-ini">' + PN.esc(ini) + "</span>" : IC.user;
    b.title = user ? "Mon compte (" + (meta.first_name || user.email) + ") · " + syncLabel() : "Créer un compte ou se connecter";
    b.dataset.sync = sync.state;
    markCurrent();
  }
  function syncLabel() {
    return { off: "synchronisation inactive", busy: "synchronisation…", ok: "progression synchronisée", error: "synchronisation en échec", dirty: "modifications à envoyer" }[sync.state] || "";
  }
  function setSync(state, msg) { sync.state = state; sync.msg = msg || ""; paintAcct(); const el = $("#syncLine"); if (el) el.replaceWith(syncLine()); }

  async function onLogin() {
    loadProfile();
    if (!PN.S.name && user.user_metadata && user.user_metadata.first_name) { PN.S.name = user.user_metadata.first_name; PN.save(true); }
    await syncNow(true);
    if (/^#(compte|duel)/.test(location.hash)) PN.route();
  }
  function onLogout() { profile = null; setSync("off"); if (/^#(compte|duel)/.test(location.hash)) PN.route(); }
  async function loadProfile() {
    if (!user) return null;
    const { data } = await sb.from("profiles").select("id,pseudo,rating,wins,losses,draws").eq("id", user.id).maybeSingle();
    profile = data || null;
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
    out.jdel = Object.assign({}, O.jdel, N.jdel);
    const J = {};
    (O.journal || []).concat(N.journal || []).forEach((e) => { if (e && e.id && !out.jdel[e.id]) J[e.id] = e; }); // N après O : N gagne
    out.journal = Object.values(J).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    if (O.flameFrom && N.flameFrom) out.flameFrom = O.flameFrom < N.flameFrom ? O.flameFrom : N.flameFrom;
    if ("mission" in N) out.mission = N.mission; else delete out.mission;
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

  function authPanel() {
    let mode = authMode;
    const wrap = h("div", { class: "panel acc-auth" });
    function render() {
      const msg = msgBox();
      const tabs = h("div", { class: "seg acc-tabs", role: "radiogroup", "aria-label": "Choisir" },
        [["signup", "Créer un compte"], ["login", "Se connecter"]].map(([k, l]) => h("button", { type: "button", role: "radio", "aria-checked": String(mode === k), text: l, onclick: () => { mode = k; render(); } })));
      let form;
      if (mode === "signup") {
        form = h("form", { class: "acc-form", novalidate: false },
          h("div", { class: "acc-two" }, field("Prénom", { name: "first", type: "text", autocomplete: "given-name", maxlength: "40" }), field("Nom", { name: "last", type: "text", autocomplete: "family-name", maxlength: "40" })),
          field("Adresse email", { name: "email", type: "email", autocomplete: "email", inputmode: "email" }),
          pwField("Mot de passe (8 caractères minimum)", "password", "new-password"),
          h("label", { class: "acc-check" }, h("input", { type: "checkbox", name: "ok", required: true }), h("span", { html: "J'ai lu la page <a href=\"#mentions\">confidentialité</a> : seuls mon pseudo (« Prénom N. ») et mes résultats aux défis sont visibles par les autres membres." })),
          h("button", { class: "btn go", type: "submit", text: "Créer mon compte" }), msg);
        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          const f = form.elements, first = f.first.value.trim(), last = f.last.value.trim(), email = f.email.value.trim(), pw = f.password.value;
          if (!first || !last) return say(msg, "Indique ton prénom et ton nom.");
          if (pw.length < 8) return say(msg, "Mot de passe trop court : 8 caractères minimum.");
          if (!f.ok.checked) return say(msg, "Coche la case pour confirmer que tu as lu la page confidentialité.");
          await busyBtn(form.querySelector("button[type=submit]"), "Création…", async () => {
            const { data, error } = await sb.auth.signUp({ email, password: pw, options: { data: { first_name: first, last_name: last }, emailRedirectTo: SITE } });
            if (error) return say(msg, frError(error));
            if (data && data.user && Array.isArray(data.user.identities) && !data.user.identities.length) return say(msg, frError("User already registered"));
            if (!data.session) { say(msg, "Presque fini : ouvre l'email que tu viens de recevoir et clique sur le lien pour activer ton compte (regarde aussi dans les spams). Ouvre-le de préférence sur cet appareil, dans ce navigateur.", true); msg.append(" ", resendBtn(email, msg)); return; }
            toast("Bienvenue " + first + " ! Ton compte est créé."); PN.Sfx && PN.Sfx.play && PN.Sfx.play("success");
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
            toast("Te revoilà ! Synchronisation de ta progression…");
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
      wrap.replaceChildren(tabs, form,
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
      const { error } = await sb.auth.updateUser({ data: { first_name: first.value.trim(), last_name: last.value.trim() } });
      toast(error ? frError(error) : "Nom enregistré.");
    }));
    const pseudo = h("input", { type: "text", value: (profile && profile.pseudo) || "", maxlength: "30", minlength: "2", "aria-label": "Pseudo" });
    const savePseudo = h("button", { class: "btn small", type: "button", text: "Enregistrer" });
    savePseudo.addEventListener("click", () => busyBtn(savePseudo, "…", async () => {
      const p = pseudo.value.trim(); if (p.length < 2) { toast("Le pseudo doit faire au moins 2 caractères."); return; }
      const { error } = await sb.from("profiles").update({ pseudo: p }).eq("id", user.id);
      if (!error) { profile = Object.assign(profile || {}, { pseudo: p }); }
      toast(error ? frError(error) : "Pseudo enregistré.");
    }));
    if (!profile) loadProfile().then((p) => { if (p && !pseudo.value) pseudo.value = p.pseudo; });
    return panel(IC.user, "Profil",
      row("Adresse email", PN.esc(user.email || ""), null),
      row("Prénom et nom", "Privés : jamais montrés aux autres membres.", first, last, saveName),
      row("Pseudo", "Ce que les autres joueurs voient dans les défis et le classement.", pseudo, savePseudo));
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
        const { error } = await sb.rpc("supprimer_mon_compte");
        if (error) { toast(frError(error)); return; }
        ls.del(GH_KEY); await sb.auth.signOut({ scope: "local" }); close(); toast("Ton compte et ses données en ligne sont supprimés.");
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
  const gh = () => ls.get(GH_KEY, null);
  const ghRepoName = () => (gh() && gh().repo) || "pythonnn-exercices";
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
      .then((r) => (r.ok ? r.json() : null)).then((u) => { if (u && u.login) { ls.set(GH_KEY, Object.assign(gh() || {}, { login: u.login })); if (/^#compte/.test(location.hash)) PN.route(); } }).catch(() => {});
  }
  function afterGhReturn(session) {
    const back = ls.get("pythonnn:ghback", "#compte"); ls.del("pythonnn:ghback");
    setTimeout(() => {
      const g = gh();
      if (g && g.token) toast("GitHub est connecté : tu peux envoyer ton code.");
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
  async function ensureRepo() {
    const g = gh(); if (!g || !g.token) throw new Error("GitHub n'est pas connecté.");
    if (!g.login) { const u = await ghApi("/user"); g.login = u.login; ls.set(GH_KEY, g); }
    const name = ghRepoName();
    let repo;
    try { repo = await ghApi("/repos/" + g.login + "/" + name); }
    catch (e) {
      if (e.status !== 404) throw e;
      repo = await ghApi("/user/repos", { method: "POST", body: JSON.stringify({ name, description: "Mes exercices Python faits sur Pythonnn (pythonnn-eight.vercel.app)", auto_init: true, private: false }) });
      await new Promise((r) => setTimeout(r, 1500));
    }
    g.branch = repo.default_branch || "main"; g.repo = name; ls.set(GH_KEY, g);
    return g;
  }
  // Un seul « commit » pour un ou plusieurs fichiers.
  async function ghCommit(files, message) {
    const g = await ensureRepo(), base = "/repos/" + g.login + "/" + g.repo;
    let ref;
    for (let i = 0; i < 4; i++) { try { ref = await ghApi(base + "/git/ref/heads/" + g.branch); break; } catch (e) { if (i === 3) throw e; await new Promise((r) => setTimeout(r, 1500)); } }
    const parent = await ghApi(base + "/git/commits/" + ref.object.sha);
    const tree = await ghApi(base + "/git/trees", { method: "POST", body: JSON.stringify({ base_tree: parent.tree.sha, tree: files.map((f) => ({ path: f.path, mode: "100644", type: "blob", content: f.content })) }) });
    if (tree.sha === parent.tree.sha) return { g, unchanged: true };
    const commit = await ghApi(base + "/git/commits", { method: "POST", body: JSON.stringify({ message, tree: tree.sha, parents: [ref.object.sha] }) });
    await ghApi(base + "/git/refs/heads/" + g.branch, { method: "PATCH", body: JSON.stringify({ sha: commit.sha }) });
    return { g, commit };
  }
  const pad2 = (n) => String(n).padStart(2, "0");
  const ghPath = (c) => "section-" + pad2(c.section.n) + "/" + c.id.replace(/-/g, "_") + ".py";
  const fileFor = (c, code) => ({ path: ghPath(c), content: "# Pythonnn · Section " + c.section.n + " · " + c.title + "\n# " + (PN.isDone(c.id) ? "Défi réussi" : "En cours") + "\n\n" + String(code || "").replace(/\s+$/, "") + "\n" });
  const vscodeUrl = (g, path) => "https://vscode.dev/github/" + g.login + "/" + g.repo + (path ? "/blob/" + (g.branch || "main") + "/" + path : "");
  const repoUrl = (g) => "https://github.com/" + g.login + "/" + g.repo;
  function startersOf(c) { return [c.starter, window.EXTRA && window.EXTRA[c.id] && window.EXTRA[c.id].starter].filter(Boolean).map((s) => s.trim()); }
  function allFiles() {
    const S = PN.S, files = [];
    PN.ALL.forEach((c) => { const code = S.code[c.id]; if (code && code.trim() && !startersOf(c).includes(code.trim())) files.push(fileFor(c, code)); });
    const lines = ["# Mes exercices Python", "", "Code écrit sur [Pythonnn](https://pythonnn-eight.vercel.app), en suivant le livre « Maîtriser Python ».", "", "| Section | Défi | État |", "|---|---|---|"];
    PN.ALL.forEach((c) => { const f = files.find((x) => x.path === ghPath(c)); if (f) lines.push("| " + c.section.n + " | [" + c.title.replace(/\|/g, "-") + "](" + f.path + ") | " + (PN.isDone(c.id) ? "Réussi" : "En cours") + " |"); });
    files.push({ path: "README.md", content: lines.join("\n") + "\n" });
    return files;
  }

  function ghPanel() {
    const g = gh();
    const rows = [];
    if (!g || !g.token) {
      const b = h("button", { class: "btn small go", type: "button", html: IC.gh + "Connecter GitHub" });
      b.addEventListener("click", connectGitHub);
      rows.push(row("Envoyer ton code sur GitHub", "Relie ton compte GitHub pour enregistrer ton code dans un dépôt public (ton portfolio), défi par défi ou tout d'un coup. Il te faut un compte GitHub (gratuit).", b));
    } else {
      const repoIn = h("input", { type: "text", value: ghRepoName(), maxlength: "60", "aria-label": "Nom du dépôt", pattern: "[A-Za-z0-9._-]+" });
      repoIn.addEventListener("change", () => { const v = repoIn.value.trim().replace(/[^A-Za-z0-9._-]/g, "-") || "pythonnn-exercices"; repoIn.value = v; ls.set(GH_KEY, Object.assign(gh() || {}, { repo: v, branch: null })); toast("Dépôt choisi : " + v); });
      const all = h("button", { class: "btn small go", type: "button", html: IC.gh + "Envoyer tout mon code" });
      all.addEventListener("click", () => busyBtn(all, "Envoi…", async () => {
        try { const files = allFiles(); const r = await ghCommit(files, "Pythonnn : mise à jour de " + (files.length - 1) + " fichier(s)"); toast(r.unchanged ? "Rien de nouveau : ton dépôt est déjà à jour." : (files.length - 1) + " fichier(s) envoyé(s) sur GitHub."); PN.route(); }
        catch (e) { toast(e.message); }
      }));
      const off = h("button", { class: "btn small ghost", type: "button", text: "Déconnecter GitHub" });
      off.addEventListener("click", () => { ls.del(GH_KEY); toast("GitHub est déconnecté de cet appareil. Pour retirer complètement l'accès : GitHub, Settings, Applications."); PN.route(); });
      const links = g.login ? h("div", { class: "acc-links" },
        h("a", { class: "btn small ghost", href: repoUrl({ login: g.login, repo: ghRepoName() }), target: "_blank", rel: "noopener", html: IC.gh + "Voir le dépôt" }),
        h("a", { class: "btn small ghost", href: vscodeUrl({ login: g.login, repo: ghRepoName() }), target: "_blank", rel: "noopener", html: IC.vscode + "Ouvrir dans VS Code (navigateur)" }),
        h("a", { class: "btn small ghost", href: "vscode://vscode.git/clone?url=" + encodeURIComponent(repoUrl({ login: g.login, repo: ghRepoName() }) + ".git"), html: IC.vscode + "Cloner dans VS Code (ordinateur)" })) : null;
      rows.push(row("Compte GitHub", g.login ? "Connecté en tant que <b>" + PN.esc(g.login) + "</b> sur cet appareil." : "Connecté.", off));
      rows.push(row("Dépôt", "Créé automatiquement au premier envoi s'il n'existe pas. Chaque défi va dans <code>section-XX/</code>.", repoIn));
      rows.push(row("Tout envoyer", "Envoie le code de tous tes défis commencés, avec un README qui les liste.", all));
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
    ghBtn.addEventListener("click", async () => {
      const g = gh();
      if (!user || !g || !g.token) { toast(user ? "Connecte d'abord GitHub (page Compte)." : "Crée un compte (gratuit) puis connecte GitHub pour enregistrer ton code."); if (user) connectGitHub(); else location.hash = "#compte"; return; }
      await busyBtn(ghBtn, "Envoi…", async () => {
        try { const r = await ghCommit([fileFor(c, getCode())], "Pythonnn : " + c.title); toast(r.unchanged ? "Déjà à jour sur GitHub." : "Enregistré sur GitHub : " + r.g.repo + "/" + ghPath(c)); }
        catch (e) { toast(e.message); }
      });
    });
    vsBtn.addEventListener("click", async () => {
      const g = gh(), code = getCode();
      if (user && g && g.token) {
        const w = window.open("about:blank", "_blank");
        try { const r = await ghCommit([fileFor(c, code)], "Pythonnn : " + c.title); const url = vscodeUrl(r.g, ghPath(c)); if (w) w.location = url; else location.href = url; }
        catch (e) { if (w) w.close(); toast(e.message); }
        return;
      }
      try { await navigator.clipboard.writeText(code); } catch (e) {}
      window.open("https://vscode.dev/", "_blank", "noopener");
      toast("Code copié. Dans VS Code : Fichier, Nouveau fichier, puis colle (Ctrl+V). Connecte GitHub pour l'ouvrir directement.");
    });
  });

  /* ================= Défis entre joueurs ================= */
  PN.views.duels = () => ({ node: viewDuels(), view: "duels" });
  PN.views.duel = (id) => ({ node: viewDuel(id), view: "duels" });
  const pseudoOf = (map, id) => (map[id] && map[id].pseudo) || "Joueur";
  async function profilesFor(ids) {
    ids = [...new Set(ids.filter(Boolean))]; if (!ids.length) return {};
    const { data } = await sb.from("profiles").select("id,pseudo,rating").in("id", ids);
    return Object.fromEntries((data || []).map((p) => [p.id, p]));
  }
  const side = (d) => (d.creator === user.id ? "c" : "o"), other = (d) => (d.creator === user.id ? "o" : "c");
  const scoreOf = (d, s) => (d[s + "_start"] && d[s + "_end"] ? (new Date(d[s + "_end"]) - new Date(d[s + "_start"])) / 1000 + PENALTY * (d[s + "_tries"] || 0) : null);
  function duelState(d) {
    const me = side(d), op = other(d);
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
          sb.from("profiles").select("id,pseudo,rating,wins,losses,draws").order("rating", { ascending: false }).limit(60),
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
        h("span", { class: "rk", text: String(i + 1) }), h("b", { text: p.pseudo }), h("span", { class: "muted", text: p.wins + " V · " + p.draws + " N · " + p.losses + " D" }), h("span", { class: "elo", text: String(p.rating) }))));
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
