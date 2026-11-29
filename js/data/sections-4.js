/* Pythonnn — Partie 4 du livre « Maîtriser Python » : les projets professionnels 5 à 8 (sections 20 à 23).
   Dans le navigateur, on vérifie le cœur logique de chaque projet (sans serveur, réseau ni clé d'API). */
window.SECTIONS = window.SECTIONS || [];
(function () {
  const R = String.raw;
  const T = (call, expect, setup) => (setup ? { setup, call, expect } : { call, expect });
  const RAISE = (call, raises, setup) => (setup ? { setup, call, raises } : { call, raises });
  const F = (...cases) => ({ kind: "func", cases });

  /* ---------- Briques partagées de HabitAPI ---------- */
  const VALIDER = R`FREQUENCES = ("quotidienne", "hebdomadaire")
CHAMPS = {"nom", "frequence", "objectif"}


def valider_habitude(donnees):
    if not isinstance(donnees, dict):
        return None, ["Le corps doit être un objet JSON."]
    erreurs = []
    nom = donnees.get("nom")
    if not isinstance(nom, str) or not nom.strip():
        erreurs.append("Le champ « nom » est obligatoire.")
    elif len(nom.strip()) > 50:
        erreurs.append("Le nom ne doit pas dépasser 50 caractères.")
    frequence = donnees.get("frequence", "quotidienne")
    if frequence not in FREQUENCES:
        erreurs.append("La fréquence doit être « quotidienne » ou « hebdomadaire ».")
    objectif = donnees.get("objectif", 1)
    if not isinstance(objectif, int) or isinstance(objectif, bool) or objectif < 1:
        erreurs.append("L'objectif doit être un entier supérieur ou égal à 1.")
    for champ in sorted(set(donnees) - CHAMPS):
        erreurs.append(f"Champ inconnu : {champ}.")
    if erreurs:
        return None, erreurs
    return {"nom": nom.strip(), "frequence": frequence, "objectif": objectif}, []
`;

  const ROUTEUR = R`class Routeur:
    def __init__(self):
        self.routes = []   # (methode, morceaux du motif, fonction)

    def route(self, methode, motif):
        def decorer(fonction):
            self.routes.append((methode.upper(), motif.strip("/").split("/"), fonction))
            return fonction
        return decorer

    @staticmethod
    def _correspond(morceaux_motif, morceaux_chemin):
        if len(morceaux_motif) != len(morceaux_chemin):
            return None
        params = {}
        for m, c in zip(morceaux_motif, morceaux_chemin):
            if m.startswith("{") and m.endswith("}"):
                if not c.isdigit():
                    return None
                params[m[1:-1]] = int(c)
            elif m != c:
                return None
        return params

    def traiter(self, methode, chemin, corps=None):
        morceaux = chemin.strip("/").split("/")
        chemin_connu = False
        for m, motif, fonction in self.routes:
            params = self._correspond(motif, morceaux)
            if params is None:
                continue
            chemin_connu = True
            if m == methode.upper():
                return fonction(corps, **params)
        if chemin_connu:
            return 405, {"erreur": "Méthode non autorisée"}
        return 404, {"erreur": "Route introuvable"}
`;

  /* ---------- Briques partagées de Sentimètre ---------- */
  const TOKENISER = R`import re

MOTS_VIDES = {"le", "la", "les", "un", "une", "des", "de", "du", "et", "est", "ce", "c", "il", "elle",
              "je", "j", "ne", "n", "ai", "a", "à", "en", "que", "qui", "film", "on", "l", "d", "au", "été"}
NEGATIONS = {"pas", "jamais", "rien", "aucun"}


def tokeniser(texte):
    jetons = []
    nier = False
    for mot in re.findall(r"[a-zàâäçéèêëîïôöùûüÿœ]+", texte.lower()):
        if mot in NEGATIONS:
            nier = True
            continue
        if mot in MOTS_VIDES:
            continue
        jetons.append("non_" + mot if nier else mot)
        nier = False
    return jetons
`;

  const BAYES = R`
import math
from collections import Counter


class ClassifieurBayes:
    def __init__(self):
        self.documents = Counter()   # classe -> nombre de textes
        self.comptes = {}            # classe -> Counter des mots
        self.vocabulaire = set()

    def entrainer(self, textes, etiquettes):
        for texte, classe in zip(textes, etiquettes):
            self.documents[classe] += 1
            mots = tokeniser(texte)
            self.comptes.setdefault(classe, Counter()).update(mots)
            self.vocabulaire.update(mots)
        return self

    def _scores(self, texte):
        total_docs = sum(self.documents.values())
        v = len(self.vocabulaire)
        scores = {}
        for classe in sorted(self.documents):
            total_mots = sum(self.comptes[classe].values())
            s = math.log(self.documents[classe] / total_docs)
            for mot in tokeniser(texte):
                if mot in self.vocabulaire:
                    s += math.log((self.comptes[classe][mot] + 1) / (total_mots + v))
            scores[classe] = s
        return scores

    def predire(self, texte):
        scores = self._scores(texte)
        return max(sorted(scores), key=lambda c: scores[c])

    def probabilites(self, texte):
        scores = self._scores(texte)
        m = max(scores.values())
        exp = {c: math.exp(s - m) for c, s in scores.items()}
        total = sum(exp.values())
        return {c: round(e / total, 3) for c, e in exp.items()}
`;

  const AVIS = "TEXTES = ['Un chef-d’œuvre, j’ai adoré !', 'Magnifique, émouvant et drôle', 'Superbe mise en scène, adoré', 'Ennuyeux et beaucoup trop long', 'Je n’ai pas aimé, quelle déception', 'Nul, ennuyeux, une vraie déception', 'Drôle et magnifique', 'Long et sans intérêt']\nETIQ = ['positif', 'positif', 'positif', 'négatif', 'négatif', 'négatif', 'positif', 'négatif']";

  /* ---------- Briques partagées du portfolio ---------- */
  const SLUG = R`import unicodedata
import re


def slugifier(titre):
    sans_accents = "".join(c for c in unicodedata.normalize("NFD", titre) if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", "-", sans_accents.lower()).strip("-")


def trier_projets(projets):
    return sorted(sorted(projets, key=lambda p: p["titre"]), key=lambda p: p["date"], reverse=True)
`;

  const PROJETS = "PROJETS = [{'titre': 'GitPulse', 'date': '2026-03', 'description': 'Le pouls de vos dépôts Git, publié sur PyPI.', 'technologies': ['Python', 'argparse', 'PyPI'], 'lien': 'https://github.com/moi/gitpulse'}, {'titre': 'Neon Escape', 'date': '2026-05', 'description': 'Un jeu Pygame avec des drones pilotés par A*.', 'technologies': ['Python', 'Pygame'], 'lien': 'https://github.com/moi/neon-escape'}, {'titre': 'HabitAPI', 'date': '2026-05', 'description': 'Une API REST de suivi d’habitudes.', 'technologies': ['Python', 'FastAPI', 'SQLite'], 'lien': 'https://github.com/moi/habitapi'}, {'titre': 'Sentimètre', 'date': '2026-07', 'description': 'Analyse de sentiments par apprentissage automatique.', 'technologies': ['Python', 'scikit-learn'], 'lien': 'https://github.com/moi/sentimetre'}]";

  const GABARITS = R`GABARITS = {
    "base.html": """<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>{% block titre %}{% endblock %} · {{ auteur }}</title></head>
<body>
<header><a href="{{ racine }}index.html">{{ auteur }}</a></header>
<main>{% block contenu %}{% endblock %}</main>
<footer>© {{ auteur }}</footer>
</body>
</html>""",
    "index.html": """{% extends "base.html" %}
{% block titre %}Portfolio{% endblock %}
{% block contenu %}<h1>Mes projets</h1>
<ul>{% for p in projets %}
<li><a href="projets/{{ p.slug }}.html">{{ p.titre }}</a> · {{ p.technologies | join(", ") }}</li>{% endfor %}
</ul>{% endblock %}""",
    "projet.html": """{% extends "base.html" %}
{% block titre %}{{ projet.titre }}{% endblock %}
{% block contenu %}<h1>{{ projet.titre }}</h1>
<p>{{ projet.description }}</p>
<p><a href="{{ projet.lien }}">Voir le code</a></p>{% endblock %}""",
}
`;

  window.SECTIONS.push(
  /* ============================== SECTION 20 · Projet 5 : HabitAPI */
  {
    id: "s20", phase: 4, label: "Section 20", book: "Projet 5",
    title: "Projet 5 : HabitAPI, une API REST professionnelle (habitapi)",
    goal: "Concevoir une API REST de suivi d'habitudes : des routes claires, des données validées, les bons codes HTTP, des tests et une documentation automatique.",
    lesson: {
      points: [
        "**Une API REST** expose des **ressources** (`/habitudes`, `/habitudes/3`) manipulées avec des **verbes HTTP** : `GET` lit, `POST` crée, `PUT`/`PATCH` modifie, `DELETE` supprime. Les échanges se font en **JSON**.",
        "**Les codes de statut** disent ce qui s'est passé : `200` OK, `201` créé, `204` supprimé (sans contenu), `404` introuvable, `405` méthode non autorisée, `422` données invalides.",
        "**FastAPI** associe une fonction à une route avec un décorateur (`@app.get(\"/habitudes/{id}\")`), valide les données avec des modèles **Pydantic** et génère une documentation interactive sur `/docs`.",
        "**Valider à l'entrée** : ne jamais faire confiance aux données reçues. Champs obligatoires, types, bornes, champs inconnus refusés, et des messages d'erreur clairs pour celui qui appelle l'API.",
        "**Tester une API** : le `TestClient` de FastAPI envoie de vraies requêtes sans lancer de serveur. Un test par route et par cas d'erreur.",
        "**En production** : SQLite puis PostgreSQL avec SQLModel, un serveur `uvicorn`, une clé d'API ou des jetons pour l'authentification, et un hébergement gratuit (Render, Railway, fly.io).",
      ],
      example: R`from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI(title="HabitAPI")
habitudes = {}


class NouvelleHabitude(BaseModel):
    nom: str
    frequence: str = "quotidienne"


@app.post("/habitudes", status_code=201)
def creer(h: NouvelleHabitude):
    id_ = len(habitudes) + 1
    habitudes[id_] = {"id": id_, **h.model_dump()}
    return habitudes[id_]


@app.get("/habitudes/{id_}")
def lire(id_: int):
    if id_ not in habitudes:
        raise HTTPException(404, f"Habitude {id_} introuvable")
    return habitudes[id_]

# uvicorn main:app --reload   puis http://127.0.0.1:8000/docs`,
    },
    vscode: {
      todo: "Crée le dépôt habitapi (pip install fastapi uvicorn pytest httpx). Code et vérifie ici la validation, le routage, les routes et les séries, puis reproduis-les avec FastAPI et Pydantic dans habitapi/main.py. Écris les tests avec TestClient, ouvre /docs, et déploie l'API.",
      git: "git switch -c routes-habitudes\ngit add habitapi tests requirements.txt\ngit commit -m \"Routes CRUD des habitudes et validations\"\ngit push -u origin routes-habitudes",
    },
    challenges: [
      {
        id: "s20-c1", type: "exercice", title: "Projet 5 · Valider les données reçues",
        prompt: "Écris `valider_habitude(donnees)` qui renvoie `(habitude, erreurs)` :\n- si `donnees` n'est pas un dictionnaire : `(None, [\"Le corps doit être un objet JSON.\"])` ;\n- `nom` : texte non vide après `strip` (`\"Le champ « nom » est obligatoire.\"`), au plus 50 caractères (`\"Le nom ne doit pas dépasser 50 caractères.\"`) ;\n- `frequence` : `\"quotidienne\"` (par défaut) ou `\"hebdomadaire\"`, sinon `\"La fréquence doit être « quotidienne » ou « hebdomadaire ».\"` ;\n- `objectif` : entier (pas un booléen) supérieur ou égal à 1, 1 par défaut, sinon `\"L'objectif doit être un entier supérieur ou égal à 1.\"` ;\n- chaque champ inconnu, par ordre alphabétique : `\"Champ inconnu : couleur.\"`.\nAvec au moins une erreur, renvoie `(None, erreurs)` ; sinon `({\"nom\", \"frequence\", \"objectif\"}, [])` avec le nom nettoyé.",
        starter: R`FREQUENCES = ("quotidienne", "hebdomadaire")
CHAMPS = {"nom", "frequence", "objectif"}


def valider_habitude(donnees):
    ...
`,
        hints: ["Accumule les messages dans une liste `erreurs` au lieu de t'arrêter à la première.", "`isinstance(True, int)` vaut `True` en Python : exclus les booléens à part.", "Les champs inconnus : `sorted(set(donnees) - CHAMPS)`."],
        solution: VALIDER,
        test: F(
          T("valider_habitude({'nom': '  Lire 20 pages '})", "({'nom': 'Lire 20 pages', 'frequence': 'quotidienne', 'objectif': 1}, [])"),
          T("valider_habitude({'nom': 'Sport', 'frequence': 'hebdomadaire', 'objectif': 3})[0]", "{'nom': 'Sport', 'frequence': 'hebdomadaire', 'objectif': 3}"),
          T("valider_habitude({'nom': ' ', 'frequence': 'mensuelle', 'objectif': 0, 'couleur': 'bleu', 'age': 3})", "(None, ['Le champ « nom » est obligatoire.', 'La fréquence doit être « quotidienne » ou « hebdomadaire ».', \"L'objectif doit être un entier supérieur ou égal à 1.\", 'Champ inconnu : age.', 'Champ inconnu : couleur.'])"),
          T("[valider_habitude({'nom': 'x' * 51})[1], valider_habitude({'nom': 'Eau', 'objectif': True})[1], valider_habitude({'nom': 'Eau', 'objectif': '2'})[1]]", "[['Le nom ne doit pas dépasser 50 caractères.'], [\"L'objectif doit être un entier supérieur ou égal à 1.\"], [\"L'objectif doit être un entier supérieur ou égal à 1.\"]]"),
          T("[valider_habitude(['nom']), valider_habitude(None)]", "[(None, ['Le corps doit être un objet JSON.']), (None, ['Le corps doit être un objet JSON.'])]"),
        ),
      },
      {
        id: "s20-c2", type: "projet", title: "Projet 5 · Un mini-routeur comme FastAPI",
        prompt: "Pour comprendre ce que fait FastAPI, écris la classe `Routeur` :\n- `route(methode, motif)` est un décorateur qui enregistre la fonction pour cette méthode et ce motif, par exemple `\"/habitudes/{id}\"` ;\n- `traiter(methode, chemin, corps=None)` cherche la route qui correspond. Un segment `{nom}` accepte uniquement des chiffres et devient un **entier** passé en argument nommé : la fonction est appelée `fonction(corps, id=3)`. Elle renvoie un tuple `(statut, donnees)`, que `traiter` renvoie tel quel.\n- Les `/` au début et à la fin du chemin sont ignorés ; la méthode ne tient pas compte de la casse.\n- Aucun motif ne correspond : `(404, {\"erreur\": \"Route introuvable\"})`. Le chemin existe mais pas pour cette méthode : `(405, {\"erreur\": \"Méthode non autorisée\"})`.",
        starter: R`class Routeur:
    def __init__(self):
        self.routes = []   # (methode, morceaux du motif, fonction)

    def route(self, methode, motif):
        ...

    def traiter(self, methode, chemin, corps=None):
        ...
`,
        hints: ["Découpe motifs et chemins de la même façon : `chemin.strip(\"/\").split(\"/\")`.", "Écris une fonction `_correspond(motif, morceaux)` qui renvoie le dictionnaire des paramètres, ou `None` si ça ne correspond pas.", "Retiens si un motif a correspondu avec une autre méthode, pour choisir entre 404 et 405."],
        solution: ROUTEUR,
        test: (function () {
          const S = "r = Routeur()\n@r.route('GET', '/habitudes')\ndef lister(corps):\n    return 200, ['eau', 'sport']\n@r.route('GET', '/habitudes/{id}')\ndef lire(corps, id):\n    return 200, {'id': id}\n@r.route('POST', '/habitudes/{id}/validations')\ndef valider(corps, id):\n    return 201, {'id': id, 'date': corps['date']}";
          return F(
            T("[r.traiter('GET', '/habitudes'), r.traiter('get', '/habitudes/42/')]", "[(200, ['eau', 'sport']), (200, {'id': 42})]", S),
            T("r.traiter('POST', '/habitudes/7/validations', {'date': '2026-11-26'})", "(201, {'id': 7, 'date': '2026-11-26'})", S),
            T("[r.traiter('GET', '/habitudes/abc'), r.traiter('GET', '/inconnu'), r.traiter('GET', '/habitudes/1/validations')]", "[(404, {'erreur': 'Route introuvable'}), (404, {'erreur': 'Route introuvable'}), (405, {'erreur': 'Méthode non autorisée'})]", S),
            T("r.traiter('DELETE', '/habitudes')", "(405, {'erreur': 'Méthode non autorisée'})", S),
            T("lire(None, id=5)", "(200, {'id': 5})", S),
          );
        })(),
      },
      {
        id: "s20-c3", type: "projet", title: "Projet 5 · Les routes de HabitAPI",
        prompt: "Le `Routeur` et `valider_habitude` sont fournis. Écris `creer_api()` qui renvoie un routeur avec ses données en mémoire (un dictionnaire et un compteur d'identifiants qui commence à 1) :\n- `GET /habitudes` → `200`, la liste des habitudes par identifiant croissant ;\n- `POST /habitudes` → `201` et l'habitude créée : `{\"id\", \"nom\", \"frequence\", \"objectif\", \"validations\": []}` ; données invalides → `422` et `{\"erreurs\": [...]}` ;\n- `GET /habitudes/{id}` → `200` ou `404` et `{\"erreur\": \"Habitude 9 introuvable\"}` ;\n- `POST /habitudes/{id}/validations` avec `{\"date\": \"2026-11-26\"}` → `201` et l'habitude ; les `validations` restent **triées et sans doublon** ; date absente ou invalide → `422` et `{\"erreurs\": [\"Date invalide.\"]}` ;\n- `DELETE /habitudes/{id}` → `204` et `None` (ou `404`).",
        starter: VALIDER + "\n\n" + ROUTEUR + R`
from datetime import date


def creer_api():
    api = Routeur()
    habitudes = {}
    prochain_id = [1]   # une liste, pour pouvoir la modifier dans les fonctions internes

    @api.route("GET", "/habitudes")
    def lister(corps):
        ...

    return api
`,
        hints: ["Écris une petite fonction interne `introuvable(id)` qui renvoie `(404, {\"erreur\": f\"Habitude {id} introuvable\"})`.", "Pour la date : `date.fromisoformat(corps[\"date\"])` dans un `try` qui rattrape `TypeError`, `KeyError` et `ValueError`.", "Validations triées sans doublon : `sorted(set(h[\"validations\"]) | {jour})`."],
        solution: VALIDER + "\n\n" + ROUTEUR + R`
from datetime import date


def creer_api():
    api = Routeur()
    habitudes = {}
    prochain_id = [1]   # une liste, pour pouvoir la modifier dans les fonctions internes

    def introuvable(id):
        return 404, {"erreur": f"Habitude {id} introuvable"}

    @api.route("GET", "/habitudes")
    def lister(corps):
        return 200, [habitudes[i] for i in sorted(habitudes)]

    @api.route("POST", "/habitudes")
    def creer(corps):
        habitude, erreurs = valider_habitude(corps)
        if erreurs:
            return 422, {"erreurs": erreurs}
        id = prochain_id[0]
        prochain_id[0] += 1
        habitudes[id] = {"id": id, **habitude, "validations": []}
        return 201, habitudes[id]

    @api.route("GET", "/habitudes/{id}")
    def lire(corps, id):
        if id not in habitudes:
            return introuvable(id)
        return 200, habitudes[id]

    @api.route("POST", "/habitudes/{id}/validations")
    def valider(corps, id):
        if id not in habitudes:
            return introuvable(id)
        try:
            jour = date.fromisoformat(corps["date"]).isoformat()
        except (TypeError, KeyError, ValueError):
            return 422, {"erreurs": ["Date invalide."]}
        h = habitudes[id]
        h["validations"] = sorted(set(h["validations"]) | {jour})
        return 201, h

    @api.route("DELETE", "/habitudes/{id}")
    def supprimer(corps, id):
        if id not in habitudes:
            return introuvable(id)
        del habitudes[id]
        return 204, None

    return api`,
        test: (function () {
          const S = "api = creer_api()\nr1 = api.traiter('POST', '/habitudes', {'nom': 'Boire 2 L'})\nr2 = api.traiter('POST', '/habitudes', {'nom': 'Sport', 'frequence': 'hebdomadaire', 'objectif': 3})";
          return F(
            T("[r1, r2[0], r2[1]['id']]", "[(201, {'id': 1, 'nom': 'Boire 2 L', 'frequence': 'quotidienne', 'objectif': 1, 'validations': []}), 201, 2]", S),
            T("[h['nom'] for h in api.traiter('GET', '/habitudes')[1]]", "['Boire 2 L', 'Sport']", S),
            T("api.traiter('POST', '/habitudes', {'objectif': 2})", "(422, {'erreurs': ['Le champ « nom » est obligatoire.']})", S),
            T("[api.traiter('GET', '/habitudes/9'), api.traiter('DELETE', '/habitudes/9')]", "[(404, {'erreur': 'Habitude 9 introuvable'}), (404, {'erreur': 'Habitude 9 introuvable'})]", S),
            T("api.traiter('POST', '/habitudes/1/validations', {'date': '2026-11-24'})[1]['validations']", "['2026-11-24', '2026-11-25', '2026-11-26']", S + "\nfor d in ('2026-11-26', '2026-11-25', '2026-11-26'):\n    api.traiter('POST', '/habitudes/1/validations', {'date': d})"),
            T("[api.traiter('POST', '/habitudes/1/validations', {'date': '26/11/2026'}), api.traiter('POST', '/habitudes/1/validations', {})]", "[(422, {'erreurs': ['Date invalide.']}), (422, {'erreurs': ['Date invalide.']})]", S),
            T("[api.traiter('DELETE', '/habitudes/1'), api.traiter('GET', '/habitudes/1')[0], len(api.traiter('GET', '/habitudes')[1])]", "[(204, None), 404, 1]", S),
            T("api.traiter('POST', '/habitudes', {'nom': 'Lire'})[1]['id']", "3", S + "\napi.traiter('DELETE', '/habitudes/2')"),
          );
        })(),
      },
      {
        id: "s20-c4", type: "projet", title: "Projet 5 · Séries et taux de réussite",
        prompt: "Les statistiques que l'API renverra sur `GET /habitudes/{id}/stats`. `dates` est un ensemble d'objets `datetime.date` (les jours validés).\n- `serie_actuelle(dates, aujourd_hui)` : le nombre de jours consécutifs validés en remontant depuis aujourd'hui, ou **depuis hier** si aujourd'hui n'est pas (encore) validé ;\n- `meilleure_serie(dates)` : la plus longue suite de jours consécutifs (0 si aucun) ;\n- `taux_reussite(dates, debut, fin)` : le pourcentage de jours validés entre `debut` et `fin` **inclus**, arrondi à 1 décimale.",
        starter: R`from datetime import date, timedelta


def serie_actuelle(dates, aujourd_hui):
    ...


def meilleure_serie(dates):
    ...


def taux_reussite(dates, debut, fin):
    ...
`,
        hints: ["`jour = aujourd_hui if aujourd_hui in dates else aujourd_hui - timedelta(days=1)` puis une boucle `while jour in dates`.", "Pour la meilleure série, parcours les jours triés et compare chacun au précédent + 1 jour.", "`nb_jours = (fin - debut).days + 1` ; compte les dates `d` telles que `debut <= d <= fin`."],
        solution: R`from datetime import date, timedelta


def serie_actuelle(dates, aujourd_hui):
    jour = aujourd_hui if aujourd_hui in dates else aujourd_hui - timedelta(days=1)
    serie = 0
    while jour in dates:
        serie += 1
        jour -= timedelta(days=1)
    return serie


def meilleure_serie(dates):
    jours = sorted(dates)
    meilleure = courante = 0
    precedent = None
    for jour in jours:
        courante = courante + 1 if precedent is not None and jour == precedent + timedelta(days=1) else 1
        meilleure = max(meilleure, courante)
        precedent = jour
    return meilleure


def taux_reussite(dates, debut, fin):
    nb_jours = (fin - debut).days + 1
    faits = sum(1 for d in dates if debut <= d <= fin)
    return round(faits * 100 / nb_jours, 1)`,
        test: (function () {
          const D = "from datetime import date\nD = {date(2026, 11, d) for d in (2, 3, 4, 5, 6, 10, 11, 20, 24, 25, 26)}";
          return F(
            T("[serie_actuelle(D, date(2026, 11, 26)), serie_actuelle(D, date(2026, 11, 27)), serie_actuelle(D, date(2026, 11, 28))]", "[3, 3, 0]", D),
            T("[meilleure_serie(D), meilleure_serie(set()), meilleure_serie({date(2026, 12, 31), date(2027, 1, 1)})]", "[5, 0, 2]", D),
            T("[taux_reussite(D, date(2026, 11, 1), date(2026, 11, 30)), taux_reussite(D, date(2026, 11, 24), date(2026, 11, 26))]", "[36.7, 100.0]", D),
          );
        })(),
      },
    ],
  },

  /* ============================== SECTION 21 · Projet 6 : Sentimètre */
  {
    id: "s21", phase: 4, label: "Section 21", book: "Projet 6",
    title: "Projet 6 : Sentimètre, l'apprentissage automatique (sentimetre)",
    goal: "Entraîner un modèle qui devine si un avis est positif ou négatif, mesurer honnêtement sa qualité, puis le comparer à scikit-learn.",
    lesson: {
      points: [
        "**L'apprentissage supervisé** : on donne au programme des exemples déjà étiquetés (des avis « positif » ou « négatif ») ; il en déduit des règles pour étiqueter des textes qu'il n'a jamais vus.",
        "**Du texte aux nombres** : on découpe le texte en mots (*tokenisation*), on retire les mots vides, on gère la négation (`pas aimé` → `non_aimé`), puis on compte les mots : c'est le **sac de mots**.",
        "**Le classifieur bayésien naïf** compare, pour chaque classe, la probabilité d'observer ces mots. Le **lissage de Laplace** (+1) évite qu'un mot jamais vu annule tout, et les **logarithmes** évitent des nombres trop petits.",
        "**Évaluer honnêtement** : on sépare les données en un jeu d'**entraînement** et un jeu de **test** jamais vu. Exactitude, précision, rappel, F1 et **matrice de confusion** montrent où le modèle se trompe.",
        "**scikit-learn** fait la même chose en quelques lignes (`CountVectorizer`, `MultinomialNB`, `train_test_split`, `classification_report`) : coder la version simple d'abord permet de comprendre ce que fait la bibliothèque.",
        "**Les limites et l'éthique** : un modèle reproduit les biais de ses données, se trompe sur l'ironie, et ne doit pas décider seul de choses importantes. On le dit dans le README.",
      ],
      example: R`from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

textes = ["J'ai adoré ce film", "Quel ennui", "Magnifique", "Une déception"]
etiquettes = ["positif", "négatif", "positif", "négatif"]

modele = make_pipeline(CountVectorizer(), MultinomialNB())
modele.fit(textes, etiquettes)
print(modele.predict(["un film magnifique"]))   # ['positif']`,
    },
    vscode: {
      todo: "Crée le dépôt sentimetre (pip install scikit-learn pytest). Télécharge un jeu d'avis étiquetés en français, puis code ici la tokenisation, le classifieur, les métriques et la séparation entraînement/test. Compare ton modèle à celui de scikit-learn dans un notebook, et ajoute une petite interface (CLI ou page web) pour tester des phrases.",
      git: "git switch -c bayes-naif\ngit add sentimetre tests notebooks\ngit commit -m \"Classifieur bayésien naïf et métriques\"\ngit push -u origin bayes-naif",
    },
    challenges: [
      {
        id: "s21-c1", type: "exercice", title: "Projet 6 · Du texte aux mots",
        prompt: "Écris `tokeniser(texte)` :\n1. passe le texte en minuscules et extrais les mots avec `re.findall(r\"[a-zàâäçéèêëîïôöùûüÿœ]+\", …)` (les apostrophes et la ponctuation séparent les mots) ;\n2. un mot de `NEGATIONS` n'est pas gardé, mais le **prochain mot gardé** reçoit le préfixe `\"non_\"` ;\n3. les mots de `MOTS_VIDES` sont ignorés.\nAinsi `\"Je n'ai pas aimé ce film\"` donne `[\"non_aimé\"]`.\nÉcris aussi `sac_de_mots(texte)` qui renvoie un `Counter` des jetons.",
        starter: R`import re
from collections import Counter

MOTS_VIDES = {"le", "la", "les", "un", "une", "des", "de", "du", "et", "est", "ce", "c", "il", "elle",
              "je", "j", "ne", "n", "ai", "a", "à", "en", "que", "qui", "film", "on", "l", "d", "au", "été"}
NEGATIONS = {"pas", "jamais", "rien", "aucun"}


def tokeniser(texte):
    ...


def sac_de_mots(texte):
    ...
`,
        hints: ["Garde un drapeau `nier = False` : il passe à `True` sur une négation, et revient à `False` après avoir ajouté un mot.", "Teste la négation **avant** les mots vides.", "`Counter(tokeniser(texte))`."],
        solution: TOKENISER.replace("import re\n", "import re\nfrom collections import Counter\n") + R`

def sac_de_mots(texte):
    return Counter(tokeniser(texte))`,
        test: F(
          T("tokeniser(\"Je n'ai pas aimé ce film\")", "['non_aimé']"),
          T("tokeniser('Un chef-d’œuvre, j’ai ADORÉ !')", "['chef', 'œuvre', 'adoré']"),
          T("tokeniser(\"Ce n'est jamais le même. Pas de surprise, rien à voir\")", "['non_même', 'non_surprise', 'non_voir']"),
          T("sac_de_mots('drôle, drôle et encore drôle')", "Counter({'drôle': 3, 'encore': 1})"),
          T("tokeniser('')", "[]"),
        ),
      },
      {
        id: "s21-c2", type: "projet", title: "Projet 6 · Le classifieur bayésien naïf",
        prompt: "`tokeniser` est fourni. Écris la classe `ClassifieurBayes` :\n- `entrainer(textes, etiquettes)` mémorise, pour chaque classe, le nombre de textes (`self.documents`, un `Counter`), les comptes de mots (`self.comptes[classe]`, un `Counter`) et le vocabulaire (`self.vocabulaire`, un ensemble). Elle renvoie `self` ;\n- le score d'une classe vaut `log(P(classe))` plus, pour chaque jeton **connu du vocabulaire**, `log((compte du mot dans la classe + 1) / (total des mots de la classe + taille du vocabulaire))` ;\n- `predire(texte)` renvoie la classe au meilleur score (en cas d'égalité, la première par ordre alphabétique) ;\n- `probabilites(texte)` renvoie `{classe: probabilité}` arrondies à 3 décimales, obtenues en normalisant les `exp(score)` (soustrais d'abord le score maximal pour éviter les débordements).",
        starter: TOKENISER + R`
import math
from collections import Counter


class ClassifieurBayes:
    def __init__(self):
        self.documents = Counter()   # classe -> nombre de textes
        self.comptes = {}            # classe -> Counter des mots
        self.vocabulaire = set()

    def entrainer(self, textes, etiquettes):
        ...
`,
        hints: ["`self.comptes.setdefault(classe, Counter()).update(mots)`.", "Calcule les scores dans une méthode `_scores(texte)` qui renvoie un dictionnaire, utilisée par `predire` et `probabilites`.", "`max(sorted(scores), key=lambda c: scores[c])` garde la première classe alphabétique en cas d'égalité."],
        solution: TOKENISER + BAYES,
        test: (function () {
          const M = AVIS + "\nm = ClassifieurBayes().entrainer(TEXTES, ETIQ)";
          return F(
            T("(dict(m.documents), m.comptes['positif']['adoré'], len(m.vocabulaire))", "({'positif': 4, 'négatif': 4}, 2, 20)", M),
            T("[m.predire('Un film magnifique, adoré'), m.predire('Trop long, ennuyeux'), m.predire(\"Je n'ai pas aimé\")]", "['positif', 'négatif', 'négatif']", M),
            T("m.probabilites('magnifique et drôle')", "{'négatif': 0.09, 'positif': 0.91}", M),
            T("m.probabilites('mot inconnu')", "{'négatif': 0.5, 'positif': 0.5}", M),
            T("m.predire('mot inconnu')", "'négatif'", M),
          );
        })(),
      },
      {
        id: "s21-c3", type: "projet", title: "Projet 6 · Mesurer la qualité du modèle",
        prompt: "Écris les métriques d'évaluation (`vrais` et `predits` sont deux listes de même longueur) :\n- `exactitude(vrais, predits)` : la part de prédictions justes ;\n- `matrice_confusion(vrais, predits, classes)` : `{vraie_classe: {classe_predite: nombre}}`, avec **toutes** les classes dans les deux niveaux, dans l'ordre de `classes` ;\n- `precision(vrais, predits, classe)` : parmi les prédictions `classe`, la part de justes ;\n- `rappel(vrais, predits, classe)` : parmi les vrais `classe`, la part retrouvée ;\n- `f1(vrais, predits, classe)` : `2 × p × r / (p + r)`.\nToutes renvoient un nombre arrondi à **3 décimales**, et `0.0` quand le dénominateur est nul.",
        starter: R`def exactitude(vrais, predits):
    ...
`,
        hints: ["`vp = sum(1 for v, p in zip(vrais, predits) if v == p == classe)` : les vrais positifs.", "Précision : `vp / nombre de p == classe` ; rappel : `vp / nombre de v == classe`.", "Matrice : pars de `{v: {p: 0 for p in classes} for v in classes}` et ajoute 1 pour chaque paire."],
        solution: R`def _division(a, b):
    return round(a / b, 3) if b else 0.0


def exactitude(vrais, predits):
    return _division(sum(v == p for v, p in zip(vrais, predits)), len(vrais))


def matrice_confusion(vrais, predits, classes):
    matrice = {v: {p: 0 for p in classes} for v in classes}
    for v, p in zip(vrais, predits):
        matrice[v][p] += 1
    return matrice


def _vp(vrais, predits, classe):
    return sum(1 for v, p in zip(vrais, predits) if v == p == classe)


def precision(vrais, predits, classe):
    return _division(_vp(vrais, predits, classe), predits.count(classe))


def rappel(vrais, predits, classe):
    return _division(_vp(vrais, predits, classe), vrais.count(classe))


def f1(vrais, predits, classe):
    p, r = precision(vrais, predits, classe), rappel(vrais, predits, classe)
    return round(2 * p * r / (p + r), 3) if p + r else 0.0`,
        test: (function () {
          const V = "V = ['pos', 'pos', 'pos', 'neg', 'neg', 'neutre', 'pos', 'neg']\nP = ['pos', 'neg', 'pos', 'neg', 'pos', 'neg', 'pos', 'neg']";
          return F(
            T("exactitude(V, P)", "0.625", V),
            T("matrice_confusion(V, P, ['pos', 'neg', 'neutre'])", "{'pos': {'pos': 3, 'neg': 1, 'neutre': 0}, 'neg': {'pos': 1, 'neg': 2, 'neutre': 0}, 'neutre': {'pos': 0, 'neg': 1, 'neutre': 0}}", V),
            T("[precision(V, P, 'pos'), rappel(V, P, 'pos'), f1(V, P, 'pos')]", "[0.75, 0.75, 0.75]", V),
            T("[precision(V, P, 'neg'), rappel(V, P, 'neg'), f1(V, P, 'neg')]", "[0.5, 0.667, 0.572]", V),
            T("[precision(V, P, 'neutre'), rappel(V, P, 'neutre'), f1(V, P, 'neutre'), exactitude([], [])]", "[0.0, 0.0, 0.0, 0.0]", V),
          );
        })(),
      },
      {
        id: "s21-c4", type: "projet", title: "Projet 6 · Séparer, entraîner, expliquer",
        prompt: "`tokeniser` et `ClassifieurBayes` sont fournis.\n- `separer(donnees, ratio=0.75, graine=0)` mélange **une copie** de la liste avec `random.Random(graine).shuffle` puis la coupe en `(entrainement, test)`, la coupure étant à `round(len(donnees) * ratio)`. La liste d'origine ne doit pas changer ;\n- `mots_influents(modele, classe, n=3)` renvoie les `n` mots du vocabulaire qui indiquent le plus `classe` : on trie par rapport décroissant entre `(compte dans la classe + 1) / (total de la classe + V)` et la même quantité calculée sur **toutes les autres classes réunies**, puis par ordre alphabétique en cas d'égalité.",
        starter: TOKENISER + BAYES + R`
import random


def separer(donnees, ratio=0.75, graine=0):
    ...


def mots_influents(modele, classe, n=3):
    ...
`,
        hints: ["`copie = list(donnees)` puis `random.Random(graine).shuffle(copie)`.", "Les autres classes : `autres = Counter()` puis `autres.update(modele.comptes[c])` pour chaque `c != classe`.", "Trie avec `key=lambda mot: (-rapport(mot), mot)`."],
        solution: TOKENISER + BAYES + R`
import random


def separer(donnees, ratio=0.75, graine=0):
    copie = list(donnees)
    random.Random(graine).shuffle(copie)
    coupure = round(len(copie) * ratio)
    return copie[:coupure], copie[coupure:]


def mots_influents(modele, classe, n=3):
    v = len(modele.vocabulaire)
    ici = modele.comptes[classe]
    autres = Counter()
    for c, compte in modele.comptes.items():
        if c != classe:
            autres.update(compte)
    total_ici, total_autres = sum(ici.values()), sum(autres.values())

    def rapport(mot):
        return ((ici[mot] + 1) / (total_ici + v)) / ((autres[mot] + 1) / (total_autres + v))

    return sorted(modele.vocabulaire, key=lambda mot: (-rapport(mot), mot))[:n]`,
        test: (function () {
          const M = AVIS + "\nm = ClassifieurBayes().entrainer(TEXTES, ETIQ)";
          return F(
            T("(len(a), len(b), sorted(a + b) == sorted(L), L == list(range(10)))", "(8, 2, True, True)", "L = list(range(10))\na, b = separer(L, 0.8, graine=1)"),
            T("[separer(list('abcdef'), graine=3) == separer(list('abcdef'), graine=3), separer([], 0.5)]", "[True, ([], [])]"),
            T("mots_influents(m, 'positif')", "['adoré', 'drôle', 'magnifique']", M),
            T("mots_influents(m, 'négatif', 2)", "['déception', 'ennuyeux']", M),
          );
        })(),
      },
    ],
  },

  {
    id: "s22", phase: 4, label: "Section 22", book: "Projet 7",
    title: "Projet 7 : PyApprendre, le site Flask avec API et tuteur IA (pyapprendre)",
    goal: "Construire un vrai site web dynamique : leçons, base de données, comptes, quiz, une API REST et un tuteur IA facultatif, avec des tests.",
    lesson: {
      points: [
        "**Flask** reçoit une requête HTTP et appelle la fonction liée à l'URL : `@app.route(\"/bonjour/<nom>\")`. Ce que la fonction renvoie part vers le navigateur.",
        "**Jinja** remplit les gabarits HTML : `{{ valeur }}`, `{% if %}`, `{% for %}`, filtres (`| upper`), héritage (`{% extends \"base.html\" %}` + blocs). Il échappe le HTML automatiquement (protection XSS).",
        "**Architecture** : une fabrique `create_app()`, des **blueprints** (`auth`, `lecons`), le contenu dans `lecons/*.md` et `*.quiz.json`, la base dans `instance/`.",
        "**SQLite** : `schema.sql`, `flask init-db`. La contrainte `UNIQUE (utilisateur_id, lecon)` et un **upsert** (`INSERT … ON CONFLICT … DO UPDATE`) gardent le meilleur score.",
        "**Comptes** : mots de passe hachés (`generate_password_hash`), session signée par `SECRET_KEY`, décorateur `connexion_requise`, message d'erreur volontairement vague.",
        "**Une API REST** dans le même site : un blueprint `api` dont les routes renvoient du JSON (`jsonify`), pour qu'une application mobile ou un autre site puisse lire la progression.",
        "**Le tuteur IA (facultatif)** : une route envoie la question et le contenu de la leçon à l'API d'un modèle de langage. La clé d'API reste sur le serveur, dans une variable d'environnement ; on limite la longueur des questions et le nombre de requêtes.",
        "**Tests** avec le client de test Flask, et la checklist sécurité : clé secrète hors du code, SQL paramétré, pas de `| safe` sur une saisie, debug désactivé, protection CSRF.",
      ],
      example: R`from flask import Flask, render_template_string

app = Flask(__name__)

@app.route("/")
def accueil():
    return "<h1>Bonjour depuis Flask !</h1>"

@app.route("/bonjour/<nom>")
def bonjour(nom):
    return render_template_string("<p>Salut {{ nom }} !</p>", nom=nom)

# flask --app essai run --debug   puis http://127.0.0.1:5000/bonjour/Awa`,
    },
    vscode: {
      todo: "Crée le dépôt pyapprendre et suis le tutoriel du livre : pip install flask markdown pytest, puis create_app, db.py et schema.sql, auth.py, contenu.py, lecons.py, les gabarits et tests/. Ici, tu codes et vérifies la logique de chaque brique (sans serveur). Ajoute ensuite le blueprint api et, si tu le souhaites, le tuteur IA, puis au moins deux fonctionnalités de « À toi de jouer », chacune dans une branche et une pull request.",
      git: "git switch -c quiz-progression\ngit add pyapprendre tests lecons\ngit commit -m \"Quiz, upsert du meilleur score et tableau de bord\"\ngit push -u origin quiz-progression\n# pull request, CI verte, merge, puis : git tag v1.0.0 && git push --tags",
    },
    challenges: [
      {
        id: "s22-c1", type: "exercice", title: "Projet 7 · Le contenu : lire une leçon",
        prompt: "Comme `contenu.py`, écris `charger_lecon(dossier, slug)` : elle lit `dossier/slug.md`, dont **la première ligne est le titre** (`# Les variables` → `Les variables`), et le quiz `dossier/slug.quiz.json` s'il existe (liste vide sinon). Elle renvoie un dictionnaire `{\"slug\", \"titre\", \"texte\", \"quiz\"}` (le texte sans la ligne de titre), ou `None` si la leçon n'existe pas.\nÉcris aussi `lister_lecons(dossier)` : les leçons triées par nom de fichier.",
        starter: R`import json
from pathlib import Path


def charger_lecon(dossier, slug):
    chemin = Path(dossier) / f"{slug}.md"
    ...
`,
        hints: ["`premiere_ligne, _, reste = texte.partition(\"\\n\")` puis `premiere_ligne.lstrip(\"# \").strip()`.", "Le quiz : `chemin.with_suffix(\".quiz.json\")`.", "`slugs = sorted(p.stem for p in Path(dossier).glob(\"*.md\"))`."],
        solution: R`import json
from pathlib import Path


def charger_lecon(dossier, slug):
    chemin = Path(dossier) / f"{slug}.md"
    if not chemin.is_file():
        return None
    texte = chemin.read_text(encoding="utf-8")
    premiere_ligne, _, reste = texte.partition("\n")
    titre = premiere_ligne.lstrip("# ").strip()
    chemin_quiz = chemin.with_suffix(".quiz.json")
    quiz = json.loads(chemin_quiz.read_text(encoding="utf-8")) if chemin_quiz.exists() else []
    return {"slug": slug, "titre": titre, "texte": reste, "quiz": quiz}


def lister_lecons(dossier):
    slugs = sorted(p.stem for p in Path(dossier).glob("*.md"))
    return [charger_lecon(dossier, s) for s in slugs]`,
        test: (function () {
          const S = "from pathlib import Path\nimport json, shutil\nshutil.rmtree('lecons', ignore_errors=True)\nd = Path('lecons'); d.mkdir()\n(d / '02-boucles.md').write_text('# Les boucles\\nfor et while.', encoding='utf-8')\n(d / '01-variables.md').write_text('# Les variables\\nUne **variable** est une étiquette.', encoding='utf-8')\n(d / '01-variables.quiz.json').write_text(json.dumps([{'question': 'Type de 3.14 ?', 'choix': ['int', 'float'], 'reponse': 1}]), encoding='utf-8')";
          return F(
            T("charger_lecon('lecons', '01-variables')", "{'slug': '01-variables', 'titre': 'Les variables', 'texte': 'Une **variable** est une étiquette.', 'quiz': [{'question': 'Type de 3.14 ?', 'choix': ['int', 'float'], 'reponse': 1}]}", S),
            T("charger_lecon('lecons', '02-boucles')['quiz']", "[]", S),
            T("charger_lecon('lecons', '99-absente')", "None", S),
            T("[l['titre'] for l in lister_lecons('lecons')]", "['Les variables', 'Les boucles']", S),
          );
        })(),
      },
      {
        id: "s22-c2", type: "projet", title: "Projet 7 · La base de données : garder le meilleur score",
        prompt: "Le schéma de `schema.sql` est fourni. Écris :\n- `enregistrer_score(db, utilisateur_id, lecon, score, total)` : une **seule requête** « upsert » qui insère la première tentative, puis ne garde que le **meilleur** score lors des suivantes (`ON CONFLICT … DO UPDATE SET score = MAX(score, excluded.score)`) ;\n- `scores(db, utilisateur_id)` : un dictionnaire `lecon → (score, total)`.\nToujours des paramètres `?`.",
        starter: R`import sqlite3

SCHEMA = """
CREATE TABLE utilisateurs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT UNIQUE NOT NULL,
    mot_de_passe TEXT NOT NULL,
    cree_le TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE progression (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    utilisateur_id INTEGER NOT NULL REFERENCES utilisateurs(id),
    lecon TEXT NOT NULL,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    fait_le TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (utilisateur_id, lecon)
);
"""


def creer_base():
    db = sqlite3.connect(":memory:")
    db.row_factory = sqlite3.Row
    db.executescript(SCHEMA)
    db.execute("INSERT INTO utilisateurs (nom, mot_de_passe) VALUES ('awa', 'x'), ('moussa', 'y')")
    return db


def enregistrer_score(db, utilisateur_id, lecon, score, total):
    ...
`,
        hints: ["`INSERT INTO progression (utilisateur_id, lecon, score, total) VALUES (?, ?, ?, ?)`.", "Puis `ON CONFLICT (utilisateur_id, lecon) DO UPDATE SET score = MAX(score, excluded.score), fait_le = CURRENT_TIMESTAMP`.", "N'oublie pas `db.commit()`. Pour `scores` : `{l[\"lecon\"]: (l[\"score\"], l[\"total\"]) for l in lignes}`."],
        solution: R`import sqlite3

SCHEMA = """
CREATE TABLE utilisateurs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT UNIQUE NOT NULL,
    mot_de_passe TEXT NOT NULL,
    cree_le TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE progression (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    utilisateur_id INTEGER NOT NULL REFERENCES utilisateurs(id),
    lecon TEXT NOT NULL,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    fait_le TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (utilisateur_id, lecon)
);
"""


def creer_base():
    db = sqlite3.connect(":memory:")
    db.row_factory = sqlite3.Row
    db.executescript(SCHEMA)
    db.execute("INSERT INTO utilisateurs (nom, mot_de_passe) VALUES ('awa', 'x'), ('moussa', 'y')")
    return db


def enregistrer_score(db, utilisateur_id, lecon, score, total):
    db.execute(
        """INSERT INTO progression (utilisateur_id, lecon, score, total) VALUES (?, ?, ?, ?)
           ON CONFLICT (utilisateur_id, lecon)
           DO UPDATE SET score = MAX(score, excluded.score), fait_le = CURRENT_TIMESTAMP""",
        (utilisateur_id, lecon, score, total),
    )
    db.commit()


def scores(db, utilisateur_id):
    lignes = db.execute(
        "SELECT lecon, score, total FROM progression WHERE utilisateur_id = ?", (utilisateur_id,)
    ).fetchall()
    return {l["lecon"]: (l["score"], l["total"]) for l in lignes}`,
        test: F(
          T("scores(db, 1)", "{'01-variables': (2, 2)}", "db = creer_base()\nfor s in (1, 2, 0):\n    enregistrer_score(db, 1, '01-variables', s, 2)"),
          T("db.execute('SELECT COUNT(*) FROM progression').fetchone()[0]", "1", "db = creer_base()\nfor s in (1, 2, 0):\n    enregistrer_score(db, 1, '01-variables', s, 2)"),
          T("(scores(db, 1), scores(db, 2))", "({'01-variables': (1, 2), '02-boucles': (5, 5)}, {'01-variables': (2, 2)})", "db = creer_base()\nenregistrer_score(db, 1, '01-variables', 1, 2)\nenregistrer_score(db, 2, '01-variables', 2, 2)\nenregistrer_score(db, 1, '02-boucles', 5, 5)"),
          T("scores(creer_base(), 1)", "{}"),
        ),
      },
      {
        id: "s22-c3", type: "projet", title: "Projet 7 · Les comptes : inscription et connexion requise",
        prompt: "La logique de `auth.py` :\n- `valider_inscription(nom, mot_de_passe, noms_existants)` renvoie le message d'erreur, ou `None` si tout va bien : `\"Le nom est obligatoire.\"` (nom vide après `strip`), `\"Le mot de passe doit contenir au moins 8 caractères.\"`, `\"Le nom « Awa » est déjà pris.\"` ;\n- le décorateur `connexion_requise(vue)` : si `g.utilisateur` vaut `None`, il ajoute `\"Connecte-toi pour accéder à cette page.\"` dans `messages` et renvoie `\"redirection:/auth/connexion\"` ; sinon il appelle la vue. Les objets `g` et `messages` imitent ceux de Flask.",
        starter: R`import functools


class _G:
    utilisateur = None


g = _G()          # imite flask.g
messages = []     # imite flask.flash


def valider_inscription(nom, mot_de_passe, noms_existants):
    ...
`,
        hints: ["Teste dans l'ordre : nom vide, mot de passe trop court, nom déjà pris.", "`f\"Le nom « {nom} » est déjà pris.\"` avec le nom nettoyé par `strip()`.", "`@functools.wraps(vue) def enveloppe(**kwargs):` puis `if g.utilisateur is None: messages.append(...); return \"redirection:/auth/connexion\"`."],
        solution: R`import functools


class _G:
    utilisateur = None


g = _G()          # imite flask.g
messages = []     # imite flask.flash


def valider_inscription(nom, mot_de_passe, noms_existants):
    nom = nom.strip()
    if not nom:
        return "Le nom est obligatoire."
    if len(mot_de_passe) < 8:
        return "Le mot de passe doit contenir au moins 8 caractères."
    if nom in noms_existants:
        return f"Le nom « {nom} » est déjà pris."
    return None


def connexion_requise(vue):
    @functools.wraps(vue)
    def enveloppe(**kwargs):
        if g.utilisateur is None:
            messages.append("Connecte-toi pour accéder à cette page.")
            return "redirection:/auth/connexion"
        return vue(**kwargs)
    return enveloppe`,
        test: F(
          T("[valider_inscription('  ', 'motdepasse', set()), valider_inscription('Awa', 'court', set())]", "['Le nom est obligatoire.', 'Le mot de passe doit contenir au moins 8 caractères.']"),
          T("valider_inscription(' Awa ', 'motdepasse', {'Awa', 'Moussa'})", "'Le nom « Awa » est déjà pris.'"),
          T("valider_inscription('Fatou', 'motdepasse', {'Awa'})", "None"),
          T("(r, messages[-1], tableau.__name__)", "('redirection:/auth/connexion', 'Connecte-toi pour accéder à cette page.', 'tableau')", "g.utilisateur = None\n@connexion_requise\ndef tableau():\n    return 'page du tableau'\nr = tableau()"),
          T("quiz(slug='01-variables')", "'quiz 01-variables pour awa'", "g.utilisateur = {'id': 1, 'nom': 'awa'}\n@connexion_requise\ndef quiz(slug):\n    return f\"quiz {slug} pour {g.utilisateur['nom']}\""),
        ),
      },
      {
        id: "s22-c4", type: "projet", title: "Projet 7 · Le quiz : corriger les réponses",
        prompt: "Comme la route `quiz` : écris `corriger(quiz, formulaire)`. Le formulaire est un dictionnaire de **textes** (`{\"q0\": \"1\", \"q1\": \"0\"}`), comme `request.form`. Pour chaque question `i`, lis `formulaire[\"q<i>\"]` converti en entier (`None` s'il est absent ou invalide). Renvoie `(score, corrections)`, où chaque correction est `{\"question\": q, \"choisi\": choisi, \"juste\": choisi == q[\"reponse\"]}`.",
        starter: R`QUIZ = [
    {"question": "Quel est le type de 3.14 ?", "choix": ["int", "float", "str"], "reponse": 1,
     "explication": "Un nombre à virgule est un float."},
    {"question": "Que vaut 7 // 2 ?", "choix": ["3.5", "3", "4"], "reponse": 1,
     "explication": "// est la division entière."},
]


def corriger(quiz, formulaire):
    ...
`,
        hints: ["`for i, q in enumerate(quiz):` puis `brut = formulaire.get(f\"q{i}\")`.", "Écris une petite fonction `_entier(texte)` avec `try: return int(texte)` / `except (TypeError, ValueError): return None`.", "`score = sum(c[\"juste\"] for c in corrections)`."],
        solution: R`QUIZ = [
    {"question": "Quel est le type de 3.14 ?", "choix": ["int", "float", "str"], "reponse": 1,
     "explication": "Un nombre à virgule est un float."},
    {"question": "Que vaut 7 // 2 ?", "choix": ["3.5", "3", "4"], "reponse": 1,
     "explication": "// est la division entière."},
]


def _entier(texte):
    try:
        return int(texte)
    except (TypeError, ValueError):
        return None


def corriger(quiz, formulaire):
    corrections = []
    for i, q in enumerate(quiz):
        choisi = _entier(formulaire.get(f"q{i}"))
        corrections.append({"question": q, "choisi": choisi, "juste": choisi == q["reponse"]})
    score = sum(c["juste"] for c in corrections)
    return score, corrections`,
        test: F(
          T("corriger(QUIZ, {'q0': '1', 'q1': '1'})[0]", "2"),
          T("[(c['choisi'], c['juste']) for c in corriger(QUIZ, {'q0': '1', 'q1': '0'})[1]]", "[(1, True), (0, False)]"),
          T("[(c['choisi'], c['juste']) for c in corriger(QUIZ, {'q1': 'abc'})[1]]", "[(None, False), (None, False)]"),
          T("corriger(QUIZ, {'q0': '1'})[1][0]['question']['explication']", "'Un nombre à virgule est un float.'"),
          T("corriger([], {})", "(0, [])"),
        ),
      },
      {
        id: "s22-c5", type: "projet", title: "Projet 7 · L'API REST de PyApprendre",
        prompt: "PyApprendre expose aussi une API JSON (`/api/progression`) pour une future application mobile. Écris :\n- `progression_json(lecons, scores)` : `lecons` est une liste de `{\"slug\", \"titre\"}` et `scores` un dictionnaire `slug → (score, total)`. Renvoie `{\"lecons\": [...], \"terminees\": n, \"pourcentage_global\": p}` où chaque leçon devient `{\"slug\", \"titre\", \"score\", \"total\", \"pourcentage\"}` (`None`, `None` et `0` si la leçon n'a pas de score ; sinon le pourcentage arrondi à l'entier), `terminees` compte les leçons ayant un score, et `pourcentage_global` vaut la somme des scores sur la somme des totaux, arrondie à l'entier (0 sans score) ;\n- `reponse_json(donnees, statut=200)` renvoie `(corps, statut, entetes)` : le corps est `json.dumps(donnees, ensure_ascii=False)`, les en-têtes `{\"Content-Type\": \"application/json; charset=utf-8\"}`.",
        starter: R`import json


def progression_json(lecons, scores):
    ...


def reponse_json(donnees, statut=200):
    ...
`,
        hints: ["`score, total = scores.get(l[\"slug\"], (None, None))`.", "`round(score * 100 / total)` pour le pourcentage d'une leçon.", "`ensure_ascii=False` garde les accents lisibles dans le JSON."],
        solution: R`import json


def progression_json(lecons, scores):
    resultat = []
    for l in lecons:
        score, total = scores.get(l["slug"], (None, None))
        pourcentage = round(score * 100 / total) if score is not None and total else 0
        resultat.append({"slug": l["slug"], "titre": l["titre"], "score": score, "total": total, "pourcentage": pourcentage})
    faits = [scores[l["slug"]] for l in lecons if l["slug"] in scores]
    somme_totaux = sum(t for _, t in faits)
    global_ = round(sum(s for s, _ in faits) * 100 / somme_totaux) if somme_totaux else 0
    return {"lecons": resultat, "terminees": len(faits), "pourcentage_global": global_}


def reponse_json(donnees, statut=200):
    corps = json.dumps(donnees, ensure_ascii=False)
    return corps, statut, {"Content-Type": "application/json; charset=utf-8"}`,
        test: (function () {
          const L = "L = [{'slug': '01-variables', 'titre': 'Les variables'}, {'slug': '02-boucles', 'titre': 'Les boucles'}, {'slug': '03-listes', 'titre': 'Les listes'}]\nS = {'01-variables': (4, 5), '03-listes': (2, 3)}";
          return F(
            T("progression_json(L, S)", "{'lecons': [{'slug': '01-variables', 'titre': 'Les variables', 'score': 4, 'total': 5, 'pourcentage': 80}, {'slug': '02-boucles', 'titre': 'Les boucles', 'score': None, 'total': None, 'pourcentage': 0}, {'slug': '03-listes', 'titre': 'Les listes', 'score': 2, 'total': 3, 'pourcentage': 67}], 'terminees': 2, 'pourcentage_global': 75}", L),
            T("progression_json(L, {})['pourcentage_global']", "0", L),
            T("reponse_json({'titre': 'Les données'}, 201)", "('{\"titre\": \"Les données\"}', 201, {'Content-Type': 'application/json; charset=utf-8'})"),
            T("reponse_json([])[1]", "200"),
          );
        })(),
      },
      {
        id: "s22-c6", type: "projet", title: "Projet 7 · Le tuteur IA (facultatif)",
        prompt: "Le tuteur IA répond aux questions sur une leçon. L'appel à l'API du modèle de langage se fait côté serveur (la clé reste dans une variable d'environnement) ; ici, on prépare ce qu'on lui envoie. Écris `construire_messages(lecon, question, historique, max_echanges=3)` qui renvoie `(systeme, messages)` :\n- question vide après `strip` → `ValueError(\"La question est vide.\")` ; plus de 500 caractères → `ValueError(\"La question est trop longue (500 caractères maximum).\")` ;\n- `systeme` vaut exactement :\n`Tu es le tuteur de PyApprendre. Tu aides un débutant sur la leçon « TITRE ». Donne des indices et des explications, jamais la solution complète d'un exercice. Réponds en français, en moins de 150 mots.`\nsuivi d'une ligne vide, de `Contenu de la leçon :`, d'un retour à la ligne et des **1500 premiers caractères** du texte de la leçon ;\n- `messages` contient les `max_echanges` **derniers** échanges de `historique` (une liste de `(question, reponse)`), chacun sous la forme `{\"role\": \"user\", …}` puis `{\"role\": \"assistant\", …}` avec la clé `\"content\"`, puis la nouvelle question nettoyée.",
        starter: R`CONSIGNE = ("Tu es le tuteur de PyApprendre. Tu aides un débutant sur la leçon « {titre} ». "
            "Donne des indices et des explications, jamais la solution complète d'un exercice. "
            "Réponds en français, en moins de 150 mots.")


def construire_messages(lecon, question, historique, max_echanges=3):
    ...
`,
        hints: ["`systeme = CONSIGNE.format(titre=lecon[\"titre\"]) + \"\\n\\nContenu de la leçon :\\n\" + lecon[\"texte\"][:1500]`.", "`historique[-max_echanges:]` garde les derniers échanges (attention : si `max_echanges` vaut 0, `[-0:]` renvoie tout !).", "Pour chaque `(q, r)` : ajoute `{\"role\": \"user\", \"content\": q}` puis `{\"role\": \"assistant\", \"content\": r}`."],
        solution: R`CONSIGNE = ("Tu es le tuteur de PyApprendre. Tu aides un débutant sur la leçon « {titre} ». "
            "Donne des indices et des explications, jamais la solution complète d'un exercice. "
            "Réponds en français, en moins de 150 mots.")


def construire_messages(lecon, question, historique, max_echanges=3):
    question = question.strip()
    if not question:
        raise ValueError("La question est vide.")
    if len(question) > 500:
        raise ValueError("La question est trop longue (500 caractères maximum).")
    systeme = CONSIGNE.format(titre=lecon["titre"]) + "\n\nContenu de la leçon :\n" + lecon["texte"][:1500]
    recents = historique[-max_echanges:] if max_echanges > 0 else []
    messages = []
    for q, r in recents:
        messages.append({"role": "user", "content": q})
        messages.append({"role": "assistant", "content": r})
    messages.append({"role": "user", "content": question})
    return systeme, messages`,
        test: (function () {
          const S = "LECON = {'titre': 'Les boucles', 'texte': 'for parcourt une séquence. ' * 100}\nH = [('q1', 'r1'), ('q2', 'r2'), ('q3', 'r3'), ('q4', 'r4')]";
          return F(
            T("construire_messages(LECON, '  Pourquoi range(3) ?  ', H)[1]", "[{'role': 'user', 'content': 'q2'}, {'role': 'assistant', 'content': 'r2'}, {'role': 'user', 'content': 'q3'}, {'role': 'assistant', 'content': 'r3'}, {'role': 'user', 'content': 'q4'}, {'role': 'assistant', 'content': 'r4'}, {'role': 'user', 'content': 'Pourquoi range(3) ?'}]", S),
            T("(sys.startswith(\"Tu es le tuteur de PyApprendre. Tu aides un débutant sur la leçon « Les boucles ». Donne des indices et des explications, jamais la solution complète d'un exercice. Réponds en français, en moins de 150 mots.\\n\\nContenu de la leçon :\\nfor parcourt\"), len(sys.split('Contenu de la leçon :\\n')[1]))", "(True, 1500)", S + "\nsys, _ = construire_messages(LECON, 'Une question', [])"),
            T("[construire_messages(LECON, 'Et while ?', H, max_echanges=0)[1], len(construire_messages(LECON, 'x', H, max_echanges=10)[1])]", "[[{'role': 'user', 'content': 'Et while ?'}], 9]", S),
            RAISE("construire_messages(LECON, '   ', [])", "ValueError", S),
            RAISE("construire_messages(LECON, 'a' * 501, [])", "ValueError", S),
          );
        })(),
      },
    ],
  },

  /* ============================== SECTION 23 · Projet 8 : Votre portfolio */
  {
    id: "s23", phase: 5, label: "Section 23", book: "Projet 8",
    title: "Projet 8 : votre portfolio et la mise en ligne (portfolio)",
    goal: "Construire de A à Z votre propre site portfolio avec un générateur de site statique écrit en Python, puis le mettre en ligne automatiquement avec GitHub Actions.",
    lesson: {
      points: [
        "**Le projet final** : un générateur de site statique, comme ceux qu'utilisent les pros (Pelican, Hugo). Vos projets sont décrits dans `projets.json`, vos pages en Markdown ; une commande produit un dossier `site/` en HTML pur.",
        "**Des données propres** : chaque fiche projet a un titre, une date, une description courte, des technologies et un lien. On les **valide** avant de générer, pour ne jamais publier une page cassée.",
        "**Les gabarits Jinja** : `base.html` contient l'en-tête et le pied de page, `index.html` et `projet.html` en héritent. Jinja échappe le HTML automatiquement : un titre avec `<` ne casse pas la page.",
        "**Un peu de Markdown maison** : titres, gras, liens et listes suffisent pour une page « À propos ». Le coder soi-même est un excellent exercice ; la bibliothèque `markdown` prend le relais ensuite.",
        "**Des chiffres vivants** : l'API publique de GitHub (`https://api.github.com/users/<pseudo>/repos`) donne vos dépôts, leurs langages et leurs étoiles, pour une section « En chiffres ».",
        "**La mise en ligne** : un workflow GitHub Actions lance les tests, génère le site et le publie sur **GitHub Pages** à chaque `git push`. Ajoutez votre nom de domaine si vous en avez un, et mettez le lien sur votre CV.",
      ],
      example: R`# .github/workflows/publier.yml (extrait)
# on: push
# jobs:
#   publier:
#     runs-on: ubuntu-latest
#     steps:
#       - uses: actions/checkout@v4
#       - uses: actions/setup-python@v5
#       - run: pip install -r requirements.txt && pytest
#       - run: python -m portfolio generer --sortie site
#       - uses: actions/upload-pages-artifact@v3
#         with: { path: site }
#       - uses: actions/deploy-pages@v4

import json
from pathlib import Path

projets = json.loads(Path("projets.json").read_text(encoding="utf-8"))
print(len(projets), "projets à publier")`,
    },
    vscode: {
      todo: "Crée le dépôt portfolio : projets.json (tes projets 1 à 7), pages/a-propos.md, gabarits/, portfolio/ (fiches.py, markdown.py, github.py, generateur.py, __main__.py) et tests/. Code et vérifie ici chaque brique, puis ajoute le workflow GitHub Actions, active GitHub Pages et partage le lien.",
      git: "git switch -c generateur\ngit add portfolio gabarits pages projets.json tests .github\ngit commit -m \"Générateur de site et déploiement GitHub Pages\"\ngit push -u origin generateur\n# après le merge : git tag v1.0.0 && git push --tags",
    },
    challenges: [
      {
        id: "s23-c1", type: "exercice", title: "Projet 8 · Des fiches projets valides et des adresses propres",
        prompt: "Écris `valider_fiche(fiche)` qui renvoie la liste des erreurs (vide si tout va bien), dans cet ordre :\n- `\"Le titre est obligatoire.\"` (absent ou vide après `strip`) ;\n- `\"La description est obligatoire.\"`, ou `\"La description dépasse 160 caractères.\"` ;\n- `\"Indique au moins une technologie.\"` (`technologies` doit être une liste non vide) ;\n- `\"Le lien doit commencer par https://.\"`.\nPuis `slugifier(titre)` : sans accents, en minuscules, chaque suite de caractères qui ne sont ni lettres `a-z` ni chiffres devient un seul `-`, sans `-` au début ni à la fin. `\"Neon Escape : le jeu !\"` → `\"neon-escape-le-jeu\"`.",
        starter: R`import re
import unicodedata


def valider_fiche(fiche):
    erreurs = []
    ...
    return erreurs


def slugifier(titre):
    ...
`,
        hints: ["`(fiche.get(\"titre\") or \"\").strip()` gère à la fois l'absence et la valeur `None`.", "`isinstance(techs, list) and techs` pour les technologies.", "`re.sub(r\"[^a-z0-9]+\", \"-\", texte).strip(\"-\")` après avoir retiré les accents avec `unicodedata.normalize(\"NFD\", …)`."],
        solution: R`import re
import unicodedata


def valider_fiche(fiche):
    erreurs = []
    if not (fiche.get("titre") or "").strip():
        erreurs.append("Le titre est obligatoire.")
    description = (fiche.get("description") or "").strip()
    if not description:
        erreurs.append("La description est obligatoire.")
    elif len(description) > 160:
        erreurs.append("La description dépasse 160 caractères.")
    techs = fiche.get("technologies")
    if not (isinstance(techs, list) and techs):
        erreurs.append("Indique au moins une technologie.")
    if not str(fiche.get("lien", "")).startswith("https://"):
        erreurs.append("Le lien doit commencer par https://.")
    return erreurs


def slugifier(titre):
    sans_accents = "".join(c for c in unicodedata.normalize("NFD", titre) if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", "-", sans_accents.lower()).strip("-")`,
        test: F(
          T("[valider_fiche(p) for p in PROJETS]", "[[], [], [], []]", PROJETS),
          T("valider_fiche({'titre': ' ', 'technologies': [], 'lien': 'http://exemple.fr'})", "['Le titre est obligatoire.', 'La description est obligatoire.', 'Indique au moins une technologie.', 'Le lien doit commencer par https://.']"),
          T("valider_fiche({'titre': 'X', 'description': 'a' * 161, 'technologies': 'Python', 'lien': 'https://x.dev'})", "['La description dépasse 160 caractères.', 'Indique au moins une technologie.']"),
          T("[slugifier('Neon Escape : le jeu !'), slugifier('Sentimètre (ML)'), slugifier('  PyApprendre 2.0  '), slugifier('Œuf---à la coque')]", "['neon-escape-le-jeu', 'sentimetre-ml', 'pyapprendre-2-0', 'uf-a-la-coque']"),
        ),
      },
      {
        id: "s23-c2", type: "exercice", title: "Projet 8 · Trier, filtrer et compter les technologies",
        prompt: "Les fiches ont une date au format `\"AAAA-MM\"`.\n- `trier_projets(projets)` : du plus récent au plus ancien, puis par titre (ordre alphabétique) pour une même date ;\n- `filtrer_par_techno(projets, techno)` : les projets qui utilisent cette technologie, **sans tenir compte de la casse**, dans l'ordre d'origine ;\n- `compter_technologies(projets)` : la liste des `(technologie, nombre de projets)`, triée par nombre décroissant puis par nom.",
        starter: R`from collections import Counter


def trier_projets(projets):
    ...
`,
        hints: ["Deux tris successifs (le tri de Python est stable) : d'abord par titre, puis par date avec `reverse=True`.", "`techno.casefold() in [t.casefold() for t in p[\"technologies\"]]`.", "`Counter(t for p in projets for t in p[\"technologies\"])` puis un tri avec `key=lambda x: (-x[1], x[0])`."],
        solution: R`from collections import Counter


def trier_projets(projets):
    return sorted(sorted(projets, key=lambda p: p["titre"]), key=lambda p: p["date"], reverse=True)


def filtrer_par_techno(projets, techno):
    cible = techno.casefold()
    return [p for p in projets if cible in [t.casefold() for t in p["technologies"]]]


def compter_technologies(projets):
    compte = Counter(t for p in projets for t in p["technologies"])
    return sorted(compte.items(), key=lambda x: (-x[1], x[0]))`,
        test: F(
          T("[p['titre'] for p in trier_projets(PROJETS)]", "['Sentimètre', 'HabitAPI', 'Neon Escape', 'GitPulse']", PROJETS),
          T("[[p['titre'] for p in filtrer_par_techno(PROJETS, 'pygame')], len(filtrer_par_techno(PROJETS, 'PYTHON')), filtrer_par_techno(PROJETS, 'Rust')]", "[['Neon Escape'], 4, []]", PROJETS),
          T("compter_technologies(PROJETS)[:3]", "[('Python', 4), ('FastAPI', 1), ('PyPI', 1)]", PROJETS),
          T("[trier_projets([]), compter_technologies([])]", "[[], []]"),
        ),
      },
      {
        id: "s23-c3", type: "projet", title: "Projet 8 · Votre propre convertisseur Markdown",
        prompt: "Écris `markdown_vers_html(texte)` pour la page « À propos ». Travaille ligne par ligne :\n- échappe d'abord le HTML de chaque ligne avec `html.escape(ligne, quote=False)` ;\n- `# `, `## `, `### ` → `<h1>`, `<h2>`, `<h3>` ;\n- les lignes `- ` consécutives forment une liste : `<ul>`, une ligne `<li>…</li>` par élément, puis `</ul>` ;\n- les autres lignes non vides consécutives forment **un** paragraphe `<p>…</p>` (lignes jointes par une espace) ; une ligne vide termine le paragraphe ou la liste ;\n- dans tout le texte : `**gras**` → `<strong>gras</strong>`, `[texte](url)` → `<a href=\"url\">texte</a>`.\nRenvoie les lignes HTML jointes par `\\n`.",
        starter: R`import html
import re


def en_ligne(texte):
    """Gras et liens à l'intérieur d'une ligne."""
    ...


def markdown_vers_html(texte):
    ...
`,
        hints: ["`re.sub(r\"\\*\\*(.+?)\\*\\*\", r\"<strong>\\1</strong>\", t)` puis `re.sub(r\"\\[(.+?)\\]\\((.+?)\\)\", r'<a href=\"\\2\">\\1</a>', t)`.", "Garde une liste `paragraphe` et un booléen `dans_liste`, et écris une fonction `fermer()` qui vide le paragraphe en cours ou ferme la liste.", "Appelle `fermer()` avant chaque titre, chaque ligne vide, à la fin du texte, et quand on passe d'une liste à un paragraphe (ou l'inverse)."],
        solution: R`import html
import re


def en_ligne(texte):
    """Gras et liens à l'intérieur d'une ligne."""
    texte = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", texte)
    return re.sub(r"\[(.+?)\]\((.+?)\)", r'<a href="\2">\1</a>', texte)


def markdown_vers_html(texte):
    sortie, paragraphe = [], []
    dans_liste = False

    def fermer():
        nonlocal dans_liste
        if paragraphe:
            sortie.append("<p>" + " ".join(paragraphe) + "</p>")
            paragraphe.clear()
        if dans_liste:
            sortie.append("</ul>")
            dans_liste = False

    for brute in texte.splitlines():
        ligne = en_ligne(html.escape(brute.strip(), quote=False))
        titre = re.match(r"(#{1,3}) (.*)", ligne)
        if titre:
            fermer()
            n = len(titre.group(1))
            sortie.append(f"<h{n}>{titre.group(2)}</h{n}>")
        elif ligne.startswith("- "):
            if not dans_liste:
                fermer()
                sortie.append("<ul>")
                dans_liste = True
            sortie.append(f"<li>{ligne[2:]}</li>")
        elif not ligne:
            fermer()
        else:
            if dans_liste:
                fermer()
            paragraphe.append(ligne)
    fermer()
    return "\n".join(sortie)`,
        test: F(
          T("markdown_vers_html('# À propos\\nJe suis **développeur Python**\\net j’aime les jeux.\\n\\n## Compétences\\n- Python\\n- [Flask](https://flask.palletsprojects.com)\\n\\nMerci !')", "'<h1>À propos</h1>\\n<p>Je suis <strong>développeur Python</strong> et j’aime les jeux.</p>\\n<h2>Compétences</h2>\\n<ul>\\n<li>Python</li>\\n<li><a href=\"https://flask.palletsprojects.com\">Flask</a></li>\\n</ul>\\n<p>Merci !</p>'"),
          T("markdown_vers_html('### Code\\n<script>alert(1)</script> & co')", "'<h3>Code</h3>\\n<p>&lt;script&gt;alert(1)&lt;/script&gt; &amp; co</p>'"),
          T("markdown_vers_html('- un\\n- deux\\nfin')", "'<ul>\\n<li>un</li>\\n<li>deux</li>\\n</ul>\\n<p>fin</p>'"),
          T("[markdown_vers_html(''), markdown_vers_html('#pas un titre')]", "['', '<p>#pas un titre</p>']"),
        ),
      },
      {
        id: "s23-c4", type: "exercice", title: "Projet 8 · Vos chiffres GitHub",
        prompt: "L'API GitHub renvoie une liste de dépôts, chacun avec notamment `\"name\"`, `\"language\"` (peut valoir `None`), `\"stargazers_count\"` et `\"fork\"`. Écris `stats_depots(depots)` qui **ignore les forks** et renvoie :\n`{\"depots\": nombre, \"etoiles\": total, \"langages\": [(langage, nombre de dépôts), …], \"populaire\": nom du dépôt le plus étoilé}`.\nLes langages sont triés par nombre décroissant puis par nom, sans `None`. En cas d'égalité d'étoiles, le premier dépôt de la liste l'emporte. Sans dépôt, `\"populaire\"` vaut `None`.",
        starter: R`from collections import Counter


def stats_depots(depots):
    ...
`,
        hints: ["`propres = [d for d in depots if not d.get(\"fork\")]`.", "`max(propres, key=lambda d: d[\"stargazers_count\"])` renvoie le premier en cas d'égalité.", "`Counter(d[\"language\"] for d in propres if d[\"language\"])`."],
        solution: R`from collections import Counter


def stats_depots(depots):
    propres = [d for d in depots if not d.get("fork")]
    langages = Counter(d["language"] for d in propres if d["language"])
    return {
        "depots": len(propres),
        "etoiles": sum(d["stargazers_count"] for d in propres),
        "langages": sorted(langages.items(), key=lambda x: (-x[1], x[0])),
        "populaire": max(propres, key=lambda d: d["stargazers_count"])["name"] if propres else None,
    }`,
        test: (function () {
          const D = "D = [{'name': 'gitpulse', 'language': 'Python', 'stargazers_count': 12, 'fork': False}, {'name': 'neon-escape', 'language': 'Python', 'stargazers_count': 31, 'fork': False}, {'name': 'django', 'language': 'Python', 'stargazers_count': 80000, 'fork': True}, {'name': 'portfolio', 'language': 'HTML', 'stargazers_count': 4, 'fork': False}, {'name': 'notes', 'language': None, 'stargazers_count': 0, 'fork': False}, {'name': 'pybot-discord', 'language': 'Python', 'stargazers_count': 31, 'fork': False}]";
          return F(
            T("stats_depots(D)", "{'depots': 5, 'etoiles': 78, 'langages': [('Python', 3), ('HTML', 1)], 'populaire': 'neon-escape'}", D),
            T("stats_depots([])", "{'depots': 0, 'etoiles': 0, 'langages': [], 'populaire': None}"),
            T("stats_depots(D[2:3])['depots']", "0", D),
          );
        })(),
      },
      {
        id: "s23-c5", type: "projet", title: "Projet 8 · Générer le site avec Jinja",
        prompt: "Les gabarits Jinja (`GABARITS`), `slugifier` et `trier_projets` sont fournis. Écris `generer_site(projets, sortie, auteur)` :\n1. crée un `jinja2.Environment` avec `loader=jinja2.DictLoader(GABARITS)` et `autoescape=True` ;\n2. ajoute à chaque projet (sur une copie) sa clé `\"slug\"`, et trie-les avec `trier_projets` ;\n3. écrit `sortie/index.html` (gabarit `index.html`, variables `projets`, `auteur` et `racine=\"\"`) ;\n4. écrit `sortie/projets/<slug>.html` pour chaque projet (gabarit `projet.html`, variables `projet`, `auteur` et `racine=\"../\"`) ;\n5. renvoie la liste **triée** des chemins écrits, relatifs à `sortie`, avec des `/` (`\"index.html\"`, `\"projets/gitpulse.html\"`…).\nCrée les dossiers s'ils n'existent pas et écris en UTF-8.",
        starter: SLUG + "\nimport jinja2\nfrom pathlib import Path\n\n" + GABARITS + R`

def generer_site(projets, sortie, auteur):
    env = jinja2.Environment(loader=jinja2.DictLoader(GABARITS), autoescape=True)
    ...
`,
        hints: ["`fiches = trier_projets([{**p, \"slug\": slugifier(p[\"titre\"])} for p in projets])`.", "`(Path(sortie) / \"projets\").mkdir(parents=True, exist_ok=True)`.", "`env.get_template(\"index.html\").render(projets=fiches, auteur=auteur, racine=\"\")` puis `write_text(..., encoding=\"utf-8\")`."],
        solution: SLUG + "\nimport jinja2\nfrom pathlib import Path\n\n" + GABARITS + R`

def generer_site(projets, sortie, auteur):
    env = jinja2.Environment(loader=jinja2.DictLoader(GABARITS), autoescape=True)
    fiches = trier_projets([{**p, "slug": slugifier(p["titre"])} for p in projets])
    dossier = Path(sortie)
    (dossier / "projets").mkdir(parents=True, exist_ok=True)
    ecrits = []

    page = env.get_template("index.html").render(projets=fiches, auteur=auteur, racine="")
    (dossier / "index.html").write_text(page, encoding="utf-8")
    ecrits.append("index.html")

    gabarit = env.get_template("projet.html")
    for p in fiches:
        page = gabarit.render(projet=p, auteur=auteur, racine="../")
        chemin = f"projets/{p['slug']}.html"
        (dossier / chemin).write_text(page, encoding="utf-8")
        ecrits.append(chemin)
    return sorted(ecrits)`,
        test: (function () {
          const S = PROJETS + "\nimport shutil\nshutil.rmtree('site_test', ignore_errors=True)\nres = generer_site(PROJETS, 'site_test', 'Awa Diop')\nindex = Path('site_test/index.html').read_text(encoding='utf-8')";
          return F(
            T("res", "['index.html', 'projets/gitpulse.html', 'projets/habitapi.html', 'projets/neon-escape.html', 'projets/sentimetre.html']", S),
            T("['<title>Portfolio · Awa Diop</title>' in index, '<a href=\"projets/neon-escape.html\">Neon Escape</a> · Python, Pygame' in index, index.index('Sentimètre') < index.index('GitPulse')]", "[True, True, True]", S),
            T("['<h1>HabitAPI</h1>' in p, 'href=\"../index.html\"' in p, 'href=\"https://github.com/moi/habitapi\"' in p]", "[True, True, True]", S + "\np = Path('site_test/projets/habitapi.html').read_text(encoding='utf-8')"),
            T("('&lt;b&gt;Pirate&lt;/b&gt;' in Path('t2/projets/b-pirate-b.html').read_text(encoding='utf-8'), r)", "(True, ['index.html', 'projets/b-pirate-b.html'])", "import shutil\nshutil.rmtree('t2', ignore_errors=True)\nr = generer_site([{'titre': '<b>Pirate</b>', 'date': '2026-01', 'description': 'x', 'technologies': ['HTML'], 'lien': 'https://x.dev'}], 't2', 'Moi')"),
          );
        })(),
      },
    ],
  },
  );
})();
