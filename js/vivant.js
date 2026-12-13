/* Pythonnn · « vivant » : message d'accueil qui change selon le jour et l'heure,
   étiquettes de difficulté, badge de niveau animé et visite guidée pour les nouveaux.
   Chargé AVANT app.js (window.Vivant). La visite démarre seule une fois, puis depuis
   Paramètres ou la FAQ (Vivant.tour()). Toutes les animations s'arrêtent quand
   l'appareil ou les Paramètres demandent moins d'animations. */
(function () {
  "use strict";
  const V = (window.Vivant = window.Vivant || {});
  const reduced = () => document.documentElement.dataset.motion === "reduce" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const hash = (s) => { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return x >>> 0; };
  const pick = (arr, seed) => arr[hash(seed) % arr.length];

  /* ---------- difficulté ---------- */
  V.diff = function (xp) {
    if (xp <= 10) return { key: "facile", label: "Facile", dots: 1 };
    if (xp <= 40) return { key: "moyen", label: "Moyen", dots: 2 };
    return { key: "difficile", label: "Difficile", dots: 3 };
  };
  // Pastille « Facile / Moyen / Difficile » avec 3 petites barres.
  V.diffPill = function (xp, withXp) {
    const d = V.diff(xp), el = document.createElement("span");
    el.className = "pill dif " + d.key;
    el.title = "Difficulté : " + d.label + " · " + xp + " XP";
    el.innerHTML = '<span class="dif-bars" aria-hidden="true"><i' + (d.dots >= 1 ? ' class="on"' : "") + "></i><i" + (d.dots >= 2 ? ' class="on"' : "") + "></i><i" + (d.dots >= 3 ? ' class="on"' : "") + "></i></span>" + d.label + (withXp ? " · " + xp + " XP" : "");
    return el;
  };

  /* ---------- message d'accueil ---------- */
  const SLOTS = [
    // [de, à, clé, emoji]
    [0, 5, "nuit", "🌙"], [5, 11, "matin", "☀️"], [11, 14, "midi", "🍽️"], [14, 18, "aprem", "👋"], [18, 22, "soir", "🌆"], [22, 24, "tard", "🌙"],
  ];
  const HI = {
    nuit: ["Encore debout, {n} ?", "Session de nuit, {n} ?", "Bonsoir l'oiseau de nuit, {n}", "Chut… tout le monde dort, sauf toi et Python, {n}", "Les meilleurs bugs se corrigent la nuit, {n}", "Insomnie productive, {n} ?"],
    matin: ["Bonjour {n} !", "Hello {n}, bien dormi ?", "Un café et du Python, {n} ?", "Debout {n}, le code t'attend", "Bon matin {n}, on commence fort ?", "Salut {n}, prêt pour une session matinale ?", "Coucou {n}, la journée commence bien"],
    midi: ["Bon appétit {n} ! Un petit défi pour le dessert ?", "Pause de midi, {n} ? Parfait pour coder", "Hello {n}, une session express ?", "Salut {n}, on code entre deux bouchées ?"],
    aprem: ["Bon après-midi {n} !", "Re {n} ! On fait quoi aujourd'hui ?", "Hey {n}, ça code ?", "Salut {n}, on avance un peu ?", "Coucou {n}, prêt à débloquer la suite ?", "Hello {n}, ça va ? On s'y met ?"],
    soir: ["Bonsoir {n} !", "Hello {n}, une session du soir ?", "Hey {n}, ta journée s'est bien passée ?", "Bonsoir {n}, on termine la journée en codant ?", "Te revoilà {n} ! On s'y remet ?", "Salut {n}, un petit défi avant le dîner ?"],
    tard: ["Petite session avant de dormir, {n} ?", "Il se fait tard, {n}… un dernier défi ?", "Bonsoir {n}, un défi avant la nuit ?", "Hello {n}, on code au calme ?"],
  };
  const DAY = {
    1: ["Nouvelle semaine, nouveaux défis, {n} !", "Bon lundi {n}, on lance la semaine ?"],
    3: ["Déjà mercredi, {n} ! On garde le rythme ?"],
    5: ["Enfin vendredi, {n} ! Un défi pour finir la semaine ?", "Vendredi, {n} : le jour parfait pour un mini-projet"],
    6: ["Bon samedi {n} ! Du temps pour coder ?", "Week-end, {n} ! On se fait une belle session ?"],
    0: ["Dimanche tranquille, {n} ? Parfait pour coder", "Bon dimanche {n} ! Un défi au calme ?"],
  };
  const SUBS = {
    off: ["Ta flamme t'attend : un défi réussi suffit pour l'allumer.", "Un seul défi aujourd'hui, et ta flamme se rallume.", "On allume la flamme du jour ?"],
    lit: ["Flamme allumée pour aujourd'hui, bravo ! Tu peux continuer sur ta lancée.", "Défi du jour réussi. Encore un pour la route ?", "Ta flamme brûle aujourd'hui. Chaque défi en plus te rapproche du niveau suivant."],
  };
  function slotOf(hour) { return SLOTS.find((s) => hour >= s[0] && hour < s[1]) || SLOTS[3]; }
  /* ctx : { name, done, streak, doneToday, daysAway, lvLeft, secLeft, secN } */
  V.greet = function (ctx, salt) {
    const now = new Date(), sl = slotOf(now.getHours()), day = now.getDay(), key = now.toDateString() + "|" + sl[2] + "|" + (salt || 0);
    let pool;
    if (!ctx.done) pool = ["Bienvenue {n} ! Prêt pour ton premier défi ?", "Salut {n} ! On écrit ta première ligne de Python ?", "Hello {n}, ton aventure Python commence ici"];
    else if (ctx.daysAway >= 3) pool = ["Content de te revoir, {n} !", "Te revoilà {n} ! Tu nous as manqué", "Re-bonjour {n} ! On reprend où tu t'étais arrêté ?"];
    else {
      pool = HI[sl[2]].slice();
      (DAY[day] || []).forEach((p) => pool.push(p));
      if (ctx.doneToday) pool.push("Déjà un défi aujourd'hui, {n} ! On en remet un ?");
      if (ctx.streak >= 5) pool.push(ctx.streak + " jours d'affilée, {n} ! Ça chauffe");
    }
    const tpl = pick(pool, key), name = ctx.name || "toi";
    const html = esc(tpl).replace("{n}", '<span class="hi-name">' + esc(name) + "</span>");
    let sub = pick(SUBS[ctx.doneToday ? "lit" : "off"], key + "s");
    if (ctx.lvLeft > 0 && ctx.lvLeft <= 60) sub = "Plus que " + ctx.lvLeft + " XP avant le niveau suivant !";
    else if (ctx.secLeft === 1) sub = "Plus qu'un défi pour terminer la section " + ctx.secN + " !";
    return { html, sub, emoji: sl[3], slot: sl[2] };
  };
  // Mots qui apparaissent un par un (garde le prénom en un seul bloc).
  V.wordsIn = function (h1) {
    if (reduced()) return;
    const nodes = [...h1.childNodes]; h1.textContent = "";
    let i = 0;
    const add = (el) => { el.classList.add("w-in"); el.style.setProperty("--w", i++); h1.append(el); };
    nodes.forEach((n) => {
      if (n.nodeType === 3) n.textContent.split(/(\s+)/).forEach((w) => { if (!w) return; if (/^\s+$/.test(w)) { h1.append(" "); return; } const s = document.createElement("span"); s.textContent = w; add(s); });
      else add(n);
    });
  };

  /* ---------- badge de niveau ---------- */
  const FX = ["spin", "flip", "jelly", "bounce", "wink", "roll"];
  V.badge = function (el) {
    let t = null, last = "";
    const play = (fx) => {
      if (reduced() || !el.isConnected) return;
      el.classList.remove(...FX.map((f) => "fx-" + f)); void el.offsetWidth;
      el.classList.add("fx-" + fx); last = fx;
    };
    const loop = () => {
      if (!el.isConnected) return;
      if (!document.hidden) { let fx; do fx = FX[(Math.random() * FX.length) | 0]; while (fx === last); play(fx); }
      t = setTimeout(loop, 6000 + Math.random() * 6000);
    };
    t = setTimeout(loop, 2200);
    el.addEventListener("animationend", (e) => { if (e.target === el) el.classList.remove(...FX.map((f) => "fx-" + f)); });
    el.addEventListener("click", () => {
      play("spin");
      if (reduced()) return;
      const r = el.getBoundingClientRect();
      for (let k = 0; k < 10; k++) {
        const s = document.createElement("span"); s.className = "lv-spark"; s.textContent = k % 3 ? "✦" : "★";
        const a = (k / 10) * Math.PI * 2;
        s.style.cssText = "left:" + (r.left + r.width / 2) + "px;top:" + (r.top + r.height / 2) + "px;--dx:" + Math.cos(a) * 70 + "px;--dy:" + Math.sin(a) * 70 + "px";
        document.body.append(s); setTimeout(() => s.remove(), 900);
      }
    });
    return () => clearTimeout(t);
  };

  /* ---------- visite guidée ---------- */
  const TOUR_KEY = "pythonnn:visite";
  const STEPS = [
    { code: "import pythonnn", title: "Bienvenue sur Pythonnn !", text: "Petite visite de 1 minute pour savoir à quoi sert chaque bouton. Tu peux la passer et la revoir quand tu veux depuis les Paramètres.", ic: "🐍" },
    { sel: ".topbar .logo", code: "pythonnn.accueil()", title: "Le logo", text: "Un clic dessus te ramène toujours à l'accueil, où que tu sois.", ic: "🏠" },
    { sel: '#nav a[data-v="accueil"]', code: "tableau_de_bord()", title: "Accueil", text: "Ton tableau de bord : ton niveau, tes XP, ta flamme et la prochaine étape à faire.", ic: "📊" },
    { sel: '#nav a[data-v="parcours"]', code: "for section in parcours:", title: "Parcours", text: "Les " + (window.SECTIONS || []).length + " sections, de zéro aux projets pros. Chaque section = un chapitre du livre. Réussis un défi pour débloquer le suivant.", ic: "🧭" },
    { sel: '#nav a[data-v="apprendre"]', code: "apprendre(chapitre)", title: "Python Express", text: "L'essentiel du livre, en accéléré : chaque chapitre en une leçon, avec des exemples que tu lances directement dans la page. L'icône du livre, en haut de cette page, permet de le télécharger ou d'écouter le podcast.", ic: "📖" },
    { sel: '#nav a[data-v="atelier"]', code: "atelier.reviser()", title: "Atelier", text: "Pour réviser : cartes mémoire, quiz, ton journal de bord et la page Git pour publier ton code.", ic: "🧰" },
    { sel: '#nav a[data-v="ecoute"]', code: "ecoute.play()", title: "Écoute", text: "Le podcast du livre (un épisode par chapitre, pour écouter en marchant ou dans les transports) et ta propre musique pour coder.", ic: "🎧" },
    { sel: '#nav a[data-v="duels"]', code: "duel(toi, ami)", title: "Défis entre joueurs", text: "Affronte d'autres apprenants sur un problème chronométré. Il faut un compte (gratuit).", ic: "⚔️" },
    { sel: "#chipStreak", code: "flamme += 1", title: "Ta flamme", text: "Réussis au moins un défi par jour pour garder ta série. Un jour manqué la gèle, deux jours déclenchent une mission de sauvetage.", ic: "🔥" },
    { sel: "#chipXp", code: "xp += difficulte", title: "Tes XP", text: "Chaque défi rapporte des XP selon sa difficulté : Facile 10, Moyen 20 à 40, Difficile 50 ou 60. Les XP font monter ton niveau.", ic: "⭐" },
    { sel: ".top-stats .acct", code: "compte.connexion()", title: "Ton compte", text: "Crée un compte pour retrouver ta progression sur tous tes appareils et envoyer ton code sur GitHub.", ic: "👤" },
    { sel: '.top-stats .gear[data-v="parametres"]', code: "reglages.update()", title: "Paramètres", text: "Thème clair ou sombre, taille du texte, sons, animations… et le bouton pour revoir cette visite.", ic: "⚙️" },
    { sel: ".hello .level", code: "niveau.monter()", title: "Ton niveau", text: "Ta barre d'XP jusqu'au niveau suivant. Clique sur le badge, il adore ça.", ic: "🏅", home: true },
    { sel: ".continue .btn.go", code: "continuer()", title: "Continuer", text: "Le bouton le plus important : il t'emmène directement au prochain défi à faire.", ic: "▶️", home: true },
    { sel: ".book-panel", code: "open('livre.pdf')", title: "Le livre", text: "Le livre gratuit « Maîtriser Python » : lis le chapitre, puis fais les défis de la section qui va avec.", ic: "📘", home: true },
    { code: "print('À toi de jouer !')", title: "C'est parti !", text: "Tu sais tout. Écris ton code, clique sur « Vérifier », et la suite se débloque quand ça marche.", ic: "🚀", last: true },
  ];
  const visible = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden"; };
  V.tourSeen = () => { try { return !!localStorage.getItem(TOUR_KEY); } catch (e) { return true; } };
  V.tour = function () {
    if (document.querySelector(".tour")) return;
    if (location.hash && location.hash !== "#accueil") location.hash = "#accueil";
    try { localStorage.setItem(TOUR_KEY, new Date().toISOString()); } catch (e) {}
    setTimeout(run, 350);
  };
  function run() {
    const steps = STEPS.filter((s) => !s.sel || visible(document.querySelector(s.sel)));
    const root = document.createElement("div"); root.className = "tour"; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "Visite guidée");
    const spot = document.createElement("div"); spot.className = "tour-spot";
    const bub = document.createElement("div"); bub.className = "tour-bub";
    root.append(spot, bub); document.body.append(root);
    document.documentElement.classList.add("tour-on");
    let i = 0, typeT = null;
    const close = () => {
      clearInterval(typeT); root.classList.add("out"); document.removeEventListener("keydown", onKey); removeEventListener("resize", place); removeEventListener("scroll", place, true);
      document.documentElement.classList.remove("tour-on"); setTimeout(() => root.remove(), 250);
    };
    const onKey = (e) => { if (e.key === "Escape") close(); else if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1); };
    function place() {
      const st = steps[i], el = st.sel && document.querySelector(st.sel);
      const vw = innerWidth, vh = innerHeight, bw = Math.min(360, vw - 24);
      bub.style.width = bw + "px";
      if (!el) {
        spot.classList.add("none"); bub.dataset.side = "center";
        bub.style.left = (vw - bw) / 2 + "px"; bub.style.top = Math.max(16, (vh - bub.offsetHeight) / 2) + "px"; return;
      }
      spot.classList.remove("none");
      const r = el.getBoundingClientRect(), pad = 6;
      spot.style.cssText = "left:" + (r.left - pad) + "px;top:" + (r.top - pad) + "px;width:" + (r.width + pad * 2) + "px;height:" + (r.height + pad * 2) + "px";
      const bh = bub.offsetHeight, below = vh - r.bottom, gap = 16;
      let side = below >= bh + gap + 8 || below > r.top ? "below" : "above";
      let top = side === "below" ? r.bottom + pad + gap : r.top - pad - gap - bh;
      top = Math.max(8, Math.min(top, vh - bh - 8));
      let left = r.left + r.width / 2 - bw / 2; left = Math.max(12, Math.min(left, vw - bw - 12));
      bub.dataset.side = side; bub.style.left = left + "px"; bub.style.top = top + "px";
      bub.style.setProperty("--ax", Math.max(18, Math.min(bw - 18, r.left + r.width / 2 - left)) + "px");
    }
    function go(d) {
      const n = i + d; if (n < 0) return; if (n >= steps.length) { close(); return; }
      i = n; paint();
    }
    function paint() {
      const st = steps[i], el = st.sel && document.querySelector(st.sel);
      if (el && st.home) { const r = el.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 90) el.scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" }); }
      const dots = steps.map((_, k) => '<i class="' + (k === i ? "on" : k < i ? "past" : "") + '"></i>').join("");
      bub.innerHTML =
        '<div class="tour-bar"><span class="tb-dots" aria-hidden="true"><b></b><b></b><b></b></span><span class="tb-file">visite.py · ' + (i + 1) + "/" + steps.length + '</span><button type="button" class="tour-x" aria-label="Passer la visite">✕</button></div>' +
        '<div class="tour-body"><div class="tour-code" aria-hidden="true"><span class="tc-p">&gt;&gt;&gt;</span> <span class="tc-t"></span><span class="tc-c">▍</span></div>' +
        '<div class="tour-head"><span class="tour-ic" aria-hidden="true">' + st.ic + "</span><h3>" + esc(st.title) + "</h3></div><p>" + esc(st.text) + "</p>" +
        '<div class="tour-foot"><span class="tour-dots" aria-hidden="true">' + dots + "</span>" +
        (i > 0 ? '<button type="button" class="btn small ghost tour-prev">Retour</button>' : '<button type="button" class="btn small ghost tour-skip">Passer</button>') +
        '<button type="button" class="btn small go tour-next">' + (st.last ? "Commencer" : i === 0 ? "C'est parti" : "Suivant") + "</button></div></div>";
      bub.querySelector(".tour-x").onclick = close;
      const sk = bub.querySelector(".tour-skip"); if (sk) sk.onclick = close;
      const pv = bub.querySelector(".tour-prev"); if (pv) pv.onclick = () => go(-1);
      bub.querySelector(".tour-next").onclick = () => { if (st.last) { close(); const b = document.querySelector(".continue .btn.go"); if (b) location.hash = b.getAttribute("href"); } else go(1); };
      // la ligne de code se tape toute seule
      const tt = bub.querySelector(".tc-t"); clearInterval(typeT);
      if (reduced()) tt.textContent = st.code;
      else { let k = 0; typeT = setInterval(() => { tt.textContent = st.code.slice(0, ++k); if (k >= st.code.length) clearInterval(typeT); }, 32); }
      bub.classList.remove("pop"); void bub.offsetWidth; bub.classList.add("pop");
      place(); setTimeout(place, 380);
      bub.querySelector(".tour-next").focus({ preventScroll: true });
    }
    root.addEventListener("click", (e) => { if (e.target === root) go(1); });
    spot.addEventListener("click", () => go(1));
    document.addEventListener("keydown", onKey); addEventListener("resize", place); addEventListener("scroll", place, true);
    paint();
  }
  // Démarrage automatique, une seule fois : sur l'accueil, quand l'écran de bienvenue est fermé.
  V.autoTour = function () {
    if (V.tourSeen()) return;
    let n = 0;
    const tick = () => {
      if (V.tourSeen() || ++n > 600) return;
      const busy = document.querySelector(".welcome-ov, .overlay, .tour, .np.open");
      let ready = n > 8; try { ready = ready || !!localStorage.getItem("pythonnn:accueil-compte") || !(window.PN && window.PN.welcome); } catch (e) { ready = true; }
      if (!busy && ready && (location.hash === "" || location.hash === "#accueil") && document.querySelector(".hello")) { setTimeout(() => { if (!document.querySelector(".welcome-ov, .overlay") && !V.tourSeen()) V.tour(); }, 900); return; }
      setTimeout(tick, 1000);
    };
    setTimeout(tick, 1500);
  };
})();
