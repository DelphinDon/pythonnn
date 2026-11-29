/* Pythonnn — Parties 1 et 2 du livre « Maîtriser Python » (sections 1 à 10 = chapitres 1 à 10).
   Chaque section correspond à un chapitre du livre : mêmes exercices, mêmes mini-projets.
   Format d'un défi :
   { id, type: "exercice" | "mini" | "projet", title, prompt, starter, hints: [], solution,
     test: { kind: "func", cases: [{ setup?, call, expect } | { setup?, call, raises }], forbid? }
         | { kind: "io", cases: [{ setup?, inputs: [], expect: [], absent? }] } } */
window.SECTIONS = window.SECTIONS || [];
(function () {
  const R = String.raw;
  const T = (call, expect, setup) => (setup ? { setup, call, expect } : { call, expect });
  const RAISE = (call, raises, setup) => (setup ? { setup, call, raises } : { call, raises });
  const F = (...cases) => ({ kind: "func", cases });
  const IO = (...cases) => ({ kind: "io", cases });

  window.SECTIONS.push(
  /* ============================== SECTION 1 · chapitre 1 */
  {
    id: "s1", phase: 1, label: "Section 1", book: "Chapitre 1",
    title: "Variables, types et conditions",
    goal: "Installer ton atelier, écrire tes premiers programmes et prendre des décisions avec if.",
    lesson: {
      points: [
        "**Chapitre 0** : installe Python (coche « Add python.exe to PATH »), VS Code, Git, crée ton compte GitHub et ton dépôt `python-apprentissage`.",
        "`print()` affiche, `#` commente. Une **variable** est un nom posé sur une valeur : `age = 19`.",
        "Types de base : `int`, `float`, `str`, `bool`. `input()` renvoie **toujours du texte** : convertis avec `int()` ou `float()`.",
        "Opérations : `+ - * /`, `//` (division entière), `%` (reste), `**` (puissance).",
        "Les **f-strings** : `f\"Bonjour {prenom}\"`, et `f\"{prix:.2f}\"` pour deux décimales.",
        "`if` / `elif` / `else` : la ligne finit par `:` et le bloc est décalé de 4 espaces. Opérateurs : `and`, `or`, `not`.",
        "Le hasard : `import random` puis `random.randint(1, 20)`.",
      ],
      example: R`import random

prenom = input("Ton prénom ? ")
age = int(input("Ton âge ? "))
print(f"Bonjour {prenom}, tu as {age} ans.")

if age >= 18:
    print("Tu es majeur.")
else:
    print("Tu es mineur.")

de = random.randint(1, 6)
print(f"Le dé affiche {de}")`,
    },
    vscode: {
      todo: "Suis le chapitre 0 du livre pour installer ton atelier. Dans python-apprentissage/chapitre-01/, écris exercices.py avec les exercices du chapitre, puis les trois mini-projets : eco_trajet.py, simulateur_credit.py et ressenti_meteo.py. Note tes difficultés dans NOTES.md.",
      git: "git clone https://github.com/<toi>/python-apprentissage.git\ncd python-apprentissage\ngit add chapitre-01\ngit commit -m \"Chapitre 1 : variables, conditions et trois mini-projets\"\ngit push",
    },
    challenges: [
      {
        id: "s1-c1", type: "exercice", title: "Exercice 1.1 · Présentation",
        prompt: "Demande le prénom, l'âge et la ville (trois `input()` dans cet ordre), puis affiche une phrase du type :\n`Bonjour Awa, tu as 19 ans et tu habites à Dakar.`\nUtilise une f-string.",
        starter: R`prenom = input("Prénom : ")
`,
        hints: ["Trois variables : `prenom`, `age`, `ville`.", "`print(f\"Bonjour {prenom}, tu as {age} ans et tu habites à {ville}.\")`"],
        solution: R`prenom = input("Prénom : ")
age = input("Âge : ")
ville = input("Ville : ")
print(f"Bonjour {prenom}, tu as {age} ans et tu habites à {ville}.")`,
        test: IO({ inputs: ["Awa", "19", "Dakar"], expect: ["Bonjour Awa, tu as 19 ans et tu habites à Dakar."] }, { inputs: ["Moussa", "23", "Thiès"], expect: ["Bonjour Moussa, tu as 23 ans et tu habites à Thiès."] }),
      },
      {
        id: "s1-c2", type: "exercice", title: "Exercice 1.2 · Convertisseur",
        prompt: "Demande une température en degrés Celsius et affiche-la en Fahrenheit **avec une décimale**, au format :\n`25.0 °C = 77.0 °F`\nFormule : F = C × 9/5 + 32.",
        starter: R`c = float(input("Température en °C : "))
`,
        hints: ["`f = c * 9 / 5 + 32`.", "Une décimale : `f\"{c:.1f} °C = {f:.1f} °F\"`."],
        solution: R`c = float(input("Température en °C : "))
f = c * 9 / 5 + 32
print(f"{c:.1f} °C = {f:.1f} °F")`,
        test: IO({ inputs: ["25"], expect: ["25.0 °C = 77.0 °F"] }, { inputs: ["-12.5"], expect: ["-12.5 °C = 9.5 °F"] }),
      },
      {
        id: "s1-c3", type: "exercice", title: "Exercice 1.3 · Pair ou impair",
        prompt: "Demande un entier et affiche `pair` ou `impair` (par exemple `14 est pair`).",
        starter: R`n = int(input("Un entier : "))
`,
        hints: ["Un nombre est pair si `n % 2 == 0`."],
        solution: R`n = int(input("Un entier : "))
if n % 2 == 0:
    print(f"{n} est pair")
else:
    print(f"{n} est impair")`,
        test: IO({ inputs: ["14"], expect: ["14 est pair"] }, { inputs: ["7"], expect: ["7 est impair"] }, { inputs: ["0"], expect: ["0 est pair"] }),
      },
      {
        id: "s1-c4", type: "exercice", title: "Exercice 1.4 · Le plus grand",
        prompt: "Demande trois nombres et affiche `Le plus grand est X`, **sans utiliser `max()`**.",
        starter: R`a = float(input("Nombre 1 : "))
b = float(input("Nombre 2 : "))
c = float(input("Nombre 3 : "))
`,
        hints: ["Pars de `plus_grand = a`, puis compare avec `b` et avec `c`.", "Affiche avec `print(f\"Le plus grand est {plus_grand:g}\")` : `:g` évite le `.0`."],
        solution: R`a = float(input("Nombre 1 : "))
b = float(input("Nombre 2 : "))
c = float(input("Nombre 3 : "))
plus_grand = a
if b > plus_grand:
    plus_grand = b
if c > plus_grand:
    plus_grand = c
print(f"Le plus grand est {plus_grand:g}")`,
        test: { kind: "io", forbid: ["max("], cases: [{ inputs: ["3", "9", "4"], expect: ["Le plus grand est 9"] }, { inputs: ["12", "-1", "5"], expect: ["Le plus grand est 12"] }, { inputs: ["2", "2", "8.5"], expect: ["Le plus grand est 8.5"] }] },
      },
      {
        id: "s1-c5", type: "exercice", title: "Exercice 1.5 · Année bissextile",
        prompt: "Une année est bissextile si elle est divisible par 4 mais pas par 100, **ou** si elle est divisible par 400. Demande une année et affiche `2024 est bissextile` ou `1900 n'est pas bissextile`.",
        starter: R`annee = int(input("Année : "))
`,
        hints: ["La condition complète : `(annee % 4 == 0 and annee % 100 != 0) or annee % 400 == 0`."],
        solution: R`annee = int(input("Année : "))
if (annee % 4 == 0 and annee % 100 != 0) or annee % 400 == 0:
    print(f"{annee} est bissextile")
else:
    print(f"{annee} n'est pas bissextile")`,
        test: IO({ inputs: ["2024"], expect: ["2024 est bissextile"] }, { inputs: ["1900"], expect: ["1900 n'est pas bissextile"] }, { inputs: ["2000"], expect: ["2000 est bissextile"] }, { inputs: ["2023"], expect: ["2023 n'est pas bissextile"] }),
      },
      {
        id: "s1-c6", type: "exercice", title: "Exercice 1.6 · Prix du billet",
        prompt: "Le billet coûte 10 €. Les moins de 12 ans paient moitié prix, les 65 ans et plus ont 30 % de réduction, les étudiants (on demande `oui`/`non`) ont 20 % de réduction. **Une seule réduction s'applique : la plus avantageuse.**\nDemande l'âge, puis `Étudiant ? (oui/non)`, et affiche `Prix : 5.00 €` (deux décimales).",
        starter: R`age = int(input("Âge : "))
etudiant = input("Étudiant ? (oui/non) ")
reduction = 0
`,
        hints: ["Garde la plus grande réduction : `if age < 12: reduction = max(reduction, 0.5)`… (ici `max` est autorisé).", "`prix = 10 * (1 - reduction)` puis `f\"Prix : {prix:.2f} €\"`."],
        solution: R`age = int(input("Âge : "))
etudiant = input("Étudiant ? (oui/non) ")
reduction = 0
if age < 12:
    reduction = max(reduction, 0.5)
if age >= 65:
    reduction = max(reduction, 0.3)
if etudiant.strip().lower() == "oui":
    reduction = max(reduction, 0.2)
prix = 10 * (1 - reduction)
print(f"Prix : {prix:.2f} €")`,
        test: IO({ inputs: ["8", "non"], expect: ["Prix : 5.00 €"] }, { inputs: ["70", "oui"], expect: ["Prix : 7.00 €"] }, { inputs: ["20", "oui"], expect: ["Prix : 8.00 €"] }, { inputs: ["30", "non"], expect: ["Prix : 10.00 €"] }),
      },
      {
        id: "s1-c7", type: "mini", title: "Mini-projet 1.10 · Éco-trajet",
        prompt: "Calcule l'empreinte carbone d'un trajet. Le programme demande, dans cet ordre :\n1. `Distance en km : ` (un nombre, éventuellement à virgule) ;\n2. `Mode (voiture, bus, train, velo) : ` ;\n3. **seulement pour la voiture** : `Nombre de personnes dans la voiture : `.\n\nFacteurs d'émission, en grammes de CO2 par km : voiture **193** (à partager entre les personnes), bus **104**, train **3**, vélo **0**. Affiche `Empreinte : 19.30 kg de CO2` (2 décimales), puis un verdict :\n- moins de 1 kg : `Trajet très sobre, bravo !`\n- moins de 5 kg : `Trajet modéré.`\n- sinon : `Trajet lourd : pense au train ou au covoiturage.`\n\nUn mode inconnu affiche `Mode inconnu.` et rien d'autre. Tout se fait avec des variables et des conditions (chapitre 1).",
        starter: R`distance = float(input("Distance en km : "))
mode = input("Mode (voiture, bus, train, velo) : ").strip().lower()

`,
        hints: ["Commence par trouver le facteur : `if mode == \"voiture\": ... elif mode == \"bus\": facteur = 104` etc.", "Pour la voiture : `personnes = int(input(\"Nombre de personnes dans la voiture : \"))` puis `facteur = 193 / personnes`.", "Grammes vers kilos : `kg = distance * facteur / 1000`, puis `print(f\"Empreinte : {kg:.2f} kg de CO2\")`.", "Utilise une variable `connu = True` (mise à `False` dans le `else`) pour n'afficher l'empreinte que si le mode existe."],
        solution: R`distance = float(input("Distance en km : "))
mode = input("Mode (voiture, bus, train, velo) : ").strip().lower()

connu = True
if mode == "voiture":
    personnes = int(input("Nombre de personnes dans la voiture : "))
    facteur = 193 / personnes
elif mode == "bus":
    facteur = 104
elif mode == "train":
    facteur = 3
elif mode == "velo":
    facteur = 0
else:
    connu = False
    print("Mode inconnu.")

if connu:
    kg = distance * facteur / 1000
    print(f"Empreinte : {kg:.2f} kg de CO2")
    if kg < 1:
        print("Trajet très sobre, bravo !")
    elif kg < 5:
        print("Trajet modéré.")
    else:
        print("Trajet lourd : pense au train ou au covoiturage.")`,
        test: IO(
          { label: "voiture seul", inputs: ["100", "voiture", "1"], expect: ["Empreinte : 19.30 kg de CO2", "Trajet lourd"] },
          { label: "covoiturage", inputs: ["100", "Voiture", "4"], expect: ["Empreinte : 4.83 kg de CO2", "Trajet modéré."] },
          { label: "bus", inputs: ["20", "bus"], expect: ["Empreinte : 2.08 kg de CO2", "Trajet modéré."], absent: ["personnes"] },
          { label: "train", inputs: ["300", "train"], expect: ["Empreinte : 0.90 kg de CO2", "Trajet très sobre, bravo !"] },
          { label: "vélo", inputs: ["12.5", "velo"], expect: ["Empreinte : 0.00 kg de CO2", "très sobre"] },
          { label: "mode inconnu", inputs: ["50", "fusée"], expect: ["Mode inconnu."], absent: ["Empreinte"] },
        ),
      },
      {
        id: "s1-m11", type: "mini", title: "Mini-projet 1.11 · Simulateur de crédit",
        prompt: "Simule un prêt comme une banque. Le programme demande : `Montant emprunté : `, `Taux annuel (%) : `, `Durée (années) : ` puis `Revenu mensuel : ` (des nombres, à virgule possible).\nLa mensualité vaut `M = C × t / (1 - (1 + t) ** -n)` avec `t = taux / 100 / 12` et `n = années × 12` (si le taux vaut 0 : `M = C / n`). Affiche :\n- `Mensualité : 898.43 €` ;\n- `Coût total du crédit : 3906.07 €` (`M × n - C`) ;\n- si la mensualité dépasse **35 %** du revenu : `Attention : la mensualité dépasse 35 % de tes revenus.`, sinon `Endettement raisonnable : 29.9 % de tes revenus.` (1 décimale).",
        starter: R`capital = float(input("Montant emprunté : "))
taux = float(input("Taux annuel (%) : "))
annees = int(input("Durée (années) : "))
revenu = float(input("Revenu mensuel : "))

`,
        hints: ["`t = taux / 100 / 12` et `n = annees * 12`.", "`if taux == 0: mensualite = capital / n` sinon la formule.", "`ratio = mensualite / revenu * 100` puis `if ratio > 35:`."],
        solution: R`capital = float(input("Montant emprunté : "))
taux = float(input("Taux annuel (%) : "))
annees = int(input("Durée (années) : "))
revenu = float(input("Revenu mensuel : "))

t = taux / 100 / 12
n = annees * 12
if taux == 0:
    mensualite = capital / n
else:
    mensualite = capital * t / (1 - (1 + t) ** -n)
cout = mensualite * n - capital
ratio = mensualite / revenu * 100

print(f"Mensualité : {mensualite:.2f} €")
print(f"Coût total du crédit : {cout:.2f} €")
if ratio > 35:
    print("Attention : la mensualité dépasse 35 % de tes revenus.")
else:
    print(f"Endettement raisonnable : {ratio:.1f} % de tes revenus.")`,
        test: IO(
          { label: "prêt auto", inputs: ["50000", "3", "5", "3000"], expect: ["Mensualité : 898.43 €", "Coût total du crédit : 3906.07 €", "Endettement raisonnable : 29.9 %"] },
          { label: "trop cher", inputs: ["200000", "4", "20", "2500"], expect: ["Mensualité : 1211.96 €", "Attention : la mensualité dépasse 35 %"], absent: ["raisonnable"] },
          { label: "taux zéro", inputs: ["1200", "0", "1", "1000"], expect: ["Mensualité : 100.00 €", "Coût total du crédit : 0.00 €", "10.0 %"] },
        ),
      },
      {
        id: "s1-m12", type: "mini", title: "Mini-projet 1.12 · Ressenti météo",
        prompt: "Calcule la température **ressentie**, comme les applis météo. Le programme demande `Température (°C) : `, `Vent (km/h) : ` et `Humidité (%) : `.\nOn utilise la formule de la température apparente (Steadman) :\n- pression de vapeur : `e = humidite / 100 × 6.105 × exp(17.27 × T / (237.7 + T))` (avec `math.exp`) ;\n- vent en m/s : `v = vent / 3.6` ;\n- ressenti : `T + 0.33 × e - 0.70 × v - 4.00`.\nAffiche `Ressenti : 31.4 °C` (1 décimale), puis le conseil selon le ressenti : moins de 0 `Ça pique : couvre-toi bien.`, moins de 15 `Frais : prends une veste.`, moins de 27 `Agréable.`, moins de 35 `Chaud : pense à t'hydrater.`, sinon `Canicule : évite le soleil.`",
        starter: R`import math

temperature = float(input("Température (°C) : "))
vent = float(input("Vent (km/h) : "))
humidite = float(input("Humidité (%) : "))

`,
        hints: ["`e = humidite / 100 * 6.105 * math.exp(17.27 * temperature / (237.7 + temperature))`.", "`ressenti = temperature + 0.33 * e - 0.70 * (vent / 3.6) - 4.00`.", "Une chaîne de `if / elif / else` du plus froid au plus chaud."],
        solution: R`import math

temperature = float(input("Température (°C) : "))
vent = float(input("Vent (km/h) : "))
humidite = float(input("Humidité (%) : "))

e = humidite / 100 * 6.105 * math.exp(17.27 * temperature / (237.7 + temperature))
ressenti = temperature + 0.33 * e - 0.70 * (vent / 3.6) - 4.00
print(f"Ressenti : {ressenti:.1f} °C")

if ressenti < 0:
    print("Ça pique : couvre-toi bien.")
elif ressenti < 15:
    print("Frais : prends une veste.")
elif ressenti < 27:
    print("Agréable.")
elif ressenti < 35:
    print("Chaud : pense à t'hydrater.")
else:
    print("Canicule : évite le soleil.")`,
        test: IO(
          { label: "Dakar en été", inputs: ["32", "15", "70"], expect: ["Ressenti : 36.0 °C", "Canicule"] },
          { label: "hiver venteux", inputs: ["2", "40", "80"], expect: ["Ressenti : -7.9 °C", "Ça pique"] },
          { label: "printemps", inputs: ["20", "10", "50"], expect: ["Ressenti : 17.9 °C", "Agréable."] },
          { label: "fraîcheur", inputs: ["12", "20", "60"], expect: ["Frais : prends une veste."] },
        ),
      },
    ],
  },
  /* ============================== SECTION 2 · chapitre 2 */
  {
    id: "s2", phase: 1, label: "Section 2", book: "Chapitre 2",
    title: "Les boucles",
    goal: "Répéter des actions, compter, accumuler et valider une saisie.",
    lesson: {
      points: [
        "`while condition:` répète tant que la condition est vraie. Quelque chose doit changer dans la boucle, sinon elle ne s'arrête jamais.",
        "`for i in range(1, 11):` donne 1, 2, …, 10 (la fin est exclue).",
        "`break` sort de la boucle, `continue` passe au tour suivant.",
        "**Accumulateur** (`total += x`) et **compteur** (`n += 1`) : les deux schémas les plus utiles.",
        "Boucles imbriquées : une boucle dans une boucle (tables, pyramides, parties successives d'un jeu).",
        "**Valider une saisie** : `while True:` + `texte.isdigit()` + `break` quand c'est bon.",
      ],
      example: R`while True:
    texte = input("Un nombre entre 1 et 10 : ")
    if texte.isdigit() and 1 <= int(texte) <= 10:
        break
    print("Saisie invalide, recommence.")
n = int(texte)

total = 0
for i in range(1, n + 1):
    total += i
print(f"1 + ... + {n} = {total}")`,
    },
    vscode: {
      todo: "Dans chapitre-02/, fais les exercices du chapitre puis cesar.py, objectif_epargne.py et syracuse.py. Essaie git diff et git restore comme dans l'encadré Git du chapitre.",
      git: "git status\ngit diff chapitre-02/cesar.py\ngit add chapitre-02\ngit commit -m \"Chapitre 2 : boucles, César, épargne et Syracuse\"\ngit push",
    },
    challenges: [
      {
        id: "s2-c1", type: "exercice", title: "Exercice 2.1 · Table de multiplication",
        prompt: "Demande un nombre et affiche sa table de 1 à 10 sous la forme `7 x 3 = 21`.",
        starter: R`n = int(input("Quelle table ? "))
`,
        hints: ["`for i in range(1, 11):`", "`print(f\"{n} x {i} = {n * i}\")`"],
        solution: R`n = int(input("Quelle table ? "))
for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")`,
        test: IO({ inputs: ["7"], expect: ["7 x 1 = 7", "7 x 3 = 21", "7 x 10 = 70"], absent: ["7 x 11"] }, { inputs: ["3"], expect: ["3 x 1 = 3", "3 x 10 = 30"], absent: ["3 x 0 ="] }),
      },
      {
        id: "s2-c2", type: "exercice", title: "Exercice 2.2 · Moyenne",
        prompt: "Demande des notes une par une ; l'utilisateur tape `-1` pour arrêter. Affiche ensuite :\n`Nombre de notes : 3`\n`Moyenne : 12.33`\n`Plus haute : 15`\n`Plus basse : 8`\nSi aucune note n'est saisie, affiche seulement `Aucune note.`",
        starter: R`notes = []
while True:
    note = float(input("Note (-1 pour finir) : "))
    if note == -1:
        break
    notes.append(note)
`,
        hints: ["Teste `if not notes:` avant de calculer.", "`sum(notes) / len(notes)` et `f\"{moyenne:.2f}\"`, puis `max(notes):g` et `min(notes):g` pour éviter le `.0`."],
        solution: R`notes = []
while True:
    note = float(input("Note (-1 pour finir) : "))
    if note == -1:
        break
    notes.append(note)

if not notes:
    print("Aucune note.")
else:
    print(f"Nombre de notes : {len(notes)}")
    print(f"Moyenne : {sum(notes) / len(notes):.2f}")
    print(f"Plus haute : {max(notes):g}")
    print(f"Plus basse : {min(notes):g}")`,
        test: IO({ inputs: ["12", "8", "17", "-1"], expect: ["Nombre de notes : 3", "Moyenne : 12.33", "Plus haute : 17", "Plus basse : 8"] }, { inputs: ["-1"], expect: ["Aucune note."], absent: ["Moyenne"] }),
      },
      {
        id: "s2-c3", type: "exercice", title: "Exercice 2.3 · Factorielle",
        prompt: "Écris la fonction `factorielle(n)` qui calcule n! = 1 × 2 × … × n **avec une boucle**. Par convention, 0! = 1.",
        starter: R`def factorielle(n):
    resultat = 1
    # boucle ici
    return resultat
`,
        hints: ["`for i in range(2, n + 1): resultat *= i`."],
        solution: R`def factorielle(n):
    resultat = 1
    for i in range(2, n + 1):
        resultat *= i
    return resultat`,
        test: { kind: "func", forbid: ["math.factorial"], cases: [T("factorielle(5)", "120"), T("factorielle(0)", "1"), T("factorielle(10)", "3628800")] },
      },
      {
        id: "s2-c4", type: "exercice", title: "Exercice 2.4 · FizzBuzz",
        prompt: "Affiche les nombres de 1 à 100, un par ligne, mais remplace les multiples de 3 par `Fizz`, ceux de 5 par `Buzz`, et ceux de 3 **et** 5 par `FizzBuzz`.",
        starter: R`for n in range(1, 101):
    pass
`,
        hints: ["Teste d'abord le cas « 3 et 5 » (`n % 15 == 0`), sinon il serait capturé par « 3 »."],
        solution: R`for n in range(1, 101):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)`,
        test: IO({ inputs: [], expect: ["1 2 Fizz 4 Buzz Fizz 7", "13 14 FizzBuzz 16", "98 Fizz Buzz"], absent: ["15", "100"] }),
      },
      {
        id: "s2-c5", type: "exercice", title: "Exercice 2.5 · Mot de passe",
        prompt: "Le mot de passe est `python123`. L'utilisateur a 3 tentatives. Affiche `Accès autorisé` dès qu'il trouve, ou `Compte bloqué` après 3 échecs.",
        starter: R`MOT_DE_PASSE = "python123"
`,
        hints: ["`for tentative in range(3):` puis `break` si c'est bon.", "Astuce : une boucle `for` peut avoir un `else:` qui s'exécute seulement si on n'est pas sorti par `break`."],
        solution: R`MOT_DE_PASSE = "python123"
for tentative in range(3):
    if input("Mot de passe : ") == MOT_DE_PASSE:
        print("Accès autorisé")
        break
    print("Incorrect")
else:
    print("Compte bloqué")`,
        test: IO({ inputs: ["abc", "python123"], expect: ["Accès autorisé"], absent: ["bloqué"] }, { inputs: ["a", "b", "c"], expect: ["Compte bloqué"], absent: ["autorisé"] }, { inputs: ["python123"], expect: ["Accès autorisé"] }),
      },
      {
        id: "s2-c6", type: "exercice", title: "Exercice 2.6 · Pyramide",
        prompt: "Demande une hauteur `h` et affiche une pyramide d'étoiles centrée. Pour h = 4 :\n```\n   *\n  ***\n *****\n*******\n```",
        starter: R`h = int(input("Hauteur : "))
`,
        hints: ["À la ligne `i` (de 1 à h) : `h - i` espaces puis `2 * i - 1` étoiles.", "`print(\" \" * (h - i) + \"*\" * (2 * i - 1))`."],
        solution: R`h = int(input("Hauteur : "))
for i in range(1, h + 1):
    print(" " * (h - i) + "*" * (2 * i - 1))`,
        test: IO({ inputs: ["4"], expect: ["*", "***", "*****", "*******"], absent: ["*********"] }, { inputs: ["2"], expect: ["***"], absent: ["*****"] }),
      },
      {
        id: "s2-c7", type: "exercice", title: "Exercice 2.7 · Nombre premier",
        prompt: "Écris `est_premier(n)` qui renvoie `True` si `n` est premier (divisible seulement par 1 et par lui-même). 0 et 1 ne sont pas premiers.",
        starter: R`def est_premier(n):
    pass
`,
        hints: ["Si `n < 2` : `False`.", "Teste les diviseurs `d` tant que `d * d <= n`."],
        solution: R`def est_premier(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True`,
        test: F(T("est_premier(2)", "True"), T("est_premier(17)", "True"), T("est_premier(1)", "False"), T("est_premier(21)", "False"), T("[n for n in range(30) if est_premier(n)]", "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]")),
      },
      {
        id: "s2-c8", type: "mini", title: "Mini-projet 2.8 · Casseur de code César",
        prompt: "Le chiffre de César décale chaque lettre dans l'alphabet. Écris, avec des **boucles** :\n- `chiffrer(texte, decalage)` : décale les lettres `a-z` et `A-Z` (en gardant la casse, avec retour au début après `z`) ; les autres caractères ne bougent pas ;\n- `dechiffrer(texte, decalage)` ;\n- `score(texte)` : le nombre de lettres du texte (en minuscules) qui font partie des lettres les plus fréquentes en français, `\"eaisnrtulo\"` ;\n- `trouver_decalage(texte_chiffre)` : la **force brute** essaie les 26 décalages et renvoie celui dont le déchiffrement a le meilleur score (le plus petit décalage en cas d'égalité).",
        starter: R`FREQUENTES = "eaisnrtulo"


def chiffrer(texte, decalage):
    resultat = ""
    for c in texte:
        ...
    return resultat
`,
        hints: ["Pour une minuscule : `chr((ord(c) - ord(\"a\") + decalage) % 26 + ord(\"a\"))`. Même idée avec `\"A\"` pour une majuscule.", "`dechiffrer(texte, d)` revient à `chiffrer(texte, -d)`.", "Force brute : `for d in range(26):` calcule `score(dechiffrer(texte, d))` et garde le meilleur avec un `>` strict."],
        solution: R`FREQUENTES = "eaisnrtulo"


def chiffrer(texte, decalage):
    resultat = ""
    for c in texte:
        if "a" <= c <= "z":
            resultat += chr((ord(c) - ord("a") + decalage) % 26 + ord("a"))
        elif "A" <= c <= "Z":
            resultat += chr((ord(c) - ord("A") + decalage) % 26 + ord("A"))
        else:
            resultat += c
    return resultat


def dechiffrer(texte, decalage):
    return chiffrer(texte, -decalage)


def score(texte):
    total = 0
    for c in texte.lower():
        if c in FREQUENTES:
            total += 1
    return total


def trouver_decalage(texte_chiffre):
    meilleur, meilleur_score = 0, -1
    for d in range(26):
        s = score(dechiffrer(texte_chiffre, d))
        if s > meilleur_score:
            meilleur, meilleur_score = d, s
    return meilleur`,
        test: F(
          T("chiffrer('Bonjour, Awa !', 3)", "'Erqmrxu, Dzd !'"),
          T("chiffrer('xyz XYZ', 3)", "'abc ABC'"),
          T("dechiffrer(chiffrer('Rendez-vous à 18h', 11), 11)", "'Rendez-vous à 18h'"),
          T("[score('Python'), score('ZZZ')]", "[3, 0]"),
          T("trouver_decalage(chiffrer('les etudiants de dakar aiment le python et les tests', 7))", "7"),
          T("trouver_decalage(chiffrer('Rendez-vous ce soir devant la bibliotheque universitaire', 19))", "19"),
        ),
      },
      {
        id: "s2-m9", type: "mini", title: "Mini-projet 2.9 · Objectif épargne",
        prompt: "Combien de temps pour atteindre un objectif d'épargne ? Le programme demande `Objectif (€) : `, `Versement mensuel (€) : ` et `Taux annuel (%) : `.\nChaque mois : le solde gagne ses intérêts (`solde × taux / 100 / 12`), puis on ajoute le versement. Une **boucle `while`** continue tant que le solde est sous l'objectif. Chaque fin d'année (mois 12, 24…), affiche `Année 1 : 1824.96 €`.\nÀ la fin : `Objectif atteint en 33 mois (2 ans et 9 mois).` et `Intérêts gagnés : 203.21 €` (solde final moins total versé).\nSi le versement est ≤ 0 : `Avec ce versement, l'objectif ne sera jamais atteint.` et rien d'autre.",
        starter: R`objectif = float(input("Objectif (€) : "))
versement = float(input("Versement mensuel (€) : "))
taux = float(input("Taux annuel (%) : "))

solde = 0
mois = 0
`,
        hints: ["`while solde < objectif:` puis `solde += solde * taux / 100 / 12`, `solde += versement`, `mois += 1`.", "Fin d'année : `if mois % 12 == 0: print(f\"Année {mois // 12} : {solde:.2f} €\")`.", "`ans, reste = mois // 12, mois % 12` ; intérêts : `solde - versement * mois`."],
        solution: R`objectif = float(input("Objectif (€) : "))
versement = float(input("Versement mensuel (€) : "))
taux = float(input("Taux annuel (%) : "))

solde = 0
mois = 0
if versement <= 0:
    print("Avec ce versement, l'objectif ne sera jamais atteint.")
else:
    while solde < objectif:
        solde += solde * taux / 100 / 12
        solde += versement
        mois += 1
        if mois % 12 == 0:
            print(f"Année {mois // 12} : {solde:.2f} €")
    print(f"Objectif atteint en {mois} mois ({mois // 12} ans et {mois % 12} mois).")
    print(f"Intérêts gagnés : {solde - versement * mois:.2f} €")`,
        test: IO(
          { label: "voyage", inputs: ["5000", "150", "3"], expect: ["Année 1 : 1824.96 €", "Année 2 : 3705.42 €", "Objectif atteint en 33 mois (2 ans et 9 mois).", "Intérêts gagnés : 203.21 €"] },
          { label: "sans intérêts", inputs: ["1000", "250", "0"], expect: ["Objectif atteint en 4 mois (0 ans et 4 mois).", "Intérêts gagnés : 0.00 €"], absent: ["Année"] },
          { label: "versement nul", inputs: ["1000", "0", "5"], expect: ["jamais atteint"], absent: ["Objectif atteint"] },
        ),
      },
      {
        id: "s2-m10", type: "mini", title: "Mini-projet 2.10 · Syracuse en barres ASCII",
        prompt: "La suite de Syracuse : si n est pair on le divise par 2, sinon on le remplace par `3n + 1`, jusqu'à arriver à 1. Personne n'a jamais prouvé qu'on arrive toujours à 1 !\nLe programme demande `Nombre de départ : ` et **redemande** (`Entre un entier positif.`) tant que la saisie n'est pas un entier ≥ 1 (utilise `.isdigit()`).\n1. Une première boucle calcule le **temps de vol** (nombre d'étapes) et l'**altitude maximale**.\n2. Une deuxième boucle affiche chaque valeur avec une barre : `f\"{n:>6} \" + \"#\" * (n * 40 // maximum)`.\n3. Enfin : `Temps de vol : 8 étapes, altitude maximale : 16.`",
        starter: R`saisie = input("Nombre de départ : ")
while not (saisie.isdigit() and int(saisie) >= 1):
    print("Entre un entier positif.")
    saisie = input("Nombre de départ : ")
depart = int(saisie)

`,
        hints: ["Première boucle : `n = depart`, `while n != 1:` puis `n = n // 2 if n % 2 == 0 else 3 * n + 1`, `etapes += 1` et `maximum = max(maximum, n)`.", "Deuxième boucle : repars de `n = depart`, affiche la barre **avant** de calculer la valeur suivante, et n'oublie pas d'afficher le 1 final.", "Initialise `maximum = depart` (le départ peut être le point le plus haut)."],
        solution: R`saisie = input("Nombre de départ : ")
while not (saisie.isdigit() and int(saisie) >= 1):
    print("Entre un entier positif.")
    saisie = input("Nombre de départ : ")
depart = int(saisie)

n, etapes, maximum = depart, 0, depart
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    etapes += 1
    maximum = max(maximum, n)

n = depart
while True:
    print(f"{n:>6} " + "#" * (n * 40 // maximum))
    if n == 1:
        break
    n = n // 2 if n % 2 == 0 else 3 * n + 1

print(f"Temps de vol : {etapes} étapes, altitude maximale : {maximum}.")`,
        test: IO(
          { label: "départ 6", inputs: ["6"], expect: ["6 ###############", "16 ########################################", "1", "Temps de vol : 8 étapes, altitude maximale : 16."] },
          { label: "saisies invalides", inputs: ["abc", "0", "-3", "27"], expect: ["Entre un entier positif.", "Temps de vol : 111 étapes, altitude maximale : 9232."] },
          { label: "départ 1", inputs: ["1"], expect: ["1 ########################################", "Temps de vol : 0 étapes, altitude maximale : 1."] },
        ),
      },
    ],
  },
  /* ============================== SECTION 3 · chapitre 3 */
  {
    id: "s3", phase: 1, label: "Section 3", book: "Chapitre 3",
    title: "Listes, tuples et chaînes",
    goal: "Ranger plusieurs valeurs, les découper et travailler le texte en profondeur.",
    lesson: {
      points: [
        "Une **liste** : `notes = [12, 8, 15]`. `notes[0]` le premier, `notes[-1]` le dernier. `append`, `insert`, `remove`, `pop`, `sort`.",
        "Le **slicing** : `notes[1:3]`, `notes[:2]`, `notes[::-1]` (à l'envers).",
        "Un **tuple** `(3, 4)` ne se modifie pas. Déballage : `x, y = point`.",
        "Les **chaînes** en profondeur : `upper`, `lower`, `strip`, `split`, `join`, `replace`, `startswith`, `in`…",
        "`ord(\"a\")` donne 97 et `chr(97)` donne `\"a\"` : utile pour le chiffrement de César.",
        "**Listes de listes** : `grille[ligne][colonne]`.",
      ],
      example: R`notes = [12, 8, 15, 19, 10]
print(len(notes), sum(notes) / len(notes))
print(sorted(notes, reverse=True)[:3])   # le podium

phrase = "  le python est génial  "
mots = phrase.strip().split()
print(" ".join(m.capitalize() for m in mots))`,
    },
    vscode: {
      todo: "Dans chapitre-03/, fais les exercices du chapitre puis jeu_de_la_vie.py, mots_de_passe.py et pendu.py. Essaie l'encadré Git : modifier le README sur GitHub puis git pull.",
      git: "# sur GitHub : modifie README.md (crayon), puis en local :\ngit pull\ngit add chapitre-03\ngit commit -m \"Chapitre 3 : listes, jeu de la vie, mots de passe et pendu\"\ngit push",
    },
    challenges: [
      {
        id: "s3-c1", type: "exercice", title: "Exercice 3.1 · Statistiques",
        prompt: "Écris `statistiques(notes)` qui renvoie un tuple `(nombre, moyenne, meilleure, pire, au_dessus)` où `moyenne` est arrondie à 2 décimales et `au_dessus` est le nombre de notes strictement au-dessus de la moyenne.\nExemple : `statistiques([12, 8, 15, 19, 10, 7, 14])` → `(7, 12.14, 19, 7, 4)`.",
        starter: R`def statistiques(notes):
    pass
`,
        hints: ["`len`, `sum`, `max`, `min` font presque tout.", "Pour `au_dessus` : compte dans une boucle les notes `> moyenne` (avec la moyenne non arrondie)."],
        solution: R`def statistiques(notes):
    moyenne = sum(notes) / len(notes)
    au_dessus = 0
    for n in notes:
        if n > moyenne:
            au_dessus += 1
    return (len(notes), round(moyenne, 2), max(notes), min(notes), au_dessus)`,
        test: F(T("statistiques([12, 8, 15, 19, 10, 7, 14])", "(7, 12.14, 19, 7, 3)"), T("statistiques([10, 10])", "(2, 10.0, 10, 10, 0)")),
      },
      {
        id: "s3-c2", type: "exercice", title: "Exercice 3.2 · Palindrome",
        prompt: "Écris `est_palindrome(texte)` : `True` si le texte se lit pareil dans les deux sens. **Bonus exigé** : ignore les espaces et les majuscules (« Esope reste ici et se repose »).",
        starter: R`def est_palindrome(texte):
    pass
`,
        hints: ["Nettoie : `propre = texte.replace(\" \", \"\").lower()`.", "Compare avec `propre[::-1]`."],
        solution: R`def est_palindrome(texte):
    propre = texte.replace(" ", "").lower()
    return propre == propre[::-1]`,
        test: F(T("est_palindrome('radar')", "True"), T("est_palindrome('Kayak')", "True"), T("est_palindrome('Esope reste ici et se repose')", "True"), T("est_palindrome('python')", "False")),
      },
      {
        id: "s3-c3", type: "exercice", title: "Exercice 3.3 · Compter les mots",
        prompt: "Écris `analyser_phrase(phrase)` qui renvoie un tuple `(nombre_de_mots, mot_le_plus_long, phrase_en_titre)` où chaque mot de la phrase en titre commence par une majuscule. En cas d'égalité, le mot le plus long est le premier rencontré.",
        starter: R`def analyser_phrase(phrase):
    mots = phrase.split()
`,
        hints: ["`max(mots, key=len)` renvoie le premier mot le plus long.", "`\" \".join(m.capitalize() for m in mots)`."],
        solution: R`def analyser_phrase(phrase):
    mots = phrase.split()
    plus_long = max(mots, key=len)
    titre = " ".join(m.capitalize() for m in mots)
    return (len(mots), plus_long, titre)`,
        test: F(T("analyser_phrase('le python est vraiment génial')", "(5, 'vraiment', 'Le Python Est Vraiment Génial')"), T("analyser_phrase('un deux')", "(2, 'deux', 'Un Deux')")),
      },
      {
        id: "s3-c4", type: "exercice", title: "Exercice 3.4 · Sans doublons",
        prompt: "Écris `sans_doublons(liste)` qui renvoie une nouvelle liste sans doublons en gardant l'ordre : `[3, 1, 3, 7, 1, 9, 7]` → `[3, 1, 7, 9]`.",
        starter: R`def sans_doublons(liste):
    resultat = []
    return resultat
`,
        hints: ["Ajoute un élément seulement `if x not in resultat`."],
        solution: R`def sans_doublons(liste):
    resultat = []
    for x in liste:
        if x not in resultat:
            resultat.append(x)
    return resultat`,
        test: F(T("sans_doublons([3, 1, 3, 7, 1, 9, 7])", "[3, 1, 7, 9]"), T("sans_doublons([])", "[]"), T("sans_doublons(['a', 'a', 'b'])", "['a', 'b']")),
      },
      {
        id: "s3-c5", type: "exercice", title: "Exercice 3.5 · Initiales",
        prompt: "Écris `initiales(nom)` : `\"ada lovelace\"` → `\"A. L.\"`. **Version complète** : les prénoms composés gardent le tiret, `\"jean-paul sartre\"` → `\"J.-P. S.\"`.",
        starter: R`def initiales(nom):
    pass
`,
        hints: ["Pour chaque mot (séparé par des espaces), découpe-le encore sur `-`.", "Pour un mot : `\"-\".join(p[0].upper() + \".\" for p in mot.split(\"-\"))`, puis joins les mots avec un espace."],
        solution: R`def initiales(nom):
    resultat = []
    for mot in nom.split():
        parties = [p[0].upper() + "." for p in mot.split("-")]
        resultat.append("-".join(parties))
    return " ".join(resultat)`,
        test: F(T("initiales('ada lovelace')", "'A. L.'"), T("initiales('jean-paul sartre')", "'J.-P. S.'"), T("initiales('awa')", "'A.'")),
      },
      {
        id: "s3-c6", type: "exercice", title: "Exercice 3.6 · Chiffrement de César",
        prompt: "Écris `chiffrer(message)` qui décale chaque lettre minuscule de 3 positions (`a` → `d`, `x` → `a`) et `dechiffrer(message)` qui fait l'inverse. Les espaces et la ponctuation restent inchangés.",
        starter: R`def chiffrer(message):
    pass

def dechiffrer(message):
    pass
`,
        hints: ["Position dans l'alphabet : `ord(c) - ord(\"a\")`.", "Nouvelle lettre : `chr((pos + 3) % 26 + ord(\"a\"))`. Le `% 26` fait revenir à `a` après `z`."],
        solution: R`def decaler(message, decalage):
    resultat = ""
    for c in message:
        if "a" <= c <= "z":
            resultat += chr((ord(c) - ord("a") + decalage) % 26 + ord("a"))
        else:
            resultat += c
    return resultat

def chiffrer(message):
    return decaler(message, 3)

def dechiffrer(message):
    return decaler(message, -3)`,
        test: F(T("chiffrer('abc xyz')", "'def abc'"), T("chiffrer('salut, toi !')", "'vdoxw, wrl !'"), T("dechiffrer(chiffrer('python est top'))", "'python est top'")),
      },
      {
        id: "s3-c7", type: "mini", title: "Mini-projet 3.7 · Le jeu de la vie",
        prompt: "Le jeu de la vie de Conway : une grille de cellules vivantes (`#`) ou mortes (`.`). La grille est une **liste de chaînes** de même longueur. À chaque génération :\n- une cellule vivante avec **2 ou 3** voisines vivantes survit, sinon elle meurt ;\n- une cellule morte avec **exactement 3** voisines vivantes naît.\nLes 8 cases autour comptent ; les bords ne « bouclent » pas.\n\nÉcris `voisines_vivantes(grille, ligne, col)`, `generation_suivante(grille)` (renvoie une **nouvelle** grille) et `population(grille)` (nombre de `#`). Dans VS Code, tu animeras la grille dans le terminal.",
        starter: R`def voisines_vivantes(grille, ligne, col):
    total = 0
    for dl in (-1, 0, 1):
        for dc in (-1, 0, 1):
            ...
    return total
`,
        hints: ["Ignore la case elle-même (`dl == 0 and dc == 0`) et les cases hors de la grille (`0 <= l < len(grille)` et `0 <= c < len(grille[0])`).", "Construis chaque nouvelle ligne caractère par caractère, puis ajoute-la à une liste.", "`population` : `sum(ligne.count(\"#\") for ligne in grille)`."],
        solution: R`def voisines_vivantes(grille, ligne, col):
    total = 0
    for dl in (-1, 0, 1):
        for dc in (-1, 0, 1):
            if dl == 0 and dc == 0:
                continue
            l, c = ligne + dl, col + dc
            if 0 <= l < len(grille) and 0 <= c < len(grille[0]) and grille[l][c] == "#":
                total += 1
    return total


def generation_suivante(grille):
    nouvelle = []
    for l in range(len(grille)):
        rangee = ""
        for c in range(len(grille[0])):
            n = voisines_vivantes(grille, l, c)
            vivante = grille[l][c] == "#"
            if (vivante and n in (2, 3)) or (not vivante and n == 3):
                rangee += "#"
            else:
                rangee += "."
        nouvelle.append(rangee)
    return nouvelle


def population(grille):
    return sum(ligne.count("#") for ligne in grille)`,
        test: F(
          T("[voisines_vivantes(G, 1, 1), voisines_vivantes(G, 0, 0), voisines_vivantes(G, 1, 0)]", "[2, 2, 3]", "G = ['.#.', '.#.', '.#.']"),
          T("generation_suivante(['.....', '..#..', '..#..', '..#..', '.....'])", "['.....', '.....', '.###.', '.....', '.....']"),
          T("generation_suivante(['....', '.##.', '.##.', '....'])", "['....', '.##.', '.##.', '....']"),
          T("g", "['......', '..#...', '...#..', '.###..', '......', '......']", "g = ['.#....', '..#...', '###...', '......', '......', '......']\nfor _ in range(4):\n    g = generation_suivante(g)"),
          T("(generation_suivante(G), G)", "(['...', '...', '...'], ['#..', '...', '..#'])", "G = ['#..', '...', '..#']"),
          T("population(['#.#', '.#.', '...'])", "3"),
        ),
      },
      {
        id: "s3-m8", type: "mini", title: "Mini-projet 3.8 · Générateur et testeur de mots de passe",
        prompt: "Écris un générateur de mots de passe sûr et un testeur :\n- `generer(longueur=16, symboles=True)` : utilise le module `secrets` (fait pour la sécurité, contrairement à `random`) ; le mot de passe contient **au moins** une minuscule, une majuscule, un chiffre (et un symbole de `SYMBOLES` si demandé), puis les caractères sont mélangés. `ValueError` si `longueur < 8` ;\n- `entropie(mdp)` : `len(mdp) × log2(taille de l'alphabet utilisé)`, l'alphabet étant la somme des familles présentes : 26 (minuscules), 26 (majuscules), 10 (chiffres), `len(SYMBOLES)` (symboles). Arrondi à 1 décimale, 0 pour un mot de passe vide ;\n- `noter(mdp)` : `\"très faible\"` si le mot de passe (en minuscules) est dans `COMMUNS`, sinon selon l'entropie : < 40 `\"faible\"`, < 60 `\"moyen\"`, < 80 `\"fort\"`, sinon `\"excellent\"`.",
        starter: R`import math
import secrets
import string

SYMBOLES = "!@#$%&*?-_+="
COMMUNS = ["123456", "password", "azerty", "motdepasse", "qwerty", "soleil", "doudou", "000000"]


def generer(longueur=16, symboles=True):
    if longueur < 8:
        raise ValueError("8 caractères minimum")
    familles = [string.ascii_lowercase, string.ascii_uppercase, string.digits]
    ...
`,
        hints: ["Commence par un caractère de chaque famille : `[secrets.choice(f) for f in familles]`, puis complète avec `secrets.choice(\"\".join(familles))`.", "Mélange : `secrets.SystemRandom().shuffle(caracteres)` puis `\"\".join(caracteres)`.", "Entropie : `taille = 26 * any(c.islower() for c in mdp) + ...` puis `round(len(mdp) * math.log2(taille), 1)`."],
        solution: R`import math
import secrets
import string

SYMBOLES = "!@#$%&*?-_+="
COMMUNS = ["123456", "password", "azerty", "motdepasse", "qwerty", "soleil", "doudou", "000000"]


def generer(longueur=16, symboles=True):
    if longueur < 8:
        raise ValueError("8 caractères minimum")
    familles = [string.ascii_lowercase, string.ascii_uppercase, string.digits]
    if symboles:
        familles.append(SYMBOLES)
    caracteres = [secrets.choice(f) for f in familles]
    tous = "".join(familles)
    while len(caracteres) < longueur:
        caracteres.append(secrets.choice(tous))
    secrets.SystemRandom().shuffle(caracteres)
    return "".join(caracteres)


def entropie(mdp):
    taille = (26 * any(c.islower() for c in mdp) + 26 * any(c.isupper() for c in mdp)
              + 10 * any(c.isdigit() for c in mdp) + len(SYMBOLES) * any(c in SYMBOLES for c in mdp))
    if taille == 0:
        return 0
    return round(len(mdp) * math.log2(taille), 1)


def noter(mdp):
    if mdp.lower() in COMMUNS:
        return "très faible"
    e = entropie(mdp)
    if e < 40:
        return "faible"
    if e < 60:
        return "moyen"
    if e < 80:
        return "fort"
    return "excellent"`,
        test: F(
          T("[len(m) for m in mdps]", "[16, 16, 16, 16, 16]", "mdps = [generer() for _ in range(5)]"),
          T("all(any(c.islower() for c in m) and any(c.isupper() for c in m) and any(c.isdigit() for c in m) and any(c in SYMBOLES for c in m) for m in mdps)", "True", "mdps = [generer(8) for _ in range(30)]"),
          T("any(c in SYMBOLES for m in mdps for c in m)", "False", "mdps = [generer(12, symboles=False) for _ in range(20)]"),
          T("len(set(generer() for _ in range(20)))", "20"),
          RAISE("generer(6)", "ValueError"),
          T("[entropie('abc'), entropie('Python2026'), entropie(''), entropie('Py#2026!xY')]", "[14.1, 59.5, 0, 62.1]"),
          T("[noter('Azerty'), noter('chat'), noter('Python2026'), noter('Py#2026!xYz'), noter('Q7#vLp2!xR9_kTm4')]", "['très faible', 'faible', 'moyen', 'fort', 'excellent']"),
        ),
      },
      {
        id: "s3-m9", type: "mini", title: "Mini-projet 3.9 · Le pendu ASCII",
        prompt: "Le jeu du pendu dans le terminal. L'ordinateur choisit un mot avec `random.choice(MOTS)` (le correcteur le fixe à `python`). Le joueur a droit à **6 erreurs**. À chaque tour :\n- affiche le dessin `PENDU[erreurs]` puis `Mot : p _ t h _ n` (lettres trouvées, `_` sinon, séparées par des espaces) ;\n- demande `Lettre : ` (en minuscules, une seule lettre, sinon `Une seule lettre, s'il te plaît.`) ;\n- lettre déjà proposée : `Déjà proposée.` ; bonne lettre : `Bien vu !` ; mauvaise : `Raté ! Il te reste N essais.`\nFin : `Gagné ! Le mot était python.` ou, après le dernier dessin, `Perdu ! Le mot était python.`\nUtilise des **listes** pour les lettres proposées.",
        starter: R`import random

MOTS = ["python", "variable", "boucle", "fonction", "liste", "dictionnaire"]
PENDU = [
    "\n\n\n\n=====",
    "\n |\n |\n |\n=====",
    " +---+\n |\n |\n |\n=====",
    " +---+\n |   O\n |\n |\n=====",
    " +---+\n |   O\n |   |\n |\n=====",
    " +---+\n |   O\n |  /|\\\n |\n=====",
    " +---+\n |   O\n |  /|\\\n |  / \\\n=====",
]

mot = random.choice(MOTS)
proposees = []
erreurs = 0
`,
        hints: ["Affichage du mot : `\" \".join(c if c in proposees else \"_\" for c in mot)`.", "Le mot est trouvé quand `all(c in proposees for c in mot)`.", "Boucle : `while erreurs < 6 and not trouve:` ; après la boucle, affiche le message de fin (et le dernier dessin si perdu)."],
        solution: R`import random

MOTS = ["python", "variable", "boucle", "fonction", "liste", "dictionnaire"]
PENDU = [
    "\n\n\n\n=====",
    "\n |\n |\n |\n=====",
    " +---+\n |\n |\n |\n=====",
    " +---+\n |   O\n |\n |\n=====",
    " +---+\n |   O\n |   |\n |\n=====",
    " +---+\n |   O\n |  /|\\\n |\n=====",
    " +---+\n |   O\n |  /|\\\n |  / \\\n=====",
]

mot = random.choice(MOTS)
proposees = []
erreurs = 0

while erreurs < 6 and not all(c in proposees for c in mot):
    print(PENDU[erreurs])
    print("Mot : " + " ".join(c if c in proposees else "_" for c in mot))
    lettre = input("Lettre : ").strip().lower()
    if len(lettre) != 1 or not lettre.isalpha():
        print("Une seule lettre, s'il te plaît.")
    elif lettre in proposees:
        print("Déjà proposée.")
    else:
        proposees.append(lettre)
        if lettre in mot:
            print("Bien vu !")
        else:
            erreurs += 1
            print(f"Raté ! Il te reste {6 - erreurs} essais.")

if erreurs < 6:
    print(f"Gagné ! Le mot était {mot}.")
else:
    print(PENDU[6])
    print(f"Perdu ! Le mot était {mot}.")`,
        test: IO(
          { label: "victoire", setup: "import random\nrandom.choice = lambda seq: 'python'", inputs: ["p", "e", "P", "ty", "t", "h", "o", "y", "n"], expect: ["Mot : _ _ _ _ _ _", "Bien vu !", "Raté ! Il te reste 5 essais.", "Déjà proposée.", "Une seule lettre", "Mot : p _ t h o _", "Gagné ! Le mot était python."], absent: ["Perdu"] },
          { label: "défaite", setup: "import random\nrandom.choice = lambda seq: 'python'", inputs: ["a", "b", "c", "d", "e", "f"], expect: ["Raté ! Il te reste 0 essais.", "/ \\", "Perdu ! Le mot était python."], absent: ["Gagné"] },
        ),
      },
    ],
  },
  /* ============================== SECTION 4 · chapitre 4 */
  {
    id: "s4", phase: 1, label: "Section 4", book: "Chapitre 4",
    title: "Dictionnaires et ensembles",
    goal: "Associer des clés à des valeurs, compter et comparer des collections.",
    lesson: {
      points: [
        "Un **dictionnaire** : `tel = {\"Awa\": \"77 123 45 67\"}`. `tel[\"Awa\"]` lit, `tel.get(\"Bob\", \"?\")` lit sans erreur.",
        "Parcourir : `for cle, valeur in d.items():`. Méthodes utiles : `keys`, `values`, `pop`, `setdefault`, `update`.",
        "Le **schéma « compter »** : `compte[x] = compte.get(x, 0) + 1`.",
        "Dictionnaires imbriqués et **listes de dictionnaires** : la structure de la plupart des données réelles.",
        "Un **ensemble** `set` n'a pas de doublons : `&` (intersection), `|` (union), `-` (différence).",
        "Quelle structure choisir ? Liste pour l'ordre, dictionnaire pour retrouver par clé, ensemble pour l'unicité.",
      ],
      example: R`contacts = {"awa diop": {"nom": "Awa Diop", "tel": "77 123 45 67"}}
contacts["moussa ba"] = {"nom": "Moussa Ba", "tel": "76 000 11 22"}

for cle in sorted(contacts):
    c = contacts[cle]
    print(f"{c['nom']} : {c['tel']}")

films_a = {"Matrix", "Up", "Coco"}
films_b = {"Coco", "Titanic", "Up"}
print(films_a & films_b)`,
    },
    vscode: {
      todo: "Dans chapitre-04/, fais les exercices du chapitre puis reco_films.py, morse.py et anagrammes.py. Explore ton historique avec git log.",
      git: "git log --oneline\ngit add chapitre-04\ngit commit -m \"Chapitre 4 : dictionnaires, recommandations, morse et anagrammes\"\ngit push",
    },
    challenges: [
      {
        id: "s4-c1", type: "exercice", title: "Exercice 4.1 · Traducteur",
        prompt: "Écris `traduire(phrase, dico)` qui traduit mot à mot avec le dictionnaire français → anglais `dico`. Les mots inconnus restent **entre crochets**. La phrase est mise en minuscules.\nExemple : `traduire(\"Le zébu mange\", {\"le\": \"the\", \"mange\": \"eats\"})` → `\"the [zébu] eats\"`.",
        starter: R`def traduire(phrase, dico):
    pass
`,
        hints: ["`for mot in phrase.lower().split():`", "`dico.get(mot, f\"[{mot}]\")`."],
        solution: R`def traduire(phrase, dico):
    return " ".join(dico.get(mot, f"[{mot}]") for mot in phrase.lower().split())`,
        test: F(T("traduire('Le zébu mange', {'le': 'the', 'mange': 'eats'})", "'the [zébu] eats'"), T("traduire('le chat dort', {'le': 'the', 'chat': 'cat', 'dort': 'sleeps'})", "'the cat sleeps'")),
      },
      {
        id: "s4-c2", type: "exercice", title: "Exercice 4.2 · Fréquence des lettres",
        prompt: "Écris `frequences(texte)` qui renvoie une **liste de tuples** `(lettre, nombre)` triée par ordre alphabétique, en ignorant les espaces, la ponctuation et la casse.",
        starter: R`def frequences(texte):
    compte = {}
`,
        hints: ["`if c.isalpha():` puis le schéma compter.", "`sorted(compte.items())` trie par lettre."],
        solution: R`def frequences(texte):
    compte = {}
    for c in texte.lower():
        if c.isalpha():
            compte[c] = compte.get(c, 0) + 1
    return sorted(compte.items())`,
        test: F(T("frequences('Abba !')", "[('a', 2), ('b', 2)]"), T("frequences('Le lac')", "[('a', 1), ('c', 1), ('e', 1), ('l', 2)]"), T("frequences('?!')", "[]")),
      },
      {
        id: "s4-c3", type: "exercice", title: "Exercice 4.3 · Inverser",
        prompt: "Écris `inverser(d)` : `{\"a\": 1, \"b\": 2, \"c\": 3}` → `{1: \"a\", 2: \"b\", 3: \"c\"}`.",
        starter: R`def inverser(d):
    pass
`,
        hints: ["Parcours `d.items()` et range `resultat[valeur] = cle`."],
        solution: R`def inverser(d):
    resultat = {}
    for cle, valeur in d.items():
        resultat[valeur] = cle
    return resultat`,
        test: F(T("inverser({'a': 1, 'b': 2, 'c': 3})", "{1: 'a', 2: 'b', 3: 'c'}"), T("inverser({})", "{}")),
      },
      {
        id: "s4-c4", type: "exercice", title: "Exercice 4.4 · Points communs",
        prompt: "Écris `comparer_films(films1, films2)` (deux listes) qui renvoie un tuple `(communs, seulement_premier, total_differents)` : les deux premiers sont des **listes triées**, le dernier un nombre.",
        starter: R`def comparer_films(films1, films2):
    a, b = set(films1), set(films2)
`,
        hints: ["`a & b`, `a - b`, `a | b`.", "`sorted(...)` transforme un ensemble en liste triée."],
        solution: R`def comparer_films(films1, films2):
    a, b = set(films1), set(films2)
    return (sorted(a & b), sorted(a - b), len(a | b))`,
        test: F(T("comparer_films(['Up', 'Coco', 'Matrix'], ['Coco', 'Titanic', 'Up'])", "(['Coco', 'Up'], ['Matrix'], 4)"), T("comparer_films(['A'], ['A'])", "(['A'], [], 1)")),
      },
      {
        id: "s4-c5", type: "exercice", title: "Exercice 4.5 · Bulletin",
        prompt: "Écris `bulletin(notes)` : `notes` ressemble à `{\"Awa\": [14, 16, 12], \"Moussa\": [9, 11]}`. Renvoie un tuple `(moyennes, major)` où `moyennes` est un dictionnaire `{nom: moyenne arrondie à 2}` et `major` le nom de la meilleure moyenne.",
        starter: R`def bulletin(notes):
    pass
`,
        hints: ["Construis `moyennes` dans une boucle sur `notes.items()`.", "`max(moyennes, key=moyennes.get)` donne la clé de la plus grande valeur."],
        solution: R`def bulletin(notes):
    moyennes = {}
    for nom, liste in notes.items():
        moyennes[nom] = round(sum(liste) / len(liste), 2)
    major = max(moyennes, key=moyennes.get)
    return (moyennes, major)`,
        test: F(T("bulletin({'Awa': [14, 16, 12], 'Moussa': [9, 11], 'Fatou': [17, 18, 19]})", "({'Awa': 14.0, 'Moussa': 10.0, 'Fatou': 18.0}, 'Fatou')")),
      },
      {
        id: "s4-c6", type: "exercice", title: "Exercice 4.6 · Anagrammes",
        prompt: "Écris `sont_anagrammes(a, b)` (mêmes lettres, ex. `chien` / `niche`) et `grouper_anagrammes(mots)` qui renvoie la liste des groupes (listes) d'anagrammes, dans l'ordre de première apparition.",
        starter: R`def sont_anagrammes(a, b):
    pass

def grouper_anagrammes(mots):
    groupes = {}
`,
        hints: ["Deux mots sont anagrammes si `sorted(a) == sorted(b)`.", "Clé du dictionnaire : `\"\".join(sorted(mot))`, avec `groupes.setdefault(cle, []).append(mot)`. Puis `list(groupes.values())`."],
        solution: R`def sont_anagrammes(a, b):
    return sorted(a) == sorted(b)

def grouper_anagrammes(mots):
    groupes = {}
    for mot in mots:
        groupes.setdefault("".join(sorted(mot)), []).append(mot)
    return list(groupes.values())`,
        test: F(T("sont_anagrammes('chien', 'niche')", "True"), T("sont_anagrammes('chat', 'chien')", "False"), T("grouper_anagrammes(['chien', 'rose', 'niche', 'oser', 'chat'])", "[['chien', 'niche'], ['rose', 'oser'], ['chat']]")),
      },
      {
        id: "s4-c7", type: "mini", title: "Mini-projet 4.9 · Moteur de recommandation de films",
        prompt: "Recommander des films comme une plateforme de streaming, avec des **dictionnaires** et des **ensembles**. Les notes sont un dictionnaire `utilisateur → {film: note sur 5}`.\n- `aimes(notes, utilisateur)` : l'**ensemble** des films notés 4 ou plus ;\n- `similarite(notes, a, b)` : l'indice de Jaccard entre les films aimés par `a` et par `b` (taille de l'intersection / taille de l'union), arrondi à 2 décimales, 0 si l'union est vide ;\n- `recommander(notes, utilisateur, n=3)` : pour chaque autre utilisateur, chaque film qu'il aime et que `utilisateur` **n'a pas noté** reçoit un score égal à leur similarité. Renvoie les `n` films de meilleur score (score strictement positif), triés par score décroissant puis par titre.",
        starter: R`NOTES = {
    "awa": {"Inception": 5, "Black Panther": 4, "Interstellar": 5, "Titanic": 2},
    "moussa": {"Inception": 4, "Interstellar": 4, "Matrix": 5, "Tenet": 4},
    "fatou": {"Titanic": 5, "Black Panther": 5, "Coco": 4},
    "ibou": {"Matrix": 4, "Inception": 5, "Coco": 2, "Dune": 5},
}


def aimes(notes, utilisateur):
    ...
`,
        hints: ["`{film for film, note in notes[utilisateur].items() if note >= 4}`.", "`a & b` donne l'intersection, `a | b` l'union.", "Un dictionnaire `scores = {}` et `scores[film] = scores.get(film, 0) + sim`, puis `sorted(scores, key=lambda f: (-scores[f], f))`."],
        solution: R`NOTES = {
    "awa": {"Inception": 5, "Black Panther": 4, "Interstellar": 5, "Titanic": 2},
    "moussa": {"Inception": 4, "Interstellar": 4, "Matrix": 5, "Tenet": 4},
    "fatou": {"Titanic": 5, "Black Panther": 5, "Coco": 4},
    "ibou": {"Matrix": 4, "Inception": 5, "Coco": 2, "Dune": 5},
}


def aimes(notes, utilisateur):
    return {film for film, note in notes[utilisateur].items() if note >= 4}


def similarite(notes, a, b):
    fa, fb = aimes(notes, a), aimes(notes, b)
    union = fa | fb
    if not union:
        return 0
    return round(len(fa & fb) / len(union), 2)


def recommander(notes, utilisateur, n=3):
    deja_vus = set(notes[utilisateur])
    scores = {}
    for autre in notes:
        if autre == utilisateur:
            continue
        sim = similarite(notes, utilisateur, autre)
        for film in aimes(notes, autre) - deja_vus:
            scores[film] = scores.get(film, 0) + sim
    candidats = [f for f in scores if scores[f] > 0]
    return sorted(candidats, key=lambda f: (-scores[f], f))[:n]`,
        test: F(
          T("aimes(NOTES, 'awa')", "{'Inception', 'Black Panther', 'Interstellar'}"),
          T("[similarite(NOTES, 'awa', 'moussa'), similarite(NOTES, 'awa', 'fatou'), similarite(NOTES, 'awa', 'ibou')]", "[0.4, 0.2, 0.2]"),
          T("similarite({'a': {'X': 1}, 'b': {}}, 'a', 'b')", "0"),
          T("recommander(NOTES, 'awa')", "['Matrix', 'Tenet', 'Coco']"),
          T("recommander(NOTES, 'awa', n=1)", "['Matrix']"),
          T("recommander(NOTES, 'fatou')", "['Inception', 'Interstellar']"),
        ),
      },
      {
        id: "s4-m10", type: "mini", title: "Mini-projet 4.10 · Traducteur morse",
        prompt: "Traduis du texte en morse et inversement avec un **dictionnaire** (fourni) et son **inverse** (à construire avec une compréhension) :\n- `vers_morse(texte)` : chaque caractère connu devient son code, séparé par **un espace** ; les mots sont séparés par ` / `. Les majuscules sont acceptées, les accents sont d'abord retirés avec le dictionnaire `ACCENTS` (`é` → `e`), les caractères inconnus sont ignorés ;\n- `depuis_morse(code)` : l'inverse, en minuscules ; un code inconnu devient `?` ;\n- `INVERSE` : le dictionnaire code → lettre.",
        starter: R`MORSE = {
    "a": ".-", "b": "-...", "c": "-.-.", "d": "-..", "e": ".", "f": "..-.", "g": "--.", "h": "....",
    "i": "..", "j": ".---", "k": "-.-", "l": ".-..", "m": "--", "n": "-.", "o": "---", "p": ".--.",
    "q": "--.-", "r": ".-.", "s": "...", "t": "-", "u": "..-", "v": "...-", "w": ".--", "x": "-..-",
    "y": "-.--", "z": "--..", "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-",
    "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----.",
}
ACCENTS = {"à": "a", "â": "a", "ç": "c", "é": "e", "è": "e", "ê": "e", "ë": "e", "î": "i", "ï": "i", "ô": "o", "ù": "u", "û": "u"}

INVERSE = ...
`,
        hints: ["`INVERSE = {code: lettre for lettre, code in MORSE.items()}`.", "Pour chaque mot de `texte.lower().split()` : `[MORSE[c] for c in mot if c in MORSE]` après avoir remplacé les accents (`ACCENTS.get(c, c)`).", "`depuis_morse` : `code.split(\" / \")` pour les mots, puis `.split()` pour les lettres."],
        solution: R`MORSE = {
    "a": ".-", "b": "-...", "c": "-.-.", "d": "-..", "e": ".", "f": "..-.", "g": "--.", "h": "....",
    "i": "..", "j": ".---", "k": "-.-", "l": ".-..", "m": "--", "n": "-.", "o": "---", "p": ".--.",
    "q": "--.-", "r": ".-.", "s": "...", "t": "-", "u": "..-", "v": "...-", "w": ".--", "x": "-..-",
    "y": "-.--", "z": "--..", "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-",
    "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----.",
}
ACCENTS = {"à": "a", "â": "a", "ç": "c", "é": "e", "è": "e", "ê": "e", "ë": "e", "î": "i", "ï": "i", "ô": "o", "ù": "u", "û": "u"}

INVERSE = {code: lettre for lettre, code in MORSE.items()}


def vers_morse(texte):
    mots = []
    for mot in texte.lower().split():
        codes = [MORSE[c] for c in (ACCENTS.get(c, c) for c in mot) if c in MORSE]
        if codes:
            mots.append(" ".join(codes))
    return " / ".join(mots)


def depuis_morse(code):
    return " ".join("".join(INVERSE.get(s, "?") for s in mot.split()) for mot in code.split(" / "))`,
        test: F(
          T("vers_morse('SOS')", "'... --- ...'"),
          T("vers_morse('Été 2026 !')", "'. - . / ..--- ----- ..--- -....'"),
          T("depuis_morse('.--. -.-- - .... --- -. / ..--- ----- ..--- -....')", "'python 2026'"),
          T("depuis_morse('.- ........ -...')", "'a?b'"),
          T("(len(INVERSE), INVERSE['-.-.'])", "(36, 'c')"),
          T("depuis_morse(vers_morse('Rendez-vous à Dakar'))", "'rendezvous a dakar'"),
        ),
      },
      {
        id: "s4-m11", type: "mini", title: "Mini-projet 4.11 · Le solveur d'anagrammes",
        prompt: "Un solveur pour les jeux de lettres, avec des dictionnaires et des ensembles :\n- `signature(mot)` : les lettres du mot en minuscules, triées (`\"Chien\"` → `\"cehin\"`) ;\n- `familles(mots)` : un dictionnaire `signature → liste triée des mots` qui ne garde que les familles d'**au moins 2** anagrammes (sans doublons) ;\n- `compter_lettres(mot)` : dictionnaire lettre → nombre (sans `Counter`) ;\n- `peut_former(mot, tirage)` : vrai si on peut écrire `mot` avec les lettres du `tirage` (chaque lettre utilisée au plus autant de fois qu'elle apparaît) ;\n- `meilleurs_mots(tirage, dictionnaire, n=3)` : les `n` mots formables qui rapportent le plus de points (`POINTS` du Scrabble), par points décroissants puis ordre alphabétique, sous forme de `(mot, points)`.",
        starter: R`POINTS = {**dict.fromkeys("aeilnorstu", 1), **dict.fromkeys("dgm", 2), **dict.fromkeys("bcp", 3),
          **dict.fromkeys("fhv", 4), **dict.fromkeys("jq", 8), **dict.fromkeys("kwxyz", 10)}


def signature(mot):
    ...
`,
        hints: ["`\"\".join(sorted(mot.lower()))`.", "Familles : `groupes.setdefault(signature(m), set()).add(m.lower())`, puis ne garde que celles de taille ≥ 2.", "`peut_former` : compare `besoin.get(l, 0) <= dispo.get(l, 0)` pour chaque lettre de `besoin`."],
        solution: R`POINTS = {**dict.fromkeys("aeilnorstu", 1), **dict.fromkeys("dgm", 2), **dict.fromkeys("bcp", 3),
          **dict.fromkeys("fhv", 4), **dict.fromkeys("jq", 8), **dict.fromkeys("kwxyz", 10)}


def signature(mot):
    return "".join(sorted(mot.lower()))


def familles(mots):
    groupes = {}
    for m in mots:
        groupes.setdefault(signature(m), set()).add(m.lower())
    return {sig: sorted(g) for sig, g in groupes.items() if len(g) >= 2}


def compter_lettres(mot):
    compte = {}
    for l in mot.lower():
        compte[l] = compte.get(l, 0) + 1
    return compte


def peut_former(mot, tirage):
    besoin, dispo = compter_lettres(mot), compter_lettres(tirage)
    return all(n <= dispo.get(l, 0) for l, n in besoin.items())


def meilleurs_mots(tirage, dictionnaire, n=3):
    scores = [(m, sum(POINTS.get(l, 0) for l in m)) for m in dictionnaire if peut_former(m, tirage)]
    return sorted(scores, key=lambda x: (-x[1], x[0]))[:n]`,
        test: F(
          T("signature('Chien')", "'cehin'"),
          T("familles(['chien', 'niche', 'Chine', 'rose', 'oser', 'sore', 'table', 'niche'])", "{'cehin': ['chien', 'chine', 'niche'], 'eors': ['oser', 'rose', 'sore']}"),
          T("compter_lettres('Banana')", "{'b': 1, 'a': 3, 'n': 2}"),
          T("[peut_former('note', 'tonerx'), peut_former('elle', 'eltx'), peut_former('zoo', 'oozk')]", "[True, False, True]"),
          T("meilleurs_mots('ozieuxk', ['zoo', 'ou', 'eux', 'zeux', 'kiwi', 'ouzo', 'oui'])", "[('zeux', 22), ('eux', 12), ('oui', 3)]"),
        ),
      },
    ],
  },
  /* ============================== SECTION 5 · chapitre 5 */
  {
    id: "s5", phase: 1, label: "Section 5", book: "Chapitre 5",
    title: "Les fonctions",
    goal: "Découper un programme en fonctions réutilisables, documentées et testables.",
    lesson: {
      points: [
        "`def nom(parametres):` puis `return` : une fonction = une tâche.",
        "Valeurs par défaut et arguments nommés : `def saluer(nom, langue=\"fr\")`, appel `saluer(\"Awa\", langue=\"en\")`.",
        "**Portée** : une variable créée dans une fonction est locale.",
        "**Docstrings** (`\"\"\"...\"\"\"`) et **annotations** (`def carre(x: float) -> float:`).",
        "La fonction `main()` et `if __name__ == \"__main__\": main()` : le correcteur n'exécute pas ce bloc.",
        "**Récursivité** (aperçu) : une fonction qui s'appelle elle-même, avec un cas d'arrêt.",
      ],
      example: R`def demander_entier(message, minimum, maximum):
    """Redemande tant que la saisie n'est pas un entier dans [minimum, maximum]."""
    while True:
        texte = input(message)
        if texte.lstrip("-").isdigit() and minimum <= int(texte) <= maximum:
            return int(texte)
        print(f"Entre un nombre entre {minimum} et {maximum}.")

def main():
    age = demander_entier("Ton âge : ", 0, 120)
    print(f"Dans 10 ans, tu auras {age + 10} ans.")

if __name__ == "__main__":
    main()`,
    },
    vscode: {
      todo: "Dans chapitre-05/, fais les exercices du chapitre puis assistant.py, mot_cache.py et bases.py. Crée ta première branche pour ajouter de nouvelles intentions à l'assistant, puis fusionne-la.",
      git: "git switch -c assistant-intentions\ngit add chapitre-05/assistant.py\ngit commit -m \"Ajoute de nouvelles intentions à l'assistant\"\ngit switch main\ngit merge assistant-intentions\ngit push",
    },
    challenges: [
      {
        id: "s5-c1", type: "exercice", title: "Exercice 5.1 · Outils de base",
        prompt: "Écris les fonctions `carre(x)`, `est_majeur(age)` (renvoie un booléen, majeur à 18 ans) et `celsius_vers_fahrenheit(c)`.",
        starter: R`def carre(x):
    pass
`,
        hints: ["`return age >= 18` renvoie directement un booléen."],
        solution: R`def carre(x):
    return x * x

def est_majeur(age):
    return age >= 18

def celsius_vers_fahrenheit(c):
    return c * 9 / 5 + 32`,
        test: F(T("carre(7)", "49"), T("(est_majeur(18), est_majeur(17))", "(True, False)"), T("celsius_vers_fahrenheit(100)", "212.0")),
      },
      {
        id: "s5-c2", type: "exercice", title: "Exercice 5.2 · Compter les voyelles",
        prompt: "Écris `compter_voyelles(texte)` : nombre de voyelles, majuscules comprises, **y compris les voyelles accentuées** (`é è ê à ù`…). La constante `VOYELLES` les contient déjà.",
        starter: R`VOYELLES = "aeiouyàâéèêëîïôùûü"

def compter_voyelles(texte):
    pass
`,
        hints: ["`for c in texte.lower():` puis `if c in VOYELLES:`."],
        solution: R`VOYELLES = "aeiouyàâéèêëîïôùûü"

def compter_voyelles(texte):
    return sum(1 for c in texte.lower() if c in VOYELLES)`,
        test: F(T("compter_voyelles('Élève')", "3"), T("compter_voyelles('PYTHON')", "2"), T("compter_voyelles('Où es-tu à cette heure ?')", "10"), T("compter_voyelles('')", "0")),
      },
      {
        id: "s5-c3", type: "exercice", title: "Exercice 5.3 · César, le retour",
        prompt: "Écris `cesar(message, decalage)` qui décale les lettres minuscules (`a`-`z`) de `decalage` positions. Le déchiffrement est alors `cesar(message_chiffre, -decalage)`.",
        starter: R`def cesar(message, decalage):
    pass
`,
        hints: ["Reprends l'exercice 3.6 en remplaçant 3 par `decalage`.", "`%` gère aussi les décalages négatifs en Python : `-1 % 26 == 25`."],
        solution: R`def cesar(message, decalage):
    resultat = ""
    for c in message:
        if "a" <= c <= "z":
            resultat += chr((ord(c) - ord("a") + decalage) % 26 + ord("a"))
        else:
            resultat += c
    return resultat`,
        test: F(T("cesar('abc', 1)", "'bcd'"), T("cesar('zebre', 2)", "'bgdtg'"), T("cesar(cesar('python, top !', 11), -11)", "'python, top !'")),
      },
      {
        id: "s5-c4", type: "exercice", title: "Exercice 5.4 · Saisie robuste",
        prompt: "Écris `demander_entier(message, minimum, maximum)` qui redemande avec `input(message)` tant que la saisie n'est pas un entier dans l'intervalle (affiche `Saisie invalide.` à chaque erreur), puis **renvoie** l'entier.\nLe programme principal fourni l'utilise : ne le modifie pas.",
        starter: R`def demander_entier(message, minimum, maximum):
    pass


age = demander_entier("Âge : ", 0, 120)
print(f"Âge enregistré : {age}")
`,
        hints: ["`while True:` + `try: n = int(texte)` / `except ValueError:`.", "Si `minimum <= n <= maximum`, fais `return n`."],
        solution: R`def demander_entier(message, minimum, maximum):
    while True:
        texte = input(message)
        try:
            n = int(texte)
        except ValueError:
            print("Saisie invalide.")
            continue
        if minimum <= n <= maximum:
            return n
        print("Saisie invalide.")


age = demander_entier("Âge : ", 0, 120)
print(f"Âge enregistré : {age}")`,
        test: IO({ inputs: ["abc", "150", "-3", "19"], expect: ["Saisie invalide.", "Âge enregistré : 19"] }, { inputs: ["0"], expect: ["Âge enregistré : 0"], absent: ["invalide"] }),
      },
      {
        id: "s5-c5", type: "exercice", title: "Exercice 5.5 · Statistiques",
        prompt: "Écris `statistiques(nombres)` qui renvoie `{\"min\": ..., \"max\": ..., \"moyenne\": ..., \"mediane\": ...}`. Médiane : valeur du milieu de la liste triée ; si la taille est paire, moyenne des deux valeurs du milieu.",
        starter: R`def statistiques(nombres):
    tries = sorted(nombres)
`,
        hints: ["`milieu = len(tries) // 2`.", "Si la taille est paire : `(tries[milieu - 1] + tries[milieu]) / 2`."],
        solution: R`def statistiques(nombres):
    tries = sorted(nombres)
    n = len(tries)
    milieu = n // 2
    if n % 2:
        mediane = tries[milieu]
    else:
        mediane = (tries[milieu - 1] + tries[milieu]) / 2
    return {"min": tries[0], "max": tries[-1], "moyenne": sum(tries) / n, "mediane": mediane}`,
        test: F(T("statistiques([3, 1, 2])", "{'min': 1, 'max': 3, 'moyenne': 2.0, 'mediane': 2}"), T("statistiques([4, 1, 3, 2])['mediane']", "2.5"), T("statistiques([10, 20])", "{'min': 10, 'max': 20, 'moyenne': 15.0, 'mediane': 15.0}")),
      },
      {
        id: "s5-c6", type: "exercice", title: "Exercice 5.6 · Mot de passe fort",
        prompt: "Écris `est_fort(mdp)` qui renvoie un tuple `(fort, manquants)` : `fort` vaut `True` si le mot de passe fait au moins 8 caractères et contient une majuscule, une minuscule, un chiffre et un caractère spécial ; `manquants` est la liste des critères manquants, dans cet ordre : `\"longueur\"`, `\"majuscule\"`, `\"minuscule\"`, `\"chiffre\"`, `\"special\"`.",
        starter: R`def est_fort(mdp):
    manquants = []
`,
        hints: ["`any(c.isupper() for c in mdp)` ; un caractère spécial est `not c.isalnum()`.", "`return (len(manquants) == 0, manquants)`."],
        solution: R`def est_fort(mdp):
    manquants = []
    if len(mdp) < 8:
        manquants.append("longueur")
    if not any(c.isupper() for c in mdp):
        manquants.append("majuscule")
    if not any(c.islower() for c in mdp):
        manquants.append("minuscule")
    if not any(c.isdigit() for c in mdp):
        manquants.append("chiffre")
    if not any(not c.isalnum() for c in mdp):
        manquants.append("special")
    return (len(manquants) == 0, manquants)`,
        test: F(T("est_fort('Python123!')", "(True, [])"), T("est_fort('abc')", "(False, ['longueur', 'majuscule', 'chiffre', 'special'])"), T("est_fort('MOTDEPASSE1?')", "(False, ['minuscule'])")),
      },
      {
        id: "s5-c7", type: "exercice", title: "Exercice 5.7 · Récursivité",
        prompt: "Écris **de façon récursive** `somme_chiffres(n)` (`somme_chiffres(1234)` → 10) et `fibonacci(n)` qui renvoie le n-ième terme de la suite 0, 1, 1, 2, 3, 5, 8… (`fibonacci(0)` → 0, `fibonacci(6)` → 8).",
        starter: R`def somme_chiffres(n):
    pass

def fibonacci(n):
    pass
`,
        hints: ["Cas d'arrêt : `if n < 10: return n`, sinon `n % 10 + somme_chiffres(n // 10)`.", "`fibonacci(n) = fibonacci(n - 1) + fibonacci(n - 2)` avec `if n < 2: return n`."],
        solution: R`def somme_chiffres(n):
    if n < 10:
        return n
    return n % 10 + somme_chiffres(n // 10)

def fibonacci(n):
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)`,
        test: { kind: "func", forbid: ["for ", "while "], cases: [T("somme_chiffres(1234)", "10"), T("somme_chiffres(7)", "7"), T("[fibonacci(i) for i in range(8)]", "[0, 1, 1, 2, 3, 5, 8, 13]")] },
      },
      {
        id: "s5-c8", type: "mini", title: "Mini-projet 5.9 · Assistant conversationnel à intentions",
        prompt: "Un petit assistant qui comprend l'**intention** d'une phrase, découpé en fonctions :\n- `nettoyer(phrase)` : minuscules, et la ponctuation `?!.,;:'` remplacée par des espaces ; renvoie la **liste des mots** ;\n- `detecter_intention(phrase)` : pour chaque intention du dictionnaire `INTENTIONS`, compte combien de ses mots-clés apparaissent dans la phrase ; renvoie l'intention qui en a le plus (la première du dictionnaire en cas d'égalité), ou `\"inconnu\"` si aucun mot-clé n'apparaît ;\n- `repondre(phrase, heure=\"12:00\")` : la réponse de `REPONSES` pour cette intention ; pour `\"heure\"`, renvoie `\"Il est 14:05.\"` avec l'heure reçue.",
        starter: R`INTENTIONS = {
    "salutation": {"bonjour", "salut", "coucou", "hello"},
    "heure": {"heure", "time"},
    "blague": {"blague", "drole", "rire"},
    "aide": {"aide", "aider", "help", "comment"},
    "au_revoir": {"revoir", "bye", "ciao", "quitter"},
}
REPONSES = {
    "salutation": "Salut ! Je suis PyBot. Que puis-je faire pour toi ?",
    "blague": "Pourquoi les développeurs confondent Halloween et Noël ? Parce que OCT 31 = DEC 25.",
    "aide": "Je comprends : bonjour, l'heure, une blague, au revoir.",
    "au_revoir": "À bientôt, continue à coder !",
    "inconnu": "Je n'ai pas compris. Tape « aide » pour voir ce que je sais faire.",
}


def nettoyer(phrase):
    ...
`,
        hints: ["`for signe in \"?!.,;:'\": phrase = phrase.replace(signe, \" \")` puis `phrase.lower().split()`.", "`len(mots_cles & set(mots))` compte les mots-clés présents.", "Garde le meilleur avec un `>` strict : la première intention gagne les égalités."],
        solution: R`INTENTIONS = {
    "salutation": {"bonjour", "salut", "coucou", "hello"},
    "heure": {"heure", "time"},
    "blague": {"blague", "drole", "rire"},
    "aide": {"aide", "aider", "help", "comment"},
    "au_revoir": {"revoir", "bye", "ciao", "quitter"},
}
REPONSES = {
    "salutation": "Salut ! Je suis PyBot. Que puis-je faire pour toi ?",
    "blague": "Pourquoi les développeurs confondent Halloween et Noël ? Parce que OCT 31 = DEC 25.",
    "aide": "Je comprends : bonjour, l'heure, une blague, au revoir.",
    "au_revoir": "À bientôt, continue à coder !",
    "inconnu": "Je n'ai pas compris. Tape « aide » pour voir ce que je sais faire.",
}


def nettoyer(phrase):
    for signe in "?!.,;:'":
        phrase = phrase.replace(signe, " ")
    return phrase.lower().split()


def detecter_intention(phrase):
    mots = set(nettoyer(phrase))
    meilleure, meilleur_total = "inconnu", 0
    for intention, mots_cles in INTENTIONS.items():
        total = len(mots_cles & mots)
        if total > meilleur_total:
            meilleure, meilleur_total = intention, total
    return meilleure


def repondre(phrase, heure="12:00"):
    intention = detecter_intention(phrase)
    if intention == "heure":
        return f"Il est {heure}."
    return REPONSES[intention]`,
        test: F(
          T("nettoyer(\"Salut, quelle HEURE est-il ?\")", "['salut', 'quelle', 'heure', 'est-il']"),
          T("[detecter_intention('Coucou PyBot !'), detecter_intention(\"Raconte une blague drôle, j'ai besoin de rire\"), detecter_intention('Il fait beau')]", "['salutation', 'blague', 'inconnu']"),
          T("detecter_intention('Bonjour, quelle heure est-il ?')", "'salutation'"),
          T("detecter_intention('Salut ! Tu peux me dire l heure, quelle heure exactement : time ?')", "'heure'"),
          T("repondre('Quelle heure est-il ?', heure='14:05')", "'Il est 14:05.'"),
          T("[repondre('bye bye'), repondre('xyz')]", "['À bientôt, continue à coder !', \"Je n'ai pas compris. Tape « aide » pour voir ce que je sais faire.\"]"),
        ),
      },
      {
        id: "s5-m10", type: "mini", title: "Mini-projet 5.10 · Le mot caché en 6 essais",
        prompt: "Recrée la mécanique d'un jeu de mot caché en 5 lettres et 6 essais :\n- `evaluer(proposition, secret)` : une chaîne de 5 symboles : `🟩` bonne lettre bien placée, `🟨` lettre présente ailleurs, `⬛` absente. **Attention aux doublons** : on marque d'abord les 🟩, puis chaque 🟨 « consomme » une occurrence restante de la lettre dans le secret ;\n- `est_valide(proposition, dictionnaire)` : 5 lettres, et présente dans le dictionnaire (en minuscules) ;\n- `compatibles(candidats, proposition, retour)` : les candidats qui auraient donné exactement ce `retour` : c'est le cœur d'un **solveur** automatique ;\n- `partie(secret, essais)` : renvoie la liste des retours, jusqu'à trouver le secret ou épuiser **6** essais.",
        starter: R`VERT, JAUNE, GRIS = "🟩", "🟨", "⬛"


def evaluer(proposition, secret):
    resultat = [GRIS] * 5
    restantes = {}
    ...
`,
        hints: ["Premier passage : si `proposition[i] == secret[i]`, mets `VERT` ; sinon compte la lettre du secret dans `restantes`.", "Second passage : pour chaque `i` non vert, si `restantes.get(p, 0) > 0`, mets `JAUNE` et décrémente.", "`compatibles` : `[c for c in candidats if evaluer(proposition, c) == retour]`."],
        solution: R`VERT, JAUNE, GRIS = "🟩", "🟨", "⬛"


def evaluer(proposition, secret):
    resultat = [GRIS] * 5
    restantes = {}
    for i in range(5):
        if proposition[i] == secret[i]:
            resultat[i] = VERT
        else:
            restantes[secret[i]] = restantes.get(secret[i], 0) + 1
    for i in range(5):
        p = proposition[i]
        if resultat[i] != VERT and restantes.get(p, 0) > 0:
            resultat[i] = JAUNE
            restantes[p] -= 1
    return "".join(resultat)


def est_valide(proposition, dictionnaire):
    return len(proposition) == 5 and proposition.lower() in dictionnaire


def compatibles(candidats, proposition, retour):
    return [c for c in candidats if evaluer(proposition, c) == retour]


def partie(secret, essais):
    retours = []
    for essai in essais[:6]:
        retours.append(evaluer(essai, secret))
        if essai == secret:
            break
    return retours`,
        test: F(
          T("evaluer('crane', 'cadre')", "'🟩🟨🟨⬛🟩'"),
          T("[evaluer('allee', 'liane'), evaluer('lllll', 'pelle')]", "['🟨🟨⬛⬛🟩', '⬛⬛🟩🟩⬛']"),
          T("evaluer('pomme', 'pomme')", "'🟩🟩🟩🟩🟩'"),
          T("[est_valide('Livre', {'livre', 'arbre'}), est_valide('livres', {'livres'}), est_valide('zzzzz', {'livre'})]", "[True, False, False]"),
          T("compatibles(['cadre', 'crabe', 'cidre', 'carte', 'lacet'], 'crane', '🟩🟨🟨⬛🟩')", "['cadre', 'carte']"),
          T("partie('cidre', ['arbre', 'cadre', 'cidre', 'livre'])", "['⬛⬛⬛🟩🟩', '🟩⬛🟩🟩🟩', '🟩🟩🟩🟩🟩']"),
          T("len(partie('zebre', ['aaaaa'] * 9))", "6"),
        ),
      },
      {
        id: "s5-m11", type: "mini", title: "Mini-projet 5.11 · Le convertisseur de bases",
        prompt: "Les ordinateurs comptent en binaire, les développeurs web en hexadécimal. Écris ton propre convertisseur, **sans** `bin()`, `hex()`, `oct()` ni `format()` :\n- `vers_base(n, base)` : écrit l'entier `n` (positif, négatif ou nul) en base 2 à 36 avec les chiffres `CHIFFRES` (`255`, 16 → `\"FF\"`) ; `ValueError` si la base est hors de 2 à 36 ;\n- `depuis_base(texte, base)` : l'inverse, sans `int(texte, base)` : majuscules ou minuscules acceptées, signe `-` possible ; `ValueError` pour un chiffre qui n'existe pas dans cette base ;\n- `convertir(texte, base_source, base_cible)` ;\n- `couleur_hex(r, g, b)` : `(79, 143, 214)` → `\"#4F8FD6\"` (chaque composante sur 2 chiffres).",
        starter: R`CHIFFRES = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def vers_base(n, base):
    if not 2 <= base <= 36:
        raise ValueError("La base doit être entre 2 et 36")
    ...
`,
        hints: ["Divisions successives : `n, reste = divmod(n, base)` et `chiffres = CHIFFRES[reste] + chiffres`, tant que `n > 0`.", "`depuis_base` : `valeur = valeur * base + CHIFFRES.index(c)` pour chaque caractère (vérifie que l'index est `< base`).", "`couleur_hex` : `\"#\" + \"\".join(vers_base(c, 16).rjust(2, \"0\") for c in (r, g, b))`."],
        solution: R`CHIFFRES = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def vers_base(n, base):
    if not 2 <= base <= 36:
        raise ValueError("La base doit être entre 2 et 36")
    if n == 0:
        return "0"
    signe = "-" if n < 0 else ""
    n = abs(n)
    chiffres = ""
    while n > 0:
        n, reste = divmod(n, base)
        chiffres = CHIFFRES[reste] + chiffres
    return signe + chiffres


def depuis_base(texte, base):
    if not 2 <= base <= 36:
        raise ValueError("La base doit être entre 2 et 36")
    texte = texte.strip().upper()
    signe = -1 if texte.startswith("-") else 1
    texte = texte.lstrip("-")
    if not texte:
        raise ValueError("Nombre vide")
    valeur = 0
    for c in texte:
        chiffre = CHIFFRES.find(c)
        if chiffre == -1 or chiffre >= base:
            raise ValueError(f"« {c} » n'est pas un chiffre en base {base}")
        valeur = valeur * base + chiffre
    return signe * valeur


def convertir(texte, base_source, base_cible):
    return vers_base(depuis_base(texte, base_source), base_cible)


def couleur_hex(r, g, b):
    return "#" + "".join(vers_base(c, 16).rjust(2, "0") for c in (r, g, b))`,
        test: Object.assign(F(
          T("[vers_base(255, 16), vers_base(10, 2), vers_base(0, 7), vers_base(-42, 2), vers_base(35, 36)]", "['FF', '1010', '0', '-101010', 'Z']"),
          T("[depuis_base('ff', 16), depuis_base('1010', 2), depuis_base('-Z', 36), depuis_base('777', 8)]", "[255, 10, -35, 511]"),
          RAISE("depuis_base('102', 2)", "ValueError"),
          RAISE("vers_base(5, 1)", "ValueError"),
          T("[convertir('11111111', 2, 16), convertir('2026', 10, 2), convertir('PYTHON', 36, 10)]", "['FF', '11111101010', '1570137287']"),
          T("[couleur_hex(79, 143, 214), couleur_hex(0, 10, 255)]", "['#4F8FD6', '#000AFF']"),
        ), { forbid: [" bin(", " hex(", " oct(", "(bin(", "(hex(", "(oct(", "format("] }),
      },
    ],
  },
  /* ============================== SECTION 6 · chapitre 6 */
  {
    id: "s6", phase: 1, label: "Section 6", book: "Chapitre 6",
    title: "Fichiers, erreurs et JSON",
    goal: "Garder des données, ne jamais planter, et réaliser ton premier vrai programme.",
    lesson: {
      points: [
        "`with open(\"fichier.txt\", \"w\", encoding=\"utf-8\") as f:` (`\"r\"` lecture, `\"a\"` ajout). Le `with` ferme le fichier tout seul.",
        "**Exceptions** : `try:` / `except ValueError:` / `else:` / `finally:`. Lever soi-même : `raise ValueError(\"...\")`.",
        "**JSON** : `json.dump(donnees, f, ensure_ascii=False, indent=2)` et `json.load(f)`.",
        "**CSV** : le module `csv` (`csv.writer`, `writerow`) pour les tableurs.",
        "Un fichier JSON corrompu lève `json.JSONDecodeError` : attrape-la avec `FileNotFoundError`.",
      ],
      example: R`import json

def charger(chemin):
    try:
        with open(chemin, encoding="utf-8") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return {}

donnees = charger("notes.json")
donnees.setdefault("Awa Diop", {}).setdefault("maths", []).append(15)
with open("notes.json", "w", encoding="utf-8") as f:
    json.dump(donnees, f, ensure_ascii=False, indent=2)`,
    },
    vscode: {
      todo: "Dans chapitre-06/, fais les exercices du chapitre puis le coffre-fort (coffre.py), depenses.py et quiz.py avec ses records. Ajoute les fichiers de données au .gitignore et écris chapitre-06/README.md comme dans le livre.",
      git: "echo \"chapitre-06/*.json\" >> .gitignore\necho \"chapitre-06/*.csv\" >> .gitignore\ngit add .gitignore chapitre-06\ngit commit -m \"Chapitre 6 : coffre-fort, dépenses et quiz\"\ngit push",
    },
    challenges: [
      {
        id: "s6-c1", type: "exercice", title: "Exercice 6.2 · Compteur de fichier",
        prompt: "Écris `compter(chemin)` qui renvoie un tuple `(lignes, mots, caracteres)` pour un fichier texte, ou `None` si le fichier n'existe pas (sans planter).",
        starter: R`def compter(chemin):
    pass
`,
        hints: ["Lis tout le texte avec `f.read()`.", "`len(texte.splitlines())`, `len(texte.split())`, `len(texte)`."],
        solution: R`def compter(chemin):
    try:
        with open(chemin, encoding="utf-8") as f:
            texte = f.read()
    except FileNotFoundError:
        return None
    return (len(texte.splitlines()), len(texte.split()), len(texte))`,
        test: F(T("compter('poeme.txt')", "(2, 6, 29)", "with open('poeme.txt', 'w', encoding='utf-8') as f:\n    f.write('Le python\\nest un beau langage')"), T("compter('absent_xyz.txt')", "None")),
      },
      {
        id: "s6-c2", type: "exercice", title: "Exercice 6.3 · Calculatrice robuste",
        prompt: "Écris `calculer(a, op, b)` : `a` et `b` sont des **textes** saisis par l'utilisateur. Renvoie le résultat (float), ou un message :\n- `\"Nombre invalide\"` si `a` ou `b` n'est pas un nombre\n- `\"Division par zéro\"`\n- `\"Opération inconnue\"`\nUtilise `try` / `except`.",
        starter: R`def calculer(a, op, b):
    pass
`,
        hints: ["`try: x, y = float(a), float(b)` / `except ValueError: return \"Nombre invalide\"`.", "Pour la division : `except ZeroDivisionError:` autour de `x / y`."],
        solution: R`def calculer(a, op, b):
    try:
        x, y = float(a), float(b)
    except ValueError:
        return "Nombre invalide"
    if op == "+":
        return x + y
    if op == "-":
        return x - y
    if op == "*":
        return x * y
    if op == "/":
        try:
            return x / y
        except ZeroDivisionError:
            return "Division par zéro"
    return "Opération inconnue"`,
        test: F(T("calculer('3', '+', '4.5')", "7.5"), T("calculer('10', '/', '4')", "2.5"), T("calculer('dix', '+', '2')", "'Nombre invalide'"), T("calculer('1', '/', '0')", "'Division par zéro'"), T("calculer('1', '%', '2')", "'Opération inconnue'")),
      },
      {
        id: "s6-c3", type: "exercice", title: "Exercice 6.4 · Sauvegarde du carnet",
        prompt: "Pour le carnet de contacts : écris `sauvegarder(contacts, chemin)` (JSON, accents conservés) et `charger(chemin)` qui renvoie `{}` si le fichier n'existe pas **ou est corrompu**.",
        starter: R`import json

def sauvegarder(contacts, chemin):
    pass

def charger(chemin):
    pass
`,
        hints: ["`json.dump(contacts, f, ensure_ascii=False, indent=2)`.", "`except (FileNotFoundError, json.JSONDecodeError): return {}`."],
        solution: R`import json

def sauvegarder(contacts, chemin):
    with open(chemin, "w", encoding="utf-8") as f:
        json.dump(contacts, f, ensure_ascii=False, indent=2)

def charger(chemin):
    try:
        with open(chemin, encoding="utf-8") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return {}`,
        test: F(
          T("charger('contacts_test.json')", "{'awa diop': {'nom': 'Awa Diop', 'tel': '77'}}", "sauvegarder({'awa diop': {'nom': 'Awa Diop', 'tel': '77'}}, 'contacts_test.json')"),
          T("'Awa Diop' in open('contacts_test.json', encoding='utf-8').read()", "True", "sauvegarder({'awa diop': {'nom': 'Awa Diop'}}, 'contacts_test.json')"),
          T("charger('absent_123.json')", "{}"),
          T("charger('casse.json')", "{}", "open('casse.json', 'w').write('{pas du json')"),
        ),
      },
      {
        id: "s6-c4", type: "exercice", title: "Exercice 6.5 · Export CSV",
        prompt: "Écris `exporter_csv(contacts, chemin)` qui écrit un fichier CSV avec l'en-tête `nom,tel,email` puis une ligne par contact, **triée par nom**. `contacts` a la structure du carnet (clé en minuscules → dictionnaire).",
        starter: R`import csv

def exporter_csv(contacts, chemin):
    pass
`,
        hints: ["`open(chemin, \"w\", newline=\"\", encoding=\"utf-8\")` puis `ecrivain = csv.writer(f)`.", "`for cle in sorted(contacts): c = contacts[cle]; ecrivain.writerow([c[\"nom\"], c[\"tel\"], c[\"email\"]])`."],
        solution: R`import csv

def exporter_csv(contacts, chemin):
    with open(chemin, "w", newline="", encoding="utf-8") as f:
        ecrivain = csv.writer(f)
        ecrivain.writerow(["nom", "tel", "email"])
        for cle in sorted(contacts):
            c = contacts[cle]
            ecrivain.writerow([c["nom"], c["tel"], c["email"]])`,
        test: F(T("open('c.csv', encoding='utf-8').read().splitlines()", "['nom,tel,email', 'Awa Diop,77 123,awa@ex.com', 'Moussa Ba,76,m@ex.sn']",
          "import os\nif os.path.exists('c.csv'): os.remove('c.csv')\nexporter_csv({'moussa ba': {'nom': 'Moussa Ba', 'tel': '76', 'email': 'm@ex.sn'}, 'awa diop': {'nom': 'Awa Diop', 'tel': '77 123', 'email': 'awa@ex.com'}}, 'c.csv')")),
      },
      {
        id: "s6-c5", type: "projet", title: "Projet 6.6 · Le coffre-fort de mots de passe",
        prompt: "Un coffre-fort de mots de passe en fichier JSON, protégé par un mot de passe maître. Le fichier contient `{\"sel\": …, \"empreinte\": …, \"entrees\": {site: {\"identifiant\": …, \"secret\": …}}}`.\n- `empreinte(maitre, sel)` : `hashlib.sha256((sel + maitre).encode()).hexdigest()` ;\n- `masquer(texte, maitre, sel)` et `reveler(masque, maitre, sel)` : un « ou exclusif » (XOR) de chaque octet du texte avec la clé `hashlib.sha256((maitre + sel).encode()).digest()` (répétée si besoin), encodé en hexadécimal. `reveler` fait l'inverse ;\n- `creer_coffre(chemin, maitre, sel)` : écrit un coffre vide ;\n- `ouvrir(chemin, maitre)` : renvoie le contenu, ou lève `PermissionError` si le mot de passe maître est faux ;\n- `ajouter(chemin, maitre, site, identifiant, mot_de_passe)` : enregistre l'entrée avec le mot de passe **masqué** ;\n- `lire(chemin, maitre, site)` : renvoie `(identifiant, mot_de_passe en clair)`, `KeyError` si le site est absent ;\n- `force(mdp)` : `\"faible\"`, `\"moyen\"` ou `\"fort\"` : 1 point par critère (au moins 12 caractères, une minuscule, une majuscule, un chiffre, un symbole), fort à 5 points, moyen à 3 ou 4.\n\n⚠️ Ce masquage maison sert à comprendre le principe. Pour un vrai coffre, on utilise une bibliothèque de chiffrement reconnue.",
        starter: R`import hashlib
import json


def empreinte(maitre, sel):
    return hashlib.sha256((sel + maitre).encode()).hexdigest()


def _cle(maitre, sel):
    return hashlib.sha256((maitre + sel).encode()).digest()


def masquer(texte, maitre, sel):
    cle = _cle(maitre, sel)
    octets = texte.encode("utf-8")
    ...
`,
        hints: ["XOR : `bytes(o ^ cle[i % len(cle)] for i, o in enumerate(octets)).hex()`.", "`reveler` : `bytes.fromhex(masque)`, le même XOR, puis `.decode(\"utf-8\")`.", "Dans `ajouter`, ouvre d'abord le coffre (ce qui vérifie le maître), modifie `coffre[\"entrees\"]`, puis réécris tout le fichier avec `json.dump`.", "`force` : `any(c.islower() for c in mdp)`, `any(not c.isalnum() for c in mdp)`…"],
        solution: R`import hashlib
import json


def empreinte(maitre, sel):
    return hashlib.sha256((sel + maitre).encode()).hexdigest()


def _cle(maitre, sel):
    return hashlib.sha256((maitre + sel).encode()).digest()


def _xor(octets, cle):
    return bytes(o ^ cle[i % len(cle)] for i, o in enumerate(octets))


def masquer(texte, maitre, sel):
    return _xor(texte.encode("utf-8"), _cle(maitre, sel)).hex()


def reveler(masque, maitre, sel):
    return _xor(bytes.fromhex(masque), _cle(maitre, sel)).decode("utf-8")


def _ecrire(chemin, coffre):
    with open(chemin, "w", encoding="utf-8") as f:
        json.dump(coffre, f, ensure_ascii=False, indent=2)


def creer_coffre(chemin, maitre, sel):
    _ecrire(chemin, {"sel": sel, "empreinte": empreinte(maitre, sel), "entrees": {}})


def ouvrir(chemin, maitre):
    with open(chemin, encoding="utf-8") as f:
        coffre = json.load(f)
    if empreinte(maitre, coffre["sel"]) != coffre["empreinte"]:
        raise PermissionError("Mot de passe maître incorrect")
    return coffre


def ajouter(chemin, maitre, site, identifiant, mot_de_passe):
    coffre = ouvrir(chemin, maitre)
    coffre["entrees"][site] = {"identifiant": identifiant,
                               "secret": masquer(mot_de_passe, maitre, coffre["sel"])}
    _ecrire(chemin, coffre)


def lire(chemin, maitre, site):
    coffre = ouvrir(chemin, maitre)
    entree = coffre["entrees"][site]
    return entree["identifiant"], reveler(entree["secret"], maitre, coffre["sel"])


def force(mdp):
    points = sum([
        len(mdp) >= 12,
        any(c.islower() for c in mdp),
        any(c.isupper() for c in mdp),
        any(c.isdigit() for c in mdp),
        any(not c.isalnum() for c in mdp),
    ])
    if points == 5:
        return "fort"
    if points >= 3:
        return "moyen"
    return "faible"`,
        test: (function () {
          const C = "creer_coffre('coffre.json', 'Maitre#2026', 'a1b2')";
          return F(
            T("reveler(masquer('Été 2026 !', 'k', 's'), 'k', 's')", "'Été 2026 !'"),
            T("masquer('abc', 'k', 's') != 'abc' and len(masquer('abc', 'k', 's')) == 6", "True"),
            T("ouvrir('coffre.json', 'Maitre#2026')", "{'sel': 'a1b2', 'empreinte': empreinte('Maitre#2026', 'a1b2'), 'entrees': {}}", C),
            RAISE("ouvrir('coffre.json', 'mauvais')", "PermissionError", C),
            T("lire('coffre.json', 'Maitre#2026', 'github')", "('awa-dev', 'gh_S3cret!xyz')", C + "\najouter('coffre.json', 'Maitre#2026', 'github', 'awa-dev', 'gh_S3cret!xyz')"),
            T("'gh_S3cret' in open('coffre.json', encoding='utf-8').read()", "False", C + "\najouter('coffre.json', 'Maitre#2026', 'github', 'awa-dev', 'gh_S3cret!xyz')"),
            RAISE("ajouter('coffre.json', 'faux', 'x', 'y', 'z')", "PermissionError", C),
            RAISE("lire('coffre.json', 'Maitre#2026', 'inconnu')", "KeyError", C),
            T("[force('abc'), force('Python2026'), force('Python#2026!!')]", "['faible', 'moyen', 'fort']"),
          );
        })(),
      },
      {
        id: "s6-m7", type: "mini", title: "Mini-projet 6.7 · Le journal de dépenses (CSV)",
        prompt: "Suis tes dépenses dans un fichier CSV (`date,categorie,montant,libelle`) :\n- `ajouter_depense(chemin, date, categorie, montant, libelle)` : `ValueError` si le montant est ≤ 0 ou si la date n'est pas au format `AAAA-MM-JJ` (teste avec `date.fromisoformat` dans un `try`) ; crée le fichier **avec l'en-tête** s'il n'existe pas, sinon ajoute une ligne à la fin (mode `\"a\"`) ;\n- `lire_depenses(chemin)` : liste de dictionnaires avec `montant` en `float` ; liste vide si le fichier n'existe pas ;\n- `total_par_categorie(depenses)` : dictionnaire trié par total décroissant, montants arrondis à 2 ;\n- `bilan_mensuel(depenses)` : dictionnaire `\"AAAA-MM\" → total` trié par mois ;\n- `ecrire_rapport(depenses, chemin)` : un fichier texte dont la première ligne est `Total : 123.45 €`, puis une ligne `categorie : montant €` par catégorie (ordre de `total_par_categorie`).",
        starter: R`import csv
from datetime import date
from pathlib import Path

CHAMPS = ["date", "categorie", "montant", "libelle"]


def ajouter_depense(chemin, date_texte, categorie, montant, libelle=""):
    ...
`,
        hints: ["`nouveau = not Path(chemin).exists()` puis `open(chemin, \"a\", newline=\"\", encoding=\"utf-8\")` et `csv.DictWriter(f, fieldnames=CHAMPS)` ; `writeheader()` seulement si nouveau.", "`csv.DictReader` lit chaque ligne en dictionnaire de textes : convertis `float(ligne[\"montant\"])`.", "Tri d'un dictionnaire par valeur : `dict(sorted(totaux.items(), key=lambda kv: -kv[1]))`."],
        solution: R`import csv
from datetime import date
from pathlib import Path

CHAMPS = ["date", "categorie", "montant", "libelle"]


def ajouter_depense(chemin, date_texte, categorie, montant, libelle=""):
    if montant <= 0:
        raise ValueError("Le montant doit être positif")
    try:
        date.fromisoformat(date_texte)
    except ValueError:
        raise ValueError(f"Date invalide : {date_texte}") from None
    nouveau = not Path(chemin).exists()
    with open(chemin, "a", newline="", encoding="utf-8") as f:
        ecrivain = csv.DictWriter(f, fieldnames=CHAMPS)
        if nouveau:
            ecrivain.writeheader()
        ecrivain.writerow({"date": date_texte, "categorie": categorie, "montant": montant, "libelle": libelle})


def lire_depenses(chemin):
    if not Path(chemin).exists():
        return []
    with open(chemin, newline="", encoding="utf-8") as f:
        return [{**ligne, "montant": float(ligne["montant"])} for ligne in csv.DictReader(f)]


def total_par_categorie(depenses):
    totaux = {}
    for d in depenses:
        totaux[d["categorie"]] = totaux.get(d["categorie"], 0) + d["montant"]
    return {c: round(t, 2) for c, t in sorted(totaux.items(), key=lambda kv: -kv[1])}


def bilan_mensuel(depenses):
    mois = {}
    for d in depenses:
        mois[d["date"][:7]] = round(mois.get(d["date"][:7], 0) + d["montant"], 2)
    return dict(sorted(mois.items()))


def ecrire_rapport(depenses, chemin):
    total = sum(d["montant"] for d in depenses)
    lignes = [f"Total : {total:.2f} €"]
    lignes += [f"{c} : {t:.2f} €" for c, t in total_par_categorie(depenses).items()]
    Path(chemin).write_text("\n".join(lignes) + "\n", encoding="utf-8")`,
        test: (function () {
          const S = "import os\nif os.path.exists('dep.csv'): os.remove('dep.csv')\najouter_depense('dep.csv', '2026-11-02', 'courses', 42.5, 'marché')\najouter_depense('dep.csv', '2026-11-05', 'transport', 12, 'bus')\najouter_depense('dep.csv', '2026-12-01', 'courses', 30.25, 'supérette')\najouter_depense('dep.csv', '2026-12-03', 'loisirs', 15, 'cinéma')";
          return F(
            T("open('dep.csv', encoding='utf-8').read().splitlines()[:2]", "['date,categorie,montant,libelle', '2026-11-02,courses,42.5,marché']", S),
            T("[d['montant'] for d in lire_depenses('dep.csv')]", "[42.5, 12.0, 30.25, 15.0]", S),
            T("lire_depenses('absent.csv')", "[]"),
            RAISE("ajouter_depense('x.csv', '26/11/2026', 'courses', 5)", "ValueError"),
            RAISE("ajouter_depense('x.csv', '2026-11-26', 'courses', 0)", "ValueError"),
            T("total_par_categorie(lire_depenses('dep.csv'))", "{'courses': 72.75, 'loisirs': 15.0, 'transport': 12.0}", S),
            T("bilan_mensuel(lire_depenses('dep.csv'))", "{'2026-11': 54.5, '2026-12': 45.25}", S),
            T("open('rapport.txt', encoding='utf-8').read()", "'Total : 99.75 €\\ncourses : 72.75 €\\nloisirs : 15.00 €\\ntransport : 12.00 €\\n'", S + "\necrire_rapport(lire_depenses('dep.csv'), 'rapport.txt')"),
          );
        })(),
      },
      {
        id: "s6-m8", type: "mini", title: "Mini-projet 6.8 · Le quiz JSON et ses records",
        prompt: "Un moteur de quiz dont les questions et les records sont dans des fichiers JSON :\n- `charger_quiz(chemin)` : lit une liste de questions `{\"question\", \"choix\", \"reponse\"}` et la **valide** : `ValueError(\"Question 2 : champ manquant\")` si un champ manque, `ValueError(\"Question 2 : réponse hors des choix\")` si `reponse` n'est pas un indice valide de `choix` (les questions sont numérotées à partir de 1) ;\n- `corriger(quiz, reponses)` : le nombre de bonnes réponses (`reponses` est une liste d'indices) ;\n- `enregistrer_record(chemin, nom, score)` : le fichier contient une liste `[{\"nom\", \"score\"}, …]` (vide s'il n'existe pas ou est abîmé) ; ajoute le score, trie par score décroissant (à égalité, le plus ancien reste devant), garde les **5 meilleurs**, sauvegarde, et renvoie le **rang** (1 à 5) du nouveau score, ou `None` s'il n'entre pas dans le top 5.",
        starter: R`import json
from pathlib import Path


def charger_quiz(chemin):
    with open(chemin, encoding="utf-8") as f:
        quiz = json.load(f)
    for numero, q in enumerate(quiz, start=1):
        ...
    return quiz
`,
        hints: ["`if not all(cle in q for cle in (\"question\", \"choix\", \"reponse\")): raise ValueError(f\"Question {numero} : champ manquant\")`.", "Lecture tolérante : `try: records = json.loads(Path(chemin).read_text(encoding=\"utf-8\"))` / `except (FileNotFoundError, json.JSONDecodeError): records = []`.", "Pour retrouver le nouveau score après le tri, garde une référence à son dictionnaire : `nouveau = {...}` puis `nouveau in top` et `top.index(nouveau)` (le tri `sorted` est stable)."],
        solution: R`import json
from pathlib import Path


def charger_quiz(chemin):
    with open(chemin, encoding="utf-8") as f:
        quiz = json.load(f)
    for numero, q in enumerate(quiz, start=1):
        if not all(cle in q for cle in ("question", "choix", "reponse")):
            raise ValueError(f"Question {numero} : champ manquant")
        if not (isinstance(q["reponse"], int) and 0 <= q["reponse"] < len(q["choix"])):
            raise ValueError(f"Question {numero} : réponse hors des choix")
    return quiz


def corriger(quiz, reponses):
    return sum(1 for q, r in zip(quiz, reponses) if q["reponse"] == r)


def enregistrer_record(chemin, nom, score):
    try:
        records = json.loads(Path(chemin).read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        records = []
    nouveau = {"nom": nom, "score": score}
    top = sorted(records + [nouveau], key=lambda r: -r["score"])[:5]
    Path(chemin).write_text(json.dumps(top, ensure_ascii=False, indent=2), encoding="utf-8")
    for rang, r in enumerate(top, start=1):
        if r is nouveau:
            return rang
    return None`,
        test: (function () {
          const Q = "import json\nQ = [{'question': 'Type de 3.14 ?', 'choix': ['int', 'float'], 'reponse': 1}, {'question': '7 // 2 ?', 'choix': ['3.5', '3', '4'], 'reponse': 1}, {'question': 'len([1, 2]) ?', 'choix': ['1', '2'], 'reponse': 1}]\njson.dump(Q, open('quiz.json', 'w', encoding='utf-8'))";
          const R0 = "import os\nif os.path.exists('records.json'): os.remove('records.json')\n";
          return F(
            T("len(charger_quiz('quiz.json'))", "3", Q),
            RAISE("charger_quiz('mauvais.json')", "ValueError", "import json\njson.dump([{'question': 'a', 'choix': ['x'], 'reponse': 0}, {'question': 'b', 'choix': ['x', 'y'], 'reponse': 2}], open('mauvais.json', 'w'))"),
            T("msg", "'Question 2 : champ manquant'", "import json\njson.dump([{'question': 'a', 'choix': ['x'], 'reponse': 0}, {'question': 'b', 'choix': ['x']}], open('m2.json', 'w'))\ntry:\n    charger_quiz('m2.json')\nexcept ValueError as e:\n    msg = str(e)"),
            T("corriger(charger_quiz('quiz.json'), [1, 0, 1])", "2", Q),
            T("[enregistrer_record('records.json', n, s) for n, s in [('Awa', 7), ('Moussa', 9), ('Fatou', 7), ('Ibou', 3), ('Aïda', 10), ('Seydou', 1), ('Khady', 8)]]", "[1, 1, 3, 4, 1, None, 3]", R0),
            T("[r['nom'] for r in json.load(open('records.json', encoding='utf-8'))]", "['Aïda', 'Moussa', 'Khady', 'Awa', 'Fatou']", R0 + "import json\nfor n, s in [('Awa', 7), ('Moussa', 9), ('Fatou', 7), ('Ibou', 3), ('Aïda', 10), ('Seydou', 1), ('Khady', 8)]:\n    enregistrer_record('records.json', n, s)"),
            T("enregistrer_record('abime.json', 'Awa', 5)", "1", "open('abime.json', 'w').write('{pas du json')"),
          );
        })(),
      },
    ],
  },
  /* ============================== SECTION 7 · chapitre 7 */
  {
    id: "s7", phase: 2, label: "Section 7", book: "Chapitre 7",
    title: "Écrire du Python « pythonique »",
    goal: "Écrire du code court et lisible : compréhensions, lambda, zip, *args.",
    lesson: {
      points: [
        "**Compréhension de liste** : `[x * x for x in range(10) if x % 2]`. Aussi pour les dictionnaires `{k: v for ...}` et les ensembles `{x for ...}`.",
        "**Expression génératrice** : `sum(x * x for x in nombres)`, sans créer de liste.",
        "`lambda` et le tri avancé : `sorted(produits, key=lambda p: p[\"prix\"], reverse=True)`.",
        "`map`, `filter`, `zip`, `enumerate`.",
        "Déballage avancé : `premier, *reste = liste`. `*args` et `**kwargs`.",
        "Petites syntaxes : expression conditionnelle `a if cond else b`, `any`, `all`.",
      ],
      example: R`produits = [{"nom": "stylo", "prix": 1.5, "stock": 100},
            {"nom": "sac", "prix": 25.0, "stock": 4}]
par_prix = sorted(produits, key=lambda p: p["prix"], reverse=True)
en_stock = [p["nom"] for p in produits if p["stock"] > 0]
valeur = sum(p["prix"] * p["stock"] for p in produits)

jours = ["lun", "mar", "mer"]
temperatures = [31, 34, 29]
print(dict(zip(jours, temperatures)))`,
    },
    vscode: {
      todo: "Dans chapitre-07/, fais les exercices du chapitre puis whatsapp.py sur un export de ta propre conversation, bilan_spotify.py sur tes données Spotify et markov.py nourri d'un texte du domaine public. Ne publie jamais tes données personnelles : ajoute-les au .gitignore.",
      git: "echo \"chapitre-07/donnees/\" >> .gitignore\ngit add .gitignore chapitre-07\ngit commit -m \"Chapitre 7 : WhatsApp, Spotify et Markov\"\ngit push",
    },
    challenges: [
      {
        id: "s7-c1", type: "exercice", title: "Exercice 7.1 · Compréhensions",
        prompt: "En **une ligne de compréhension** chacune :\n- `carres_impairs()` : les carrés des nombres impairs de 1 à 20\n- `mots_longs(phrase)` : les mots de plus de 4 lettres, en minuscules\n- `parite()` : le dictionnaire `{nombre: \"pair\"/\"impair\"}` pour 1 à 10\n- `voyelles_de(mot)` : l'ensemble des voyelles (`aeiouy`) présentes dans le mot",
        starter: R`def carres_impairs():
    return [...]

def mots_longs(phrase):
    return [...]

def parite():
    return {...}

def voyelles_de(mot):
    return {...}
`,
        hints: ["`[x * x for x in range(1, 21) if x % 2 == 1]`.", "`{n: \"pair\" if n % 2 == 0 else \"impair\" for n in range(1, 11)}`.", "`{c for c in mot.lower() if c in \"aeiouy\"}`."],
        solution: R`def carres_impairs():
    return [x * x for x in range(1, 21) if x % 2 == 1]

def mots_longs(phrase):
    return [m.lower() for m in phrase.split() if len(m) > 4]

def parite():
    return {n: "pair" if n % 2 == 0 else "impair" for n in range(1, 11)}

def voyelles_de(mot):
    return {c for c in mot.lower() if c in "aeiouy"}`,
        test: F(T("carres_impairs()", "[1, 9, 25, 49, 81, 121, 169, 225, 289, 361]"), T("mots_longs('Le Python est vraiment GÉNIAL')", "['python', 'vraiment', 'génial']"), T("(parite()[1], parite()[10], len(parite()))", "('impair', 'pair', 10)"), T("voyelles_de('Python')", "{'y', 'o'}")),
      },
      {
        id: "s7-c2", type: "exercice", title: "Exercice 7.2 · Aplatir",
        prompt: "Écris `aplatir(listes)` : `[[1, 2], [3, 4, 5], [6]]` → `[1, 2, 3, 4, 5, 6]`, avec **une compréhension à deux `for`**.",
        starter: R`def aplatir(listes):
    return []
`,
        hints: ["`[x for sous_liste in listes for x in sous_liste]` : les `for` s'écrivent dans le même ordre que des boucles imbriquées."],
        solution: R`def aplatir(listes):
    return [x for sous_liste in listes for x in sous_liste]`,
        test: F(T("aplatir([[1, 2], [3, 4, 5], [6]])", "[1, 2, 3, 4, 5, 6]"), T("aplatir([[], ['a']])", "['a']")),
      },
      {
        id: "s7-c3", type: "exercice", title: "Exercice 7.3 · Tri de produits",
        prompt: "Avec une liste de produits `{\"nom\", \"prix\", \"stock\"}`, écris :\n- `par_prix_decroissant(produits)` : la liste des **noms**, du plus cher au moins cher\n- `en_stock(produits)` : les noms des produits dont le stock est > 0\n- `valeur_stock(produits)` : la somme des prix × stocks",
        starter: R`def par_prix_decroissant(produits):
    pass

def en_stock(produits):
    pass

def valeur_stock(produits):
    pass
`,
        hints: ["`sorted(produits, key=lambda p: p[\"prix\"], reverse=True)`.", "`sum(p[\"prix\"] * p[\"stock\"] for p in produits)`."],
        solution: R`def par_prix_decroissant(produits):
    return [p["nom"] for p in sorted(produits, key=lambda p: p["prix"], reverse=True)]

def en_stock(produits):
    return [p["nom"] for p in produits if p["stock"] > 0]

def valeur_stock(produits):
    return sum(p["prix"] * p["stock"] for p in produits)`,
        test: F(
          ...[["par_prix_decroissant(P)", "['sac', 'cahier', 'stylo']"], ["en_stock(P)", "['stylo', 'sac']"], ["valeur_stock(P)", "250.0"]].map(([c, e]) => T(c, e, "P = [{'nom': 'stylo', 'prix': 1.5, 'stock': 100}, {'nom': 'cahier', 'prix': 3.0, 'stock': 0}, {'nom': 'sac', 'prix': 25.0, 'stock': 4}]")),
        ),
      },
      {
        id: "s7-c4", type: "exercice", title: "Exercice 7.4 · zip",
        prompt: "Écris `jour_le_plus_chaud(jours, temperatures)` qui renvoie un tuple `(jour, dictionnaire)` : le jour le plus chaud, et le dictionnaire jour → température. Utilise `zip`.",
        starter: R`def jour_le_plus_chaud(jours, temperatures):
    pass
`,
        hints: ["`d = dict(zip(jours, temperatures))`.", "`max(d, key=d.get)`."],
        solution: R`def jour_le_plus_chaud(jours, temperatures):
    d = dict(zip(jours, temperatures))
    return (max(d, key=d.get), d)`,
        test: F(T("jour_le_plus_chaud(['lun', 'mar', 'mer'], [31, 34, 29])", "('mar', {'lun': 31, 'mar': 34, 'mer': 29})")),
      },
      {
        id: "s7-c5", type: "exercice", title: "Exercice 7.5 · Fonction souple",
        prompt: "Écris `moyenne_ponderee(*couples)` où chaque couple est `(note, coefficient)`, arrondie à 2 décimales : `moyenne_ponderee((12, 2), (15, 1), (9, 3))` → `11.0`.",
        starter: R`def moyenne_ponderee(*couples):
    pass
`,
        hints: ["`couples` est un tuple de tuples.", "`sum(n * c for n, c in couples) / sum(c for _, c in couples)`."],
        solution: R`def moyenne_ponderee(*couples):
    total = sum(note * coef for note, coef in couples)
    coefs = sum(coef for _, coef in couples)
    return round(total / coefs, 2)`,
        test: F(T("moyenne_ponderee((12, 2), (15, 1), (9, 3))", "11.0"), T("moyenne_ponderee((16, 1))", "16.0"), T("moyenne_ponderee((10, 1), (13, 2))", "12.0")),
      },
      {
        id: "s7-c6", type: "mini", title: "Mini-projet 7.9 · Analyseur de conversations WhatsApp",
        prompt: "Une conversation WhatsApp exportée ressemble à ceci :\n`12/03/2026, 21:15 - Awa: Salut tout le monde`\nÉcris, en Python « pythonique » (compréhensions, `Counter`, déballage) :\n- `lire_message(ligne)` : renvoie `{\"date\": \"12/03/2026\", \"heure\": \"21:15\", \"auteur\": \"Awa\", \"texte\": \"Salut tout le monde\"}`, ou `None` si la ligne ne commence pas par une date au format `JJ/MM/AAAA, HH:MM - ` ou si c'est un message système (pas de `: ` après le tiret) ;\n- `lire_conversation(lignes)` : la liste des messages ; une ligne qui n'est pas un message et qui suit un message est la **suite** de son texte (ajoutée après un saut de ligne) ;\n- `analyser(messages)` : `{\"messages\": n, \"par_auteur\": [(auteur, nombre), …] du plus bavard au moins bavard, \"heure_de_pointe\": heure (entier) la plus active, \"mots\": les 3 mots de plus de 3 lettres les plus fréquents (en minuscules)}`.",
        starter: R`from collections import Counter


def lire_message(ligne):
    if len(ligne) < 20 or ligne[2] != "/" or ligne[5] != "/" or ligne[10:12] != ", " or ligne[17:20] != " - ":
        return None
    ...
`,
        hints: ["`date, reste = ligne[:10], ligne[12:]` puis `heure = reste[:5]` et `corps = reste[8:]`.", "`if \": \" not in corps: return None` puis `auteur, texte = corps.split(\": \", 1)`.", "`Counter(m[\"auteur\"] for m in messages).most_common()` et `Counter(int(m[\"heure\"][:2]) for m in messages).most_common(1)[0][0]`.", "Pour les mots, une compréhension : `[mot for m in messages for mot in m[\"texte\"].lower().split() if len(mot) > 3]`."],
        solution: R`from collections import Counter


def lire_message(ligne):
    if len(ligne) < 20 or ligne[2] != "/" or ligne[5] != "/" or ligne[10:12] != ", " or ligne[17:20] != " - ":
        return None
    corps = ligne[20:]
    if ": " not in corps:
        return None
    auteur, texte = corps.split(": ", 1)
    return {"date": ligne[:10], "heure": ligne[12:17], "auteur": auteur, "texte": texte}


def lire_conversation(lignes):
    messages = []
    for ligne in lignes:
        message = lire_message(ligne)
        if message:
            messages.append(message)
        elif messages and ligne[:20].count("/") < 2:
            messages[-1]["texte"] += "\n" + ligne
    return messages


def analyser(messages):
    mots = [mot for m in messages for mot in m["texte"].lower().split() if len(mot) > 3]
    return {
        "messages": len(messages),
        "par_auteur": Counter(m["auteur"] for m in messages).most_common(),
        "heure_de_pointe": Counter(int(m["heure"][:2]) for m in messages).most_common(1)[0][0],
        "mots": [mot for mot, _ in Counter(mots).most_common(3)],
    }`,
        test: (function () {
          const L = "L = ['12/03/2026, 21:15 - Awa: Salut tout le monde', '12/03/2026, 21:16 - Moussa: Salut Awa ! On révise python ce soir ?', '12/03/2026, 21:16 - Awa: Oui, python et les tests', 'on commence à 22h', '12/03/2026, 21:20 - Fatou a rejoint le groupe', '13/03/2026, 08:02 - Fatou: Bonjour ! python ce matin', '13/03/2026, 21:45 - Awa: Bravo pour les tests']";
          return F(
            T("lire_message('12/03/2026, 21:15 - Awa: Salut : ça va ?')", "{'date': '12/03/2026', 'heure': '21:15', 'auteur': 'Awa', 'texte': 'Salut : ça va ?'}"),
            T("[lire_message('12/03/2026, 21:20 - Fatou a rejoint le groupe'), lire_message('on commence à 22h')]", "[None, None]"),
            T("[m['texte'] for m in lire_conversation(L)]", "['Salut tout le monde', 'Salut Awa ! On révise python ce soir ?', 'Oui, python et les tests\\non commence à 22h', 'Bonjour ! python ce matin', 'Bravo pour les tests']", L),
            T("analyser(lire_conversation(L))", "{'messages': 5, 'par_auteur': [('Awa', 3), ('Moussa', 1), ('Fatou', 1)], 'heure_de_pointe': 21, 'mots': ['python', 'salut', 'tests']}", L),
          );
        })(),
      },
      {
        id: "s7-m10", type: "mini", title: "Mini-projet 7.10 · Ton bilan Spotify",
        prompt: "Spotify permet de télécharger son historique d'écoute en JSON : une liste d'écoutes `{\"endTime\": \"2026-03-12 21:15\", \"artistName\": …, \"trackName\": …, \"msPlayed\": …}`. Écris `bilan(ecoutes, min_ms=30000)` qui renvoie, à la manière d'un « bilan de l'année » :\n- `\"minutes\"` : le temps total d'écoute en minutes (entier, arrondi) ;\n- `\"top_artistes\"` : les 3 artistes les plus écoutés **en temps**, `[(artiste, minutes arrondies), …]` ;\n- `\"top_titres\"` : les 3 titres les plus joués **en nombre d'écoutes**, en ne comptant que les écoutes d'au moins `min_ms` millisecondes, `[(\"Titre — Artiste\", nombre), …]` ;\n- `\"heure_preferee\"` : l'heure (entier) où tu écoutes le plus de minutes ;\n- `\"jours\"` : le nombre de jours différents avec au moins une écoute.\nUtilise des compréhensions, `Counter` et `defaultdict`.",
        starter: R`from collections import Counter, defaultdict


def bilan(ecoutes, min_ms=30000):
    temps_artiste = defaultdict(int)
    ...
`,
        hints: ["`temps_artiste[e[\"artistName\"]] += e[\"msPlayed\"]`, puis `sorted(temps_artiste.items(), key=lambda kv: -kv[1])[:3]` (ou `Counter(temps_artiste).most_common(3)`).", "Titres : `Counter(f\"{e['trackName']} — {e['artistName']}\" for e in ecoutes if e[\"msPlayed\"] >= min_ms).most_common(3)`.", "Heure : `int(e[\"endTime\"][11:13])` ; jours : `len({e[\"endTime\"][:10] for e in ecoutes})`."],
        solution: R`from collections import Counter, defaultdict


def bilan(ecoutes, min_ms=30000):
    temps_artiste = defaultdict(int)
    temps_heure = defaultdict(int)
    for e in ecoutes:
        temps_artiste[e["artistName"]] += e["msPlayed"]
        temps_heure[int(e["endTime"][11:13])] += e["msPlayed"]
    titres = Counter(f"{e['trackName']} — {e['artistName']}" for e in ecoutes if e["msPlayed"] >= min_ms)
    return {
        "minutes": round(sum(e["msPlayed"] for e in ecoutes) / 60000),
        "top_artistes": [(a, round(ms / 60000)) for a, ms in Counter(temps_artiste).most_common(3)],
        "top_titres": titres.most_common(3),
        "heure_preferee": max(temps_heure, key=temps_heure.get),
        "jours": len({e["endTime"][:10] for e in ecoutes}),
    }`,
        test: (function () {
          const E = "E = [{'endTime': '2026-03-12 21:15', 'artistName': 'Wizkid', 'trackName': 'Essence', 'msPlayed': 248000}, {'endTime': '2026-03-12 21:19', 'artistName': 'Wizkid', 'trackName': 'Essence', 'msPlayed': 248000}, {'endTime': '2026-03-12 21:25', 'artistName': 'Aya Nakamura', 'trackName': 'Djadja', 'msPlayed': 170000}, {'endTime': '2026-03-13 08:02', 'artistName': 'Youssou Ndour', 'trackName': '7 Seconds', 'msPlayed': 306000}, {'endTime': '2026-03-13 08:05', 'artistName': 'Aya Nakamura', 'trackName': 'Djadja', 'msPlayed': 12000}, {'endTime': '2026-03-14 22:40', 'artistName': 'Burna Boy', 'trackName': 'Last Last', 'msPlayed': 172000}, {'endTime': '2026-03-14 22:43', 'artistName': 'Wizkid', 'trackName': 'Ojuelegba', 'msPlayed': 200000}]";
          return F(
            T("bilan(E)['minutes']", "23", E),
            T("bilan(E)['top_artistes']", "[('Wizkid', 12), ('Youssou Ndour', 5), ('Aya Nakamura', 3)]", E),
            T("bilan(E)['top_titres']", "[('Essence — Wizkid', 2), ('Djadja — Aya Nakamura', 1), ('7 Seconds — Youssou Ndour', 1)]", E),
            T("(bilan(E)['heure_preferee'], bilan(E)['jours'])", "(21, 3)", E),
          );
        })(),
      },
      {
        id: "s7-m11", type: "mini", title: "Mini-projet 7.11 · Générateur de texte par chaînes de Markov",
        prompt: "Avant les grands modèles de langage, on générait du texte avec des **chaînes de Markov** : on apprend quels mots suivent chaque groupe de mots, puis on tire au hasard le suivant.\n- `construire_modele(texte, ordre=1)` : découpe le texte en mots (`split()`), et associe à chaque tuple de `ordre` mots consécutifs la **liste** des mots qui le suivent (avec répétitions) ;\n- `generer(modele, debut, longueur, choisir=random.choice)` : part du tuple `debut`, ajoute à chaque étape `choisir(suivants)` du tuple formé par les `ordre` derniers mots, jusqu'à `longueur` mots au total ou jusqu'à un tuple sans suite ; renvoie le texte (mots séparés par des espaces). Le paramètre `choisir` permet de tester sans hasard ;\n- `mot_le_plus_probable(modele, etat)` : le suivant le plus fréquent (le premier rencontré en cas d'égalité), ou `None`.",
        starter: R`import random
from collections import Counter, defaultdict


def construire_modele(texte, ordre=1):
    mots = texte.split()
    modele = defaultdict(list)
    ...
    return dict(modele)
`,
        hints: ["`for i in range(len(mots) - ordre): modele[tuple(mots[i:i + ordre])].append(mots[i + ordre])`.", "Dans `generer` : `mots = list(debut)`, puis `etat = tuple(mots[-ordre:])` avec `ordre = len(debut)`.", "`Counter(modele[etat]).most_common(1)[0][0]`."],
        solution: R`import random
from collections import Counter, defaultdict


def construire_modele(texte, ordre=1):
    mots = texte.split()
    modele = defaultdict(list)
    for i in range(len(mots) - ordre):
        modele[tuple(mots[i:i + ordre])].append(mots[i + ordre])
    return dict(modele)


def generer(modele, debut, longueur, choisir=random.choice):
    ordre = len(debut)
    mots = list(debut)
    while len(mots) < longueur:
        suivants = modele.get(tuple(mots[-ordre:]))
        if not suivants:
            break
        mots.append(choisir(suivants))
    return " ".join(mots)


def mot_le_plus_probable(modele, etat):
    suivants = modele.get(etat)
    if not suivants:
        return None
    return Counter(suivants).most_common(1)[0][0]`,
        test: (function () {
          const TX = "TX = 'le chat dort sur le canapé et le chat mange puis le chien dort sur le tapis'";
          return F(
            T("construire_modele(TX)[('le',)]", "['chat', 'canapé', 'chat', 'chien', 'tapis']", TX),
            T("construire_modele(TX, ordre=2)[('dort', 'sur')]", "['le', 'le']", TX),
            T("generer(construire_modele(TX), ('le',), 6, choisir=lambda l: l[0])", "'le chat dort sur le chat'", TX),
            T("generer(construire_modele(TX), ('le',), 50, choisir=lambda l: l[-1])", "'le tapis'", TX),
            T("generer(construire_modele(TX, 2), ('le', 'chat'), 5, choisir=lambda l: l[-1])", "'le chat mange puis le'", TX),
            T("[mot_le_plus_probable(construire_modele(TX), ('le',)), mot_le_plus_probable(construire_modele(TX), ('xyz',))]", "['chat', None]", TX),
            T("all(m in TX.split() for m in generer(construire_modele(TX), ('le',), 30).split())", "True", TX),
          );
        })(),
      },
    ],
  },
  /* ============================== SECTION 8 · chapitre 8 */
  {
    id: "s8", phase: 2, label: "Section 8", book: "Chapitre 8",
    title: "Modules, environnements virtuels et code propre",
    goal: "Organiser ton code en modules, isoler tes dépendances et suivre la PEP 8.",
    lesson: {
      points: [
        "Un **module** est un fichier `.py` : `from outils import est_premier`. Un **package** est un dossier avec `__init__.py`.",
        "La bibliothèque standard est énorme ; **PyPI** contient tout le reste (`pip install rich`).",
        "**venv** : `python -m venv .venv`, puis activation, puis `pip install` et `pip freeze > requirements.txt`.",
        "**PEP 8** : `snake_case` pour les fonctions et variables, `PascalCase` pour les classes, `MAJUSCULES` pour les constantes, 4 espaces, des espaces autour des opérateurs. `ruff check` et `ruff format` le vérifient.",
        "Structure type d'un projet : `README.md`, `requirements.txt`, `main.py`, un package, `tests/`.",
      ],
      example: R`# notes/calculs.py
"""Fonctions de calcul du gestionnaire de notes."""

SEUIL_REUSSITE = 10


def moyenne(notes: list[float]) -> float | None:
    """Renvoie la moyenne de la liste, ou None si elle est vide."""
    return sum(notes) / len(notes) if notes else None


# main.py
# from notes.calculs import moyenne`,
    },
    vscode: {
      todo: "Fais les exercices du chapitre (package, venv avec rich, ruff), puis transforme l'analyseur WhatsApp en package chapitre-08/analyseur/ avec son tableau de bord, et écris squelette.py qui crée un nouveau projet en une commande.",
      git: "python -m venv .venv\npip install rich ruff\npip freeze > requirements.txt\necho \".venv/\" >> .gitignore\ngit add .\ngit commit -m \"Chapitre 8 : package analyseur et générateur de squelette\"\ngit push",
    },
    challenges: [
      {
        id: "s8-c1", type: "exercice", title: "Exercice 8.1 · Ma boîte à outils (maths.py)",
        prompt: "Écris le module `maths.py` de ta boîte à outils : `est_premier(n)`, `factorielle(n)` et `moyenne(nombres)` (`None` si la liste est vide). **Chaque fonction doit avoir une docstring.** Le code de démonstration va dans `if __name__ == \"__main__\":`.",
        starter: R`"""Outils mathématiques."""


def est_premier(n):
    pass


if __name__ == "__main__":
    print(est_premier(7))
`,
        hints: ["Une docstring est une chaîne `\"\"\"...\"\"\"` juste sous la ligne `def`.", "Le correcteur vérifie `fonction.__doc__`."],
        solution: R`"""Outils mathématiques."""


def est_premier(n):
    """Renvoie True si n est un nombre premier."""
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True


def factorielle(n):
    """Renvoie n! (1 × 2 × ... × n)."""
    resultat = 1
    for i in range(2, n + 1):
        resultat *= i
    return resultat


def moyenne(nombres):
    """Renvoie la moyenne de la liste, ou None si elle est vide."""
    return sum(nombres) / len(nombres) if nombres else None


if __name__ == "__main__":
    print(est_premier(7), factorielle(5), moyenne([12, 15]))`,
        test: F(T("(est_premier(13), est_premier(15), factorielle(6), moyenne([10, 15]), moyenne([]))", "(True, False, 720, 12.5, None)"), T("all(f.__doc__ for f in (est_premier, factorielle, moyenne))", "True")),
      },
      {
        id: "s8-c2", type: "exercice", title: "Exercice 8.3 · Chasse aux fautes de style",
        prompt: "Ce code fonctionne mais ne respecte pas la PEP 8. Renomme selon les conventions : la constante `TauxTVA` → `TAUX_TVA`, la fonction `CalculerPrixTTC` → `calculer_prix_ttc`, son paramètre `PrixHT` → `prix_ht`, la classe `article_panier` → `ArticlePanier`. Corrige aussi les espaces (`ruff format` le ferait pour toi).",
        starter: R`TauxTVA=0.2
def CalculerPrixTTC(PrixHT):
  return round(PrixHT*(1+TauxTVA),2)
class article_panier:
  def __init__(self,nom,prix):
    self.nom=nom
    self.prix=prix
  def prix_ttc(self):
    return CalculerPrixTTC(self.prix)
`,
        hints: ["Une classe : `class ArticlePanier:`. Une fonction : `def calculer_prix_ttc(prix_ht):`.", "N'oublie pas de mettre à jour l'appel dans `prix_ttc`."],
        solution: R`TAUX_TVA = 0.2


def calculer_prix_ttc(prix_ht):
    return round(prix_ht * (1 + TAUX_TVA), 2)


class ArticlePanier:
    def __init__(self, nom, prix):
        self.nom = nom
        self.prix = prix

    def prix_ttc(self):
        return calculer_prix_ttc(self.prix)`,
        test: { kind: "func", forbid: ["TauxTVA", "CalculerPrixTTC", "PrixHT", "article_panier"], cases: [T("(TAUX_TVA, calculer_prix_ttc(10))", "(0.2, 12.0)"), T("ArticlePanier('stylo', 2.5).prix_ttc()", "3.0")] },
      },
      {
        id: "s8-c3", type: "mini", title: "Mini-projet 8.8 · L'analyseur en package et son tableau de bord",
        prompt: "Tu transformes l'analyseur WhatsApp en vrai package (`analyseur/lecture.py`, `analyseur/stats.py`, `analyseur/affichage.py`) avec un tableau de bord dans le terminal (avec `rich` dans VS Code). Ici, écris le module `affichage.py`, **avec une docstring de module, une docstring par fonction et des annotations de type** :\n- `barre(valeur: int, maximum: int, largeur: int = 20) -> str` : `round(largeur * valeur / maximum)` caractères `█` complétés par des `·` jusqu'à `largeur` (tout en `·` si `maximum` vaut 0) ;\n- `tableau_de_bord(par_auteur: list[tuple[str, int]], largeur: int = 20) -> str` : une ligne par auteur, au format `f\"{auteur:<10} {barre} {nombre:>4}\"`, la plus grande valeur servant de maximum ; une ligne de titre `\"Messages par auteur\"` en premier. Liste vide → seulement le titre.\n- Une constante `TITRE = \"Messages par auteur\"` en majuscules.",
        starter: R`"""Affichage du tableau de bord de l'analyseur de conversations."""

TITRE = "Messages par auteur"


def barre(valeur, maximum, largeur=20):
    ...
`,
        hints: ["Annotations : `def barre(valeur: int, maximum: int, largeur: int = 20) -> str:`.", "Une docstring est une chaîne entre triples guillemets placée juste sous le `def`.", "`maxi = max((n for _, n in par_auteur), default=0)`."],
        solution: R`"""Affichage du tableau de bord de l'analyseur de conversations."""

TITRE = "Messages par auteur"


def barre(valeur: int, maximum: int, largeur: int = 20) -> str:
    """Renvoie une barre de progression textuelle de largeur caractères."""
    pleins = round(largeur * valeur / maximum) if maximum else 0
    return "█" * pleins + "·" * (largeur - pleins)


def tableau_de_bord(par_auteur: list[tuple[str, int]], largeur: int = 20) -> str:
    """Construit le tableau « Messages par auteur », une ligne par auteur."""
    maxi = max((n for _, n in par_auteur), default=0)
    lignes = [TITRE]
    for auteur, nombre in par_auteur:
        lignes.append(f"{auteur:<10} {barre(nombre, maxi, largeur)} {nombre:>4}")
    return "\n".join(lignes)`,
        test: F(
          T("[barre(5, 10, 10), barre(10, 10, 4), barre(0, 0, 3)]", "['█████·····', '████', '···']"),
          T("tableau_de_bord([('Awa', 30), ('Moussa', 15)], largeur=10)", "'Messages par auteur\\nAwa        ██████████   30\\nMoussa     █████·····   15'"),
          T("tableau_de_bord([])", "'Messages par auteur'"),
          T("bool(__doc__) and bool(barre.__doc__) and bool(tableau_de_bord.__doc__)", "True"),
          T("(barre.__annotations__.get('return'), tableau_de_bord.__annotations__.get('return'), barre.__annotations__.get('valeur'))", "(str, str, int)"),
          T("TITRE", "'Messages par auteur'"),
        ),
      },
      {
        id: "s8-m9", type: "mini", title: "Mini-projet 8.9 · Le générateur de squelette de projet",
        prompt: "Les pros démarrent un projet avec une structure propre en une commande. Écris-la :\n- `valider_nom(nom)` : un nom de package valide est en `snake_case` : une lettre minuscule, puis des minuscules, chiffres ou `_` (utilise `str.isidentifier()` et `str.islower()`) ; sinon `ValueError` ;\n- `creer_projet(parent, nom, description=\"\")` : crée dans `parent/nom/` : `README.md` (`# nom` puis la description), `.gitignore` (lignes `.venv/`, `__pycache__/`, `*.pyc`), `requirements.txt` (vide), `pyproject.toml` (avec `name = \"nom\"` et `version = \"0.1.0\"`), `nom/__init__.py` (une docstring avec la description et `__version__ = \"0.1.0\"`) et `tests/test_nom.py` (un test qui importe le package). `FileExistsError` si le dossier existe déjà. Renvoie la **liste triée** des chemins créés, relatifs au dossier du projet, avec des `/`.",
        starter: R`from pathlib import Path


def valider_nom(nom):
    ...
`,
        hints: ["`if not (nom.isidentifier() and nom.islower() and nom[0].isalpha()): raise ValueError(...)`.", "Prépare un dictionnaire `chemin relatif → contenu`, puis pour chaque entrée : `fichier.parent.mkdir(parents=True, exist_ok=True)` et `fichier.write_text(contenu, encoding=\"utf-8\")`.", "Chemins relatifs : `sorted(p.relative_to(racine).as_posix() for p in racine.rglob(\"*\") if p.is_file())`."],
        solution: R`from pathlib import Path


def valider_nom(nom):
    if not (nom.isidentifier() and nom.islower() and nom[0].isalpha()):
        raise ValueError(f"Nom de package invalide : {nom!r} (exemple : mon_projet)")
    return nom


def creer_projet(parent, nom, description=""):
    valider_nom(nom)
    racine = Path(parent) / nom
    if racine.exists():
        raise FileExistsError(f"{racine} existe déjà")
    fichiers = {
        "README.md": f"# {nom}\n\n{description}\n",
        ".gitignore": ".venv/\n__pycache__/\n*.pyc\n",
        "requirements.txt": "",
        "pyproject.toml": f'[project]\nname = "{nom}"\nversion = "0.1.0"\ndescription = "{description}"\n',
        f"{nom}/__init__.py": f'"""{description}"""\n\n__version__ = "0.1.0"\n',
        f"tests/test_{nom}.py": f"import {nom}\n\n\ndef test_version():\n    assert {nom}.__version__ == \"0.1.0\"\n",
    }
    for relatif, contenu in fichiers.items():
        fichier = racine / relatif
        fichier.parent.mkdir(parents=True, exist_ok=True)
        fichier.write_text(contenu, encoding="utf-8")
    return sorted(p.relative_to(racine).as_posix() for p in racine.rglob("*") if p.is_file())`,
        test: (function () {
          const S = "import shutil\nshutil.rmtree('ateliers', ignore_errors=True)\nfichiers = creer_projet('ateliers', 'meteo_cli', 'Météo dans le terminal')";
          return F(
            T("valider_nom('mon_projet2')", "'mon_projet2'"),
            RAISE("valider_nom('Mon-Projet')", "ValueError"),
            RAISE("valider_nom('2cool')", "ValueError"),
            T("fichiers", "['.gitignore', 'README.md', 'meteo_cli/__init__.py', 'pyproject.toml', 'requirements.txt', 'tests/test_meteo_cli.py']", S),
            T("open('ateliers/meteo_cli/README.md', encoding='utf-8').read().splitlines()[0]", "'# meteo_cli'", S),
            T("('.venv/' in open('ateliers/meteo_cli/.gitignore').read(), 'name = \"meteo_cli\"' in open('ateliers/meteo_cli/pyproject.toml').read())", "(True, True)", S),
            T("(m.__version__, m.__doc__)", "('0.1.0', 'Météo dans le terminal')", S + "\nimport sys\nsys.path.insert(0, 'ateliers/meteo_cli')\nimport importlib\nimport meteo_cli as m\nm = importlib.reload(m)"),
            RAISE("creer_projet('ateliers', 'meteo_cli')", "FileExistsError", S),
          );
        })(),
      },
    ],
  },
  /* ============================== SECTION 9 · chapitre 9 */
  {
    id: "s9", phase: 2, label: "Section 9", book: "Chapitre 9",
    title: "Tester et déboguer comme un pro",
    goal: "Écrire des tests, trouver les bugs et travailler en TDD.",
    lesson: {
      points: [
        "Un test **pytest** : une fonction `test_...` avec des `assert`. On lance `pytest`.",
        "Que tester ? Le cas normal, les **cas limites** (liste vide, zéro…) et les **erreurs** (`with pytest.raises(ValueError):`).",
        "Tests paramétrés : `@pytest.mark.parametrize(\"n, attendu\", [(1, \"I\"), (4, \"IV\")])`. Fixtures : `tmp_path` pour un dossier temporaire.",
        "**TDD** : écrire le test d'abord (rouge), puis le code minimal (vert), puis nettoyer.",
        "Le **débogueur** de VS Code : point d'arrêt (clic à gauche d'une ligne), F5, puis pas à pas.",
        "`logging` plutôt que `print` pour les messages de diagnostic.",
      ],
      example: R`# test_romains.py
import pytest
from romains import vers_romain

@pytest.mark.parametrize("n, attendu", [(1, "I"), (4, "IV"), (1994, "MCMXCIV")])
def test_vers_romain(n, attendu):
    assert vers_romain(n) == attendu

def test_hors_limites():
    with pytest.raises(ValueError):
        vers_romain(0)`,
    },
    vscode: {
      todo: "Écris les tests des exercices du chapitre, puis luhn.py et romains.py en TDD strict (test d'abord, rouge, vert, refactorisation). Ajoute l'intégration continue avec .github/workflows/tests.yml (voir l'encadré Git du livre).",
      git: "mkdir -p .github/workflows\n# crée tests.yml comme dans le livre\ngit add .github chapitre-09\ngit commit -m \"Chapitre 9 : TDD, Luhn, IBAN et chiffres romains\"\ngit push   # regarde la coche verte sur GitHub",
    },
    challenges: [
      {
        id: "s9-c1", type: "exercice", title: "Exercice 9.3 · Chasse au bug",
        prompt: "Cette fonction devrait renvoyer le **deuxième plus grand** nombre d'une liste, mais elle a un bug (essaie `deuxieme_plus_grand([5, 1, 3])`). Trouve-le et corrige-le. Les doublons comptent : `[7, 7, 2]` → 7.",
        starter: R`def deuxieme_plus_grand(nombres):
    premier = second = nombres[0]
    for n in nombres:
        if n > premier:
            second = premier
            premier = n
    return second
`,
        hints: ["Avec `[5, 1, 3]`, `premier` vaut 5 dès le départ : `second` n'est jamais mis à jour par 3.", "Ajoute un `elif n > second:` et initialise `second` à `float(\"-inf\")`. Attention à ne pas compter deux fois le premier élément."],
        solution: R`def deuxieme_plus_grand(nombres):
    premier = second = float("-inf")
    for n in nombres:
        if n > premier:
            second = premier
            premier = n
        elif n > second:
            second = n
    return second`,
        test: F(T("deuxieme_plus_grand([5, 1, 3])", "3"), T("deuxieme_plus_grand([1, 2, 3, 4])", "3"), T("deuxieme_plus_grand([7, 7, 2])", "7"), T("deuxieme_plus_grand([-5, -1, -9])", "-5")),
      },
      {
        id: "s9-c2", type: "exercice", title: "Exercice 9.1 · Tester ta boîte à outils",
        prompt: "C'est toi qui écris les tests ! Écris `test_est_palindrome(est_palindrome)` avec au moins 3 `assert` (cas normal, cas limite, piège). Le correcteur la lance sur une **bonne** fonction (tes tests doivent passer) et sur trois **fausses** : une qui oublie les majuscules, une qui oublie les espaces, une qui renvoie toujours `True`. Tes tests doivent les attraper.",
        starter: R`def test_est_palindrome(est_palindrome):
    assert est_palindrome("radar") is True
`,
        hints: ["Teste un mot qui n'est **pas** un palindrome.", "Teste `\"Kayak\"` (majuscule) et une phrase avec des espaces comme `\"Esope reste ici et se repose\"`."],
        solution: R`def test_est_palindrome(est_palindrome):
    assert est_palindrome("radar") is True
    assert est_palindrome("python") is False
    assert est_palindrome("Kayak") is True
    assert est_palindrome("Esope reste ici et se repose") is True`,
        test: F(
          ...[["_bon", "True"], ["_sans_casse", "False"], ["_sans_espaces", "False"], ["_toujours", "False"]].map(([f, e]) => T(`_passe(test_est_palindrome, ${f})`, e,
            "def _bon(t):\n    p = t.replace(' ', '').lower()\n    return p == p[::-1]\ndef _sans_casse(t):\n    p = t.replace(' ', '')\n    return p == p[::-1]\ndef _sans_espaces(t):\n    p = t.lower()\n    return p == p[::-1]\ndef _toujours(t): return True\ndef _passe(test, f):\n    try:\n        test(f)\n        return True\n    except AssertionError:\n        return False")),
        ),
      },
      {
        id: "s9-c3", type: "mini", title: "Mini-projet 9.9 · Validateur de carte bancaire et d'IBAN en TDD",
        prompt: "Écris les validateurs (dans VS Code, écris **d'abord** les tests pytest, puis le code) :\n- `luhn_valide(numero)` : l'algorithme de Luhn. Les espaces sont ignorés ; tout autre caractère non numérique, ou moins de 12 chiffres → `False`. En partant de la droite, on double un chiffre sur deux (le 2ᵉ, le 4ᵉ…) en retirant 9 si le résultat dépasse 9 ; le numéro est valide si la somme est un multiple de 10 ;\n- `type_carte(numero)` : `\"Visa\"` (commence par 4), `\"Mastercard\"` (51 à 55), `\"American Express\"` (34 ou 37), sinon `\"Inconnue\"` ;\n- `iban_valide(iban)` : espaces ignorés, majuscules ; au moins 15 caractères ; on déplace les 4 premiers caractères à la fin, on remplace chaque lettre par un nombre (A = 10 … Z = 35) ; l'IBAN est valide si ce grand nombre modulo 97 vaut 1.",
        starter: R`def luhn_valide(numero):
    chiffres = numero.replace(" ", "")
    if not chiffres.isdigit() or len(chiffres) < 12:
        return False
    ...
`,
        hints: ["`for i, c in enumerate(reversed(chiffres)):` et `if i % 2 == 1:` pour un chiffre sur deux.", "`d = int(c) * 2` puis `if d > 9: d -= 9`.", "IBAN : `reorganise = iban[4:] + iban[:4]` puis `\"\".join(str(int(c, 36)) for c in reorganise)` (en base 36, `int(\"A\", 36)` vaut 10)."],
        solution: R`def luhn_valide(numero):
    chiffres = numero.replace(" ", "")
    if not chiffres.isdigit() or len(chiffres) < 12:
        return False
    total = 0
    for i, c in enumerate(reversed(chiffres)):
        d = int(c)
        if i % 2 == 1:
            d *= 2
            if d > 9:
                d -= 9
        total += d
    return total % 10 == 0


def type_carte(numero):
    n = numero.replace(" ", "")
    if n.startswith("4"):
        return "Visa"
    if n[:2] in ("51", "52", "53", "54", "55"):
        return "Mastercard"
    if n[:2] in ("34", "37"):
        return "American Express"
    return "Inconnue"


def iban_valide(iban):
    iban = iban.replace(" ", "").upper()
    if len(iban) < 15 or not iban.isalnum():
        return False
    reorganise = iban[4:] + iban[:4]
    nombre = "".join(str(int(c, 36)) for c in reorganise)
    return int(nombre) % 97 == 1`,
        test: F(
          T("[luhn_valide('4539 1488 0343 6467'), luhn_valide('4539 1488 0343 6468'), luhn_valide('5555 5555 5555 4444')]", "[True, False, True]"),
          T("[luhn_valide('3782 822463 10005'), luhn_valide('1234-5678-9012'), luhn_valide('0000')]", "[True, False, False]"),
          T("[type_carte('4539 1488 0343 6467'), type_carte('5555555555554444'), type_carte('378282246310005'), type_carte('6011 0000 0000 0004')]", "['Visa', 'Mastercard', 'American Express', 'Inconnue']"),
          T("[iban_valide('FR76 3000 6000 0112 3456 7890 189'), iban_valide('fr7630006000011234567890189'), iban_valide('GB82 WEST 1234 5698 7654 32')]", "[True, True, True]"),
          T("[iban_valide('FR76 3000 6000 0112 3456 7890 188'), iban_valide('FR76'), iban_valide('FR76 3000 6000 0112 3456 7890 18!')]", "[False, False, False]"),
        ),
      },
      {
        id: "s9-m10", type: "mini", title: "Mini-projet 9.10 · Chiffres romains en TDD",
        prompt: "Le module `romains.py` :\n- `vers_romain(n)` : `1994` → `\"MCMXCIV\"`, pour 1 ≤ n ≤ 3999, sinon `ValueError`\n- `depuis_romain(s)` : `\"MCMXCIV\"` → `1994`, lève `ValueError` si la chaîne contient un caractère invalide\nLe correcteur lance les mêmes tests que le livre : 1, 3, 4, 9, 14, 40, 90, 400, 1994, 3999, les erreurs 0 et 4000, et l'**aller-retour** pour tout n de 1 à 3999.",
        starter: R`VALEURS = [(1000, "M"), (900, "CM"), (500, "D"), (400, "CD"),
           (100, "C"), (90, "XC"), (50, "L"), (40, "XL"),
           (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]

def vers_romain(n):
    pass

def depuis_romain(s):
    pass
`,
        hints: ["`vers_romain` : pour chaque `(valeur, symbole)`, tant que `n >= valeur`, ajoute le symbole et retire la valeur.", "`depuis_romain` : avec `SIMPLES = {\"I\": 1, \"V\": 5, ...}`, si la valeur d'une lettre est plus petite que celle de la suivante, on la soustrait, sinon on l'ajoute."],
        solution: R`VALEURS = [(1000, "M"), (900, "CM"), (500, "D"), (400, "CD"),
           (100, "C"), (90, "XC"), (50, "L"), (40, "XL"),
           (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
SIMPLES = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}

def vers_romain(n):
    if not 1 <= n <= 3999:
        raise ValueError("n doit être entre 1 et 3999")
    resultat = ""
    for valeur, symbole in VALEURS:
        while n >= valeur:
            resultat += symbole
            n -= valeur
    return resultat

def depuis_romain(s):
    if not s or any(c not in SIMPLES for c in s):
        raise ValueError("Chiffre romain invalide")
    total = 0
    for i, c in enumerate(s):
        v = SIMPLES[c]
        if i + 1 < len(s) and v < SIMPLES[s[i + 1]]:
            total -= v
        else:
            total += v
    return total`,
        test: F(
          T("[vers_romain(n) for n in (1, 3, 4, 9, 14, 40, 90, 400, 1994, 3999)]", "['I', 'III', 'IV', 'IX', 'XIV', 'XL', 'XC', 'CD', 'MCMXCIV', 'MMMCMXCIX']"),
          RAISE("vers_romain(0)", "ValueError"), RAISE("vers_romain(4000)", "ValueError"),
          T("(depuis_romain('MCMXCIV'), depuis_romain('XIV'))", "(1994, 14)"),
          RAISE("depuis_romain('XIZ')", "ValueError"),
          T("all(depuis_romain(vers_romain(n)) == n for n in range(1, 4000))", "True"),
        ),
      },
    ],
  },
  /* ============================== SECTION 10 · chapitre 10 */
  {
    id: "s10", phase: 2, label: "Section 10", book: "Chapitre 10",
    title: "La bibliothèque standard",
    goal: "Utiliser pathlib, datetime, argparse et re comme un pro.",
    lesson: {
      points: [
        "`pathlib` : `Path(\"dossier\") / \"fichier.txt\"`, `.suffix`, `.stem`, `.exists()`, `.iterdir()`, `.glob(\"*.py\")`.",
        "`datetime` : `date.today()`, `date(2026, 12, 25) - date.today()` donne un `timedelta`, `strftime` / `strptime`.",
        "`argparse` : des commandes comme les pros, `python convert.py 100 --de km --vers mi`.",
        "`re` : `re.search`, `re.findall`, `re.fullmatch`, `re.sub` ; `\\d` chiffre, `\\w` lettre, `+` un ou plus, `{2}` exactement deux.",
        "Autres modules indispensables : `collections` (`Counter`), `random`, `shutil`, `logging`, `json`, `csv`.",
      ],
      example: R`import re
from datetime import date
from pathlib import Path

texte = "RDV le 05/12/2026 puis le 20/01/2027."
print(re.findall(r"\b\d{2}/\d{2}/\d{4}\b", texte))

noel = date(2026, 12, 25)
print((noel - date(2026, 11, 26)).days, "jours avant Noël")

for fichier in Path(".").glob("*.py"):
    print(fichier.name, fichier.stat().st_size, "octets")`,
    },
    vscode: {
      todo: "Fais les exercices du chapitre puis intrusions.py sur un journal de connexions, organiser.py avec l'option --simulation et des tests avec tmp_path, et pomodoro.py. Teste l'organisateur sur un dossier de test, jamais sur tes vrais fichiers.",
      git: "git add chapitre-10\ngit commit -m \"Chapitre 10 : intrusions, organisateur et Pomodoro\"\ngit push",
    },
    challenges: [
      {
        id: "s10-c1", type: "exercice", title: "Exercice 10.1 · Compte à rebours",
        prompt: "Écris `prochain_anniversaire(jj_mm, aujourd_hui)` : `jj_mm` est un texte comme `\"05/12\"` et `aujourd_hui` une `date`. Renvoie un tuple `(jours, jour_semaine)` : le nombre de jours avant le prochain anniversaire (0 si c'est aujourd'hui) et le jour de la semaine en français (`\"lundi\"`… `\"dimanche\"`).",
        starter: R`from datetime import date

JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"]

def prochain_anniversaire(jj_mm, aujourd_hui):
    pass
`,
        hints: ["`jour, mois = map(int, jj_mm.split(\"/\"))` puis `prochain = date(aujourd_hui.year, mois, jour)`.", "Si `prochain < aujourd_hui`, prends l'année suivante. `JOURS[prochain.weekday()]` donne le nom du jour."],
        solution: R`from datetime import date

JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"]

def prochain_anniversaire(jj_mm, aujourd_hui):
    jour, mois = map(int, jj_mm.split("/"))
    prochain = date(aujourd_hui.year, mois, jour)
    if prochain < aujourd_hui:
        prochain = date(aujourd_hui.year + 1, mois, jour)
    return ((prochain - aujourd_hui).days, JOURS[prochain.weekday()])`,
        test: F(T("prochain_anniversaire('05/12', date(2026, 11, 26))", "(9, 'samedi')", "from datetime import date"), T("prochain_anniversaire('01/01', date(2026, 11, 26))", "(36, 'vendredi')", "from datetime import date"), T("prochain_anniversaire('26/11', date(2026, 11, 26))", "(0, 'jeudi')", "from datetime import date")),
      },
      {
        id: "s10-c2", type: "exercice", title: "Exercice 10.3 · Validateur",
        prompt: "Avec le module `re`, écris :\n- `valider_email(s)` : `nom@domaine.ext` (lettres, chiffres, `.`, `_`, `-` ; extension de 2 lettres ou plus)\n- `valider_telephone_senegal(s)` : 9 chiffres commençant par 7, espaces facultatifs (`77 123 45 67` ou `771234567`)\n- `extraire_dates(texte)` : la liste de toutes les dates au format `JJ/MM/AAAA`",
        starter: R`import re

def valider_email(s):
    pass

def valider_telephone_senegal(s):
    pass

def extraire_dates(texte):
    pass
`,
        hints: ["`re.fullmatch(r\"[\\w.-]+@[\\w-]+(\\.[\\w-]+)*\\.[A-Za-z]{2,}\", s) is not None`.", "Téléphone : retire les espaces puis `re.fullmatch(r\"7\\d{8}\", ...)`.", "`re.findall(r\"\\b\\d{2}/\\d{2}/\\d{4}\\b\", texte)`."],
        solution: R`import re

def valider_email(s):
    return re.fullmatch(r"[\w.-]+@[\w-]+(\.[\w-]+)*\.[A-Za-z]{2,}", s) is not None

def valider_telephone_senegal(s):
    return re.fullmatch(r"7\d{8}", s.replace(" ", "")) is not None

def extraire_dates(texte):
    return re.findall(r"\b\d{2}/\d{2}/\d{4}\b", texte)`,
        test: F(
          T("[valider_email(e) for e in ('awa.diop@ucad.sn', 'a_b-c@mail.co.uk', 'awa@ex', 'awa@@ex.com', '@ex.com')]", "[True, True, False, False, False]"),
          T("[valider_telephone_senegal(t) for t in ('77 123 45 67', '771234567', '67 123 45 67', '77 123 45')]", "[True, True, False, False]"),
          T("extraire_dates('Examen le 15/01/2027, rattrapage 02/03/2027, pas 1/2/27.')", "['15/01/2027', '02/03/2027']"),
        ),
      },
      {
        id: "s10-c3", type: "exercice", title: "Exercice 10.4 · Convertisseur",
        prompt: "Le cœur de `convert.py` : écris `convertir(valeur, de, vers)` qui convertit entre `km`, `m`, `mi` (1 mile = 1609.344 m) et `ft` (1 pied = 0.3048 m), arrondi à 3 décimales. Une unité inconnue lève `ValueError`.",
        starter: R`EN_METRES = {"km": 1000, "m": 1, "mi": 1609.344, "ft": 0.3048}

def convertir(valeur, de, vers):
    pass
`,
        hints: ["Passe par les mètres : `valeur * EN_METRES[de] / EN_METRES[vers]`.", "Vérifie `if de not in EN_METRES or vers not in EN_METRES:`."],
        solution: R`EN_METRES = {"km": 1000, "m": 1, "mi": 1609.344, "ft": 0.3048}

def convertir(valeur, de, vers):
    if de not in EN_METRES or vers not in EN_METRES:
        raise ValueError("Unité inconnue")
    return round(valeur * EN_METRES[de] / EN_METRES[vers], 3)`,
        test: F(T("convertir(100, 'km', 'mi')", "62.137"), T("convertir(1, 'mi', 'ft')", "5280.0"), T("convertir(42, 'm', 'm')", "42.0"), RAISE("convertir(1, 'km', 'lieue')", "ValueError")),
      },
      {
        id: "s10-c4", type: "mini", title: "Mini-projet 10.7 · Détecteur d'intrusions",
        prompt: "Analyse un journal de connexions pour repérer les attaques. Chaque ligne ressemble à :\n`2026-11-26 03:14:07 ECHEC user=admin ip=192.168.1.24`\nÉcris avec `re`, `datetime` et `collections.Counter` :\n- `lire_evenement(ligne)` : `{\"moment\": datetime, \"statut\": \"ECHEC\" ou \"SUCCES\", \"utilisateur\": …, \"ip\": …}`, ou `None` si la ligne ne correspond pas ;\n- `ips_suspectes(lignes, seuil=5)` : les IP ayant au moins `seuil` échecs, `[(ip, nombre), …]` du plus grand au plus petit nombre ;\n- `attaques_rapides(lignes, n=3, fenetre=60)` : l'ensemble des IP qui ont au moins `n` échecs en `fenetre` secondes ou moins (entre le premier et le dernier de ces `n` échecs) ;\n- `compromis(lignes, seuil=3)` : les IP qui ont réussi une connexion **après** au moins `seuil` échecs (triées).",
        starter: R`import re
from collections import Counter
from datetime import datetime

MOTIF = re.compile(r"(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}) (ECHEC|SUCCES) user=(\S+) ip=(\d{1,3}(?:\.\d{1,3}){3})")


def lire_evenement(ligne):
    ...
`,
        hints: ["`m = MOTIF.fullmatch(ligne.strip())` puis `datetime.strptime(m.group(1), \"%Y-%m-%d %H:%M:%S\")`.", "Attaques rapides : regroupe les moments d'échec par IP (dictionnaire de listes), trie-les, puis compare `moments[i + n - 1] - moments[i]` avec `timedelta(seconds=fenetre)` ou `.total_seconds()`.", "Compromis : parcours les événements dans l'ordre en comptant les échecs par IP ; un `SUCCES` avec un compteur ≥ `seuil` ajoute l'IP."],
        solution: R`import re
from collections import Counter
from datetime import datetime

MOTIF = re.compile(r"(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}) (ECHEC|SUCCES) user=(\S+) ip=(\d{1,3}(?:\.\d{1,3}){3})")


def lire_evenement(ligne):
    m = MOTIF.fullmatch(ligne.strip())
    if not m:
        return None
    return {
        "moment": datetime.strptime(m.group(1), "%Y-%m-%d %H:%M:%S"),
        "statut": m.group(2),
        "utilisateur": m.group(3),
        "ip": m.group(4),
    }


def _evenements(lignes):
    return [e for e in map(lire_evenement, lignes) if e]


def ips_suspectes(lignes, seuil=5):
    echecs = Counter(e["ip"] for e in _evenements(lignes) if e["statut"] == "ECHEC")
    return [(ip, n) for ip, n in echecs.most_common() if n >= seuil]


def attaques_rapides(lignes, n=3, fenetre=60):
    par_ip = {}
    for e in _evenements(lignes):
        if e["statut"] == "ECHEC":
            par_ip.setdefault(e["ip"], []).append(e["moment"])
    resultat = set()
    for ip, moments in par_ip.items():
        moments.sort()
        for i in range(len(moments) - n + 1):
            if (moments[i + n - 1] - moments[i]).total_seconds() <= fenetre:
                resultat.add(ip)
                break
    return resultat


def compromis(lignes, seuil=3):
    echecs = Counter()
    resultat = set()
    for e in _evenements(lignes):
        if e["statut"] == "ECHEC":
            echecs[e["ip"]] += 1
        elif echecs[e["ip"]] >= seuil:
            resultat.add(e["ip"])
    return sorted(resultat)`,
        test: (function () {
          const L = "L = ['2026-11-26 03:14:07 ECHEC user=admin ip=10.0.0.5', '2026-11-26 03:14:20 ECHEC user=admin ip=10.0.0.5', '2026-11-26 03:14:41 ECHEC user=root ip=10.0.0.5', 'ligne abîmée', '2026-11-26 03:15:02 SUCCES user=admin ip=10.0.0.5', '2026-11-26 09:00:00 ECHEC user=awa ip=192.168.1.24', '2026-11-26 09:30:00 ECHEC user=awa ip=192.168.1.24', '2026-11-26 10:00:00 ECHEC user=awa ip=192.168.1.24', '2026-11-26 10:05:00 SUCCES user=awa ip=192.168.1.30', '2026-11-26 11:00:00 ECHEC user=awa ip=192.168.1.24']";
          return F(
            T("lire_evenement('2026-11-26 03:14:07 ECHEC user=admin ip=192.168.1.24')", "{'moment': __import__('datetime').datetime(2026, 11, 26, 3, 14, 7), 'statut': 'ECHEC', 'utilisateur': 'admin', 'ip': '192.168.1.24'}"),
            T("[lire_evenement('bonjour'), lire_evenement('2026-11-26 03:14:07 ECHEC user=admin')]", "[None, None]"),
            T("ips_suspectes(L, seuil=3)", "[('192.168.1.24', 4), ('10.0.0.5', 3)]", L),
            T("ips_suspectes(L)", "[]", L),
            T("attaques_rapides(L)", "{'10.0.0.5'}", L),
            T("attaques_rapides(L, n=2, fenetre=1800)", "{'10.0.0.5', '192.168.1.24'}", L),
            T("compromis(L)", "['10.0.0.5']", L),
          );
        })(),
      },
      {
        id: "s10-m8", type: "mini", title: "Mini-projet 10.8 · L'organisateur de fichiers",
        prompt: "Les trois fonctions pures de l'indice 2 du livre, avec `pathlib` :\n- `categorie_de(fichier)` : la catégorie d'un `Path` selon son extension (insensible à la casse), `\"Autres\"` sinon\n- `chemin_libre(destination)` : renvoie `destination` si elle n'existe pas, sinon `nom (1).ext`, `nom (2).ext`…\n- `planifier(dossier)` : la liste triée des couples `(nom_du_fichier, categorie)` pour les fichiers du dossier, **en ignorant les sous-dossiers et les fichiers cachés**",
        starter: R`from pathlib import Path

CATEGORIES = {
    "Images": [".jpg", ".jpeg", ".png", ".gif", ".webp"],
    "Documents": [".pdf", ".docx", ".txt", ".xlsx", ".pptx"],
    "Musique": [".mp3", ".wav"],
    "Vidéos": [".mp4", ".mkv"],
    "Archives": [".zip", ".rar", ".7z"],
    "Code": [".py", ".js", ".html", ".css"],
    "Programmes": [".exe", ".msi", ".dmg"],
}
EXTENSION_VERS_CATEGORIE = {ext: cat for cat, exts in CATEGORIES.items() for ext in exts}

def categorie_de(fichier):
    pass

def chemin_libre(destination):
    pass

def planifier(dossier):
    pass
`,
        hints: ["`EXTENSION_VERS_CATEGORIE.get(fichier.suffix.lower(), \"Autres\")`.", "`chemin_libre` : `n = 1`, puis `destination.with_name(f\"{destination.stem} ({n}){destination.suffix}\")` tant qu'il existe.", "`planifier` : `for f in Path(dossier).iterdir(): if f.is_file() and not f.name.startswith(\".\")`."],
        solution: R`from pathlib import Path

CATEGORIES = {
    "Images": [".jpg", ".jpeg", ".png", ".gif", ".webp"],
    "Documents": [".pdf", ".docx", ".txt", ".xlsx", ".pptx"],
    "Musique": [".mp3", ".wav"],
    "Vidéos": [".mp4", ".mkv"],
    "Archives": [".zip", ".rar", ".7z"],
    "Code": [".py", ".js", ".html", ".css"],
    "Programmes": [".exe", ".msi", ".dmg"],
}
EXTENSION_VERS_CATEGORIE = {ext: cat for cat, exts in CATEGORIES.items() for ext in exts}

def categorie_de(fichier):
    return EXTENSION_VERS_CATEGORIE.get(Path(fichier).suffix.lower(), "Autres")

def chemin_libre(destination):
    destination = Path(destination)
    candidat, n = destination, 1
    while candidat.exists():
        candidat = destination.with_name(f"{destination.stem} ({n}){destination.suffix}")
        n += 1
    return candidat

def planifier(dossier):
    return sorted((f.name, categorie_de(f)) for f in Path(dossier).iterdir()
                  if f.is_file() and not f.name.startswith("."))`,
        test: F(
          T("[categorie_de(Path(n)) for n in ('photo.JPG', 'cours.pdf', 'setup.exe', 'notes.md')]", "['Images', 'Documents', 'Programmes', 'Autres']", "from pathlib import Path"),
          T("chemin_libre(Path('dl/Images/photo.jpg')).name", "'photo (2).jpg'", "from pathlib import Path\nimport shutil\nshutil.rmtree('dl', ignore_errors=True)\nPath('dl/Images').mkdir(parents=True)\nPath('dl/Images/photo.jpg').touch()\nPath('dl/Images/photo (1).jpg').touch()"),
          T("chemin_libre(Path('dl/Images/neuf.png')).name", "'neuf.png'", "from pathlib import Path\nPath('dl/Images').mkdir(parents=True, exist_ok=True)"),
          T("planifier('test_dl')", "[('chanson.mp3', 'Musique'), ('cours.pdf', 'Documents'), ('photo.jpg', 'Images'), ('setup.exe', 'Programmes')]",
            "from pathlib import Path\nimport shutil\nshutil.rmtree('test_dl', ignore_errors=True)\nPath('test_dl/sous-dossier').mkdir(parents=True)\nfor n in ['cours.pdf', 'photo.jpg', 'setup.exe', 'chanson.mp3', '.cache']: Path('test_dl', n).touch()"),
        ),
      },
      {
        id: "s10-m9", type: "mini", title: "Mini-projet 10.9 · Le minuteur Pomodoro en ligne de commande",
        prompt: "Prépare la logique d'un minuteur Pomodoro en ligne de commande (`python pomodoro.py --cycles 4 --debut 09:00`) :\n- `formater(secondes)` : `\"MM:SS\"` (`1500` → `\"25:00\"`) ;\n- `planifier(debut, cycles=4, travail=25, pause=5, longue=15)` : la liste des séances `(\"09:00\", \"09:25\", \"travail\")`… avec `datetime` et `timedelta`. Après chaque séance de travail vient une pause, **longue** après chaque 4ᵉ séance de travail ; pas de pause après la dernière séance de travail ;\n- `heure_de_fin(debut, **options)` : l'heure de fin de la dernière séance ;\n- `construire_parser()` : `argparse` avec `--debut` (texte, `\"09:00\"` par défaut), `--cycles` (entier, 4), `--travail` (entier, 25), `--pause` (entier, 5).",
        starter: R`import argparse
from datetime import datetime, timedelta


def formater(secondes):
    ...
`,
        hints: ["`minutes, secondes = divmod(secondes, 60)` puis `f\"{minutes:02d}:{secondes:02d}\"`.", "`moment = datetime.strptime(debut, \"%H:%M\")` puis `fin = moment + timedelta(minutes=travail)` et `fin.strftime(\"%H:%M\")`.", "Pause longue : `if i % 4 == 0` (en comptant les séances à partir de 1)."],
        solution: R`import argparse
from datetime import datetime, timedelta


def formater(secondes):
    minutes, secondes = divmod(int(secondes), 60)
    return f"{minutes:02d}:{secondes:02d}"


def planifier(debut, cycles=4, travail=25, pause=5, longue=15):
    moment = datetime.strptime(debut, "%H:%M")
    seances = []
    for i in range(1, cycles + 1):
        fin = moment + timedelta(minutes=travail)
        seances.append((moment.strftime("%H:%M"), fin.strftime("%H:%M"), "travail"))
        moment = fin
        if i < cycles:
            duree, nom = (longue, "pause longue") if i % 4 == 0 else (pause, "pause")
            fin = moment + timedelta(minutes=duree)
            seances.append((moment.strftime("%H:%M"), fin.strftime("%H:%M"), nom))
            moment = fin
    return seances


def heure_de_fin(debut, **options):
    return planifier(debut, **options)[-1][1]


def construire_parser():
    parser = argparse.ArgumentParser(prog="pomodoro", description="Minuteur Pomodoro")
    parser.add_argument("--debut", default="09:00")
    parser.add_argument("--cycles", type=int, default=4)
    parser.add_argument("--travail", type=int, default=25)
    parser.add_argument("--pause", type=int, default=5)
    return parser`,
        test: F(
          T("[formater(1500), formater(65), formater(0)]", "['25:00', '01:05', '00:00']"),
          T("planifier('09:00', cycles=2)", "[('09:00', '09:25', 'travail'), ('09:25', '09:30', 'pause'), ('09:30', '09:55', 'travail')]"),
          T("[s[2] for s in planifier('09:00', cycles=5)]", "['travail', 'pause', 'travail', 'pause', 'travail', 'pause', 'travail', 'pause longue', 'travail']"),
          T("[heure_de_fin('09:00'), heure_de_fin('23:30', cycles=2, travail=50, pause=10)]", "['10:55', '01:20']"),
          T("(a.debut, a.cycles, a.travail, a.pause)", "('14:00', 6, 25, 5)", "a = construire_parser().parse_args(['--debut', '14:00', '--cycles', '6'])"),
        ),
      },
    ],
  },
  );
})();
