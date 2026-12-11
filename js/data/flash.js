/* Pythonnn · exercices flash : de nouveaux petits exercices qui apparaissent pendant un mini-projet ou un projet
   (un de plus chaque jour) pour garder la flamme. FICHIER GÉNÉRÉ par outils/delais/gen_flash.py. */
window.FLASH = {
"1": [
{
"id": "f1-1",
"title": "Flash 1.1 · Le signe d'un nombre",
"prompt": "Écris `signe(n)` qui renvoie `\"positif\"`, `\"négatif\"` ou `\"nul\"`.",
"starter": "def signe(n):\n    pass\n",
"hints": [
"Trois cas : `if`, `elif`, puis le reste."
],
"solution": "def signe(n):\n    if n > 0:\n        return \"positif\"\n    elif n < 0:\n        return \"négatif\"\n    return \"nul\"\n",
"test": {
"kind": "func",
"cases": [
{
"call": "signe(5)",
"expect": "'positif'"
},
{
"call": "signe(-3)",
"expect": "'négatif'"
},
{
"call": "signe(0)",
"expect": "'nul'"
},
{
"call": "signe(0.5)",
"expect": "'positif'"
}
]
}
},
{
"id": "f1-2",
"title": "Flash 1.2 · Majeur ?",
"prompt": "Écris `est_majeur(age)` qui renvoie `True` si l'âge est d'au moins 18 ans, sinon `False`.",
"starter": "def est_majeur(age):\n    pass\n",
"hints": [
"Une comparaison renvoie déjà un booléen."
],
"solution": "def est_majeur(age):\n    return age >= 18\n",
"test": {
"kind": "func",
"cases": [
{
"call": "est_majeur(18)",
"expect": "True"
},
{
"call": "est_majeur(17)",
"expect": "False"
},
{
"call": "est_majeur(40)",
"expect": "True"
}
]
}
},
{
"id": "f1-3",
"title": "Flash 1.3 · Prix TTC",
"prompt": "Écris `prix_ttc(ht)` qui ajoute 20 % de TVA et arrondit à 2 décimales avec `round`.",
"starter": "def prix_ttc(ht):\n    pass\n",
"hints": [
"`round(valeur, 2)`."
],
"solution": "def prix_ttc(ht):\n    return round(ht * 1.2, 2)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "prix_ttc(10)",
"expect": "12.0"
},
{
"call": "prix_ttc(19.99)",
"expect": "23.99"
},
{
"call": "prix_ttc(0)",
"expect": "0.0"
}
]
}
},
{
"id": "f1-4",
"title": "Flash 1.4 · La mention",
"prompt": "Écris `mention(note)` (sur 20) : `\"Très bien\"` dès 16, `\"Bien\"` dès 14, `\"Assez bien\"` dès 12, `\"Passable\"` dès 10, sinon `\"Ajourné\"`.",
"starter": "def mention(note):\n    pass\n",
"hints": [
"Teste de la plus haute note à la plus basse."
],
"solution": "def mention(note):\n    if note >= 16:\n        return \"Très bien\"\n    elif note >= 14:\n        return \"Bien\"\n    elif note >= 12:\n        return \"Assez bien\"\n    elif note >= 10:\n        return \"Passable\"\n    return \"Ajourné\"\n",
"test": {
"kind": "func",
"cases": [
{
"call": "mention(18)",
"expect": "'Très bien'"
},
{
"call": "mention(14)",
"expect": "'Bien'"
},
{
"call": "mention(12.5)",
"expect": "'Assez bien'"
},
{
"call": "mention(10)",
"expect": "'Passable'"
},
{
"call": "mention(7)",
"expect": "'Ajourné'"
}
]
}
},
{
"id": "f1-5",
"title": "Flash 1.5 · Les initiales",
"prompt": "Écris `initiales(prenom, nom)` qui renvoie les initiales en majuscules, avec des points : `initiales(\"awa\", \"diop\")` donne `\"A.D.\"`.",
"starter": "def initiales(prenom, nom):\n    pass\n",
"hints": [
"`texte[0]` est la première lettre, `.upper()` la met en majuscule."
],
"solution": "def initiales(prenom, nom):\n    return prenom[0].upper() + \".\" + nom[0].upper() + \".\"\n",
"test": {
"kind": "func",
"cases": [
{
"call": "initiales('awa', 'diop')",
"expect": "'A.D.'"
},
{
"call": "initiales('Moussa', 'Sow')",
"expect": "'M.S.'"
}
]
}
}
],
"2": [
{
"id": "f2-1",
"title": "Flash 2.1 · Somme de 1 à n",
"prompt": "Écris `somme_jusqua(n)` qui additionne 1 + 2 + … + n **avec une boucle** (sans `sum`).",
"starter": "def somme_jusqua(n):\n    pass\n",
"hints": [
"`range(1, n + 1)` va de 1 à n."
],
"solution": "def somme_jusqua(n):\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total\n",
"test": {
"kind": "func",
"cases": [
{
"call": "somme_jusqua(1)",
"expect": "1"
},
{
"call": "somme_jusqua(10)",
"expect": "55"
},
{
"call": "somme_jusqua(0)",
"expect": "0"
}
],
"forbid": [
"sum("
]
}
},
{
"id": "f2-2",
"title": "Flash 2.2 · Compter les voyelles",
"prompt": "Écris `compte_voyelles(texte)` qui compte les voyelles (a, e, i, o, u, y), majuscules comprises.",
"starter": "def compte_voyelles(texte):\n    pass\n",
"hints": [
"Parcours `texte.lower()` et teste `lettre in \"aeiouy\"`."
],
"solution": "def compte_voyelles(texte):\n    n = 0\n    for lettre in texte.lower():\n        if lettre in \"aeiouy\":\n            n += 1\n    return n\n",
"test": {
"kind": "func",
"cases": [
{
"call": "compte_voyelles('Python')",
"expect": "2"
},
{
"call": "compte_voyelles('ANANAS')",
"expect": "3"
},
{
"call": "compte_voyelles('rythm')",
"expect": "1"
},
{
"call": "compte_voyelles('')",
"expect": "0"
}
]
}
},
{
"id": "f2-3",
"title": "Flash 2.3 · La table de multiplication",
"prompt": "Écris `table(n)` qui renvoie la liste `[n*1, n*2, …, n*10]`.",
"starter": "def table(n):\n    pass\n",
"hints": [
"Une liste vide, puis `append` dans une boucle."
],
"solution": "def table(n):\n    res = []\n    for i in range(1, 11):\n        res.append(n * i)\n    return res\n",
"test": {
"kind": "func",
"cases": [
{
"call": "table(3)",
"expect": "[3, 6, 9, 12, 15, 18, 21, 24, 27, 30]"
},
{
"call": "table(0)",
"expect": "[0, 0, 0, 0, 0, 0, 0, 0, 0, 0]"
}
]
}
},
{
"id": "f2-4",
"title": "Flash 2.4 · Factorielle",
"prompt": "Écris `factorielle(n)` : 1 × 2 × … × n (et `factorielle(0)` vaut 1).",
"starter": "def factorielle(n):\n    pass\n",
"hints": [
"Commence à 1, multiplie dans la boucle."
],
"solution": "def factorielle(n):\n    res = 1\n    for i in range(2, n + 1):\n        res *= i\n    return res\n",
"test": {
"kind": "func",
"cases": [
{
"call": "factorielle(0)",
"expect": "1"
},
{
"call": "factorielle(5)",
"expect": "120"
},
{
"call": "factorielle(10)",
"expect": "3628800"
}
]
}
},
{
"id": "f2-5",
"title": "Flash 2.5 · Nombre de chiffres",
"prompt": "Écris `nb_chiffres(n)` (n entier positif) avec une boucle `while` : divise par 10 tant que c'est possible. `nb_chiffres(0)` vaut 1.",
"starter": "def nb_chiffres(n):\n    pass\n",
"hints": [
"`n //= 10` retire le dernier chiffre."
],
"solution": "def nb_chiffres(n):\n    compte = 1\n    while n >= 10:\n        n //= 10\n        compte += 1\n    return compte\n",
"test": {
"kind": "func",
"cases": [
{
"call": "nb_chiffres(0)",
"expect": "1"
},
{
"call": "nb_chiffres(7)",
"expect": "1"
},
{
"call": "nb_chiffres(2026)",
"expect": "4"
},
{
"call": "nb_chiffres(100000)",
"expect": "6"
}
],
"forbid": [
"len("
]
}
}
],
"3": [
{
"id": "f3-1",
"title": "Flash 3.1 · Le dernier élément",
"prompt": "Écris `dernier(liste)` qui renvoie le dernier élément, ou `None` si la liste est vide.",
"starter": "def dernier(liste):\n    pass\n",
"hints": [
"`liste[-1]` est le dernier élément."
],
"solution": "def dernier(liste):\n    if not liste:\n        return None\n    return liste[-1]\n",
"test": {
"kind": "func",
"cases": [
{
"call": "dernier([1, 2, 3])",
"expect": "3"
},
{
"call": "dernier(['a'])",
"expect": "'a'"
},
{
"call": "dernier([])",
"expect": "None"
}
]
}
},
{
"id": "f3-2",
"title": "Flash 3.2 · Inverser les mots",
"prompt": "Écris `inverse_mots(phrase)` : `\"le chat dort\"` devient `\"dort chat le\"`.",
"starter": "def inverse_mots(phrase):\n    pass\n",
"hints": [
"`split()`, puis `[::-1]`, puis `\" \".join(...)`."
],
"solution": "def inverse_mots(phrase):\n    return \" \".join(phrase.split()[::-1])\n",
"test": {
"kind": "func",
"cases": [
{
"call": "inverse_mots('le chat dort')",
"expect": "'dort chat le'"
},
{
"call": "inverse_mots('Python')",
"expect": "'Python'"
}
]
}
},
{
"id": "f3-3",
"title": "Flash 3.3 · Sans doublons",
"prompt": "Écris `sans_doublons(liste)` qui enlève les doublons **en gardant l'ordre** d'apparition.",
"starter": "def sans_doublons(liste):\n    pass\n",
"hints": [
"Ajoute un élément seulement s'il n'est pas déjà dans le résultat."
],
"solution": "def sans_doublons(liste):\n    res = []\n    for x in liste:\n        if x not in res:\n            res.append(x)\n    return res\n",
"test": {
"kind": "func",
"cases": [
{
"call": "sans_doublons([3, 1, 3, 2, 1])",
"expect": "[3, 1, 2]"
},
{
"call": "sans_doublons([])",
"expect": "[]"
},
{
"call": "sans_doublons(['a', 'a'])",
"expect": "['a']"
}
]
}
},
{
"id": "f3-4",
"title": "Flash 3.4 · Le plus petit et le plus grand",
"prompt": "Écris `min_max(liste)` qui renvoie le tuple `(plus petit, plus grand)`.",
"starter": "def min_max(liste):\n    pass\n",
"hints": [
"Un tuple s'écrit avec des parenthèses : `(a, b)`."
],
"solution": "def min_max(liste):\n    return (min(liste), max(liste))\n",
"test": {
"kind": "func",
"cases": [
{
"call": "min_max([4, 9, 1, 7])",
"expect": "(1, 9)"
},
{
"call": "min_max([5])",
"expect": "(5, 5)"
},
{
"call": "min_max([-2, -8])",
"expect": "(-8, -2)"
}
]
}
},
{
"id": "f3-5",
"title": "Flash 3.5 · Majuscule à chaque mot",
"prompt": "Écris `capitalise(phrase)` qui met une majuscule au début de chaque mot (le reste en minuscules).",
"starter": "def capitalise(phrase):\n    pass\n",
"hints": [
"Pour chaque mot : `m[0].upper() + m[1:].lower()`."
],
"solution": "def capitalise(phrase):\n    return \" \".join(m[0].upper() + m[1:].lower() for m in phrase.split())\n",
"test": {
"kind": "func",
"cases": [
{
"call": "capitalise('bonjour le monde')",
"expect": "'Bonjour Le Monde'"
},
{
"call": "capitalise('pYTHON rocks')",
"expect": "'Python Rocks'"
}
]
}
}
],
"4": [
{
"id": "f4-1",
"title": "Flash 4.1 · Compter les lettres",
"prompt": "Écris `compte_lettres(mot)` qui renvoie un dictionnaire lettre → nombre d'apparitions.",
"starter": "def compte_lettres(mot):\n    pass\n",
"hints": [
"`d.get(l, 0) + 1`."
],
"solution": "def compte_lettres(mot):\n    d = {}\n    for l in mot:\n        d[l] = d.get(l, 0) + 1\n    return d\n",
"test": {
"kind": "func",
"cases": [
{
"call": "compte_lettres('banane')",
"expect": "{'b': 1, 'a': 2, 'n': 2, 'e': 1}"
},
{
"call": "compte_lettres('')",
"expect": "{}"
}
]
}
},
{
"id": "f4-2",
"title": "Flash 4.2 · Inverser un dictionnaire",
"prompt": "Écris `inverser(d)` qui échange clés et valeurs : `{\"a\": 1}` devient `{1: \"a\"}`.",
"starter": "def inverser(d):\n    pass\n",
"hints": [
"Parcours `d.items()`."
],
"solution": "def inverser(d):\n    return {v: k for k, v in d.items()}\n",
"test": {
"kind": "func",
"cases": [
{
"call": "inverser({'a': 1, 'b': 2})",
"expect": "{1: 'a', 2: 'b'}"
},
{
"call": "inverser({})",
"expect": "{}"
}
]
}
},
{
"id": "f4-3",
"title": "Flash 4.3 · Les éléments communs",
"prompt": "Écris `communs(a, b)` qui renvoie la liste **triée** des éléments présents dans les deux listes (sans doublon).",
"starter": "def communs(a, b):\n    pass\n",
"hints": [
"L'intersection de deux ensembles : `&`."
],
"solution": "def communs(a, b):\n    return sorted(set(a) & set(b))\n",
"test": {
"kind": "func",
"cases": [
{
"call": "communs([1, 2, 3, 2], [2, 3, 4])",
"expect": "[2, 3]"
},
{
"call": "communs(['x'], ['y'])",
"expect": "[]"
}
]
}
},
{
"id": "f4-4",
"title": "Flash 4.4 · Le total du panier",
"prompt": "Écris `total_panier(panier, prix)` : `panier` associe un article à une quantité, `prix` un article à son prix. Renvoie le total.",
"starter": "def total_panier(panier, prix):\n    pass\n",
"hints": [
"Quantité × prix, pour chaque article."
],
"solution": "def total_panier(panier, prix):\n    total = 0\n    for article, qte in panier.items():\n        total += qte * prix[article]\n    return total\n",
"test": {
"kind": "func",
"cases": [
{
"call": "total_panier({'pain': 2, 'lait': 1}, {'pain': 1.5, 'lait': 0.9, 'riz': 2})",
"expect": "3.9"
},
{
"call": "total_panier({}, {'pain': 1})",
"expect": "0"
}
]
}
},
{
"id": "f4-5",
"title": "Flash 4.5 · Le plus fréquent",
"prompt": "Écris `plus_frequent(liste)` qui renvoie l'élément le plus fréquent (en cas d'égalité, celui qui apparaît en premier).",
"starter": "def plus_frequent(liste):\n    pass\n",
"hints": [
"Compte d'abord avec un dictionnaire, puis cherche le maximum."
],
"solution": "def plus_frequent(liste):\n    compte = {}\n    for x in liste:\n        compte[x] = compte.get(x, 0) + 1\n    meilleur = liste[0]\n    for x in liste:\n        if compte[x] > compte[meilleur]:\n            meilleur = x\n    return meilleur\n",
"test": {
"kind": "func",
"cases": [
{
"call": "plus_frequent([1, 3, 3, 2, 1, 3])",
"expect": "3"
},
{
"call": "plus_frequent(['a', 'b', 'b', 'a'])",
"expect": "'a'"
},
{
"call": "plus_frequent([7])",
"expect": "7"
}
]
}
}
],
"5": [
{
"id": "f5-1",
"title": "Flash 5.1 · Saluer poliment",
"prompt": "Écris `saluer(nom, poli=False)` : `\"Salut Ana\"`, ou `\"Bonjour Ana\"` si `poli` vaut `True`.",
"starter": "def saluer(nom, poli=False):\n    pass\n",
"hints": [
"Un paramètre avec une valeur par défaut : `poli=False`."
],
"solution": "def saluer(nom, poli=False):\n    return (\"Bonjour \" if poli else \"Salut \") + nom\n",
"test": {
"kind": "func",
"cases": [
{
"call": "saluer('Ana')",
"expect": "'Salut Ana'"
},
{
"call": "saluer('Ana', poli=True)",
"expect": "'Bonjour Ana'"
},
{
"call": "saluer('Bob', True)",
"expect": "'Bonjour Bob'"
}
]
}
},
{
"id": "f5-2",
"title": "Flash 5.2 · Moyenne à volonté",
"prompt": "Écris `moyenne(*notes)` qui accepte autant de notes qu'on veut, et renvoie `0` s'il n'y en a aucune.",
"starter": "def moyenne(*notes):\n    pass\n",
"hints": [
"`*notes` reçoit un tuple."
],
"solution": "def moyenne(*notes):\n    if not notes:\n        return 0\n    return sum(notes) / len(notes)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "moyenne(10, 20)",
"expect": "15.0"
},
{
"call": "moyenne(12)",
"expect": "12.0"
},
{
"call": "moyenne()",
"expect": "0"
}
]
}
},
{
"id": "f5-3",
"title": "Flash 5.3 · Appliquer une fonction",
"prompt": "Écris `applique(f, liste)` qui renvoie la liste des `f(x)` pour chaque `x`.",
"starter": "def applique(f, liste):\n    pass\n",
"hints": [
"Une fonction est une valeur : on peut l'appeler avec `f(x)`."
],
"solution": "def applique(f, liste):\n    return [f(x) for x in liste]\n",
"test": {
"kind": "func",
"cases": [
{
"call": "applique(abs, [-1, 2, -3])",
"expect": "[1, 2, 3]"
},
{
"call": "applique(len, ['a', 'abc'])",
"expect": "[1, 3]"
},
{
"call": "applique(lambda x: x * 2, [1, 2])",
"expect": "[2, 4]"
}
]
}
},
{
"id": "f5-4",
"title": "Flash 5.4 · Puissance par défaut",
"prompt": "Écris `puissance(x, n=2)` qui renvoie x à la puissance n (au carré par défaut).",
"starter": "def puissance(x, n=2):\n    pass\n",
"hints": [
"`**` est l'opérateur puissance."
],
"solution": "def puissance(x, n=2):\n    return x ** n\n",
"test": {
"kind": "func",
"cases": [
{
"call": "puissance(3)",
"expect": "9"
},
{
"call": "puissance(2, 10)",
"expect": "1024"
},
{
"call": "puissance(5, n=0)",
"expect": "1"
}
]
}
},
{
"id": "f5-5",
"title": "Flash 5.5 · Compter un mot",
"prompt": "Écris `compter_mot(texte, mot)` qui compte combien de fois `mot` apparaît comme mot entier, sans tenir compte des majuscules.",
"starter": "def compter_mot(texte, mot):\n    pass\n",
"hints": [
"`split()` découpe en mots, `.count()` compte."
],
"solution": "def compter_mot(texte, mot):\n    return texte.lower().split().count(mot.lower())\n",
"test": {
"kind": "func",
"cases": [
{
"call": "compter_mot('Le chat et le chien', 'le')",
"expect": "2"
},
{
"call": "compter_mot('python', 'java')",
"expect": "0"
}
]
}
}
],
"6": [
{
"id": "f6-1",
"title": "Flash 6.1 · Convertir sans planter",
"prompt": "Écris `en_entier(texte)` qui renvoie l'entier lu dans le texte, ou `None` si ce n'est pas un nombre. Utilise `try` / `except`.",
"starter": "def en_entier(texte):\n    pass\n",
"hints": [
"`int('abc')` lève `ValueError`."
],
"solution": "def en_entier(texte):\n    try:\n        return int(texte)\n    except ValueError:\n        return None\n",
"test": {
"kind": "func",
"cases": [
{
"call": "en_entier('42')",
"expect": "42"
},
{
"call": "en_entier('abc')",
"expect": "None"
},
{
"call": "en_entier('-7')",
"expect": "-7"
}
]
}
},
{
"id": "f6-2",
"title": "Flash 6.2 · Division sûre",
"prompt": "Écris `division_sure(a, b)` qui renvoie `a / b`, ou `None` si `b` vaut 0 (attrape `ZeroDivisionError`).",
"starter": "def division_sure(a, b):\n    pass\n",
"hints": [
"`except ZeroDivisionError:`."
],
"solution": "def division_sure(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None\n",
"test": {
"kind": "func",
"cases": [
{
"call": "division_sure(10, 4)",
"expect": "2.5"
},
{
"call": "division_sure(1, 0)",
"expect": "None"
}
]
}
},
{
"id": "f6-3",
"title": "Flash 6.3 · Vers JSON",
"prompt": "Écris `vers_json(d)` qui transforme un dictionnaire en texte JSON avec les clés triées (`json.dumps(..., sort_keys=True)`).",
"starter": "import json\n\ndef vers_json(d):\n    pass\n",
"hints": [
"N'oublie pas `import json`."
],
"solution": "import json\n\ndef vers_json(d):\n    return json.dumps(d, sort_keys=True)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "vers_json({'b': 2, 'a': 1})",
"expect": "'{\"a\": 1, \"b\": 2}'"
},
{
"call": "vers_json({})",
"expect": "'{}'"
}
]
}
},
{
"id": "f6-4",
"title": "Flash 6.4 · Lire du JSON abîmé",
"prompt": "Écris `lire_json(texte)` qui renvoie l'objet lu, ou un dictionnaire vide `{}` si le texte n'est pas du JSON valide.",
"starter": "import json\n\ndef lire_json(texte):\n    pass\n",
"hints": [
"`json.loads` lève `json.JSONDecodeError`."
],
"solution": "import json\n\ndef lire_json(texte):\n    try:\n        return json.loads(texte)\n    except json.JSONDecodeError:\n        return {}\n",
"test": {
"kind": "func",
"cases": [
{
"call": "lire_json('{\"nom\": \"Ana\"}')",
"expect": "{'nom': 'Ana'}"
},
{
"call": "lire_json('{nom: Ana')",
"expect": "{}"
},
{
"call": "lire_json('[1, 2]')",
"expect": "[1, 2]"
}
]
}
},
{
"id": "f6-5",
"title": "Flash 6.5 · Les lignes utiles",
"prompt": "Un fichier lu donne un texte. Écris `lignes_utiles(texte)` qui renvoie la liste des lignes sans espaces autour, en ignorant les lignes vides et celles qui commencent par `#`.",
"starter": "def lignes_utiles(texte):\n    pass\n",
"hints": [
"`splitlines()`, `strip()`, `startswith(\"#\")`."
],
"solution": "def lignes_utiles(texte):\n    res = []\n    for ligne in texte.splitlines():\n        ligne = ligne.strip()\n        if ligne and not ligne.startswith(\"#\"):\n            res.append(ligne)\n    return res\n",
"test": {
"kind": "func",
"cases": [
{
"call": "lignes_utiles('a\\n\\n  b  \\n# note\\nc')",
"expect": "['a', 'b', 'c']"
},
{
"call": "lignes_utiles('')",
"expect": "[]"
}
]
}
}
],
"7": [
{
"id": "f7-1",
"title": "Flash 7.1 · Carrés des pairs",
"prompt": "Écris `carres_pairs(liste)` en **une compréhension de liste** : les carrés des nombres pairs.",
"starter": "def carres_pairs(liste):\n    pass\n",
"hints": [
"`[x * x for x in liste if ...]`."
],
"solution": "def carres_pairs(liste):\n    return [x * x for x in liste if x % 2 == 0]\n",
"test": {
"kind": "func",
"cases": [
{
"call": "carres_pairs([1, 2, 3, 4])",
"expect": "[4, 16]"
},
{
"call": "carres_pairs([1, 3])",
"expect": "[]"
}
]
}
},
{
"id": "f7-2",
"title": "Flash 7.2 · Longueur des mots",
"prompt": "Écris `longueurs(mots)` avec une compréhension de dictionnaire : mot → longueur.",
"starter": "def longueurs(mots):\n    pass\n",
"hints": [
"`{m: len(m) for m in mots}`."
],
"solution": "def longueurs(mots):\n    return {m: len(m) for m in mots}\n",
"test": {
"kind": "func",
"cases": [
{
"call": "longueurs(['chat', 'souris'])",
"expect": "{'chat': 4, 'souris': 6}"
},
{
"call": "longueurs([])",
"expect": "{}"
}
]
}
},
{
"id": "f7-3",
"title": "Flash 7.3 · Numéroter",
"prompt": "Écris `numerote(liste)` avec `enumerate` : `[\"pain\", \"lait\"]` donne `[\"1. pain\", \"2. lait\"]`.",
"starter": "def numerote(liste):\n    pass\n",
"hints": [
"`enumerate(liste, start=1)`."
],
"solution": "def numerote(liste):\n    return [f\"{i}. {x}\" for i, x in enumerate(liste, start=1)]\n",
"test": {
"kind": "func",
"cases": [
{
"call": "numerote(['pain', 'lait'])",
"expect": "['1. pain', '2. lait']"
},
{
"call": "numerote([])",
"expect": "[]"
}
]
}
},
{
"id": "f7-4",
"title": "Flash 7.4 · Fusionner avec zip",
"prompt": "Écris `fusion(cles, valeurs)` qui renvoie le dictionnaire qui associe chaque clé à sa valeur, avec `zip`.",
"starter": "def fusion(cles, valeurs):\n    pass\n",
"hints": [
"`dict(zip(a, b))`."
],
"solution": "def fusion(cles, valeurs):\n    return dict(zip(cles, valeurs))\n",
"test": {
"kind": "func",
"cases": [
{
"call": "fusion(['a', 'b'], [1, 2])",
"expect": "{'a': 1, 'b': 2}"
},
{
"call": "fusion([], [])",
"expect": "{}"
}
]
}
},
{
"id": "f7-5",
"title": "Flash 7.5 · Tous positifs ?",
"prompt": "Écris `tous_positifs(liste)` avec `all` : `True` si tous les nombres sont strictement positifs.",
"starter": "def tous_positifs(liste):\n    pass\n",
"hints": [
"`all(... for x in liste)`."
],
"solution": "def tous_positifs(liste):\n    return all(x > 0 for x in liste)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "tous_positifs([1, 5, 2])",
"expect": "True"
},
{
"call": "tous_positifs([1, -5])",
"expect": "False"
},
{
"call": "tous_positifs([])",
"expect": "True"
}
]
}
}
],
"8": [
{
"id": "f8-1",
"title": "Flash 8.1 · Un bon nom de variable",
"prompt": "Écris `nom_valide(nom)` : `True` si le nom est en snake_case, c'est-à-dire non vide, en minuscules, avec seulement lettres, chiffres et `_`, et ne commence pas par un chiffre.",
"starter": "def nom_valide(nom):\n    pass\n",
"hints": [
"`isdigit()`, `islower()` sur chaque caractère."
],
"solution": "def nom_valide(nom):\n    if not nom or nom[0].isdigit():\n        return False\n    return all(c.islower() or c.isdigit() or c == \"_\" for c in nom)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "nom_valide('prix_total')",
"expect": "True"
},
{
"call": "nom_valide('PrixTotal')",
"expect": "False"
},
{
"call": "nom_valide('2eme')",
"expect": "False"
},
{
"call": "nom_valide('')",
"expect": "False"
},
{
"call": "nom_valide('age2')",
"expect": "True"
}
]
}
},
{
"id": "f8-2",
"title": "Flash 8.2 · La racine avec math",
"prompt": "Écris `racine(x)` qui importe le module `math` et renvoie la racine carrée de x arrondie à 2 décimales.",
"starter": "import math\n\ndef racine(x):\n    pass\n",
"hints": [
"`import math` puis `math.sqrt(x)`."
],
"solution": "import math\n\ndef racine(x):\n    return round(math.sqrt(x), 2)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "racine(16)",
"expect": "4.0"
},
{
"call": "racine(2)",
"expect": "1.41"
}
]
}
},
{
"id": "f8-3",
"title": "Flash 8.3 · Un slug propre",
"prompt": "Écris `slug(titre)` : minuscules, espaces autour retirés, et chaque espace remplacé par `-`. `\"  Mon Projet Python \"` donne `\"mon-projet-python\"`.",
"starter": "def slug(titre):\n    pass\n",
"hints": [
"`split()` sans argument gère les espaces multiples."
],
"solution": "def slug(titre):\n    return \"-\".join(titre.lower().split())\n",
"test": {
"kind": "func",
"cases": [
{
"call": "slug('  Mon Projet Python ')",
"expect": "'mon-projet-python'"
},
{
"call": "slug('gitpulse')",
"expect": "'gitpulse'"
}
]
}
},
{
"id": "f8-4",
"title": "Flash 8.4 · Le PGCD",
"prompt": "Écris `pgcd(a, b)` en utilisant `math.gcd` (n'écris pas l'algorithme : utilise la bibliothèque).",
"starter": "from math import gcd\n\ndef pgcd(a, b):\n    pass\n",
"hints": [
"`from math import gcd`."
],
"solution": "from math import gcd\n\ndef pgcd(a, b):\n    return gcd(a, b)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "pgcd(12, 18)",
"expect": "6"
},
{
"call": "pgcd(7, 5)",
"expect": "1"
}
]
}
},
{
"id": "f8-5",
"title": "Flash 8.5 · Le hasard reproductible",
"prompt": "Écris `tirage(graine)` : crée `random.Random(graine)` et renvoie un tirage `randint(1, 100)`. Avec la même graine, on obtient toujours le même nombre.",
"starter": "import random\n\ndef tirage(graine):\n    pass\n",
"hints": [
"`random.Random(graine)` crée un générateur indépendant."
],
"solution": "import random\n\ndef tirage(graine):\n    return random.Random(graine).randint(1, 100)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "tirage(42)",
"expect": "82"
},
{
"call": "tirage(7)",
"expect": "42"
},
{
"call": "tirage(42) == tirage(42)",
"expect": "True"
}
]
}
}
],
"9": [
{
"id": "f9-1",
"title": "Flash 9.1 · Débogue : pair ou impair",
"prompt": "Ce code a un bug. Trouve-le et corrige-le : `est_pair(n)` doit renvoyer `True` pour un nombre pair.",
"starter": "def est_pair(n):\n    return n % 2 == 1\n",
"hints": [
"Un nombre pair a un reste de 0 quand on le divise par 2."
],
"solution": "def est_pair(n):\n    return n % 2 == 0\n",
"test": {
"kind": "func",
"cases": [
{
"call": "est_pair(4)",
"expect": "True"
},
{
"call": "est_pair(7)",
"expect": "False"
},
{
"call": "est_pair(0)",
"expect": "True"
}
]
}
},
{
"id": "f9-2",
"title": "Flash 9.2 · Débogue : le maximum",
"prompt": "Ce `maximum(liste)` marche… sauf avec des nombres négatifs. Corrige-le (sans utiliser `max`).",
"starter": "def maximum(liste):\n    m = 0\n    for x in liste:\n        if x > m:\n            m = x\n    return m\n",
"hints": [
"Commence avec le premier élément au lieu de 0."
],
"solution": "def maximum(liste):\n    m = liste[0]\n    for x in liste:\n        if x > m:\n            m = x\n    return m\n",
"test": {
"kind": "func",
"cases": [
{
"call": "maximum([3, 9, 2])",
"expect": "9"
},
{
"call": "maximum([-5, -2, -9])",
"expect": "-2"
}
],
"forbid": [
"max("
]
}
},
{
"id": "f9-3",
"title": "Flash 9.3 · Débogue : le compte à rebours",
"prompt": "`compte_a_rebours(n)` doit renvoyer `[n, n-1, …, 1]`. Il manque quelque chose : corrige-le.",
"starter": "def compte_a_rebours(n):\n    return list(range(n, 0))\n",
"hints": [
"Pour descendre, `range` a besoin d'un pas de -1."
],
"solution": "def compte_a_rebours(n):\n    return list(range(n, 0, -1))\n",
"test": {
"kind": "func",
"cases": [
{
"call": "compte_a_rebours(3)",
"expect": "[3, 2, 1]"
},
{
"call": "compte_a_rebours(1)",
"expect": "[1]"
}
]
}
},
{
"id": "f9-4",
"title": "Flash 9.4 · Lever une erreur claire",
"prompt": "Écris `verifie_age(age)` qui renvoie l'âge s'il est entre 0 et 130, et lève `ValueError` sinon.",
"starter": "def verifie_age(age):\n    pass\n",
"hints": [
"`raise ValueError(\"message\")`."
],
"solution": "def verifie_age(age):\n    if age < 0 or age > 130:\n        raise ValueError(\"âge invalide\")\n    return age\n",
"test": {
"kind": "func",
"cases": [
{
"call": "verifie_age(30)",
"expect": "30"
},
{
"call": "verifie_age(-1)",
"raises": "ValueError"
},
{
"call": "verifie_age(200)",
"raises": "ValueError"
}
]
}
},
{
"id": "f9-5",
"title": "Flash 9.5 · Débogue : la somme",
"prompt": "Cette somme renvoie toujours le premier nombre. Corrige l'indentation.",
"starter": "def somme(liste):\n    total = 0\n    for x in liste:\n        total += x\n        return total\n",
"hints": [
"Le `return` est dans la boucle : sors-le."
],
"solution": "def somme(liste):\n    total = 0\n    for x in liste:\n        total += x\n    return total\n",
"test": {
"kind": "func",
"cases": [
{
"call": "somme([1, 2, 3])",
"expect": "6"
},
{
"call": "somme([])",
"expect": "0"
}
]
}
}
],
"10": [
{
"id": "f10-1",
"title": "Flash 10.1 · Le jour de la semaine",
"prompt": "Écris `jour_semaine(texte)` : à partir d'une date `\"AAAA-MM-JJ\"`, renvoie le jour en français (`\"lundi\"` … `\"dimanche\"`). Utilise `datetime.date.fromisoformat` et `.weekday()`.",
"starter": "from datetime import date\n\ndef jour_semaine(texte):\n    pass\n",
"hints": [
"`weekday()` renvoie 0 pour lundi."
],
"solution": "from datetime import date\n\nJOURS = [\"lundi\", \"mardi\", \"mercredi\", \"jeudi\", \"vendredi\", \"samedi\", \"dimanche\"]\n\ndef jour_semaine(texte):\n    return JOURS[date.fromisoformat(texte).weekday()]\n",
"test": {
"kind": "func",
"cases": [
{
"call": "jour_semaine('2026-12-11')",
"expect": "'vendredi'"
},
{
"call": "jour_semaine('2000-01-01')",
"expect": "'samedi'"
}
]
}
},
{
"id": "f10-2",
"title": "Flash 10.2 · Extraire les nombres",
"prompt": "Écris `nombres(texte)` qui renvoie la liste des nombres entiers trouvés dans le texte, avec le module `re`.",
"starter": "import re\n\ndef nombres(texte):\n    pass\n",
"hints": [
"`re.findall(r\"\\d+\", texte)`."
],
"solution": "import re\n\ndef nombres(texte):\n    return [int(x) for x in re.findall(r\"\\d+\", texte)]\n",
"test": {
"kind": "func",
"cases": [
{
"call": "nombres('3 pommes et 12 poires')",
"expect": "[3, 12]"
},
{
"call": "nombres('rien')",
"expect": "[]"
}
]
}
},
{
"id": "f10-3",
"title": "Flash 10.3 · Le mot le plus fréquent",
"prompt": "Écris `top_mot(texte)` avec `collections.Counter` : le mot le plus fréquent (texte en minuscules, découpé avec `split`).",
"starter": "from collections import Counter\n\ndef top_mot(texte):\n    pass\n",
"hints": [
"`Counter(...).most_common(1)`."
],
"solution": "from collections import Counter\n\ndef top_mot(texte):\n    return Counter(texte.lower().split()).most_common(1)[0][0]\n",
"test": {
"kind": "func",
"cases": [
{
"call": "top_mot('le chat et le chien et le lapin')",
"expect": "'le'"
},
{
"call": "top_mot('Python python java')",
"expect": "'python'"
}
]
}
},
{
"id": "f10-4",
"title": "Flash 10.4 · Jours entre deux dates",
"prompt": "Écris `jours_entre(a, b)` : le nombre de jours de la date `a` à la date `b` (textes `\"AAAA-MM-JJ\"`).",
"starter": "from datetime import date\n\ndef jours_entre(a, b):\n    pass\n",
"hints": [
"La différence de deux dates a un attribut `.days`."
],
"solution": "from datetime import date\n\ndef jours_entre(a, b):\n    return (date.fromisoformat(b) - date.fromisoformat(a)).days\n",
"test": {
"kind": "func",
"cases": [
{
"call": "jours_entre('2026-12-01', '2026-12-25')",
"expect": "24"
},
{
"call": "jours_entre('2026-01-01', '2027-01-01')",
"expect": "365"
}
]
}
},
{
"id": "f10-5",
"title": "Flash 10.5 · L'extension d'un fichier",
"prompt": "Écris `extension(nom)` avec `pathlib.Path` : `\"rapport.final.pdf\"` donne `\".pdf\"`, et un nom sans extension donne `\"\"`.",
"starter": "from pathlib import Path\n\ndef extension(nom):\n    pass\n",
"hints": [
"`Path(nom).suffix`."
],
"solution": "from pathlib import Path\n\ndef extension(nom):\n    return Path(nom).suffix\n",
"test": {
"kind": "func",
"cases": [
{
"call": "extension('rapport.final.pdf')",
"expect": "'.pdf'"
},
{
"call": "extension('README')",
"expect": "''"
},
{
"call": "extension('photo.JPG')",
"expect": "'.JPG'"
}
]
}
}
],
"11": [
{
"id": "f11-1",
"title": "Flash 11.1 · Un compteur",
"prompt": "Crée la classe `Compteur` : `valeur` commence à 0, `incremente()` ajoute 1, `reinitialise()` remet à 0.",
"starter": "class Compteur:\n    pass\n",
"hints": [
"Initialise `self.valeur` dans `__init__`."
],
"solution": "class Compteur:\n    def __init__(self):\n        self.valeur = 0\n\n    def incremente(self):\n        self.valeur += 1\n\n    def reinitialise(self):\n        self.valeur = 0\n",
"test": {
"kind": "func",
"cases": [
{
"call": "c.valeur",
"expect": "0",
"setup": "c = Compteur()"
},
{
"call": "c.valeur",
"expect": "2",
"setup": "c = Compteur()\nc.incremente()\nc.incremente()"
},
{
"call": "c.valeur",
"expect": "0",
"setup": "c = Compteur()\nc.incremente()\nc.reinitialise()"
}
]
}
},
{
"id": "f11-2",
"title": "Flash 11.2 · Le rectangle",
"prompt": "Crée `Rectangle(largeur, hauteur)` avec les méthodes `aire()` et `perimetre()`.",
"starter": "class Rectangle:\n    pass\n",
"hints": [
"Garde largeur et hauteur dans `self`."
],
"solution": "class Rectangle:\n    def __init__(self, largeur, hauteur):\n        self.largeur = largeur\n        self.hauteur = hauteur\n\n    def aire(self):\n        return self.largeur * self.hauteur\n\n    def perimetre(self):\n        return 2 * (self.largeur + self.hauteur)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "Rectangle(3, 4).aire()",
"expect": "12"
},
{
"call": "Rectangle(3, 4).perimetre()",
"expect": "14"
},
{
"call": "Rectangle(1, 1).aire()",
"expect": "1"
}
]
}
},
{
"id": "f11-3",
"title": "Flash 11.3 · Le compte bancaire",
"prompt": "Crée `CompteBancaire(solde=0)` avec `depot(montant)` et `retrait(montant)`. Un retrait plus grand que le solde lève `ValueError`.",
"starter": "class CompteBancaire:\n    pass\n",
"hints": [
"`raise ValueError(...)` dans `retrait`."
],
"solution": "class CompteBancaire:\n    def __init__(self, solde=0):\n        self.solde = solde\n\n    def depot(self, montant):\n        self.solde += montant\n\n    def retrait(self, montant):\n        if montant > self.solde:\n            raise ValueError(\"solde insuffisant\")\n        self.solde -= montant\n",
"test": {
"kind": "func",
"cases": [
{
"call": "c.solde",
"expect": "120",
"setup": "c = CompteBancaire(100)\nc.depot(50)\nc.retrait(30)"
},
{
"call": "c.solde",
"expect": "0",
"setup": "c = CompteBancaire()"
},
{
"call": "CompteBancaire(10).retrait(50)",
"raises": "ValueError"
}
]
}
},
{
"id": "f11-4",
"title": "Flash 11.4 · La distance entre deux points",
"prompt": "Crée `Point(x, y)` avec `distance(autre)` qui renvoie la distance (théorème de Pythagore).",
"starter": "class Point:\n    pass\n",
"hints": [
"√((x1-x2)² + (y1-y2)²), et `** 0.5` pour la racine."
],
"solution": "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def distance(self, autre):\n        return ((self.x - autre.x) ** 2 + (self.y - autre.y) ** 2) ** 0.5\n",
"test": {
"kind": "func",
"cases": [
{
"call": "Point(0, 0).distance(Point(3, 4))",
"expect": "5.0"
},
{
"call": "Point(1, 1).distance(Point(1, 1))",
"expect": "0.0"
}
]
}
},
{
"id": "f11-5",
"title": "Flash 11.5 · Le panier",
"prompt": "Crée `Panier` : `ajouter(article, prix)` mémorise un article, `total()` renvoie la somme des prix, `nombre()` le nombre d'articles.",
"starter": "class Panier:\n    pass\n",
"hints": [
"Une liste d'articles dans `__init__`."
],
"solution": "class Panier:\n    def __init__(self):\n        self.articles = []\n\n    def ajouter(self, article, prix):\n        self.articles.append((article, prix))\n\n    def total(self):\n        return sum(p for _, p in self.articles)\n\n    def nombre(self):\n        return len(self.articles)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "p.total()",
"expect": "2.5",
"setup": "p = Panier()\np.ajouter('pain', 1.5)\np.ajouter('lait', 1)"
},
{
"call": "p.nombre()",
"expect": "1",
"setup": "p = Panier()\np.ajouter('pain', 1.5)"
},
{
"call": "p.total()",
"expect": "0",
"setup": "p = Panier()"
}
]
}
}
],
"12": [
{
"id": "f12-1",
"title": "Flash 12.1 · Les animaux parlent",
"prompt": "Crée `Animal(nom)` avec `parler()` qui renvoie `\"...\"`, puis `Chien(Animal)` dont `parler()` renvoie `\"<nom> : Wouf\"`.",
"starter": "class Animal:\n    pass\n\nclass Chien(Animal):\n    pass\n",
"hints": [
"`Chien` hérite de `__init__` : redéfinis seulement `parler`."
],
"solution": "class Animal:\n    def __init__(self, nom):\n        self.nom = nom\n\n    def parler(self):\n        return \"...\"\n\nclass Chien(Animal):\n    def parler(self):\n        return self.nom + \" : Wouf\"\n",
"test": {
"kind": "func",
"cases": [
{
"call": "Animal('Rex').parler()",
"expect": "'...'"
},
{
"call": "Chien('Rex').parler()",
"expect": "'Rex : Wouf'"
},
{
"call": "isinstance(Chien('Rex'), Animal)",
"expect": "True"
}
]
}
},
{
"id": "f12-2",
"title": "Flash 12.2 · Formes et polymorphisme",
"prompt": "Crée `Carre(cote)` et `Cercle(rayon)`, chacune avec `aire()` (prends `math.pi`, arrondi à 2 décimales). Puis `aire_totale(formes)` qui additionne les aires (arrondie à 2 décimales).",
"starter": "import math\n\nclass Carre:\n    pass\n\nclass Cercle:\n    pass\n\ndef aire_totale(formes):\n    pass\n",
"hints": [
"Chaque classe a sa propre `aire()` ; `aire_totale` appelle `f.aire()` sans savoir laquelle."
],
"solution": "import math\n\nclass Carre:\n    def __init__(self, cote):\n        self.cote = cote\n\n    def aire(self):\n        return round(self.cote ** 2, 2)\n\nclass Cercle:\n    def __init__(self, rayon):\n        self.rayon = rayon\n\n    def aire(self):\n        return round(math.pi * self.rayon ** 2, 2)\n\ndef aire_totale(formes):\n    return round(sum(f.aire() for f in formes), 2)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "Carre(3).aire()",
"expect": "9"
},
{
"call": "Cercle(1).aire()",
"expect": "3.14"
},
{
"call": "aire_totale([Carre(2), Cercle(1)])",
"expect": "7.14"
}
]
}
},
{
"id": "f12-3",
"title": "Flash 12.3 · Le manager et super()",
"prompt": "Crée `Employe(nom, salaire)` avec `paie()` qui renvoie le salaire, puis `Manager(Employe)` qui reçoit en plus une `prime` et dont `paie()` ajoute la prime. Utilise `super()`.",
"starter": "class Employe:\n    pass\n\nclass Manager(Employe):\n    pass\n",
"hints": [
"`super().__init__(nom, salaire)`."
],
"solution": "class Employe:\n    def __init__(self, nom, salaire):\n        self.nom = nom\n        self.salaire = salaire\n\n    def paie(self):\n        return self.salaire\n\nclass Manager(Employe):\n    def __init__(self, nom, salaire, prime):\n        super().__init__(nom, salaire)\n        self.prime = prime\n\n    def paie(self):\n        return super().paie() + self.prime\n",
"test": {
"kind": "func",
"cases": [
{
"call": "Employe('Ana', 2000).paie()",
"expect": "2000"
},
{
"call": "Manager('Bob', 3000, 500).paie()",
"expect": "3500"
},
{
"call": "Manager('Bob', 3000, 500).nom",
"expect": "'Bob'"
}
]
}
},
{
"id": "f12-4",
"title": "Flash 12.4 · Composition : la voiture",
"prompt": "Crée `Moteur` avec `demarrer()` qui renvoie `\"Vroum\"`, et `Voiture(marque)` qui **possède** un moteur (`self.moteur = Moteur()`) et dont `demarrer()` renvoie `\"<marque> : Vroum\"`.",
"starter": "class Moteur:\n    pass\n\nclass Voiture:\n    pass\n",
"hints": [
"La voiture délègue au moteur."
],
"solution": "class Moteur:\n    def demarrer(self):\n        return \"Vroum\"\n\nclass Voiture:\n    def __init__(self, marque):\n        self.marque = marque\n        self.moteur = Moteur()\n\n    def demarrer(self):\n        return self.marque + \" : \" + self.moteur.demarrer()\n",
"test": {
"kind": "func",
"cases": [
{
"call": "Voiture('Renault').demarrer()",
"expect": "'Renault : Vroum'"
},
{
"call": "isinstance(Voiture('X').moteur, Moteur)",
"expect": "True"
}
]
}
},
{
"id": "f12-5",
"title": "Flash 12.5 · Chacun sa description",
"prompt": "Crée `Produit(nom, prix)` avec `decrire()` → `\"<nom> : <prix> €\"`, puis `Livre(Produit)` qui ajoute un `auteur` et dont `decrire()` renvoie `\"<nom> de <auteur> : <prix> €\"`.",
"starter": "class Produit:\n    pass\n\nclass Livre(Produit):\n    pass\n",
"hints": [
"Redéfinis `decrire` dans `Livre`."
],
"solution": "class Produit:\n    def __init__(self, nom, prix):\n        self.nom = nom\n        self.prix = prix\n\n    def decrire(self):\n        return f\"{self.nom} : {self.prix} €\"\n\nclass Livre(Produit):\n    def __init__(self, nom, prix, auteur):\n        super().__init__(nom, prix)\n        self.auteur = auteur\n\n    def decrire(self):\n        return f\"{self.nom} de {self.auteur} : {self.prix} €\"\n",
"test": {
"kind": "func",
"cases": [
{
"call": "Produit('Stylo', 2).decrire()",
"expect": "'Stylo : 2 €'"
},
{
"call": "Livre('Python', 25, 'Ana').decrire()",
"expect": "'Python de Ana : 25 €'"
}
]
}
}
],
"13": [
{
"id": "f13-1",
"title": "Flash 13.1 · Afficher une fraction",
"prompt": "Crée `Fraction(num, den)` avec `__str__` qui renvoie `\"num/den\"`.",
"starter": "class Fraction:\n    pass\n",
"hints": [
"`str(objet)` appelle `__str__`."
],
"solution": "class Fraction:\n    def __init__(self, num, den):\n        self.num = num\n        self.den = den\n\n    def __str__(self):\n        return f\"{self.num}/{self.den}\"\n",
"test": {
"kind": "func",
"cases": [
{
"call": "str(Fraction(1, 2))",
"expect": "'1/2'"
},
{
"call": "str(Fraction(3, 4))",
"expect": "'3/4'"
}
]
}
},
{
"id": "f13-2",
"title": "Flash 13.2 · Des points égaux",
"prompt": "Crée `Point(x, y)` avec `__eq__` : deux points sont égaux si x et y sont égaux.",
"starter": "class Point:\n    pass\n",
"hints": [
"`__eq__(self, autre)` renvoie un booléen."
],
"solution": "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __eq__(self, autre):\n        return self.x == autre.x and self.y == autre.y\n",
"test": {
"kind": "func",
"cases": [
{
"call": "Point(1, 2) == Point(1, 2)",
"expect": "True"
},
{
"call": "Point(1, 2) == Point(2, 1)",
"expect": "False"
}
]
}
},
{
"id": "f13-3",
"title": "Flash 13.3 · Une dataclass",
"prompt": "Crée la dataclass `Article` avec `nom`, `prix` et `quantite` (1 par défaut), et une méthode `total()` (prix × quantité).",
"starter": "from dataclasses import dataclass\n\n",
"hints": [
"`@dataclass` écrit `__init__` et `__eq__` pour toi."
],
"solution": "from dataclasses import dataclass\n\n@dataclass\nclass Article:\n    nom: str\n    prix: float\n    quantite: int = 1\n\n    def total(self):\n        return self.prix * self.quantite\n",
"test": {
"kind": "func",
"cases": [
{
"call": "Article('pain', 1.5, 2).total()",
"expect": "3.0"
},
{
"call": "Article('lait', 0.9).quantite",
"expect": "1"
},
{
"call": "Article('a', 1) == Article('a', 1)",
"expect": "True"
}
]
}
},
{
"id": "f13-4",
"title": "Flash 13.4 · Une propriété protégée",
"prompt": "Crée `Temperature(celsius)` avec une propriété `celsius` : la modifier avec une valeur sous -273.15 lève `ValueError`. Ajoute la propriété (en lecture) `fahrenheit` (× 9 / 5 + 32).",
"starter": "class Temperature:\n    pass\n",
"hints": [
"`@property` puis `@celsius.setter`."
],
"solution": "class Temperature:\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    @property\n    def celsius(self):\n        return self._celsius\n\n    @celsius.setter\n    def celsius(self, v):\n        if v < -273.15:\n            raise ValueError(\"trop froid\")\n        self._celsius = v\n\n    @property\n    def fahrenheit(self):\n        return self._celsius * 9 / 5 + 32\n",
"test": {
"kind": "func",
"cases": [
{
"call": "Temperature(100).fahrenheit",
"expect": "212.0"
},
{
"call": "t.celsius",
"expect": "25",
"setup": "t = Temperature(0)\nt.celsius = 25"
},
{
"call": "Temperature(-300)",
"raises": "ValueError"
}
]
}
},
{
"id": "f13-5",
"title": "Flash 13.5 · Une playlist comme une liste",
"prompt": "Crée `Playlist` avec `ajouter(titre)`, et les méthodes spéciales `__len__` (nombre de titres) et `__contains__` (`\"titre\" in playlist`).",
"starter": "class Playlist:\n    pass\n",
"hints": [
"`len(p)` appelle `__len__`, `in` appelle `__contains__`."
],
"solution": "class Playlist:\n    def __init__(self):\n        self.titres = []\n\n    def ajouter(self, titre):\n        self.titres.append(titre)\n\n    def __len__(self):\n        return len(self.titres)\n\n    def __contains__(self, titre):\n        return titre in self.titres\n",
"test": {
"kind": "func",
"cases": [
{
"call": "len(p)",
"expect": "2",
"setup": "p = Playlist()\np.ajouter('Intro')\np.ajouter('Final')"
},
{
"call": "'Intro' in p",
"expect": "True",
"setup": "p = Playlist()\np.ajouter('Intro')"
},
{
"call": "'X' in p",
"expect": "False",
"setup": "p = Playlist()"
}
]
}
}
],
"14": [
{
"id": "f14-1",
"title": "Flash 14.1 · Générateur de pairs",
"prompt": "Écris le générateur `pairs(n)` qui produit (`yield`) les nombres pairs de 0 à n inclus.",
"starter": "def pairs(n):\n    pass\n",
"hints": [
"`yield` au lieu de `return`."
],
"solution": "def pairs(n):\n    for i in range(0, n + 1, 2):\n        yield i\n",
"test": {
"kind": "func",
"cases": [
{
"call": "list(pairs(7))",
"expect": "[0, 2, 4, 6]"
},
{
"call": "list(pairs(0))",
"expect": "[0]"
},
{
"call": "type(pairs(3)).__name__",
"expect": "'generator'"
}
]
}
},
{
"id": "f14-2",
"title": "Flash 14.2 · Fibonacci paresseux",
"prompt": "Écris le générateur `fibonacci(n)` qui produit les n premiers nombres de Fibonacci : 0, 1, 1, 2, 3, 5…",
"starter": "def fibonacci(n):\n    pass\n",
"hints": [
"`a, b = b, a + b`."
],
"solution": "def fibonacci(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b\n",
"test": {
"kind": "func",
"cases": [
{
"call": "list(fibonacci(7))",
"expect": "[0, 1, 1, 2, 3, 5, 8]"
},
{
"call": "list(fibonacci(0))",
"expect": "[]"
}
]
}
},
{
"id": "f14-3",
"title": "Flash 14.3 · Le décorateur majuscules",
"prompt": "Écris le décorateur `majuscules` : la fonction décorée renvoie son texte en majuscules. Puis décore `saluer(nom)` qui renvoie `\"bonjour \" + nom`.",
"starter": "def majuscules(f):\n    pass\n\n\ndef saluer(nom):\n    return \"bonjour \" + nom\n",
"hints": [
"Le décorateur renvoie une fonction `enveloppe` qui appelle `f`."
],
"solution": "def majuscules(f):\n    def enveloppe(*args, **kwargs):\n        return f(*args, **kwargs).upper()\n    return enveloppe\n\n@majuscules\ndef saluer(nom):\n    return \"bonjour \" + nom\n",
"test": {
"kind": "func",
"cases": [
{
"call": "saluer('ana')",
"expect": "'BONJOUR ANA'"
}
]
}
},
{
"id": "f14-4",
"title": "Flash 14.4 · Un itérable fait maison",
"prompt": "Crée `CompteARebours(depart)` qu'on peut parcourir avec `for` : il produit depart, depart-1, …, 1. Écris `__iter__` comme un générateur.",
"starter": "class CompteARebours:\n    pass\n",
"hints": [
"`__iter__` peut contenir des `yield`."
],
"solution": "class CompteARebours:\n    def __init__(self, depart):\n        self.depart = depart\n\n    def __iter__(self):\n        n = self.depart\n        while n > 0:\n            yield n\n            n -= 1\n",
"test": {
"kind": "func",
"cases": [
{
"call": "list(CompteARebours(3))",
"expect": "[3, 2, 1]"
},
{
"call": "list(CompteARebours(0))",
"expect": "[]"
}
]
}
},
{
"id": "f14-5",
"title": "Flash 14.5 · Compter les appels",
"prompt": "Écris le décorateur `compte_appels` qui ajoute à la fonction un attribut `appels` (nombre d'appels). Décore `double(x)` qui renvoie `x * 2`.",
"starter": "def compte_appels(f):\n    pass\n\n\ndef double(x):\n    return x * 2\n",
"hints": [
"Une fonction peut avoir des attributs : `enveloppe.appels = 0`."
],
"solution": "def compte_appels(f):\n    def enveloppe(*args, **kwargs):\n        enveloppe.appels += 1\n        return f(*args, **kwargs)\n    enveloppe.appels = 0\n    return enveloppe\n\n@compte_appels\ndef double(x):\n    return x * 2\n",
"test": {
"kind": "func",
"cases": [
{
"call": "double(4)",
"expect": "8"
},
{
"call": "double.appels >= 2",
"expect": "True",
"setup": "double(1)\ndouble(2)"
}
]
}
}
],
"15": [
{
"id": "f15-1",
"title": "Flash 15.1 · Lire une réponse d'API",
"prompt": "Une API renvoie ce texte JSON : `{\"utilisateurs\": [{\"nom\": \"Ana\"}, …]}`. Écris `noms(texte)` qui renvoie la liste des noms.",
"starter": "import json\n\ndef noms(texte):\n    pass\n",
"hints": [
"`json.loads` puis une compréhension."
],
"solution": "import json\n\ndef noms(texte):\n    return [u[\"nom\"] for u in json.loads(texte)[\"utilisateurs\"]]\n",
"test": {
"kind": "func",
"cases": [
{
"call": "noms('{\"utilisateurs\": [{\"nom\": \"Ana\"}, {\"nom\": \"Bob\"}]}')",
"expect": "['Ana', 'Bob']"
},
{
"call": "noms('{\"utilisateurs\": []}')",
"expect": "[]"
}
]
}
},
{
"id": "f15-2",
"title": "Flash 15.2 · Construire une URL",
"prompt": "Écris `url(base, params)` qui ajoute les paramètres (dictionnaire) à l'adresse avec `urllib.parse.urlencode` : `url(\"https://api.test/v1\", {\"q\": \"python\", \"page\": 2})` donne `\"https://api.test/v1?q=python&page=2\"`.",
"starter": "from urllib.parse import urlencode\n\ndef url(base, params):\n    pass\n",
"hints": [
"`urlencode` gère aussi les espaces."
],
"solution": "from urllib.parse import urlencode\n\ndef url(base, params):\n    return base + \"?\" + urlencode(params) if params else base\n",
"test": {
"kind": "func",
"cases": [
{
"call": "url('https://api.test/v1', {'q': 'python', 'page': 2})",
"expect": "'https://api.test/v1?q=python&page=2'"
},
{
"call": "url('https://api.test/v1', {})",
"expect": "'https://api.test/v1'"
},
{
"call": "url('https://a.b', {'q': 'deux mots'})",
"expect": "'https://a.b?q=deux+mots'"
}
]
}
},
{
"id": "f15-3",
"title": "Flash 15.3 · Le statut HTTP",
"prompt": "Écris `reussi(code)` : `True` si le code HTTP est un succès (de 200 à 299).",
"starter": "def reussi(code):\n    pass\n",
"hints": [
"Une double comparaison : `200 <= code < 300`."
],
"solution": "def reussi(code):\n    return 200 <= code < 300\n",
"test": {
"kind": "func",
"cases": [
{
"call": "reussi(200)",
"expect": "True"
},
{
"call": "reussi(201)",
"expect": "True"
},
{
"call": "reussi(404)",
"expect": "False"
},
{
"call": "reussi(500)",
"expect": "False"
}
]
}
},
{
"id": "f15-4",
"title": "Flash 15.4 · Filtrer des enregistrements",
"prompt": "Écris `par_ville(donnees, ville)` : `donnees` est une liste de dictionnaires `{\"nom\", \"ville\"}`. Renvoie les noms des personnes de cette ville, triés.",
"starter": "def par_ville(donnees, ville):\n    pass\n",
"hints": [
"Comme un `WHERE` en SQL."
],
"solution": "def par_ville(donnees, ville):\n    return sorted(d[\"nom\"] for d in donnees if d[\"ville\"] == ville)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "par_ville([{'nom': 'Bob', 'ville': 'Dakar'}, {'nom': 'Ana', 'ville': 'Dakar'}, {'nom': 'Eli', 'ville': 'Lyon'}], 'Dakar')",
"expect": "['Ana', 'Bob']"
},
{
"call": "par_ville([], 'Lyon')",
"expect": "[]"
}
]
}
},
{
"id": "f15-5",
"title": "Flash 15.5 · Écrire une requête SQL",
"prompt": "Écris `select(table, champs)` qui fabrique la requête `\"SELECT nom, age FROM eleves;\"` à partir de `select(\"eleves\", [\"nom\", \"age\"])`. Sans champ, utilise `*`.",
"starter": "def select(table, champs):\n    pass\n",
"hints": [
"`\", \".join(champs)`."
],
"solution": "def select(table, champs):\n    return \"SELECT \" + (\", \".join(champs) or \"*\") + \" FROM \" + table + \";\"\n",
"test": {
"kind": "func",
"cases": [
{
"call": "select('eleves', ['nom', 'age'])",
"expect": "'SELECT nom, age FROM eleves;'"
},
{
"call": "select('notes', [])",
"expect": "'SELECT * FROM notes;'"
}
]
}
}
],
"16": [
{
"id": "f16-1",
"title": "Flash 16.1 · Le type d'un commit",
"prompt": "Un commit conventionnel commence par un type : `\"feat: ajoute X\"`. Écris `type_commit(message)` qui renvoie le type (`feat`, `fix`…) ou `None` s'il n'y a pas de `:`.",
"starter": "def type_commit(message):\n    pass\n",
"hints": [
"`split(\":\")[0]`."
],
"solution": "def type_commit(message):\n    if \":\" not in message:\n        return None\n    return message.split(\":\")[0].strip()\n",
"test": {
"kind": "func",
"cases": [
{
"call": "type_commit('feat: ajoute la CLI')",
"expect": "'feat'"
},
{
"call": "type_commit('fix: corrige le bug')",
"expect": "'fix'"
},
{
"call": "type_commit('mise à jour')",
"expect": "None"
}
]
}
},
{
"id": "f16-2",
"title": "Flash 16.2 · Commits par auteur",
"prompt": "Chaque ligne vaut `\"auteur|message\"`. Écris `par_auteur(lignes)` qui renvoie un dictionnaire auteur → nombre de commits.",
"starter": "def par_auteur(lignes):\n    pass\n",
"hints": [
"`split(\"|\")`, puis compte avec un dictionnaire."
],
"solution": "def par_auteur(lignes):\n    d = {}\n    for l in lignes:\n        auteur = l.split(\"|\")[0]\n        d[auteur] = d.get(auteur, 0) + 1\n    return d\n",
"test": {
"kind": "func",
"cases": [
{
"call": "par_auteur(['ana|init', 'bob|fix', 'ana|feat'])",
"expect": "{'ana': 2, 'bob': 1}"
},
{
"call": "par_auteur([])",
"expect": "{}"
}
]
}
},
{
"id": "f16-3",
"title": "Flash 16.3 · La plus longue série",
"prompt": "Écris `plus_longue_serie(jours)` : `jours` est une liste triée de numéros de jours avec commit. Renvoie la plus longue suite de jours consécutifs.",
"starter": "def plus_longue_serie(jours):\n    pass\n",
"hints": [
"Compare chaque jour au précédent."
],
"solution": "def plus_longue_serie(jours):\n    if not jours:\n        return 0\n    meilleure = courante = 1\n    for a, b in zip(jours, jours[1:]):\n        courante = courante + 1 if b == a + 1 else 1\n        meilleure = max(meilleure, courante)\n    return meilleure\n",
"test": {
"kind": "func",
"cases": [
{
"call": "plus_longue_serie([1, 2, 3, 5, 6])",
"expect": "3"
},
{
"call": "plus_longue_serie([4])",
"expect": "1"
},
{
"call": "plus_longue_serie([])",
"expect": "0"
},
{
"call": "plus_longue_serie([1, 3, 4, 5, 6, 9])",
"expect": "4"
}
]
}
},
{
"id": "f16-4",
"title": "Flash 16.4 · Une barre de texte",
"prompt": "Écris `barre(n, total, largeur=10)` qui dessine une barre de progression : `barre(3, 10)` donne `\"###.......\"` (n/total de la largeur, arrondi à l'entier inférieur).",
"starter": "def barre(n, total, largeur=10):\n    pass\n",
"hints": [
"`\"#\" * nombre`."
],
"solution": "def barre(n, total, largeur=10):\n    plein = n * largeur // total if total else 0\n    return \"#\" * plein + \".\" * (largeur - plein)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "barre(3, 10)",
"expect": "'###.......'"
},
{
"call": "barre(10, 10)",
"expect": "'##########'"
},
{
"call": "barre(1, 3, largeur=6)",
"expect": "'##....'"
}
]
}
},
{
"id": "f16-5",
"title": "Flash 16.5 · Le jour le plus actif",
"prompt": "Écris `jour_actif(jours)` qui renvoie le jour (texte) qui revient le plus souvent dans la liste ; en cas d'égalité, le premier dans l'ordre alphabétique.",
"starter": "def jour_actif(jours):\n    pass\n",
"hints": [
"Trie par nombre décroissant, puis par nom."
],
"solution": "def jour_actif(jours):\n    compte = {}\n    for j in jours:\n        compte[j] = compte.get(j, 0) + 1\n    return min(compte, key=lambda j: (-compte[j], j))\n",
"test": {
"kind": "func",
"cases": [
{
"call": "jour_actif(['lundi', 'mardi', 'lundi'])",
"expect": "'lundi'"
},
{
"call": "jour_actif(['mardi', 'lundi'])",
"expect": "'lundi'"
}
]
}
}
],
"17": [
{
"id": "f17-1",
"title": "Flash 17.1 · La médiane",
"prompt": "Écris `mediane(valeurs)` sans `statistics` : la valeur du milieu de la liste triée, ou la moyenne des deux du milieu si la taille est paire.",
"starter": "def mediane(valeurs):\n    pass\n",
"hints": [
"Trie d'abord avec `sorted`."
],
"solution": "def mediane(valeurs):\n    v = sorted(valeurs)\n    n = len(v)\n    m = n // 2\n    return v[m] if n % 2 else (v[m - 1] + v[m]) / 2\n",
"test": {
"kind": "func",
"cases": [
{
"call": "mediane([3, 1, 2])",
"expect": "2"
},
{
"call": "mediane([4, 1, 3, 2])",
"expect": "2.5"
},
{
"call": "mediane([5])",
"expect": "5"
}
],
"forbid": [
"statistics"
]
}
},
{
"id": "f17-2",
"title": "Flash 17.2 · L'évolution en pourcentage",
"prompt": "Écris `evolution(avant, apres)` : la variation en %, arrondie à 1 décimale.",
"starter": "def evolution(avant, apres):\n    pass\n",
"hints": [
"(après − avant) / avant × 100."
],
"solution": "def evolution(avant, apres):\n    return round((apres - avant) / avant * 100, 1)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "evolution(200, 250)",
"expect": "25.0"
},
{
"call": "evolution(80, 60)",
"expect": "-25.0"
},
{
"call": "evolution(3, 4)",
"expect": "33.3"
}
]
}
},
{
"id": "f17-3",
"title": "Flash 17.3 · Le classement des régions",
"prompt": "Écris `classement(valeurs)` : `valeurs` associe une région à un nombre. Renvoie la liste des régions de la plus grande valeur à la plus petite.",
"starter": "def classement(valeurs):\n    pass\n",
"hints": [
"`sorted(d, key=d.get, reverse=True)`."
],
"solution": "def classement(valeurs):\n    return sorted(valeurs, key=valeurs.get, reverse=True)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "classement({'Nord': 12, 'Sud': 30, 'Est': 18})",
"expect": "['Sud', 'Est', 'Nord']"
},
{
"call": "classement({})",
"expect": "[]"
}
]
}
},
{
"id": "f17-4",
"title": "Flash 17.4 · Les valeurs hors normes",
"prompt": "Écris `hors_normes(valeurs, bas, haut)` qui renvoie, dans l'ordre, les valeurs strictement en dessous de `bas` ou au-dessus de `haut`.",
"starter": "def hors_normes(valeurs, bas, haut):\n    pass\n",
"hints": [
"Une compréhension avec `or`."
],
"solution": "def hors_normes(valeurs, bas, haut):\n    return [v for v in valeurs if v < bas or v > haut]\n",
"test": {
"kind": "func",
"cases": [
{
"call": "hors_normes([5, 50, 12, -3, 9], 0, 20)",
"expect": "[50, -3]"
},
{
"call": "hors_normes([1, 2], 0, 5)",
"expect": "[]"
}
]
}
},
{
"id": "f17-5",
"title": "Flash 17.5 · Un chiffre pour un titre",
"prompt": "Écris `titre_pct(x)` qui écrit une évolution comme dans un journal : signe, une décimale, virgule française et `%`. `12.5` donne `\"+12,5 %\"`, `-3` donne `\"-3,0 %\"`.",
"starter": "def titre_pct(x):\n    pass\n",
"hints": [
"Le format `:+.1f` affiche toujours le signe."
],
"solution": "def titre_pct(x):\n    return f\"{x:+.1f}\".replace(\".\", \",\") + \" %\"\n",
"test": {
"kind": "func",
"cases": [
{
"call": "titre_pct(12.5)",
"expect": "'+12,5 %'"
},
{
"call": "titre_pct(-3)",
"expect": "'-3,0 %'"
},
{
"call": "titre_pct(0)",
"expect": "'+0,0 %'"
}
]
}
}
],
"18": [
{
"id": "f18-1",
"title": "Flash 18.1 · Les cases voisines",
"prompt": "Écris `voisins(x, y, largeur, hauteur)` : la liste des cases voisines (haut, bas, gauche, droite) qui sont dans la grille, dans l'ordre `(x, y-1)`, `(x, y+1)`, `(x-1, y)`, `(x+1, y)`.",
"starter": "def voisins(x, y, largeur, hauteur):\n    pass\n",
"hints": [
"Garde seulement les cases avec 0 <= x < largeur et 0 <= y < hauteur."
],
"solution": "def voisins(x, y, largeur, hauteur):\n    res = []\n    for nx, ny in [(x, y - 1), (x, y + 1), (x - 1, y), (x + 1, y)]:\n        if 0 <= nx < largeur and 0 <= ny < hauteur:\n            res.append((nx, ny))\n    return res\n",
"test": {
"kind": "func",
"cases": [
{
"call": "voisins(1, 1, 3, 3)",
"expect": "[(1, 0), (1, 2), (0, 1), (2, 1)]"
},
{
"call": "voisins(0, 0, 3, 3)",
"expect": "[(0, 1), (1, 0)]"
},
{
"call": "voisins(2, 0, 3, 1)",
"expect": "[(1, 0)]"
}
]
}
},
{
"id": "f18-2",
"title": "Flash 18.2 · La distance de Manhattan",
"prompt": "Écris `manhattan(a, b)` pour deux cases `(x, y)` : |x1 − x2| + |y1 − y2|. C'est l'heuristique de A*.",
"starter": "def manhattan(a, b):\n    pass\n",
"hints": [
"`abs()` donne la valeur absolue."
],
"solution": "def manhattan(a, b):\n    return abs(a[0] - b[0]) + abs(a[1] - b[1])\n",
"test": {
"kind": "func",
"cases": [
{
"call": "manhattan((0, 0), (3, 4))",
"expect": "7"
},
{
"call": "manhattan((2, 5), (2, 5))",
"expect": "0"
},
{
"call": "manhattan((5, 1), (1, 3))",
"expect": "6"
}
]
}
},
{
"id": "f18-3",
"title": "Flash 18.3 · Collision !",
"prompt": "Écris `collision(r1, r2)` : deux rectangles `(x, y, largeur, hauteur)` se chevauchent-ils ? (se toucher par un bord ne compte pas).",
"starter": "def collision(r1, r2):\n    pass\n",
"hints": [
"Ils se chevauchent si aucun n'est entièrement à gauche, à droite, au-dessus ou au-dessous de l'autre."
],
"solution": "def collision(r1, r2):\n    x1, y1, w1, h1 = r1\n    x2, y2, w2, h2 = r2\n    return x1 < x2 + w2 and x2 < x1 + w1 and y1 < y2 + h2 and y2 < y1 + h1\n",
"test": {
"kind": "func",
"cases": [
{
"call": "collision((0, 0, 10, 10), (5, 5, 10, 10))",
"expect": "True"
},
{
"call": "collision((0, 0, 10, 10), (10, 0, 5, 5))",
"expect": "False"
},
{
"call": "collision((0, 0, 2, 2), (5, 5, 1, 1))",
"expect": "False"
}
]
}
},
{
"id": "f18-4",
"title": "Flash 18.4 · Déplacer le joueur",
"prompt": "Écris `deplacer(pos, direction)` : `pos` vaut `(x, y)`, `direction` vaut `\"haut\"`, `\"bas\"`, `\"gauche\"` ou `\"droite\"` (y grandit vers le bas). Une direction inconnue ne bouge pas.",
"starter": "def deplacer(pos, direction):\n    pass\n",
"hints": [
"Un dictionnaire direction → (dx, dy)."
],
"solution": "DIRS = {\"haut\": (0, -1), \"bas\": (0, 1), \"gauche\": (-1, 0), \"droite\": (1, 0)}\n\ndef deplacer(pos, direction):\n    dx, dy = DIRS.get(direction, (0, 0))\n    return (pos[0] + dx, pos[1] + dy)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "deplacer((2, 2), 'haut')",
"expect": "(2, 1)"
},
{
"call": "deplacer((2, 2), 'droite')",
"expect": "(3, 2)"
},
{
"call": "deplacer((2, 2), 'saut')",
"expect": "(2, 2)"
}
]
}
},
{
"id": "f18-5",
"title": "Flash 18.5 · Rester dans l'écran",
"prompt": "Écris `borne(valeur, mini, maxi)` qui ramène la valeur entre mini et maxi.",
"starter": "def borne(valeur, mini, maxi):\n    pass\n",
"hints": [
"`max(mini, min(valeur, maxi))`."
],
"solution": "def borne(valeur, mini, maxi):\n    return max(mini, min(valeur, maxi))\n",
"test": {
"kind": "func",
"cases": [
{
"call": "borne(5, 0, 10)",
"expect": "5"
},
{
"call": "borne(-3, 0, 10)",
"expect": "0"
},
{
"call": "borne(42, 0, 10)",
"expect": "10"
}
]
}
}
],
"19": [
{
"id": "f19-1",
"title": "Flash 19.1 · Est-ce une commande ?",
"prompt": "Écris `est_commande(message, prefixe=\"!\")` : `True` si le message commence par le préfixe suivi d'au moins une lettre.",
"starter": "def est_commande(message, prefixe='!'):\n    pass\n",
"hints": [
"`startswith`, puis regarde le caractère suivant."
],
"solution": "def est_commande(message, prefixe=\"!\"):\n    return message.startswith(prefixe) and message[len(prefixe):][:1].isalpha()\n",
"test": {
"kind": "func",
"cases": [
{
"call": "est_commande('!aide')",
"expect": "True"
},
{
"call": "est_commande('salut')",
"expect": "False"
},
{
"call": "est_commande('!')",
"expect": "False"
},
{
"call": "est_commande('?quiz', prefixe='?')",
"expect": "True"
}
]
}
},
{
"id": "f19-2",
"title": "Flash 19.2 · Découper une commande",
"prompt": "Écris `decouper(message)` : `\"!quiz 3 facile\"` donne `(\"quiz\", [\"3\", \"facile\"])`.",
"starter": "def decouper(message):\n    pass\n",
"hints": [
"Enlève le `!`, puis `split()`."
],
"solution": "def decouper(message):\n    mots = message[1:].split()\n    return (mots[0].lower(), mots[1:])\n",
"test": {
"kind": "func",
"cases": [
{
"call": "decouper('!quiz 3 facile')",
"expect": "('quiz', ['3', 'facile'])"
},
{
"call": "decouper('!AIDE')",
"expect": "('aide', [])"
}
]
}
},
{
"id": "f19-3",
"title": "Flash 19.3 · L'anti-spam",
"prompt": "Écris `spam(horodatages, limite, fenetre)` : `True` si plus de `limite` messages ont été envoyés dans les `fenetre` dernières secondes (en comptant depuis le dernier message, inclus).",
"starter": "def spam(horodatages, limite, fenetre):\n    pass\n",
"hints": [
"Garde les messages avec `fin - t < fenetre`."
],
"solution": "def spam(horodatages, limite, fenetre):\n    if not horodatages:\n        return False\n    fin = horodatages[-1]\n    recents = [t for t in horodatages if fin - t < fenetre]\n    return len(recents) > limite\n",
"test": {
"kind": "func",
"cases": [
{
"call": "spam([0, 1, 2, 3], 3, 5)",
"expect": "True"
},
{
"call": "spam([0, 10, 20], 2, 5)",
"expect": "False"
},
{
"call": "spam([], 1, 5)",
"expect": "False"
}
]
}
},
{
"id": "f19-4",
"title": "Flash 19.4 · Le podium",
"prompt": "Écris `podium(points)` : `points` associe un pseudo à son score. Renvoie les 3 meilleurs pseudos (égalité : ordre alphabétique).",
"starter": "def podium(points):\n    pass\n",
"hints": [
"Trie par score décroissant, puis par nom."
],
"solution": "def podium(points):\n    return sorted(points, key=lambda p: (-points[p], p))[:3]\n",
"test": {
"kind": "func",
"cases": [
{
"call": "podium({'ana': 30, 'bob': 50, 'eli': 30, 'zoe': 10})",
"expect": "['bob', 'ana', 'eli']"
},
{
"call": "podium({'ana': 1})",
"expect": "['ana']"
}
]
}
},
{
"id": "f19-5",
"title": "Flash 19.5 · L'aide automatique",
"prompt": "Écris `aide(commandes)` : `commandes` associe un nom à sa description. Renvoie un texte, une ligne par commande, triée : `\"!nom : description\"`.",
"starter": "def aide(commandes):\n    pass\n",
"hints": [
"`\"\\n\".join(...)` assemble les lignes."
],
"solution": "def aide(commandes):\n    return \"\\n\".join(f\"!{n} : {d}\" for n, d in sorted(commandes.items()))\n",
"test": {
"kind": "func",
"cases": [
{
"call": "aide({'quiz': 'lance un quiz', 'aide': 'affiche l\\'aide'})",
"expect": "\"!aide : affiche l'aide\\n!quiz : lance un quiz\""
},
{
"call": "aide({})",
"expect": "''"
}
]
}
}
],
"20": [
{
"id": "f20-1",
"title": "Flash 20.1 · Reconnaître une route",
"prompt": "Écris `route(modele, chemin)` : `route(\"/habits/<id>\", \"/habits/42\")` donne `{\"id\": \"42\"}`. Si le chemin ne correspond pas, renvoie `None`.",
"starter": "def route(modele, chemin):\n    pass\n",
"hints": [
"Découpe les deux chemins sur `/`, compare morceau par morceau."
],
"solution": "def route(modele, chemin):\n    a, b = modele.strip(\"/\").split(\"/\"), chemin.strip(\"/\").split(\"/\")\n    if len(a) != len(b):\n        return None\n    params = {}\n    for m, c in zip(a, b):\n        if m.startswith(\"<\") and m.endswith(\">\"):\n            params[m[1:-1]] = c\n        elif m != c:\n            return None\n    return params\n",
"test": {
"kind": "func",
"cases": [
{
"call": "route('/habits/<id>', '/habits/42')",
"expect": "{'id': '42'}"
},
{
"call": "route('/habits/<id>', '/users/42')",
"expect": "None"
},
{
"call": "route('/habits', '/habits')",
"expect": "{}"
},
{
"call": "route('/a/<x>/b/<y>', '/a/1/b/2')",
"expect": "{'x': '1', 'y': '2'}"
}
]
}
},
{
"id": "f20-2",
"title": "Flash 20.2 · Valider les données",
"prompt": "Écris `erreurs(donnees)` qui renvoie la liste des problèmes : `\"nom manquant\"` si la clé `nom` est absente ou vide, `\"objectif invalide\"` si `objectif` n'est pas un entier entre 1 et 7.",
"starter": "def erreurs(donnees):\n    pass\n",
"hints": [
"`.get()` évite les KeyError."
],
"solution": "def erreurs(donnees):\n    res = []\n    if not donnees.get(\"nom\"):\n        res.append(\"nom manquant\")\n    o = donnees.get(\"objectif\")\n    if not isinstance(o, int) or not 1 <= o <= 7:\n        res.append(\"objectif invalide\")\n    return res\n",
"test": {
"kind": "func",
"cases": [
{
"call": "erreurs({'nom': 'Lire', 'objectif': 5})",
"expect": "[]"
},
{
"call": "erreurs({'objectif': 9})",
"expect": "['nom manquant', 'objectif invalide']"
},
{
"call": "erreurs({'nom': '', 'objectif': '3'})",
"expect": "['nom manquant', 'objectif invalide']"
}
]
}
},
{
"id": "f20-3",
"title": "Flash 20.3 · Le taux de réussite",
"prompt": "Écris `taux(faits, total)` : le pourcentage entier (arrondi avec `round`), et 0 si `total` vaut 0.",
"starter": "def taux(faits, total):\n    pass\n",
"hints": [
"Pense au cas `total == 0`."
],
"solution": "def taux(faits, total):\n    return round(faits / total * 100) if total else 0\n",
"test": {
"kind": "func",
"cases": [
{
"call": "taux(3, 4)",
"expect": "75"
},
{
"call": "taux(2, 3)",
"expect": "67"
},
{
"call": "taux(0, 0)",
"expect": "0"
}
]
}
},
{
"id": "f20-4",
"title": "Flash 20.4 · Une réponse JSON",
"prompt": "Écris `reponse(donnees, statut=200)` qui renvoie `{\"statut\": statut, \"ok\": True/False, \"donnees\": donnees}` (ok vaut `True` pour un statut de 200 à 299).",
"starter": "def reponse(donnees, statut=200):\n    pass\n",
"hints": [
"Un dictionnaire de 3 clés."
],
"solution": "def reponse(donnees, statut=200):\n    return {\"statut\": statut, \"ok\": 200 <= statut < 300, \"donnees\": donnees}\n",
"test": {
"kind": "func",
"cases": [
{
"call": "reponse([1, 2])",
"expect": "{'statut': 200, 'ok': True, 'donnees': [1, 2]}"
},
{
"call": "reponse(None, 404)",
"expect": "{'statut': 404, 'ok': False, 'donnees': None}"
},
{
"call": "reponse({'id': 1}, 201)",
"expect": "{'statut': 201, 'ok': True, 'donnees': {'id': 1}}"
}
]
}
},
{
"id": "f20-5",
"title": "Flash 20.5 · La série en cours",
"prompt": "Écris `serie_actuelle(jours)` : `jours` est une liste de booléens (habitude faite ou non), du plus ancien au plus récent. Compte les `True` consécutifs à la fin.",
"starter": "def serie_actuelle(jours):\n    pass\n",
"hints": [
"Parcours à l'envers avec `reversed` et arrête-toi au premier `False`."
],
"solution": "def serie_actuelle(jours):\n    n = 0\n    for fait in reversed(jours):\n        if not fait:\n            break\n        n += 1\n    return n\n",
"test": {
"kind": "func",
"cases": [
{
"call": "serie_actuelle([True, False, True, True])",
"expect": "2"
},
{
"call": "serie_actuelle([True, True, False])",
"expect": "0"
},
{
"call": "serie_actuelle([])",
"expect": "0"
}
]
}
}
],
"21": [
{
"id": "f21-1",
"title": "Flash 21.1 · Découper en mots",
"prompt": "Écris `tokens(texte)` : minuscules, ponctuation remplacée par des espaces (tout ce qui n'est pas une lettre ou un chiffre), puis liste des mots.",
"starter": "import re\n\ndef tokens(texte):\n    pass\n",
"hints": [
"`re.sub(r\"[^\\w]+\", \" \", ...)`."
],
"solution": "import re\n\ndef tokens(texte):\n    return re.sub(r\"[^\\w]+\", \" \", texte.lower()).split()\n",
"test": {
"kind": "func",
"cases": [
{
"call": "tokens('Super film, VRAIMENT génial !')",
"expect": "['super', 'film', 'vraiment', 'génial']"
},
{
"call": "tokens('...')",
"expect": "[]"
}
]
}
},
{
"id": "f21-2",
"title": "Flash 21.2 · Le sac de mots",
"prompt": "Écris `sac(mots)` qui renvoie un dictionnaire mot → nombre d'apparitions.",
"starter": "def sac(mots):\n    pass\n",
"hints": [
"Comme compter des lettres, mais avec des mots."
],
"solution": "def sac(mots):\n    d = {}\n    for m in mots:\n        d[m] = d.get(m, 0) + 1\n    return d\n",
"test": {
"kind": "func",
"cases": [
{
"call": "sac(['bon', 'film', 'bon'])",
"expect": "{'bon': 2, 'film': 1}"
},
{
"call": "sac([])",
"expect": "{}"
}
]
}
},
{
"id": "f21-3",
"title": "Flash 21.3 · L'exactitude",
"prompt": "Écris `exactitude(vrais, predits)` : la part de prédictions justes, arrondie à 2 décimales.",
"starter": "def exactitude(vrais, predits):\n    pass\n",
"hints": [
"Compare deux à deux avec `zip`."
],
"solution": "def exactitude(vrais, predits):\n    justes = sum(1 for v, p in zip(vrais, predits) if v == p)\n    return round(justes / len(vrais), 2)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "exactitude(['pos', 'neg', 'pos'], ['pos', 'pos', 'pos'])",
"expect": "0.67"
},
{
"call": "exactitude([1, 0], [1, 0])",
"expect": "1.0"
}
]
}
},
{
"id": "f21-4",
"title": "Flash 21.4 · Séparer entraînement et test",
"prompt": "Écris `separer(donnees, ratio)` qui renvoie `(entrainement, test)` : les `int(len * ratio)` premiers éléments, puis le reste.",
"starter": "def separer(donnees, ratio):\n    pass\n",
"hints": [
"Des tranches : `[:n]` et `[n:]`."
],
"solution": "def separer(donnees, ratio):\n    n = int(len(donnees) * ratio)\n    return (donnees[:n], donnees[n:])\n",
"test": {
"kind": "func",
"cases": [
{
"call": "separer([1, 2, 3, 4, 5], 0.8)",
"expect": "([1, 2, 3, 4], [5])"
},
{
"call": "separer([], 0.5)",
"expect": "([], [])"
}
]
}
},
{
"id": "f21-5",
"title": "Flash 21.5 · Le score de sentiment",
"prompt": "Écris `score(texte, positifs, negatifs)` : +1 par mot positif, −1 par mot négatif (mots en minuscules, découpés avec `split`).",
"starter": "def score(texte, positifs, negatifs):\n    pass\n",
"hints": [
"Parcours les mots et teste `in positifs` / `in negatifs`."
],
"solution": "def score(texte, positifs, negatifs):\n    s = 0\n    for m in texte.lower().split():\n        if m in positifs:\n            s += 1\n        elif m in negatifs:\n            s -= 1\n    return s\n",
"test": {
"kind": "func",
"cases": [
{
"call": "score('Bon film mais fin nulle', {'bon', 'génial'}, {'nulle', 'mauvais'})",
"expect": "0"
},
{
"call": "score('Génial génial', {'génial'}, set())",
"expect": "2"
}
]
}
}
],
"22": [
{
"id": "f22-1",
"title": "Flash 22.1 · Hacher un mot de passe",
"prompt": "Écris `hacher(mdp)` qui renvoie l'empreinte SHA-256 du mot de passe en hexadécimal (`hashlib.sha256(...).hexdigest()`). On ne stocke jamais un mot de passe en clair.",
"starter": "import hashlib\n\ndef hacher(mdp):\n    pass\n",
"hints": [
"`.encode()` transforme le texte en octets."
],
"solution": "import hashlib\n\ndef hacher(mdp):\n    return hashlib.sha256(mdp.encode()).hexdigest()\n",
"test": {
"kind": "func",
"cases": [
{
"call": "hacher('azerty')",
"expect": "'f2d81a260dea8a100dd517984e53c56a7523d96942a834b9cdc249bd4e8c7aa9'"
},
{
"call": "len(hacher('x'))",
"expect": "64"
}
]
}
},
{
"id": "f22-2",
"title": "Flash 22.2 · Un mot de passe solide",
"prompt": "Écris `mdp_solide(mdp)` : au moins 8 caractères, au moins un chiffre et au moins une lettre.",
"starter": "def mdp_solide(mdp):\n    pass\n",
"hints": [
"`any(c.isdigit() for c in mdp)`."
],
"solution": "def mdp_solide(mdp):\n    return len(mdp) >= 8 and any(c.isdigit() for c in mdp) and any(c.isalpha() for c in mdp)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "mdp_solide('python2026')",
"expect": "True"
},
{
"call": "mdp_solide('court1')",
"expect": "False"
},
{
"call": "mdp_solide('12345678')",
"expect": "False"
},
{
"call": "mdp_solide('motdepasse')",
"expect": "False"
}
]
}
},
{
"id": "f22-3",
"title": "Flash 22.3 · Corriger le quiz",
"prompt": "Écris `corriger(reponses, solutions)` : deux dictionnaires question → réponse. Renvoie le nombre de bonnes réponses (une question sans réponse compte faux).",
"starter": "def corriger(reponses, solutions):\n    pass\n",
"hints": [
"`reponses.get(q)` vaut `None` si la question manque."
],
"solution": "def corriger(reponses, solutions):\n    return sum(1 for q, s in solutions.items() if reponses.get(q) == s)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "corriger({'q1': 'a', 'q2': 'c'}, {'q1': 'a', 'q2': 'b', 'q3': 'd'})",
"expect": "1"
},
{
"call": "corriger({}, {'q1': 'a'})",
"expect": "0"
}
]
}
},
{
"id": "f22-4",
"title": "Flash 22.4 · Garder le meilleur score",
"prompt": "Écris `meilleur(ancien, nouveau)` : renvoie le plus grand des deux, sachant que `ancien` peut valoir `None` (premier essai).",
"starter": "def meilleur(ancien, nouveau):\n    pass\n",
"hints": [
"Teste `ancien is None` d'abord."
],
"solution": "def meilleur(ancien, nouveau):\n    return nouveau if ancien is None else max(ancien, nouveau)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "meilleur(None, 7)",
"expect": "7"
},
{
"call": "meilleur(9, 7)",
"expect": "9"
},
{
"call": "meilleur(5, 8)",
"expect": "8"
}
]
}
},
{
"id": "f22-5",
"title": "Flash 22.5 · La pagination",
"prompt": "Écris `page(elements, numero, taille)` : les éléments de la page `numero` (la première page vaut 1).",
"starter": "def page(elements, numero, taille):\n    pass\n",
"hints": [
"Le début vaut `(numero - 1) * taille`."
],
"solution": "def page(elements, numero, taille):\n    debut = (numero - 1) * taille\n    return elements[debut:debut + taille]\n",
"test": {
"kind": "func",
"cases": [
{
"call": "page(list(range(1, 11)), 2, 3)",
"expect": "[4, 5, 6]"
},
{
"call": "page(list(range(1, 11)), 4, 3)",
"expect": "[10]"
},
{
"call": "page([], 1, 5)",
"expect": "[]"
}
]
}
}
],
"23": [
{
"id": "f23-1",
"title": "Flash 23.1 · Les titres Markdown",
"prompt": "Écris `titre_html(ligne)` : `\"# Bonjour\"` donne `\"<h1>Bonjour</h1>\"`, `\"## Bonjour\"` donne `\"<h2>Bonjour</h2>\"` (jusqu'à 6 `#`). Une ligne sans `#` est renvoyée telle quelle.",
"starter": "def titre_html(ligne):\n    pass\n",
"hints": [
"Compte les `#` avec `lstrip(\"#\")`."
],
"solution": "def titre_html(ligne):\n    n = len(ligne) - len(ligne.lstrip(\"#\"))\n    if 1 <= n <= 6 and ligne[n:n + 1] == \" \":\n        return f\"<h{n}>{ligne[n + 1:].strip()}</h{n}>\"\n    return ligne\n",
"test": {
"kind": "func",
"cases": [
{
"call": "titre_html('# Bonjour')",
"expect": "'<h1>Bonjour</h1>'"
},
{
"call": "titre_html('### Mes projets')",
"expect": "'<h3>Mes projets</h3>'"
},
{
"call": "titre_html('Texte simple')",
"expect": "'Texte simple'"
}
]
}
},
{
"id": "f23-2",
"title": "Flash 23.2 · Le gras",
"prompt": "Écris `gras(texte)` avec `re.sub` : `**mot**` devient `<strong>mot</strong>`.",
"starter": "import re\n\ndef gras(texte):\n    pass\n",
"hints": [
"`(.+?)` capture le moins possible ; `\\1` le réutilise."
],
"solution": "import re\n\ndef gras(texte):\n    return re.sub(r\"\\*\\*(.+?)\\*\\*\", r\"<strong>\\1</strong>\", texte)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "gras('Un **grand** projet et un **autre**')",
"expect": "'Un <strong>grand</strong> projet et un <strong>autre</strong>'"
},
{
"call": "gras('rien')",
"expect": "'rien'"
}
]
}
},
{
"id": "f23-3",
"title": "Flash 23.3 · Les liens",
"prompt": "Écris `liens(texte)` : `[texte](adresse)` devient `<a href=\"adresse\">texte</a>`.",
"starter": "import re\n\ndef liens(texte):\n    pass\n",
"hints": [
"Deux groupes : le texte entre `[]`, l'adresse entre `()`."
],
"solution": "import re\n\ndef liens(texte):\n    return re.sub(r\"\\[([^\\]]+)\\]\\(([^)]+)\\)\", r'<a href=\"\\2\">\\1</a>', texte)\n",
"test": {
"kind": "func",
"cases": [
{
"call": "liens('Voir [mon GitHub](https://github.com)')",
"expect": "'Voir <a href=\"https://github.com\">mon GitHub</a>'"
},
{
"call": "liens('aucun lien')",
"expect": "'aucun lien'"
}
]
}
},
{
"id": "f23-4",
"title": "Flash 23.4 · Les listes à puces",
"prompt": "Écris `liste_html(lignes)` : des lignes `\"- élément\"` deviennent `\"<ul><li>élément</li>…</ul>\"`.",
"starter": "def liste_html(lignes):\n    pass\n",
"hints": [
"`l[2:]` enlève `\"- \"`."
],
"solution": "def liste_html(lignes):\n    return \"<ul>\" + \"\".join(f\"<li>{l[2:].strip()}</li>\" for l in lignes) + \"</ul>\"\n",
"test": {
"kind": "func",
"cases": [
{
"call": "liste_html(['- Python', '- Git'])",
"expect": "'<ul><li>Python</li><li>Git</li></ul>'"
},
{
"call": "liste_html([])",
"expect": "'<ul></ul>'"
}
]
}
},
{
"id": "f23-5",
"title": "Flash 23.5 · Le nom de la page",
"prompt": "Écris `nom_page(titre)` : minuscules, lettres et chiffres gardés, tout le reste devient `-` (sans `-` répétés ni au bord), puis `.html`. `\"Mes projets : 2026 !\"` donne `\"mes-projets-2026.html\"`.",
"starter": "import re\n\ndef nom_page(titre):\n    pass\n",
"hints": [
"`re.sub(r\"[^a-z0-9]+\", \"-\", ...)` puis `strip(\"-\")`."
],
"solution": "import re\n\ndef nom_page(titre):\n    return re.sub(r\"[^a-z0-9]+\", \"-\", titre.lower()).strip(\"-\") + \".html\"\n",
"test": {
"kind": "func",
"cases": [
{
"call": "nom_page('Mes projets : 2026 !')",
"expect": "'mes-projets-2026.html'"
},
{
"call": "nom_page('Accueil')",
"expect": "'accueil.html'"
}
]
}
}
]
};
