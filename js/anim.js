/* Pythonnn · animation (13 décembre 2026), chargé AVANT pro.js (qui laisse alors le fond à ce fichier).
   1. Fond Python animé, par-dessus img/fond.svg :
      - deux rubans bleu et jaune (les couleurs du logo) qui ondulent lentement comme un serpent ;
      - des extraits de vrai code Python qui s'écrivent tout seuls, lettre par lettre, puis s'effacent ;
      - des mots-clés qui montent doucement, halo et grille de points autour de la souris.
   2. Mouvement de l'interface : cascade à l'arrivée de chaque page, cartes qui s'inclinent sous la souris,
      boutons « magnétiques », onde au clic, titres qui apparaissent mot par mot, barre de lecture en haut,
      barre du haut qui se resserre au défilement.
   Tout s'arrête avec « Animations réduites » (data-motion="reduce"), le réglage du système, ou quand l'onglet est caché.
   Le fond se coupe avec « Image de fond » désactivée (data-bg="off"). */
(function () {
  window.ANIM_BG = true;
  const root = document.documentElement;
  const reduced = () => root.getAttribute("data-motion") === "reduce" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const light = () => root.getAttribute("data-theme") === "light";

  /* ---------- 1. fond ---------- */
  const SNIPPETS = [
    'def saluer(nom: str) -> str:\n    return f"Bonjour {nom} !"',
    "for i, ligne in enumerate(lignes, 1):\n    print(i, ligne.strip())",
    "carres = [n ** 2 for n in range(10)\n          if n % 2 == 0]",
    "with open(\"notes.json\") as f:\n    notes = json.load(f)",
    "class Compte:\n    def __init__(self, solde=0):\n        self.solde = solde",
    "try:\n    age = int(saisie)\nexcept ValueError:\n    print(\"Nombre attendu\")",
    "@dataclass\nclass Produit:\n    nom: str\n    prix: float",
    "total = sum(p.prix for p in panier)\nprint(f\"{total:.2f} €\")",
    "def fib():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b",
    "import sqlite3\ncon = sqlite3.connect(\"app.db\")",
    "if __name__ == \"__main__\":\n    main()",
    "stock = {\"pommes\": 12, \"poires\": 7}\nstock[\"kiwis\"] = 3",
    ">>> import this\nBeautiful is better than ugly.",
    "async def charger(url):\n    async with session.get(url) as r:\n        return await r.json()",
    "assert moyenne([10, 20]) == 15",
    "$ python -m venv .venv\n$ pip install pytest",
  ];
  const KW = /\b(def|class|return|for|in|if|else|elif|while|try|except|with|as|import|from|yield|async|await|True|False|None|and|or|not|lambda)\b/g;
  const WORDS = ["def", "class", "import", "return", "yield", "lambda", "async", "await", "self", "__init__", "for", "in", "with", "try", "except", "None", "True", "->", "[]", "{}", "f\"\"", "@property", "print()", "len()", "range()", "dict", "list", "pytest", "venv", "pip", ">>>", "if __name__", "dataclass", "enumerate", "zip"];

  function bg() {
    const cv = document.createElement("canvas");
    cv.id = "pro-bg"; cv.setAttribute("aria-hidden", "true");
    document.body.prepend(cv);
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, dpr = 1, words = [], codes = [], mx = -999, my = -999, tmx = -999, tmy = -999, raf = 0, last = 0, t0 = performance.now(), lastFrame = 0;
    const GAP = 28;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(22, (W * H) / 60000));
      words = Array.from({ length: n }, () => ({ w: WORDS[(Math.random() * WORDS.length) | 0], x: Math.random() * W, y: Math.random() * H, v: 8 + Math.random() * 12, a: 0.06 + Math.random() * 0.08, s: 11 + Math.random() * 3 }));
      codes = []; const nc = W < 700 ? 2 : W < 1200 ? 3 : 4;
      for (let i = 0; i < nc; i++) codes.push(newCode(i, nc, true));
    }
    function newCode(i, nc, first) {
      const txt = SNIPPETS[(Math.random() * SNIPPETS.length) | 0];
      const col = W / nc, x = i * col + 20 + Math.random() * Math.max(10, col - 360), y = 90 + Math.random() * Math.max(10, H - 260);
      return { i, txt, x, y, shown: first ? Math.random() * txt.length : 0, speed: 14 + Math.random() * 10, hold: 0, fade: 1, phase: "type" };
    }
    function colors() {
      return light() ? { word: "47,95,204", glow: "47,95,204", code: "30,41,70", kw: "47,95,204", str: "176,120,8", y: "214,160,20", b: "47,95,204", k: 0.9 }
        : { word: "143,179,247", glow: "91,141,239", code: "200,210,230", kw: "120,165,250", str: "242,200,75", y: "242,200,75", b: "91,141,239", k: 1 };
    }
    function ribbon(t, c) {
      /* deux courbes entrelacées, comme le logo : bleu et jaune */
      const amp = Math.min(90, H * 0.11), base = H * 0.62, len = W + 200;
      for (const [rgb, ph, off, a] of [[c.b, 0, -14, 0.16], [c.y, Math.PI, 14, 0.12]]) {
        ctx.beginPath();
        for (let x = -100; x <= len; x += 16) {
          const k = x / W;
          const y = base + off + Math.sin(k * 5.2 + t * 0.00042 + ph) * amp * (0.55 + 0.45 * Math.sin(k * 2 + t * 0.0002)) + Math.sin(k * 13 + t * 0.0009) * 6;
          x === -100 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        const g = ctx.createLinearGradient(0, 0, W, 0);
        g.addColorStop(0, `rgba(${rgb},0)`); g.addColorStop(0.25, `rgba(${rgb},${a * c.k})`); g.addColorStop(0.75, `rgba(${rgb},${a * c.k})`); g.addColorStop(1, `rgba(${rgb},0)`);
        ctx.strokeStyle = g; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.lineWidth = 10; ctx.strokeStyle = g; ctx.globalAlpha = 0.18; ctx.stroke(); ctx.globalAlpha = 1;
      }
    }
    function drawCode(cd, c, dt) {
      if (cd.phase === "type") { cd.shown += cd.speed * dt; if (cd.shown >= cd.txt.length) { cd.shown = cd.txt.length; cd.phase = "hold"; cd.hold = 3 + Math.random() * 3; } }
      else if (cd.phase === "hold") { cd.hold -= dt; if (cd.hold <= 0) cd.phase = "fade"; }
      else { cd.fade -= dt * 0.6; if (cd.fade <= 0) { Object.assign(cd, newCode(cd.i, codes.length, false)); return; } }
      const vis = cd.txt.slice(0, Math.floor(cd.shown)), lines = vis.split("\n"), A = (light() ? 0.22 : 0.2) * cd.fade;
      ctx.font = "400 12.5px 'JetBrains Mono', ui-monospace, monospace";
      lines.forEach((ln, li) => {
        let x = cd.x; const y = cd.y + li * 19;
        /* coloration très simple : mots-clés, chaînes, reste */
        const parts = ln.split(/("[^"]*"?|'[^']*'?)/);
        for (const p of parts) {
          if (!p) continue;
          if (/^["']/.test(p)) { ctx.fillStyle = `rgba(${c.str},${A})`; ctx.fillText(p, x, y); x += ctx.measureText(p).width; continue; }
          let idx = 0; KW.lastIndex = 0; let m;
          while ((m = KW.exec(p))) {
            const before = p.slice(idx, m.index); ctx.fillStyle = `rgba(${c.code},${A})`; ctx.fillText(before, x, y); x += ctx.measureText(before).width;
            ctx.fillStyle = `rgba(${c.kw},${A * 1.5})`; ctx.fillText(m[0], x, y); x += ctx.measureText(m[0]).width; idx = m.index + m[0].length;
          }
          const rest = p.slice(idx); ctx.fillStyle = `rgba(${c.code},${A})`; ctx.fillText(rest, x, y); x += ctx.measureText(rest).width;
        }
        if (li === lines.length - 1 && cd.phase !== "fade" && Math.floor(performance.now() / 530) % 2 === 0) { ctx.fillStyle = `rgba(${c.kw},${A * 2})`; ctx.fillRect(x + 1, y - 11, 7, 14); }
      });
    }
    function draw(t) {
      const c = colors();
      ctx.clearRect(0, 0, W, H);
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t;
      ribbon(t - t0, c);
      for (const cd of codes) drawCode(cd, c, dt);
      mx += (tmx - mx) * 0.08; my += (tmy - my) * 0.08;
      if (mx > -500) {
        const x0 = Math.max(GAP / 2, Math.floor((mx - 220) / GAP) * GAP + GAP / 2), y0 = Math.max(GAP / 2, Math.floor((my - 220) / GAP) * GAP + GAP / 2);
        for (let y = y0; y < my + 220 && y < H; y += GAP) for (let x = x0; x < mx + 220 && x < W; x += GAP) {
          const d = Math.hypot(x - mx, y - my); if (d >= 220) continue;
          ctx.fillStyle = `rgba(${c.glow},${(1 - d / 220) * (light() ? 0.4 : 0.5)})`; ctx.fillRect(x, y, 1.6, 1.6);
        }
        const g = ctx.createRadialGradient(mx, my, 0, mx, my, 360); g.addColorStop(0, `rgba(${c.glow},${light() ? 0.06 : 0.08})`); g.addColorStop(1, `rgba(${c.glow},0)`); ctx.fillStyle = g; ctx.fillRect(mx - 360, my - 360, 720, 720);
      }
      for (const w of words) {
        w.y -= w.v * dt; if (w.y < -20) { w.y = H + 20; w.x = Math.random() * W; w.w = WORDS[(Math.random() * WORDS.length) | 0]; }
        ctx.font = `500 ${w.s}px 'JetBrains Mono', monospace`;
        ctx.fillStyle = `rgba(${c.word},${light() ? w.a * 0.9 : w.a})`; ctx.fillText(w.w, w.x, w.y);
      }
    }
    function loop(t) { raf = requestAnimationFrame(loop); if (t - lastFrame < 33) return; lastFrame = t; draw(t); }
    function run() {
      cancelAnimationFrame(raf); last = 0;
      if (root.getAttribute("data-bg") === "off") { ctx.clearRect(0, 0, W, H); return; }
      if (reduced() || document.hidden) { codes.forEach((cd) => { cd.shown = cd.txt.length; cd.phase = "hold"; cd.hold = 1e9; }); draw(performance.now()); return; }
      raf = requestAnimationFrame(loop);
    }
    size(); run();
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { size(); run(); }, 150); });
    document.addEventListener("visibilitychange", run);
    addEventListener("pointermove", (e) => { tmx = e.clientX; tmy = e.clientY; if (mx < -500) { mx = tmx; my = tmy; } }, { passive: true });
    new MutationObserver(run).observe(root, { attributes: true, attributeFilter: ["data-theme", "data-motion", "data-bg"] });
  }

  /* ---------- 2. interface ---------- */
  function ui() {
    /* barre de lecture + barre du haut qui se resserre */
    const prog = document.createElement("div"); prog.className = "an-progress"; prog.setAttribute("aria-hidden", "true"); document.body.append(prog);
    let ticking = false;
    function onScroll() {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const max = document.documentElement.scrollHeight - innerHeight, y = scrollY;
        prog.style.transform = "scaleX(" + (max > 40 ? Math.min(1, y / max) : 0) + ")";
        root.classList.toggle("an-scrolled", y > 12);
      });
    }
    addEventListener("scroll", onScroll, { passive: true }); onScroll();

    /* cascade à l'arrivée d'une page et titres mot par mot */
    const app = document.getElementById("app");
    const CARDS = ".panel, .stat, .path > *, .chal-list > *, .phases-mini > *, .card, .at-card, .bd-card, .lp-card, .ep, .faq details";
    function enter(view) {
      if (!view || view.dataset.an || reduced()) return;
      view.dataset.an = "1";
      let i = 0;
      view.querySelectorAll(CARDS).forEach((el) => {
        if (el.closest(".pro-reveal")) return;
        const r = el.getBoundingClientRect(); if (r.top > innerHeight + 40) return;
        el.style.setProperty("--an-i", Math.min(i++, 18)); el.classList.add("an-in");
      });
      const h = view.querySelector("h1");
      if (h && !h.querySelector(".hi-name") && !h.dataset.anw && h.childElementCount === 0 && h.textContent.length < 90) {
        h.dataset.anw = "1";
        const words = h.textContent.trim().split(/\s+/);
        h.setAttribute("aria-label", h.textContent.trim());
        h.innerHTML = words.map((w, k) => '<span class="an-w" aria-hidden="true" style="--an-w:' + k + '">' + w.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]) + "</span>").join(" ");
      }
    }
    if (app) {
      new MutationObserver(() => enter(app.firstElementChild)).observe(app, { childList: true });
      enter(app.firstElementChild);
    }

    if (!fine) return;
    /* cartes qui s'inclinent légèrement et reflet qui suit la souris */
    const TILT = ".panel, .stat, .path a, .chal-list a, .at-card, .bd-card, .lp-card";
    let cur = null;
    document.addEventListener("pointermove", (e) => {
      if (reduced()) return;
      const el = e.target.closest && e.target.closest(TILT);
      if (cur && cur !== el) { cur.style.removeProperty("--an-rx"); cur.style.removeProperty("--an-ry"); cur.classList.remove("an-tilt"); }
      cur = el; if (!el) return;
      if (el.querySelector(".CodeMirror, textarea, input") || el.offsetHeight > 520) return; /* pas d'inclinaison sur les grands blocs ni l'éditeur */
      const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      const k = r.width > 600 ? 1.2 : 3;
      el.classList.add("an-tilt");
      el.style.setProperty("--an-rx", (-py * k).toFixed(2) + "deg"); el.style.setProperty("--an-ry", (px * k).toFixed(2) + "deg");
      el.style.setProperty("--mx", e.clientX - r.left + "px"); el.style.setProperty("--my", e.clientY - r.top + "px");
    }, { passive: true });
    /* boutons principaux « magnétiques » */
    document.addEventListener("pointermove", (e) => {
      if (reduced()) return;
      const b = e.target.closest && e.target.closest(".btn.primary, .btn.go");
      document.querySelectorAll(".an-mag").forEach((x) => { if (x !== b) { x.classList.remove("an-mag"); x.style.removeProperty("--an-tx"); x.style.removeProperty("--an-ty"); } });
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.classList.add("an-mag");
      b.style.setProperty("--an-tx", ((e.clientX - r.left - r.width / 2) * 0.12).toFixed(1) + "px");
      b.style.setProperty("--an-ty", ((e.clientY - r.top - r.height / 2) * 0.18).toFixed(1) + "px");
    }, { passive: true });
  }
  /* onde au clic sur les boutons (aussi sur écran tactile) */
  document.addEventListener("pointerdown", (e) => {
    if (reduced()) return;
    const b = e.target.closest && e.target.closest(".btn, .pro-ib, .at-tab");
    if (!b) return;
    const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2.2, w = document.createElement("span");
    w.className = "an-ripple"; w.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    if (getComputedStyle(b).position === "static") b.style.position = "relative";
    b.append(w); setTimeout(() => w.remove(), 650);
  }, { passive: true });

  function start() { bg(); ui(); }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
