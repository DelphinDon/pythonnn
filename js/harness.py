# Moteur de vérification de Pythonnn.
# Exécute le code de l'apprenant et le compare aux cas de test.
import ast
import builtins
import io
import json
import math
import random as _random
import sys
import traceback
import types

FILENAME = "<ton code>"
MAX_OUTPUT = 20000


class _NoInput(Exception):
    pass


class _TooMuchOutput(Exception):
    pass


class _CappedOutput(io.StringIO):
    def write(self, s):
        if self.tell() + len(s) > MAX_OUTPUT:
            super().write(s[: max(0, MAX_OUTPUT - self.tell())])
            raise _TooMuchOutput()
        return super().write(s)


EXPLAIN = {
    "SyntaxError": "Erreur de syntaxe : il manque peut-être « : », une parenthèse, un guillemet, ou un mot est mal écrit.",
    "IndentationError": "Problème d'indentation : après une ligne qui finit par « : », le bloc doit être décalé de 4 espaces, et toutes ses lignes alignées.",
    "TabError": "Mélange de tabulations et d'espaces : utilise uniquement des espaces.",
    "NameError": "Python ne connaît pas ce nom. Vérifie l'orthographe (majuscules comprises) et que la variable ou la fonction existe avant d'être utilisée.",
    "TypeError": "Opération entre des types incompatibles (par exemple texte + nombre), ou mauvais nombre d'arguments. Pense à int(), str() ou vérifie l'appel.",
    "ValueError": "La valeur n'a pas le bon format (par exemple int('abc')).",
    "IndexError": "Tu demandes une position qui n'existe pas. Rappel : la première position est 0 et la dernière len(liste) - 1.",
    "KeyError": "Cette clé n'existe pas dans le dictionnaire. Utilise .get() ou vérifie avec « in ».",
    "ZeroDivisionError": "Division par zéro.",
    "AttributeError": "Cet objet n'a pas cet attribut ou cette méthode. Vérifie le nom, et dans une classe n'oublie pas self.",
    "RecursionError": "Ta fonction s'appelle sans fin : il manque un cas d'arrêt.",
    "FileNotFoundError": "Le fichier n'existe pas (encore). Vérifie le nom ou gère ce cas avec try / except.",
    "ModuleNotFoundError": "Ce module n'est pas disponible ici. Utilise la bibliothèque standard de Python.",
    "ImportError": "Import impossible : vérifie le nom du module et de ce que tu importes.",
    "UnboundLocalError": "Tu utilises une variable dans une fonction avant de lui donner une valeur.",
    "AssertionError": "Un assert a échoué : la condition testée est fausse.",
    "NotImplementedError": "Cette méthode n'est pas encore écrite.",
    "_NoInput": "Le programme demande plus de saisies (input) que prévu. Dans ce défi, n'utilise input() que si l'énoncé le demande.",
    "_TooMuchOutput": "Ton programme affiche beaucoup trop de texte : il y a sûrement une boucle qui ne s'arrête pas.",
}


def _explain(exc):
    name = type(exc).__name__
    line = None
    if isinstance(exc, SyntaxError) and exc.filename == FILENAME:
        line = exc.lineno
    else:
        for fr in traceback.extract_tb(exc.__traceback__):
            if fr.filename == FILENAME:
                line = fr.lineno
    if name == "_NoInput":
        msg = "input() appelé sans saisie disponible"
    elif name == "_TooMuchOutput":
        msg = "sortie trop longue"
    elif isinstance(exc, SyntaxError):
        msg = exc.msg
    else:
        msg = str(exc)
    return {
        "type": name.lstrip("_") if name.startswith("_") else name,
        "message": msg,
        "line": line,
        "explain": EXPLAIN.get(name, "Une erreur s'est produite pendant l'exécution."),
    }


class _Session:
    """Exécute du code avec input() simulé et sortie capturée."""

    def __init__(self, inputs=None, echo=False):
        self.inputs = list(inputs or [])
        self.echo = echo
        self.out = _CappedOutput()

    def _input(self, prompt=""):
        self.out.write(str(prompt))
        if not self.inputs:
            raise _NoInput()
        v = str(self.inputs.pop(0))
        if self.echo:
            self.out.write(v)
        self.out.write("\n")
        return v

    def __enter__(self):
        self._old = (sys.stdout, sys.stderr, builtins.input)
        sys.stdout = self.out
        sys.stderr = self.out
        builtins.input = self._input
        return self

    def __exit__(self, *a):
        sys.stdout, sys.stderr, builtins.input = self._old
        return False


_RANDOM_SAVED = {k: getattr(_random, k) for k in
                 ("randint", "choice", "random", "shuffle", "randrange", "sample", "uniform", "choices")}


def _restore_random():
    for k, v in _RANDOM_SAVED.items():
        setattr(_random, k, v)


def _new_module(name):
    mod = types.ModuleType(name)
    sys.modules[name] = mod
    return mod.__dict__


def _compile(code):
    return compile(code, FILENAME, "exec")


def _short(v, n=300):
    s = repr(v)
    return s if len(s) <= n else s[:n] + "…"


def _norm(s):
    return " ".join(str(s).lower().split())


def _equal(a, b):
    if isinstance(a, bool) or isinstance(b, bool):
        return a is b if isinstance(a, bool) and isinstance(b, bool) else a == b
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return math.isclose(a, b, rel_tol=1e-9, abs_tol=1e-9)
    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)) and type(a) is type(b):
        return len(a) == len(b) and all(_equal(x, y) for x, y in zip(a, b))
    return a == b


def run_free(code, inputs_json):
    """Bouton « Exécuter » : lance le programme, sans test."""
    inputs = json.loads(inputs_json or "[]")
    res = {"ok": True, "stdout": "", "error": None}
    try:
        compiled = _compile(code)
    except SyntaxError as e:
        res.update(ok=False, error=_explain(e))
        return json.dumps(res)
    ns = _new_module("__main__programme")
    ns["__name__"] = "__main__"
    s = _Session(inputs, echo=True)
    try:
        with s:
            exec(compiled, ns)
    except BaseException as e:  # noqa
        if isinstance(e, KeyboardInterrupt):
            raise
        res.update(ok=False, error=_explain(e))
    res["stdout"] = s.out.getvalue()
    return json.dumps(res)


def _check_forbid(code, forbid):
    for f in forbid or []:
        if f in code:
            return f
    return None


def run_tests(code, spec_json):
    spec = json.loads(spec_json)
    res = {"ok": False, "stage": "tests", "error": None, "stdout": "", "tests": []}
    try:
        compiled = _compile(code)
    except SyntaxError as e:
        res.update(stage="syntax", error=_explain(e))
        return json.dumps(res)
    bad = _check_forbid(code, spec.get("forbid"))
    if bad:
        res.update(stage="forbid", error={
            "type": "Règle du défi", "message": "« %s » est interdit dans ce défi" % bad.strip(),
            "line": None, "explain": "Ce défi te demande d'écrire l'algorithme toi-même, sans utiliser « %s »." % bad.strip()})
        return json.dumps(res)

    if spec["kind"] == "io":
        all_ok = True
        for i, case in enumerate(spec["cases"]):
            ns = _new_module("__main__programme")
            ns["__name__"] = "__main__"
            s = _Session(case.get("inputs", []))
            t = {"label": (case.get("label", "") + " · " if case.get("label") else "") + "Saisies : " + (", ".join(case.get("inputs", [])) or "aucune"),
                 "expected": " / ".join(case.get("expect", [])), "ok": False, "got": "", "error": None}
            try:
                _restore_random()
                with s:
                    if case.get("setup"):
                        exec(compile(case["setup"], "<test>", "exec"), {})
                    exec(compiled, ns)
                out = s.out.getvalue()
                t["got"] = out[-600:]
                low = _norm(out)
                missing = [e for e in case.get("expect", []) if _norm(e) not in low]
                present = [e for e in case.get("absent", []) if _norm(e) in low]
                t["ok"] = not missing and not present
                if missing:
                    t["detail"] = "Texte attendu absent : « %s »" % missing[0]
                elif present:
                    t["detail"] = "Ce texte ne devrait pas apparaître : « %s »" % present[0]
            except BaseException as e:  # noqa
                if isinstance(e, KeyboardInterrupt):
                    raise
                t["got"] = s.out.getvalue()[-600:]
                t["error"] = _explain(e)
            _restore_random()
            all_ok = all_ok and t["ok"]
            res["tests"].append(t)
            if i == 0:
                res["stdout"] = s.out.getvalue()
        res["ok"] = all_ok
        return json.dumps(res)

    # kind == "func" : on charge le code comme un module, puis on appelle.
    ns = _new_module("ton_code")
    s = _Session([])
    try:
        with s:
            exec(compiled, ns)
    except BaseException as e:  # noqa
        if isinstance(e, KeyboardInterrupt):
            raise
        res.update(stage="run", error=_explain(e), stdout=s.out.getvalue())
        return json.dumps(res)
    res["stdout"] = s.out.getvalue()
    all_ok = True
    for case in spec["cases"]:
        env = dict(ns)
        label = case["call"]
        if case.get("setup"):
            label = case["setup"].strip().replace("\n", " ; ") + " ; " + label
        t = {"label": label, "ok": False, "got": "", "error": None,
             "expected": ("lève " + case["raises"]) if case.get("raises") else case["expect"]}
        s2 = _Session([])
        try:
            with s2:
                if case.get("setup"):
                    exec(compile(case["setup"], "<test>", "exec"), env)
                if case.get("raises"):
                    try:
                        got = eval(compile(case["call"], "<test>", "eval"), env)
                        t["got"] = "aucune erreur (renvoie %s)" % _short(got)
                    except BaseException as e:  # noqa
                        if type(e).__name__ == case["raises"] or any(c.__name__ == case["raises"] for c in type(e).__mro__):
                            t["ok"] = True
                            t["got"] = "lève %s" % type(e).__name__
                        else:
                            raise
                else:
                    got = eval(compile(case["call"], "<test>", "eval"), env)
                    exp = eval(compile(case["expect"], "<test>", "eval"), env)
                    t["got"] = _short(got)
                    t["ok"] = _equal(got, exp)
        except BaseException as e:  # noqa
            if isinstance(e, KeyboardInterrupt):
                raise
            t["error"] = _explain(e)
        _restore_random()
        all_ok = all_ok and t["ok"]
        res["tests"].append(t)
    res["ok"] = all_ok
    return json.dumps(res)
