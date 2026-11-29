/* Gère le worker Python : démarrage, file d'attente, délai maximum. */
(function () {
  const TIMEOUT_MS = 8000;
  let worker = null, state = "idle", readyResolve, readyPromise, pending = null, seq = 0;
  const listeners = new Set();

  function setState(s, detail) { state = s; listeners.forEach((fn) => fn(s, detail)); }

  function start() {
    readyPromise = new Promise((r) => (readyResolve = r));
    setState("loading");
    worker = new Worker("js/py-worker.js");
    worker.onmessage = (ev) => {
      const m = ev.data;
      if (m.type === "ready") { setState("ready"); readyResolve(true); }
      else if (m.type === "fatal") { setState("error", m.message); readyResolve(false); }
      else if (m.type === "result" && pending && pending.id === m.id) {
        clearTimeout(pending.timer); const p = pending; pending = null; p.resolve(m.result);
      }
    };
    worker.onerror = () => { setState("error", "Impossible de charger Python."); readyResolve(false); };
  }

  function restart() { try { worker && worker.terminate(); } catch (e) {} start(); }

  async function call(action, code, payload, extra) {
    if (!worker) start();
    const ok = await readyPromise;
    if (!ok) return { ok: false, stage: "internal", tests: [], stdout: "", error: { type: "Python indisponible", message: "Le moteur Python n'a pas pu se charger.", line: null, explain: "Vérifie ta connexion internet (Python est téléchargé au premier lancement, environ 10 Mo), puis recharge la page." } };
    if (pending) return { ok: false, stage: "internal", tests: [], stdout: "", error: { type: "Patiente", message: "Une exécution est déjà en cours.", line: null, explain: "" } };
    return new Promise((resolve) => {
      const id = ++seq;
      const timer = setTimeout(() => {
        pending = null;
        restart();
        resolve({ ok: false, stage: "timeout", tests: [], stdout: "", error: { type: "Temps dépassé", message: "Ton programme tourne depuis plus de 8 secondes.", line: null, explain: "Il y a sûrement une boucle qui ne s'arrête jamais : vérifie que la condition du while finit par devenir fausse." } });
      }, TIMEOUT_MS);
      pending = { id, resolve, timer };
      worker.postMessage({ id, action, code, payload, extra });
    });
  }

  window.PyRunner = {
    warmup() { if (!worker) start(); },
    onState(fn) { listeners.add(fn); fn(state); return () => listeners.delete(fn); },
    get state() { return state; },
    run(code, inputs) { return call("run", code, JSON.stringify(inputs || [])); },
    test(code, spec) {
      const extra = (spec.cases || []).map((c) => c.setup || "").join("\n");
      return call("test", code, JSON.stringify(spec), extra);
    },
  };
})();
