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
    title: "Projet 5 : API REST de suivi d'habitudes",
    goal: "Concevoir une API REST de suivi d'habitudes : des routes claires, des données validées, les bons codes HTTP, des tests et une documentation automatique.",
    lesson: {"points":["**Mise en situation** : Une start-up prépare une application mobile pour suivre ses bonnes habitudes (sport, lecture, sommeil). L'équipe mobile attend le serveur pour avancer, mais le premier prototype acceptait n'importe quelle donnée, renvoyait des erreurs incompréhensibles et n'avait aucune documentation : chaque bug prenait une journée. Tu construis l'API professionnelle dont l'application a besoin : des routes claires, des données validées, les bons codes HTTP et une documentation générée automatiquement par FastAPI.","**Les mots à connaître** : **API REST** : un service web qui expose des ressources (`/habitudes`) que l'on lit et modifie avec les méthodes HTTP GET, POST, PUT et DELETE. · **Route** : une adresse de l'API associée à une fonction Python. · **Code de statut HTTP** : le nombre qui résume la réponse : 200 OK, 201 créé, 404 introuvable, 422 données invalides. · **FastAPI** : un framework Python moderne pour créer des API, avec validation et documentation automatiques.","**Une API REST** expose des **ressources** (`/habitudes`, `/habitudes/3`) manipulées avec des **verbes HTTP** : `GET` lit, `POST` crée, `PUT`/`PATCH` modifie, `DELETE` supprime. Les échanges se font en **JSON**.","**Les codes de statut** disent ce qui s'est passé : `200` OK, `201` créé, `204` supprimé (sans contenu), `404` introuvable, `405` méthode non autorisée, `422` données invalides.","**FastAPI** associe une fonction à une route avec un décorateur (`@app.get(\"/habitudes/{id}\")`), valide les données avec des modèles **Pydantic** et génère une documentation interactive sur `/docs`.","**Valider à l'entrée** : ne jamais faire confiance aux données reçues. Champs obligatoires, types, bornes, champs inconnus refusés, et des messages d'erreur clairs pour celui qui appelle l'API.","**Tester une API** : le `TestClient` de FastAPI envoie de vraies requêtes sans lancer de serveur. Un test par route et par cas d'erreur.","**En production** : SQLite puis PostgreSQL avec SQLModel, un serveur `uvicorn`, une clé d'API ou des jetons pour l'authentification, et un hébergement gratuit (Render, Railway, fly.io)."],"example":"from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel\n\napp = FastAPI(title=\"HabitAPI\")\nhabitudes = {}\n\n\nclass NouvelleHabitude(BaseModel):\n    nom: str\n    frequence: str = \"quotidienne\"\n\n\n@app.post(\"/habitudes\", status_code=201)\ndef creer(h: NouvelleHabitude):\n    id_ = len(habitudes) + 1\n    habitudes[id_] = {\"id\": id_, **h.model_dump()}\n    return habitudes[id_]\n\n\n@app.get(\"/habitudes/{id_}\")\ndef lire(id_: int):\n    if id_ not in habitudes:\n        raise HTTPException(404, f\"Habitude {id_} introuvable\")\n    return habitudes[id_]\n\n# uvicorn main:app --reload   puis http://127.0.0.1:8000/docs"},
    vscode: {
      todo: "Crée le dépôt habitapi (pip install fastapi uvicorn pytest httpx). Code et vérifie ici la validation, le routage, les routes et les séries, puis reproduis-les avec FastAPI et Pydantic dans habitapi/main.py. Écris les tests avec TestClient, ouvre /docs, et déploie l'API.",
      git: "git switch -c routes-habitudes\ngit add habitapi tests requirements.txt\ngit commit -m \"Routes CRUD des habitudes et validations\"\ngit push -u origin routes-habitudes",
    },
    challenges: [
      {
        id: "s20-c1", type: "exercice", title: "Projet 5 · Valider les données reçues",
        prompt: "**Mise en situation**\nUne start-up prépare une application mobile pour suivre ses bonnes habitudes (sport, lecture, sommeil). L'équipe mobile attend le serveur pour avancer, mais le premier prototype acceptait n'importe quelle donnée, renvoyait des erreurs incompréhensibles et n'avait aucune documentation : chaque bug prenait une journée. Tu construis l'API professionnelle dont l'application a besoin : des routes claires, des données validées, les bons codes HTTP et une documentation générée automatiquement par FastAPI.\n\n**Les mots à connaître**\n- **API REST** : un service web qui expose des ressources (`/habitudes`) que l'on lit et modifie avec les méthodes HTTP GET, POST, PUT et DELETE.\n- **Route** : une adresse de l'API associée à une fonction Python.\n- **Code de statut HTTP** : le nombre qui résume la réponse : 200 OK, 201 créé, 404 introuvable, 422 données invalides.\n- **FastAPI** : un framework Python moderne pour créer des API, avec validation et documentation automatiques.\n\n**Ce que ton programme doit faire**\nÉcris `valider_habitude(donnees)` qui renvoie `(habitude, erreurs)` :\n- si `donnees` n'est pas un dictionnaire : `(None, [\"Le corps doit être un objet JSON.\"])` ;\n- `nom` : texte non vide après `strip` (`\"Le champ « nom » est obligatoire.\"`), au plus 50 caractères (`\"Le nom ne doit pas dépasser 50 caractères.\"`) ;\n- `frequence` : `\"quotidienne\"` (par défaut) ou `\"hebdomadaire\"`, sinon `\"La fréquence doit être « quotidienne » ou « hebdomadaire ».\"` ;\n- `objectif` : entier (pas un booléen) supérieur ou égal à 1, 1 par défaut, sinon `\"L'objectif doit être un entier supérieur ou égal à 1.\"` ;\n- chaque champ inconnu, par ordre alphabétique : `\"Champ inconnu : couleur.\"`.\nAvec au moins une erreur, renvoie `(None, erreurs)` ; sinon `({\"nom\", \"frequence\", \"objectif\"}, [])` avec le nom nettoyé.",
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
    title: "Projet 6 : Analyse de sentiment d'avis clients",
    goal: "Entraîner un modèle qui devine si un avis est positif ou négatif, mesurer honnêtement sa qualité, puis le comparer à scikit-learn.",
    lesson: {"points":["**Mise en situation** : Une chaîne de restaurants reçoit des milliers d'avis en ligne chaque mois. La direction ne lit que les plus récents et passe à côté des problèmes qui reviennent : un plat raté, un service lent dans une ville précise. Les clients mécontents partent sans qu'on sache pourquoi. Ton programme apprend, à partir d'exemples, à dire si un avis est positif ou négatif, et tu mesures honnêtement sa fiabilité avant de lui faire confiance. C'est ton premier modèle d'apprentissage automatique, écrit de A à Z.","**Les mots à connaître** : **Apprentissage automatique (machine learning)** : un programme qui apprend une règle à partir d'exemples au lieu qu'on la lui écrive. · **Analyse de sentiment** : deviner si un texte exprime une opinion positive ou négative. · **Classifieur bayésien naïf** : un modèle simple et efficace qui calcule, pour chaque catégorie, la probabilité d'avoir ces mots. · **Jeu de test** : des exemples gardés de côté pendant l'entraînement, pour mesurer la qualité réelle du modèle.","**L'apprentissage supervisé** : on donne au programme des exemples déjà étiquetés (des avis « positif » ou « négatif ») ; il en déduit des règles pour étiqueter des textes qu'il n'a jamais vus.","**Du texte aux nombres** : on découpe le texte en mots (*tokenisation*), on retire les mots vides, on gère la négation (`pas aimé` → `non_aimé`), puis on compte les mots : c'est le **sac de mots**.","**Le classifieur bayésien naïf** compare, pour chaque classe, la probabilité d'observer ces mots. Le **lissage de Laplace** (+1) évite qu'un mot jamais vu annule tout, et les **logarithmes** évitent des nombres trop petits.","**Évaluer honnêtement** : on sépare les données en un jeu d'**entraînement** et un jeu de **test** jamais vu. Exactitude, précision, rappel, F1 et **matrice de confusion** montrent où le modèle se trompe.","**scikit-learn** fait la même chose en quelques lignes (`CountVectorizer`, `MultinomialNB`, `train_test_split`, `classification_report`) : coder la version simple d'abord permet de comprendre ce que fait la bibliothèque.","**Les limites et l'éthique** : un modèle reproduit les biais de ses données, se trompe sur l'ironie, et ne doit pas décider seul de choses importantes. On le dit dans le README."],"example":"from sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\nfrom sklearn.pipeline import make_pipeline\n\ntextes = [\"J'ai adoré ce film\", \"Quel ennui\", \"Magnifique\", \"Une déception\"]\netiquettes = [\"positif\", \"négatif\", \"positif\", \"négatif\"]\n\nmodele = make_pipeline(CountVectorizer(), MultinomialNB())\nmodele.fit(textes, etiquettes)\nprint(modele.predict([\"un film magnifique\"]))   # ['positif']"},
    vscode: {
      todo: "Crée le dépôt sentimetre (pip install scikit-learn pytest). Télécharge un jeu d'avis étiquetés en français, puis code ici la tokenisation, le classifieur, les métriques et la séparation entraînement/test. Compare ton modèle à celui de scikit-learn dans un notebook, et ajoute une petite interface (CLI ou page web) pour tester des phrases.",
      git: "git switch -c bayes-naif\ngit add sentimetre tests notebooks\ngit commit -m \"Classifieur bayésien naïf et métriques\"\ngit push -u origin bayes-naif",
    },
    challenges: [
      {
        id: "s21-c1", type: "exercice", title: "Projet 6 · Du texte aux mots",
        prompt: "**Mise en situation**\nUne chaîne de restaurants reçoit des milliers d'avis en ligne chaque mois. La direction ne lit que les plus récents et passe à côté des problèmes qui reviennent : un plat raté, un service lent dans une ville précise. Les clients mécontents partent sans qu'on sache pourquoi. Ton programme apprend, à partir d'exemples, à dire si un avis est positif ou négatif, et tu mesures honnêtement sa fiabilité avant de lui faire confiance. C'est ton premier modèle d'apprentissage automatique, écrit de A à Z.\n\n**Les mots à connaître**\n- **Apprentissage automatique (machine learning)** : un programme qui apprend une règle à partir d'exemples au lieu qu'on la lui écrive.\n- **Analyse de sentiment** : deviner si un texte exprime une opinion positive ou négative.\n- **Classifieur bayésien naïf** : un modèle simple et efficace qui calcule, pour chaque catégorie, la probabilité d'avoir ces mots.\n- **Jeu de test** : des exemples gardés de côté pendant l'entraînement, pour mesurer la qualité réelle du modèle.\n\n**Ce que ton programme doit faire**\nÉcris `tokeniser(texte)` :\n1. passe le texte en minuscules et extrais les mots avec `re.findall(r\"[a-zàâäçéèêëîïôöùûüÿœ]+\", …)` (les apostrophes et la ponctuation séparent les mots) ;\n2. un mot de `NEGATIONS` n'est pas gardé, mais le **prochain mot gardé** reçoit le préfixe `\"non_\"` ;\n3. les mots de `MOTS_VIDES` sont ignorés.\nAinsi `\"Je n'ai pas aimé ce film\"` donne `[\"non_aimé\"]`.\nÉcris aussi `sac_de_mots(texte)` qui renvoie un `Counter` des jetons.",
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
    title: "Projet 7 : Plateforme d'apprentissage en Flask",
    goal: "Construire un vrai site web dynamique : leçons, base de données, comptes, quiz, une API REST et un tuteur IA facultatif, avec des tests.",
    lesson: {"points":["**Mise en situation** : Un centre de formation veut proposer ses cours en ligne : des leçons, des quiz, un suivi des progrès par élève, et plus tard une application mobile. Les solutions toutes faites coûtent cher et ne permettent pas d'ajouter un tuteur qui répond aux questions des élèves. Tu construis la plateforme complète, comme un vrai développeur web : site dynamique, base de données, comptes sécurisés, API REST et, en option, un tuteur IA. C'est le projet qui montre que tu sais livrer une application web entière.","**Les mots à connaître** : **Flask** : un framework Python léger pour créer des sites web dynamiques. · **Gabarit (template)** : une page HTML avec des trous que Jinja remplit avec les données. · **Hachage de mot de passe** : on ne stocke jamais un mot de passe : seulement son empreinte, impossible à inverser. · **Tuteur IA** : un assistant basé sur un modèle de langage, appelé par le serveur avec une clé secrète.","**Flask** reçoit une requête HTTP et appelle la fonction liée à l'URL : `@app.route(\"/bonjour/<nom>\")`. Ce que la fonction renvoie part vers le navigateur.","**Jinja** remplit les gabarits HTML : `{{ valeur }}`, `{% if %}`, `{% for %}`, filtres (`| upper`), héritage (`{% extends \"base.html\" %}` + blocs). Il échappe le HTML automatiquement (protection XSS).","**Architecture** : une fabrique `create_app()`, des **blueprints** (`auth`, `lecons`), le contenu dans `lecons/*.md` et `*.quiz.json`, la base dans `instance/`.","**SQLite** : `schema.sql`, `flask init-db`. La contrainte `UNIQUE (utilisateur_id, lecon)` et un **upsert** (`INSERT … ON CONFLICT … DO UPDATE`) gardent le meilleur score.","**Comptes** : mots de passe hachés (`generate_password_hash`), session signée par `SECRET_KEY`, décorateur `connexion_requise`, message d'erreur volontairement vague.","**Une API REST** dans le même site : un blueprint `api` dont les routes renvoient du JSON (`jsonify`), pour qu'une application mobile ou un autre site puisse lire la progression.","**Le tuteur IA (facultatif)** : une route envoie la question et le contenu de la leçon à l'API d'un modèle de langage. La clé d'API reste sur le serveur, dans une variable d'environnement ; on limite la longueur des questions et le nombre de requêtes.","**Tests** avec le client de test Flask, et la checklist sécurité : clé secrète hors du code, SQL paramétré, pas de `| safe` sur une saisie, debug désactivé, protection CSRF."],"example":"from flask import Flask, render_template_string\n\napp = Flask(__name__)\n\n@app.route(\"/\")\ndef accueil():\n    return \"<h1>Bonjour depuis Flask !</h1>\"\n\n@app.route(\"/bonjour/<nom>\")\ndef bonjour(nom):\n    return render_template_string(\"<p>Salut {{ nom }} !</p>\", nom=nom)\n\n# flask --app essai run --debug   puis http://127.0.0.1:5000/bonjour/Awa"},
    vscode: {
      todo: "Crée le dépôt pyapprendre et suis le tutoriel du livre : pip install flask markdown pytest, puis create_app, db.py et schema.sql, auth.py, contenu.py, lecons.py, les gabarits et tests/. Ici, tu codes et vérifies la logique de chaque brique (sans serveur). Ajoute ensuite le blueprint api et, si tu le souhaites, le tuteur IA, puis au moins deux fonctionnalités de « À toi de jouer », chacune dans une branche et une pull request.",
      git: "git switch -c quiz-progression\ngit add pyapprendre tests lecons\ngit commit -m \"Quiz, upsert du meilleur score et tableau de bord\"\ngit push -u origin quiz-progression\n# pull request, CI verte, merge, puis : git tag v1.0.0 && git push --tags",
    },
    challenges: [
      {
        id: "s22-c1", type: "exercice", title: "Projet 7 · Le contenu : lire une leçon",
        prompt: "**Mise en situation**\nUn centre de formation veut proposer ses cours en ligne : des leçons, des quiz, un suivi des progrès par élève, et plus tard une application mobile. Les solutions toutes faites coûtent cher et ne permettent pas d'ajouter un tuteur qui répond aux questions des élèves. Tu construis la plateforme complète, comme un vrai développeur web : site dynamique, base de données, comptes sécurisés, API REST et, en option, un tuteur IA. C'est le projet qui montre que tu sais livrer une application web entière.\n\n**Les mots à connaître**\n- **Flask** : un framework Python léger pour créer des sites web dynamiques.\n- **Gabarit (template)** : une page HTML avec des trous que Jinja remplit avec les données.\n- **Hachage de mot de passe** : on ne stocke jamais un mot de passe : seulement son empreinte, impossible à inverser.\n- **Tuteur IA** : un assistant basé sur un modèle de langage, appelé par le serveur avec une clé secrète.\n\n**Ce que ton programme doit faire**\nComme `contenu.py`, écris `charger_lecon(dossier, slug)` : elle lit `dossier/slug.md`, dont **la première ligne est le titre** (`# Les variables` → `Les variables`), et le quiz `dossier/slug.quiz.json` s'il existe (liste vide sinon). Elle renvoie un dictionnaire `{\"slug\", \"titre\", \"texte\", \"quiz\"}` (le texte sans la ligne de titre), ou `None` si la leçon n'existe pas.\nÉcris aussi `lister_lecons(dossier)` : les leçons triées par nom de fichier.",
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
    "id": "s24",
    "phase": 4,
    "label": "Section 23",
    "book": "Projet 8",
    "title": "Projet 8 : Assistant de recherche d'emploi",
    "goal": "Construire un assistant qui rassemble des offres d'emploi, retire les doublons, les classe selon votre profil et organise vos relances.",
    "lesson": {
      "points": [
        "**Mise en situation** : Chercher un premier emploi de développeur, c'est consulter chaque jour cinq sites d'offres, retrouver la même annonce publiée trois fois, perdre du temps sur des postes qui ne correspondent pas, et oublier de relancer les entreprises. Beaucoup de candidats abandonnent ou envoient des candidatures au hasard. Ton assistant rassemble les offres, retire les doublons, les note selon ton profil, et te dit qui relancer et quoi écrire. C'est un vrai outil que tu peux utiliser pour ta propre recherche.",
        "**Les mots à connaître** : **Offre brute** : l'annonce telle qu'elle arrive d'un site, avec des formats variés (salaire en texte, espaces en trop). · **Normaliser** : mettre toutes les données au même format pour pouvoir les comparer. · **Score de pertinence** : une note sur 100 qui mesure à quel point une offre correspond à ton profil. · **Relance** : un message poli envoyé quand une candidature reste sans réponse.",
        "**L'architecture** : `collecte.py` récupère les offres (avec `requests` sur une API d'offres, ou un fichier JSON exporté), `offres.py` les normalise, `score.py` les note, `suivi.py` gère les candidatures dans SQLite, `cli.py` affiche le tout. Chaque brique se teste seule.",
        "**Collecter proprement** : préférez une API officielle à l'aspiration de pages (scraping) ; respectez les conditions d'utilisation des sites et limitez le nombre de requêtes (souvenez-vous du limiteur du chapitre 14).",
        "**Noter une offre** : un score transparent vaut mieux qu'une boîte noire. Ici : compétences (60 points), lieu ou télétravail (20), salaire (20). L'utilisateur comprend pourquoi une offre remonte.",
        "**Les relances** : une première relance une semaine après l'envoi, une seconde deux semaines plus tard, puis on passe à autre chose. Le programme prépare le texte, vous l'envoyez vous-même.",
        "**Données personnelles** : votre profil et vos candidatures restent sur votre ordinateur ; ne publiez jamais votre base SQLite sur GitHub (ajoutez-la au `.gitignore`)."
      ],
      "example": "import json\nfrom pathlib import Path\n\noffres = json.loads(Path(\"offres.json\").read_text(encoding=\"utf-8\"))\nprint(len(offres), \"offres collectées\")\nfor o in offres[:3]:\n    print(\"-\", o[\"titre\"], \"chez\", o[\"entreprise\"])"
    },
    "vscode": {
      "todo": "Crée le dépôt assistant-emploi avec src/assistant_emploi/ (offres.py, score.py, suivi.py, cli.py), tests/ et un fichier profil.json (compétences, villes, salaire minimum, télétravail). Code et vérifie ici chaque brique, puis branche une vraie source d'offres et utilise l'outil pour ta propre recherche.",
      "git": "git switch -c score-offres\ngit add src tests\ngit commit -m \"feat: score des offres selon le profil\"\ngit push -u origin score-offres"
    },
    "challenges": [
      {
        "id": "s24-c1",
        "type": "projet",
        "title": "Projet 8 · Normaliser une offre",
        "prompt": "**Mise en situation**\nChercher un premier emploi de développeur, c'est consulter chaque jour cinq sites d'offres, retrouver la même annonce publiée trois fois, perdre du temps sur des postes qui ne correspondent pas, et oublier de relancer les entreprises. Beaucoup de candidats abandonnent ou envoient des candidatures au hasard. Ton assistant rassemble les offres, retire les doublons, les note selon ton profil, et te dit qui relancer et quoi écrire. C'est un vrai outil que tu peux utiliser pour ta propre recherche.\n\n**Les mots à connaître**\n- **Offre brute** : l'annonce telle qu'elle arrive d'un site, avec des formats variés (salaire en texte, espaces en trop).\n- **Normaliser** : mettre toutes les données au même format pour pouvoir les comparer.\n- **Score de pertinence** : une note sur 100 qui mesure à quel point une offre correspond à ton profil.\n- **Relance** : un message poli envoyé quand une candidature reste sans réponse.\n\n**Ce que ton programme doit faire**\nLes sites d'emploi renvoient des offres « brutes » : un dictionnaire avec `titre`, `entreprise`, `ville`, `salaire` (texte libre), `competences` (texte séparé par des virgules), `teletravail` et `date` (`AAAA-MM-JJ`). Écris `normaliser_offre(brute)` qui renvoie :\n- `titre` sans espaces en trop (`\" Développeur  Python \"` → `\"Développeur Python\"`), `entreprise` sans espaces autour, `ville` en `title()` (`\"\"` si absente) ;\n- `salaire_min` et `salaire_max` : les deux premiers nombres trouvés dans le texte du salaire (les espaces, y compris insécables, entre les chiffres sont retirés : `\"35 000 - 42 000 €\"` → 35000 et 42000). Un seul nombre : min = max. Aucun : `None` et `None` ;\n- `competences` : la liste en minuscules, sans éléments vides ;\n- `teletravail` : `True` si le champ vaut `oui`, `partiel` ou `total` (majuscules acceptées) ;\n- `date` : un objet `datetime.date`.",
        "starter": "import re\nfrom datetime import date\n\n\n",
        "hints": [
          "`re.findall(r\"\\d[\\d \\u202f]*\\d|\\d\", texte)` trouve les nombres, même écrits avec des espaces.",
          "`\" \".join(texte.split())` remplace tous les espaces multiples par un seul.",
          "Utilise `brute.get(\"salaire\", \"\")` pour les champs facultatifs."
        ],
        "solution": "import re\nfrom datetime import date\n\n\ndef normaliser_offre(brute):\n    \"\"\"Transforme une offre brute (comme la renvoie un site d'emploi) en dictionnaire propre.\"\"\"\n    nombres = [int(n.replace(\" \", \"\").replace(\" \", \"\")) for n in re.findall(r\"\\d[\\d  ]*\\d|\\d\", brute.get(\"salaire\", \"\"))]\n    if len(nombres) >= 2:\n        salaire_min, salaire_max = nombres[0], nombres[1]\n    elif len(nombres) == 1:\n        salaire_min = salaire_max = nombres[0]\n    else:\n        salaire_min = salaire_max = None\n    competences = [c.strip().lower() for c in brute.get(\"competences\", \"\").split(\",\") if c.strip()]\n    return {\n        \"titre\": \" \".join(brute[\"titre\"].split()),\n        \"entreprise\": brute[\"entreprise\"].strip(),\n        \"ville\": brute.get(\"ville\", \"\").strip().title(),\n        \"salaire_min\": salaire_min,\n        \"salaire_max\": salaire_max,\n        \"competences\": competences,\n        \"teletravail\": brute.get(\"teletravail\", \"\").strip().lower() in (\"oui\", \"partiel\", \"total\"),\n        \"date\": date.fromisoformat(brute[\"date\"]),\n    }\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "normaliser_offre(B)",
              "setup": "from datetime import date\nB = {'titre': ' Développeur  Python junior ', 'entreprise': 'Datalab ', 'ville': 'lyon', 'salaire': '35 000 - 42 000 € par an', 'competences': 'Python, SQL, Git, Docker', 'teletravail': 'Partiel', 'date': '2026-11-20'}",
              "expect": "{'titre': 'Développeur Python junior', 'entreprise': 'Datalab', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 20)}"
            },
            {
              "call": "normaliser_offre({'titre': 'Stage', 'entreprise': 'X', 'salaire': '', 'date': '2026-11-01'})",
              "setup": "from datetime import date\nB = {'titre': ' Développeur  Python junior ', 'entreprise': 'Datalab ', 'ville': 'lyon', 'salaire': '35 000 - 42 000 € par an', 'competences': 'Python, SQL, Git, Docker', 'teletravail': 'Partiel', 'date': '2026-11-20'}",
              "expect": "{'titre': 'Stage', 'entreprise': 'X', 'ville': '', 'salaire_min': None, 'salaire_max': None, 'competences': [], 'teletravail': False, 'date': date(2026, 11, 1)}"
            },
            {
              "call": "[normaliser_offre({'titre': 'Dev', 'entreprise': 'X', 'salaire': '45000 €', 'date': '2026-11-01'})[k] for k in ('salaire_min', 'salaire_max')]",
              "setup": "from datetime import date\nB = {'titre': ' Développeur  Python junior ', 'entreprise': 'Datalab ', 'ville': 'lyon', 'salaire': '35 000 - 42 000 € par an', 'competences': 'Python, SQL, Git, Docker', 'teletravail': 'Partiel', 'date': '2026-11-20'}",
              "expect": "[45000, 45000]"
            },
            {
              "call": "normaliser_offre({'titre': 'Dev', 'entreprise': 'X', 'teletravail': 'Non', 'competences': 'Python,, SQL ', 'date': '2026-11-01'})['competences']",
              "setup": "from datetime import date\nB = {'titre': ' Développeur  Python junior ', 'entreprise': 'Datalab ', 'ville': 'lyon', 'salaire': '35 000 - 42 000 € par an', 'competences': 'Python, SQL, Git, Docker', 'teletravail': 'Partiel', 'date': '2026-11-20'}",
              "expect": "['python', 'sql']"
            },
            {
              "call": "normaliser_offre({'titre': 'Dev', 'entreprise': 'X', 'date': '01/11/2026'})",
              "setup": "from datetime import date\nB = {'titre': ' Développeur  Python junior ', 'entreprise': 'Datalab ', 'ville': 'lyon', 'salaire': '35 000 - 42 000 € par an', 'competences': 'Python, SQL, Git, Docker', 'teletravail': 'Partiel', 'date': '2026-11-20'}",
              "raises": "ValueError"
            }
          ]
        }
      },
      {
        "id": "s24-c2",
        "type": "projet",
        "title": "Projet 8 · Noter les offres selon le profil",
        "prompt": "Une offre normalisée et un profil `{\"competences\": [...], \"villes\": [...], \"salaire_min\": ..., \"teletravail\": bool}`. Écris :\n- `score_offre(offre, profil)` : une note arrondie à l'entier :\n  - **compétences (60 points)** : 60 × (compétences demandées que tu maîtrises / compétences demandées), comparaison en minuscules ; 60 si l'offre n'en demande aucune ;\n  - **lieu (20 points)** : si la ville est dans tes villes, **ou** si l'offre propose du télétravail et que tu en veux ;\n  - **salaire (20 points)** : si le salaire maximum atteint ton minimum ; 10 si le salaire n'est pas indiqué ;\n- `competences_a_travailler(offres, profil)` : les compétences demandées que tu n'as pas, de la plus demandée à la moins demandée (puis par ordre alphabétique).",
        "starter": "\n",
        "hints": [
          "Les ensembles calculent l'intersection : `set(offre[\"competences\"]) & maitrisees`.",
          "`offre[\"salaire_max\"] is None` : le salaire n'est pas indiqué.",
          "Pour compter les compétences manquantes, un dictionnaire `compte[c] = compte.get(c, 0) + 1`."
        ],
        "solution": "def score_offre(offre, profil):\n    \"\"\"Note une offre de 0 à 100 selon le profil : compétences 60, ville 20, salaire 20.\"\"\"\n    demandees = set(offre[\"competences\"])\n    maitrisees = set(c.lower() for c in profil[\"competences\"])\n    points = 60 * len(demandees & maitrisees) / len(demandees) if demandees else 60\n    if offre[\"ville\"] in profil[\"villes\"] or (offre[\"teletravail\"] and profil.get(\"teletravail\")):\n        points += 20\n    if offre[\"salaire_max\"] is None:\n        points += 10\n    elif offre[\"salaire_max\"] >= profil[\"salaire_min\"]:\n        points += 20\n    return round(points)\n\n\ndef competences_a_travailler(offres, profil):\n    \"\"\"Les compétences demandées par les offres et absentes du profil, de la plus demandée à la moins demandée.\"\"\"\n    maitrisees = set(c.lower() for c in profil[\"competences\"])\n    compte = {}\n    for offre in offres:\n        for c in offre[\"competences\"]:\n            if c not in maitrisees:\n                compte[c] = compte.get(c, 0) + 1\n    return [c for c, _ in sorted(compte.items(), key=lambda x: (-x[1], x[0]))]\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "[score_offre(O1, P), score_offre(O2, P), score_offre(O4, P)]",
              "setup": "from datetime import date\nO1 = {'titre': 'Développeur Python junior', 'entreprise': 'Datalab', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 20)}\nO2 = {'titre': 'Data engineer', 'entreprise': 'Fintech Sud', 'ville': 'Marseille', 'salaire_min': 50000, 'salaire_max': 60000, 'competences': ['python', 'spark', 'aws', 'sql'], 'teletravail': False, 'date': date(2026, 11, 25)}\nO3 = {'titre': 'Développeur Python Junior', 'entreprise': 'DATALAB', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 28)}\nO4 = {'titre': 'Comptable', 'entreprise': 'Cabinet', 'ville': 'Paris', 'salaire_min': 30000, 'salaire_max': 30000, 'competences': ['excel', 'sage'], 'teletravail': False, 'date': date(2026, 11, 27)}\nP = {'competences': ['Python', 'SQL', 'Git', 'Flask'], 'villes': ['Paris'], 'salaire_min': 38000, 'teletravail': True}",
              "expect": "[85, 50, 20]"
            },
            {
              "call": "score_offre(dict(O1, competences=[], salaire_max=None, teletravail=False, ville='Paris'), P)",
              "setup": "from datetime import date\nO1 = {'titre': 'Développeur Python junior', 'entreprise': 'Datalab', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 20)}\nO2 = {'titre': 'Data engineer', 'entreprise': 'Fintech Sud', 'ville': 'Marseille', 'salaire_min': 50000, 'salaire_max': 60000, 'competences': ['python', 'spark', 'aws', 'sql'], 'teletravail': False, 'date': date(2026, 11, 25)}\nO3 = {'titre': 'Développeur Python Junior', 'entreprise': 'DATALAB', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 28)}\nO4 = {'titre': 'Comptable', 'entreprise': 'Cabinet', 'ville': 'Paris', 'salaire_min': 30000, 'salaire_max': 30000, 'competences': ['excel', 'sage'], 'teletravail': False, 'date': date(2026, 11, 27)}\nP = {'competences': ['Python', 'SQL', 'Git', 'Flask'], 'villes': ['Paris'], 'salaire_min': 38000, 'teletravail': True}",
              "expect": "90"
            },
            {
              "call": "competences_a_travailler([O1, O2, O4], P)",
              "setup": "from datetime import date\nO1 = {'titre': 'Développeur Python junior', 'entreprise': 'Datalab', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 20)}\nO2 = {'titre': 'Data engineer', 'entreprise': 'Fintech Sud', 'ville': 'Marseille', 'salaire_min': 50000, 'salaire_max': 60000, 'competences': ['python', 'spark', 'aws', 'sql'], 'teletravail': False, 'date': date(2026, 11, 25)}\nO3 = {'titre': 'Développeur Python Junior', 'entreprise': 'DATALAB', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 28)}\nO4 = {'titre': 'Comptable', 'entreprise': 'Cabinet', 'ville': 'Paris', 'salaire_min': 30000, 'salaire_max': 30000, 'competences': ['excel', 'sage'], 'teletravail': False, 'date': date(2026, 11, 27)}\nP = {'competences': ['Python', 'SQL', 'Git', 'Flask'], 'villes': ['Paris'], 'salaire_min': 38000, 'teletravail': True}",
              "expect": "['aws', 'docker', 'excel', 'sage', 'spark']"
            },
            {
              "call": "competences_a_travailler([O1, O3], P)",
              "setup": "from datetime import date\nO1 = {'titre': 'Développeur Python junior', 'entreprise': 'Datalab', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 20)}\nO2 = {'titre': 'Data engineer', 'entreprise': 'Fintech Sud', 'ville': 'Marseille', 'salaire_min': 50000, 'salaire_max': 60000, 'competences': ['python', 'spark', 'aws', 'sql'], 'teletravail': False, 'date': date(2026, 11, 25)}\nO3 = {'titre': 'Développeur Python Junior', 'entreprise': 'DATALAB', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 28)}\nO4 = {'titre': 'Comptable', 'entreprise': 'Cabinet', 'ville': 'Paris', 'salaire_min': 30000, 'salaire_max': 30000, 'competences': ['excel', 'sage'], 'teletravail': False, 'date': date(2026, 11, 27)}\nP = {'competences': ['Python', 'SQL', 'Git', 'Flask'], 'villes': ['Paris'], 'salaire_min': 38000, 'teletravail': True}",
              "expect": "['docker']"
            }
          ]
        }
      },
      {
        "id": "s24-c3",
        "type": "projet",
        "title": "Projet 8 · Retirer les doublons et classer",
        "prompt": "La même offre est souvent publiée sur plusieurs sites, avec des majuscules ou une ponctuation différentes. `score_offre` est fournie. Écris :\n- `cle_offre(offre)` : le titre puis l'entreprise, en minuscules et sans aucun caractère non alphanumérique, séparés par `|` : `\"developpeurpythonjunior|datalab\"` (garde les accents) ;\n- `dedoublonner(offres)` : une offre par clé, la plus **récente** ;\n- `classer(offres, profil, n=5, score_min=50)` : les `n` meilleures offres sans doublon dont le score atteint `score_min`, sous forme de tuples `(score, offre)`, triées par score décroissant, puis de la plus récente à la plus ancienne, puis par titre.",
        "starter": "def score_offre(offre, profil):\n    \"\"\"Note une offre de 0 à 100 selon le profil : compétences 60, ville 20, salaire 20.\"\"\"\n    demandees = set(offre[\"competences\"])\n    maitrisees = set(c.lower() for c in profil[\"competences\"])\n    points = 60 * len(demandees & maitrisees) / len(demandees) if demandees else 60\n    if offre[\"ville\"] in profil[\"villes\"] or (offre[\"teletravail\"] and profil.get(\"teletravail\")):\n        points += 20\n    if offre[\"salaire_max\"] is None:\n        points += 10\n    elif offre[\"salaire_max\"] >= profil[\"salaire_min\"]:\n        points += 20\n    return round(points)\n\n\ndef competences_a_travailler(offres, profil):\n    \"\"\"Les compétences demandées par les offres et absentes du profil, de la plus demandée à la moins demandée.\"\"\"\n    maitrisees = set(c.lower() for c in profil[\"competences\"])\n    compte = {}\n    for offre in offres:\n        for c in offre[\"competences\"]:\n            if c not in maitrisees:\n                compte[c] = compte.get(c, 0) + 1\n    return [c for c, _ in sorted(compte.items(), key=lambda x: (-x[1], x[0]))]\n\n\n",
        "hints": [
          "`\"\".join(c for c in texte.lower() if c.isalnum())` garde seulement lettres et chiffres.",
          "Pour garder la plus récente : `if cle not in gardees or offre[\"date\"] > gardees[cle][\"date\"]:`.",
          "`-offre[\"date\"].toordinal()` permet de trier les dates de la plus récente à la plus ancienne dans une clé de tri."
        ],
        "solution": "def score_offre(offre, profil):\n    \"\"\"Note une offre de 0 à 100 selon le profil : compétences 60, ville 20, salaire 20.\"\"\"\n    demandees = set(offre[\"competences\"])\n    maitrisees = set(c.lower() for c in profil[\"competences\"])\n    points = 60 * len(demandees & maitrisees) / len(demandees) if demandees else 60\n    if offre[\"ville\"] in profil[\"villes\"] or (offre[\"teletravail\"] and profil.get(\"teletravail\")):\n        points += 20\n    if offre[\"salaire_max\"] is None:\n        points += 10\n    elif offre[\"salaire_max\"] >= profil[\"salaire_min\"]:\n        points += 20\n    return round(points)\n\n\ndef competences_a_travailler(offres, profil):\n    \"\"\"Les compétences demandées par les offres et absentes du profil, de la plus demandée à la moins demandée.\"\"\"\n    maitrisees = set(c.lower() for c in profil[\"competences\"])\n    compte = {}\n    for offre in offres:\n        for c in offre[\"competences\"]:\n            if c not in maitrisees:\n                compte[c] = compte.get(c, 0) + 1\n    return [c for c, _ in sorted(compte.items(), key=lambda x: (-x[1], x[0]))]\n\n\ndef cle_offre(offre):\n    \"\"\"Deux offres identiques publiées sur deux sites ont la même clé.\"\"\"\n    titre = \"\".join(c for c in offre[\"titre\"].lower() if c.isalnum())\n    entreprise = \"\".join(c for c in offre[\"entreprise\"].lower() if c.isalnum())\n    return titre + \"|\" + entreprise\n\n\ndef dedoublonner(offres):\n    \"\"\"Garde une seule offre par clé : la plus récente.\"\"\"\n    gardees = {}\n    for offre in offres:\n        cle = cle_offre(offre)\n        if cle not in gardees or offre[\"date\"] > gardees[cle][\"date\"]:\n            gardees[cle] = offre\n    return list(gardees.values())\n\n\ndef classer(offres, profil, n=5, score_min=50):\n    \"\"\"Les n meilleures offres (sans doublon) au-dessus du score minimum : liste de (score, offre).\"\"\"\n    notees = [(score_offre(o, profil), o) for o in dedoublonner(offres)]\n    notees = [x for x in notees if x[0] >= score_min]\n    notees.sort(key=lambda x: (-x[0], -x[1][\"date\"].toordinal(), x[1][\"titre\"]))\n    return notees[:n]\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "cle_offre(O3)",
              "setup": "from datetime import date\nO1 = {'titre': 'Développeur Python junior', 'entreprise': 'Datalab', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 20)}\nO2 = {'titre': 'Data engineer', 'entreprise': 'Fintech Sud', 'ville': 'Marseille', 'salaire_min': 50000, 'salaire_max': 60000, 'competences': ['python', 'spark', 'aws', 'sql'], 'teletravail': False, 'date': date(2026, 11, 25)}\nO3 = {'titre': 'Développeur Python Junior', 'entreprise': 'DATALAB', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 28)}\nO4 = {'titre': 'Comptable', 'entreprise': 'Cabinet', 'ville': 'Paris', 'salaire_min': 30000, 'salaire_max': 30000, 'competences': ['excel', 'sage'], 'teletravail': False, 'date': date(2026, 11, 27)}\nP = {'competences': ['Python', 'SQL', 'Git', 'Flask'], 'villes': ['Paris'], 'salaire_min': 38000, 'teletravail': True}",
              "expect": "'développeurpythonjunior|datalab'"
            },
            {
              "call": "cle_offre(O1) == cle_offre(O3)",
              "setup": "from datetime import date\nO1 = {'titre': 'Développeur Python junior', 'entreprise': 'Datalab', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 20)}\nO2 = {'titre': 'Data engineer', 'entreprise': 'Fintech Sud', 'ville': 'Marseille', 'salaire_min': 50000, 'salaire_max': 60000, 'competences': ['python', 'spark', 'aws', 'sql'], 'teletravail': False, 'date': date(2026, 11, 25)}\nO3 = {'titre': 'Développeur Python Junior', 'entreprise': 'DATALAB', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 28)}\nO4 = {'titre': 'Comptable', 'entreprise': 'Cabinet', 'ville': 'Paris', 'salaire_min': 30000, 'salaire_max': 30000, 'competences': ['excel', 'sage'], 'teletravail': False, 'date': date(2026, 11, 27)}\nP = {'competences': ['Python', 'SQL', 'Git', 'Flask'], 'villes': ['Paris'], 'salaire_min': 38000, 'teletravail': True}",
              "expect": "True"
            },
            {
              "call": "[o['date'] for o in dedoublonner([O1, O2, O3])]",
              "setup": "from datetime import date\nO1 = {'titre': 'Développeur Python junior', 'entreprise': 'Datalab', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 20)}\nO2 = {'titre': 'Data engineer', 'entreprise': 'Fintech Sud', 'ville': 'Marseille', 'salaire_min': 50000, 'salaire_max': 60000, 'competences': ['python', 'spark', 'aws', 'sql'], 'teletravail': False, 'date': date(2026, 11, 25)}\nO3 = {'titre': 'Développeur Python Junior', 'entreprise': 'DATALAB', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 28)}\nO4 = {'titre': 'Comptable', 'entreprise': 'Cabinet', 'ville': 'Paris', 'salaire_min': 30000, 'salaire_max': 30000, 'competences': ['excel', 'sage'], 'teletravail': False, 'date': date(2026, 11, 27)}\nP = {'competences': ['Python', 'SQL', 'Git', 'Flask'], 'villes': ['Paris'], 'salaire_min': 38000, 'teletravail': True}",
              "expect": "[date(2026, 11, 28), date(2026, 11, 25)]"
            },
            {
              "call": "[(s, o['titre']) for s, o in classer([O1, O2, O3, O4], P)]",
              "setup": "from datetime import date\nO1 = {'titre': 'Développeur Python junior', 'entreprise': 'Datalab', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 20)}\nO2 = {'titre': 'Data engineer', 'entreprise': 'Fintech Sud', 'ville': 'Marseille', 'salaire_min': 50000, 'salaire_max': 60000, 'competences': ['python', 'spark', 'aws', 'sql'], 'teletravail': False, 'date': date(2026, 11, 25)}\nO3 = {'titre': 'Développeur Python Junior', 'entreprise': 'DATALAB', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 28)}\nO4 = {'titre': 'Comptable', 'entreprise': 'Cabinet', 'ville': 'Paris', 'salaire_min': 30000, 'salaire_max': 30000, 'competences': ['excel', 'sage'], 'teletravail': False, 'date': date(2026, 11, 27)}\nP = {'competences': ['Python', 'SQL', 'Git', 'Flask'], 'villes': ['Paris'], 'salaire_min': 38000, 'teletravail': True}",
              "expect": "[(85, 'Développeur Python Junior'), (50, 'Data engineer')]"
            },
            {
              "call": "[(s, o['titre']) for s, o in classer([O1, O2, O3, O4], P, n=1, score_min=0)]",
              "setup": "from datetime import date\nO1 = {'titre': 'Développeur Python junior', 'entreprise': 'Datalab', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 20)}\nO2 = {'titre': 'Data engineer', 'entreprise': 'Fintech Sud', 'ville': 'Marseille', 'salaire_min': 50000, 'salaire_max': 60000, 'competences': ['python', 'spark', 'aws', 'sql'], 'teletravail': False, 'date': date(2026, 11, 25)}\nO3 = {'titre': 'Développeur Python Junior', 'entreprise': 'DATALAB', 'ville': 'Lyon', 'salaire_min': 35000, 'salaire_max': 42000, 'competences': ['python', 'sql', 'git', 'docker'], 'teletravail': True, 'date': date(2026, 11, 28)}\nO4 = {'titre': 'Comptable', 'entreprise': 'Cabinet', 'ville': 'Paris', 'salaire_min': 30000, 'salaire_max': 30000, 'competences': ['excel', 'sage'], 'teletravail': False, 'date': date(2026, 11, 27)}\nP = {'competences': ['Python', 'SQL', 'Git', 'Flask'], 'villes': ['Paris'], 'salaire_min': 38000, 'teletravail': True}",
              "expect": "[(85, 'Développeur Python Junior')]"
            }
          ]
        }
      },
      {
        "id": "s24-c4",
        "type": "projet",
        "title": "Projet 8 · Planifier les relances",
        "prompt": "Une candidature est un dictionnaire `{\"entreprise\", \"poste\", \"envoi\" (une date), \"statut\", \"relances\" (nombre déjà faites)}`. Écris :\n- `prochaine_relance(candidature)` : `None` si le statut n'est pas `\"envoyée\"` ou si 2 relances ont déjà été faites ; sinon la date d'envoi + 7 jours (aucune relance) ou + 21 jours (une relance) ;\n- `a_relancer(candidatures, aujourd_hui)` : les candidatures dont la relance est due (date ≤ aujourd'hui), de la plus en retard à la moins en retard (puis par entreprise) ;\n- `message_relance(candidature, prenom)` : le texte exact :\n```\nObjet : Candidature au poste de Développeur Python junior\n\nBonjour,\n\nJe me permets de revenir vers vous au sujet de ma candidature au poste de Développeur Python junior, envoyée le 20/11/2026. Ce poste chez Datalab m'intéresse toujours beaucoup et je reste disponible pour un échange.\n\nBien cordialement,\nAwa\n```",
        "starter": "from datetime import timedelta\n\n\n",
        "hints": [
          "`candidature[\"envoi\"] + timedelta(days=7)`.",
          "`date.strftime(\"%d/%m/%Y\")` écrit la date à la française.",
          "Construis d'abord une liste de tuples `(date_due, candidature)`, filtre, trie, puis garde les candidatures."
        ],
        "solution": "from datetime import timedelta\n\n\ndef prochaine_relance(candidature):\n    \"\"\"Première relance 7 jours après l'envoi, deuxième 14 jours après la première, puis plus rien.\"\"\"\n    if candidature[\"statut\"] != \"envoyée\" or candidature[\"relances\"] >= 2:\n        return None\n    delai = 7 if candidature[\"relances\"] == 0 else 21\n    return candidature[\"envoi\"] + timedelta(days=delai)\n\n\ndef a_relancer(candidatures, aujourd_hui):\n    \"\"\"Les candidatures dont la relance est due, de la plus en retard à la moins en retard.\"\"\"\n    dues = [(prochaine_relance(c), c) for c in candidatures]\n    dues = [(d, c) for d, c in dues if d is not None and d <= aujourd_hui]\n    dues.sort(key=lambda x: (x[0], x[1][\"entreprise\"]))\n    return [c for _, c in dues]\n\n\ndef message_relance(candidature, prenom):\n    \"\"\"Le texte de la relance, poli et court.\"\"\"\n    envoi = candidature[\"envoi\"].strftime(\"%d/%m/%Y\")\n    return (\n        f\"Objet : Candidature au poste de {candidature['poste']}\\n\\n\"\n        f\"Bonjour,\\n\\n\"\n        f\"Je me permets de revenir vers vous au sujet de ma candidature au poste de {candidature['poste']}, \"\n        f\"envoyée le {envoi}. Ce poste chez {candidature['entreprise']} m'intéresse toujours beaucoup \"\n        f\"et je reste disponible pour un échange.\\n\\n\"\n        f\"Bien cordialement,\\n{prenom}\"\n    )\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "[prochaine_relance(c) for c in C]",
              "setup": "from datetime import date\nC = [{'entreprise': 'Datalab', 'poste': 'Développeur Python junior', 'envoi': date(2026, 11, 20), 'statut': 'envoyée', 'relances': 0},\n     {'entreprise': 'WebAgence', 'poste': 'Développeur back-end', 'envoi': date(2026, 11, 2), 'statut': 'envoyée', 'relances': 1},\n     {'entreprise': 'Fintech Sud', 'poste': 'Data engineer', 'envoi': date(2026, 11, 10), 'statut': 'entretien', 'relances': 0},\n     {'entreprise': 'Studio', 'poste': 'Stage', 'envoi': date(2026, 11, 1), 'statut': 'envoyée', 'relances': 2}]",
              "expect": "[date(2026, 11, 27), date(2026, 11, 23), None, None]"
            },
            {
              "call": "[c['entreprise'] for c in a_relancer(C, date(2026, 11, 27))]",
              "setup": "from datetime import date\nC = [{'entreprise': 'Datalab', 'poste': 'Développeur Python junior', 'envoi': date(2026, 11, 20), 'statut': 'envoyée', 'relances': 0},\n     {'entreprise': 'WebAgence', 'poste': 'Développeur back-end', 'envoi': date(2026, 11, 2), 'statut': 'envoyée', 'relances': 1},\n     {'entreprise': 'Fintech Sud', 'poste': 'Data engineer', 'envoi': date(2026, 11, 10), 'statut': 'entretien', 'relances': 0},\n     {'entreprise': 'Studio', 'poste': 'Stage', 'envoi': date(2026, 11, 1), 'statut': 'envoyée', 'relances': 2}]",
              "expect": "['WebAgence', 'Datalab']"
            },
            {
              "call": "[c['entreprise'] for c in a_relancer(C, date(2026, 11, 22))]",
              "setup": "from datetime import date\nC = [{'entreprise': 'Datalab', 'poste': 'Développeur Python junior', 'envoi': date(2026, 11, 20), 'statut': 'envoyée', 'relances': 0},\n     {'entreprise': 'WebAgence', 'poste': 'Développeur back-end', 'envoi': date(2026, 11, 2), 'statut': 'envoyée', 'relances': 1},\n     {'entreprise': 'Fintech Sud', 'poste': 'Data engineer', 'envoi': date(2026, 11, 10), 'statut': 'entretien', 'relances': 0},\n     {'entreprise': 'Studio', 'poste': 'Stage', 'envoi': date(2026, 11, 1), 'statut': 'envoyée', 'relances': 2}]",
              "expect": "[]"
            },
            {
              "call": "message_relance(C[0], 'Awa')",
              "setup": "from datetime import date\nC = [{'entreprise': 'Datalab', 'poste': 'Développeur Python junior', 'envoi': date(2026, 11, 20), 'statut': 'envoyée', 'relances': 0},\n     {'entreprise': 'WebAgence', 'poste': 'Développeur back-end', 'envoi': date(2026, 11, 2), 'statut': 'envoyée', 'relances': 1},\n     {'entreprise': 'Fintech Sud', 'poste': 'Data engineer', 'envoi': date(2026, 11, 10), 'statut': 'entretien', 'relances': 0},\n     {'entreprise': 'Studio', 'poste': 'Stage', 'envoi': date(2026, 11, 1), 'statut': 'envoyée', 'relances': 2}]",
              "expect": "\"Objet : Candidature au poste de Développeur Python junior\\n\\nBonjour,\\n\\nJe me permets de revenir vers vous au sujet de ma candidature au poste de Développeur Python junior, envoyée le 20/11/2026. Ce poste chez Datalab m'intéresse toujours beaucoup et je reste disponible pour un échange.\\n\\nBien cordialement,\\nAwa\""
            }
          ]
        }
      }
    ]
  },
  {
    "id": "s25",
    "phase": 4,
    "label": "Section 24",
    "book": "Projet 9",
    "title": "Projet 9 : Détection de fraude bancaire",
    "goal": "Repérer les paiements frauduleux avec des règles métier et un modèle statistique, puis produire un rapport d'alertes exploitable.",
    "lesson": {
      "points": [
        "**Mise en situation** : Une néobanque voit exploser les fraudes à la carte : des cartes volées sont utilisées à l'étranger en pleine nuit, ou vidées en quelques minutes par une rafale de petits paiements. Chaque fraude non détectée est remboursée au client par la banque, et les clients perdent confiance. Il faut repérer les transactions suspectes en temps réel, sans bloquer les clients honnêtes. Ton programme combine des règles métier et un modèle statistique, puis remet un rapport clair à l'équipe antifraude.",
        "**Les mots à connaître** : **Transaction** : un paiement : carte, date et heure, montant, pays, commerçant. · **Règle métier** : une règle écrite par des experts (« paiement à l'étranger en pleine nuit = suspect »). · **Score z** : le nombre d'écarts-types qui séparent une valeur de la moyenne. Au-delà de 3, la valeur est très inhabituelle. · **Faux positif** : une transaction honnête signalée à tort : trop de faux positifs agacent les clients. · **Masquage** : n'afficher que les 4 derniers chiffres d'une carte, pour protéger les données.",
        "**Deux approches complémentaires** : les **règles** traduisent l'expérience des analystes (pays, heure, rafales) et s'expliquent facilement ; le **modèle statistique** repère ce qui sort de l'ordinaire pour chaque client, même sans règle écrite.",
        "**Toujours comparer au passé du client** : 900 € est banal pour un client, très suspect pour un autre. On calcule moyenne et écart-type **par carte**, uniquement avec les transactions **antérieures** (sinon on triche avec le futur).",
        "**Expliquer chaque alerte** : un analyste doit savoir pourquoi une transaction est signalée. Le rapport liste les raisons et une gravité.",
        "**Protéger les données** : les numéros de carte sont masqués partout dans les rapports et les journaux. On travaille sur des données fictives ou anonymisées.",
        "**Aller plus loin** : avec pandas et scikit-learn (modèle `IsolationForest`), sur un jeu de données public anonymisé de transactions, en mesurant précision et rappel comme au projet 6."
      ],
      "example": "from statistics import mean, pstdev\n\nmontants = [23.5, 54.2, 12.0, 35.0, 41.8]\nm, e = mean(montants), pstdev(montants)\nnouveau = 899.0\nprint(f\"moyenne {m:.2f} €, écart-type {e:.2f} €, score z {(nouveau - m) / e:.1f}\")"
    },
    "vscode": {
      "todo": "Crée le dépôt detection-fraude avec src/detection_fraude/ (donnees.py, regles.py, modele.py, rapport.py), tests/ et un jeu de transactions fictives en CSV. Code et vérifie ici chaque brique, puis ajoute une commande qui analyse un fichier et écrit le rapport.",
      "git": "git switch -c regles\ngit add src tests\ngit commit -m \"feat: règles antifraude et rapport d'alertes\"\ngit push -u origin regles"
    },
    "challenges": [
      {
        "id": "s25-c1",
        "type": "projet",
        "title": "Projet 9 · Charger les transactions",
        "prompt": "**Mise en situation**\nUne néobanque voit exploser les fraudes à la carte : des cartes volées sont utilisées à l'étranger en pleine nuit, ou vidées en quelques minutes par une rafale de petits paiements. Chaque fraude non détectée est remboursée au client par la banque, et les clients perdent confiance. Il faut repérer les transactions suspectes en temps réel, sans bloquer les clients honnêtes. Ton programme combine des règles métier et un modèle statistique, puis remet un rapport clair à l'équipe antifraude.\n\n**Les mots à connaître**\n- **Transaction** : un paiement : carte, date et heure, montant, pays, commerçant.\n- **Règle métier** : une règle écrite par des experts (« paiement à l'étranger en pleine nuit = suspect »).\n- **Score z** : le nombre d'écarts-types qui séparent une valeur de la moyenne. Au-delà de 3, la valeur est très inhabituelle.\n- **Faux positif** : une transaction honnête signalée à tort : trop de faux positifs agacent les clients.\n- **Masquage** : n'afficher que les 4 derniers chiffres d'une carte, pour protéger les données.\n\n**Ce que ton programme doit faire**\nLa banque exporte ses transactions en CSV (séparateur `;`, virgule décimale) avec l'en-tête `id;carte;date_heure;montant;pays;commercant`. Écris :\n- `charger_transactions(texte_csv)` : la liste des transactions `{\"id\", \"carte\", \"quand\" (un `datetime`, format `AAAA-MM-JJ HH:MM`), \"montant\" (float), \"pays\" (en majuscules), \"commercant\"}`, **triée par date**. Une ligne illisible lève `ValueError(\"Ligne 3 invalide\")` (la ligne 1 est l'en-tête) ;\n- `masquer_carte(numero)` : `\"**** **** **** 7890\"` (les 4 derniers chiffres, espaces ignorés).",
        "starter": "import csv\nimport io\nfrom datetime import datetime\n\n\n",
        "hints": [
          "`csv.DictReader(io.StringIO(texte_csv), delimiter=\";\")` lit un CSV contenu dans une chaîne.",
          "`datetime.strptime(texte, \"%Y-%m-%d %H:%M\")` lit la date et l'heure.",
          "Attrape `ValueError` et `KeyError` pour lever ton propre message avec le numéro de ligne."
        ],
        "solution": "import csv\nimport io\nfrom datetime import datetime\n\n\ndef charger_transactions(texte_csv):\n    \"\"\"Lit le CSV de la banque (id;carte;date_heure;montant;pays;commercant) en transactions typées.\"\"\"\n    transactions = []\n    for numero, ligne in enumerate(csv.DictReader(io.StringIO(texte_csv), delimiter=\";\"), start=2):\n        try:\n            transactions.append({\n                \"id\": ligne[\"id\"],\n                \"carte\": ligne[\"carte\"],\n                \"quand\": datetime.strptime(ligne[\"date_heure\"], \"%Y-%m-%d %H:%M\"),\n                \"montant\": float(ligne[\"montant\"].replace(\",\", \".\")),\n                \"pays\": ligne[\"pays\"].upper(),\n                \"commercant\": ligne[\"commercant\"].strip(),\n            })\n        except (ValueError, KeyError, AttributeError):\n            raise ValueError(f\"Ligne {numero} invalide\")\n    transactions.sort(key=lambda t: t[\"quand\"])\n    return transactions\n\n\ndef masquer_carte(numero):\n    \"\"\"Ne montre que les 4 derniers chiffres : **** **** **** 1234.\"\"\"\n    chiffres = numero.replace(\" \", \"\")\n    return \"**** **** **** \" + chiffres[-4:]\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "len(TS)",
              "setup": "TX = '''id;carte;date_heure;montant;pays;commercant\nT01;4970 1012 3456 7890;2026-11-02 12:10;23,50;FR;Boulangerie\nT02;4970 1012 3456 7890;2026-11-03 19:45;54,20;FR;Supermarché\nT03;4970 1012 3456 7890;2026-11-05 08:30;12,00;FR;Café\nT04;4970 1012 3456 7890;2026-11-07 13:00;35,00;FR;Restaurant\nT05;4970 1012 3456 7890;2026-11-09 18:20;41,80;FR;Pharmacie\nT06;4970 1012 3456 7890;2026-11-10 03:12;899,00;US;Électronique\nT07;5132 0000 1111 2222;2026-11-10 14:00;60,00;FR;Librairie\nT08;5132 0000 1111 2222;2026-11-10 14:03;60,00;FR;Librairie\nT09;5132 0000 1111 2222;2026-11-10 14:05;60,00;FR;Librairie\nT10;5132 0000 1111 2222;2026-11-10 14:07;60,00;FR;Librairie\n'''\nfrom datetime import datetime\nTS = charger_transactions(TX)",
              "expect": "10"
            },
            {
              "call": "TS[5]",
              "setup": "TX = '''id;carte;date_heure;montant;pays;commercant\nT01;4970 1012 3456 7890;2026-11-02 12:10;23,50;FR;Boulangerie\nT02;4970 1012 3456 7890;2026-11-03 19:45;54,20;FR;Supermarché\nT03;4970 1012 3456 7890;2026-11-05 08:30;12,00;FR;Café\nT04;4970 1012 3456 7890;2026-11-07 13:00;35,00;FR;Restaurant\nT05;4970 1012 3456 7890;2026-11-09 18:20;41,80;FR;Pharmacie\nT06;4970 1012 3456 7890;2026-11-10 03:12;899,00;US;Électronique\nT07;5132 0000 1111 2222;2026-11-10 14:00;60,00;FR;Librairie\nT08;5132 0000 1111 2222;2026-11-10 14:03;60,00;FR;Librairie\nT09;5132 0000 1111 2222;2026-11-10 14:05;60,00;FR;Librairie\nT10;5132 0000 1111 2222;2026-11-10 14:07;60,00;FR;Librairie\n'''\nfrom datetime import datetime\nTS = charger_transactions(TX)",
              "expect": "{'id': 'T06', 'carte': '4970 1012 3456 7890', 'quand': datetime(2026, 11, 10, 3, 12), 'montant': 899.0, 'pays': 'US', 'commercant': 'Électronique'}"
            },
            {
              "call": "[t['id'] for t in charger_transactions('id;carte;date_heure;montant;pays;commercant\\nB;1;2026-01-02 10:00;5;fr;X\\nA;1;2026-01-01 10:00;5;fr;Y\\n')]",
              "expect": "['A', 'B']"
            },
            {
              "call": "charger_transactions('id;carte;date_heure;montant;pays;commercant\\nA;1;2026-01-01 10:00;5;FR;X\\nB;1;hier;5;FR;Y\\n')",
              "raises": "ValueError"
            },
            {
              "call": "masquer_carte('4970 1012 3456 7890')",
              "expect": "'**** **** **** 7890'"
            }
          ]
        }
      },
      {
        "id": "s25-c2",
        "type": "projet",
        "title": "Projet 9 · Les règles métier",
        "prompt": "Écris `raisons_suspectes(transaction, historique)`, où `historique` est la liste des transactions **précédentes** de la même carte. Elle renvoie la liste des raisons, dans cet ordre :\n- `\"montant inhabituel\"` : le montant dépasse 3 fois la moyenne de l'historique **et** 100 € ;\n- `\"pays inhabituel\"` : le pays diffère du pays le plus fréquent de l'historique (à égalité, le premier par ordre alphabétique) ;\n- `\"rafale de paiements\"` : au moins 3 transactions de l'historique ont eu lieu dans les 10 minutes précédentes ;\n- `\"heure nocturne\"` : la transaction a lieu entre 1 h et 5 h (5 h exclue).\nLes trois premières règles ne s'appliquent que si l'historique n'est pas vide.",
        "starter": "import csv\nimport io\nfrom datetime import datetime\n\n\ndef charger_transactions(texte_csv):\n    \"\"\"Lit le CSV de la banque (id;carte;date_heure;montant;pays;commercant) en transactions typées.\"\"\"\n    transactions = []\n    for numero, ligne in enumerate(csv.DictReader(io.StringIO(texte_csv), delimiter=\";\"), start=2):\n        try:\n            transactions.append({\n                \"id\": ligne[\"id\"],\n                \"carte\": ligne[\"carte\"],\n                \"quand\": datetime.strptime(ligne[\"date_heure\"], \"%Y-%m-%d %H:%M\"),\n                \"montant\": float(ligne[\"montant\"].replace(\",\", \".\")),\n                \"pays\": ligne[\"pays\"].upper(),\n                \"commercant\": ligne[\"commercant\"].strip(),\n            })\n        except (ValueError, KeyError, AttributeError):\n            raise ValueError(f\"Ligne {numero} invalide\")\n    transactions.sort(key=lambda t: t[\"quand\"])\n    return transactions\n\n\ndef masquer_carte(numero):\n    \"\"\"Ne montre que les 4 derniers chiffres : **** **** **** 1234.\"\"\"\n    chiffres = numero.replace(\" \", \"\")\n    return \"**** **** **** \" + chiffres[-4:]\n\n\n",
        "hints": [
          "`statistics.mean(t[\"montant\"] for t in historique)` donne la moyenne.",
          "`max(sorted(set(pays)), key=pays.count)` trouve le pays le plus fréquent.",
          "`transaction[\"quand\"] - t[\"quand\"] <= timedelta(minutes=10)`."
        ],
        "solution": "import csv\nimport io\nfrom datetime import datetime\n\n\ndef charger_transactions(texte_csv):\n    \"\"\"Lit le CSV de la banque (id;carte;date_heure;montant;pays;commercant) en transactions typées.\"\"\"\n    transactions = []\n    for numero, ligne in enumerate(csv.DictReader(io.StringIO(texte_csv), delimiter=\";\"), start=2):\n        try:\n            transactions.append({\n                \"id\": ligne[\"id\"],\n                \"carte\": ligne[\"carte\"],\n                \"quand\": datetime.strptime(ligne[\"date_heure\"], \"%Y-%m-%d %H:%M\"),\n                \"montant\": float(ligne[\"montant\"].replace(\",\", \".\")),\n                \"pays\": ligne[\"pays\"].upper(),\n                \"commercant\": ligne[\"commercant\"].strip(),\n            })\n        except (ValueError, KeyError, AttributeError):\n            raise ValueError(f\"Ligne {numero} invalide\")\n    transactions.sort(key=lambda t: t[\"quand\"])\n    return transactions\n\n\ndef masquer_carte(numero):\n    \"\"\"Ne montre que les 4 derniers chiffres : **** **** **** 1234.\"\"\"\n    chiffres = numero.replace(\" \", \"\")\n    return \"**** **** **** \" + chiffres[-4:]\n\n\nfrom datetime import timedelta\nfrom statistics import mean\n\n\ndef raisons_suspectes(transaction, historique):\n    \"\"\"Les règles métier : historique = transactions passées de la même carte (plus anciennes).\"\"\"\n    raisons = []\n    if historique:\n        moyenne = mean(t[\"montant\"] for t in historique)\n        if transaction[\"montant\"] > 3 * moyenne and transaction[\"montant\"] > 100:\n            raisons.append(\"montant inhabituel\")\n        pays = [t[\"pays\"] for t in historique]\n        habituel = max(sorted(set(pays)), key=pays.count)\n        if transaction[\"pays\"] != habituel:\n            raisons.append(\"pays inhabituel\")\n        recentes = [t for t in historique if transaction[\"quand\"] - t[\"quand\"] <= timedelta(minutes=10)]\n        if len(recentes) >= 3:\n            raisons.append(\"rafale de paiements\")\n    if 1 <= transaction[\"quand\"].hour < 5:\n        raisons.append(\"heure nocturne\")\n    return raisons\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "raisons_suspectes(TS[5], TS[:5])",
              "setup": "TX = '''id;carte;date_heure;montant;pays;commercant\nT01;4970 1012 3456 7890;2026-11-02 12:10;23,50;FR;Boulangerie\nT02;4970 1012 3456 7890;2026-11-03 19:45;54,20;FR;Supermarché\nT03;4970 1012 3456 7890;2026-11-05 08:30;12,00;FR;Café\nT04;4970 1012 3456 7890;2026-11-07 13:00;35,00;FR;Restaurant\nT05;4970 1012 3456 7890;2026-11-09 18:20;41,80;FR;Pharmacie\nT06;4970 1012 3456 7890;2026-11-10 03:12;899,00;US;Électronique\nT07;5132 0000 1111 2222;2026-11-10 14:00;60,00;FR;Librairie\nT08;5132 0000 1111 2222;2026-11-10 14:03;60,00;FR;Librairie\nT09;5132 0000 1111 2222;2026-11-10 14:05;60,00;FR;Librairie\nT10;5132 0000 1111 2222;2026-11-10 14:07;60,00;FR;Librairie\n'''\nfrom datetime import datetime\nTS = charger_transactions(TX)",
              "expect": "['montant inhabituel', 'pays inhabituel', 'heure nocturne']"
            },
            {
              "call": "raisons_suspectes(TS[9], TS[6:9])",
              "setup": "TX = '''id;carte;date_heure;montant;pays;commercant\nT01;4970 1012 3456 7890;2026-11-02 12:10;23,50;FR;Boulangerie\nT02;4970 1012 3456 7890;2026-11-03 19:45;54,20;FR;Supermarché\nT03;4970 1012 3456 7890;2026-11-05 08:30;12,00;FR;Café\nT04;4970 1012 3456 7890;2026-11-07 13:00;35,00;FR;Restaurant\nT05;4970 1012 3456 7890;2026-11-09 18:20;41,80;FR;Pharmacie\nT06;4970 1012 3456 7890;2026-11-10 03:12;899,00;US;Électronique\nT07;5132 0000 1111 2222;2026-11-10 14:00;60,00;FR;Librairie\nT08;5132 0000 1111 2222;2026-11-10 14:03;60,00;FR;Librairie\nT09;5132 0000 1111 2222;2026-11-10 14:05;60,00;FR;Librairie\nT10;5132 0000 1111 2222;2026-11-10 14:07;60,00;FR;Librairie\n'''\nfrom datetime import datetime\nTS = charger_transactions(TX)",
              "expect": "['rafale de paiements']"
            },
            {
              "call": "raisons_suspectes(TS[4], TS[:4])",
              "setup": "TX = '''id;carte;date_heure;montant;pays;commercant\nT01;4970 1012 3456 7890;2026-11-02 12:10;23,50;FR;Boulangerie\nT02;4970 1012 3456 7890;2026-11-03 19:45;54,20;FR;Supermarché\nT03;4970 1012 3456 7890;2026-11-05 08:30;12,00;FR;Café\nT04;4970 1012 3456 7890;2026-11-07 13:00;35,00;FR;Restaurant\nT05;4970 1012 3456 7890;2026-11-09 18:20;41,80;FR;Pharmacie\nT06;4970 1012 3456 7890;2026-11-10 03:12;899,00;US;Électronique\nT07;5132 0000 1111 2222;2026-11-10 14:00;60,00;FR;Librairie\nT08;5132 0000 1111 2222;2026-11-10 14:03;60,00;FR;Librairie\nT09;5132 0000 1111 2222;2026-11-10 14:05;60,00;FR;Librairie\nT10;5132 0000 1111 2222;2026-11-10 14:07;60,00;FR;Librairie\n'''\nfrom datetime import datetime\nTS = charger_transactions(TX)",
              "expect": "[]"
            },
            {
              "call": "raisons_suspectes(TS[8], TS[6:8])",
              "setup": "TX = '''id;carte;date_heure;montant;pays;commercant\nT01;4970 1012 3456 7890;2026-11-02 12:10;23,50;FR;Boulangerie\nT02;4970 1012 3456 7890;2026-11-03 19:45;54,20;FR;Supermarché\nT03;4970 1012 3456 7890;2026-11-05 08:30;12,00;FR;Café\nT04;4970 1012 3456 7890;2026-11-07 13:00;35,00;FR;Restaurant\nT05;4970 1012 3456 7890;2026-11-09 18:20;41,80;FR;Pharmacie\nT06;4970 1012 3456 7890;2026-11-10 03:12;899,00;US;Électronique\nT07;5132 0000 1111 2222;2026-11-10 14:00;60,00;FR;Librairie\nT08;5132 0000 1111 2222;2026-11-10 14:03;60,00;FR;Librairie\nT09;5132 0000 1111 2222;2026-11-10 14:05;60,00;FR;Librairie\nT10;5132 0000 1111 2222;2026-11-10 14:07;60,00;FR;Librairie\n'''\nfrom datetime import datetime\nTS = charger_transactions(TX)",
              "expect": "[]"
            },
            {
              "call": "raisons_suspectes(dict(TS[0], quand=datetime(2026, 11, 2, 4, 59)), [])",
              "setup": "TX = '''id;carte;date_heure;montant;pays;commercant\nT01;4970 1012 3456 7890;2026-11-02 12:10;23,50;FR;Boulangerie\nT02;4970 1012 3456 7890;2026-11-03 19:45;54,20;FR;Supermarché\nT03;4970 1012 3456 7890;2026-11-05 08:30;12,00;FR;Café\nT04;4970 1012 3456 7890;2026-11-07 13:00;35,00;FR;Restaurant\nT05;4970 1012 3456 7890;2026-11-09 18:20;41,80;FR;Pharmacie\nT06;4970 1012 3456 7890;2026-11-10 03:12;899,00;US;Électronique\nT07;5132 0000 1111 2222;2026-11-10 14:00;60,00;FR;Librairie\nT08;5132 0000 1111 2222;2026-11-10 14:03;60,00;FR;Librairie\nT09;5132 0000 1111 2222;2026-11-10 14:05;60,00;FR;Librairie\nT10;5132 0000 1111 2222;2026-11-10 14:07;60,00;FR;Librairie\n'''\nfrom datetime import datetime\nTS = charger_transactions(TX)",
              "expect": "['heure nocturne']"
            }
          ]
        }
      },
      {
        "id": "s25-c3",
        "type": "projet",
        "title": "Projet 9 · Le modèle statistique",
        "prompt": "Écris :\n- `score_z(valeurs, x)` : `(x - moyenne) / écart-type` (écart-type de population, `statistics.pstdev`), arrondi à 2 ; 0.0 s'il y a moins de 2 valeurs ou si l'écart-type est nul ;\n- `anomalies(transactions, seuil=3.0, minimum=5)` : parcourt les transactions **dans l'ordre** et, pour chaque carte qui a déjà au moins `minimum` transactions passées, signale celles dont le score z (calculé sur les montants **passés** de cette carte) atteint le seuil. Renvoie la liste des tuples `(id, score)`.",
        "starter": "import csv\nimport io\nfrom datetime import datetime\n\n\ndef charger_transactions(texte_csv):\n    \"\"\"Lit le CSV de la banque (id;carte;date_heure;montant;pays;commercant) en transactions typées.\"\"\"\n    transactions = []\n    for numero, ligne in enumerate(csv.DictReader(io.StringIO(texte_csv), delimiter=\";\"), start=2):\n        try:\n            transactions.append({\n                \"id\": ligne[\"id\"],\n                \"carte\": ligne[\"carte\"],\n                \"quand\": datetime.strptime(ligne[\"date_heure\"], \"%Y-%m-%d %H:%M\"),\n                \"montant\": float(ligne[\"montant\"].replace(\",\", \".\")),\n                \"pays\": ligne[\"pays\"].upper(),\n                \"commercant\": ligne[\"commercant\"].strip(),\n            })\n        except (ValueError, KeyError, AttributeError):\n            raise ValueError(f\"Ligne {numero} invalide\")\n    transactions.sort(key=lambda t: t[\"quand\"])\n    return transactions\n\n\ndef masquer_carte(numero):\n    \"\"\"Ne montre que les 4 derniers chiffres : **** **** **** 1234.\"\"\"\n    chiffres = numero.replace(\" \", \"\")\n    return \"**** **** **** \" + chiffres[-4:]\n\n\n",
        "hints": [
          "Un dictionnaire `passe = {carte: [montants...]}` grandit au fil de la boucle.",
          "Calcule le score **avant** d'ajouter le montant courant à l'historique de la carte.",
          "`passe.setdefault(t[\"carte\"], [])` crée la liste la première fois."
        ],
        "solution": "import csv\nimport io\nfrom datetime import datetime\n\n\ndef charger_transactions(texte_csv):\n    \"\"\"Lit le CSV de la banque (id;carte;date_heure;montant;pays;commercant) en transactions typées.\"\"\"\n    transactions = []\n    for numero, ligne in enumerate(csv.DictReader(io.StringIO(texte_csv), delimiter=\";\"), start=2):\n        try:\n            transactions.append({\n                \"id\": ligne[\"id\"],\n                \"carte\": ligne[\"carte\"],\n                \"quand\": datetime.strptime(ligne[\"date_heure\"], \"%Y-%m-%d %H:%M\"),\n                \"montant\": float(ligne[\"montant\"].replace(\",\", \".\")),\n                \"pays\": ligne[\"pays\"].upper(),\n                \"commercant\": ligne[\"commercant\"].strip(),\n            })\n        except (ValueError, KeyError, AttributeError):\n            raise ValueError(f\"Ligne {numero} invalide\")\n    transactions.sort(key=lambda t: t[\"quand\"])\n    return transactions\n\n\ndef masquer_carte(numero):\n    \"\"\"Ne montre que les 4 derniers chiffres : **** **** **** 1234.\"\"\"\n    chiffres = numero.replace(\" \", \"\")\n    return \"**** **** **** \" + chiffres[-4:]\n\n\nfrom statistics import mean, pstdev\n\n\ndef score_z(valeurs, x):\n    \"\"\"De combien d'écarts-types x s'éloigne de la moyenne des valeurs (0 si l'écart-type est nul).\"\"\"\n    if len(valeurs) < 2:\n        return 0.0\n    ecart = pstdev(valeurs)\n    if ecart == 0:\n        return 0.0\n    return round((x - mean(valeurs)) / ecart, 2)\n\n\ndef anomalies(transactions, seuil=3.0, minimum=5):\n    \"\"\"Pour chaque carte ayant au moins `minimum` transactions passées, les transactions dont le score z dépasse le seuil.\"\"\"\n    passe = {}\n    resultat = []\n    for t in transactions:\n        montants = passe.setdefault(t[\"carte\"], [])\n        if len(montants) >= minimum:\n            z = score_z(montants, t[\"montant\"])\n            if z >= seuil:\n                resultat.append((t[\"id\"], z))\n        montants.append(t[\"montant\"])\n    return resultat\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "[score_z([10, 20, 30], 30), score_z([5], 100), score_z([4, 4, 4], 9)]",
              "expect": "[1.22, 0.0, 0.0]"
            },
            {
              "call": "anomalies(TS)",
              "setup": "TX = '''id;carte;date_heure;montant;pays;commercant\nT01;4970 1012 3456 7890;2026-11-02 12:10;23,50;FR;Boulangerie\nT02;4970 1012 3456 7890;2026-11-03 19:45;54,20;FR;Supermarché\nT03;4970 1012 3456 7890;2026-11-05 08:30;12,00;FR;Café\nT04;4970 1012 3456 7890;2026-11-07 13:00;35,00;FR;Restaurant\nT05;4970 1012 3456 7890;2026-11-09 18:20;41,80;FR;Pharmacie\nT06;4970 1012 3456 7890;2026-11-10 03:12;899,00;US;Électronique\nT07;5132 0000 1111 2222;2026-11-10 14:00;60,00;FR;Librairie\nT08;5132 0000 1111 2222;2026-11-10 14:03;60,00;FR;Librairie\nT09;5132 0000 1111 2222;2026-11-10 14:05;60,00;FR;Librairie\nT10;5132 0000 1111 2222;2026-11-10 14:07;60,00;FR;Librairie\n'''\nfrom datetime import datetime\nTS = charger_transactions(TX)",
              "expect": "[('T06', 59.41)]"
            },
            {
              "call": "anomalies(TS, minimum=6)",
              "setup": "TX = '''id;carte;date_heure;montant;pays;commercant\nT01;4970 1012 3456 7890;2026-11-02 12:10;23,50;FR;Boulangerie\nT02;4970 1012 3456 7890;2026-11-03 19:45;54,20;FR;Supermarché\nT03;4970 1012 3456 7890;2026-11-05 08:30;12,00;FR;Café\nT04;4970 1012 3456 7890;2026-11-07 13:00;35,00;FR;Restaurant\nT05;4970 1012 3456 7890;2026-11-09 18:20;41,80;FR;Pharmacie\nT06;4970 1012 3456 7890;2026-11-10 03:12;899,00;US;Électronique\nT07;5132 0000 1111 2222;2026-11-10 14:00;60,00;FR;Librairie\nT08;5132 0000 1111 2222;2026-11-10 14:03;60,00;FR;Librairie\nT09;5132 0000 1111 2222;2026-11-10 14:05;60,00;FR;Librairie\nT10;5132 0000 1111 2222;2026-11-10 14:07;60,00;FR;Librairie\n'''\nfrom datetime import datetime\nTS = charger_transactions(TX)",
              "expect": "[]"
            },
            {
              "call": "anomalies(TS[:5])",
              "setup": "TX = '''id;carte;date_heure;montant;pays;commercant\nT01;4970 1012 3456 7890;2026-11-02 12:10;23,50;FR;Boulangerie\nT02;4970 1012 3456 7890;2026-11-03 19:45;54,20;FR;Supermarché\nT03;4970 1012 3456 7890;2026-11-05 08:30;12,00;FR;Café\nT04;4970 1012 3456 7890;2026-11-07 13:00;35,00;FR;Restaurant\nT05;4970 1012 3456 7890;2026-11-09 18:20;41,80;FR;Pharmacie\nT06;4970 1012 3456 7890;2026-11-10 03:12;899,00;US;Électronique\nT07;5132 0000 1111 2222;2026-11-10 14:00;60,00;FR;Librairie\nT08;5132 0000 1111 2222;2026-11-10 14:03;60,00;FR;Librairie\nT09;5132 0000 1111 2222;2026-11-10 14:05;60,00;FR;Librairie\nT10;5132 0000 1111 2222;2026-11-10 14:07;60,00;FR;Librairie\n'''\nfrom datetime import datetime\nTS = charger_transactions(TX)",
              "expect": "[]"
            }
          ]
        }
      },
      {
        "id": "s25-c4",
        "type": "projet",
        "title": "Projet 9 · Le rapport d'alertes",
        "prompt": "`charger_transactions`, `masquer_carte`, `raisons_suspectes` et `anomalies` sont fournies. Écris :\n- `analyser(transactions)` : pour chaque transaction (dans l'ordre), les raisons des règles (avec l'historique de sa carte), plus `\"anomalie statistique (z = 59.41)\"` si elle figure dans `anomalies`. Chaque transaction qui a au moins une raison donne une alerte `{\"id\", \"carte\" (masquée), \"montant\", \"raisons\", \"gravite\" (nombre de raisons)}`. Trie par gravité décroissante, puis montant décroissant, puis id ;\n- `rapport(alertes)` : `\"Aucune transaction suspecte.\"` ou un texte :\n```\n2 transaction(s) suspecte(s)\n- T06 | **** **** **** 7890 | 899.00 € | gravité ÉLEVÉE : montant inhabituel, pays inhabituel, heure nocturne, anomalie statistique (z = 59.41)\n- T10 | **** **** **** 2222 | 60.00 € | gravité modérée : rafale de paiements\n```\n(ÉLEVÉE à partir de 2 raisons).",
        "starter": "import csv\nimport io\nfrom datetime import datetime\n\n\ndef charger_transactions(texte_csv):\n    \"\"\"Lit le CSV de la banque (id;carte;date_heure;montant;pays;commercant) en transactions typées.\"\"\"\n    transactions = []\n    for numero, ligne in enumerate(csv.DictReader(io.StringIO(texte_csv), delimiter=\";\"), start=2):\n        try:\n            transactions.append({\n                \"id\": ligne[\"id\"],\n                \"carte\": ligne[\"carte\"],\n                \"quand\": datetime.strptime(ligne[\"date_heure\"], \"%Y-%m-%d %H:%M\"),\n                \"montant\": float(ligne[\"montant\"].replace(\",\", \".\")),\n                \"pays\": ligne[\"pays\"].upper(),\n                \"commercant\": ligne[\"commercant\"].strip(),\n            })\n        except (ValueError, KeyError, AttributeError):\n            raise ValueError(f\"Ligne {numero} invalide\")\n    transactions.sort(key=lambda t: t[\"quand\"])\n    return transactions\n\n\ndef masquer_carte(numero):\n    \"\"\"Ne montre que les 4 derniers chiffres : **** **** **** 1234.\"\"\"\n    chiffres = numero.replace(\" \", \"\")\n    return \"**** **** **** \" + chiffres[-4:]\n\n\nfrom datetime import timedelta\nfrom statistics import mean\n\n\ndef raisons_suspectes(transaction, historique):\n    \"\"\"Les règles métier : historique = transactions passées de la même carte (plus anciennes).\"\"\"\n    raisons = []\n    if historique:\n        moyenne = mean(t[\"montant\"] for t in historique)\n        if transaction[\"montant\"] > 3 * moyenne and transaction[\"montant\"] > 100:\n            raisons.append(\"montant inhabituel\")\n        pays = [t[\"pays\"] for t in historique]\n        habituel = max(sorted(set(pays)), key=pays.count)\n        if transaction[\"pays\"] != habituel:\n            raisons.append(\"pays inhabituel\")\n        recentes = [t for t in historique if transaction[\"quand\"] - t[\"quand\"] <= timedelta(minutes=10)]\n        if len(recentes) >= 3:\n            raisons.append(\"rafale de paiements\")\n    if 1 <= transaction[\"quand\"].hour < 5:\n        raisons.append(\"heure nocturne\")\n    return raisons\n\n\nfrom statistics import mean, pstdev\n\n\ndef score_z(valeurs, x):\n    \"\"\"De combien d'écarts-types x s'éloigne de la moyenne des valeurs (0 si l'écart-type est nul).\"\"\"\n    if len(valeurs) < 2:\n        return 0.0\n    ecart = pstdev(valeurs)\n    if ecart == 0:\n        return 0.0\n    return round((x - mean(valeurs)) / ecart, 2)\n\n\ndef anomalies(transactions, seuil=3.0, minimum=5):\n    \"\"\"Pour chaque carte ayant au moins `minimum` transactions passées, les transactions dont le score z dépasse le seuil.\"\"\"\n    passe = {}\n    resultat = []\n    for t in transactions:\n        montants = passe.setdefault(t[\"carte\"], [])\n        if len(montants) >= minimum:\n            z = score_z(montants, t[\"montant\"])\n            if z >= seuil:\n                resultat.append((t[\"id\"], z))\n        montants.append(t[\"montant\"])\n    return resultat\n\n\n",
        "hints": [
          "Calcule `dict(anomalies(transactions))` une seule fois avant la boucle.",
          "Ajoute la transaction à l'historique de sa carte **après** l'avoir analysée.",
          "`\", \".join(a[\"raisons\"])` assemble les raisons."
        ],
        "solution": "from statistics import mean, pstdev\n\n\ndef score_z(valeurs, x):\n    \"\"\"De combien d'écarts-types x s'éloigne de la moyenne des valeurs (0 si l'écart-type est nul).\"\"\"\n    if len(valeurs) < 2:\n        return 0.0\n    ecart = pstdev(valeurs)\n    if ecart == 0:\n        return 0.0\n    return round((x - mean(valeurs)) / ecart, 2)\n\n\ndef anomalies(transactions, seuil=3.0, minimum=5):\n    \"\"\"Pour chaque carte ayant au moins `minimum` transactions passées, les transactions dont le score z dépasse le seuil.\"\"\"\n    passe = {}\n    resultat = []\n    for t in transactions:\n        montants = passe.setdefault(t[\"carte\"], [])\n        if len(montants) >= minimum:\n            z = score_z(montants, t[\"montant\"])\n            if z >= seuil:\n                resultat.append((t[\"id\"], z))\n        montants.append(t[\"montant\"])\n    return resultat\n\n\nfrom datetime import timedelta\nfrom statistics import mean\n\n\ndef raisons_suspectes(transaction, historique):\n    \"\"\"Les règles métier : historique = transactions passées de la même carte (plus anciennes).\"\"\"\n    raisons = []\n    if historique:\n        moyenne = mean(t[\"montant\"] for t in historique)\n        if transaction[\"montant\"] > 3 * moyenne and transaction[\"montant\"] > 100:\n            raisons.append(\"montant inhabituel\")\n        pays = [t[\"pays\"] for t in historique]\n        habituel = max(sorted(set(pays)), key=pays.count)\n        if transaction[\"pays\"] != habituel:\n            raisons.append(\"pays inhabituel\")\n        recentes = [t for t in historique if transaction[\"quand\"] - t[\"quand\"] <= timedelta(minutes=10)]\n        if len(recentes) >= 3:\n            raisons.append(\"rafale de paiements\")\n    if 1 <= transaction[\"quand\"].hour < 5:\n        raisons.append(\"heure nocturne\")\n    return raisons\n\n\nimport csv\nimport io\nfrom datetime import datetime\n\n\ndef charger_transactions(texte_csv):\n    \"\"\"Lit le CSV de la banque (id;carte;date_heure;montant;pays;commercant) en transactions typées.\"\"\"\n    transactions = []\n    for numero, ligne in enumerate(csv.DictReader(io.StringIO(texte_csv), delimiter=\";\"), start=2):\n        try:\n            transactions.append({\n                \"id\": ligne[\"id\"],\n                \"carte\": ligne[\"carte\"],\n                \"quand\": datetime.strptime(ligne[\"date_heure\"], \"%Y-%m-%d %H:%M\"),\n                \"montant\": float(ligne[\"montant\"].replace(\",\", \".\")),\n                \"pays\": ligne[\"pays\"].upper(),\n                \"commercant\": ligne[\"commercant\"].strip(),\n            })\n        except (ValueError, KeyError, AttributeError):\n            raise ValueError(f\"Ligne {numero} invalide\")\n    transactions.sort(key=lambda t: t[\"quand\"])\n    return transactions\n\n\ndef masquer_carte(numero):\n    \"\"\"Ne montre que les 4 derniers chiffres : **** **** **** 1234.\"\"\"\n    chiffres = numero.replace(\" \", \"\")\n    return \"**** **** **** \" + chiffres[-4:]\n\n\ndef analyser(transactions):\n    \"\"\"Applique les règles et le modèle statistique, et renvoie les alertes triées par gravité.\"\"\"\n    historique = {}\n    alertes = []\n    statistiques = dict(anomalies(transactions))\n    for t in transactions:\n        passe = historique.setdefault(t[\"carte\"], [])\n        raisons = raisons_suspectes(t, passe)\n        if t[\"id\"] in statistiques:\n            raisons.append(f\"anomalie statistique (z = {statistiques[t['id']]})\")\n        if raisons:\n            alertes.append({\"id\": t[\"id\"], \"carte\": masquer_carte(t[\"carte\"]), \"montant\": t[\"montant\"],\n                            \"raisons\": raisons, \"gravite\": len(raisons)})\n        passe.append(t)\n    alertes.sort(key=lambda a: (-a[\"gravite\"], -a[\"montant\"], a[\"id\"]))\n    return alertes\n\n\ndef rapport(alertes):\n    \"\"\"Le rapport texte remis à l'équipe antifraude.\"\"\"\n    if not alertes:\n        return \"Aucune transaction suspecte.\"\n    lignes = [f\"{len(alertes)} transaction(s) suspecte(s)\"]\n    for a in alertes:\n        niveau = \"ÉLEVÉE\" if a[\"gravite\"] >= 2 else \"modérée\"\n        lignes.append(f\"- {a['id']} | {a['carte']} | {a['montant']:.2f} € | gravité {niveau} : {', '.join(a['raisons'])}\")\n    return \"\\n\".join(lignes)\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "[(a['id'], a['gravite']) for a in analyser(TS)]",
              "setup": "TX = '''id;carte;date_heure;montant;pays;commercant\nT01;4970 1012 3456 7890;2026-11-02 12:10;23,50;FR;Boulangerie\nT02;4970 1012 3456 7890;2026-11-03 19:45;54,20;FR;Supermarché\nT03;4970 1012 3456 7890;2026-11-05 08:30;12,00;FR;Café\nT04;4970 1012 3456 7890;2026-11-07 13:00;35,00;FR;Restaurant\nT05;4970 1012 3456 7890;2026-11-09 18:20;41,80;FR;Pharmacie\nT06;4970 1012 3456 7890;2026-11-10 03:12;899,00;US;Électronique\nT07;5132 0000 1111 2222;2026-11-10 14:00;60,00;FR;Librairie\nT08;5132 0000 1111 2222;2026-11-10 14:03;60,00;FR;Librairie\nT09;5132 0000 1111 2222;2026-11-10 14:05;60,00;FR;Librairie\nT10;5132 0000 1111 2222;2026-11-10 14:07;60,00;FR;Librairie\n'''\nfrom datetime import datetime\nTS = charger_transactions(TX)",
              "expect": "[('T06', 4), ('T10', 1)]"
            },
            {
              "call": "analyser(TS)[0]['carte']",
              "setup": "TX = '''id;carte;date_heure;montant;pays;commercant\nT01;4970 1012 3456 7890;2026-11-02 12:10;23,50;FR;Boulangerie\nT02;4970 1012 3456 7890;2026-11-03 19:45;54,20;FR;Supermarché\nT03;4970 1012 3456 7890;2026-11-05 08:30;12,00;FR;Café\nT04;4970 1012 3456 7890;2026-11-07 13:00;35,00;FR;Restaurant\nT05;4970 1012 3456 7890;2026-11-09 18:20;41,80;FR;Pharmacie\nT06;4970 1012 3456 7890;2026-11-10 03:12;899,00;US;Électronique\nT07;5132 0000 1111 2222;2026-11-10 14:00;60,00;FR;Librairie\nT08;5132 0000 1111 2222;2026-11-10 14:03;60,00;FR;Librairie\nT09;5132 0000 1111 2222;2026-11-10 14:05;60,00;FR;Librairie\nT10;5132 0000 1111 2222;2026-11-10 14:07;60,00;FR;Librairie\n'''\nfrom datetime import datetime\nTS = charger_transactions(TX)",
              "expect": "'**** **** **** 7890'"
            },
            {
              "call": "rapport(analyser(TS))",
              "setup": "TX = '''id;carte;date_heure;montant;pays;commercant\nT01;4970 1012 3456 7890;2026-11-02 12:10;23,50;FR;Boulangerie\nT02;4970 1012 3456 7890;2026-11-03 19:45;54,20;FR;Supermarché\nT03;4970 1012 3456 7890;2026-11-05 08:30;12,00;FR;Café\nT04;4970 1012 3456 7890;2026-11-07 13:00;35,00;FR;Restaurant\nT05;4970 1012 3456 7890;2026-11-09 18:20;41,80;FR;Pharmacie\nT06;4970 1012 3456 7890;2026-11-10 03:12;899,00;US;Électronique\nT07;5132 0000 1111 2222;2026-11-10 14:00;60,00;FR;Librairie\nT08;5132 0000 1111 2222;2026-11-10 14:03;60,00;FR;Librairie\nT09;5132 0000 1111 2222;2026-11-10 14:05;60,00;FR;Librairie\nT10;5132 0000 1111 2222;2026-11-10 14:07;60,00;FR;Librairie\n'''\nfrom datetime import datetime\nTS = charger_transactions(TX)",
              "expect": "'2 transaction(s) suspecte(s)\\n- T06 | **** **** **** 7890 | 899.00 € | gravité ÉLEVÉE : montant inhabituel, pays inhabituel, heure nocturne, anomalie statistique (z = 59.41)\\n- T10 | **** **** **** 2222 | 60.00 € | gravité modérée : rafale de paiements'"
            },
            {
              "call": "rapport(analyser(TS[:5]))",
              "setup": "TX = '''id;carte;date_heure;montant;pays;commercant\nT01;4970 1012 3456 7890;2026-11-02 12:10;23,50;FR;Boulangerie\nT02;4970 1012 3456 7890;2026-11-03 19:45;54,20;FR;Supermarché\nT03;4970 1012 3456 7890;2026-11-05 08:30;12,00;FR;Café\nT04;4970 1012 3456 7890;2026-11-07 13:00;35,00;FR;Restaurant\nT05;4970 1012 3456 7890;2026-11-09 18:20;41,80;FR;Pharmacie\nT06;4970 1012 3456 7890;2026-11-10 03:12;899,00;US;Électronique\nT07;5132 0000 1111 2222;2026-11-10 14:00;60,00;FR;Librairie\nT08;5132 0000 1111 2222;2026-11-10 14:03;60,00;FR;Librairie\nT09;5132 0000 1111 2222;2026-11-10 14:05;60,00;FR;Librairie\nT10;5132 0000 1111 2222;2026-11-10 14:07;60,00;FR;Librairie\n'''\nfrom datetime import datetime\nTS = charger_transactions(TX)",
              "expect": "'Aucune transaction suspecte.'"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "s26",
    "phase": 4,
    "label": "Section 25",
    "book": "Projet 10",
    "title": "Projet 10 : Surveillance de sites web",
    "goal": "Construire un outil de surveillance qui vérifie des sites, mesure leur disponibilité et leurs performances, détecte les pannes et envoie des alertes.",
    "lesson": {
      "points": [
        "**Mise en situation** : Une agence web héberge les sites de 40 clients : boutiques, restaurants, cabinets. Un vendredi soir, le site d'un client tombe en panne ; personne ne s'en aperçoit avant le lundi, quand le client appelle, furieux d'avoir perdu tout un week-end de commandes. Les professionnels utilisent des outils de surveillance qui vérifient les sites toutes les minutes et préviennent immédiatement. Ton programme est cet outil : il vérifie, mesure, détecte les pannes et envoie des alertes.",
        "**Les mots à connaître** : **Disponibilité (uptime)** : le pourcentage du temps où un site répond correctement. · **Code HTTP** : la réponse du serveur : 200 tout va bien, 404 page introuvable, 500 erreur du serveur. · **Temps de réponse** : le temps entre la demande et la réponse, en millisecondes. · **95e centile (p95)** : 95 % des réponses sont plus rapides que cette valeur : il montre les lenteurs que la moyenne cache. · **Incident** : une panne confirmée par plusieurs échecs consécutifs, pour éviter les fausses alertes.",
        "**Vérifier un site** : `requests.get(url, timeout=10)` donne le code HTTP et `response.elapsed` la durée. Une exception (`requests.RequestException`) signifie que le site ne répond pas du tout.",
        "**Séparer la mesure de la logique** : la fonction qui interroge le réseau est **injectée** dans le moniteur. Les tests utilisent une fausse fonction qui renvoie des réponses prévues : aucun réseau, des tests rapides et fiables.",
        "**Éviter les fausses alertes** : un seul échec peut venir d'un problème passager. On déclare une panne après 3 échecs consécutifs, et on prévient aussi quand le site revient.",
        "**Mesurer ce qui compte** : la moyenne cache les lenteurs ; les équipes suivent le 95e centile et la disponibilité sur 30 jours (99,9 % = moins de 45 minutes de panne par mois).",
        "**En production** : une tâche planifiée (cron, GitHub Actions planifiée ou un petit serveur) lance la vérification chaque minute ; les alertes partent par e-mail, SMS ou Discord grâce au service de notifications du chapitre 12."
      ],
      "example": "import time\nimport requests\n\ndebut = time.perf_counter()\ntry:\n    r = requests.get(\"https://example.com\", timeout=10)\n    print(r.status_code, round((time.perf_counter() - debut) * 1000), \"ms\")\nexcept requests.RequestException:\n    print(\"hors ligne\")"
    },
    "vscode": {
      "todo": "Crée le dépôt surveillance-sites avec src/surveillance/ (etat.py, mesures.py, incidents.py, moniteur.py, cli.py), tests/ et un fichier sites.txt. Code et vérifie ici chaque brique, puis branche la vraie fonction `requests` et une notification (e-mail ou Discord) et planifie la vérification.",
      "git": "git switch -c moniteur\ngit add src tests\ngit commit -m \"feat: moniteur avec alertes de panne et de rétablissement\"\ngit push -u origin moniteur"
    },
    "challenges": [
      {
        "id": "s26-c1",
        "type": "projet",
        "title": "Projet 10 · L'état d'un site",
        "prompt": "**Mise en situation**\nUne agence web héberge les sites de 40 clients : boutiques, restaurants, cabinets. Un vendredi soir, le site d'un client tombe en panne ; personne ne s'en aperçoit avant le lundi, quand le client appelle, furieux d'avoir perdu tout un week-end de commandes. Les professionnels utilisent des outils de surveillance qui vérifient les sites toutes les minutes et préviennent immédiatement. Ton programme est cet outil : il vérifie, mesure, détecte les pannes et envoie des alertes.\n\n**Les mots à connaître**\n- **Disponibilité (uptime)** : le pourcentage du temps où un site répond correctement.\n- **Code HTTP** : la réponse du serveur : 200 tout va bien, 404 page introuvable, 500 erreur du serveur.\n- **Temps de réponse** : le temps entre la demande et la réponse, en millisecondes.\n- **95e centile (p95)** : 95 % des réponses sont plus rapides que cette valeur : il montre les lenteurs que la moyenne cache.\n- **Incident** : une panne confirmée par plusieurs échecs consécutifs, pour éviter les fausses alertes.\n\n**Ce que ton programme doit faire**\nÉcris :\n- `etat(code, duree_ms, seuil_lent=1000)` : `\"hors ligne\"` si `code` vaut `None`, `\"erreur serveur\"` pour un code ≥ 500, `\"erreur client\"` pour un code ≥ 400, `\"lent\"` si la durée dépasse le seuil, sinon `\"en ligne\"` ;\n- `est_disponible(code)` : `True` si le site a répondu avec un code inférieur à 500.",
        "starter": "\n",
        "hints": [
          "Teste d'abord `code is None`, puis les codes du plus grand au plus petit.",
          "Une erreur 404 (page introuvable) vient souvent d'un mauvais lien, pas d'une panne : le site reste disponible."
        ],
        "solution": "def etat(code, duree_ms, seuil_lent=1000):\n    \"\"\"L'état d'un site à partir d'une vérification : code HTTP (None = pas de réponse) et temps de réponse.\"\"\"\n    if code is None:\n        return \"hors ligne\"\n    if code >= 500:\n        return \"erreur serveur\"\n    if code >= 400:\n        return \"erreur client\"\n    if duree_ms > seuil_lent:\n        return \"lent\"\n    return \"en ligne\"\n\n\ndef est_disponible(code):\n    \"\"\"Un site est considéré disponible s'il répond avec un code inférieur à 500.\"\"\"\n    return code is not None and code < 500\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "[etat(None, 0), etat(503, 100), etat(404, 100), etat(200, 1500), etat(200, 120), etat(301, 80)]",
              "expect": "['hors ligne', 'erreur serveur', 'erreur client', 'lent', 'en ligne', 'en ligne']"
            },
            {
              "call": "etat(200, 700, seuil_lent=500)",
              "expect": "'lent'"
            },
            {
              "call": "[est_disponible(None), est_disponible(500), est_disponible(404), est_disponible(200)]",
              "expect": "[False, False, True, True]"
            }
          ]
        }
      },
      {
        "id": "s26-c2",
        "type": "projet",
        "title": "Projet 10 · Disponibilité et temps de réponse",
        "prompt": "Un historique est une liste de tuples `(instant, code, duree_ms)`. `est_disponible` est fournie. Écris :\n- `disponibilite(historique)` : le pourcentage de vérifications disponibles, arrondi à 2 (100.0 si l'historique est vide) ;\n- `percentile(valeurs, p)` : méthode du rang le plus proche : on trie, le rang vaut `ceil(p / 100 × n)` (au moins 1), on renvoie la valeur à ce rang. `ValueError` si la liste est vide ;\n- `temps_de_reponse(historique)` : `{\"moyenne\", \"p95\"}` calculés sur les vérifications disponibles (moyenne arrondie à l'entier), ou `None` pour les deux s'il n'y en a aucune.",
        "starter": "def etat(code, duree_ms, seuil_lent=1000):\n    \"\"\"L'état d'un site à partir d'une vérification : code HTTP (None = pas de réponse) et temps de réponse.\"\"\"\n    if code is None:\n        return \"hors ligne\"\n    if code >= 500:\n        return \"erreur serveur\"\n    if code >= 400:\n        return \"erreur client\"\n    if duree_ms > seuil_lent:\n        return \"lent\"\n    return \"en ligne\"\n\n\ndef est_disponible(code):\n    \"\"\"Un site est considéré disponible s'il répond avec un code inférieur à 500.\"\"\"\n    return code is not None and code < 500\n\n\n",
        "hints": [
          "`math.ceil` arrondit au-dessus.",
          "Le rang commence à 1 : la valeur est `tri[rang - 1]`.",
          "Filtre d'abord : `[d for _, code, d in historique if est_disponible(code)]`."
        ],
        "solution": "def etat(code, duree_ms, seuil_lent=1000):\n    \"\"\"L'état d'un site à partir d'une vérification : code HTTP (None = pas de réponse) et temps de réponse.\"\"\"\n    if code is None:\n        return \"hors ligne\"\n    if code >= 500:\n        return \"erreur serveur\"\n    if code >= 400:\n        return \"erreur client\"\n    if duree_ms > seuil_lent:\n        return \"lent\"\n    return \"en ligne\"\n\n\ndef est_disponible(code):\n    \"\"\"Un site est considéré disponible s'il répond avec un code inférieur à 500.\"\"\"\n    return code is not None and code < 500\n\n\nimport math\n\n\ndef disponibilite(historique):\n    \"\"\"Pourcentage de vérifications réussies, arrondi à 2 décimales (100.0 sans historique).\"\"\"\n    if not historique:\n        return 100.0\n    ok = sum(1 for _, code, _ in historique if est_disponible(code))\n    return round(ok / len(historique) * 100, 2)\n\n\ndef percentile(valeurs, p):\n    \"\"\"Le p-ième centile par la méthode du rang le plus proche.\"\"\"\n    if not valeurs:\n        raise ValueError(\"Aucune valeur.\")\n    tri = sorted(valeurs)\n    rang = max(1, math.ceil(p / 100 * len(tri)))\n    return tri[rang - 1]\n\n\ndef temps_de_reponse(historique):\n    \"\"\"Moyenne et 95e centile des temps de réponse des vérifications réussies.\"\"\"\n    durees = [d for _, code, d in historique if est_disponible(code)]\n    if not durees:\n        return {\"moyenne\": None, \"p95\": None}\n    return {\"moyenne\": round(sum(durees) / len(durees)), \"p95\": percentile(durees, 95)}\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "disponibilite(H)",
              "setup": "H = [('10:00', 200, 120), ('10:01', 200, 180), ('10:02', None, 0), ('10:03', 503, 90), ('10:04', None, 0), ('10:05', 200, 140), ('10:06', 500, 50), ('10:07', 200, 900)]",
              "expect": "50.0"
            },
            {
              "call": "[disponibilite([]), percentile([5, 1, 4, 2, 3], 95), percentile([5, 1, 4, 2, 3], 50), percentile([7], 1)]",
              "expect": "[100.0, 5, 3, 7]"
            },
            {
              "call": "percentile([], 95)",
              "raises": "ValueError"
            },
            {
              "call": "temps_de_reponse(H)",
              "setup": "H = [('10:00', 200, 120), ('10:01', 200, 180), ('10:02', None, 0), ('10:03', 503, 90), ('10:04', None, 0), ('10:05', 200, 140), ('10:06', 500, 50), ('10:07', 200, 900)]",
              "expect": "{'moyenne': 335, 'p95': 900}"
            },
            {
              "call": "temps_de_reponse([('10:00', None, 0)])",
              "expect": "{'moyenne': None, 'p95': None}"
            }
          ]
        }
      },
      {
        "id": "s26-c3",
        "type": "projet",
        "title": "Projet 10 · Détecter les incidents",
        "prompt": "`est_disponible` est fournie. Écris `incidents(historique, echecs_min=3)` : une panne commence au premier échec et se termine à la première vérification réussie qui suit. Seules les suites d'au moins `echecs_min` échecs consécutifs comptent. Renvoie la liste des tuples `(debut, fin, nombre_d_echecs)` ; `fin` vaut `None` si la panne dure encore à la fin de l'historique.",
        "starter": "def etat(code, duree_ms, seuil_lent=1000):\n    \"\"\"L'état d'un site à partir d'une vérification : code HTTP (None = pas de réponse) et temps de réponse.\"\"\"\n    if code is None:\n        return \"hors ligne\"\n    if code >= 500:\n        return \"erreur serveur\"\n    if code >= 400:\n        return \"erreur client\"\n    if duree_ms > seuil_lent:\n        return \"lent\"\n    return \"en ligne\"\n\n\ndef est_disponible(code):\n    \"\"\"Un site est considéré disponible s'il répond avec un code inférieur à 500.\"\"\"\n    return code is not None and code < 500\n\n\n",
        "hints": [
          "Garde trois variables pendant la boucle : `debut`, `nombre` (échecs consécutifs en cours).",
          "Quand une vérification réussit : si `nombre >= echecs_min`, enregistre l'incident, puis remets `nombre` à 0.",
          "Après la boucle, n'oublie pas la panne éventuellement en cours."
        ],
        "solution": "def etat(code, duree_ms, seuil_lent=1000):\n    \"\"\"L'état d'un site à partir d'une vérification : code HTTP (None = pas de réponse) et temps de réponse.\"\"\"\n    if code is None:\n        return \"hors ligne\"\n    if code >= 500:\n        return \"erreur serveur\"\n    if code >= 400:\n        return \"erreur client\"\n    if duree_ms > seuil_lent:\n        return \"lent\"\n    return \"en ligne\"\n\n\ndef est_disponible(code):\n    \"\"\"Un site est considéré disponible s'il répond avec un code inférieur à 500.\"\"\"\n    return code is not None and code < 500\n\n\ndef incidents(historique, echecs_min=3):\n    \"\"\"Les pannes : au moins `echecs_min` échecs consécutifs. Renvoie des tuples (début, fin, nombre d'échecs) ;\n    fin vaut None si la panne est toujours en cours.\"\"\"\n    resultat = []\n    debut, nombre, dernier = None, 0, None\n    for instant, code, _ in historique:\n        if est_disponible(code):\n            if nombre >= echecs_min:\n                resultat.append((debut, instant, nombre))\n            debut, nombre = None, 0\n        else:\n            if nombre == 0:\n                debut = instant\n            nombre += 1\n        dernier = instant\n    if nombre >= echecs_min:\n        resultat.append((debut, None, nombre))\n    return resultat\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "incidents(H)",
              "setup": "H = [('10:00', 200, 120), ('10:01', 200, 180), ('10:02', None, 0), ('10:03', 503, 90), ('10:04', None, 0), ('10:05', 200, 140), ('10:06', 500, 50), ('10:07', 200, 900)]",
              "expect": "[('10:02', '10:05', 3)]"
            },
            {
              "call": "incidents(H, echecs_min=1)",
              "setup": "H = [('10:00', 200, 120), ('10:01', 200, 180), ('10:02', None, 0), ('10:03', 503, 90), ('10:04', None, 0), ('10:05', 200, 140), ('10:06', 500, 50), ('10:07', 200, 900)]",
              "expect": "[('10:02', '10:05', 3), ('10:06', '10:07', 1)]"
            },
            {
              "call": "incidents(H + [('10:08', None, 0)] * 3)",
              "setup": "H = [('10:00', 200, 120), ('10:01', 200, 180), ('10:02', None, 0), ('10:03', 503, 90), ('10:04', None, 0), ('10:05', 200, 140), ('10:06', 500, 50), ('10:07', 200, 900)]",
              "expect": "[('10:02', '10:05', 3), ('10:08', None, 3)]"
            },
            {
              "call": "incidents([])",
              "expect": "[]"
            }
          ]
        }
      },
      {
        "id": "s26-c4",
        "type": "projet",
        "title": "Projet 10 · Le moniteur et ses alertes",
        "prompt": "`etat`, `est_disponible` et `disponibilite` sont fournies. Écris la classe **`Moniteur(verifier, notifier, echecs_min=3)`** : `verifier(url)` renvoie `(code, duree_ms)` et `notifier(message)` envoie une alerte (les deux sont **injectés**). Attributs `historiques` (`url → liste`) et `en_panne` (ensemble).\n- `tour(urls, instant)` : vérifie chaque site et ajoute `(instant, code, duree)` à son historique. Si les `echecs_min` dernières vérifications ont toutes échoué et que le site n'est pas déjà en panne : il passe en panne et on notifie `\"ALERTE : a.fr est en panne depuis 10:01\"` (instant du premier de ces échecs). Si le site répond et qu'il était en panne : `\"RÉTABLI : a.fr répond à nouveau (10:04)\"`. Une seule alerte par panne ;\n- `resume()` : une ligne par site (ordre alphabétique) : `\"a.fr : en ligne · disponibilité 40.00 %\"` (état de la dernière vérification).",
        "starter": "def etat(code, duree_ms, seuil_lent=1000):\n    \"\"\"L'état d'un site à partir d'une vérification : code HTTP (None = pas de réponse) et temps de réponse.\"\"\"\n    if code is None:\n        return \"hors ligne\"\n    if code >= 500:\n        return \"erreur serveur\"\n    if code >= 400:\n        return \"erreur client\"\n    if duree_ms > seuil_lent:\n        return \"lent\"\n    return \"en ligne\"\n\n\ndef est_disponible(code):\n    \"\"\"Un site est considéré disponible s'il répond avec un code inférieur à 500.\"\"\"\n    return code is not None and code < 500\n\n\nimport math\n\n\ndef disponibilite(historique):\n    \"\"\"Pourcentage de vérifications réussies, arrondi à 2 décimales (100.0 sans historique).\"\"\"\n    if not historique:\n        return 100.0\n    ok = sum(1 for _, code, _ in historique if est_disponible(code))\n    return round(ok / len(historique) * 100, 2)\n\n\ndef percentile(valeurs, p):\n    \"\"\"Le p-ième centile par la méthode du rang le plus proche.\"\"\"\n    if not valeurs:\n        raise ValueError(\"Aucune valeur.\")\n    tri = sorted(valeurs)\n    rang = max(1, math.ceil(p / 100 * len(tri)))\n    return tri[rang - 1]\n\n\ndef temps_de_reponse(historique):\n    \"\"\"Moyenne et 95e centile des temps de réponse des vérifications réussies.\"\"\"\n    durees = [d for _, code, d in historique if est_disponible(code)]\n    if not durees:\n        return {\"moyenne\": None, \"p95\": None}\n    return {\"moyenne\": round(sum(durees) / len(durees)), \"p95\": percentile(durees, 95)}\n\n\n",
        "hints": [
          "`h[-self.echecs_min:]` donne les dernières vérifications.",
          "`not any(est_disponible(c) for _, c, _ in derniers)` : toutes ont échoué.",
          "Grâce à l'injection, le test fournit une fausse fonction `verifier` : pas besoin d'Internet."
        ],
        "solution": "import math\n\n\ndef disponibilite(historique):\n    \"\"\"Pourcentage de vérifications réussies, arrondi à 2 décimales (100.0 sans historique).\"\"\"\n    if not historique:\n        return 100.0\n    ok = sum(1 for _, code, _ in historique if est_disponible(code))\n    return round(ok / len(historique) * 100, 2)\n\n\ndef percentile(valeurs, p):\n    \"\"\"Le p-ième centile par la méthode du rang le plus proche.\"\"\"\n    if not valeurs:\n        raise ValueError(\"Aucune valeur.\")\n    tri = sorted(valeurs)\n    rang = max(1, math.ceil(p / 100 * len(tri)))\n    return tri[rang - 1]\n\n\ndef temps_de_reponse(historique):\n    \"\"\"Moyenne et 95e centile des temps de réponse des vérifications réussies.\"\"\"\n    durees = [d for _, code, d in historique if est_disponible(code)]\n    if not durees:\n        return {\"moyenne\": None, \"p95\": None}\n    return {\"moyenne\": round(sum(durees) / len(durees)), \"p95\": percentile(durees, 95)}\n\n\ndef etat(code, duree_ms, seuil_lent=1000):\n    \"\"\"L'état d'un site à partir d'une vérification : code HTTP (None = pas de réponse) et temps de réponse.\"\"\"\n    if code is None:\n        return \"hors ligne\"\n    if code >= 500:\n        return \"erreur serveur\"\n    if code >= 400:\n        return \"erreur client\"\n    if duree_ms > seuil_lent:\n        return \"lent\"\n    return \"en ligne\"\n\n\ndef est_disponible(code):\n    \"\"\"Un site est considéré disponible s'il répond avec un code inférieur à 500.\"\"\"\n    return code is not None and code < 500\n\n\nclass Moniteur:\n    \"\"\"Vérifie une liste de sites et prévient quand un site tombe ou revient.\"\"\"\n\n    def __init__(self, verifier, notifier, echecs_min=3):\n        self.verifier = verifier      # fonction(url) -> (code ou None, durée en ms)\n        self.notifier = notifier      # fonction(message)\n        self.echecs_min = echecs_min\n        self.historiques = {}\n        self.en_panne = set()\n\n    def tour(self, urls, instant):\n        for url in urls:\n            code, duree = self.verifier(url)\n            h = self.historiques.setdefault(url, [])\n            h.append((instant, code, duree))\n            derniers = h[-self.echecs_min:]\n            tombe = len(derniers) == self.echecs_min and not any(est_disponible(c) for _, c, _ in derniers)\n            if tombe and url not in self.en_panne:\n                self.en_panne.add(url)\n                self.notifier(f\"ALERTE : {url} est en panne depuis {derniers[0][0]}\")\n            elif est_disponible(code) and url in self.en_panne:\n                self.en_panne.discard(url)\n                self.notifier(f\"RÉTABLI : {url} répond à nouveau ({instant})\")\n\n    def resume(self):\n        lignes = []\n        for url in sorted(self.historiques):\n            h = self.historiques[url]\n            _, code, duree = h[-1]\n            lignes.append(f\"{url} : {etat(code, duree)} · disponibilité {disponibilite(h):.2f} %\")\n        return lignes\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "msgs",
              "setup": "rep = {'a.fr': [(200, 100), (None, 0), (None, 0), (None, 0), (200, 90)], 'b.fr': [(200, 50)] * 5}\nmsgs = []\nm = Moniteur(lambda u: rep[u].pop(0), msgs.append)\nfor i in range(5):\n    m.tour(['a.fr', 'b.fr'], '10:0%d' % i)",
              "expect": "['ALERTE : a.fr est en panne depuis 10:01', 'RÉTABLI : a.fr répond à nouveau (10:04)']"
            },
            {
              "call": "m.resume()",
              "setup": "rep = {'a.fr': [(200, 100), (None, 0), (None, 0), (None, 0), (200, 90)], 'b.fr': [(200, 50)] * 5}\nmsgs = []\nm = Moniteur(lambda u: rep[u].pop(0), msgs.append)\nfor i in range(5):\n    m.tour(['a.fr', 'b.fr'], '10:0%d' % i)",
              "expect": "['a.fr : en ligne · disponibilité 40.00 %', 'b.fr : en ligne · disponibilité 100.00 %']"
            },
            {
              "call": "[m.en_panne, len(m.historiques['a.fr'])]",
              "setup": "rep = {'a.fr': [(200, 100), (None, 0), (None, 0), (None, 0), (200, 90)], 'b.fr': [(200, 50)] * 5}\nmsgs = []\nm = Moniteur(lambda u: rep[u].pop(0), msgs.append)\nfor i in range(5):\n    m.tour(['a.fr', 'b.fr'], '10:0%d' % i)",
              "expect": "[set(), 5]"
            },
            {
              "call": "[msgs, m.en_panne]",
              "setup": "msgs = []\nm = Moniteur(lambda u: (None, 0), msgs.append)\nfor i in range(1, 6):\n    m.tour(['x.fr'], i)",
              "expect": "[['ALERTE : x.fr est en panne depuis 1'], {'x.fr'}]"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "s27",
    "phase": 4,
    "label": "Section 26",
    "book": "Projet 11",
    "title": "Projet 11 : Assistant qui répond à partir de documents",
    "goal": "Construire un assistant de questions-réponses qui retrouve les passages utiles dans vos documents et fait répondre un modèle de langage en citant ses sources.",
    "lesson": {
      "points": [
        "**Mise en situation** : Dans une entreprise de 300 salariés, le service des ressources humaines reçoit chaque jour les mêmes questions : combien de jours de télétravail, comment poser ses congés, que rembourse la mutuelle. Les réponses existent, mais elles sont noyées dans des PDF de 80 pages que personne ne lit. Un assistant IA classique invente parfois des réponses fausses, ce qui est inacceptable pour des règles internes. Ton assistant cherche d'abord les passages utiles dans les documents, puis demande à un modèle de langage de répondre uniquement à partir d'eux, en citant ses sources.",
        "**Les mots à connaître** : **RAG** : Retrieval-Augmented Generation : on retrouve (retrieval) les bons passages, puis on génère la réponse à partir d'eux. · **Morceau (chunk)** : un petit extrait de document : on cherche dans des morceaux plutôt que dans des PDF entiers. · **TF-IDF** : un poids pour chaque mot : fréquent dans le passage mais rare dans l'ensemble des documents = important. · **Similarité cosinus** : une mesure de 0 à 1 de la ressemblance entre deux textes transformés en vecteurs. · **Hallucination** : quand un modèle de langage invente une réponse plausible mais fausse.",
        "**Le principe du RAG** : 1) découper les documents en morceaux ; 2) transformer chaque morceau et la question en vecteurs ; 3) garder les morceaux les plus proches ; 4) envoyer au modèle une consigne stricte avec ces morceaux ; 5) vérifier les citations de la réponse.",
        "**Lire les PDF** : la bibliothèque `pypdf` extrait le texte page par page ; on garde le nom du fichier et le numéro de page comme **source** de chaque morceau.",
        "**Chercher sans IA** : TF-IDF et similarité cosinus suffisent pour une première version, et vous comprenez exactement ce qui se passe. Les vrais systèmes remplacent ensuite les vecteurs de mots par des *embeddings* calculés par un modèle.",
        "**Appeler le modèle** : avec le SDK officiel de votre fournisseur (par exemple `anthropic`), côté serveur ou en local. La clé d'API se met dans une variable d'environnement (`.env` + `.gitignore`), jamais dans le code.",
        "**Ne pas faire confiance aveuglément** : la consigne interdit d'inventer, et le programme vérifie que chaque citation `[n]` correspond à un vrai passage. Une citation inventée est rejetée."
      ],
      "example": "from pypdf import PdfReader\n\nlecteur = PdfReader(\"guide-rh.pdf\")\nfor numero, page in enumerate(lecteur.pages, start=1):\n    texte = page.extract_text() or \"\"\n    print(numero, texte[:80].replace(\"\\n\", \" \"))"
    },
    "vscode": {
      "todo": "Crée le dépôt assistant-documents avec src/assistant_documents/ (texte.py, index.py, recherche.py, prompt.py, cli.py), tests/ et un dossier documents/ avec deux ou trois PDF publics (règlement, guide). Code et vérifie ici chaque brique, puis branche l'appel au modèle de langage avec ta clé dans une variable d'environnement.",
      "git": "git switch -c recherche\ngit add src tests\ngit commit -m \"feat: recherche TF-IDF des passages pertinents\"\ngit push -u origin recherche"
    },
    "challenges": [
      {
        "id": "s27-c1",
        "type": "projet",
        "title": "Projet 11 · Découper les documents",
        "prompt": "**Mise en situation**\nDans une entreprise de 300 salariés, le service des ressources humaines reçoit chaque jour les mêmes questions : combien de jours de télétravail, comment poser ses congés, que rembourse la mutuelle. Les réponses existent, mais elles sont noyées dans des PDF de 80 pages que personne ne lit. Un assistant IA classique invente parfois des réponses fausses, ce qui est inacceptable pour des règles internes. Ton assistant cherche d'abord les passages utiles dans les documents, puis demande à un modèle de langage de répondre uniquement à partir d'eux, en citant ses sources.\n\n**Les mots à connaître**\n- **RAG** : Retrieval-Augmented Generation : on retrouve (retrieval) les bons passages, puis on génère la réponse à partir d'eux.\n- **Morceau (chunk)** : un petit extrait de document : on cherche dans des morceaux plutôt que dans des PDF entiers.\n- **TF-IDF** : un poids pour chaque mot : fréquent dans le passage mais rare dans l'ensemble des documents = important.\n- **Similarité cosinus** : une mesure de 0 à 1 de la ressemblance entre deux textes transformés en vecteurs.\n- **Hallucination** : quand un modèle de langage invente une réponse plausible mais fausse.\n\n**Ce que ton programme doit faire**\nLa constante `MOTS_VIDES` (un ensemble) est fournie. Écris :\n- `mots(texte)` : les mots en minuscules (lettres, accents compris, et chiffres, trouvés avec `re.findall(r\"[a-zà-ÿ0-9]+\", ...)`), sans les mots vides ;\n- `decouper(texte, taille=40, chevauchement=10)` : découpe le texte (sur les espaces) en morceaux d'au plus `taille` mots ; chaque morceau commence `taille - chevauchement` mots après le précédent, pour ne pas couper une idée en deux. Le dernier morceau s'arrête à la fin du texte. `ValueError` si le chevauchement est supérieur ou égal à la taille.",
        "starter": "import re\nMOTS_VIDES = {\"le\", \"la\", \"les\", \"un\", \"une\", \"des\", \"de\", \"du\", \"et\", \"ou\", \"en\", \"a\", \"à\", \"au\", \"aux\",\n              \"est\", \"sont\", \"que\", \"qui\", \"pour\", \"par\", \"sur\", \"dans\", \"il\", \"elle\", \"on\", \"ce\", \"se\", \"ne\", \"pas\"}\n\n\n",
        "hints": [
          "Avance avec `debut += taille - chevauchement` dans une boucle `while`.",
          "Arrête-toi dès qu'un morceau atteint la fin : `if debut + taille >= len(liste): break`.",
          "Les mots vides (le, la, de…) n'aident pas à trouver un passage : on les retire."
        ],
        "solution": "import re\n\nMOTS_VIDES = {\"le\", \"la\", \"les\", \"un\", \"une\", \"des\", \"de\", \"du\", \"et\", \"ou\", \"en\", \"a\", \"à\", \"au\", \"aux\",\n              \"est\", \"sont\", \"que\", \"qui\", \"pour\", \"par\", \"sur\", \"dans\", \"il\", \"elle\", \"on\", \"ce\", \"se\", \"ne\", \"pas\"}\n\n\ndef mots(texte):\n    \"\"\"Les mots utiles d'un texte, en minuscules, sans mots vides.\"\"\"\n    return [m for m in re.findall(r\"[a-zà-ÿ0-9]+\", texte.lower()) if m not in MOTS_VIDES]\n\n\ndef decouper(texte, taille=40, chevauchement=10):\n    \"\"\"Découpe un texte en morceaux d'au plus `taille` mots, chaque morceau reprenant les `chevauchement` derniers mots du précédent.\"\"\"\n    if chevauchement >= taille:\n        raise ValueError(\"Le chevauchement doit être plus petit que la taille.\")\n    liste = texte.split()\n    morceaux = []\n    debut = 0\n    while debut < len(liste):\n        morceaux.append(\" \".join(liste[debut:debut + taille]))\n        if debut + taille >= len(liste):\n            break\n        debut += taille - chevauchement\n    return morceaux\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "mots(\"Le télétravail est autorisé 2 jours par semaine.\")",
              "expect": "['télétravail', 'autorisé', '2', 'jours', 'semaine']"
            },
            {
              "call": "decouper(' '.join('m%d' % i for i in range(1, 26)), 10, 3)",
              "expect": "['m1 m2 m3 m4 m5 m6 m7 m8 m9 m10', 'm8 m9 m10 m11 m12 m13 m14 m15 m16 m17', 'm15 m16 m17 m18 m19 m20 m21 m22 m23 m24', 'm22 m23 m24 m25']"
            },
            {
              "call": "[decouper('a b c', 10, 2), decouper('', 5, 1)]",
              "expect": "[['a b c'], []]"
            },
            {
              "call": "decouper('a b c', 3, 3)",
              "raises": "ValueError"
            }
          ]
        }
      },
      {
        "id": "s27-c2",
        "type": "projet",
        "title": "Projet 11 · Transformer les textes en vecteurs",
        "prompt": "`mots` est fournie. Écris :\n- `idf(documents)` : un dictionnaire `mot → log(N / nombre de documents qui contiennent le mot) + 1` (`N` = nombre de documents ; un mot compte une fois par document) ;\n- `vecteur(texte, poids)` : un dictionnaire `mot → nombre d'apparitions × poids[mot]`, en ignorant les mots absents de `poids` ;\n- `cosinus(a, b)` : la similarité cosinus de deux vecteurs (somme des produits divisée par le produit des normes), 0.0 si l'un des deux est vide.",
        "starter": "import re\n\nMOTS_VIDES = {\"le\", \"la\", \"les\", \"un\", \"une\", \"des\", \"de\", \"du\", \"et\", \"ou\", \"en\", \"a\", \"à\", \"au\", \"aux\",\n              \"est\", \"sont\", \"que\", \"qui\", \"pour\", \"par\", \"sur\", \"dans\", \"il\", \"elle\", \"on\", \"ce\", \"se\", \"ne\", \"pas\"}\n\n\ndef mots(texte):\n    \"\"\"Les mots utiles d'un texte, en minuscules, sans mots vides.\"\"\"\n    return [m for m in re.findall(r\"[a-zà-ÿ0-9]+\", texte.lower()) if m not in MOTS_VIDES]\n\n\ndef decouper(texte, taille=40, chevauchement=10):\n    \"\"\"Découpe un texte en morceaux d'au plus `taille` mots, chaque morceau reprenant les `chevauchement` derniers mots du précédent.\"\"\"\n    if chevauchement >= taille:\n        raise ValueError(\"Le chevauchement doit être plus petit que la taille.\")\n    liste = texte.split()\n    morceaux = []\n    debut = 0\n    while debut < len(liste):\n        morceaux.append(\" \".join(liste[debut:debut + taille]))\n        if debut + taille >= len(liste):\n            break\n        debut += taille - chevauchement\n    return morceaux\n\n\n",
        "hints": [
          "`collections.Counter` compte les mots ; `presence.update(set(mots(doc)))` compte chaque mot une fois par document.",
          "La norme d'un vecteur : `math.sqrt(sum(v * v for v in a.values()))`.",
          "`b.get(m, 0)` : un mot absent de `b` compte pour 0."
        ],
        "solution": "import re\n\nMOTS_VIDES = {\"le\", \"la\", \"les\", \"un\", \"une\", \"des\", \"de\", \"du\", \"et\", \"ou\", \"en\", \"a\", \"à\", \"au\", \"aux\",\n              \"est\", \"sont\", \"que\", \"qui\", \"pour\", \"par\", \"sur\", \"dans\", \"il\", \"elle\", \"on\", \"ce\", \"se\", \"ne\", \"pas\"}\n\n\ndef mots(texte):\n    \"\"\"Les mots utiles d'un texte, en minuscules, sans mots vides.\"\"\"\n    return [m for m in re.findall(r\"[a-zà-ÿ0-9]+\", texte.lower()) if m not in MOTS_VIDES]\n\n\ndef decouper(texte, taille=40, chevauchement=10):\n    \"\"\"Découpe un texte en morceaux d'au plus `taille` mots, chaque morceau reprenant les `chevauchement` derniers mots du précédent.\"\"\"\n    if chevauchement >= taille:\n        raise ValueError(\"Le chevauchement doit être plus petit que la taille.\")\n    liste = texte.split()\n    morceaux = []\n    debut = 0\n    while debut < len(liste):\n        morceaux.append(\" \".join(liste[debut:debut + taille]))\n        if debut + taille >= len(liste):\n            break\n        debut += taille - chevauchement\n    return morceaux\n\n\nimport math\nfrom collections import Counter\n\n\ndef idf(documents):\n    \"\"\"Pour chaque mot : log(N / nombre de documents qui le contiennent) + 1.\"\"\"\n    n = len(documents)\n    presence = Counter()\n    for doc in documents:\n        presence.update(set(mots(doc)))\n    return {mot: math.log(n / nb) + 1 for mot, nb in presence.items()}\n\n\ndef vecteur(texte, poids):\n    \"\"\"Le vecteur TF-IDF d'un texte : fréquence du mot × son poids IDF (mots inconnus ignorés).\"\"\"\n    compte = Counter(m for m in mots(texte) if m in poids)\n    return {m: nb * poids[m] for m, nb in compte.items()}\n\n\ndef cosinus(a, b):\n    \"\"\"Similarité cosinus entre deux vecteurs creux (dictionnaires).\"\"\"\n    produit = sum(v * b.get(m, 0) for m, v in a.items())\n    na = math.sqrt(sum(v * v for v in a.values()))\n    nb = math.sqrt(sum(v * v for v in b.values()))\n    if na == 0 or nb == 0:\n        return 0.0\n    return produit / (na * nb)\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "[round(p['télétravail'], 3), round(p['deux'], 3)]",
              "setup": "D = [\"Le télétravail est autorisé deux jours par semaine après la période d'essai.\", \"Les congés payés se posent dans le logiciel RH au moins un mois à l'avance.\", \"La mutuelle prend en charge les lunettes une fois tous les deux ans.\", \"Les notes de frais sont remboursées avec le salaire du mois suivant.\"]\np = idf(D)",
              "expect": "[2.386, 1.693]"
            },
            {
              "call": "round(cosinus(vecteur('télétravail semaine', p), vecteur(D[0], p)), 3)",
              "setup": "D = [\"Le télétravail est autorisé deux jours par semaine après la période d'essai.\", \"Les congés payés se posent dans le logiciel RH au moins un mois à l'avance.\", \"La mutuelle prend en charge les lunettes une fois tous les deux ans.\", \"Les notes de frais sont remboursées avec le salaire du mois suivant.\"]\np = idf(D)",
              "expect": "0.485"
            },
            {
              "call": "vecteur('pizza pizza deux', {'deux': 2.0})",
              "expect": "{'deux': 2.0}"
            },
            {
              "call": "[cosinus({}, {'a': 1}), round(cosinus({'a': 1, 'b': 1}, {'a': 1, 'b': 1}), 6)]",
              "expect": "[0.0, 1.0]"
            }
          ]
        }
      },
      {
        "id": "s27-c3",
        "type": "projet",
        "title": "Projet 11 · Retrouver les passages pertinents",
        "prompt": "`mots`, `idf`, `vecteur` et `cosinus` sont fournies. Écris `rechercher(question, morceaux, k=3, seuil=0.05)` : calcule les poids IDF sur les morceaux, le vecteur de la question et celui de chaque morceau, puis renvoie les `k` meilleurs tuples `(indice, score arrondi à 3)` dont le score atteint le seuil, du plus pertinent au moins pertinent (à égalité, le plus petit indice).",
        "starter": "import re\n\nMOTS_VIDES = {\"le\", \"la\", \"les\", \"un\", \"une\", \"des\", \"de\", \"du\", \"et\", \"ou\", \"en\", \"a\", \"à\", \"au\", \"aux\",\n              \"est\", \"sont\", \"que\", \"qui\", \"pour\", \"par\", \"sur\", \"dans\", \"il\", \"elle\", \"on\", \"ce\", \"se\", \"ne\", \"pas\"}\n\n\ndef mots(texte):\n    \"\"\"Les mots utiles d'un texte, en minuscules, sans mots vides.\"\"\"\n    return [m for m in re.findall(r\"[a-zà-ÿ0-9]+\", texte.lower()) if m not in MOTS_VIDES]\n\n\ndef decouper(texte, taille=40, chevauchement=10):\n    \"\"\"Découpe un texte en morceaux d'au plus `taille` mots, chaque morceau reprenant les `chevauchement` derniers mots du précédent.\"\"\"\n    if chevauchement >= taille:\n        raise ValueError(\"Le chevauchement doit être plus petit que la taille.\")\n    liste = texte.split()\n    morceaux = []\n    debut = 0\n    while debut < len(liste):\n        morceaux.append(\" \".join(liste[debut:debut + taille]))\n        if debut + taille >= len(liste):\n            break\n        debut += taille - chevauchement\n    return morceaux\n\n\nimport math\nfrom collections import Counter\n\n\ndef idf(documents):\n    \"\"\"Pour chaque mot : log(N / nombre de documents qui le contiennent) + 1.\"\"\"\n    n = len(documents)\n    presence = Counter()\n    for doc in documents:\n        presence.update(set(mots(doc)))\n    return {mot: math.log(n / nb) + 1 for mot, nb in presence.items()}\n\n\ndef vecteur(texte, poids):\n    \"\"\"Le vecteur TF-IDF d'un texte : fréquence du mot × son poids IDF (mots inconnus ignorés).\"\"\"\n    compte = Counter(m for m in mots(texte) if m in poids)\n    return {m: nb * poids[m] for m, nb in compte.items()}\n\n\ndef cosinus(a, b):\n    \"\"\"Similarité cosinus entre deux vecteurs creux (dictionnaires).\"\"\"\n    produit = sum(v * b.get(m, 0) for m, v in a.items())\n    na = math.sqrt(sum(v * v for v in a.values()))\n    nb = math.sqrt(sum(v * v for v in b.values()))\n    if na == 0 or nb == 0:\n        return 0.0\n    return produit / (na * nb)\n\n\n",
        "hints": [
          "`enumerate(morceaux)` donne l'indice de chaque morceau.",
          "Filtre avec le seuil **avant** de garder les `k` premiers.",
          "Si aucun morceau ne dépasse le seuil, renvoie une liste vide : l'assistant répondra qu'il ne sait pas."
        ],
        "solution": "import math\nfrom collections import Counter\n\n\ndef idf(documents):\n    \"\"\"Pour chaque mot : log(N / nombre de documents qui le contiennent) + 1.\"\"\"\n    n = len(documents)\n    presence = Counter()\n    for doc in documents:\n        presence.update(set(mots(doc)))\n    return {mot: math.log(n / nb) + 1 for mot, nb in presence.items()}\n\n\ndef vecteur(texte, poids):\n    \"\"\"Le vecteur TF-IDF d'un texte : fréquence du mot × son poids IDF (mots inconnus ignorés).\"\"\"\n    compte = Counter(m for m in mots(texte) if m in poids)\n    return {m: nb * poids[m] for m, nb in compte.items()}\n\n\ndef cosinus(a, b):\n    \"\"\"Similarité cosinus entre deux vecteurs creux (dictionnaires).\"\"\"\n    produit = sum(v * b.get(m, 0) for m, v in a.items())\n    na = math.sqrt(sum(v * v for v in a.values()))\n    nb = math.sqrt(sum(v * v for v in b.values()))\n    if na == 0 or nb == 0:\n        return 0.0\n    return produit / (na * nb)\n\n\nimport re\n\nMOTS_VIDES = {\"le\", \"la\", \"les\", \"un\", \"une\", \"des\", \"de\", \"du\", \"et\", \"ou\", \"en\", \"a\", \"à\", \"au\", \"aux\",\n              \"est\", \"sont\", \"que\", \"qui\", \"pour\", \"par\", \"sur\", \"dans\", \"il\", \"elle\", \"on\", \"ce\", \"se\", \"ne\", \"pas\"}\n\n\ndef mots(texte):\n    \"\"\"Les mots utiles d'un texte, en minuscules, sans mots vides.\"\"\"\n    return [m for m in re.findall(r\"[a-zà-ÿ0-9]+\", texte.lower()) if m not in MOTS_VIDES]\n\n\ndef decouper(texte, taille=40, chevauchement=10):\n    \"\"\"Découpe un texte en morceaux d'au plus `taille` mots, chaque morceau reprenant les `chevauchement` derniers mots du précédent.\"\"\"\n    if chevauchement >= taille:\n        raise ValueError(\"Le chevauchement doit être plus petit que la taille.\")\n    liste = texte.split()\n    morceaux = []\n    debut = 0\n    while debut < len(liste):\n        morceaux.append(\" \".join(liste[debut:debut + taille]))\n        if debut + taille >= len(liste):\n            break\n        debut += taille - chevauchement\n    return morceaux\n\n\ndef rechercher(question, morceaux, k=3, seuil=0.05):\n    \"\"\"Les k morceaux les plus proches de la question : liste de (indice, score arrondi à 3), du plus pertinent au moins pertinent.\"\"\"\n    poids = idf(morceaux)\n    q = vecteur(question, poids)\n    scores = [(i, round(cosinus(q, vecteur(m, poids)), 3)) for i, m in enumerate(morceaux)]\n    scores = [s for s in scores if s[1] >= seuil]\n    scores.sort(key=lambda s: (-s[1], s[0]))\n    return scores[:k]\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "rechercher('Combien de jours de télétravail par semaine ?', D)",
              "setup": "D = [\"Le télétravail est autorisé deux jours par semaine après la période d'essai.\", \"Les congés payés se posent dans le logiciel RH au moins un mois à l'avance.\", \"La mutuelle prend en charge les lunettes une fois tous les deux ans.\", \"Les notes de frais sont remboursées avec le salaire du mois suivant.\"]",
              "expect": "[(0, 0.594)]"
            },
            {
              "call": "rechercher('Quand sont remboursées les notes de frais ?', D, 1)",
              "setup": "D = [\"Le télétravail est autorisé deux jours par semaine après la période d'essai.\", \"Les congés payés se posent dans le logiciel RH au moins un mois à l'avance.\", \"La mutuelle prend en charge les lunettes une fois tous les deux ans.\", \"Les notes de frais sont remboursées avec le salaire du mois suivant.\"]",
              "expect": "[(3, 0.679)]"
            },
            {
              "call": "rechercher('pizza', D)",
              "setup": "D = [\"Le télétravail est autorisé deux jours par semaine après la période d'essai.\", \"Les congés payés se posent dans le logiciel RH au moins un mois à l'avance.\", \"La mutuelle prend en charge les lunettes une fois tous les deux ans.\", \"Les notes de frais sont remboursées avec le salaire du mois suivant.\"]",
              "expect": "[]"
            },
            {
              "call": "[i for i, _ in rechercher('deux', D)]",
              "setup": "D = [\"Le télétravail est autorisé deux jours par semaine après la période d'essai.\", \"Les congés payés se posent dans le logiciel RH au moins un mois à l'avance.\", \"La mutuelle prend en charge les lunettes une fois tous les deux ans.\", \"Les notes de frais sont remboursées avec le salaire du mois suivant.\"]",
              "expect": "[2, 0]"
            }
          ]
        }
      },
      {
        "id": "s27-c4",
        "type": "projet",
        "title": "Projet 11 · La consigne au modèle et les citations",
        "prompt": "Les passages retenus sont des tuples `(source, texte)`. Écris :\n- `construire_prompt(question, passages)` : `None` s'il n'y a aucun passage ; sinon le texte exact :\n```\nTu es un assistant qui répond uniquement à partir des extraits fournis.\nSi la réponse n'est pas dans les extraits, réponds : « Je ne trouve pas cette information dans les documents. »\nCite tes sources avec leur numéro entre crochets, par exemple [1].\n\nExtraits :\n[1] (guide-rh.pdf p.3) Le télétravail est autorisé…\n[2] (guide-rh.pdf p.7) Les congés payés…\n\nQuestion : Combien de jours de télétravail ?\n```\n- `citations(reponse, passages)` : les sources citées (`[1]`, `[2]`…) dans l'ordre d'apparition, sans doublon. Un numéro qui ne correspond à aucun passage lève `ValueError(\"Citation inventée : [3]\")`.",
        "starter": "import re\n\n\n",
        "hints": [
          "Construis une liste de lignes puis `\"\\n\".join(lignes)`.",
          "`re.findall(r\"\\[(\\d+)\\]\", reponse)` trouve les numéros cités.",
          "Dans VS Code, envoie ce prompt au modèle avec le SDK de ton fournisseur, puis passe sa réponse à `citations`."
        ],
        "solution": "import re\n\n\ndef construire_prompt(question, passages):\n    \"\"\"Le message envoyé au modèle de langage : consignes, passages numérotés avec leur source, puis la question.\"\"\"\n    if not passages:\n        return None\n    lignes = [\n        \"Tu es un assistant qui répond uniquement à partir des extraits fournis.\",\n        \"Si la réponse n'est pas dans les extraits, réponds : « Je ne trouve pas cette information dans les documents. »\",\n        \"Cite tes sources avec leur numéro entre crochets, par exemple [1].\",\n        \"\",\n        \"Extraits :\",\n    ]\n    for i, (source, texte) in enumerate(passages, start=1):\n        lignes.append(f\"[{i}] ({source}) {texte}\")\n    lignes += [\"\", f\"Question : {question}\"]\n    return \"\\n\".join(lignes)\n\n\ndef citations(reponse, passages):\n    \"\"\"Les sources citées dans la réponse du modèle, dans l'ordre, sans doublon ; un numéro inexistant lève ValueError.\"\"\"\n    sources = []\n    for n in re.findall(r\"\\[(\\d+)\\]\", reponse):\n        i = int(n)\n        if not 1 <= i <= len(passages):\n            raise ValueError(f\"Citation inventée : [{i}]\")\n        if passages[i - 1][0] not in sources:\n            sources.append(passages[i - 1][0])\n    return sources\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "construire_prompt('Combien de jours de télétravail ?', P)",
              "setup": "D = [\"Le télétravail est autorisé deux jours par semaine après la période d'essai.\", \"Les congés payés se posent dans le logiciel RH au moins un mois à l'avance.\", \"La mutuelle prend en charge les lunettes une fois tous les deux ans.\", \"Les notes de frais sont remboursées avec le salaire du mois suivant.\"]\nP = [('guide-rh.pdf p.3', D[0]), ('guide-rh.pdf p.7', D[1])]",
              "expect": "\"Tu es un assistant qui répond uniquement à partir des extraits fournis.\\nSi la réponse n'est pas dans les extraits, réponds : « Je ne trouve pas cette information dans les documents. »\\nCite tes sources avec leur numéro entre crochets, par exemple [1].\\n\\nExtraits :\\n[1] (guide-rh.pdf p.3) Le télétravail est autorisé deux jours par semaine après la période d'essai.\\n[2] (guide-rh.pdf p.7) Les congés payés se posent dans le logiciel RH au moins un mois à l'avance.\\n\\nQuestion : Combien de jours de télétravail ?\""
            },
            {
              "call": "construire_prompt('Question ?', [])",
              "expect": "None"
            },
            {
              "call": "citations('Deux jours [1], voir aussi [1] et [2].', P)",
              "setup": "D = [\"Le télétravail est autorisé deux jours par semaine après la période d'essai.\", \"Les congés payés se posent dans le logiciel RH au moins un mois à l'avance.\", \"La mutuelle prend en charge les lunettes une fois tous les deux ans.\", \"Les notes de frais sont remboursées avec le salaire du mois suivant.\"]\nP = [('guide-rh.pdf p.3', D[0]), ('guide-rh.pdf p.7', D[1])]",
              "expect": "['guide-rh.pdf p.3', 'guide-rh.pdf p.7']"
            },
            {
              "call": "citations('Selon [3].', P)",
              "setup": "D = [\"Le télétravail est autorisé deux jours par semaine après la période d'essai.\", \"Les congés payés se posent dans le logiciel RH au moins un mois à l'avance.\", \"La mutuelle prend en charge les lunettes une fois tous les deux ans.\", \"Les notes de frais sont remboursées avec le salaire du mois suivant.\"]\nP = [('guide-rh.pdf p.3', D[0]), ('guide-rh.pdf p.7', D[1])]",
              "raises": "ValueError"
            },
            {
              "call": "citations('Je ne trouve pas cette information.', P)",
              "setup": "D = [\"Le télétravail est autorisé deux jours par semaine après la période d'essai.\", \"Les congés payés se posent dans le logiciel RH au moins un mois à l'avance.\", \"La mutuelle prend en charge les lunettes une fois tous les deux ans.\", \"Les notes de frais sont remboursées avec le salaire du mois suivant.\"]\nP = [('guide-rh.pdf p.3', D[0])]",
              "expect": "[]"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "s28",
    "phase": 4,
    "label": "Section 27",
    "book": "Projet 12",
    "title": "Projet 12 : Application de finances personnelles",
    "goal": "Construire une application de budget qui importe les relevés de plusieurs banques, apprend à classer les dépenses, suit des plafonds et prévient avant le découvert.",
    "lesson": {
      "points": [
        "**Mise en situation** : Un couple a trois comptes dans deux banques différentes. Chaque banque exporte ses relevés dans son propre format, les applications de budget gratuites revendent leurs données, et les tableurs faits maison sont abandonnés au bout de deux mois. Résultat : ils découvrent les découverts trop tard et ne savent pas où part leur argent. Ton application importe les relevés des deux banques, apprend à classer les dépenses à partir de tes corrections, suit des budgets par catégorie et prévient avant le découvert.",
        "**Les mots à connaître** : **Format d'export** : la façon dont une banque écrit son fichier CSV : séparateur, format de date, colonnes. · **Catégorisation** : ranger chaque opération dans une catégorie (courses, logement…). · **Apprentissage à partir des corrections** : chaque fois que tu corriges une catégorie, le programme retient les mots du libellé pour la prochaine fois. · **Plafond de budget** : le montant maximum prévu par mois pour une catégorie. · **Prévision** : une estimation du solde futur à partir du rythme actuel des dépenses.",
        "**Un format commun** : chaque banque a son export ; un **adaptateur** par banque transforme son fichier en opérations `{date, libellé, montant}`. Ajouter une banque = ajouter une ligne de configuration.",
        "**Un classement qui apprend** : au lieu d'écrire des centaines de règles, le programme retient les mots des libellés que vous avez classés. C'est une forme très simple d'apprentissage automatique, transparente et sans données envoyées à l'extérieur.",
        "**Budgets et alertes** : un plafond par catégorie, une alerte à 80 % et un état « dépassé ». La prévision de fin de mois extrapole le rythme des dépenses du mois.",
        "**L'interface** : une petite application web Flask (projet 7) ou une interface Streamlit, avec un graphique des dépenses par catégorie et par mois.",
        "**Vos données restent chez vous** : base SQLite locale, aucun envoi à un service tiers ; les relevés réels ne vont jamais sur GitHub (dossier `donnees/` dans le `.gitignore`)."
      ],
      "example": "import csv\nimport io\n\ntexte = \"Date;Libellé;Montant\\n05/11/2026;CB CARREFOUR;-84,35\\n\"\nfor ligne in csv.DictReader(io.StringIO(texte), delimiter=\";\"):\n    print(ligne[\"Date\"], ligne[\"Libellé\"], float(ligne[\"Montant\"].replace(\",\", \".\")))"
    },
    "vscode": {
      "todo": "Crée le dépôt finances-perso avec src/finances/ (imports.py, categories.py, budget.py, prevision.py, app.py), tests/ et un dossier donnees/ ignoré par Git. Code et vérifie ici chaque brique, puis importe tes vrais relevés et ajoute une interface (Flask ou Streamlit) avec un graphique.",
      "git": "git switch -c budgets\ngit add src tests\ngit commit -m \"feat: budgets par catégorie et prévision de fin de mois\"\ngit push -u origin budgets"
    },
    "challenges": [
      {
        "id": "s28-c1",
        "type": "projet",
        "title": "Projet 12 · Importer les relevés de deux banques",
        "prompt": "**Mise en situation**\nUn couple a trois comptes dans deux banques différentes. Chaque banque exporte ses relevés dans son propre format, les applications de budget gratuites revendent leurs données, et les tableurs faits maison sont abandonnés au bout de deux mois. Résultat : ils découvrent les découverts trop tard et ne savent pas où part leur argent. Ton application importe les relevés des deux banques, apprend à classer les dépenses à partir de tes corrections, suit des budgets par catégorie et prévient avant le découvert.\n\n**Les mots à connaître**\n- **Format d'export** : la façon dont une banque écrit son fichier CSV : séparateur, format de date, colonnes.\n- **Catégorisation** : ranger chaque opération dans une catégorie (courses, logement…).\n- **Apprentissage à partir des corrections** : chaque fois que tu corriges une catégorie, le programme retient les mots du libellé pour la prochaine fois.\n- **Plafond de budget** : le montant maximum prévu par mois pour une catégorie.\n- **Prévision** : une estimation du solde futur à partir du rythme actuel des dépenses.\n\n**Ce que ton programme doit faire**\nLa constante `FORMATS` décrit chaque banque : `(séparateur, colonne date, format de date, colonne libellé, colonnes montant)`. La banque A a une seule colonne `Montant` (négatif pour une dépense) ; la banque B a deux colonnes `credit` et `debit` (montant = crédit − débit, une case vide vaut 0). Écris :\n- `lire_nombre(texte)` : retire les espaces (normaux et insécables), remplace la virgule par un point ; `\"\"` → 0.0 ;\n- `importer(texte_csv, banque)` : `ValueError` pour une banque inconnue ; renvoie les opérations `{\"date\" (objet date), \"libelle\" (espaces multiples réduits, en majuscules), \"montant\" (arrondi à 2)}`, triées par date.",
        "starter": "import csv\nimport io\nfrom datetime import date, datetime\nFORMATS = {\n    # banque : (séparateur, colonne date, format de date, colonne libellé, colonne(s) montant)\n    \"banque_a\": (\";\", \"Date\", \"%d/%m/%Y\", \"Libellé\", (\"Montant\",)),\n    \"banque_b\": (\",\", \"date\", \"%Y-%m-%d\", \"description\", (\"credit\", \"debit\")),\n}\n\n\n",
        "hints": [
          "`FORMATS[banque]` se déballe : `sep, col_date, fmt, col_libelle, cols_montant = FORMATS[banque]`.",
          "`datetime.strptime(texte, fmt).date()` lit la date selon le format de la banque.",
          "`len(cols_montant) == 1` distingue les deux façons d'écrire les montants."
        ],
        "solution": "import csv\nimport io\nfrom datetime import date, datetime\n\nFORMATS = {\n    # banque : (séparateur, colonne date, format de date, colonne libellé, colonne(s) montant)\n    \"banque_a\": (\";\", \"Date\", \"%d/%m/%Y\", \"Libellé\", (\"Montant\",)),\n    \"banque_b\": (\",\", \"date\", \"%Y-%m-%d\", \"description\", (\"credit\", \"debit\")),\n}\n\n\ndef lire_nombre(texte):\n    texte = texte.strip().replace(\" \", \"\").replace(\" \", \"\")\n    if texte == \"\":\n        return 0.0\n    return float(texte.replace(\",\", \".\"))\n\n\ndef importer(texte_csv, banque):\n    \"\"\"Lit l'export CSV d'une des banques connues et renvoie des opérations au format commun, triées par date.\"\"\"\n    if banque not in FORMATS:\n        raise ValueError(f\"Format de banque inconnu : {banque}\")\n    sep, col_date, fmt, col_libelle, cols_montant = FORMATS[banque]\n    operations = []\n    for ligne in csv.DictReader(io.StringIO(texte_csv), delimiter=sep):\n        if len(cols_montant) == 1:\n            montant = lire_nombre(ligne[cols_montant[0]])\n        else:\n            montant = lire_nombre(ligne[cols_montant[0]]) - lire_nombre(ligne[cols_montant[1]])\n        operations.append({\n            \"date\": datetime.strptime(ligne[col_date].strip(), fmt).date(),\n            \"libelle\": \" \".join(ligne[col_libelle].split()).upper(),\n            \"montant\": round(montant, 2),\n        })\n    operations.sort(key=lambda o: o[\"date\"])\n    return operations\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "importer(A, 'banque_a')",
              "setup": "from datetime import date\nA = 'Date;Libellé;Montant\\n05/11/2026;CB  Carrefour Market;-84,35\\n01/11/2026;VIR SALAIRE;1 850,00\\n'",
              "expect": "[{'date': date(2026, 11, 1), 'libelle': 'VIR SALAIRE', 'montant': 1850.0}, {'date': date(2026, 11, 5), 'libelle': 'CB CARREFOUR MARKET', 'montant': -84.35}]"
            },
            {
              "call": "importer(B, 'banque_b')",
              "setup": "from datetime import date\nB = 'date,description,credit,debit\\n2026-11-03,PRLV loyer,,620.00\\n2026-11-10,Remboursement ami,40,\\n'",
              "expect": "[{'date': date(2026, 11, 3), 'libelle': 'PRLV LOYER', 'montant': -620.0}, {'date': date(2026, 11, 10), 'libelle': 'REMBOURSEMENT AMI', 'montant': 40.0}]"
            },
            {
              "call": "[lire_nombre('1\\u00a0234,50'), lire_nombre(''), lire_nombre(' -3 ')]",
              "expect": "[1234.5, 0.0, -3.0]"
            },
            {
              "call": "importer('x', 'banque_z')",
              "raises": "ValueError"
            }
          ]
        }
      },
      {
        "id": "s28-c2",
        "type": "projet",
        "title": "Projet 12 · Un classement qui apprend",
        "prompt": "Écris la classe **`Categoriseur()`** :\n- attribut de classe `IGNORES = {\"cb\", \"prlv\", \"vir\", \"sepa\", \"carte\", \"paiement\", \"achat\"}` et attribut `votes` : un `defaultdict(Counter)` qui associe chaque mot à ses catégories ;\n- `mots(libelle)` : les mots en minuscules (lettres a à z, `re.findall(r\"[a-z]+\", ...)`) de plus de 2 lettres, hors `IGNORES` ;\n- `apprendre(libelle, categorie)` : chaque mot du libellé ajoute un vote pour la catégorie ;\n- `predire(libelle)` : additionne les votes de tous les mots du libellé et renvoie la catégorie qui en a le plus (à égalité, la première par ordre alphabétique), ou `\"À classer\"` si aucun mot n'est connu.",
        "starter": "import re\nfrom collections import Counter, defaultdict\n\n\n",
        "hints": [
          "`from collections import Counter, defaultdict` ; `self.votes[m][categorie] += 1`.",
          "`total.update(self.votes.get(m, {}))` additionne les votes d'un mot.",
          "Pour l'égalité : `min(c for c, v in total.items() if v == meilleur)`."
        ],
        "solution": "import re\nfrom collections import Counter, defaultdict\n\n\nclass Categoriseur:\n    \"\"\"Apprend des corrections de l'utilisateur : chaque mot d'un libellé vote pour les catégories déjà vues avec lui.\"\"\"\n\n    IGNORES = {\"cb\", \"prlv\", \"vir\", \"sepa\", \"carte\", \"paiement\", \"achat\"}\n\n    def __init__(self):\n        self.votes = defaultdict(Counter)\n\n    def mots(self, libelle):\n        return [m for m in re.findall(r\"[a-z]+\", libelle.lower()) if len(m) > 2 and m not in self.IGNORES]\n\n    def apprendre(self, libelle, categorie):\n        for m in self.mots(libelle):\n            self.votes[m][categorie] += 1\n\n    def predire(self, libelle):\n        total = Counter()\n        for m in self.mots(libelle):\n            total.update(self.votes.get(m, {}))\n        if not total:\n            return \"À classer\"\n        meilleur = max(total.values())\n        return min(c for c, v in total.items() if v == meilleur)\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "c.mots('CB SNCF CONNECT')",
              "setup": "c = Categoriseur()\nc.apprendre('CB CARREFOUR MARKET', 'Courses')\nc.apprendre('CB CARREFOUR CITY', 'Courses')\nc.apprendre('CB SNCF CONNECT', 'Transport')\nc.apprendre('PRLV LOYER NOVEMBRE', 'Logement')",
              "expect": "['sncf', 'connect']"
            },
            {
              "call": "[c.predire('CB CARREFOUR EXPRESS'), c.predire('SNCF TGV'), c.predire('CB PHARMACIE')]",
              "setup": "c = Categoriseur()\nc.apprendre('CB CARREFOUR MARKET', 'Courses')\nc.apprendre('CB CARREFOUR CITY', 'Courses')\nc.apprendre('CB SNCF CONNECT', 'Transport')\nc.apprendre('PRLV LOYER NOVEMBRE', 'Logement')",
              "expect": "['Courses', 'Transport', 'À classer']"
            },
            {
              "call": "c.predire('LOYER CARREFOUR')",
              "setup": "c = Categoriseur()\nc.apprendre('CB CARREFOUR MARKET', 'Courses')\nc.apprendre('CB CARREFOUR CITY', 'Courses')\nc.apprendre('CB SNCF CONNECT', 'Transport')\nc.apprendre('PRLV LOYER NOVEMBRE', 'Logement')",
              "expect": "'Courses'"
            },
            {
              "call": "c.predire('MARKET CONNECT')",
              "setup": "c = Categoriseur()\nc.apprendre('CB CARREFOUR MARKET', 'Courses')\nc.apprendre('CB CARREFOUR CITY', 'Courses')\nc.apprendre('CB SNCF CONNECT', 'Transport')\nc.apprendre('PRLV LOYER NOVEMBRE', 'Logement')",
              "expect": "'Courses'"
            },
            {
              "call": "[c.predire('SNCF'), c.predire('SNCF')]",
              "setup": "c = Categoriseur()\nc.apprendre('CB CARREFOUR MARKET', 'Courses')\nc.apprendre('CB CARREFOUR CITY', 'Courses')\nc.apprendre('CB SNCF CONNECT', 'Transport')\nc.apprendre('PRLV LOYER NOVEMBRE', 'Logement')\nc.apprendre('SNCF OUIGO', 'Loisirs')\nc.apprendre('SNCF VACANCES', 'Loisirs')",
              "expect": "['Loisirs', 'Loisirs']"
            }
          ]
        }
      },
      {
        "id": "s28-c3",
        "type": "projet",
        "title": "Projet 12 · Les budgets par catégorie",
        "prompt": "Les opérations ont maintenant une clé `categorie`. Écris la classe **`Budget(plafonds)`** (`plafonds` : `catégorie → montant mensuel`, `ValueError` si un plafond est ≤ 0) :\n- `depenses_du_mois(operations, mois)` : `catégorie → total des dépenses` (en positif, arrondi à 2) pour le mois `\"AAAA-MM\"` ;\n- `etat(operations, mois)` : pour chaque catégorie budgétée (ordre alphabétique), le tuple `(categorie, depense, plafond, taux en % arrondi à l'entier, statut)` avec le statut `\"dépassé\"` si la dépense dépasse le plafond, `\"attention\"` à partir de 80 %, sinon `\"ok\"`.",
        "starter": "\n",
        "hints": [
          "`o[\"date\"].strftime(\"%Y-%m\") == mois` sélectionne le mois.",
          "Une catégorie budgétée sans dépense a une dépense de 0.",
          "Les catégories non budgétées (comme Logement ici) n'apparaissent pas dans `etat`."
        ],
        "solution": "class Budget:\n    \"\"\"Des plafonds mensuels par catégorie, comparés aux dépenses réelles.\"\"\"\n\n    def __init__(self, plafonds):\n        if any(v <= 0 for v in plafonds.values()):\n            raise ValueError(\"Un plafond doit être positif.\")\n        self.plafonds = dict(plafonds)\n\n    def depenses_du_mois(self, operations, mois):\n        totaux = {}\n        for o in operations:\n            if o[\"montant\"] < 0 and o[\"date\"].strftime(\"%Y-%m\") == mois:\n                totaux[o[\"categorie\"]] = totaux.get(o[\"categorie\"], 0) - o[\"montant\"]\n        return {c: round(v, 2) for c, v in totaux.items()}\n\n    def etat(self, operations, mois):\n        depenses = self.depenses_du_mois(operations, mois)\n        lignes = []\n        for categorie, plafond in sorted(self.plafonds.items()):\n            depense = depenses.get(categorie, 0)\n            taux = round(depense / plafond * 100)\n            statut = \"dépassé\" if depense > plafond else \"attention\" if taux >= 80 else \"ok\"\n            lignes.append((categorie, depense, plafond, taux, statut))\n        return lignes\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "Budget({'Courses': 300, 'Transport': 50, 'Loisirs': 80}).depenses_du_mois(O, '2026-11')",
              "setup": "from datetime import date\nO = [{'date': date(2026, 11, 1), 'libelle': 'SALAIRE', 'montant': 1850, 'categorie': 'Revenus'}, {'date': date(2026, 11, 3), 'libelle': 'LOYER', 'montant': -620, 'categorie': 'Logement'}, {'date': date(2026, 11, 5), 'libelle': 'CARREFOUR', 'montant': -84.35, 'categorie': 'Courses'}, {'date': date(2026, 11, 9), 'libelle': 'SNCF', 'montant': -45.9, 'categorie': 'Transport'}, {'date': date(2026, 11, 12), 'libelle': 'CARREFOUR', 'montant': -180, 'categorie': 'Courses'}, {'date': date(2026, 10, 28), 'libelle': 'X', 'montant': -500, 'categorie': 'Courses'}]",
              "expect": "{'Logement': 620, 'Courses': 264.35, 'Transport': 45.9}"
            },
            {
              "call": "Budget({'Courses': 300, 'Transport': 50, 'Loisirs': 80}).etat(O, '2026-11')",
              "setup": "from datetime import date\nO = [{'date': date(2026, 11, 1), 'libelle': 'SALAIRE', 'montant': 1850, 'categorie': 'Revenus'}, {'date': date(2026, 11, 3), 'libelle': 'LOYER', 'montant': -620, 'categorie': 'Logement'}, {'date': date(2026, 11, 5), 'libelle': 'CARREFOUR', 'montant': -84.35, 'categorie': 'Courses'}, {'date': date(2026, 11, 9), 'libelle': 'SNCF', 'montant': -45.9, 'categorie': 'Transport'}, {'date': date(2026, 11, 12), 'libelle': 'CARREFOUR', 'montant': -180, 'categorie': 'Courses'}, {'date': date(2026, 10, 28), 'libelle': 'X', 'montant': -500, 'categorie': 'Courses'}]",
              "expect": "[('Courses', 264.35, 300, 88, 'attention'), ('Loisirs', 0, 80, 0, 'ok'), ('Transport', 45.9, 50, 92, 'attention')]"
            },
            {
              "call": "Budget({'Courses': 200}).etat(O, '2026-11')",
              "setup": "from datetime import date\nO = [{'date': date(2026, 11, 1), 'libelle': 'SALAIRE', 'montant': 1850, 'categorie': 'Revenus'}, {'date': date(2026, 11, 3), 'libelle': 'LOYER', 'montant': -620, 'categorie': 'Logement'}, {'date': date(2026, 11, 5), 'libelle': 'CARREFOUR', 'montant': -84.35, 'categorie': 'Courses'}, {'date': date(2026, 11, 9), 'libelle': 'SNCF', 'montant': -45.9, 'categorie': 'Transport'}, {'date': date(2026, 11, 12), 'libelle': 'CARREFOUR', 'montant': -180, 'categorie': 'Courses'}, {'date': date(2026, 10, 28), 'libelle': 'X', 'montant': -500, 'categorie': 'Courses'}]",
              "expect": "[('Courses', 264.35, 200, 132, 'dépassé')]"
            },
            {
              "call": "Budget({'Courses': 0})",
              "raises": "ValueError"
            }
          ]
        }
      },
      {
        "id": "s28-c4",
        "type": "projet",
        "title": "Projet 12 · Prévoir la fin du mois",
        "prompt": "Écris :\n- `solde_par_jour(operations, solde_initial)` : un dictionnaire `date → solde en fin de journée` (arrondi à 2), pour les jours qui ont des opérations, dans l'ordre chronologique ;\n- `prevision_fin_de_mois(operations, solde_initial, aujourd_hui)` : le solde actuel (solde initial + toutes les opérations jusqu'à aujourd'hui inclus) moins (dépenses du mois en cours jusqu'à aujourd'hui ÷ numéro du jour) × jours restants dans le mois. Les revenus ne sont pas extrapolés. Arrondi à 2 ;\n- `alerte_decouvert(operations, solde_initial, aujourd_hui)` : `\"Attention : découvert prévu de 410.50 € en fin de mois.\"` si la prévision est négative, sinon `None`.",
        "starter": "import calendar\n\n\n",
        "hints": [
          "`calendar.monthrange(annee, mois)[1]` donne le nombre de jours du mois.",
          "Les dépenses du mois sont les montants négatifs entre le 1er du mois et aujourd'hui.",
          "Le montant du découvert s'affiche en positif : `-prevision`."
        ],
        "solution": "import calendar\n\n\ndef solde_par_jour(operations, solde_initial):\n    \"\"\"Le solde à la fin de chaque jour où il y a eu des opérations.\"\"\"\n    soldes = {}\n    solde = solde_initial\n    for o in sorted(operations, key=lambda o: o[\"date\"]):\n        solde += o[\"montant\"]\n        soldes[o[\"date\"]] = round(solde, 2)\n    return soldes\n\n\ndef prevision_fin_de_mois(operations, solde_initial, aujourd_hui):\n    \"\"\"Projette le solde au dernier jour du mois au rythme moyen des dépenses du mois en cours (les revenus ne sont pas extrapolés).\"\"\"\n    du_mois = [o for o in operations if o[\"date\"].year == aujourd_hui.year and o[\"date\"].month == aujourd_hui.month and o[\"date\"] <= aujourd_hui]\n    solde = solde_initial + sum(o[\"montant\"] for o in operations if o[\"date\"] <= aujourd_hui)\n    depenses = -sum(o[\"montant\"] for o in du_mois if o[\"montant\"] < 0)\n    par_jour = depenses / aujourd_hui.day\n    restants = calendar.monthrange(aujourd_hui.year, aujourd_hui.month)[1] - aujourd_hui.day\n    return round(solde - par_jour * restants, 2)\n\n\ndef alerte_decouvert(operations, solde_initial, aujourd_hui):\n    \"\"\"Un message si la prévision passe sous zéro, sinon None.\"\"\"\n    prevision = prevision_fin_de_mois(operations, solde_initial, aujourd_hui)\n    if prevision < 0:\n        return f\"Attention : découvert prévu de {-prevision:.2f} € en fin de mois.\"\n    return None\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "solde_par_jour(O[:3], 100)",
              "setup": "from datetime import date\nO = [{'date': date(2026, 11, 1), 'libelle': 'SALAIRE', 'montant': 1850, 'categorie': 'Revenus'}, {'date': date(2026, 11, 3), 'libelle': 'LOYER', 'montant': -620, 'categorie': 'Logement'}, {'date': date(2026, 11, 5), 'libelle': 'CARREFOUR', 'montant': -84.35, 'categorie': 'Courses'}, {'date': date(2026, 11, 9), 'libelle': 'SNCF', 'montant': -45.9, 'categorie': 'Transport'}, {'date': date(2026, 11, 12), 'libelle': 'CARREFOUR', 'montant': -180, 'categorie': 'Courses'}, {'date': date(2026, 10, 28), 'libelle': 'X', 'montant': -500, 'categorie': 'Courses'}]",
              "expect": "{date(2026, 11, 1): 1950, date(2026, 11, 3): 1330, date(2026, 11, 5): 1245.65}"
            },
            {
              "call": "prevision_fin_de_mois(O, 100, date(2026, 11, 15))",
              "setup": "from datetime import date\nO = [{'date': date(2026, 11, 1), 'libelle': 'SALAIRE', 'montant': 1850, 'categorie': 'Revenus'}, {'date': date(2026, 11, 3), 'libelle': 'LOYER', 'montant': -620, 'categorie': 'Logement'}, {'date': date(2026, 11, 5), 'libelle': 'CARREFOUR', 'montant': -84.35, 'categorie': 'Courses'}, {'date': date(2026, 11, 9), 'libelle': 'SNCF', 'montant': -45.9, 'categorie': 'Transport'}, {'date': date(2026, 11, 12), 'libelle': 'CARREFOUR', 'montant': -180, 'categorie': 'Courses'}, {'date': date(2026, 10, 28), 'libelle': 'X', 'montant': -500, 'categorie': 'Courses'}]",
              "expect": "-410.5"
            },
            {
              "call": "[alerte_decouvert(O, 100, date(2026, 11, 15)), alerte_decouvert(O, 1000, date(2026, 11, 15))]",
              "setup": "from datetime import date\nO = [{'date': date(2026, 11, 1), 'libelle': 'SALAIRE', 'montant': 1850, 'categorie': 'Revenus'}, {'date': date(2026, 11, 3), 'libelle': 'LOYER', 'montant': -620, 'categorie': 'Logement'}, {'date': date(2026, 11, 5), 'libelle': 'CARREFOUR', 'montant': -84.35, 'categorie': 'Courses'}, {'date': date(2026, 11, 9), 'libelle': 'SNCF', 'montant': -45.9, 'categorie': 'Transport'}, {'date': date(2026, 11, 12), 'libelle': 'CARREFOUR', 'montant': -180, 'categorie': 'Courses'}, {'date': date(2026, 10, 28), 'libelle': 'X', 'montant': -500, 'categorie': 'Courses'}]",
              "expect": "['Attention : découvert prévu de 410.50 € en fin de mois.', None]"
            },
            {
              "call": "prevision_fin_de_mois(O, 0, date(2026, 11, 30))",
              "setup": "from datetime import date\nO = [{'date': date(2026, 11, 1), 'libelle': 'SALAIRE', 'montant': 1850, 'categorie': 'Revenus'}, {'date': date(2026, 11, 3), 'libelle': 'LOYER', 'montant': -620, 'categorie': 'Logement'}, {'date': date(2026, 11, 5), 'libelle': 'CARREFOUR', 'montant': -84.35, 'categorie': 'Courses'}, {'date': date(2026, 11, 9), 'libelle': 'SNCF', 'montant': -45.9, 'categorie': 'Transport'}, {'date': date(2026, 11, 12), 'libelle': 'CARREFOUR', 'montant': -180, 'categorie': 'Courses'}, {'date': date(2026, 10, 28), 'libelle': 'X', 'montant': -500, 'categorie': 'Courses'}]",
              "expect": "419.75"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "s29",
    "phase": 4,
    "label": "Section 28",
    "book": "Projet 13",
    "title": "Projet 13 : Système de réservation de restaurant",
    "goal": "Construire une application web Flask de réservation en ligne : créneaux, attribution automatique des tables, codes d'annulation, API JSON et vue du gérant.",
    "lesson": {
      "points": [
        "**Mise en situation** : Un restaurant de 40 couverts prend ses réservations par téléphone, pendant le service. Le patron note sur un cahier, se trompe d'heure, attribue deux fois la même table, et laisse sonner le téléphone quand la salle est pleine : chaque appel manqué est une table vide. Les plateformes de réservation prennent une commission sur chaque client. Ton application Flask permet de réserver en ligne 24 h sur 24, attribue automatiquement la bonne table et donne au gérant une vue claire de son service.",
        "**Les mots à connaître** : **Créneau** : une heure de réservation possible (19:00, 19:30…). · **Durée d'un repas** : le temps pendant lequel une table reste occupée (ici 90 minutes). · **Attribution de table** : choisir la plus petite table libre assez grande, pour garder les grandes tables pour les groupes. · **Code d'annulation** : un code aléatoire remis au client pour annuler sans créer de compte. · **Codes HTTP 201, 400, 409, 422** : créé ; requête mal formée ; conflit (complet) ; données refusées par les règles.",
        "**Le cœur métier d'abord** : créneaux, chevauchements et attribution des tables sont des fonctions pures, testées sans serveur. Flask ne fait qu'appeler ce cœur.",
        "**Les règles du restaurant** : de 1 à 12 personnes, pas de date passée, seulement des créneaux valides, et une table n'accueille qu'une réservation à la fois pendant la durée d'un repas.",
        "**L'API JSON** : `POST /api/reservations` (201 si créée, 400 si mal formée, 409 si complet, 422 si refusée) et `GET /api/disponibilites?jour=…&personnes=…`. Le formulaire du site et une future application mobile utilisent la même API.",
        "**Le gérant** : une page protégée par mot de passe (comme au projet 7) affiche le plan des tables du service, le taux de remplissage et permet d'annuler.",
        "**Sécurité et confiance** : le code d'annulation est tiré avec `secrets`, les numéros de téléphone ne sont visibles que du gérant, et l'envoi d'un SMS de rappel réutilise le service de notifications du chapitre 12."
      ],
      "example": "from flask import Flask, jsonify, request\n\napp = Flask(__name__)\n\n@app.post(\"/api/reservations\")\ndef reserver():\n    corps, code = api_reserver(RESTAURANT, request.get_json(), date.today())\n    return jsonify(corps), code"
    },
    "vscode": {
      "todo": "Crée le dépôt reservation-restaurant avec src/reservation/ (creneaux.py, tables.py, restaurant.py, api.py), une application Flask (app.py, templates/ pour le formulaire et la page du gérant) et tests/. Code et vérifie ici chaque brique, puis branche-les dans Flask et teste avec le client de test.",
      "git": "git switch -c api-reservations\ngit add src tests app.py templates\ngit commit -m \"feat: API de réservation et attribution des tables\"\ngit push -u origin api-reservations"
    },
    "challenges": [
      {
        "id": "s29-c1",
        "type": "projet",
        "title": "Projet 13 · Les créneaux de réservation",
        "prompt": "**Mise en situation**\nUn restaurant de 40 couverts prend ses réservations par téléphone, pendant le service. Le patron note sur un cahier, se trompe d'heure, attribue deux fois la même table, et laisse sonner le téléphone quand la salle est pleine : chaque appel manqué est une table vide. Les plateformes de réservation prennent une commission sur chaque client. Ton application Flask permet de réserver en ligne 24 h sur 24, attribue automatiquement la bonne table et donne au gérant une vue claire de son service.\n\n**Les mots à connaître**\n- **Créneau** : une heure de réservation possible (19:00, 19:30…).\n- **Durée d'un repas** : le temps pendant lequel une table reste occupée (ici 90 minutes).\n- **Attribution de table** : choisir la plus petite table libre assez grande, pour garder les grandes tables pour les groupes.\n- **Code d'annulation** : un code aléatoire remis au client pour annuler sans créer de compte.\n- **Codes HTTP 201, 400, 409, 422** : créé ; requête mal formée ; conflit (complet) ; données refusées par les règles.\n\n**Ce que ton programme doit faire**\nÉcris :\n- `creneaux(ouverture, fermeture, pas=30, duree_repas=90)` : la liste des heures `\"HH:MM\"` de réservation, de l'ouverture, toutes les `pas` minutes, tant que le repas se **termine** au plus tard à la fermeture. Si la fermeture est avant l'ouverture, le service finit après minuit ;\n- `se_chevauchent(heure_a, heure_b, duree_repas=90)` : `True` si deux réservations de la même table sont à moins d'une durée de repas d'écart.",
        "starter": "from datetime import datetime, timedelta\n\n\n",
        "hints": [
          "`datetime.strptime(\"19:00\", \"%H:%M\")` puis `+ timedelta(minutes=pas)`.",
          "Pour un service après minuit : `if fin <= debut: fin += timedelta(days=1)`.",
          "`abs((a - b).total_seconds()) < duree_repas * 60`."
        ],
        "solution": "from datetime import datetime, timedelta\n\n\ndef creneaux(ouverture, fermeture, pas=30, duree_repas=90):\n    \"\"\"Les heures de réservation possibles : de l'ouverture jusqu'à ce que le repas se termine avant la fermeture.\"\"\"\n    debut = datetime.strptime(ouverture, \"%H:%M\")\n    fin = datetime.strptime(fermeture, \"%H:%M\")\n    if fin <= debut:\n        fin += timedelta(days=1)  # service qui finit après minuit\n    resultat = []\n    t = debut\n    while t + timedelta(minutes=duree_repas) <= fin:\n        resultat.append(t.strftime(\"%H:%M\"))\n        t += timedelta(minutes=pas)\n    return resultat\n\n\ndef se_chevauchent(heure_a, heure_b, duree_repas=90):\n    \"\"\"Deux réservations sur la même table se gênent si leurs créneaux sont à moins d'un repas d'écart.\"\"\"\n    a = datetime.strptime(heure_a, \"%H:%M\")\n    b = datetime.strptime(heure_b, \"%H:%M\")\n    return abs((a - b).total_seconds()) < duree_repas * 60\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "creneaux('19:00', '23:00')",
              "expect": "['19:00', '19:30', '20:00', '20:30', '21:00', '21:30']"
            },
            {
              "call": "creneaux('12:00', '14:00', 15, 60)",
              "expect": "['12:00', '12:15', '12:30', '12:45', '13:00']"
            },
            {
              "call": "creneaux('22:00', '01:00')",
              "expect": "['22:00', '22:30', '23:00', '23:30']"
            },
            {
              "call": "[se_chevauchent('19:00', '20:00'), se_chevauchent('19:00', '20:30'), se_chevauchent('21:00', '20:00')]",
              "expect": "[True, False, True]"
            }
          ]
        }
      },
      {
        "id": "s29-c2",
        "type": "projet",
        "title": "Projet 13 · Attribuer la bonne table",
        "prompt": "`creneaux` et `se_chevauchent` sont fournies. Les tables sont un dictionnaire `numéro → nombre de places`, les réservations une liste de dictionnaires avec au moins `table`, `jour` (une date) et `heure`. Écris :\n- `choisir_table(tables, reservations, jour, heure, personnes)` : la **plus petite** table assez grande qui n'a pas de réservation qui chevauche ce jour-là (à capacité égale, le plus petit numéro), ou `None` ;\n- `taux_remplissage(tables, reservations, jour, heure)` : le pourcentage des places des tables occupées à ce moment-là, arrondi à l'entier.",
        "starter": "from datetime import datetime, timedelta\n\n\ndef creneaux(ouverture, fermeture, pas=30, duree_repas=90):\n    \"\"\"Les heures de réservation possibles : de l'ouverture jusqu'à ce que le repas se termine avant la fermeture.\"\"\"\n    debut = datetime.strptime(ouverture, \"%H:%M\")\n    fin = datetime.strptime(fermeture, \"%H:%M\")\n    if fin <= debut:\n        fin += timedelta(days=1)  # service qui finit après minuit\n    resultat = []\n    t = debut\n    while t + timedelta(minutes=duree_repas) <= fin:\n        resultat.append(t.strftime(\"%H:%M\"))\n        t += timedelta(minutes=pas)\n    return resultat\n\n\ndef se_chevauchent(heure_a, heure_b, duree_repas=90):\n    \"\"\"Deux réservations sur la même table se gênent si leurs créneaux sont à moins d'un repas d'écart.\"\"\"\n    a = datetime.strptime(heure_a, \"%H:%M\")\n    b = datetime.strptime(heure_b, \"%H:%M\")\n    return abs((a - b).total_seconds()) < duree_repas * 60\n\n\n",
        "hints": [
          "Construis d'abord l'ensemble des tables occupées à ce moment-là.",
          "`min(candidates)` sur des tuples `(places, numero)` donne directement la bonne table.",
          "Une table de 6 pour 2 personnes ferait perdre 4 places : on choisit toujours la plus petite qui convient."
        ],
        "solution": "from datetime import datetime, timedelta\n\n\ndef creneaux(ouverture, fermeture, pas=30, duree_repas=90):\n    \"\"\"Les heures de réservation possibles : de l'ouverture jusqu'à ce que le repas se termine avant la fermeture.\"\"\"\n    debut = datetime.strptime(ouverture, \"%H:%M\")\n    fin = datetime.strptime(fermeture, \"%H:%M\")\n    if fin <= debut:\n        fin += timedelta(days=1)  # service qui finit après minuit\n    resultat = []\n    t = debut\n    while t + timedelta(minutes=duree_repas) <= fin:\n        resultat.append(t.strftime(\"%H:%M\"))\n        t += timedelta(minutes=pas)\n    return resultat\n\n\ndef se_chevauchent(heure_a, heure_b, duree_repas=90):\n    \"\"\"Deux réservations sur la même table se gênent si leurs créneaux sont à moins d'un repas d'écart.\"\"\"\n    a = datetime.strptime(heure_a, \"%H:%M\")\n    b = datetime.strptime(heure_b, \"%H:%M\")\n    return abs((a - b).total_seconds()) < duree_repas * 60\n\n\ndef choisir_table(tables, reservations, jour, heure, personnes):\n    \"\"\"La plus petite table libre assez grande (à capacité égale, le plus petit numéro), ou None.\n    tables : {numero: places} ; reservations : liste de dictionnaires avec table, jour, heure.\"\"\"\n    occupees = {r[\"table\"] for r in reservations if r[\"jour\"] == jour and se_chevauchent(r[\"heure\"], heure)}\n    candidates = [(places, numero) for numero, places in tables.items() if places >= personnes and numero not in occupees]\n    if not candidates:\n        return None\n    return min(candidates)[1]\n\n\ndef taux_remplissage(tables, reservations, jour, heure):\n    \"\"\"Pourcentage des places occupées à ce moment-là (arrondi à l'entier).\"\"\"\n    total = sum(tables.values())\n    occupees = sum(tables[r[\"table\"]] for r in reservations if r[\"jour\"] == jour and se_chevauchent(r[\"heure\"], heure))\n    return round(occupees / total * 100)\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "[choisir_table(T, R, date(2026, 12, 24), '20:00', 2), choisir_table(T, R, date(2026, 12, 24), '20:00', 3)]",
              "setup": "from datetime import date\nT = {1: 2, 2: 2, 3: 4, 4: 6}\nR = [{'table': 1, 'jour': date(2026, 12, 24), 'heure': '19:30'}, {'table': 3, 'jour': date(2026, 12, 24), 'heure': '20:00'}]",
              "expect": "[2, 4]"
            },
            {
              "call": "[choisir_table(T, R, date(2026, 12, 24), '21:30', 2), choisir_table(T, R, date(2026, 12, 25), '20:00', 4)]",
              "setup": "from datetime import date\nT = {1: 2, 2: 2, 3: 4, 4: 6}\nR = [{'table': 1, 'jour': date(2026, 12, 24), 'heure': '19:30'}, {'table': 3, 'jour': date(2026, 12, 24), 'heure': '20:00'}]",
              "expect": "[1, 3]"
            },
            {
              "call": "choisir_table(T, R, date(2026, 12, 24), '20:00', 7)",
              "setup": "from datetime import date\nT = {1: 2, 2: 2, 3: 4, 4: 6}\nR = [{'table': 1, 'jour': date(2026, 12, 24), 'heure': '19:30'}, {'table': 3, 'jour': date(2026, 12, 24), 'heure': '20:00'}]",
              "expect": "None"
            },
            {
              "call": "[taux_remplissage(T, R, date(2026, 12, 24), '20:00'), taux_remplissage(T, R, date(2026, 12, 24), '22:00')]",
              "setup": "from datetime import date\nT = {1: 2, 2: 2, 3: 4, 4: 6}\nR = [{'table': 1, 'jour': date(2026, 12, 24), 'heure': '19:30'}, {'table': 3, 'jour': date(2026, 12, 24), 'heure': '20:00'}]",
              "expect": "[43, 0]"
            }
          ]
        }
      },
      {
        "id": "s29-c3",
        "type": "projet",
        "title": "Projet 13 · Le restaurant et ses réservations",
        "prompt": "`creneaux`, `se_chevauchent` et `choisir_table` sont fournies. Écris l'exception **`ReservationImpossible`** et la classe **`Restaurant(nom, tables, ouverture=\"19:00\", fermeture=\"23:00\", generer_code=None)`** : attributs `nom`, `tables`, `horaires` (les créneaux), `reservations` (liste) ; `generer_code` est une fonction sans argument (par défaut `secrets.token_hex(3).upper()`).\n- `reserver(nom, telephone, jour, heure, personnes, aujourd_hui)` : lève `ReservationImpossible` avec `\"Le nom est obligatoire.\"`, `\"De 1 à 12 personnes par réservation.\"`, `\"Cette date est passée.\"`, `\"Créneau indisponible.\"` ou `\"Complet à cette heure-là.\"` ; sinon enregistre et renvoie `{\"code\", \"nom\", \"telephone\", \"jour\", \"heure\", \"personnes\", \"table\"}` ;\n- `annuler(code)` : retire et renvoie la réservation (code accepté en minuscules), `KeyError` si inconnu ;\n- `confirmation(reservation)` : `\"Le Bistrot du Port : table pour 2 le 24/12/2026 à 20:00, au nom de Awa Diop. Code d'annulation : A1B2C3\"`.",
        "starter": "from datetime import datetime, timedelta\n\n\ndef creneaux(ouverture, fermeture, pas=30, duree_repas=90):\n    \"\"\"Les heures de réservation possibles : de l'ouverture jusqu'à ce que le repas se termine avant la fermeture.\"\"\"\n    debut = datetime.strptime(ouverture, \"%H:%M\")\n    fin = datetime.strptime(fermeture, \"%H:%M\")\n    if fin <= debut:\n        fin += timedelta(days=1)  # service qui finit après minuit\n    resultat = []\n    t = debut\n    while t + timedelta(minutes=duree_repas) <= fin:\n        resultat.append(t.strftime(\"%H:%M\"))\n        t += timedelta(minutes=pas)\n    return resultat\n\n\ndef se_chevauchent(heure_a, heure_b, duree_repas=90):\n    \"\"\"Deux réservations sur la même table se gênent si leurs créneaux sont à moins d'un repas d'écart.\"\"\"\n    a = datetime.strptime(heure_a, \"%H:%M\")\n    b = datetime.strptime(heure_b, \"%H:%M\")\n    return abs((a - b).total_seconds()) < duree_repas * 60\n\n\ndef choisir_table(tables, reservations, jour, heure, personnes):\n    \"\"\"La plus petite table libre assez grande (à capacité égale, le plus petit numéro), ou None.\n    tables : {numero: places} ; reservations : liste de dictionnaires avec table, jour, heure.\"\"\"\n    occupees = {r[\"table\"] for r in reservations if r[\"jour\"] == jour and se_chevauchent(r[\"heure\"], heure)}\n    candidates = [(places, numero) for numero, places in tables.items() if places >= personnes and numero not in occupees]\n    if not candidates:\n        return None\n    return min(candidates)[1]\n\n\ndef taux_remplissage(tables, reservations, jour, heure):\n    \"\"\"Pourcentage des places occupées à ce moment-là (arrondi à l'entier).\"\"\"\n    total = sum(tables.values())\n    occupees = sum(tables[r[\"table\"]] for r in reservations if r[\"jour\"] == jour and se_chevauchent(r[\"heure\"], heure))\n    return round(occupees / total * 100)\n\n\n",
        "hints": [
          "Les tests injectent `generer_code` pour obtenir des codes prévisibles : c'est encore l'injection de dépendance.",
          "Vérifie les règles dans l'ordre de l'énoncé, puis cherche une table.",
          "`self.generer_code = generer_code or (lambda: secrets.token_hex(3).upper())`."
        ],
        "solution": "def choisir_table(tables, reservations, jour, heure, personnes):\n    \"\"\"La plus petite table libre assez grande (à capacité égale, le plus petit numéro), ou None.\n    tables : {numero: places} ; reservations : liste de dictionnaires avec table, jour, heure.\"\"\"\n    occupees = {r[\"table\"] for r in reservations if r[\"jour\"] == jour and se_chevauchent(r[\"heure\"], heure)}\n    candidates = [(places, numero) for numero, places in tables.items() if places >= personnes and numero not in occupees]\n    if not candidates:\n        return None\n    return min(candidates)[1]\n\n\ndef taux_remplissage(tables, reservations, jour, heure):\n    \"\"\"Pourcentage des places occupées à ce moment-là (arrondi à l'entier).\"\"\"\n    total = sum(tables.values())\n    occupees = sum(tables[r[\"table\"]] for r in reservations if r[\"jour\"] == jour and se_chevauchent(r[\"heure\"], heure))\n    return round(occupees / total * 100)\n\n\nfrom datetime import datetime, timedelta\n\n\ndef creneaux(ouverture, fermeture, pas=30, duree_repas=90):\n    \"\"\"Les heures de réservation possibles : de l'ouverture jusqu'à ce que le repas se termine avant la fermeture.\"\"\"\n    debut = datetime.strptime(ouverture, \"%H:%M\")\n    fin = datetime.strptime(fermeture, \"%H:%M\")\n    if fin <= debut:\n        fin += timedelta(days=1)  # service qui finit après minuit\n    resultat = []\n    t = debut\n    while t + timedelta(minutes=duree_repas) <= fin:\n        resultat.append(t.strftime(\"%H:%M\"))\n        t += timedelta(minutes=pas)\n    return resultat\n\n\ndef se_chevauchent(heure_a, heure_b, duree_repas=90):\n    \"\"\"Deux réservations sur la même table se gênent si leurs créneaux sont à moins d'un repas d'écart.\"\"\"\n    a = datetime.strptime(heure_a, \"%H:%M\")\n    b = datetime.strptime(heure_b, \"%H:%M\")\n    return abs((a - b).total_seconds()) < duree_repas * 60\n\n\nimport secrets\nfrom datetime import date\n\n\nclass ReservationImpossible(Exception):\n    pass\n\n\nclass Restaurant:\n    def __init__(self, nom, tables, ouverture=\"19:00\", fermeture=\"23:00\", generer_code=None):\n        self.nom = nom\n        self.tables = tables\n        self.horaires = creneaux(ouverture, fermeture)\n        self.reservations = []\n        self.generer_code = generer_code or (lambda: secrets.token_hex(3).upper())\n\n    def reserver(self, nom, telephone, jour, heure, personnes, aujourd_hui):\n        if not nom.strip():\n            raise ReservationImpossible(\"Le nom est obligatoire.\")\n        if not 1 <= personnes <= 12:\n            raise ReservationImpossible(\"De 1 à 12 personnes par réservation.\")\n        if jour < aujourd_hui:\n            raise ReservationImpossible(\"Cette date est passée.\")\n        if heure not in self.horaires:\n            raise ReservationImpossible(\"Créneau indisponible.\")\n        table = choisir_table(self.tables, self.reservations, jour, heure, personnes)\n        if table is None:\n            raise ReservationImpossible(\"Complet à cette heure-là.\")\n        reservation = {\"code\": self.generer_code(), \"nom\": nom.strip(), \"telephone\": telephone,\n                       \"jour\": jour, \"heure\": heure, \"personnes\": personnes, \"table\": table}\n        self.reservations.append(reservation)\n        return reservation\n\n    def annuler(self, code):\n        for r in self.reservations:\n            if r[\"code\"] == code.strip().upper():\n                self.reservations.remove(r)\n                return r\n        raise KeyError(code)\n\n    def confirmation(self, reservation):\n        jour = reservation[\"jour\"].strftime(\"%d/%m/%Y\")\n        return (f\"{self.nom} : table pour {reservation['personnes']} le {jour} à {reservation['heure']}, \"\n                f\"au nom de {reservation['nom']}. Code d'annulation : {reservation['code']}\")\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "x",
              "setup": "from datetime import date\ncodes = iter(['A1B2C3', 'D4E5F6', 'G7H8I9'])\nr = Restaurant('Le Bistrot du Port', {1: 2, 2: 4}, generer_code=lambda: next(codes))\nx = r.reserver('Awa Diop', '0612345678', date(2026, 12, 24), '20:00', 2, date(2026, 12, 13))",
              "expect": "{'code': 'A1B2C3', 'nom': 'Awa Diop', 'telephone': '0612345678', 'jour': date(2026, 12, 24), 'heure': '20:00', 'personnes': 2, 'table': 1}"
            },
            {
              "call": "r.confirmation(x)",
              "setup": "from datetime import date\ncodes = iter(['A1B2C3', 'D4E5F6', 'G7H8I9'])\nr = Restaurant('Le Bistrot du Port', {1: 2, 2: 4}, generer_code=lambda: next(codes))\nx = r.reserver('Awa Diop', '0612345678', date(2026, 12, 24), '20:00', 2, date(2026, 12, 13))",
              "expect": "\"Le Bistrot du Port : table pour 2 le 24/12/2026 à 20:00, au nom de Awa Diop. Code d'annulation : A1B2C3\""
            },
            {
              "call": "r.reserver('Marc', '06', date(2026, 12, 24), '20:30', 2, date(2026, 12, 13))['table']",
              "setup": "from datetime import date\ncodes = iter(['A1B2C3', 'D4E5F6', 'G7H8I9'])\nr = Restaurant('Le Bistrot du Port', {1: 2, 2: 4}, generer_code=lambda: next(codes))\nx = r.reserver('Awa Diop', '0612345678', date(2026, 12, 24), '20:00', 2, date(2026, 12, 13))",
              "expect": "2"
            },
            {
              "call": "r.reserver('Léa', '06', date(2026, 12, 24), '20:30', 13, date(2026, 12, 13))",
              "setup": "from datetime import date\ncodes = iter(['A1B2C3', 'D4E5F6', 'G7H8I9'])\nr = Restaurant('Le Bistrot du Port', {1: 2, 2: 4}, generer_code=lambda: next(codes))\nx = r.reserver('Awa Diop', '0612345678', date(2026, 12, 24), '20:00', 2, date(2026, 12, 13))",
              "raises": "ReservationImpossible"
            },
            {
              "call": "r.reserver('Léa', '06', date(2026, 12, 1), '20:00', 2, date(2026, 12, 13))",
              "setup": "from datetime import date\ncodes = iter(['A1B2C3', 'D4E5F6', 'G7H8I9'])\nr = Restaurant('Le Bistrot du Port', {1: 2, 2: 4}, generer_code=lambda: next(codes))\nx = r.reserver('Awa Diop', '0612345678', date(2026, 12, 24), '20:00', 2, date(2026, 12, 13))",
              "raises": "ReservationImpossible"
            },
            {
              "call": "r.reserver('Léa', '06', date(2026, 12, 24), '20:15', 2, date(2026, 12, 13))",
              "setup": "from datetime import date\ncodes = iter(['A1B2C3', 'D4E5F6', 'G7H8I9'])\nr = Restaurant('Le Bistrot du Port', {1: 2, 2: 4}, generer_code=lambda: next(codes))\nx = r.reserver('Awa Diop', '0612345678', date(2026, 12, 24), '20:00', 2, date(2026, 12, 13))",
              "raises": "ReservationImpossible"
            },
            {
              "call": "[r.annuler('a1b2c3')['nom'], len(r.reservations)]",
              "setup": "from datetime import date\ncodes = iter(['A1B2C3', 'D4E5F6', 'G7H8I9'])\nr = Restaurant('Le Bistrot du Port', {1: 2, 2: 4}, generer_code=lambda: next(codes))\nx = r.reserver('Awa Diop', '0612345678', date(2026, 12, 24), '20:00', 2, date(2026, 12, 13))",
              "expect": "['Awa Diop', 0]"
            },
            {
              "call": "r.annuler('ZZZ')",
              "setup": "from datetime import date\ncodes = iter(['A1B2C3', 'D4E5F6', 'G7H8I9'])\nr = Restaurant('Le Bistrot du Port', {1: 2, 2: 4}, generer_code=lambda: next(codes))\nx = r.reserver('Awa Diop', '0612345678', date(2026, 12, 24), '20:00', 2, date(2026, 12, 13))",
              "raises": "KeyError"
            },
            {
              "call": "len(Restaurant('X', {1: 2}).reserver('A', '0', date(2026, 12, 24), '19:00', 1, date(2026, 12, 1))['code'])",
              "setup": "from datetime import date",
              "expect": "6"
            }
          ]
        }
      },
      {
        "id": "s29-c4",
        "type": "projet",
        "title": "Projet 13 · L'API JSON de réservation",
        "prompt": "Tout le cœur métier est fourni. Écris les fonctions appelées par les routes Flask (elles renvoient `(corps, code HTTP)`) :\n- `api_reserver(restaurant, donnees, aujourd_hui)` : `donnees` contient des textes (`nom`, `telephone`, `jour` au format `AAAA-MM-JJ`, `heure`, `personnes`).\n  - champs absents ou vides : `({\"erreur\": \"Champs manquants : telephone, heure\"}, 400)` (dans l'ordre nom, telephone, jour, heure, personnes) ;\n  - date ou nombre illisible : `({\"erreur\": \"Date ou nombre de personnes invalide.\"}, 400)` ;\n  - `ReservationImpossible` : `({\"erreur\": message}, 409)` si c'est complet, sinon `422` ;\n  - succès : `({\"code\", \"table\", \"message\" (la confirmation)}, 201)` ;\n- `api_disponibilites(restaurant, jour_texte, personnes)` : `({\"jour\", \"personnes\", \"creneaux\": [heures où une table convient]}, 200)`.",
        "starter": "from datetime import datetime, timedelta\n\n\ndef creneaux(ouverture, fermeture, pas=30, duree_repas=90):\n    \"\"\"Les heures de réservation possibles : de l'ouverture jusqu'à ce que le repas se termine avant la fermeture.\"\"\"\n    debut = datetime.strptime(ouverture, \"%H:%M\")\n    fin = datetime.strptime(fermeture, \"%H:%M\")\n    if fin <= debut:\n        fin += timedelta(days=1)  # service qui finit après minuit\n    resultat = []\n    t = debut\n    while t + timedelta(minutes=duree_repas) <= fin:\n        resultat.append(t.strftime(\"%H:%M\"))\n        t += timedelta(minutes=pas)\n    return resultat\n\n\ndef se_chevauchent(heure_a, heure_b, duree_repas=90):\n    \"\"\"Deux réservations sur la même table se gênent si leurs créneaux sont à moins d'un repas d'écart.\"\"\"\n    a = datetime.strptime(heure_a, \"%H:%M\")\n    b = datetime.strptime(heure_b, \"%H:%M\")\n    return abs((a - b).total_seconds()) < duree_repas * 60\n\n\ndef choisir_table(tables, reservations, jour, heure, personnes):\n    \"\"\"La plus petite table libre assez grande (à capacité égale, le plus petit numéro), ou None.\n    tables : {numero: places} ; reservations : liste de dictionnaires avec table, jour, heure.\"\"\"\n    occupees = {r[\"table\"] for r in reservations if r[\"jour\"] == jour and se_chevauchent(r[\"heure\"], heure)}\n    candidates = [(places, numero) for numero, places in tables.items() if places >= personnes and numero not in occupees]\n    if not candidates:\n        return None\n    return min(candidates)[1]\n\n\ndef taux_remplissage(tables, reservations, jour, heure):\n    \"\"\"Pourcentage des places occupées à ce moment-là (arrondi à l'entier).\"\"\"\n    total = sum(tables.values())\n    occupees = sum(tables[r[\"table\"]] for r in reservations if r[\"jour\"] == jour and se_chevauchent(r[\"heure\"], heure))\n    return round(occupees / total * 100)\n\n\nimport secrets\nfrom datetime import date\n\n\nclass ReservationImpossible(Exception):\n    pass\n\n\nclass Restaurant:\n    def __init__(self, nom, tables, ouverture=\"19:00\", fermeture=\"23:00\", generer_code=None):\n        self.nom = nom\n        self.tables = tables\n        self.horaires = creneaux(ouverture, fermeture)\n        self.reservations = []\n        self.generer_code = generer_code or (lambda: secrets.token_hex(3).upper())\n\n    def reserver(self, nom, telephone, jour, heure, personnes, aujourd_hui):\n        if not nom.strip():\n            raise ReservationImpossible(\"Le nom est obligatoire.\")\n        if not 1 <= personnes <= 12:\n            raise ReservationImpossible(\"De 1 à 12 personnes par réservation.\")\n        if jour < aujourd_hui:\n            raise ReservationImpossible(\"Cette date est passée.\")\n        if heure not in self.horaires:\n            raise ReservationImpossible(\"Créneau indisponible.\")\n        table = choisir_table(self.tables, self.reservations, jour, heure, personnes)\n        if table is None:\n            raise ReservationImpossible(\"Complet à cette heure-là.\")\n        reservation = {\"code\": self.generer_code(), \"nom\": nom.strip(), \"telephone\": telephone,\n                       \"jour\": jour, \"heure\": heure, \"personnes\": personnes, \"table\": table}\n        self.reservations.append(reservation)\n        return reservation\n\n    def annuler(self, code):\n        for r in self.reservations:\n            if r[\"code\"] == code.strip().upper():\n                self.reservations.remove(r)\n                return r\n        raise KeyError(code)\n\n    def confirmation(self, reservation):\n        jour = reservation[\"jour\"].strftime(\"%d/%m/%Y\")\n        return (f\"{self.nom} : table pour {reservation['personnes']} le {jour} à {reservation['heure']}, \"\n                f\"au nom de {reservation['nom']}. Code d'annulation : {reservation['code']}\")\n\n\n",
        "hints": [
          "`str(donnees.get(c, \"\")).strip()` est vide pour un champ absent ou rempli d'espaces.",
          "`date.fromisoformat` et `int` lèvent `ValueError` : un seul `try` pour les deux.",
          "Dans Flask : `corps, code = api_reserver(...)` puis `return jsonify(corps), code`."
        ],
        "solution": "import secrets\nfrom datetime import date\n\n\nclass ReservationImpossible(Exception):\n    pass\n\n\nclass Restaurant:\n    def __init__(self, nom, tables, ouverture=\"19:00\", fermeture=\"23:00\", generer_code=None):\n        self.nom = nom\n        self.tables = tables\n        self.horaires = creneaux(ouverture, fermeture)\n        self.reservations = []\n        self.generer_code = generer_code or (lambda: secrets.token_hex(3).upper())\n\n    def reserver(self, nom, telephone, jour, heure, personnes, aujourd_hui):\n        if not nom.strip():\n            raise ReservationImpossible(\"Le nom est obligatoire.\")\n        if not 1 <= personnes <= 12:\n            raise ReservationImpossible(\"De 1 à 12 personnes par réservation.\")\n        if jour < aujourd_hui:\n            raise ReservationImpossible(\"Cette date est passée.\")\n        if heure not in self.horaires:\n            raise ReservationImpossible(\"Créneau indisponible.\")\n        table = choisir_table(self.tables, self.reservations, jour, heure, personnes)\n        if table is None:\n            raise ReservationImpossible(\"Complet à cette heure-là.\")\n        reservation = {\"code\": self.generer_code(), \"nom\": nom.strip(), \"telephone\": telephone,\n                       \"jour\": jour, \"heure\": heure, \"personnes\": personnes, \"table\": table}\n        self.reservations.append(reservation)\n        return reservation\n\n    def annuler(self, code):\n        for r in self.reservations:\n            if r[\"code\"] == code.strip().upper():\n                self.reservations.remove(r)\n                return r\n        raise KeyError(code)\n\n    def confirmation(self, reservation):\n        jour = reservation[\"jour\"].strftime(\"%d/%m/%Y\")\n        return (f\"{self.nom} : table pour {reservation['personnes']} le {jour} à {reservation['heure']}, \"\n                f\"au nom de {reservation['nom']}. Code d'annulation : {reservation['code']}\")\n\n\ndef choisir_table(tables, reservations, jour, heure, personnes):\n    \"\"\"La plus petite table libre assez grande (à capacité égale, le plus petit numéro), ou None.\n    tables : {numero: places} ; reservations : liste de dictionnaires avec table, jour, heure.\"\"\"\n    occupees = {r[\"table\"] for r in reservations if r[\"jour\"] == jour and se_chevauchent(r[\"heure\"], heure)}\n    candidates = [(places, numero) for numero, places in tables.items() if places >= personnes and numero not in occupees]\n    if not candidates:\n        return None\n    return min(candidates)[1]\n\n\ndef taux_remplissage(tables, reservations, jour, heure):\n    \"\"\"Pourcentage des places occupées à ce moment-là (arrondi à l'entier).\"\"\"\n    total = sum(tables.values())\n    occupees = sum(tables[r[\"table\"]] for r in reservations if r[\"jour\"] == jour and se_chevauchent(r[\"heure\"], heure))\n    return round(occupees / total * 100)\n\n\nfrom datetime import datetime, timedelta\n\n\ndef creneaux(ouverture, fermeture, pas=30, duree_repas=90):\n    \"\"\"Les heures de réservation possibles : de l'ouverture jusqu'à ce que le repas se termine avant la fermeture.\"\"\"\n    debut = datetime.strptime(ouverture, \"%H:%M\")\n    fin = datetime.strptime(fermeture, \"%H:%M\")\n    if fin <= debut:\n        fin += timedelta(days=1)  # service qui finit après minuit\n    resultat = []\n    t = debut\n    while t + timedelta(minutes=duree_repas) <= fin:\n        resultat.append(t.strftime(\"%H:%M\"))\n        t += timedelta(minutes=pas)\n    return resultat\n\n\ndef se_chevauchent(heure_a, heure_b, duree_repas=90):\n    \"\"\"Deux réservations sur la même table se gênent si leurs créneaux sont à moins d'un repas d'écart.\"\"\"\n    a = datetime.strptime(heure_a, \"%H:%M\")\n    b = datetime.strptime(heure_b, \"%H:%M\")\n    return abs((a - b).total_seconds()) < duree_repas * 60\n\n\nfrom datetime import date\n\n\ndef api_reserver(restaurant, donnees, aujourd_hui):\n    \"\"\"Comme la route POST /api/reservations : renvoie (corps JSON, code HTTP).\"\"\"\n    manquants = [c for c in (\"nom\", \"telephone\", \"jour\", \"heure\", \"personnes\") if not str(donnees.get(c, \"\")).strip()]\n    if manquants:\n        return {\"erreur\": \"Champs manquants : \" + \", \".join(manquants)}, 400\n    try:\n        jour = date.fromisoformat(donnees[\"jour\"])\n        personnes = int(donnees[\"personnes\"])\n    except ValueError:\n        return {\"erreur\": \"Date ou nombre de personnes invalide.\"}, 400\n    try:\n        r = restaurant.reserver(donnees[\"nom\"], donnees[\"telephone\"], jour, donnees[\"heure\"], personnes, aujourd_hui)\n    except ReservationImpossible as e:\n        code = 409 if \"Complet\" in str(e) else 422\n        return {\"erreur\": str(e)}, code\n    return {\"code\": r[\"code\"], \"table\": r[\"table\"], \"message\": restaurant.confirmation(r)}, 201\n\n\ndef api_disponibilites(restaurant, jour_texte, personnes):\n    \"\"\"Comme GET /api/disponibilites?jour=…&personnes=… : les créneaux où une table convient.\"\"\"\n    jour = date.fromisoformat(jour_texte)\n    libres = [h for h in restaurant.horaires\n              if choisir_table(restaurant.tables, restaurant.reservations, jour, h, personnes) is not None]\n    return {\"jour\": jour_texte, \"personnes\": personnes, \"creneaux\": libres}, 200\n",
        "test": {
          "kind": "func",
          "cases": [
            {
              "call": "api_reserver(r, {'nom': 'Marc', 'telephone': '06', 'jour': '2026-12-24', 'heure': '20:00', 'personnes': '3'}, A)",
              "setup": "from datetime import date\ncodes = iter(['A1B2C3', 'D4E5F6', 'G7H8I9'])\nr = Restaurant('Le Bistrot du Port', {1: 2, 2: 4}, generer_code=lambda: next(codes))\nx = r.reserver('Awa Diop', '0612345678', date(2026, 12, 24), '20:00', 2, date(2026, 12, 13))\nA = date(2026, 12, 13)",
              "expect": "({'code': 'D4E5F6', 'table': 2, 'message': \"Le Bistrot du Port : table pour 3 le 24/12/2026 à 20:00, au nom de Marc. Code d'annulation : D4E5F6\"}, 201)"
            },
            {
              "call": "api_reserver(r, {'nom': 'Léa', 'telephone': '06', 'jour': '2026-12-24', 'heure': '20:30', 'personnes': '2'}, A)",
              "setup": "from datetime import date\ncodes = iter(['A1B2C3', 'D4E5F6', 'G7H8I9'])\nr = Restaurant('Le Bistrot du Port', {1: 2, 2: 4}, generer_code=lambda: next(codes))\nx = r.reserver('Awa Diop', '0612345678', date(2026, 12, 24), '20:00', 2, date(2026, 12, 13))\nA = date(2026, 12, 13)\napi_reserver(r, {'nom': 'Marc', 'telephone': '06', 'jour': '2026-12-24', 'heure': '20:00', 'personnes': '3'}, A)",
              "expect": "({'erreur': 'Complet à cette heure-là.'}, 409)"
            },
            {
              "call": "api_reserver(r, {'nom': 'Tom', 'telephone': ' ', 'jour': '2026-12-24'}, A)",
              "setup": "from datetime import date\ncodes = iter(['A1B2C3', 'D4E5F6', 'G7H8I9'])\nr = Restaurant('Le Bistrot du Port', {1: 2, 2: 4}, generer_code=lambda: next(codes))\nx = r.reserver('Awa Diop', '0612345678', date(2026, 12, 24), '20:00', 2, date(2026, 12, 13))\nA = date(2026, 12, 13)",
              "expect": "({'erreur': 'Champs manquants : telephone, heure, personnes'}, 400)"
            },
            {
              "call": "api_reserver(r, {'nom': 'Tom', 'telephone': '06', 'jour': '24/12', 'heure': '20:00', 'personnes': '2'}, A)",
              "setup": "from datetime import date\ncodes = iter(['A1B2C3', 'D4E5F6', 'G7H8I9'])\nr = Restaurant('Le Bistrot du Port', {1: 2, 2: 4}, generer_code=lambda: next(codes))\nx = r.reserver('Awa Diop', '0612345678', date(2026, 12, 24), '20:00', 2, date(2026, 12, 13))\nA = date(2026, 12, 13)",
              "expect": "({'erreur': 'Date ou nombre de personnes invalide.'}, 400)"
            },
            {
              "call": "api_reserver(r, {'nom': 'Tom', 'telephone': '06', 'jour': '2026-12-01', 'heure': '20:00', 'personnes': '2'}, A)",
              "setup": "from datetime import date\ncodes = iter(['A1B2C3', 'D4E5F6', 'G7H8I9'])\nr = Restaurant('Le Bistrot du Port', {1: 2, 2: 4}, generer_code=lambda: next(codes))\nx = r.reserver('Awa Diop', '0612345678', date(2026, 12, 24), '20:00', 2, date(2026, 12, 13))\nA = date(2026, 12, 13)",
              "expect": "({'erreur': 'Cette date est passée.'}, 422)"
            },
            {
              "call": "api_disponibilites(r, '2026-12-24', 2)",
              "setup": "from datetime import date\ncodes = iter(['A1B2C3', 'D4E5F6', 'G7H8I9'])\nr = Restaurant('Le Bistrot du Port', {1: 2, 2: 4}, generer_code=lambda: next(codes))\nx = r.reserver('Awa Diop', '0612345678', date(2026, 12, 24), '20:00', 2, date(2026, 12, 13))\nA = date(2026, 12, 13)\napi_reserver(r, {'nom': 'Marc', 'telephone': '06', 'jour': '2026-12-24', 'heure': '20:00', 'personnes': '3'}, A)",
              "expect": "({'jour': '2026-12-24', 'personnes': 2, 'creneaux': ['21:30']}, 200)"
            }
          ]
        }
      }
    ]
  },
  {
    id: "s23", phase: 5, label: "Section 29", book: "Projet 14",
    title: "Projet 14 : Générateur de portfolio et mise en ligne",
    goal: "Construire de A à Z votre propre site portfolio avec un générateur de site statique écrit en Python, puis le mettre en ligne automatiquement avec GitHub Actions.",
    lesson: {"points":["**Mise en situation** : Tu as maintenant une dizaine de projets solides, mais ils dorment dans des dépôts GitHub que les recruteurs n'ouvriront jamais. Un recruteur passe en moyenne moins d'une minute sur une candidature : sans vitrine claire, ton travail reste invisible. Pour ce projet final, tu écris ton propre générateur de site en Python, qui transforme tes fiches projets en portfolio professionnel, et tu le mets en ligne automatiquement à chaque mise à jour.","**Les mots à connaître** : **Portfolio** : un site personnel qui présente tes projets, tes compétences et comment te contacter. · **Générateur de site statique** : un programme qui fabrique des pages HTML à partir de données et de gabarits, une fois pour toutes. · **GitHub Pages** : un hébergement gratuit de sites statiques directement depuis un dépôt GitHub. · **GitHub Actions** : des tâches automatiques (tests, génération, publication) lancées à chaque `git push`.","**Le projet final** : un générateur de site statique, comme ceux qu'utilisent les pros (Pelican, Hugo). Vos projets sont décrits dans `projets.json`, vos pages en Markdown ; une commande produit un dossier `site/` en HTML pur.","**Des données propres** : chaque fiche projet a un titre, une date, une description courte, des technologies et un lien. On les **valide** avant de générer, pour ne jamais publier une page cassée.","**Les gabarits Jinja** : `base.html` contient l'en-tête et le pied de page, `index.html` et `projet.html` en héritent. Jinja échappe le HTML automatiquement : un titre avec `<` ne casse pas la page.","**Un peu de Markdown maison** : titres, gras, liens et listes suffisent pour une page « À propos ». Le coder soi-même est un excellent exercice ; la bibliothèque `markdown` prend le relais ensuite.","**Des chiffres vivants** : l'API publique de GitHub (`https://api.github.com/users/<pseudo>/repos`) donne vos dépôts, leurs langages et leurs étoiles, pour une section « En chiffres ».","**La mise en ligne** : un workflow GitHub Actions lance les tests, génère le site et le publie sur **GitHub Pages** à chaque `git push`. Ajoutez votre nom de domaine si vous en avez un, et mettez le lien sur votre CV."],"example":"# .github/workflows/publier.yml (extrait)\n# on: push\n# jobs:\n#   publier:\n#     runs-on: ubuntu-latest\n#     steps:\n#       - uses: actions/checkout@v4\n#       - uses: actions/setup-python@v5\n#       - run: pip install -r requirements.txt && pytest\n#       - run: python -m portfolio generer --sortie site\n#       - uses: actions/upload-pages-artifact@v3\n#         with: { path: site }\n#       - uses: actions/deploy-pages@v4\n\nimport json\nfrom pathlib import Path\n\nprojets = json.loads(Path(\"projets.json\").read_text(encoding=\"utf-8\"))\nprint(len(projets), \"projets à publier\")"},
    vscode: {"todo":"Crée le dépôt portfolio : projets.json (tes meilleurs projets parmi les 13), pages/a-propos.md, gabarits/, portfolio/ (fiches.py, markdown.py, github.py, generateur.py, __main__.py) et tests/. Code et vérifie ici chaque brique, puis ajoute le workflow GitHub Actions, active GitHub Pages et partage le lien.","git":"git switch -c generateur\ngit add portfolio gabarits pages projets.json tests .github\ngit commit -m \"Générateur de site et déploiement GitHub Pages\"\ngit push -u origin generateur\n# après le merge : git tag v1.0.0 && git push --tags"},
    challenges: [
      {
        id: "s23-c1", type: "exercice", title: "Projet 14 · Des fiches projets valides et des adresses propres",
        prompt: "**Mise en situation**\nTu as maintenant une dizaine de projets solides, mais ils dorment dans des dépôts GitHub que les recruteurs n'ouvriront jamais. Un recruteur passe en moyenne moins d'une minute sur une candidature : sans vitrine claire, ton travail reste invisible. Pour ce projet final, tu écris ton propre générateur de site en Python, qui transforme tes fiches projets en portfolio professionnel, et tu le mets en ligne automatiquement à chaque mise à jour.\n\n**Les mots à connaître**\n- **Portfolio** : un site personnel qui présente tes projets, tes compétences et comment te contacter.\n- **Générateur de site statique** : un programme qui fabrique des pages HTML à partir de données et de gabarits, une fois pour toutes.\n- **GitHub Pages** : un hébergement gratuit de sites statiques directement depuis un dépôt GitHub.\n- **GitHub Actions** : des tâches automatiques (tests, génération, publication) lancées à chaque `git push`.\n\n**Ce que ton programme doit faire**\nÉcris `valider_fiche(fiche)` qui renvoie la liste des erreurs (vide si tout va bien), dans cet ordre :\n- `\"Le titre est obligatoire.\"` (absent ou vide après `strip`) ;\n- `\"La description est obligatoire.\"`, ou `\"La description dépasse 160 caractères.\"` ;\n- `\"Indique au moins une technologie.\"` (`technologies` doit être une liste non vide) ;\n- `\"Le lien doit commencer par https://.\"`.\nPuis `slugifier(titre)` : sans accents, en minuscules, chaque suite de caractères qui ne sont ni lettres `a-z` ni chiffres devient un seul `-`, sans `-` au début ni à la fin. `\"Neon Escape : le jeu !\"` → `\"neon-escape-le-jeu\"`.",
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
        id: "s23-c2", type: "exercice", title: "Projet 14 · Trier, filtrer et compter les technologies",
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
        id: "s23-c3", type: "projet", title: "Projet 14 · Votre propre convertisseur Markdown",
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
        id: "s23-c4", type: "exercice", title: "Projet 14 · Vos chiffres GitHub",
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
        id: "s23-c5", type: "projet", title: "Projet 14 · Générer le site avec Jinja",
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
