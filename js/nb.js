/* Pythonnn · note « NB » à côté de l'éditeur (14 décembre 2026).
   Quand le code de départ contient `pass` (Code flash, défis, défis entre joueurs), une petite note au-dessus de l'éditeur
   explique que ce mot ne fait que réserver la place et qu'il faut l'effacer pour écrire sa solution.
   La note est hors du code (le correcteur ne la voit pas) et disparaît dès qu'il n'y a plus de ligne `pass`. */
(function () {
  const I = window.I18N || { lang: "fr" };
  const TXT = {
    fr: "<b>NB</b> Le mot <code>pass</code> ne fait que réserver la place : il veut dire « rien pour l'instant ». Efface-le et écris ton code à sa place.",
    en: "<b>NB</b> The word <code>pass</code> only holds the place: it means “nothing yet”. Delete it and write your code in its place.",
    de: "<b>NB</b> Das Wort <code>pass</code> hält nur den Platz frei: Es bedeutet „noch nichts“. Lösche es und schreibe deinen Code an seine Stelle.",
  };
  const PASS = /^[ \t]*pass[ \t]*(#.*)?$/m;
  function watch(el) {
    const cm = el.CodeMirror;
    if (!cm || el.dataset.nb) return;
    el.dataset.nb = "1";
    const note = document.createElement("div");
    note.className = "nb-pass"; note.setAttribute("role", "note"); note.setAttribute("data-noi18n", "");
    note.innerHTML = TXT[I.lang] || TXT.fr;
    el.parentNode.insertBefore(note, el);
    const upd = () => { note.hidden = !PASS.test(cm.getValue()); };
    upd(); cm.on("change", upd);
  }
  let t = 0;
  function scan() { clearTimeout(t); t = setTimeout(() => document.querySelectorAll(".CodeMirror").forEach(watch), 120); }
  function start() { const app = document.getElementById("app"); if (!app) return; new MutationObserver(scan).observe(app, { childList: true, subtree: true }); scan(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
