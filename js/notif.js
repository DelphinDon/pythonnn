/* Pythonnn · notifications sur le téléphone (14 décembre 2026).
   Le site ouvert : le rappel quotidien existait déjà (js/app.js). Ce fichier ajoute le site FERMÉ :
   - il recopie pour le service worker (cache "pn-notif") : rappel oui/non, heure, langue, jours réussis, mises à jour lues ;
   - il demande au navigateur un réveil régulier du service worker (Periodic Background Sync : Chrome/Edge sur Android,
     site installé sur l'écran d'accueil) ; le service worker envoie alors le rappel du jour et les annonces de mise à jour ;
   - dans Paramètres, une ligne explique ce qui marche sur ce téléphone. */
(function () {
  if (!("serviceWorker" in navigator) || !("caches" in window)) return;
  var get = function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  var lang = function () { try { return localStorage.getItem("pythonnn:langue") || "fr"; } catch (e) { return "fr"; } };
  var key = function (d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  function etat() {
    var P = get("pythonnn:prefs", {}) || {}, S = get("pythonnn:v1", {}) || {}, days = S.days || {};
    var ok = function (k) { var d = days[k]; return !!(d && (d.d || d.r || d.g)); };
    var faits = []; var d = new Date();
    for (var i = 0; i < 3; i++) { var k = key(d); if (ok(k)) faits.push(k); d.setDate(d.getDate() - 1); }
    var n = 0; d = new Date(); if (!ok(key(d))) d.setDate(d.getDate() - 1);
    while (ok(key(d)) && n < 3660) { n++; d.setDate(d.getDate() - 1); }
    return { rappel: !!P.remind, heure: P.remindAt || "19:00", langue: lang(), faits: faits, serie: n,
             lus: get("pythonnn:maj-lus", []), majs: (window.MAJ || []).map(function (m) { return m.id; }), maj: Date.now() };
  }
  function ecrire() {
    try {
      caches.open("pn-notif").then(function (c) {
        return c.match("/__pythonnn-notif.json").then(function (r) { return r ? r.json() : {}; }).catch(function () { return {}; }).then(function (old) {
          var st = etat(); st.envoye = old.envoye; st.annonces = old.annonces;   /* gardés : déjà envoyés par le service worker */
          return c.put("/__pythonnn-notif.json", new Response(JSON.stringify(st), { headers: { "Content-Type": "application/json" } }));
        });
      }).catch(function () {});
    } catch (e) {}
  }
  var possible = false;
  function inscrire() {
    navigator.serviceWorker.ready.then(function (reg) {
      if (!reg.periodicSync) return;
      possible = true;
      if (!("Notification" in window) || Notification.permission !== "granted") return;
      return navigator.permissions.query({ name: "periodic-background-sync" }).then(function (st) {
        if (st.state !== "granted") { possible = "installer"; return; }
        return reg.periodicSync.register("pythonnn-quotidien", { minInterval: 6 * 60 * 60 * 1000 });
      });
    }).catch(function () {});
  }
  var T = {
    fr: ["Sur ce téléphone : installe Pythonnn sur l'écran d'accueil (menu ⋮ → « Installer l'application ») pour recevoir le rappel et les nouveautés même quand le site est fermé.",
         "Rappels et nouveautés activés même site fermé (le téléphone choisit le moment exact, souvent à quelques minutes près).",
         "Ce navigateur n'envoie les notifications que lorsque le site est ouvert. Pour un rappel fiable chaque jour, ajoute aussi le rappel à ton agenda."],
    en: ["On this phone: install Pythonnn on your home screen (⋮ menu → “Install app”) to get the reminder and the news even when the site is closed.",
         "Reminders and news are on even when the site is closed (your phone picks the exact moment, often within a few minutes).",
         "This browser only sends notifications while the site is open. For a reliable daily reminder, also add the reminder to your calendar."],
    de: ["Auf diesem Handy: Installiere Pythonnn auf dem Startbildschirm (Menü ⋮ → „App installieren“), um die Erinnerung und Neuigkeiten auch bei geschlossener Website zu bekommen.",
         "Erinnerungen und Neuigkeiten sind auch bei geschlossener Website aktiv (dein Handy wählt den genauen Zeitpunkt, oft auf wenige Minuten genau).",
         "Dieser Browser schickt Benachrichtigungen nur, solange die Website offen ist. Für eine zuverlässige tägliche Erinnerung füge sie auch deinem Kalender hinzu."]
  };
  function note() {
    if (location.hash !== "#parametres") return;
    var lbl = Array.prototype.find.call(document.querySelectorAll("input[type=time]"), function () { return true; });
    if (!lbl || document.getElementById("pn-notif-note")) return;
    var row = lbl.closest(".row, .set-row, div") || lbl.parentNode;
    var t = T[lang()] || T.fr, standalone = matchMedia("(display-mode: standalone)").matches;
    var txt = possible === true && standalone ? t[1] : possible ? t[0] : t[2];
    var p = document.createElement("p"); p.id = "pn-notif-note"; p.className = "muted"; p.setAttribute("data-noi18n", "");
    p.style.cssText = "font-size:.8rem;margin:6px 0 0;max-width:62ch"; p.textContent = txt;
    row.parentNode.insertBefore(p, row.nextSibling);
  }
  function tout() { ecrire(); inscrire(); }
  addEventListener("load", function () { setTimeout(tout, 1500); });
  addEventListener("visibilitychange", function () { if (document.hidden) ecrire(); });
  addEventListener("hashchange", function () { setTimeout(note, 400); });
  setInterval(ecrire, 5 * 60 * 1000);
  document.addEventListener("change", function () { setTimeout(tout, 300); }, true);
  document.addEventListener("click", function () { setTimeout(ecrire, 800); }, true);
  new MutationObserver(function () { if (location.hash === "#parametres") note(); }).observe(document.documentElement, { childList: true, subtree: true });
})();
/* textes des notifications du site ouvert (js/app.js), traduits par js/i18n.js */
(function () {
  var W = window; W.I18N_DICT = W.I18N_DICT || {}; W.I18N_MOTIFS = W.I18N_MOTIFS || [];
  Object.assign(W.I18N_DICT, {
    "Mission de sauvetage": ["Rescue mission", "Rettungsmission"],
    "Ta flamme est gelée": ["Your flame is frozen", "Deine Flamme ist eingefroren"],
    "C'est l'heure de coder !": ["Time to code!", "Zeit zum Programmieren!"],
    "Un seul défi aujourd'hui suffit pour la garder.": ["Just one challenge today is enough to keep it.", "Eine einzige Aufgabe heute reicht, um sie zu halten."],
    "Un petit défi Python aujourd'hui ? Dix minutes suffisent.": ["A small Python challenge today? Ten minutes is enough.", "Heute eine kleine Python-Aufgabe? Zehn Minuten reichen."]
  });
  W.I18N_MOTIFS.unshift(
    [/^Ta série de (\d+) jours? t'attend$/, "Your $1-day streak is waiting", "Deine Serie von $1 Tag(en) wartet"],
    [/^2 jours manqués : relève la mission avant minuit pour garder ta série de (\d+) jours\.$/, "2 days missed: complete the mission before midnight to keep your $1-day streak.", "2 Tage verpasst: Erledige die Mission vor Mitternacht, um deine Serie von $1 Tagen zu halten."],
    [/^Un défi aujourd'hui la dégèle et garde ta série de (\d+) jours?\.$/, "One challenge today thaws it and keeps your $1-day streak.", "Eine Aufgabe heute taut sie auf und hält deine Serie von $1 Tag(en)."]
  );
})();
