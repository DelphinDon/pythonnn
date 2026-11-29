/* Worker qui fait tourner Python (Pyodide) en arrière-plan.
   S'il bloque (boucle infinie), la page le remplace par un nouveau. */
const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
importScripts(PYODIDE_URL + "pyodide.js");

let pyodide = null;

async function init() {
  try {
    pyodide = await loadPyodide({ indexURL: PYODIDE_URL });
    const harness = await (await fetch("harness.py")).text();
    pyodide.runPython(harness);
    pyodide.runPython("import os\nos.makedirs('/home/pyodide/travail', exist_ok=True)\nos.chdir('/home/pyodide/travail')");
    postMessage({ type: "ready" });
  } catch (e) {
    postMessage({ type: "fatal", message: String(e && e.message || e) });
  }
}
const ready = init();

onmessage = async (ev) => {
  await ready;
  const { id, action, code, payload, extra } = ev.data;
  try {
    // Charge les paquets nécessaires (ex. sqlite3) d'après les imports.
    try { await pyodide.loadPackagesFromImports(code + "\n" + (extra || "")); } catch (e) { /* le code signalera l'erreur */ }
    const fn = pyodide.globals.get(action === "test" ? "run_tests" : "run_free");
    const out = fn(code, payload);
    fn.destroy && fn.destroy();
    postMessage({ id, type: "result", result: JSON.parse(out) });
  } catch (e) {
    postMessage({ id, type: "result", result: { ok: false, stage: "internal", error: { type: "Erreur interne", message: String(e && e.message || e), line: null, explain: "Le moteur Python a rencontré un problème. Recharge la page et réessaie." }, tests: [], stdout: "" } });
  }
};
