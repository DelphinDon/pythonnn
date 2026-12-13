/* Pythonnn — onglet Python Express (#apprendre) : toutes les notions du livre, chapitre par chapitre, avec des exemples
   qu'on lance dans la page. Une leçon = un chapitre (1 à 15) = une section du Parcours.
   Chargé AVANT app.js : il s'enregistre dans window.PN. Contenu : window.LECONS (js/data/lecons.js, généré). */
(function () {
  "use strict";
  const PN = (window.PN = window.PN || {});
  PN.hooks = Object.assign({ save: [], prefs: [], challenge: [], ready: [] }, PN.hooks || {});
  PN.views = PN.views || {};
  PN.hooks.ready.push(init);

  function init() {
    const { h, toast, I, SECTIONS, highlight } = PN;
    const L = window.LECONS || {};
    const LIVRE_PDF = "livre/Maitriser-Python.pdf";
    const KEY_LU = "pythonnn:lecons", KEY_TIP = "pythonnn:livre-ici";
    const PARTS = [[1, "Partie 1 · Les bases", 1, 6], [2, "Partie 2 · Le niveau intermédiaire", 7, 10], [3, "Partie 3 · POO et Python avancé", 11, 15]];
    const REDUCED = () => document.documentElement.dataset.motion === "reduce";
    const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
    const lus = () => ls.get(KEY_LU, {});
    const estLue = (n) => !!lus()[n];
    const marquer = (n, oui) => { const m = lus(); if (oui) m[n] = new Date().toISOString(); else delete m[n]; ls.set(KEY_LU, m); };
    // notions comprises ("1.4": date), meilleur score au mini-quiz (n: [bons, total]), dernier endroit lu
    const KEY_NOT = "pythonnn:notions", KEY_QZ = "pythonnn:lecon-quiz", KEY_POS = "pythonnn:lecon-pos";
    const comprises = () => ls.get(KEY_NOT, {});
    const nbCompris = (n) => { const c = comprises(); return L[n] ? L[n].notions.filter((x) => c[x.num]).length : 0; };
    // pages du livre pour chaque notion (lues dans js/data/extra.js)
    const PAGES = {};
    Object.values(window.EXTRA || {}).forEach((e) => (e.notions || []).forEach((x) => { if (x.num && x.page && !PAGES[x.num]) PAGES[x.num] = x.page; }));
    const IC = {
      dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>',
      reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
      arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    };
    // page du livre où commence chaque chapitre (lue dans js/data/extra.js)
    const chapPage = (n) => { const s = SECTIONS[n - 1]; for (const c of (s ? s.challenges : [])) { const e = (window.EXTRA || {})[c.id]; if (e && e.ref && e.ref.chapPage) return e.ref.chapPage; } return 0; };
    const secDone = (s) => s.challenges.every((c) => PN.isDone(c.id));
    const secOpen = (s) => { if (PN.sectionUnlocked) return PN.sectionUnlocked(s); const i = SECTIONS.indexOf(s); return i === 0 || secDone(SECTIONS[i - 1]); };
    const nb = (n) => Object.keys(L).filter((k) => +k === n).length;
    const ordre = Object.keys(L).map(Number).sort((a, b) => a - b);
    const nbEx = (n) => L[n].notions.reduce((a, x) => a + (x.html.match(/class="ex-src"/g) || []).length, 0);
    // la leçon conseillée : celle de la section en cours du parcours, sinon la première non lue
    function conseillee() {
      const cur = SECTIONS.findIndex((s) => !secDone(s)) + 1;
      if (cur >= 1 && L[cur] && !estLue(cur)) return cur;
      return ordre.find((n) => !estLue(n)) || 0;
    }

    /* ---------- l'icône du livre : Télécharger le livre / Écouter le podcast ---------- */
    function bookMenu(n) {
      const wrap = h("div", { class: "ap-book" });
      const btn = h("button", { class: "ap-book-btn", type: "button", title: "Le livre et le podcast", "aria-label": "Le livre et le podcast", "aria-haspopup": "true", "aria-expanded": "false", html: I.book });
      const page = n ? chapPage(n) : 0;
      const menu = h("div", { class: "ap-menu", role: "menu", hidden: true },
        h("a", { role: "menuitem", href: LIVRE_PDF + (page ? "#page=" + page : ""), download: "Maitriser-Python.pdf", target: "_blank", rel: "noopener", html: IC.dl + "<span>Télécharger le livre<small>PDF gratuit" + (n ? ", chapitre " + n + " page " + page : ", 15 chapitres et 8 projets") + "</small></span>" }),
        h("a", { role: "menuitem", href: "#podcast", html: I.podcast + "<span>Écouter le podcast<small>" + (n ? "Épisode " + n + ", le même chapitre en audio" : "Un épisode par chapitre") + "</small></span>",
          onclick: () => { if (n && window.Podcast) { try { Podcast.play(n); } catch (e) {} } } }));
      const fermer = () => { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); };
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const tip = wrap.querySelector(".ap-tip"); if (tip) tip.remove();
        btn.classList.remove("nouveau"); ls.set(KEY_TIP, 1);
        menu.hidden = !menu.hidden; btn.setAttribute("aria-expanded", String(!menu.hidden));
        if (!menu.hidden) menu.querySelector("a").focus();
      });
      menu.addEventListener("click", fermer);
      const out = (e) => { if (!wrap.isConnected) { document.removeEventListener("click", out); return; } if (!wrap.contains(e.target)) fermer(); };
      document.addEventListener("click", out);
      wrap.addEventListener("keydown", (e) => { if (e.key === "Escape") { fermer(); btn.focus(); } });
      wrap.append(btn, menu);
      if (!ls.get(KEY_TIP, 0)) {
        btn.classList.add("nouveau");
        wrap.append(h("div", { class: "ap-tip", role: "note", text: "Le livre et le podcast sont rangés ici : touche l'icône pour télécharger le livre ou écouter un épisode." }));
      }
      return wrap;
    }

    /* ---------- sommaire ---------- */
    function viewIndex() {
      const v = h("section", { class: "view apprendre" });
      const total = ordre.length, lues = ordre.filter(estLue).length, cons = conseillee();
      v.append(h("div", { class: "ap-head" },
        h("div", { class: "ap-title" },
          h("div", { class: "eyebrow", text: "Python Express" }),
          h("h1", { style: "margin-top:6px", text: "L'essentiel du livre, en accéléré" }),
          h("p", { class: "muted", style: "max-width:68ch;margin-top:6px", text: "Une leçon par chapitre, avec les explications du livre « Maîtriser Python » et des exemples que tu peux modifier et lancer directement dans la page. Lis la leçon, puis passe aux défis de la section qui va avec dans le Parcours." })),
        bookMenu(0)));
      const pos = ls.get(KEY_POS, null);
      const resume = !!(pos && L[pos.n] && !estLue(pos.n));
      if (resume) {
        const no = L[pos.n].notions.find((x) => x.num === pos.num) || L[pos.n].notions[0];
        v.append(h("div", { class: "panel ap-resume" },
          h("div", { class: "grow" }, h("div", { class: "eyebrow", text: "Reprendre là où tu t'étais arrêté" }), h("h3", { text: "Chapitre " + pos.n + " · " + no.num + " " + no.titre.replace(/`/g, "") }),
            h("p", { class: "muted", style: "margin:4px 0 0;font-size:0.8667rem", text: nbCompris(pos.n) + " / " + L[pos.n].notions.length + " notions comprises dans cette leçon" })),
          h("a", { class: "btn go", href: "#apprendre-" + pos.n + "-" + no.num, html: I.play + "Reprendre" })));
      }
      v.append(h("div", { class: "panel ap-progress" },
        h("b", { text: lues + " / " + total + " leçons lues" }),
        h("div", { class: "bar" }, h("i", { style: "width:" + (total ? lues / total * 100 : 0) + "%" })),
        resume ? null : cons ? h("a", { class: "btn go", href: "#apprendre-" + cons, html: I.play + (lues ? "Continuer : chapitre " + cons : "Commencer : chapitre 1") }) : h("span", { class: "muted", text: "Toutes les leçons sont lues. Bravo !" })));
      PARTS.forEach(([, nom, a, b]) => {
        const items = [];
        for (let n = a; n <= b; n++) {
          const s = SECTIONS[n - 1], l = L[n];
          if (!s) continue;
          const lue = l && estLue(n);
          items.push(h("a", { class: "ap-card" + (!l ? " bientot" : lue ? " lue" : n === cons ? " ici" : ""), href: l ? "#apprendre-" + n : null },
            h("span", { class: "ap-n", text: "Chapitre " + n }),
            h("h3", { text: l ? l.titre : s.title }),
            l ? h("span", { class: "ap-state", text: lue ? "Lue" : n === cons ? "À lire" : "" }) : h("span", { class: "ap-state", text: "Bientôt" }),
            l ? h("div", { class: "ap-meta" }, h("span", { text: nbCompris(n) ? nbCompris(n) + " / " + l.notions.length + " notions comprises" : l.notions.length + " notions" }), h("span", { text: nbEx(n) + (nbEx(n) > 1 ? " exemples" : " exemple") }), h("span", { text: "≈ " + l.minutes + " min" }), ls.get(KEY_QZ, {})[n] ? h("span", { text: "Quiz " + ls.get(KEY_QZ, {})[n].join(" / ") }) : null) : null,
            l && nbCompris(n) ? h("div", { class: "ap-prog" }, h("i", { style: "width:" + nbCompris(n) / l.notions.length * 100 + "%" })) : null));
        }
        items.forEach((x) => { const st = x.querySelector(".ap-state"); if (st && !st.textContent) st.remove(); });
        v.append(h("div", { class: "ap-part" }, h("div", { class: "eyebrow", text: nom }), h("div", { class: "ap-grid" }, items)));
      });
      v.append(h("p", { class: "muted", style: "font-size:0.8667rem", text: "Les 14 grands projets (sections 16 à 29) se font directement dans le Parcours : chaque étape y est expliquée." }));
      return v;
    }

    /* ---------- une leçon ---------- */
    function viewLecon(n, cible) {
      const l = L[n], s = SECTIONS[n - 1];
      if (!l || !s) return null;
      const part = PARTS.find((p) => n >= p[2] && n <= p[3]);
      const v = h("section", { class: "view lecon" });
      v.append(h("nav", { class: "crumbs" }, h("a", { href: "#apprendre", text: "Python Express" }), "›", h("span", { text: "Chapitre " + n })));
      const page = chapPage(n);
      v.append(h("div", { class: "ap-head" },
        h("div", { class: "ap-title" },
          h("div", { class: "eyebrow", text: "Chapitre " + n + " · " + part[1].replace(/^Partie \d · /, "") }),
          h("h1", { style: "margin-top:6px", text: l.titre }),
          h("p", { class: "muted", style: "margin-top:6px", text: "≈ " + l.minutes + " min · " + l.notions.length + " notions · " + nbEx(n) + (nbEx(n) > 1 ? " exemples à lancer" : " exemple à lancer") }),
          h("div", { class: "lecon-chips" },
            h("a", { class: "book-chip", href: LIVRE_PDF + (page ? "#page=" + page : ""), target: "_blank", rel: "noopener", title: "Ouvrir le livre à ce chapitre", html: I.book + "Livre : chapitre " + n + (page ? " (p. " + page + ")" : "") }),
            window.Podcast ? Podcast.chip(n) : null,
            h("a", { class: "book-chip", href: "#section-" + s.id, title: "Les défis de ce chapitre", html: I.path + "Section " + n + " du parcours" }))),
        bookMenu(n)));

      const main = h("div", { class: "lecon-main" });
      if (l.objectifs.length) main.append(h("div", { class: "panel lecon-obj" }, l.intro ? h("p", { class: "lecon-intro", text: l.intro }) : null, h("div", { class: "eyebrow", text: "Dans cette leçon" }), h("ul", null, l.objectifs.map((o) => h("li", { html: o })))));
      const progTxt = h("small"), progBar = h("i");
      const toc = h("nav", { class: "lecon-toc", "aria-label": "Sommaire de la leçon" }, h("b", { text: "Sommaire" }));
      const paintProg = () => { const c = nbCompris(n); progTxt.textContent = c + " / " + l.notions.length + " notions comprises"; progBar.style.width = c / l.notions.length * 100 + "%"; };
      const editors = {};
      const lu = h("button", { class: "btn", type: "button" });
      l.notions.forEach((no, i) => {
        const id = "notion-" + no.num.replace(".", "-");
        const txt = h("div", { class: "lecon-txt", html: no.html });
        const pg = PAGES[no.num] || 0;
        const okBtn = h("button", { class: "btn-compris", type: "button" });
        const sec = h("section", { class: "panel ap-notion", id, "data-num": no.num }, h("h2", null, h("span", { class: "num", text: no.num }), h("span", { html: no.titre.replace(/`([^`]+)`/g, "<code>$1</code>") })), txt,
          h("div", { class: "notion-foot" }, okBtn, h("span", { class: "grow" }),
            h("a", { class: "page", href: LIVRE_PDF + (pg ? "#page=" + pg : page ? "#page=" + page : ""), target: "_blank", rel: "noopener", title: "Plus de détails et d'exemples dans le livre", html: I.book + "Approfondir dans le livre" + (pg ? ", p. " + pg : "") })));
        main.append(sec);
        const ta = h("a", { href: "#apprendre-" + n + "-" + no.num, "data-t": id, onclick: (e) => { e.preventDefault(); const t = document.getElementById(id); if (t) t.scrollIntoView({ behavior: REDUCED() ? "auto" : "smooth", block: "start" }); }, html: '<span class="tick"></span><span class="muted">' + no.num + "</span> " + no.titre.replace(/`([^`]+)`/g, "$1") });
        toc.append(ta);
        const paintOk = () => { const ok = !!comprises()[no.num]; okBtn.setAttribute("aria-pressed", String(ok)); okBtn.innerHTML = ok ? I.check + "Compris" : I.check + "J'ai compris cette notion"; sec.classList.toggle("ok", ok); ta.classList.toggle("ok", ok); };
        okBtn.addEventListener("click", () => {
          const c = comprises(), was = !!c[no.num];
          if (was) delete c[no.num]; else c[no.num] = new Date().toISOString();
          ls.set(KEY_NOT, c); paintOk(); paintProg();
          if (!was) {
            try { if (PN.bumpDay) PN.bumpDay("a"); } catch (e) {}
            if (PN.Sfx) try { PN.Sfx.play("tap"); } catch (e) {}
            if (nbCompris(n) === l.notions.length && !estLue(n)) { marquer(n, true); paintLu(); toast("Bravo : toutes les notions du chapitre " + n + " sont comprises. Fais le mini-quiz, puis passe aux défis !"); }
          }
        });
        paintOk();
        txt.querySelectorAll("pre.static code").forEach((c) => { c.innerHTML = highlight(c.textContent); });
        txt.querySelectorAll(".ex-src").forEach((src) => src.replaceWith(exemple(src, editors)));
      });
      if (l.bilan) main.append(h("div", { class: "callout bilan" }, h("span", { class: "co-t", text: "Ce que tu sais faire après ce chapitre" }), h("div", { class: "lecon-txt bilan-list", html: l.bilan })));
      toc.append(h("div", { class: "toc-prog" }, progTxt, h("div", { class: "bar" }, progBar)));
      const qz = quiz(n, s); if (qz) main.append(qz);

      // fin de leçon : passer à la pratique
      function paintLu() { const ok = estLue(n); lu.innerHTML = (ok ? I.check + "Leçon lue" : "Marquer comme lue"); lu.classList.toggle("go", false); lu.setAttribute("aria-pressed", String(ok)); }
      lu.addEventListener("click", () => { marquer(n, !estLue(n)); paintLu(); if (estLue(n)) toast("Leçon " + n + " marquée comme lue."); });
      paintLu(); paintProg();
      const ouvert = secOpen(s), fait = secDone(s), cnt = s.challenges.filter((c) => PN.isDone(c.id)).length;
      main.append(h("div", { class: "panel lecon-end" },
        h("div", { class: "eyebrow", text: "Passe à la pratique" }),
        h("div", { class: "lecon-cta" },
          h("div", { class: "grow" },
            h("h2", { text: "Section " + n + " · " + s.title }),
            h("p", { class: "muted", text: fait ? "Section terminée : " + cnt + " / " + s.challenges.length + " défis réussis." : ouvert ? s.challenges.length + " défis t'attendent (" + cnt + " déjà réussis). Ils reprennent exactement les notions de cette leçon." : "Cette section se débloque quand tu as terminé la section " + (n - 1) + " du parcours." })),
          h("div", { class: "row", style: "gap:10px;flex-wrap:wrap" }, lu,
            h("a", { class: "btn go", href: "#section-" + s.id, onclick: () => { if (!estLue(n)) marquer(n, true); }, html: (ouvert ? I.play + "Aller aux défis" : I.path + "Voir la section") })))));
      const prev = ordre.filter((k) => k < n).pop(), next = ordre.find((k) => k > n);
      main.append(h("nav", { class: "lecon-nav" },
        prev ? h("a", { href: "#apprendre-" + prev }, h("small", { text: "← Chapitre " + prev }), h("b", { text: L[prev].titre })) : h("span"),
        next ? h("a", { class: "next", href: "#apprendre-" + next }, h("small", { text: "Chapitre " + next + " →" }), h("b", { text: L[next].titre })) : h("span")));

      v.append(h("div", { class: "lecon-body" }, main, toc));
      // sommaire qui suit la lecture
      let io = null;
      if ("IntersectionObserver" in window) {
        io = new IntersectionObserver((ents) => {
          ents.forEach((e) => { if (e.isIntersecting) { toc.querySelectorAll("a").forEach((a) => a.classList.toggle("on", a.dataset.t === e.target.id)); ls.set(KEY_POS, { n, num: e.target.dataset.num, t: Date.now() }); } });
        }, { rootMargin: "-20% 0px -70% 0px" });
        requestAnimationFrame(() => main.querySelectorAll(".ap-notion").forEach((x) => io.observe(x)));
      }
      PN.setCleanup(() => { if (io) io.disconnect(); });
      if (cible) setTimeout(() => { const t = document.getElementById("notion-" + cible.replace(".", "-")); if (t) t.scrollIntoView({ block: "start" }); }, 120);
      else ls.set(KEY_POS, { n, num: l.notions[0].num, t: Date.now() });
      return v;
    }

    /* ---------- mini-quiz de fin de leçon (questions du quiz de la section, js/data/revisions.js) ---------- */
    function quiz(n, s) {
      const r = (window.REVISIONS || {})[s.id];
      // 5 questions tirées parmi toutes celles de la section (les moins récemment vues d'abord), réponses mélangées
      const QV = PN.quizVus, mel = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      const vus = QV ? QV.vus() : {};
      const qs = r && r.quiz ? mel(mel(r.quiz.map((x, i) => ({ x, id: s.id + "-q" + i }))).sort((a, b) => (vus[a.id] || 0) - (vus[b.id] || 0)).slice(0, 5)).map((o) => { if (QV) QV.marquerVue(o.id); const ord = mel(o.x[1].map((_, k) => k)); return [o.x[0], ord.map((k) => o.x[1][k]), ord.indexOf(o.x[2]), o.x[3]]; }) : [];
      if (!qs.length) return null;
      const md = PN.md || ((x) => x);
      const inl = (x) => md(x).replace(/^<p>|<\/p>$/g, "");
      let bons = 0, faits = 0;
      const score = h("div", { class: "lq-score" });
      const best = ls.get(KEY_QZ, {})[n];
      const box = h("div", { class: "panel lecon-quiz" }, h("div", { class: "eyebrow", text: "Vérifie que tu as compris · " + qs.length + " questions" }),
        best ? h("p", { class: "muted", style: "margin:4px 0 0;font-size:0.8667rem", text: "Ton meilleur score : " + best[0] + " / " + best[1] + ". Tu peux le retenter quand tu veux." }) : null);
      qs.forEach(([q, choix, bon, expl]) => {
        const e = h("div", { class: "lq-e", hidden: true, html: inl(expl) });
        const btns = choix.map((c, i) => h("button", { type: "button", html: inl(c), onclick: () => {
          btns.forEach((b, j) => { b.disabled = true; if (j === bon) b.classList.add("bon"); });
          if (i !== bon) btns[i].classList.add("faux"); else bons++;
          faits++; e.hidden = false;
          if (PN.Sfx) try { PN.Sfx.play(i === bon ? "success" : "error"); } catch (x) {}
          if (faits === qs.length) fin();
        } }));
        box.append(h("div", { class: "lq-q" }, h("b", { html: inl(q) }), h("div", { class: "lq-c" }, btns), e));
      });
      function fin() {
        const m = ls.get(KEY_QZ, {}); if (!m[n] || bons > m[n][0]) { m[n] = [bons, qs.length]; ls.set(KEY_QZ, m); }
        try { if (PN.bumpDay) PN.bumpDay("a"); } catch (e) {}
        const parfait = bons === qs.length;
        if (parfait && PN.confetti && !REDUCED()) try { PN.confetti(1); } catch (e) {}
        score.replaceChildren(h("b", { text: bons + " / " + qs.length + (parfait ? " : parfait !" : bons >= qs.length - 1 ? " : très bien." : " : relis les notions marquées en rouge, puis réessaie.") }),
          h("button", { class: "btn small", type: "button", text: "Recommencer", onclick: () => { const nv = quiz(n, s); box.replaceWith(nv); } }),
          h("a", { class: "btn small", href: "#quiz", text: "Plus de questions dans l'Atelier" }));
      }
      box.append(score);
      return box;
    }

    /* ---------- exemple exécutable ---------- */
    function exemple(src, editors) {
      const code0 = src.textContent.replace(/\n+$/, ""), key = src.dataset.k;
      const inputs0 = (() => { try { return JSON.parse(src.dataset.in || "[]"); } catch (e) { return []; } })();
      const prev = (src.dataset.prev || "").split(" ").filter(Boolean);
      const box = h("div", { class: "ex" });
      const host = h("div", { class: "ex-host" });
      const out = h("pre", { class: "ex-out", hidden: true, "aria-live": "polite" });
      const runBtn = h("button", { class: "run", type: "button", html: I.play + "<span>Exécuter</span>" });
      const resetBtn = h("button", { class: "ghost", type: "button", title: "Remettre l'exemple d'origine", html: IC.reset + "<span>Réinitialiser</span>" });
      const usesInput = /\binput\(/.test(code0);
      const ta = usesInput ? h("textarea", { rows: String(Math.min(4, Math.max(1, inputs0.length))), spellcheck: "false", "aria-label": "Saisies simulées, une par ligne" }) : null;
      if (ta) ta.value = inputs0.join("\n");
      box.append(h("div", { class: "ex-bar" }, h("span", { class: "ex-lbl", html: "Exemple · Python" + (prev.length ? '<span class="suite">· suite de l\'exemple précédent</span>' : "") }), resetBtn, runBtn), host);
      if (ta) box.append(h("label", { class: "ex-in" }, h("span", { text: "Ce que l'utilisateur tape (une réponse par ligne) :" }), ta));
      box.append(out);
      let cm = null, fallback = null;
      const get = () => (cm ? cm.getValue() : fallback ? fallback.value : code0);
      editors[key] = { get };
      requestAnimationFrame(() => {
        if (window.CodeMirror) {
          cm = CodeMirror(host, { value: code0, mode: "python", lineNumbers: false, indentUnit: 4, tabSize: 4, indentWithTabs: false, matchBrackets: true, autoCloseBrackets: true, viewportMargin: Infinity, lineWrapping: false, inputStyle: "contenteditable", spellcheck: false,
            extraKeys: { Tab: (c) => (c.somethingSelected() ? c.indentSelection("add") : c.replaceSelection("    ", "end")), "Ctrl-Enter": run, "Cmd-Enter": run } });
        } else { fallback = h("textarea", { class: "fallback", spellcheck: "false", rows: String(code0.split("\n").length) }); fallback.value = code0; host.append(fallback); }
      });
      async function run() {
        runBtn.disabled = true; runBtn.lastChild.textContent = PyRunner.state === "ready" ? "Exécution…" : "Chargement de Python…";
        out.hidden = false; out.textContent = "";
        const avant = prev.map((k) => (editors[k] ? editors[k].get() : "")).join("\n");
        const fichier = /__file__/.test(get()) ? '__file__ = "/home/pyodide/travail/programme.py"' : "";
        const ins = ta ? ta.value.split("\n").filter((x, i, a) => x !== "" || i < a.length - 1) : [];
        let r;
        try { r = await PyRunner.run([fichier, avant, get()].filter(Boolean).join("\n"), ins); } catch (e) { r = { error: { type: "Erreur", message: String(e) } }; }
        runBtn.disabled = false; runBtn.lastChild.textContent = "Exécuter";
        out.replaceChildren();
        if (r.stdout) out.append(document.createTextNode(r.stdout.replace(/\n$/, "")));
        if (!r.stdout && !r.error) out.append(h("span", { class: "note", text: "Le programme a tourné sans rien afficher." }));
        if (r.error) {
          if (r.stdout) out.append(document.createTextNode("\n"));
          out.append(h("span", { class: "err", text: r.error.type + (r.error.line && !avant && !fichier ? " (ligne " + r.error.line + ")" : "") + " : " + r.error.message }));
          if (r.error.explain) out.append(h("span", { class: "note", text: "\n" + r.error.explain }));
        }
      }
      runBtn.addEventListener("click", run);
      resetBtn.addEventListener("click", () => { if (cm) cm.setValue(code0); else if (fallback) fallback.value = code0; if (ta) ta.value = inputs0.join("\n"); out.hidden = true; });
      return box;
    }

    PN.views.apprendre = (arg) => {
      if (arg) { const m = String(arg).match(/^(\d+)(?:-(\d+\.\d+))?$/); const n = m ? +m[1] : 0; const node = viewLecon(n, m && m[2]); if (node) setTimeout(() => PyRunner.warmup(), 300); return { node, view: "apprendre" }; }
      return { node: viewIndex(), view: "apprendre" };
    };

    // Une seule fois : quand le grand bloc du livre quitte l'accueil, on dit où il se trouve désormais.
    function annonce() {
      if ((location.hash || "#accueil") !== "#accueil") return;
      let vu = false; try { vu = !!localStorage.getItem("pythonnn:livre-annonce"); } catch (e) {}
      if (vu || document.querySelector("#app .book-panel")) return;
      try { localStorage.setItem("pythonnn:livre-annonce", "1"); } catch (e) {}
      setTimeout(() => toast("Le livre et le podcast sont maintenant rangés dans l'onglet Express (icône du livre)."), 900);
    }
    window.addEventListener("hashchange", () => setTimeout(annonce, 50));
    setTimeout(annonce, 400);
  }
})();
