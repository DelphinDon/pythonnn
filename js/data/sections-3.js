/* Pythonnn — Partie 4 du livre « Maîtriser Python » : les projets professionnels 1 à 4 (sections 16 à 19).
   Dans le navigateur, on vérifie le cœur logique de chaque projet (sans terminal, réseau ni fenêtre graphique). */
window.SECTIONS = window.SECTIONS || [];
(function () {
  const R = String.raw;
  const T = (call, expect, setup) => (setup ? { setup, call, expect } : { call, expect });
  const RAISE = (call, raises, setup) => (setup ? { setup, call, raises } : { call, raises });
  const F = (...cases) => ({ kind: "func", cases });

  /* Journal Git d'exemple, au format : git log --pretty=format:"%h|%an|%ad|%s" --date=short */
  const LOG = "LOG = '''a1b2c3d|Awa|2026-11-23|feat: ajoute la commande stats\\n9f8e7d6|Moussa|2026-11-23|fix: corrige le calcul des séries\\n5c4b3a2|Awa|2026-11-21|docs: complète le README\\n1a2b3c4|Awa|2026-11-20|feat(cli): option --top\\n7d6e5f4|Fatou|2026-11-19|test: couvre le parseur\\n3e2d1c0|Awa|2026-11-18|Premier commit'''";
  const COMMITS = LOG + "\ncommits = [analyser_ligne(l) for l in LOG.splitlines()]";

  const MODELE_LIGNE = R`from datetime import date


def analyser_ligne(ligne):
    morceaux = ligne.split("|", 3)
    if len(morceaux) != 4:
        raise ValueError(f"Ligne invalide : {ligne!r}")
    hash_court, auteur, jour, message = morceaux
    try:
        quand = date.fromisoformat(jour)
    except ValueError:
        raise ValueError(f"Ligne invalide : {ligne!r}") from None
    return {"hash": hash_court, "auteur": auteur.strip(), "date": quand, "message": message.strip()}
`;

  /* Grille d'exemple pour Neon Escape. */
  const GRILLE = "G = ['#########', '#S..#...#', '#.#.#.#.#', '#.#...#.#', '#.#####.#', '#.......#', '#########']";

  window.SECTIONS.push(
  /* ============================== SECTION 16 · Projet 1 : GitPulse */
  {
    id: "s16", phase: 4, label: "Section 16", book: "Projet 1",
    title: "Projet 1 : Analyse d'activité de dépôts Git",
    goal: "Créer un outil en ligne de commande qui analyse l'historique d'un dépôt Git, l'empaqueter proprement et le publier sur PyPI.",
    lesson: {"points":["**Mise en situation** : Une équipe de cinq développeurs travaille sur une application depuis un an. Le chef de projet doit préparer un bilan : qui contribue, à quel rythme, quels jours, et si les messages de commit respectent les règles de l'équipe. Il fait défiler l'historique Git à la main pendant des heures et oublie la moitié des chiffres. Ton outil en ligne de commande, `gitpulse`, lit l'historique d'un dépôt et produit ce bilan en une seconde. Tu le publieras ensuite sur PyPI pour que n'importe qui puisse l'installer.","**Les mots à connaître** : **Historique Git** : la liste de tous les commits d'un projet, avec leur auteur, leur date et leur message. · **Commit conventionnel** : un message qui commence par son type : `feat:` (nouveauté), `fix:` (correction), `docs:`… · **Outil en ligne de commande** : un programme lancé depuis le terminal avec des options, comme `gitpulse . --top 5`. · **PyPI** : le catalogue officiel des bibliothèques Python, d'où vient `pip install`.","**L'idée** : `gitpulse .` lit l'historique du dépôt courant et affiche qui contribue, quels jours, avec quelles séries, et quels types de commits. Un outil qu'on utilise vraiment, sur ses propres projets.","**Lire Git depuis Python** : `subprocess.run([\"git\", \"log\", \"--pretty=format:%h|%an|%ad|%s\", \"--date=short\"], capture_output=True, text=True, check=True)`. Une ligne par commit, des champs séparés par `|`.","**Séparer la logique de l'entrée-sortie** : `journal.py` transforme du texte en données, `stats.py` calcule, `cli.py` gère les arguments et l'affichage. La logique se teste sans Git ni terminal.","**argparse** : un argument positionnel (`depot`), des options (`--auteur`, `--depuis`, `--top`, `--format texte|json`), un `type=` pour convertir et valider, `choices=` pour limiter.","**Les commits conventionnels** : `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, éventuellement avec une portée `feat(cli):`. GitPulse les compte pour montrer la santé d'un projet.","**Publier sur PyPI** : un `pyproject.toml` (nom, version, dépendances, `[project.scripts] gitpulse = \"gitpulse.cli:main\"`), `python -m build`, puis `twine upload` (d'abord sur TestPyPI). N'importe qui peut ensuite faire `pip install gitpulse-votrenom`."],"example":"import subprocess\n\nsortie = subprocess.run(\n    [\"git\", \"log\", \"--pretty=format:%h|%an|%ad|%s\", \"--date=short\"],\n    capture_output=True, text=True, check=True,\n).stdout\n\nfor ligne in sortie.splitlines()[:3]:\n    hash_court, auteur, jour, message = ligne.split(\"|\", 3)\n    print(jour, auteur, \"→\", message)"},
    vscode: {
      todo: "Crée le dépôt gitpulse avec la structure src/gitpulse/ (journal.py, stats.py, cli.py, __main__.py), tests/ et pyproject.toml. Code et vérifie ici chaque brique, puis branche-les sur la vraie commande git log. Lance gitpulse sur tes propres dépôts, puis publie sur TestPyPI et enfin sur PyPI.",
      git: "git switch -c stats-auteurs\ngit add src tests pyproject.toml\ngit commit -m \"feat: statistiques par auteur et par jour\"\ngit push -u origin stats-auteurs\n# pull request, merge, puis : git tag v0.1.0 && git push --tags",
    },
    challenges: [
      {
        id: "s16-c1", type: "exercice", title: "Projet 1 · Lire une ligne du journal Git",
        prompt: "**Mise en situation**\nUne équipe de cinq développeurs travaille sur une application depuis un an. Le chef de projet doit préparer un bilan : qui contribue, à quel rythme, quels jours, et si les messages de commit respectent les règles de l'équipe. Il fait défiler l'historique Git à la main pendant des heures et oublie la moitié des chiffres. Ton outil en ligne de commande, `gitpulse`, lit l'historique d'un dépôt et produit ce bilan en une seconde. Tu le publieras ensuite sur PyPI pour que n'importe qui puisse l'installer.\n\n**Les mots à connaître**\n- **Historique Git** : la liste de tous les commits d'un projet, avec leur auteur, leur date et leur message.\n- **Commit conventionnel** : un message qui commence par son type : `feat:` (nouveauté), `fix:` (correction), `docs:`…\n- **Outil en ligne de commande** : un programme lancé depuis le terminal avec des options, comme `gitpulse . --top 5`.\n- **PyPI** : le catalogue officiel des bibliothèques Python, d'où vient `pip install`.\n\n**Ce que ton programme doit faire**\nChaque ligne de `git log --pretty=format:\"%h|%an|%ad|%s\" --date=short` ressemble à :\n`a1b2c3d|Awa|2026-11-23|feat: ajoute la commande stats`\nÉcris `analyser_ligne(ligne)` qui renvoie `{\"hash\", \"auteur\", \"date\", \"message\"}`, où `date` est un objet `datetime.date`. Le message peut lui-même contenir des `|` : coupe au plus 3 fois. Si la ligne n'a pas 4 champs ou si la date est invalide, lève `ValueError(\"Ligne invalide : …\")`.\nÉcris aussi `analyser_journal(texte)` qui renvoie la liste des commits et **ignore les lignes vides**.",
        starter: R`from datetime import date


def analyser_ligne(ligne):
    ...


def analyser_journal(texte):
    ...
`,
        hints: ["`ligne.split(\"|\", 3)` coupe au plus 3 fois : le message garde ses éventuels `|`.", "`date.fromisoformat(\"2026-11-23\")` lève déjà `ValueError` si la date est mauvaise. Rattrape-la pour lever ton propre message.", "`[analyser_ligne(l) for l in texte.splitlines() if l.strip()]`."],
        solution: MODELE_LIGNE + R`

def analyser_journal(texte):
    return [analyser_ligne(l) for l in texte.splitlines() if l.strip()]`,
        test: F(
          T("analyser_ligne('a1b2c3d|Awa|2026-11-23|feat: ajoute la commande stats')", "{'hash': 'a1b2c3d', 'auteur': 'Awa', 'date': date(2026, 11, 23), 'message': 'feat: ajoute la commande stats'}", "from datetime import date"),
          T("analyser_ligne('ff00aa1|Moussa|2026-01-02|fix: a|b|c')['message']", "'fix: a|b|c'"),
          RAISE("analyser_ligne('pas un commit')", "ValueError"),
          RAISE("analyser_ligne('a1|Awa|2026-13-45|oups')", "ValueError"),
          T("[c['auteur'] for c in analyser_journal(LOG + '\\n\\n')]", "['Awa', 'Moussa', 'Awa', 'Awa', 'Fatou', 'Awa']", LOG),
        ),
      },
      {
        id: "s16-c2", type: "projet", title: "Projet 1 · Qui contribue, et quels jours ?",
        prompt: "À partir d'une liste de commits (les dictionnaires de l'étape précédente) :\n- `stats_auteurs(commits)` renvoie une liste de tuples `(auteur, nombre, pourcentage)`, triée par nombre décroissant puis par nom ; le pourcentage est arrondi à **1 décimale** ;\n- `commits_par_jour(commits)` renvoie un dictionnaire avec **les 7 jours** dans l'ordre `\"lundi\"` … `\"dimanche\"` (0 pour un jour sans commit).\nUne liste vide donne `[]` pour les auteurs.",
        starter: MODELE_LIGNE + R`
from collections import Counter

JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"]


def stats_auteurs(commits):
    ...


def commits_par_jour(commits):
    ...
`,
        hints: ["`Counter(c[\"auteur\"] for c in commits)` compte les commits par auteur.", "Trie avec `key=lambda paire: (-paire[1], paire[0])`.", "`c[\"date\"].weekday()` vaut 0 pour lundi : `JOURS[c[\"date\"].weekday()]`. Pars de `{j: 0 for j in JOURS}`."],
        solution: MODELE_LIGNE + R`
from collections import Counter

JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"]


def stats_auteurs(commits):
    total = len(commits)
    compte = Counter(c["auteur"] for c in commits)
    paires = sorted(compte.items(), key=lambda paire: (-paire[1], paire[0]))
    return [(auteur, n, round(n * 100 / total, 1)) for auteur, n in paires]


def commits_par_jour(commits):
    resultat = {j: 0 for j in JOURS}
    for c in commits:
        resultat[JOURS[c["date"].weekday()]] += 1
    return resultat`,
        test: F(
          T("stats_auteurs(commits)", "[('Awa', 4, 66.7), ('Fatou', 1, 16.7), ('Moussa', 1, 16.7)]", COMMITS),
          T("commits_par_jour(commits)", "{'lundi': 2, 'mardi': 0, 'mercredi': 1, 'jeudi': 1, 'vendredi': 1, 'samedi': 1, 'dimanche': 0}", COMMITS),
          T("list(commits_par_jour([]).values())", "[0, 0, 0, 0, 0, 0, 0]"),
          T("stats_auteurs([])", "[]"),
        ),
      },
      {
        id: "s16-c3", type: "projet", title: "Projet 1 · Séries et commits conventionnels",
        prompt: "Deux indicateurs qui font la fierté de GitPulse :\n- `plus_longue_serie(commits)` renvoie `(longueur, debut, fin)` : le plus grand nombre de **jours consécutifs** avec au moins un commit, et ses dates (la première série trouvée en cas d'égalité, dans l'ordre chronologique). Sans commit : `(0, None, None)` ;\n- `types_commits(commits)` compte les types conventionnels `feat`, `fix`, `docs`, `test`, `refactor` (le préfixe avant `:` ou avant `(`, en minuscules). Tout le reste compte comme `\"autre\"`. Renvoie un dictionnaire **trié par nombre décroissant puis par nom**.",
        starter: MODELE_LIGNE + R`
from collections import Counter
from datetime import timedelta

TYPES = {"feat", "fix", "docs", "test", "refactor"}


def plus_longue_serie(commits):
    ...


def types_commits(commits):
    ...
`,
        hints: ["Garde les jours uniques triés : `jours = sorted({c[\"date\"] for c in commits})`.", "Parcours-les : si `jour == precedent + timedelta(days=1)`, la série continue ; sinon elle repart à 1.", "Le type : `re.match(r\"(\\w+)(\\(.*\\))?:\", message)` ou `message.split(\":\")[0].split(\"(\")[0]` si le message contient `:`."],
        solution: MODELE_LIGNE + R`
from collections import Counter
from datetime import timedelta

TYPES = {"feat", "fix", "docs", "test", "refactor"}


def plus_longue_serie(commits):
    jours = sorted({c["date"] for c in commits})
    if not jours:
        return (0, None, None)
    meilleure = (1, jours[0], jours[0])
    debut, longueur = jours[0], 1
    for precedent, jour in zip(jours, jours[1:]):
        if jour == precedent + timedelta(days=1):
            longueur += 1
        else:
            debut, longueur = jour, 1
        if longueur > meilleure[0]:
            meilleure = (longueur, debut, jour)
    return meilleure


def _type(message):
    if ":" not in message:
        return "autre"
    prefixe = message.split(":", 1)[0].split("(", 1)[0].strip().lower()
    return prefixe if prefixe in TYPES else "autre"


def types_commits(commits):
    compte = Counter(_type(c["message"]) for c in commits)
    return dict(sorted(compte.items(), key=lambda paire: (-paire[1], paire[0])))`,
        test: F(
          T("plus_longue_serie(commits)", "(4, date(2026, 11, 18), date(2026, 11, 21))", COMMITS + "\nfrom datetime import date"),
          T("plus_longue_serie([analyser_ligne('a|A|2026-12-31|x'), analyser_ligne('b|A|2027-01-01|y'), analyser_ligne('c|A|2027-01-05|z')])", "(2, date(2026, 12, 31), date(2027, 1, 1))", "from datetime import date"),
          T("plus_longue_serie([])", "(0, None, None)"),
          T("types_commits(commits)", "{'feat': 2, 'autre': 1, 'docs': 1, 'fix': 1, 'test': 1}", COMMITS),
          T("types_commits([analyser_ligne('a|A|2026-01-01|FIX(api): oups'), analyser_ligne('b|A|2026-01-01|wip: essai'), analyser_ligne('c|A|2026-01-01|refactor: propre')])", "{'autre': 1, 'fix': 1, 'refactor': 1}"),
        ),
      },
      {
        id: "s16-c4", type: "projet", title: "Projet 1 · La ligne de commande gitpulse",
        prompt: "Écris `creer_parseur()` qui renvoie un `argparse.ArgumentParser` (avec `prog=\"gitpulse\"`) acceptant :\n- `depot` : positionnel **facultatif**, `\".\"` par défaut ;\n- `--auteur` : filtre sur un auteur (`None` par défaut) ;\n- `--depuis` : une date ISO convertie en `datetime.date` (`type=date.fromisoformat`) ;\n- `--top` : un entier, 5 par défaut ;\n- `--format` : `\"texte\"` ou `\"json\"`, `\"texte\"` par défaut.\nÉcris aussi `filtrer(commits, auteur=None, depuis=None)` qui garde les commits de cet auteur (sans tenir compte de la casse) et/ou datés de `depuis` ou après.",
        starter: MODELE_LIGNE + R`
import argparse


def creer_parseur():
    parseur = argparse.ArgumentParser(prog="gitpulse", description="Le pouls de vos dépôts Git")
    ...
    return parseur


def filtrer(commits, auteur=None, depuis=None):
    ...
`,
        hints: ["Un positionnel facultatif : `parseur.add_argument(\"depot\", nargs=\"?\", default=\".\")`.", "`parseur.add_argument(\"--format\", choices=[\"texte\", \"json\"], default=\"texte\")`.", "Dans `filtrer`, teste `auteur is None or c[\"auteur\"].lower() == auteur.lower()`."],
        solution: MODELE_LIGNE + R`
import argparse


def creer_parseur():
    parseur = argparse.ArgumentParser(prog="gitpulse", description="Le pouls de vos dépôts Git")
    parseur.add_argument("depot", nargs="?", default=".", help="chemin du dépôt (dossier courant par défaut)")
    parseur.add_argument("--auteur", default=None, help="ne garder que cet auteur")
    parseur.add_argument("--depuis", type=date.fromisoformat, default=None, help="date ISO, ex. 2026-01-01")
    parseur.add_argument("--top", type=int, default=5, help="nombre d'auteurs affichés")
    parseur.add_argument("--format", choices=["texte", "json"], default="texte")
    return parseur


def filtrer(commits, auteur=None, depuis=None):
    return [
        c for c in commits
        if (auteur is None or c["auteur"].lower() == auteur.lower())
        and (depuis is None or c["date"] >= depuis)
    ]`,
        test: F(
          T("vars(creer_parseur().parse_args([]))", "{'depot': '.', 'auteur': None, 'depuis': None, 'top': 5, 'format': 'texte'}"),
          T("vars(creer_parseur().parse_args(['../site', '--auteur', 'Awa', '--depuis', '2026-11-20', '--top', '3', '--format', 'json']))", "{'depot': '../site', 'auteur': 'Awa', 'depuis': date(2026, 11, 20), 'top': 3, 'format': 'json'}", "from datetime import date"),
          RAISE("creer_parseur().parse_args(['--format', 'pdf'])", "SystemExit", "import sys, io\nsys.stderr = io.StringIO()"),
          T("[c['hash'] for c in filtrer(commits, auteur='awa', depuis=date(2026, 11, 20))]", "['a1b2c3d', '5c4b3a2', '1a2b3c4']", COMMITS + "\nfrom datetime import date"),
          T("len(filtrer(commits))", "6", COMMITS),
        ),
      },
      {
        id: "s16-c5", type: "exercice", title: "Projet 1 · Un rapport lisible dans le terminal",
        prompt: "Écris `barre(valeur, maximum, largeur=20)` : une barre de `largeur` caractères, remplie de `\"█\"` en proportion (`round(valeur / maximum * largeur)`) et complétée par des `\"░\"`. Si `maximum` vaut 0, la barre est entièrement vide.\nPuis `histogramme(compteur, largeur=20)` : pour un dictionnaire `{étiquette: nombre}`, une ligne par entrée, dans l'ordre du dictionnaire, au format `f\"{etiquette:<10} {barre} {nombre}\"`, lignes séparées par `\\n`. Le maximum est la plus grande valeur du dictionnaire.",
        starter: R`def barre(valeur, maximum, largeur=20):
    ...


def histogramme(compteur, largeur=20):
    ...
`,
        hints: ["`plein = round(valeur / maximum * largeur) if maximum else 0` puis `\"█\" * plein + \"░\" * (largeur - plein)`.", "`maximum = max(compteur.values(), default=0)`."],
        solution: R`def barre(valeur, maximum, largeur=20):
    plein = round(valeur / maximum * largeur) if maximum else 0
    return "█" * plein + "░" * (largeur - plein)


def histogramme(compteur, largeur=20):
    maximum = max(compteur.values(), default=0)
    return "\n".join(
        f"{etiquette:<10} {barre(n, maximum, largeur)} {n}" for etiquette, n in compteur.items()
    )`,
        test: F(
          T("[barre(5, 10, 10), barre(10, 10, 4), barre(0, 0, 3)]", "['█████░░░░░', '████', '░░░']"),
          T("barre(1, 3, 10)", "'███░░░░░░░'"),
          T("histogramme({'lundi': 4, 'mardi': 1, 'mercredi': 0}, 8)", "'lundi      ████████ 4\\nmardi      ██░░░░░░ 1\\nmercredi   ░░░░░░░░ 0'"),
          T("histogramme({})", "''"),
        ),
      },
    ],
  },

  /* ============================== SECTION 17 · Projet 2 : Observatoire */
  {
    id: "s17", phase: 4, label: "Section 17", book: "Projet 2",
    title: "Projet 2 : Observatoire de données publiques",
    goal: "Partir d'un vrai jeu de données ouvertes, le nettoyer, en tirer des chiffres solides et les raconter comme un journaliste de données.",
    lesson: {"points":["**Mise en situation** : Une rédaction locale veut publier des articles chiffrés sur l'emploi, le logement ou la santé dans sa région. L'État publie gratuitement ces données ouvertes, mais les journalistes ne savent pas les traiter : ils recopient des chiffres au hasard, confondent moyenne et médiane, et écrivent des titres exagérés qui leur valent des corrections publiques. Ton programme nettoie un vrai jeu de données, calcule des statistiques solides et propose des titres justes. C'est le métier de journaliste de données.","**Les mots à connaître** : **Données ouvertes (open data)** : des données publiques que tout le monde peut télécharger et réutiliser, par exemple sur data.gouv.fr. · **Médiane** : la valeur du milieu quand on range les valeurs : moins sensible que la moyenne aux valeurs extrêmes. · **Écart-type** : une mesure de la dispersion des valeurs autour de la moyenne. · **Corrélation** : une mesure entre -1 et 1 de la façon dont deux grandeurs varient ensemble. Elle ne prouve pas une cause.","**Les données ouvertes** : data.gouv.fr, l'INSEE ou Eurostat publient des milliers de fichiers CSV gratuits (population, emploi, qualité de l'air…). On en choisit un qui pose une vraie question.","**Le nettoyage d'abord** : les fichiers français utilisent la virgule décimale, des espaces (parfois insécables) entre les milliers et des valeurs manquantes (`n.d.`, `-`, vide). 80 % du travail est là.","**Les statistiques de base** : moyenne, **médiane** (robuste aux valeurs extrêmes), **écart-type** (la dispersion), **corrélation** de Pearson (entre -1 et 1). Une corrélation n'est pas une causalité.","**Raconter** : comparer des évolutions en pourcentage plutôt que des valeurs brutes, classer, repérer les valeurs aberrantes, puis écrire des titres justes, ni alarmistes ni trompeurs.","**Les outils** : `csv` et `statistics` de la bibliothèque standard suffisent pour commencer ; pandas et matplotlib (ou plotly) pour aller plus loin, dans un notebook Jupyter puis un rapport HTML.","**La rigueur** : citer la source et la date du jeu de données, documenter chaque choix de nettoyage dans le README, et rendre l'analyse reproductible avec un seul script."],"example":"import csv\nimport statistics\n\nwith open(\"population.csv\", encoding=\"utf-8\") as f:\n    lignes = list(csv.DictReader(f, delimiter=\";\"))\n\nvaleurs = [float(l[\"population\"].replace(\" \", \"\").replace(\",\", \".\")) for l in lignes]\nprint(\"Médiane :\", statistics.median(valeurs))"},
    vscode: {
      todo: "Crée le dépôt observatoire-donnees. Choisis un jeu de données sur data.gouv.fr, place-le dans donnees/ avec sa source dans le README, puis écris nettoyage.py, statistiques.py et recit.py. Vérifie ici chaque fonction, puis produis un rapport (notebook ou page HTML) avec au moins trois graphiques et trois titres.",
      git: "git switch -c nettoyage\ngit add donnees observatoire tests README.md\ngit commit -m \"Nettoyage des nombres français et statistiques\"\ngit push -u origin nettoyage",
    },
    challenges: [
      {
        id: "s17-c1", type: "exercice", title: "Projet 2 · Lire les nombres à la française",
        prompt: "**Mise en situation**\nUne rédaction locale veut publier des articles chiffrés sur l'emploi, le logement ou la santé dans sa région. L'État publie gratuitement ces données ouvertes, mais les journalistes ne savent pas les traiter : ils recopient des chiffres au hasard, confondent moyenne et médiane, et écrivent des titres exagérés qui leur valent des corrections publiques. Ton programme nettoie un vrai jeu de données, calcule des statistiques solides et propose des titres justes. C'est le métier de journaliste de données.\n\n**Les mots à connaître**\n- **Données ouvertes (open data)** : des données publiques que tout le monde peut télécharger et réutiliser, par exemple sur data.gouv.fr.\n- **Médiane** : la valeur du milieu quand on range les valeurs : moins sensible que la moyenne aux valeurs extrêmes.\n- **Écart-type** : une mesure de la dispersion des valeurs autour de la moyenne.\n- **Corrélation** : une mesure entre -1 et 1 de la façon dont deux grandeurs varient ensemble. Elle ne prouve pas une cause.\n\n**Ce que ton programme doit faire**\nÉcris `nombre_fr(texte)` qui convertit un nombre écrit à la française en `float` :\n- `\"1 234,5\"` → `1234.5` (les espaces séparent les milliers, y compris les espaces insécables `\\u00a0` et `\\u202f`) ;\n- `\"12,3 %\"` → `12.3` (le symbole `%` est ignoré) ;\n- `\"-0,75\"` → `-0.75` ;\n- les valeurs manquantes `\"\"`, `\"n.d.\"`, `\"nd\"`, `\"-\"` et `\"NA\"` (avec ou sans espaces autour, sans tenir compte de la casse) → `None`.\nUn texte qui n'est pas un nombre lève `ValueError`.",
        starter: R`MANQUANTES = {"", "n.d.", "nd", "-", "na"}


def nombre_fr(texte):
    ...
`,
        hints: ["Commence par `propre = texte.strip()` et teste `propre.lower() in MANQUANTES`.", "Supprime `%`, `\" \"`, `\"\\u00a0\"` et `\"\\u202f\"` avec `replace`, puis remplace la virgule par un point.", "`float(\"abc\")` lève déjà `ValueError` : laisse-la remonter."],
        solution: R`MANQUANTES = {"", "n.d.", "nd", "-", "na"}


def nombre_fr(texte):
    propre = texte.strip()
    if propre.lower() in MANQUANTES:
        return None
    for caractere in ("%", " ", "\u00a0", "\u202f"):
        propre = propre.replace(caractere, "")
    return float(propre.replace(",", "."))`,
        test: F(
          T("[nombre_fr('1 234,5'), nombre_fr('12,3 %'), nombre_fr('-0,75'), nombre_fr('42')]", "[1234.5, 12.3, -0.75, 42.0]"),
          T("[nombre_fr('68\\u00a0373\\u00a0433'), nombre_fr('2\\u202f500,25')]", "[68373433.0, 2500.25]"),
          T("[nombre_fr(''), nombre_fr(' n.d. '), nombre_fr('ND'), nombre_fr('-'), nombre_fr('NA')]", "[None, None, None, None, None]"),
          RAISE("nombre_fr('beaucoup')", "ValueError"),
        ),
      },
      {
        id: "s17-c2", type: "projet", title: "Projet 2 · Médiane, écart-type et corrélation",
        prompt: "Recode les statistiques **sans le module `statistics`** (pour comprendre ce qu'elles calculent) :\n- `moyenne(valeurs)` ;\n- `mediane(valeurs)` : la valeur du milieu des valeurs triées, ou la moyenne des deux du milieu ;\n- `ecart_type(valeurs)` : l'écart-type de population, racine de la moyenne des carrés des écarts à la moyenne ;\n- `correlation(xs, ys)` : le coefficient de Pearson, somme des produits des écarts divisée par la racine du produit des sommes des carrés des écarts.\nUne liste vide lève `ValueError`, et `correlation` lève aussi `ValueError` si les deux listes n'ont pas la même longueur.",
        starter: R`import math


def moyenne(valeurs):
    ...
`,
        hints: ["`if not valeurs: raise ValueError(\"liste vide\")`.", "Médiane : `t = sorted(valeurs)`, `m = len(t) // 2`, puis `t[m]` si la longueur est impaire, sinon `(t[m - 1] + t[m]) / 2`.", "Corrélation : `dx = [x - mx for x in xs]`, idem `dy`, puis `sum(a * b for a, b in zip(dx, dy)) / math.sqrt(sum(a * a for a in dx) * sum(b * b for b in dy))`."],
        solution: R`import math


def moyenne(valeurs):
    if not valeurs:
        raise ValueError("liste vide")
    return sum(valeurs) / len(valeurs)


def mediane(valeurs):
    if not valeurs:
        raise ValueError("liste vide")
    t = sorted(valeurs)
    m = len(t) // 2
    return t[m] if len(t) % 2 else (t[m - 1] + t[m]) / 2


def ecart_type(valeurs):
    m = moyenne(valeurs)
    return math.sqrt(sum((v - m) ** 2 for v in valeurs) / len(valeurs))


def correlation(xs, ys):
    if len(xs) != len(ys):
        raise ValueError("les deux séries doivent avoir la même longueur")
    mx, my = moyenne(xs), moyenne(ys)
    dx = [x - mx for x in xs]
    dy = [y - my for y in ys]
    return sum(a * b for a, b in zip(dx, dy)) / math.sqrt(sum(a * a for a in dx) * sum(b * b for b in dy))`,
        test: Object.assign(F(
          T("[mediane([5, 1, 3]), mediane([4, 1, 3, 2]), moyenne([2, 4, 9])]", "[3, 2.5, 5.0]"),
          T("ecart_type([2, 4, 4, 4, 5, 5, 7, 9])", "2.0"),
          T("[round(correlation([1, 2, 3, 4], [2, 4, 6, 8]), 6), round(correlation([1, 2, 3], [3, 2, 1]), 6)]", "[1.0, -1.0]"),
          T("round(correlation([12, 15, 9, 20, 17], [210, 260, 170, 330, 300]), 3)", "0.996"),
          RAISE("mediane([])", "ValueError"),
          RAISE("correlation([1, 2], [1, 2, 3])", "ValueError"),
        ), { forbid: ["import statistics", "from statistics"] }),
      },
      {
        id: "s17-c3", type: "projet", title: "Projet 2 · Évolutions et classement des régions",
        prompt: "Les données arrivent sous la forme `{région: {année: valeur}}` (les années sont des entiers, les valeurs peuvent valoir `None`).\n- `evolution(serie, debut, fin)` renvoie l'évolution en pourcentage entre l'année `debut` et l'année `fin`, arrondie à **1 décimale**, ou `None` si une des deux valeurs manque ou si la valeur de départ vaut 0 ;\n- `classement(donnees, debut, fin)` renvoie la liste des `(region, evolution)` triée par évolution **décroissante** (puis par nom), en **excluant** les régions dont l'évolution vaut `None`.",
        starter: R`def evolution(serie, debut, fin):
    ...


def classement(donnees, debut, fin):
    ...
`,
        hints: ["`depart, arrivee = serie.get(debut), serie.get(fin)`.", "`round((arrivee - depart) / depart * 100, 1)`.", "Trie avec `key=lambda p: (-p[1], p[0])`."],
        solution: R`def evolution(serie, debut, fin):
    depart, arrivee = serie.get(debut), serie.get(fin)
    if depart is None or arrivee is None or depart == 0:
        return None
    return round((arrivee - depart) / depart * 100, 1)


def classement(donnees, debut, fin):
    paires = [(region, evolution(serie, debut, fin)) for region, serie in donnees.items()]
    paires = [p for p in paires if p[1] is not None]
    return sorted(paires, key=lambda p: (-p[1], p[0]))`,
        test: (function () {
          const D = "D = {'Bretagne': {2015: 3270, 2020: 3373, 2025: 3453}, 'Occitanie': {2015: 5774, 2020: 5973, 2025: 6155}, 'Grand Est': {2015: 5559, 2020: 5550, 2025: 5520}, 'Corse': {2015: 327, 2020: None, 2025: 355}}";
          return F(
            T("[evolution(D['Bretagne'], 2015, 2025), evolution(D['Grand Est'], 2015, 2025)]", "[5.6, -0.7]", D),
            T("[evolution(D['Corse'], 2015, 2020), evolution({2015: 0, 2025: 4}, 2015, 2025), evolution({}, 2015, 2025)]", "[None, None, None]", D),
            T("classement(D, 2015, 2025)", "[('Corse', 8.6), ('Occitanie', 6.6), ('Bretagne', 5.6), ('Grand Est', -0.7)]", D),
            T("[r for r, _ in classement(D, 2015, 2020)]", "['Occitanie', 'Bretagne', 'Grand Est']", D),
          );
        })(),
      },
      {
        id: "s17-c4", type: "projet", title: "Projet 2 · Écrire des titres justes et repérer l'inattendu",
        prompt: "Deux fonctions de `recit.py` :\n- `generer_titre(region, indicateur, evol)` écrit un titre selon l'évolution (en %) :\n  - `evol >= 10` : `\"Bretagne : l'emploi en forte hausse (+12.3 %)\"` ;\n  - `evol > 0` : `\"… en hausse (+5.6 %)\"` ;\n  - `evol == 0` : `\"Bretagne : l'emploi stable\"` ;\n  - `evol > -10` : `\"… en baisse (-0.7 %)\"` ;\n  - sinon : `\"… en forte baisse (-15.0 %)\"`.\n  Le pourcentage s'écrit avec son signe et **1 décimale** (`f\"{evol:+.1f}\"`).\n- `valeurs_aberrantes(valeurs, seuil=2)` renvoie les **indices** des valeurs dont l'écart à la moyenne dépasse `seuil` fois l'écart-type (de population). Si l'écart-type est nul, aucune valeur n'est aberrante.",
        starter: R`import math


def generer_titre(region, indicateur, evol):
    ...


def valeurs_aberrantes(valeurs, seuil=2):
    ...
`,
        hints: ["Choisis d'abord le mot (`\"en forte hausse\"`, `\"en hausse\"`…), puis assemble `f\"{region} : {indicateur} {mot} ({evol:+.1f} %)\"`.", "Cas particulier : `stable`, sans parenthèses.", "`[i for i, v in enumerate(valeurs) if abs(v - m) > seuil * e]`."],
        solution: R`import math


def generer_titre(region, indicateur, evol):
    if evol == 0:
        return f"{region} : {indicateur} stable"
    if evol >= 10:
        mot = "en forte hausse"
    elif evol > 0:
        mot = "en hausse"
    elif evol > -10:
        mot = "en baisse"
    else:
        mot = "en forte baisse"
    return f"{region} : {indicateur} {mot} ({evol:+.1f} %)"


def valeurs_aberrantes(valeurs, seuil=2):
    m = sum(valeurs) / len(valeurs)
    e = math.sqrt(sum((v - m) ** 2 for v in valeurs) / len(valeurs))
    if e == 0:
        return []
    return [i for i, v in enumerate(valeurs) if abs(v - m) > seuil * e]`,
        test: F(
          T("generer_titre('Bretagne', \"l'emploi\", 12.3)", "\"Bretagne : l'emploi en forte hausse (+12.3 %)\""),
          T("[generer_titre('Corse', 'la population', 5.6), generer_titre('Grand Est', 'la population', -0.7)]", "['Corse : la population en hausse (+5.6 %)', 'Grand Est : la population en baisse (-0.7 %)']"),
          T("[generer_titre('Normandie', 'le chômage', 0), generer_titre('Normandie', 'le chômage', -15)]", "['Normandie : le chômage stable', 'Normandie : le chômage en forte baisse (-15.0 %)']"),
          T("generer_titre('Île-de-France', 'le trafic', 10)", "'Île-de-France : le trafic en forte hausse (+10.0 %)'"),
          T("valeurs_aberrantes([12, 13, 12, 11, 13, 12, 48, 12])", "[6]"),
          T("[valeurs_aberrantes([5, 5, 5]), valeurs_aberrantes([1, 2, 3, 4], seuil=1)]", "[[], [0, 3]]"),
        ),
      },
    ],
  },

  /* ============================== SECTION 18 · Projet 3 : Neon Escape */
  {
    id: "s18", phase: 4, label: "Section 18", book: "Projet 3",
    title: "Projet 3 : Jeu d'arcade avec intelligence artificielle",
    goal: "Créer un jeu d'évasion au style néon : un labyrinthe généré à chaque partie et des drones qui vous traquent grâce à l'algorithme A*.",
    lesson: {"points":["**Mise en situation** : Un studio indépendant veut un prototype de jeu d'évasion pour un concours de jeux vidéo : un labyrinthe différent à chaque partie et des drones ennemis qui traquent le joueur de façon intelligente. Le premier prototype utilisait des labyrinthes dessinés à la main, vite connus par cœur, et des ennemis qui se bloquaient contre les murs : les testeurs s'ennuyaient en deux minutes. Ton jeu Pygame génère ses labyrinthes et donne à ses ennemis un vrai algorithme de recherche de chemin.","**Les mots à connaître** : **Pygame** : une bibliothèque Python pour créer des jeux 2D : fenêtre, images, sons, clavier. · **Boucle de jeu** : le cœur d'un jeu : lire les touches, mettre à jour le monde, dessiner, environ 60 fois par seconde. · **Algorithme A*** : l'algorithme qui trouve le plus court chemin en explorant d'abord les cases les plus prometteuses. Il est utilisé dans les jeux et le GPS. · **Génération procédurale** : créer du contenu (ici un labyrinthe) par un algorithme plutôt qu'à la main.","**Le concept** : le joueur doit atteindre la sortie d'un labyrinthe différent à chaque partie, en ramassant des cristaux, pendant que des drones calculent le plus court chemin vers lui.","**La boucle de jeu Pygame** : lire les événements, mettre à jour l'état, dessiner, puis `horloge.tick(60)`. On installe `pygame-ce`, la version communautaire maintenue.","**La grille** : le labyrinthe est une liste de chaînes (`\"#\"` mur, `\".\"` libre). Une case est un tuple `(ligne, colonne)`. Toute la logique se teste sans fenêtre.","**Générer un labyrinthe** : le *backtracking* récursif creuse des couloirs depuis une case en choisissant des voisins au hasard. Avec `random.Random(graine)`, la même graine redonne le même niveau.","**L'algorithme A étoile** (A*) : comme le parcours en largeur, mais on explore d'abord les cases qui minimisent `coût parcouru + estimation` (distance de Manhattan). On utilise une file de priorité `heapq`.","**Le style néon** : fond très sombre, couleurs saturées, un halo dessiné avec des cercles semi-transparents, et des sons courts. Le jeu se package ensuite avec PyInstaller ou se publie dans le navigateur avec pygbag."],"example":"import pygame\n\npygame.init()\necran = pygame.display.set_mode((640, 480))\nhorloge = pygame.time.Clock()\nen_cours = True\nwhile en_cours:\n    for evenement in pygame.event.get():\n        if evenement.type == pygame.QUIT:\n            en_cours = False\n    ecran.fill((8, 6, 20))\n    pygame.draw.circle(ecran, (0, 255, 200), (320, 240), 12)\n    pygame.display.flip()\n    horloge.tick(60)\npygame.quit()"},
    vscode: {
      todo: "Crée le dépôt neon-escape (pip install pygame-ce pytest). Mets la logique dans neon_escape/grille.py, labyrinthe.py et ia.py, testée ici, puis le rendu dans jeu.py. Ajoute les cristaux, un écran de fin et le meilleur score, enregistre une courte vidéo de gameplay pour le README.",
      git: "git switch -c ia-drones\ngit add neon_escape tests assets\ngit commit -m \"A* : les drones poursuivent le joueur\"\ngit push -u origin ia-drones",
    },
    challenges: [
      {
        id: "s18-c1", type: "exercice", title: "Projet 3 · La grille et ses voisins",
        prompt: "**Mise en situation**\nUn studio indépendant veut un prototype de jeu d'évasion pour un concours de jeux vidéo : un labyrinthe différent à chaque partie et des drones ennemis qui traquent le joueur de façon intelligente. Le premier prototype utilisait des labyrinthes dessinés à la main, vite connus par cœur, et des ennemis qui se bloquaient contre les murs : les testeurs s'ennuyaient en deux minutes. Ton jeu Pygame génère ses labyrinthes et donne à ses ennemis un vrai algorithme de recherche de chemin.\n\n**Les mots à connaître**\n- **Pygame** : une bibliothèque Python pour créer des jeux 2D : fenêtre, images, sons, clavier.\n- **Boucle de jeu** : le cœur d'un jeu : lire les touches, mettre à jour le monde, dessiner, environ 60 fois par seconde.\n- **Algorithme A*** : l'algorithme qui trouve le plus court chemin en explorant d'abord les cases les plus prometteuses. Il est utilisé dans les jeux et le GPS.\n- **Génération procédurale** : créer du contenu (ici un labyrinthe) par un algorithme plutôt qu'à la main.\n\n**Ce que ton programme doit faire**\nLa grille est une liste de chaînes : `\"#\"` est un mur, tout autre caractère est praticable. Une case est un tuple `(ligne, colonne)`.\n- `est_libre(grille, case)` : `True` si la case est dans la grille **et** n'est pas un mur ;\n- `voisins(grille, case)` : les cases libres voisines, dans l'ordre **haut, bas, gauche, droite** ;\n- `distance_manhattan(a, b)` : `|l1 - l2| + |c1 - c2|`.",
        starter: R`def est_libre(grille, case):
    ...


def voisins(grille, case):
    ...


def distance_manhattan(a, b):
    ...
`,
        hints: ["`l, c = case` puis `0 <= l < len(grille) and 0 <= c < len(grille[l]) and grille[l][c] != \"#\"`.", "`DIRECTIONS = [(-1, 0), (1, 0), (0, -1), (0, 1)]`."],
        solution: R`DIRECTIONS = [(-1, 0), (1, 0), (0, -1), (0, 1)]


def est_libre(grille, case):
    l, c = case
    return 0 <= l < len(grille) and 0 <= c < len(grille[l]) and grille[l][c] != "#"


def voisins(grille, case):
    l, c = case
    return [(l + dl, c + dc) for dl, dc in DIRECTIONS if est_libre(grille, (l + dl, c + dc))]


def distance_manhattan(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])`,
        test: F(
          T("[est_libre(G, (1, 1)), est_libre(G, (0, 0)), est_libre(G, (-1, 2)), est_libre(G, (1, 99))]", "[True, False, False, False]", GRILLE),
          T("[voisins(G, (1, 1)), voisins(G, (3, 3)), voisins(G, (5, 4))]", "[[(2, 1), (1, 2)], [(2, 3), (3, 4)], [(5, 3), (5, 5)]]", GRILLE),
          T("[distance_manhattan((1, 1), (5, 7)), distance_manhattan((3, 2), (3, 2))]", "[10, 0]"),
        ),
      },
      {
        id: "s18-c2", type: "projet", title: "Projet 3 · Le plus court chemin avec A*",
        prompt: "Écris `a_etoile(grille, depart, arrivee)` qui renvoie le **plus court chemin** sous forme de liste de cases, de `depart` à `arrivee` inclus, ou `None` s'il n'existe pas. Utilise `heapq` avec des éléments `(f, g, case)` où `g` est le nombre de pas depuis le départ et `f = g + distance_manhattan(case, arrivee)`.\nLes fonctions `voisins` et `distance_manhattan` de l'étape précédente sont fournies.",
        starter: R`import heapq

DIRECTIONS = [(-1, 0), (1, 0), (0, -1), (0, 1)]


def est_libre(grille, case):
    l, c = case
    return 0 <= l < len(grille) and 0 <= c < len(grille[l]) and grille[l][c] != "#"


def voisins(grille, case):
    l, c = case
    return [(l + dl, c + dc) for dl, dc in DIRECTIONS if est_libre(grille, (l + dl, c + dc))]


def distance_manhattan(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])


def a_etoile(grille, depart, arrivee):
    ...
`,
        hints: ["Garde `venu_de = {depart: None}` et `cout = {depart: 0}`, et pousse `(distance_manhattan(depart, arrivee), 0, depart)` dans la file.", "Quand tu sors `arrivee` de la file, remonte `venu_de` jusqu'à `None`, puis inverse la liste.", "Pour chaque voisin `v` : `g2 = g + 1` ; si `v not in cout or g2 < cout[v]`, mets à jour `cout`, `venu_de` et pousse `(g2 + distance_manhattan(v, arrivee), g2, v)`."],
        solution: R`import heapq

DIRECTIONS = [(-1, 0), (1, 0), (0, -1), (0, 1)]


def est_libre(grille, case):
    l, c = case
    return 0 <= l < len(grille) and 0 <= c < len(grille[l]) and grille[l][c] != "#"


def voisins(grille, case):
    l, c = case
    return [(l + dl, c + dc) for dl, dc in DIRECTIONS if est_libre(grille, (l + dl, c + dc))]


def distance_manhattan(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])


def a_etoile(grille, depart, arrivee):
    file = [(distance_manhattan(depart, arrivee), 0, depart)]
    venu_de = {depart: None}
    cout = {depart: 0}
    while file:
        _, g, case = heapq.heappop(file)
        if case == arrivee:
            chemin = []
            while case is not None:
                chemin.append(case)
                case = venu_de[case]
            return chemin[::-1]
        if g > cout[case]:
            continue
        for v in voisins(grille, case):
            g2 = g + 1
            if v not in cout or g2 < cout[v]:
                cout[v] = g2
                venu_de[v] = case
                heapq.heappush(file, (g2 + distance_manhattan(v, arrivee), g2, v))
    return None`,
        test: (function () {
          const OK = "def valide(ch, a, b):\n    return ch[0] == a and ch[-1] == b and all(est_libre(G, c) for c in ch) and all(distance_manhattan(x, y) == 1 for x, y in zip(ch, ch[1:]))";
          return F(
            T("(len(ch), valide(ch, (1, 1), (1, 7)))", "(11, True)", GRILLE + "\n" + OK + "\nch = a_etoile(G, (1, 1), (1, 7))"),
            T("a_etoile(G, (1, 1), (1, 3))", "[(1, 1), (1, 2), (1, 3)]", GRILLE),
            T("a_etoile(G, (3, 3), (3, 3))", "[(3, 3)]", GRILLE),
            T("a_etoile(['#####', '#.#.#', '#####'], (1, 1), (1, 3))", "None"),
            T("len(a_etoile(['.' * 30] * 30, (0, 0), (29, 29)))", "59"),
          );
        })(),
      },
      {
        id: "s18-c3", type: "projet", title: "Projet 3 · Générer un labyrinthe parfait",
        prompt: "Écris `generer_labyrinthe(lignes, colonnes, graine)` (dimensions **impaires**, sinon `ValueError`) par *backtracking* itératif :\n1. pars d'une grille pleine de `\"#\"` ;\n2. creuse la case `(1, 1)` et empile-la ;\n3. tant que la pile n'est pas vide : regarde la case du sommet, liste ses voisines **à 2 cases** (haut, bas, gauche, droite) encore pleines et à l'intérieur des bords ; s'il y en a, choisis-en une avec `rng.choice`, creuse-la **ainsi que le mur entre les deux**, et empile-la ; sinon, dépile.\nUtilise `rng = random.Random(graine)` : la même graine donne toujours le même labyrinthe. Renvoie une liste de chaînes.\nÉcris aussi `cases_accessibles(grille, depart)` : l'ensemble des cases libres atteignables (parcours en largeur).",
        starter: R`import random
from collections import deque


def generer_labyrinthe(lignes, colonnes, graine):
    if lignes % 2 == 0 or colonnes % 2 == 0:
        raise ValueError("Les dimensions doivent être impaires")
    rng = random.Random(graine)
    grille = [["#"] * colonnes for _ in range(lignes)]
    ...
    return ["".join(ligne) for ligne in grille]


def cases_accessibles(grille, depart):
    ...
`,
        hints: ["Voisines à 2 cases : pour `(dl, dc)` dans `[(-2, 0), (2, 0), (0, -2), (0, 2)]`, garde `(l + dl, c + dc)` si `0 < l + dl < lignes - 1`, `0 < c + dc < colonnes - 1` et que la case vaut encore `\"#\"`.", "Le mur entre deux : `grille[l + dl // 2][c + dc // 2] = \".\"`.", "Parcours en largeur : `deque([depart])`, un ensemble `vus`, et pour chaque case ses voisines libres (haut, bas, gauche, droite)."],
        solution: R`import random
from collections import deque


def generer_labyrinthe(lignes, colonnes, graine):
    if lignes % 2 == 0 or colonnes % 2 == 0:
        raise ValueError("Les dimensions doivent être impaires")
    rng = random.Random(graine)
    grille = [["#"] * colonnes for _ in range(lignes)]
    grille[1][1] = "."
    pile = [(1, 1)]
    while pile:
        l, c = pile[-1]
        candidates = [
            (dl, dc) for dl, dc in [(-2, 0), (2, 0), (0, -2), (0, 2)]
            if 0 < l + dl < lignes - 1 and 0 < c + dc < colonnes - 1 and grille[l + dl][c + dc] == "#"
        ]
        if candidates:
            dl, dc = rng.choice(candidates)
            grille[l + dl // 2][c + dc // 2] = "."
            grille[l + dl][c + dc] = "."
            pile.append((l + dl, c + dc))
        else:
            pile.pop()
    return ["".join(ligne) for ligne in grille]


def cases_accessibles(grille, depart):
    vus = {depart}
    file = deque([depart])
    while file:
        l, c = file.popleft()
        for dl, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            v = (l + dl, c + dc)
            if 0 <= v[0] < len(grille) and 0 <= v[1] < len(grille[0]) and grille[v[0]][v[1]] != "#" and v not in vus:
                vus.add(v)
                file.append(v)
    return vus`,
        test: (function () {
          const L = "L = generer_labyrinthe(15, 21, 42)\nlibres = {(l, c) for l in range(15) for c in range(21) if L[l][c] != '#'}";
          return F(
            T("(len(L), {len(x) for x in L}, set(L[0]), set(L[-1]), {x[0] + x[-1] for x in L})", "(15, {21}, {'#'}, {'#'}, {'##'})", L),
            T("(len(libres), cases_accessibles(L, (1, 1)) == libres)", "(139, True)", L),
            T("[generer_labyrinthe(9, 9, 7) == generer_labyrinthe(9, 9, 7), generer_labyrinthe(9, 9, 7) != generer_labyrinthe(9, 9, 8)]", "[True, True]"),
            T("all(L[l][c] == '.' for l in range(1, 15, 2) for c in range(1, 21, 2))", "True", L),
            RAISE("generer_labyrinthe(10, 11, 1)", "ValueError"),
            T("sorted(cases_accessibles(['#####', '#..##', '##..#', '#####'], (1, 1)))", "[(1, 1), (1, 2), (2, 2), (2, 3)]"),
          );
        })(),
      },
      {
        id: "s18-c4", type: "projet", title: "Projet 3 · Les drones et l'état de la partie",
        prompt: "La fonction `a_etoile` est fournie. Écris :\n- la classe `Drone(position)` avec `prochain_pas(grille, cible)` : la case suivante du plus court chemin vers la cible ; le drone **reste sur place** s'il est déjà sur la cible ou si aucun chemin n'existe. La méthode `avancer(grille, cible)` déplace le drone d'un pas et renvoie sa nouvelle position ;\n- `etat_partie(joueur, drones, sortie)` : `\"perdu\"` si un drone est sur la case du joueur (prioritaire), `\"gagné\"` si le joueur est sur la sortie, sinon `\"en cours\"` ;\n- `score(temps_secondes, cristaux)` : `max(0, 1000 - 10 × temps) + 50 × cristaux`, en entier (temps arrondi à l'entier inférieur).",
        starter: R`import heapq

DIRECTIONS = [(-1, 0), (1, 0), (0, -1), (0, 1)]


def est_libre(grille, case):
    l, c = case
    return 0 <= l < len(grille) and 0 <= c < len(grille[l]) and grille[l][c] != "#"


def voisins(grille, case):
    l, c = case
    return [(l + dl, c + dc) for dl, dc in DIRECTIONS if est_libre(grille, (l + dl, c + dc))]


def distance_manhattan(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])


def a_etoile(grille, depart, arrivee):
    file = [(distance_manhattan(depart, arrivee), 0, depart)]
    venu_de = {depart: None}
    cout = {depart: 0}
    while file:
        _, g, case = heapq.heappop(file)
        if case == arrivee:
            chemin = []
            while case is not None:
                chemin.append(case)
                case = venu_de[case]
            return chemin[::-1]
        if g > cout[case]:
            continue
        for v in voisins(grille, case):
            g2 = g + 1
            if v not in cout or g2 < cout[v]:
                cout[v] = g2
                venu_de[v] = case
                heapq.heappush(file, (g2 + distance_manhattan(v, arrivee), g2, v))
    return None


class Drone:
    def __init__(self, position):
        self.position = position
`,
        hints: ["`chemin = a_etoile(grille, self.position, cible)` ; si `chemin` est `None` ou de longueur 1, renvoie `self.position`, sinon `chemin[1]`.", "`if any(d.position == joueur for d in drones): return \"perdu\"`.", "`int(temps_secondes)` arrondit vers le bas pour un temps positif."],
        solution: R`import heapq

DIRECTIONS = [(-1, 0), (1, 0), (0, -1), (0, 1)]


def est_libre(grille, case):
    l, c = case
    return 0 <= l < len(grille) and 0 <= c < len(grille[l]) and grille[l][c] != "#"


def voisins(grille, case):
    l, c = case
    return [(l + dl, c + dc) for dl, dc in DIRECTIONS if est_libre(grille, (l + dl, c + dc))]


def distance_manhattan(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])


def a_etoile(grille, depart, arrivee):
    file = [(distance_manhattan(depart, arrivee), 0, depart)]
    venu_de = {depart: None}
    cout = {depart: 0}
    while file:
        _, g, case = heapq.heappop(file)
        if case == arrivee:
            chemin = []
            while case is not None:
                chemin.append(case)
                case = venu_de[case]
            return chemin[::-1]
        if g > cout[case]:
            continue
        for v in voisins(grille, case):
            g2 = g + 1
            if v not in cout or g2 < cout[v]:
                cout[v] = g2
                venu_de[v] = case
                heapq.heappush(file, (g2 + distance_manhattan(v, arrivee), g2, v))
    return None


class Drone:
    def __init__(self, position):
        self.position = position

    def prochain_pas(self, grille, cible):
        chemin = a_etoile(grille, self.position, cible)
        if chemin is None or len(chemin) < 2:
            return self.position
        return chemin[1]

    def avancer(self, grille, cible):
        self.position = self.prochain_pas(grille, cible)
        return self.position


def etat_partie(joueur, drones, sortie):
    if any(d.position == joueur for d in drones):
        return "perdu"
    if joueur == sortie:
        return "gagné"
    return "en cours"


def score(temps_secondes, cristaux):
    return max(0, 1000 - 10 * int(temps_secondes)) + 50 * cristaux`,
        test: F(
          T("Drone((1, 7)).prochain_pas(G, (1, 5))", "(1, 6)", GRILLE),
          T("[d.avancer(G, (3, 3)) for _ in range(4)]", "[(2, 5), (3, 5), (3, 4), (3, 3)]", GRILLE + "\nd = Drone((1, 5))"),
          T("[Drone((3, 3)).prochain_pas(G, (3, 3)), Drone((1, 1)).prochain_pas(['#####', '#.#.#', '#####'], (1, 3))]", "[(3, 3), (1, 1)]", GRILLE),
          T("[etat_partie((5, 7), [Drone((1, 1))], (5, 7)), etat_partie((5, 7), [Drone((5, 7))], (5, 7)), etat_partie((3, 3), [Drone((1, 1)), Drone((5, 5))], (5, 7))]", "['gagné', 'perdu', 'en cours']"),
          T("[score(42.9, 3), score(150, 2), score(0, 0)]", "[730, 100, 1000]"),
        ),
      },
    ],
  },

  /* ============================== SECTION 19 · Projet 4 : PyBot */
  {
    id: "s19", phase: 4, label: "Section 19", book: "Projet 4",
    title: "Projet 4 : Bot Discord d'entraide",
    goal: "Programmer un bot Discord utile à une communauté d'apprenants : commandes, aide automatique, quiz Python, points et classement.",
    lesson: {"points":["**Mise en situation** : Un serveur Discord d'entraide en programmation compte 2 000 membres. Les modérateurs bénévoles répondent sans cesse aux mêmes questions, les nouveaux ne trouvent pas les ressources, et des membres inondent les salons de messages. Les modérateurs s'épuisent et l'ambiance se dégrade. Ton bot rend le serveur vivant et autonome : commandes d'aide automatiques, quiz Python, points et classement pour récompenser l'entraide, et anti-spam.","**Les mots à connaître** : **Bot** : un programme connecté à une messagerie qui répond automatiquement aux messages et aux commandes. · **Commande** : un message qui commence par un préfixe, comme `!quiz` ou `!aide`. · **Programmation asynchrone** : `async` et `await` permettent au bot de gérer plusieurs conversations à la fois sans attendre. · **Jeton (token)** : le mot de passe secret du bot : il ne doit jamais être publié sur GitHub.","**Le principe** : le bot est un programme connecté en permanence à Discord. Il reçoit des **événements** (un message, un nouveau membre) et y répond. On utilise la bibliothèque `discord.py`.","**La programmation asynchrone** : `async def` et `await` permettent au bot d'attendre le réseau sans se bloquer, et de gérer des centaines de messages à la fois.","**Le jeton** du bot est un secret : il se met dans un fichier `.env` (lu avec `python-dotenv`), jamais dans le code ni sur GitHub. On active seulement les *intents* nécessaires.","**Une architecture propre** : la logique (analyse des commandes, classement, quiz, anti-spam) est en Python pur et testée ; le fichier `bot.py` ne fait que brancher cette logique sur Discord.","**Les décorateurs au service de l'API** : `@bot.commande(\"quiz\", aide=\"…\")` enregistre une fonction et sa description ; la commande `!aide` se construit toute seule.","**Héberger le bot** : sur un petit serveur ou un service qui fait tourner un processus 24 h/24 (Railway, fly.io, un Raspberry Pi), avec les journaux (`logging`) pour comprendre les erreurs."],"example":"import os\nimport discord\n\nintents = discord.Intents.default()\nintents.message_content = True\nclient = discord.Client(intents=intents)\n\n@client.event\nasync def on_message(message):\n    if message.author.bot:\n        return\n    if message.content == \"!ping\":\n        await message.channel.send(\"pong 🏓\")\n\nclient.run(os.environ[\"DISCORD_TOKEN\"])"},
    vscode: {
      todo: "Crée le dépôt pybot-discord (pip install discord.py python-dotenv pytest), un fichier .env ignoré par Git, et un serveur Discord de test. Code la logique ici (commandes.py, classement.py, antispam.py, quiz.py), puis branche-la dans bot.py et invite ton bot sur ton serveur.",
      git: "echo .env >> .gitignore\ngit switch -c commandes\ngit add pybot tests .gitignore\ngit commit -m \"Commandes, aide automatique et classement\"\ngit push -u origin commandes",
    },
    challenges: [
      {
        id: "s19-c1", type: "exercice", title: "Projet 4 · Comprendre une commande",
        prompt: "**Mise en situation**\nUn serveur Discord d'entraide en programmation compte 2 000 membres. Les modérateurs bénévoles répondent sans cesse aux mêmes questions, les nouveaux ne trouvent pas les ressources, et des membres inondent les salons de messages. Les modérateurs s'épuisent et l'ambiance se dégrade. Ton bot rend le serveur vivant et autonome : commandes d'aide automatiques, quiz Python, points et classement pour récompenser l'entraide, et anti-spam.\n\n**Les mots à connaître**\n- **Bot** : un programme connecté à une messagerie qui répond automatiquement aux messages et aux commandes.\n- **Commande** : un message qui commence par un préfixe, comme `!quiz` ou `!aide`.\n- **Programmation asynchrone** : `async` et `await` permettent au bot de gérer plusieurs conversations à la fois sans attendre.\n- **Jeton (token)** : le mot de passe secret du bot : il ne doit jamais être publié sur GitHub.\n\n**Ce que ton programme doit faire**\nÉcris `analyser_commande(message, prefixe=\"!\")` :\n- si le message (sans les espaces autour) ne commence pas par le préfixe, renvoie `None` ;\n- sinon découpe le reste avec `shlex.split`, pour que les guillemets regroupent les mots : `'!rappel 10 \"réviser les listes\"'` → `(\"rappel\", [\"10\", \"réviser les listes\"])` ;\n- le nom de la commande est mis en **minuscules** ; un message réduit au préfixe renvoie `None` ;\n- si les guillemets ne sont pas fermés, renvoie `(\"erreur\", [\"Guillemets non fermés.\"])`.",
        starter: R`import shlex


def analyser_commande(message, prefixe="!"):
    ...
`,
        hints: ["`texte = message.strip()` puis `if not texte.startswith(prefixe): return None`.", "`morceaux = shlex.split(texte[len(prefixe):])` lève `ValueError` si une guillemet n'est pas fermée.", "`return morceaux[0].lower(), morceaux[1:]`."],
        solution: R`import shlex


def analyser_commande(message, prefixe="!"):
    texte = message.strip()
    if not texte.startswith(prefixe):
        return None
    try:
        morceaux = shlex.split(texte[len(prefixe):])
    except ValueError:
        return ("erreur", ["Guillemets non fermés."])
    if not morceaux:
        return None
    return morceaux[0].lower(), morceaux[1:]`,
        test: F(
          T("analyser_commande('!rappel 10 \"réviser les listes\"')", "('rappel', ['10', 'réviser les listes'])"),
          T("[analyser_commande('  !AIDE  '), analyser_commande('salut tout le monde'), analyser_commande('!')]", "[('aide', []), None, None]"),
          T("analyser_commande('$quiz facile', prefixe='$')", "('quiz', ['facile'])"),
          T("analyser_commande('!dire \"bonjour')", "('erreur', ['Guillemets non fermés.'])"),
        ),
      },
      {
        id: "s19-c2", type: "projet", title: "Projet 4 · Le bot et son aide automatique",
        prompt: "La fonction `analyser_commande` est fournie. Écris la classe `Bot(prefixe=\"!\")` :\n- `commande(nom, aide)` est un **décorateur** qui enregistre la fonction sous ce nom avec son texte d'aide, et renvoie la fonction intacte ;\n- `traiter(message, auteur)` :\n  - message qui n'est pas une commande → `None` ;\n  - `!aide` (commande intégrée) → `\"Commandes disponibles :\"` puis une ligne `\"!nom : aide\"` par commande, **triées par nom**, lignes séparées par `\\n` ;\n  - guillemets non fermés (`analyser_commande` renvoie `(\"erreur\", [message])`) → le message `\"Guillemets non fermés.\"` ;\n  - commande inconnue → `\"Commande inconnue : !xyz. Tape !aide.\"` ;\n  - sinon appelle `fonction(auteur, *arguments)` et renvoie son résultat ; si le nombre d'arguments ne convient pas (vérifie-le avec `inspect.signature(f).bind(...)`, qui lève `TypeError`), renvoie `\"Usage incorrect de !nom.\"`.",
        starter: R`import inspect
import shlex


def analyser_commande(message, prefixe="!"):
    texte = message.strip()
    if not texte.startswith(prefixe):
        return None
    try:
        morceaux = shlex.split(texte[len(prefixe):])
    except ValueError:
        return ("erreur", ["Guillemets non fermés."])
    if not morceaux:
        return None
    return morceaux[0].lower(), morceaux[1:]


class Bot:
    def __init__(self, prefixe="!"):
        self.prefixe = prefixe
        self.commandes = {}   # nom -> (fonction, aide)
`,
        hints: ["Le décorateur avec paramètres : `def commande(self, nom, aide): def decorer(f): self.commandes[nom] = (f, aide); return f; return decorer`.", "`inspect.signature(f).bind(auteur, *args)` vérifie les arguments sans appeler la fonction.", "`self.prefixe + nom` pour écrire `!nom` avec le bon préfixe."],
        solution: R`import inspect
import shlex


def analyser_commande(message, prefixe="!"):
    texte = message.strip()
    if not texte.startswith(prefixe):
        return None
    try:
        morceaux = shlex.split(texte[len(prefixe):])
    except ValueError:
        return ("erreur", ["Guillemets non fermés."])
    if not morceaux:
        return None
    return morceaux[0].lower(), morceaux[1:]


class Bot:
    def __init__(self, prefixe="!"):
        self.prefixe = prefixe
        self.commandes = {}   # nom -> (fonction, aide)

    def commande(self, nom, aide):
        def decorer(fonction):
            self.commandes[nom] = (fonction, aide)
            return fonction
        return decorer

    def aide(self):
        lignes = ["Commandes disponibles :"]
        for nom in sorted(self.commandes):
            lignes.append(f"{self.prefixe}{nom} : {self.commandes[nom][1]}")
        return "\n".join(lignes)

    def traiter(self, message, auteur):
        analyse = analyser_commande(message, self.prefixe)
        if analyse is None:
            return None
        nom, args = analyse
        if nom == "erreur":
            return args[0]
        if nom == "aide":
            return self.aide()
        if nom not in self.commandes:
            return f"Commande inconnue : {self.prefixe}{nom}. Tape {self.prefixe}aide."
        fonction = self.commandes[nom][0]
        try:
            inspect.signature(fonction).bind(auteur, *args)
        except TypeError:
            return f"Usage incorrect de {self.prefixe}{nom}."
        return fonction(auteur, *args)`,
        test: (function () {
          const B = "bot = Bot()\n@bot.commande('salut', aide='dit bonjour')\ndef salut(auteur):\n    return f'Salut {auteur} !'\n@bot.commande('dire', aide='répète un texte')\ndef dire(auteur, texte):\n    return f'{auteur} dit : {texte}'";
          return F(
            T("[bot.traiter('!salut', 'Awa'), bot.traiter('!dire \"vive Python\"', 'Moussa')]", "['Salut Awa !', 'Moussa dit : vive Python']", B),
            T("bot.traiter('!aide', 'Awa')", "'Commandes disponibles :\\n!dire : répète un texte\\n!salut : dit bonjour'", B),
            T("[bot.traiter('!danse', 'Awa'), bot.traiter('!dire', 'Awa'), bot.traiter('bonjour', 'Awa')]", "['Commande inconnue : !danse. Tape !aide.', 'Usage incorrect de !dire.', None]", B),
            T("bot.traiter('!dire \"oups', 'Awa')", "'Guillemets non fermés.'", B),
            T("salut('Fatou')", "'Salut Fatou !'", B),
            T("b2.traiter('?aide', 'x')", "'Commandes disponibles :\\n?ping : répond pong'", "b2 = Bot('?')\n@b2.commande('ping', aide='répond pong')\ndef ping(auteur):\n    return 'pong'"),
          );
        })(),
      },
      {
        id: "s19-c3", type: "projet", title: "Projet 4 · Points, classement et anti-spam",
        prompt: "Deux classes pour faire vivre la communauté :\n- `Classement()` : `ajouter(membre, points)` (les points s'additionnent, un total ne descend jamais sous 0), `points(membre)` (0 pour un inconnu), `top(n=3)` → liste de `(membre, points)` triée par points décroissants puis par nom, et `rang(membre)` (1 pour le premier, `None` pour un inconnu) ;\n- `Cooldown(secondes)` : `autoriser(membre, maintenant)` renvoie `True` et mémorise l'instant si le membre n'a rien fait depuis au moins `secondes` (ou jamais), sinon `False` sans rien mémoriser ; `restant(membre, maintenant)` renvoie le temps d'attente restant arrondi à l'entier **supérieur** (0 si autorisé).",
        starter: R`import math


class Classement:
    def __init__(self):
        self.scores = {}


class Cooldown:
    def __init__(self, secondes):
        self.secondes = secondes
        self.derniere = {}
`,
        hints: ["`self.scores[membre] = max(0, self.scores.get(membre, 0) + points)`.", "`top` : `sorted(self.scores.items(), key=lambda p: (-p[1], p[0]))[:n]`. Le rang se déduit du classement complet.", "Cooldown : un membre jamais vu attend 0 seconde ; sinon `ecoule = maintenant - self.derniere[membre]`, puis `math.ceil(self.secondes - ecoule)` pour le temps restant."],
        solution: R`import math


class Classement:
    def __init__(self):
        self.scores = {}

    def ajouter(self, membre, points):
        self.scores[membre] = max(0, self.scores.get(membre, 0) + points)

    def points(self, membre):
        return self.scores.get(membre, 0)

    def _tri(self):
        return sorted(self.scores.items(), key=lambda p: (-p[1], p[0]))

    def top(self, n=3):
        return self._tri()[:n]

    def rang(self, membre):
        for i, (nom, _) in enumerate(self._tri(), start=1):
            if nom == membre:
                return i
        return None


class Cooldown:
    def __init__(self, secondes):
        self.secondes = secondes
        self.derniere = {}

    def restant(self, membre, maintenant):
        if membre not in self.derniere:
            return 0
        ecoule = maintenant - self.derniere[membre]
        return max(0, math.ceil(self.secondes - ecoule))

    def autoriser(self, membre, maintenant):
        if self.restant(membre, maintenant) > 0:
            return False
        self.derniere[membre] = maintenant
        return True`,
        test: F(
          T("(c.top(), c.top(1), c.rang('Moussa'), c.rang('Zoé'))", "([('Awa', 15), ('Moussa', 15), ('Fatou', 8)], [('Awa', 15)], 2, None)", "c = Classement()\nfor m, p in [('Awa', 10), ('Moussa', 15), ('Fatou', 8), ('Awa', 5), ('Ibou', 3)]:\n    c.ajouter(m, p)"),
          T("(c.points('Ibou'), c.points('inconnu'))", "(0, 0)", "c = Classement()\nc.ajouter('Ibou', 3)\nc.ajouter('Ibou', -10)"),
          T("[cd.autoriser('Awa', 0), cd.autoriser('Awa', 10), cd.restant('Awa', 10.5), cd.autoriser('Moussa', 10), cd.autoriser('Awa', 30), cd.restant('Awa', 31)]", "[True, False, 20, True, True, 29]", "cd = Cooldown(30)"),
          T("Cooldown(5).restant('nouveau', 100)", "0"),
        ),
      },
      {
        id: "s19-c4", type: "projet", title: "Projet 4 · Le quiz Python du bot",
        prompt: "Le bot pose des questions et doit accepter les réponses tapées à la va-vite.\n- `normaliser(texte)` : minuscules, **sans accents** (avec `unicodedata.normalize(\"NFD\", …)` puis en retirant les caractères de catégorie `\"Mn\"`), espaces au début et à la fin retirés, espaces multiples réduits à un seul, et ponctuation finale `.`, `!` ou `?` retirée ;\n- `verifier(reponse, attendues)` : `True` si la réponse normalisée est égale à l'une des réponses attendues normalisées ;\n- `Quiz(questions)` où `questions` est une liste de `(question, [réponses acceptées])` : `question_suivante()` renvoie le texte de la question en cours (ou `None` à la fin) ; `repondre(texte)` renvoie `\"Bonne réponse !\"` (et passe à la suivante, +1 point) ou `\"Raté, essaie encore.\"`, et `\"Le quiz est terminé.\"` s'il n'y a plus de question ; `score()` renvoie `\"2/3\"`.",
        starter: R`import unicodedata


def normaliser(texte):
    ...
`,
        hints: ["`\"\".join(c for c in unicodedata.normalize(\"NFD\", texte) if unicodedata.category(c) != \"Mn\")`.", "`\" \".join(texte.split())` réduit les espaces ; `texte.rstrip(\".!?\")` retire la ponctuation finale.", "Dans `Quiz`, garde un indice `self.i` et un compteur `self.points`."],
        solution: R`import unicodedata


def normaliser(texte):
    sans_accents = "".join(c for c in unicodedata.normalize("NFD", texte) if unicodedata.category(c) != "Mn")
    return " ".join(sans_accents.lower().split()).rstrip(".!?").strip()


def verifier(reponse, attendues):
    r = normaliser(reponse)
    return any(r == normaliser(a) for a in attendues)


class Quiz:
    def __init__(self, questions):
        self.questions = questions
        self.i = 0
        self.points = 0

    def question_suivante(self):
        return self.questions[self.i][0] if self.i < len(self.questions) else None

    def repondre(self, texte):
        if self.i >= len(self.questions):
            return "Le quiz est terminé."
        if verifier(texte, self.questions[self.i][1]):
            self.points += 1
            self.i += 1
            return "Bonne réponse !"
        return "Raté, essaie encore."

    def score(self):
        return f"{self.points}/{len(self.questions)}"`,
        test: F(
          T("[normaliser('  Une   CHAÎNE de caractères ! '), normaliser('Élément?'), normaliser('déjà-vu')]", "['une chaine de caracteres', 'element', 'deja-vu']"),
          T("[verifier('LISTE.', ['liste', 'list']), verifier('dictionnaire', ['dict']), verifier('Tuple', ['tuple'])]", "[True, False, True]"),
          T("[q.question_suivante(), q.repondre('un entier'), q.repondre('int'), q.question_suivante(), q.score()]", "['Type de 42 ?', 'Raté, essaie encore.', 'Bonne réponse !', 'Mot-clé pour une fonction ?', '1/2']", "q = Quiz([('Type de 42 ?', ['int', 'entier']), ('Mot-clé pour une fonction ?', ['def'])])"),
          T("[q.repondre('DEF !'), q.question_suivante(), q.score()]", "['Bonne réponse !', None, '1/1']", "q = Quiz([('Mot-clé pour une fonction ?', ['def'])])"),
          T("[q.repondre('def'), q.repondre('encore ?'), q.score()]", "['Bonne réponse !', 'Le quiz est terminé.', '1/1']", "q = Quiz([('Mot-clé pour une fonction ?', ['def'])])"),
        ),
      },
    ],
  },
  );
})();
