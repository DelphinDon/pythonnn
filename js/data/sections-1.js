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
        id: "s1-c7", type: "mini", title: "Mini-projet 1.10 · Empreinte carbone d'un trajet",
        prompt: "**Mise en situation**\nUne entreprise de 200 salariés doit publier chaque année son bilan carbone. La responsable RSE constate que les déplacements domicile-travail pèsent lourd, mais personne ne sait combien chaque trajet émet. Sans chiffres, impossible de convaincre la direction de financer des abonnements de train ou une prime vélo. Ton programme donne à chaque salarié l'empreinte de son trajet en une seconde, avec un conseil adapté : la base d'une vraie politique de mobilité.\n\n**Les mots à connaître**\n- **Empreinte carbone** : la quantité de gaz à effet de serre émise par une activité, exprimée en kilogrammes de CO2.\n- **Facteur d'émission** : les grammes de CO2 émis pour 1 km parcouru avec un moyen de transport donné.\n- **Covoiturage** : partager une voiture à plusieurs : l'empreinte du trajet est divisée entre les passagers.\n- **RSE** : responsabilité sociétale des entreprises : leurs engagements pour l'environnement et la société.\n\n**Ce que ton programme doit faire**\nCalcule l'empreinte carbone d'un trajet. Le programme demande, dans cet ordre :\n1. `Distance en km : ` (un nombre, éventuellement à virgule) ;\n2. `Mode (voiture, bus, train, velo) : ` ;\n3. **seulement pour la voiture** : `Nombre de personnes dans la voiture : `.\n\nFacteurs d'émission, en grammes de CO2 par km : voiture **193** (à partager entre les personnes), bus **104**, train **3**, vélo **0**. Affiche `Empreinte : 19.30 kg de CO2` (2 décimales), puis un verdict :\n- moins de 1 kg : `Trajet très sobre, bravo !`\n- moins de 5 kg : `Trajet modéré.`\n- sinon : `Trajet lourd : pense au train ou au covoiturage.`\n\nUn mode inconnu affiche `Mode inconnu.` et rien d'autre. Tout se fait avec des variables et des conditions (chapitre 1).",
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
        id: "s1-m11", type: "mini", title: "Mini-projet 1.11 · Simulateur de prêt immobilier",
        prompt: "**Mise en situation**\nUn jeune couple veut acheter son premier appartement. Ils ont trouvé un bien, mais ils ne savent pas combien ils rembourseront chaque mois, ni combien le crédit leur coûtera au total. Ils risquent de signer un prêt trop lourd et de se retrouver en difficulté, ou de se voir refuser le dossier par la banque. Ton simulateur fait le calcul qu'un conseiller bancaire fait en rendez-vous, et dit tout de suite si le projet respecte la règle d'endettement.\n\n**Les mots à connaître**\n- **Capital** : la somme empruntée à la banque.\n- **Taux annuel** : le pourcentage que la banque facture chaque année pour prêter l'argent.\n- **Mensualité** : la somme fixe remboursée chaque mois, intérêts compris.\n- **Coût total du crédit** : tout ce que l'on paie en plus du capital : la somme des intérêts.\n- **Taux d'endettement** : la part des revenus mensuels consacrée aux mensualités. En France, les banques ne dépassent en principe pas 35 %.\n\n**Ce que ton programme doit faire**\nSimule un prêt comme une banque. Le programme demande : `Montant emprunté : `, `Taux annuel (%) : `, `Durée (années) : ` puis `Revenu mensuel : ` (des nombres, à virgule possible).\nLa mensualité vaut `M = C × t / (1 - (1 + t) ** -n)` avec `t = taux / 100 / 12` et `n = années × 12` (si le taux vaut 0 : `M = C / n`). Affiche :\n- `Mensualité : 898.43 €` ;\n- `Coût total du crédit : 3906.07 €` (`M × n - C`) ;\n- si la mensualité dépasse **35 %** du revenu : `Attention : la mensualité dépasse 35 % de tes revenus.`, sinon `Endettement raisonnable : 29.9 % de tes revenus.` (1 décimale).",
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
        id: "s1-m12",
        type: "mini",
        title: "Mini-projet 1.12 · Calculateur de salaire net",
        prompt: "**Mise en situation**\nUne candidate reçoit une offre d'emploi à 36 000 € brut par an. Elle hésite avec une autre offre, mais elle ne sait pas ce qu'elle touchera vraiment chaque mois sur son compte. Beaucoup de gens comparent des salaires bruts et ont une mauvaise surprise sur leur première fiche de paie. Ton calculateur traduit un salaire brut en argent réellement reçu, comme les simulateurs des sites d'emploi.\n\n**Les mots à connaître**\n- **Salaire brut** : le salaire avant toute retenue, celui qui figure sur l'offre d'emploi.\n- **Cotisations sociales** : la part retenue sur le brut pour financer la retraite, la santé et le chômage.\n- **Salaire net** : ce qui reste après les cotisations.\n- **Prélèvement à la source** : l'impôt sur le revenu retiré directement du salaire chaque mois, selon un taux personnel.\n- **SMIC** : le salaire minimum légal en France.\n\n**Ce que ton programme doit faire**\nLe programme demande, dans cet ordre :\n1. `Salaire brut annuel (€) : ` ;\n2. `Statut (cadre, non-cadre, public) : ` (majuscules acceptées) ;\n3. `Taux de prélèvement à la source (%) : `.\n\nTaux de cotisations utilisés dans cet exercice : **non-cadre 22 %**, **cadre 25 %**, **public 15 %**. Un statut inconnu affiche `Statut inconnu.` et rien d'autre.\n\nAffiche ensuite (2 décimales) :\n- `Salaire brut mensuel : 3000.00 €` (brut annuel / 12) ;\n- `Net mensuel avant impôt : 2340.00 €` (brut mensuel moins les cotisations) ;\n- `Net mensuel après impôt : 2199.60 €` (net moins le prélèvement à la source).\n\nSi le brut annuel est inférieur à **21 600 €** (le SMIC annuel retenu pour l'exercice), ajoute `Attention : ce salaire est sous le SMIC.`",
        starter: "brut_annuel = float(input(\"Salaire brut annuel (€) : \"))\nstatut = input(\"Statut (cadre, non-cadre, public) : \").strip().lower()\ntaux_impot = float(input(\"Taux de prélèvement à la source (%) : \"))\n\n",
        hints: ["Choisis le taux de cotisations avec `if statut == \"non-cadre\": cotisations = 22` puis `elif`.","Une variable `connu = True` (mise à `False` dans le `else`) évite d'afficher les montants pour un statut inconnu.","`net = brut_mensuel * (1 - cotisations / 100)` puis `apres = net * (1 - taux_impot / 100)`."],
        solution: "brut_annuel = float(input(\"Salaire brut annuel (€) : \"))\nstatut = input(\"Statut (cadre, non-cadre, public) : \").strip().lower()\ntaux_impot = float(input(\"Taux de prélèvement à la source (%) : \"))\n\nconnu = True\nif statut == \"non-cadre\":\n    cotisations = 22\nelif statut == \"cadre\":\n    cotisations = 25\nelif statut == \"public\":\n    cotisations = 15\nelse:\n    connu = False\n    print(\"Statut inconnu.\")\n\nif connu:\n    brut_mensuel = brut_annuel / 12\n    net = brut_mensuel * (1 - cotisations / 100)\n    apres_impot = net * (1 - taux_impot / 100)\n    print(f\"Salaire brut mensuel : {brut_mensuel:.2f} €\")\n    print(f\"Net mensuel avant impôt : {net:.2f} €\")\n    print(f\"Net mensuel après impôt : {apres_impot:.2f} €\")\n    if brut_annuel < 21600:\n        print(\"Attention : ce salaire est sous le SMIC.\")",
        test: {"kind":"io","cases":[{"label":"non-cadre","inputs":["36000","non-cadre","6"],"expect":["Salaire brut mensuel : 3000.00 €","Net mensuel avant impôt : 2340.00 €","Net mensuel après impôt : 2199.60 €"],"absent":["SMIC"]},{"label":"cadre","inputs":["48000","Cadre","10"],"expect":["Net mensuel avant impôt : 3000.00 €","Net mensuel après impôt : 2700.00 €"]},{"label":"fonction publique sous le SMIC","inputs":["20000","public","0"],"expect":["Net mensuel avant impôt : 1416.67 €","Net mensuel après impôt : 1416.67 €","Attention : ce salaire est sous le SMIC."]},{"label":"statut inconnu","inputs":["30000","stagiaire","0"],"expect":["Statut inconnu."],"absent":["Net mensuel"]}]},
      },
      {
        id: "s1-m13",
        type: "mini",
        title: "Mini-projet 1.13 · Calculateur de frais de livraison",
        prompt: "**Mise en situation**\nUne petite boutique en ligne de cosmétiques calcule ses frais de port à la main, au cas par cas. Résultat : des erreurs de facturation, des clients qui paient trop ou pas assez, et des paniers abandonnés au moment du paiement parce que le prix final surprend. Ton programme est le moteur de prix de livraison du site : il applique toujours les mêmes règles, affiche le total exact et incite le client à atteindre la livraison offerte.\n\n**Les mots à connaître**\n- **Panier** : la liste des articles qu'un client s'apprête à acheter, et leur montant total.\n- **Frais de port** : le prix de l'envoi du colis, payé par le client.\n- **Livraison express** : une livraison plus rapide, facturée plus cher.\n- **Seuil de gratuité** : le montant de panier à partir duquel la livraison devient offerte, une technique pour faire augmenter les commandes.\n\n**Ce que ton programme doit faire**\nLe programme demande, dans cet ordre : `Montant du panier (€) : `, `Poids du colis (kg) : `, `Zone (france, europe, monde) : ` et `Livraison express (oui/non) : `.\n\nRègles de la boutique :\n- tarif de base : **france 4.90 €**, **europe 9.90 €**, **monde 19.90 €** ;\n- au-delà de **2 kg**, chaque kilo en plus coûte **1.50 €** (`(poids - 2) × 1.50`) ;\n- l'option express **double** les frais ;\n- en France, sans express, un panier d'**au moins 50 €** est livré gratuitement : affiche `Livraison offerte !`.\n\nAffiche `Frais de livraison : 4.90 €` puis `Total à payer : 34.90 €`. En France, sans express, si la livraison n'est pas offerte, ajoute `Plus que 20.00 € pour la livraison offerte.`\nUne zone inconnue affiche `Zone inconnue.` et rien d'autre.",
        starter: "panier = float(input(\"Montant du panier (€) : \"))\npoids = float(input(\"Poids du colis (kg) : \"))\nzone = input(\"Zone (france, europe, monde) : \").strip().lower()\nexpress = input(\"Livraison express (oui/non) : \").strip().lower() == \"oui\"\n\n",
        hints: ["Commence par le tarif de base avec `if zone == \"france\": frais = 4.90` puis `elif`.","Le supplément de poids : `if poids > 2: frais = frais + (poids - 2) * 1.50`.","La gratuité se teste en dernier : `if zone == \"france\" and not express and panier >= 50: frais = 0`."],
        solution: "panier = float(input(\"Montant du panier (€) : \"))\npoids = float(input(\"Poids du colis (kg) : \"))\nzone = input(\"Zone (france, europe, monde) : \").strip().lower()\nexpress = input(\"Livraison express (oui/non) : \").strip().lower() == \"oui\"\n\nconnue = True\nif zone == \"france\":\n    frais = 4.90\nelif zone == \"europe\":\n    frais = 9.90\nelif zone == \"monde\":\n    frais = 19.90\nelse:\n    connue = False\n    print(\"Zone inconnue.\")\n\nif connue:\n    if poids > 2:\n        frais = frais + (poids - 2) * 1.50\n    if express:\n        frais = frais * 2\n    offerte = zone == \"france\" and not express and panier >= 50\n    if offerte:\n        frais = 0\n        print(\"Livraison offerte !\")\n    print(f\"Frais de livraison : {frais:.2f} €\")\n    print(f\"Total à payer : {panier + frais:.2f} €\")\n    if zone == \"france\" and not express and not offerte:\n        print(f\"Plus que {50 - panier:.2f} € pour la livraison offerte.\")",
        test: {"kind":"io","cases":[{"label":"France, petit panier","inputs":["30","1","france","non"],"expect":["Frais de livraison : 4.90 €","Total à payer : 34.90 €","Plus que 20.00 € pour la livraison offerte."],"absent":["offerte !"]},{"label":"livraison offerte","inputs":["60","1.5","France","non"],"expect":["Livraison offerte !","Frais de livraison : 0.00 €","Total à payer : 60.00 €"],"absent":["Plus que"]},{"label":"express en France","inputs":["60","1","france","oui"],"expect":["Frais de livraison : 9.80 €","Total à payer : 69.80 €"],"absent":["offerte"]},{"label":"Europe, colis lourd","inputs":["40","5","europe","non"],"expect":["Frais de livraison : 14.40 €","Total à payer : 54.40 €"],"absent":["Plus que"]},{"label":"monde, express","inputs":["100","2","monde","oui"],"expect":["Frais de livraison : 39.80 €","Total à payer : 139.80 €"]},{"label":"zone inconnue","inputs":["20","1","mars","non"],"expect":["Zone inconnue."],"absent":["Frais de livraison"]}]},
      },
      {
        id: "s1-m14",
        type: "mini",
        title: "Mini-projet 1.14 · Diagnostic énergétique d'un logement",
        prompt: "**Mise en situation**\nUne agence immobilière reçoit chaque semaine des propriétaires qui veulent mettre leur logement en location. Depuis la loi Climat et Résilience, les logements les plus énergivores sont progressivement interdits à la location. Un propriétaire mal informé peut perdre des loyers ou se retrouver hors la loi. Ton programme donne une première estimation de la classe énergie et de la facture, pour savoir tout de suite si des travaux sont à prévoir avant le vrai diagnostic officiel.\n\n**Les mots à connaître**\n- **DPE** : diagnostic de performance énergétique : une étiquette de A (très économe) à G (très énergivore), obligatoire pour vendre ou louer en France.\n- **kWh** : kilowattheure, l'unité qui mesure l'énergie consommée (chauffage, eau chaude, électricité).\n- **kWh/m²/an** : l'énergie consommée en un an rapportée à la surface : on peut ainsi comparer un studio et une maison.\n- **Passoire thermique** : un logement classé F ou G, qui perd beaucoup de chaleur.\n\n**Ce que ton programme doit faire**\nLe programme demande `Surface habitable (m²) : `, `Consommation annuelle (kWh) : ` et `Prix du kWh (€) : `.\nSi la surface est inférieure ou égale à 0 : `Surface invalide.` et rien d'autre.\n\nCalcule la consommation par m² (`consommation / surface`) et affiche `Consommation : 150 kWh/m²/an` (sans décimale), puis la classe :\n- jusqu'à 70 : **A** ; jusqu'à 110 : **B** ; jusqu'à 180 : **C** ; jusqu'à 250 : **D** ; jusqu'à 330 : **E** ; jusqu'à 420 : **F** ; au-delà : **G**.\n\nAffiche `Classe énergie : C`, puis `Facture annuelle estimée : 3000.00 €` (consommation × prix), puis un avis :\n- A ou B : `Logement très économe.`\n- C ou D : `Logement correct.`\n- E : `Logement énergivore.`\n- F ou G : `Passoire thermique : des travaux de rénovation sont conseillés.`",
        starter: "surface = float(input(\"Surface habitable (m²) : \"))\nconsommation = float(input(\"Consommation annuelle (kWh) : \"))\nprix = float(input(\"Prix du kWh (€) : \"))\n\n",
        hints: ["`par_m2 = consommation / surface`, à calculer seulement si la surface est positive.","Les seuils se testent du plus petit au plus grand : `if par_m2 <= 70: classe = \"A\"` puis `elif par_m2 <= 110:` etc.","Pour l'avis : `if classe == \"A\" or classe == \"B\":` ou `if classe in \"AB\":`."],
        solution: "surface = float(input(\"Surface habitable (m²) : \"))\nconsommation = float(input(\"Consommation annuelle (kWh) : \"))\nprix = float(input(\"Prix du kWh (€) : \"))\n\nif surface <= 0:\n    print(\"Surface invalide.\")\nelse:\n    par_m2 = consommation / surface\n    if par_m2 <= 70:\n        classe = \"A\"\n    elif par_m2 <= 110:\n        classe = \"B\"\n    elif par_m2 <= 180:\n        classe = \"C\"\n    elif par_m2 <= 250:\n        classe = \"D\"\n    elif par_m2 <= 330:\n        classe = \"E\"\n    elif par_m2 <= 420:\n        classe = \"F\"\n    else:\n        classe = \"G\"\n    print(f\"Consommation : {par_m2:.0f} kWh/m²/an\")\n    print(f\"Classe énergie : {classe}\")\n    print(f\"Facture annuelle estimée : {consommation * prix:.2f} €\")\n    if classe == \"A\" or classe == \"B\":\n        print(\"Logement très économe.\")\n    elif classe == \"C\" or classe == \"D\":\n        print(\"Logement correct.\")\n    elif classe == \"E\":\n        print(\"Logement énergivore.\")\n    else:\n        print(\"Passoire thermique : des travaux de rénovation sont conseillés.\")",
        test: {"kind":"io","cases":[{"label":"classe C","inputs":["80","12000","0.25"],"expect":["Consommation : 150 kWh/m²/an","Classe énergie : C","Facture annuelle estimée : 3000.00 €","Logement correct."]},{"label":"classe A","inputs":["50","3000","0.2"],"expect":["Classe énergie : A","Facture annuelle estimée : 600.00 €","Logement très économe."]},{"label":"limite B","inputs":["70","7700","0.2"],"expect":["Consommation : 110 kWh/m²/an","Classe énergie : B"]},{"label":"classe E","inputs":["60","18000","0.2"],"expect":["Classe énergie : E","Logement énergivore."]},{"label":"passoire G","inputs":["100","45000","0.2"],"expect":["Classe énergie : G","Facture annuelle estimée : 9000.00 €","Passoire thermique"]},{"label":"surface invalide","inputs":["0","1000","0.2"],"expect":["Surface invalide."],"absent":["Classe"]}]},
      },
      {
        id: "s1-m15",
        type: "mini",
        title: "Mini-projet 1.15 · Facture avec TVA et remise",
        prompt: "**Mise en situation**\nUn graphiste indépendant rédige ses factures à la main dans un tableur. Un mois, il se trompe de taux de TVA et applique une remise après la taxe au lieu d'avant : son client conteste la facture et le paiement est bloqué trois semaines. Une erreur sur une facture coûte du temps, de l'argent et de la crédibilité. Ton programme calcule une facture dans le bon ordre, comme un logiciel de facturation.\n\n**Les mots à connaître**\n- **HT** : hors taxes : le prix avant la TVA.\n- **TVA** : taxe sur la valeur ajoutée, reversée à l'État. En France : 20 % (taux normal), 10 % (restauration, travaux) ou 5,5 % (alimentation, livres).\n- **TTC** : toutes taxes comprises : le prix final payé par le client.\n- **Remise** : une réduction en pourcentage, appliquée sur le montant hors taxes.\n\n**Ce que ton programme doit faire**\nLe programme demande `Prix unitaire HT (€) : `, `Quantité : ` (un entier), `Taux de TVA (20, 10 ou 5.5) : ` et `Remise (%) : `.\n- Un taux différent de 20, 10 ou 5.5 affiche `Taux de TVA non valide.` et rien d'autre.\n- Une remise hors de 0 à 50 affiche `Remise non valide (0 à 50 %).` et rien d'autre.\n\nSinon, affiche (2 décimales) :\n```\nTotal HT avant remise : 250.00 €\nRemise : -25.00 €\nTotal HT : 225.00 €\nTVA (20 %) : 45.00 €\nTotal TTC : 270.00 €\n```\nLe taux s'affiche sans zéro inutile : `TVA (5.5 %)`, `TVA (20 %)` (astuce : `f\"{taux:g}\"`).\nSi le total TTC atteint **1000 €**, ajoute `Paiement en 3 fois sans frais possible.`",
        starter: "prix = float(input(\"Prix unitaire HT (€) : \"))\nquantite = int(input(\"Quantité : \"))\ntaux = float(input(\"Taux de TVA (20, 10 ou 5.5) : \"))\nremise = float(input(\"Remise (%) : \"))\n\n",
        hints: ["Teste d'abord les erreurs : `if taux != 20 and taux != 10 and taux != 5.5:`.","L'ordre compte : la remise s'applique sur le HT, puis la TVA sur le HT après remise.","`tva = total_ht * taux / 100` et `ttc = total_ht + tva`."],
        solution: "prix = float(input(\"Prix unitaire HT (€) : \"))\nquantite = int(input(\"Quantité : \"))\ntaux = float(input(\"Taux de TVA (20, 10 ou 5.5) : \"))\nremise = float(input(\"Remise (%) : \"))\n\nif taux != 20 and taux != 10 and taux != 5.5:\n    print(\"Taux de TVA non valide.\")\nelif remise < 0 or remise > 50:\n    print(\"Remise non valide (0 à 50 %).\")\nelse:\n    brut = prix * quantite\n    montant_remise = brut * remise / 100\n    total_ht = brut - montant_remise\n    tva = total_ht * taux / 100\n    ttc = total_ht + tva\n    print(f\"Total HT avant remise : {brut:.2f} €\")\n    print(f\"Remise : -{montant_remise:.2f} €\")\n    print(f\"Total HT : {total_ht:.2f} €\")\n    print(f\"TVA ({taux:g} %) : {tva:.2f} €\")\n    print(f\"Total TTC : {ttc:.2f} €\")\n    if ttc >= 1000:\n        print(\"Paiement en 3 fois sans frais possible.\")",
        test: {"kind":"io","cases":[{"label":"facture simple","inputs":["50","5","20","10"],"expect":["Total HT avant remise : 250.00 €","Remise : -25.00 €","Total HT : 225.00 €","TVA (20 %) : 45.00 €","Total TTC : 270.00 €"],"absent":["3 fois"]},{"label":"taux réduit","inputs":["12.5","4","5.5","0"],"expect":["Total HT : 50.00 €","TVA (5.5 %) : 2.75 €","Total TTC : 52.75 €"]},{"label":"grosse facture","inputs":["400","3","10","20"],"expect":["Remise : -240.00 €","Total HT : 960.00 €","TVA (10 %) : 96.00 €","Total TTC : 1056.00 €","Paiement en 3 fois sans frais possible."]},{"label":"taux faux","inputs":["10","1","19.6","0"],"expect":["Taux de TVA non valide."],"absent":["Total"]},{"label":"remise trop forte","inputs":["10","1","20","70"],"expect":["Remise non valide (0 à 50 %)."],"absent":["Total"]}]},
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
        id: "s2-c8", type: "mini", title: "Mini-projet 2.8 · Chiffrement et déchiffrement César",
        prompt: "**Mise en situation**\nUne association d'histoire prépare un escape game sur le thème de l'Empire romain. Les énigmes reposent sur le chiffre de César, mais les bénévoles chiffrent les messages à la main et font des erreurs : une énigme fausse bloque toute l'équipe de joueurs. Ce même chiffre sert aussi à comprendre pourquoi un chiffrement trop simple est dangereux : on le casse en quelques millisecondes. Ton programme chiffre et déchiffre sans erreur, puis montre comment un attaquant le casse en essayant toutes les clés.\n\n**Les mots à connaître**\n- **Chiffrer** : transformer un message lisible en message secret, à l'aide d'une clé.\n- **Clé (décalage)** : le nombre de positions dont on décale chaque lettre dans l'alphabet. Avec 3 : a devient d, b devient e.\n- **Force brute** : essayer toutes les clés possibles une par une jusqu'à trouver la bonne.\n- **Analyse de fréquence** : repérer la bonne clé grâce aux lettres les plus courantes d'une langue (en français : e, a, i, s, n…).\n\n**Ce que ton programme doit faire**\nLe chiffre de César décale chaque lettre dans l'alphabet. Écris, avec des **boucles** :\n- `chiffrer(texte, decalage)` : décale les lettres `a-z` et `A-Z` (en gardant la casse, avec retour au début après `z`) ; les autres caractères ne bougent pas ;\n- `dechiffrer(texte, decalage)` ;\n- `score(texte)` : le nombre de lettres du texte (en minuscules) qui font partie des lettres les plus fréquentes en français, `\"eaisnrtulo\"` ;\n- `trouver_decalage(texte_chiffre)` : la **force brute** essaie les 26 décalages et renvoie celui dont le déchiffrement a le meilleur score (le plus petit décalage en cas d'égalité).",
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
        id: "s2-m9", type: "mini", title: "Mini-projet 2.9 · Simulateur d'épargne à intérêts composés",
        prompt: "**Mise en situation**\nUn étudiant veut mettre de côté 5 000 € pour financer son master à l'étranger. Il verse un peu chaque mois sur un livret, mais il ne sait pas quand il atteindra son objectif ni ce que rapportent vraiment les intérêts. Sans visibilité, il risque de s'y prendre trop tard ou d'abandonner. Ton simulateur avance mois par mois, comme une banque, et donne la date d'arrivée et les intérêts gagnés.\n\n**Les mots à connaître**\n- **Épargne** : l'argent mis de côté au lieu d'être dépensé.\n- **Intérêts** : ce que la banque te verse pour l'argent laissé sur un compte d'épargne.\n- **Intérêts composés** : les intérêts s'ajoutent au solde et rapportent eux-mêmes des intérêts les mois suivants : l'épargne accélère avec le temps.\n- **Taux annuel** : le pourcentage d'intérêts sur un an ; par mois, on en applique le douzième.\n\n**Ce que ton programme doit faire**\nCombien de temps pour atteindre un objectif d'épargne ? Le programme demande `Objectif (€) : `, `Versement mensuel (€) : ` et `Taux annuel (%) : `.\nChaque mois : le solde gagne ses intérêts (`solde × taux / 100 / 12`), puis on ajoute le versement. Une **boucle `while`** continue tant que le solde est sous l'objectif. Chaque fin d'année (mois 12, 24…), affiche `Année 1 : 1824.96 €`.\nÀ la fin : `Objectif atteint en 33 mois (2 ans et 9 mois).` et `Intérêts gagnés : 203.21 €` (solde final moins total versé).\nSi le versement est ≤ 0 : `Avec ce versement, l'objectif ne sera jamais atteint.` et rien d'autre.",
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
        id: "s2-m10",
        type: "mini",
        title: "Mini-projet 2.10 · Tableau d'amortissement d'un prêt",
        prompt: "**Mise en situation**\nUne commerçante a emprunté 10 000 € pour rénover sa boutique. Au bout de six mois, elle veut rembourser une partie en avance, mais elle ne sait pas combien elle doit encore à la banque ni ce qu'elle a déjà payé en intérêts. Sans ce détail, elle ne peut ni négocier ni décider. Les banques fournissent pour cela un tableau d'amortissement : ton programme le génère, ligne par ligne, avec une boucle.\n\n**Les mots à connaître**\n- **Amortir un prêt** : le rembourser petit à petit.\n- **Tableau d'amortissement** : le tableau qui montre, pour chaque mensualité, la part d'intérêts, la part de capital remboursé et ce qu'il reste à payer.\n- **Capital restant dû** : la somme qu'il reste à rembourser à la banque.\n- **Part d'intérêts** : chaque mois, les intérêts se calculent sur le capital restant dû : ils diminuent au fil du temps.\n\n**Ce que ton programme doit faire**\nLe programme demande `Montant emprunté (€) : `, `Taux annuel (%) : ` et `Durée (mois) : ` (un entier). Si la durée est ≤ 0 : `Durée invalide.` et rien d'autre.\n\nLa mensualité vaut `M = C × t / (1 - (1 + t) ** -n)` avec `t = taux / 100 / 12` (si le taux vaut 0 : `M = C / n`). Affiche `Mensualité : 860.66 €`, puis, **pour chaque mois** avec une boucle `for` :\n```\nMois 1 | intérêts 50.00 € | capital 810.66 € | reste 9189.34 €\n```\n- intérêts du mois = reste × t ;\n- capital remboursé = mensualité − intérêts ;\n- reste = reste − capital remboursé (s'il passe sous 0.005 €, mets-le à 0 pour éviter un `-0.00`).\n\nTermine par `Total des intérêts : 327.97 €`.",
        starter: "capital = float(input(\"Montant emprunté (€) : \"))\ntaux = float(input(\"Taux annuel (%) : \"))\nmois = int(input(\"Durée (mois) : \"))\n\n",
        hints: ["Avant la boucle : `reste = capital` et `total_interets = 0`.","`for m in range(1, mois + 1):` pour numéroter les mois à partir de 1.","Dans la boucle, calcule dans l'ordre : intérêts, part de capital, nouveau reste, puis ajoute les intérêts au total."],
        solution: "capital = float(input(\"Montant emprunté (€) : \"))\ntaux = float(input(\"Taux annuel (%) : \"))\nmois = int(input(\"Durée (mois) : \"))\n\nif mois <= 0:\n    print(\"Durée invalide.\")\nelse:\n    t = taux / 100 / 12\n    if taux == 0:\n        mensualite = capital / mois\n    else:\n        mensualite = capital * t / (1 - (1 + t) ** -mois)\n    print(f\"Mensualité : {mensualite:.2f} €\")\n    reste = capital\n    total_interets = 0\n    for m in range(1, mois + 1):\n        interets = reste * t\n        part_capital = mensualite - interets\n        reste = reste - part_capital\n        if reste < 0.005:\n            reste = 0\n        total_interets = total_interets + interets\n        print(f\"Mois {m} | intérêts {interets:.2f} € | capital {part_capital:.2f} € | reste {reste:.2f} €\")\n    print(f\"Total des intérêts : {total_interets:.2f} €\")\n",
        test: {"kind":"io","cases":[{"label":"prêt sur un an","inputs":["10000","6","12"],"expect":["Mensualité : 860.66 €","Mois 1 | intérêts 50.00 € | capital 810.66 € | reste 9189.34 €","Mois 2 | intérêts 45.95 € | capital 814.72 € | reste 8374.62 €","Mois 12 | intérêts 4.28 € | capital 856.38 € | reste 0.00 €","Total des intérêts : 327.97 €"],"absent":["Mois 13","-0.00"]},{"label":"prêt à taux zéro","inputs":["1200","0","12"],"expect":["Mensualité : 100.00 €","Mois 1 | intérêts 0.00 € | capital 100.00 € | reste 1100.00 €","Mois 12 | intérêts 0.00 € | capital 100.00 € | reste 0.00 €","Total des intérêts : 0.00 €"]},{"label":"durée invalide","inputs":["1000","5","0"],"expect":["Durée invalide."],"absent":["Mensualité"]}]},
      },
      {
        id: "s2-m11",
        type: "mini",
        title: "Mini-projet 2.11 · Distributeur automatique de billets",
        prompt: "**Mise en situation**\nUne banque régionale modernise ses distributeurs. Le logiciel doit être irréprochable : un code PIN mal géré permet à un voleur d'essayer à l'infini, un montant mal contrôlé vide un compte, et un mauvais rendu de billets épuise trop vite les cassettes de la machine. Ton programme reproduit la logique d'un vrai distributeur : sécurité du code, vérification du montant, puis rendu avec le moins de billets possible.\n\n**Les mots à connaître**\n- **Code PIN** : le code secret à 4 chiffres de la carte bancaire. Après 3 erreurs, la carte est bloquée pour la protéger.\n- **Solde** : l'argent disponible sur le compte.\n- **Coupure** : la valeur d'un billet (10, 20 ou 50 €).\n- **Algorithme glouton** : à chaque étape, on prend la plus grosse coupure possible. Avec 50, 20 et 10, cela donne toujours le moins de billets.\n\n**Ce que ton programme doit faire**\nLe code fourni fixe `PIN = \"1234\"` et `solde = 500.0`.\n\n**1. Le code PIN** (boucle `while`) : demande `Code PIN : ` au plus **3 fois**. À chaque erreur (sauf la dernière), affiche `Code incorrect. Il reste 2 essai(s).` Après 3 erreurs : `Carte bloquée. Contactez votre banque.` et rien d'autre.\n\n**2. Le montant** : affiche `Solde disponible : 500.00 €`, puis demande `Montant à retirer (€) : ` (un entier) **jusqu'à** obtenir un montant valide :\n- ≤ 0 : `Montant invalide.`\n- pas un multiple de 10 : `Montant impossible : multiples de 10 € uniquement.`\n- plus que le solde : `Solde insuffisant.`\n\n**3. Les billets** : rends le montant avec des billets de **50**, puis **20**, puis **10** € (une boucle `for` sur `[50, 20, 10]`). Affiche seulement les coupures utilisées, par exemple `Billets de 50 € : 3`, puis `Nouveau solde : 320.00 €`.",
        starter: "PIN = \"1234\"\nsolde = 500.0\n\n",
        hints: ["Pour le PIN : `essais = 0` et `ok = False`, puis `while essais < 3 and not ok:`.","Pour le montant : demande une première fois, puis `while montant <= 0 or montant % 10 != 0 or montant > solde:` affiche l'erreur et redemande.","Pour chaque billet : `nombre = reste // billet` puis `reste = reste - nombre * billet`."],
        solution: "PIN = \"1234\"\nsolde = 500.0\n\nessais = 0\nok = False\nwhile essais < 3 and not ok:\n    code = input(\"Code PIN : \")\n    if code == PIN:\n        ok = True\n    else:\n        essais = essais + 1\n        if essais < 3:\n            print(f\"Code incorrect. Il reste {3 - essais} essai(s).\")\n\nif not ok:\n    print(\"Carte bloquée. Contactez votre banque.\")\nelse:\n    print(f\"Solde disponible : {solde:.2f} €\")\n    montant = int(input(\"Montant à retirer (€) : \"))\n    while montant <= 0 or montant % 10 != 0 or montant > solde:\n        if montant <= 0:\n            print(\"Montant invalide.\")\n        elif montant % 10 != 0:\n            print(\"Montant impossible : multiples de 10 € uniquement.\")\n        else:\n            print(\"Solde insuffisant.\")\n        montant = int(input(\"Montant à retirer (€) : \"))\n    reste = montant\n    for billet in [50, 20, 10]:\n        nombre = reste // billet\n        reste = reste - nombre * billet\n        if nombre > 0:\n            print(f\"Billets de {billet} € : {nombre}\")\n    solde = solde - montant\n    print(f\"Nouveau solde : {solde:.2f} €\")\n",
        test: {"kind":"io","cases":[{"label":"retrait réussi après une erreur de code","inputs":["0000","1234","-5","125","900","180"],"expect":["Code incorrect. Il reste 2 essai(s).","Solde disponible : 500.00 €","Montant invalide.","multiples de 10","Solde insuffisant.","Billets de 50 € : 3","Billets de 20 € : 1","Billets de 10 € : 1","Nouveau solde : 320.00 €"],"absent":["bloquée"]},{"label":"billets de 50 seulement","inputs":["1234","500"],"expect":["Billets de 50 € : 10","Nouveau solde : 0.00 €"],"absent":["Billets de 20","Billets de 10"]},{"label":"carte bloquée","inputs":["1111","2222","3333"],"expect":["Il reste 2 essai(s).","Il reste 1 essai(s).","Carte bloquée. Contactez votre banque."],"absent":["Solde disponible","Il reste 0"]}]},
      },
      {
        id: "s2-m12",
        type: "mini",
        title: "Mini-projet 2.12 · Plan de remboursement de dettes",
        prompt: "**Mise en situation**\nUn jeune salarié rembourse un crédit à la consommation de 5 000 € à 12 % par an. Il paie 200 € par mois et se demande si ajouter 100 € de plus chaque mois vaut vraiment la peine. Les crédits à taux élevé coûtent très cher quand on traîne : beaucoup de gens paient des centaines d'euros d'intérêts sans s'en rendre compte. Ton programme simule les deux scénarios mois par mois et chiffre exactement ce qu'il gagnerait.\n\n**Les mots à connaître**\n- **Crédit à la consommation** : un prêt pour acheter un bien ou financer une dépense (voiture, équipement), souvent à un taux plus élevé qu'un prêt immobilier.\n- **Remboursement anticipé** : rembourser plus vite que prévu pour payer moins d'intérêts.\n- **Scénario** : une hypothèse que l'on simule pour comparer les résultats.\n\n**Ce que ton programme doit faire**\nLe programme demande `Montant de la dette (€) : `, `Taux annuel (%) : `, `Mensualité actuelle (€) : ` et `Effort supplémentaire par mois (€) : `.\nAvec `t = taux / 100 / 12` : si la mensualité est **inférieure ou égale** aux intérêts du premier mois (`dette × t`), affiche `Mensualité trop faible : la dette ne diminue jamais.` et rien d'autre.\n\nSinon, simule **deux fois** avec une boucle `while` (tant qu'il reste quelque chose à payer) : chaque mois, les intérêts (`reste × t`) s'ajoutent au reste, puis le paiement est retiré. Compte les mois et additionne les intérêts. Premier scénario : la mensualité actuelle ; second : mensualité + effort.\n\nAffiche :\n```\nAu rythme actuel : 29 mois, 782.44 € d'intérêts.\nAvec 100.00 € de plus par mois : 19 mois, 497.28 € d'intérêts.\nTemps gagné : 10 mois.\nIntérêts économisés : 285.17 €.\n```\n(Tu remarqueras que tu écris deux fois la même boucle : au chapitre 5, une fonction réglera ce problème.)",
        starter: "dette = float(input(\"Montant de la dette (€) : \"))\ntaux = float(input(\"Taux annuel (%) : \"))\nmensualite = float(input(\"Mensualité actuelle (€) : \"))\neffort = float(input(\"Effort supplémentaire par mois (€) : \"))\n\n",
        hints: ["La boucle d'un scénario : `while reste > 0:` puis `i = reste * t`, `interets = interets + i`, `reste = reste + i - paiement`, `mois = mois + 1`.","Remets `reste = dette` avant de lancer le second scénario.","Les intérêts économisés sont la différence entre les deux totaux, affichée avec 2 décimales."],
        solution: "dette = float(input(\"Montant de la dette (€) : \"))\ntaux = float(input(\"Taux annuel (%) : \"))\nmensualite = float(input(\"Mensualité actuelle (€) : \"))\neffort = float(input(\"Effort supplémentaire par mois (€) : \"))\n\nt = taux / 100 / 12\nif mensualite <= dette * t:\n    print(\"Mensualité trop faible : la dette ne diminue jamais.\")\nelse:\n    # Stratégie 1 : on garde la mensualité actuelle\n    reste = dette\n    mois1 = 0\n    interets1 = 0\n    while reste > 0:\n        i = reste * t\n        interets1 = interets1 + i\n        reste = reste + i - mensualite\n        mois1 = mois1 + 1\n\n    # Stratégie 2 : on ajoute l'effort chaque mois\n    reste = dette\n    mois2 = 0\n    interets2 = 0\n    while reste > 0:\n        i = reste * t\n        interets2 = interets2 + i\n        reste = reste + i - (mensualite + effort)\n        mois2 = mois2 + 1\n\n    print(f\"Au rythme actuel : {mois1} mois, {interets1:.2f} € d'intérêts.\")\n    print(f\"Avec {effort:.2f} € de plus par mois : {mois2} mois, {interets2:.2f} € d'intérêts.\")\n    print(f\"Temps gagné : {mois1 - mois2} mois.\")\n    print(f\"Intérêts économisés : {interets1 - interets2:.2f} €.\")\n",
        test: {"kind":"io","cases":[{"label":"crédit conso","inputs":["5000","12","200","100"],"expect":["Au rythme actuel : 29 mois, 782.44 € d'intérêts.","Avec 100.00 € de plus par mois : 19 mois, 497.28 € d'intérêts.","Temps gagné : 10 mois.","Intérêts économisés : 285.17 €."]},{"label":"taux zéro","inputs":["1200","0","100","50"],"expect":["Au rythme actuel : 12 mois, 0.00 € d'intérêts.","Avec 50.00 € de plus par mois : 8 mois","Temps gagné : 4 mois."]},{"label":"mensualité trop faible","inputs":["10000","24","150","50"],"expect":["Mensualité trop faible : la dette ne diminue jamais."],"absent":["Temps gagné"]}]},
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
        id: "s3-c7", type: "mini", title: "Mini-projet 3.7 · Le jeu de la vie de Conway",
        prompt: "**Mise en situation**\nUn musée des sciences prépare une exposition sur la vie artificielle. Les médiateurs veulent montrer au public qu'avec deux règles très simples, une grille de cellules produit des formes qui bougent, se reproduisent ou disparaissent, comme des êtres vivants. Ce modèle inventé en 1970 sert encore aujourd'hui pour comprendre la propagation d'épidémies ou de feux de forêt. Il leur manque le moteur de la simulation : c'est ton programme.\n\n**Les mots à connaître**\n- **Automate cellulaire** : une grille de cases (les cellules) dont l'état change à chaque étape selon l'état de leurs voisines.\n- **Génération** : une étape de la simulation : toutes les cellules changent en même temps.\n- **Voisines** : les 8 cases qui touchent une cellule (côtés et diagonales).\n\n**Ce que ton programme doit faire**\nLe jeu de la vie de Conway : une grille de cellules vivantes (`#`) ou mortes (`.`). La grille est une **liste de chaînes** de même longueur. À chaque génération :\n- une cellule vivante avec **2 ou 3** voisines vivantes survit, sinon elle meurt ;\n- une cellule morte avec **exactement 3** voisines vivantes naît.\nLes 8 cases autour comptent ; les bords ne « bouclent » pas.\n\nÉcris `voisines_vivantes(grille, ligne, col)`, `generation_suivante(grille)` (renvoie une **nouvelle** grille) et `population(grille)` (nombre de `#`). Dans VS Code, tu animeras la grille dans le terminal.",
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
        id: "s3-m8", type: "mini", title: "Mini-projet 3.8 · Audit de robustesse de mots de passe",
        prompt: "**Mise en situation**\nDans une PME, le service informatique découvre qu'un tiers des salariés utilisent « azerty » ou « 123456 » comme mot de passe. Une seule fuite suffit pour qu'un pirate entre dans la messagerie de l'entreprise et envoie de fausses factures aux clients. La direction demande un outil simple : noter chaque mot de passe et en proposer un solide à la place. Ton programme fait l'audit et génère des mots de passe vraiment aléatoires.\n\n**Les mots à connaître**\n- **Robustesse** : la résistance d'un mot de passe face à un pirate qui essaie toutes les combinaisons.\n- **Entropie** : une mesure du hasard d'un mot de passe, en bits. Plus elle est haute, plus il faut d'essais pour le deviner.\n- **Module secrets** : le module Python fait pour la sécurité : son hasard est imprévisible, contrairement à random.\n- **Mot de passe commun** : un mot de passe que les pirates essaient en premier, car des millions de gens l'utilisent.\n\n**Ce que ton programme doit faire**\nÉcris un générateur de mots de passe sûr et un testeur :\n- `generer(longueur=16, symboles=True)` : utilise le module `secrets` (fait pour la sécurité, contrairement à `random`) ; le mot de passe contient **au moins** une minuscule, une majuscule, un chiffre (et un symbole de `SYMBOLES` si demandé), puis les caractères sont mélangés. `ValueError` si `longueur < 8` ;\n- `entropie(mdp)` : `len(mdp) × log2(taille de l'alphabet utilisé)`, l'alphabet étant la somme des familles présentes : 26 (minuscules), 26 (majuscules), 10 (chiffres), `len(SYMBOLES)` (symboles). Arrondi à 1 décimale, 0 pour un mot de passe vide ;\n- `noter(mdp)` : `\"très faible\"` si le mot de passe (en minuscules) est dans `COMMUNS`, sinon selon l'entropie : < 40 `\"faible\"`, < 60 `\"moyen\"`, < 80 `\"fort\"`, sinon `\"excellent\"`.",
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
        id: "s3-m9",
        type: "mini",
        title: "Mini-projet 3.9 · Nettoyage d'un fichier clients",
        prompt: "**Mise en situation**\nUne agence de voyages veut envoyer sa newsletter et des SMS de rappel à ses 3 000 clients. Mais son fichier a été rempli à la main pendant des années : noms en majuscules ou minuscules, e-mails mal tapés, numéros écrits de dix façons différentes, et des clients en double. Résultat : des messages qui n'arrivent jamais, d'autres envoyés deux fois, et une image peu professionnelle. Avant toute campagne, les entreprises « nettoient » leurs données : c'est ce que fait ton programme.\n\n**Les mots à connaître**\n- **Nettoyage de données** : corriger, uniformiser et dédoublonner des données avant de les utiliser. C'est une grande partie du travail d'un data analyst.\n- **Doublon** : la même personne présente deux fois dans un fichier.\n- **Format international** : un numéro écrit avec l'indicatif du pays : `+33612345678` pour le 06 12 34 56 78 français.\n- **Tuple** : une suite de valeurs fixe, écrite entre parenthèses, comme `(\"Awa Diop\", \"awa@mail.fr\", \"0612345678\")`.\n\n**Ce que ton programme doit faire**\nÉcris quatre fonctions :\n- `nettoyer_nom(nom)` : retire les espaces en trop et met une majuscule à chaque partie, y compris après un tiret : `\"  jean-pierre   DUPONT \"` → `\"Jean-Pierre Dupont\"` ;\n- `nettoyer_email(email)` : retire les espaces autour et passe en minuscules. Renvoie `\"\"` si l'adresse n'a pas **exactement un** `@`, si la partie avant le `@` est vide, ou si le domaine (après le `@`) ne contient pas de point, ou commence ou finit par un point ;\n- `nettoyer_telephone(tel)` : garde seulement les chiffres. Si le numéro commence par `+33`, enlève les deux chiffres `33` ; sinon s'il commence par `0033`, enlève ces quatre chiffres ; sinon s'il fait 10 chiffres et commence par `0`, enlève le `0`. Il doit rester **9 chiffres** : renvoie `\"+33\"` suivi de ces chiffres, sinon `\"\"` ;\n- `nettoyer_clients(clients)` : reçoit une liste de tuples `(nom, email, telephone)` et renvoie une **nouvelle** liste de tuples nettoyés. Un client dont l'e-mail est invalide est retiré ; si un e-mail apparaît plusieurs fois, seul le **premier** client est gardé.",
        starter: "\n",
        hints: ["Pour un nom : `for mot in nom.split():` découpe sur les espaces (même multiples), puis `\"-\".join(...)` recolle les morceaux d'un prénom composé.","Pour garder les chiffres : `for c in tel: if c.isdigit(): chiffres += c`.","Pour les doublons, garde une liste `vus` des e-mails déjà rencontrés et utilise `continue` pour passer au client suivant."],
        solution: "def nettoyer_nom(nom):\n    parties = []\n    for mot in nom.split():\n        morceaux = [m.capitalize() for m in mot.split(\"-\")]\n        parties.append(\"-\".join(morceaux))\n    return \" \".join(parties)\n\n\ndef nettoyer_email(email):\n    email = email.strip().lower()\n    if email.count(\"@\") != 1:\n        return \"\"\n    utilisateur, domaine = email.split(\"@\")\n    if utilisateur == \"\" or \".\" not in domaine or domaine.startswith(\".\") or domaine.endswith(\".\"):\n        return \"\"\n    return email\n\n\ndef nettoyer_telephone(tel):\n    tel = tel.strip()\n    chiffres = \"\"\n    for c in tel:\n        if c.isdigit():\n            chiffres += c\n    if tel.startswith(\"+33\"):\n        chiffres = chiffres[2:]\n    elif chiffres.startswith(\"0033\"):\n        chiffres = chiffres[4:]\n    elif chiffres.startswith(\"0\") and len(chiffres) == 10:\n        chiffres = chiffres[1:]\n    if len(chiffres) != 9:\n        return \"\"\n    return \"+33\" + chiffres\n\n\ndef nettoyer_clients(clients):\n    propres = []\n    vus = []\n    for nom, email, tel in clients:\n        email = nettoyer_email(email)\n        if email == \"\" or email in vus:\n            continue\n        vus.append(email)\n        propres.append((nettoyer_nom(nom), email, nettoyer_telephone(tel)))\n    return propres\n",
        test: {"kind":"func","cases":[{"call":"nettoyer_nom('  jean-pierre   DUPONT ')","expect":"'Jean-Pierre Dupont'"},{"call":"nettoyer_nom('awa diop')","expect":"'Awa Diop'"},{"call":"nettoyer_email(' Awa.Diop@Gmail.COM ')","expect":"'awa.diop@gmail.com'"},{"call":"[nettoyer_email('awa@gmail'), nettoyer_email('a@@b.fr'), nettoyer_email('@mail.fr'), nettoyer_email('awa@.fr')]","expect":"['', '', '', '']"},{"call":"[nettoyer_telephone(t) for t in ['06 12 34 56 78', '06.12.34.56.78', '+33 6 12 34 56 78', '0033612345678']]","expect":"['+33612345678'] * 4"},{"call":"[nettoyer_telephone('12345'), nettoyer_telephone('')]","expect":"['', '']"},{"call":"nettoyer_clients([('awa diop', 'AWA@mail.fr', '0612345678'), ('Awa Diop', 'awa@mail.fr ', '06 12 34 56 78'), ('marc', 'marc@x', '0700000000'), ('léa martin', 'lea@mail.fr', '')])","expect":"[('Awa Diop', 'awa@mail.fr', '+33612345678'), ('Léa Martin', 'lea@mail.fr', '')]"}]},
      },
      {
        id: "s3-m10",
        type: "mini",
        title: "Mini-projet 3.10 · Correspondance CV et offre d'emploi",
        prompt: "**Mise en situation**\nDans les grandes entreprises, les CV ne sont souvent pas lus d'abord par un humain : un logiciel de recrutement les trie selon les mots-clés de l'offre. Une candidate très compétente peut être écartée simplement parce que son CV n'emploie pas les bons mots. Ton programme reproduit ce tri : il donne un score de correspondance et liste les compétences de l'offre absentes du CV, pour que le candidat sache quoi mettre en avant (si, bien sûr, il les possède).\n\n**Les mots à connaître**\n- **ATS** : Applicant Tracking System, le logiciel de suivi des candidatures qui filtre les CV par mots-clés.\n- **Mot-clé** : un mot important d'un texte, comme une compétence (Python, SQL, Docker).\n- **Mots vides** : les petits mots sans intérêt pour l'analyse (les, pour, avec…) que l'on ignore.\n- **Score de correspondance** : le pourcentage des mots-clés de l'offre que l'on retrouve dans le CV.\n\n**Ce que ton programme doit faire**\nLes constantes `MOTS_VIDES` (une liste) et `PONCTUATION` (une chaîne) sont fournies. Écris :\n- `mots_cles(texte)` : met le texte en minuscules, remplace chaque signe de `PONCTUATION` par un espace, découpe en mots et renvoie la liste des mots d'**au moins 3 lettres**, absents de `MOTS_VIDES`, **sans doublon** et dans l'ordre d'apparition ;\n- `score_correspondance(cv, offre)` : le pourcentage des mots-clés de l'offre présents dans les mots-clés du CV, arrondi à l'entier avec `round` (0 si l'offre n'a aucun mot-clé) ;\n- `competences_manquantes(cv, offre)` : la liste des mots-clés de l'offre absents du CV, dans l'ordre de l'offre ;\n- `verdict(score)` : `\"Profil très adapté\"` à partir de 75, `\"Profil intéressant\"` à partir de 50, sinon `\"Profil éloigné\"`.",
        starter: "MOTS_VIDES = [\"les\", \"des\", \"une\", \"pour\", \"avec\", \"dans\", \"sur\", \"par\", \"est\", \"aux\", \"vous\",\n              \"nous\", \"qui\", \"que\", \"son\", \"ses\", \"leur\", \"plus\", \"nos\", \"votre\", \"notre\", \"and\",\n              \"recherchons\", \"cherchons\", \"maîtrisant\", \"maîtrise\", \"expérience\", \"profil\", \"poste\"]\nPONCTUATION = \",.;:!?()/'\\\"\"\n\n\n",
        hints: ["Pour la ponctuation : `for signe in PONCTUATION: texte = texte.replace(signe, \" \")`.","Pour éviter les doublons : `if mot not in resultat: resultat.append(mot)`.","Une compréhension écrit `competences_manquantes` en une ligne : `[m for m in mots_cles(offre) if m not in presents]`."],
        solution: "MOTS_VIDES = [\"les\", \"des\", \"une\", \"pour\", \"avec\", \"dans\", \"sur\", \"par\", \"est\", \"aux\", \"vous\",\n              \"nous\", \"qui\", \"que\", \"son\", \"ses\", \"leur\", \"plus\", \"nos\", \"votre\", \"notre\", \"and\",\n              \"recherchons\", \"cherchons\", \"maîtrisant\", \"maîtrise\", \"expérience\", \"profil\", \"poste\"]\nPONCTUATION = \",.;:!?()/'\\\"\"\n\n\ndef mots_cles(texte):\n    texte = texte.lower()\n    for signe in PONCTUATION:\n        texte = texte.replace(signe, \" \")\n    resultat = []\n    for mot in texte.split():\n        if len(mot) >= 3 and mot not in MOTS_VIDES and mot not in resultat:\n            resultat.append(mot)\n    return resultat\n\n\ndef score_correspondance(cv, offre):\n    demandes = mots_cles(offre)\n    if not demandes:\n        return 0\n    presents = mots_cles(cv)\n    trouves = 0\n    for mot in demandes:\n        if mot in presents:\n            trouves += 1\n    return round(trouves / len(demandes) * 100)\n\n\ndef competences_manquantes(cv, offre):\n    presents = mots_cles(cv)\n    return [mot for mot in mots_cles(offre) if mot not in presents]\n\n\ndef verdict(score):\n    if score >= 75:\n        return \"Profil très adapté\"\n    if score >= 50:\n        return \"Profil intéressant\"\n    return \"Profil éloigné\"\n",
        test: {"kind":"func","cases":[{"call":"mots_cles('Nous recherchons un développeur Python maîtrisant Django, Docker, SQL et les tests automatisés.')","expect":"['développeur', 'python', 'django', 'docker', 'sql', 'tests', 'automatisés']"},{"call":"mots_cles('Python, python et PYTHON !')","expect":"['python']"},{"call":"score_correspondance('Développeur Python, SQL et Git. Expérience avec Django et les API REST.', 'Nous recherchons un développeur Python maîtrisant Django, Docker, SQL et les tests automatisés.')","expect":"57"},{"call":"competences_manquantes('Développeur Python, SQL et Git. Expérience avec Django et les API REST.', 'Nous recherchons un développeur Python maîtrisant Django, Docker, SQL et les tests automatisés.')","expect":"['docker', 'tests', 'automatisés']"},{"call":"score_correspondance('Python', 'et les')","expect":"0"},{"call":"[verdict(80), verdict(75), verdict(57), verdict(49)]","expect":"['Profil très adapté', 'Profil très adapté', 'Profil intéressant', 'Profil éloigné']"}]},
      },
      {
        id: "s3-m11",
        type: "mini",
        title: "Mini-projet 3.11 · Générateur d'adresses e-mail professionnelles",
        prompt: "**Mise en situation**\nUne start-up accueille 40 nouveaux salariés en septembre. Le responsable informatique crée les adresses e-mail à la main : certaines ont des accents qui empêchent les messages d'arriver, et deux salariés homonymes se sont retrouvés avec la même adresse, recevant le courrier l'un de l'autre. Ton programme génère automatiquement des adresses propres et uniques, comme le font les outils d'administration des entreprises.\n\n**Les mots à connaître**\n- **Adresse professionnelle** : une adresse au nom de l'entreprise, souvent sous la forme prenom.nom@entreprise.fr.\n- **Homonymes** : deux personnes qui portent le même prénom et le même nom.\n- **Caractère accentué** : une lettre comme é ou ç. Beaucoup de systèmes de messagerie les refusent dans une adresse.\n- **Domaine** : la partie après le @ : le nom de l'entreprise sur Internet.\n\n**Ce que ton programme doit faire**\nLes chaînes `AVEC` (lettres accentuées) et `SANS` (les mêmes sans accent, à la même position) sont fournies. Écris :\n- `sans_accents(texte)` : remplace chaque lettre de `AVEC` par la lettre de `SANS` à la même position (`AVEC.find(c)` donne la position, -1 si absente) ;\n- `identifiant(prenom, nom)` : en minuscules et sans accents ; dans le prénom, les espaces deviennent des tirets ; dans le nom, les espaces et apostrophes (`'` et `’`) disparaissent. Renvoie `prenom.nom` : `identifiant(\"Élodie\", \"Le Gall\")` → `\"elodie.legall\"` ;\n- `generer_emails(personnes, domaine)` : reçoit une liste de tuples `(prenom, nom)` et renvoie la liste des adresses. Si un identifiant est déjà pris, ajoute `2`, puis `3`, etc. : `awa.diop@entreprise.fr`, `awa.diop2@entreprise.fr`…",
        starter: "AVEC = \"àâäéèêëîïôöùûüÿç\"\nSANS = \"aaaeeeeiioouuuyc\"\n\n\n",
        hints: ["`position = AVEC.find(c)` puis `if position >= 0: resultat += SANS[position]`.","Garde une liste `deja_pris` des identifiants déjà attribués.","Pour un homonyme : `while candidat in deja_pris: candidat = base + str(numero)` puis `numero += 1`."],
        solution: "AVEC = \"àâäéèêëîïôöùûüÿç\"\nSANS = \"aaaeeeeiioouuuyc\"\n\n\ndef sans_accents(texte):\n    resultat = \"\"\n    for c in texte:\n        position = AVEC.find(c)\n        if position >= 0:\n            resultat += SANS[position]\n        else:\n            resultat += c\n    return resultat\n\n\ndef identifiant(prenom, nom):\n    prenom = sans_accents(prenom.strip().lower()).replace(\" \", \"-\")\n    nom = sans_accents(nom.strip().lower())\n    for signe in [\" \", \"'\", \"’\"]:\n        nom = nom.replace(signe, \"\")\n    return prenom + \".\" + nom\n\n\ndef generer_emails(personnes, domaine):\n    emails = []\n    deja_pris = []\n    for prenom, nom in personnes:\n        base = identifiant(prenom, nom)\n        candidat = base\n        numero = 2\n        while candidat in deja_pris:\n            candidat = base + str(numero)\n            numero += 1\n        deja_pris.append(candidat)\n        emails.append(candidat + \"@\" + domaine)\n    return emails\n",
        test: {"kind":"func","cases":[{"call":"sans_accents('Noël à Besançon')","expect":"'Noel a Besancon'"},{"call":"identifiant('Élodie', 'Le Gall')","expect":"'elodie.legall'"},{"call":"identifiant('Jean Marc', \"D'Arc\")","expect":"'jean-marc.darc'"},{"call":"identifiant(' AWA ', 'DIOP')","expect":"'awa.diop'"},{"call":"generer_emails([('Awa', 'Diop'), ('awa', 'DIOP'), ('Awa', 'Diop'), ('Noël', 'Bénard')], 'entreprise.fr')","expect":"['awa.diop@entreprise.fr', 'awa.diop2@entreprise.fr', 'awa.diop3@entreprise.fr', 'noel.benard@entreprise.fr']"},{"call":"generer_emails([], 'x.fr')","expect":"[]"}]},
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
        prompt: "**Mise en situation**\nUne plateforme de vidéo à la demande indépendante perd des abonnés chaque mois. Les sondages sont clairs : les utilisateurs ne trouvent pas quoi regarder et finissent par partir chez un concurrent. Les grandes plateformes, elles, proposent des films « pour toi » en comparant tes goûts à ceux des personnes qui te ressemblent. Ton programme est ce moteur de recommandation, dans sa version la plus simple et la plus utilisée : le filtrage collaboratif.\n\n**Les mots à connaître**\n- **Système de recommandation** : un programme qui propose à chaque utilisateur des contenus susceptibles de lui plaire.\n- **Filtrage collaboratif** : recommander ce qu'ont aimé les utilisateurs aux goûts proches des tiens.\n- **Indice de Jaccard** : la ressemblance entre deux ensembles : éléments en commun divisés par l'ensemble des éléments. 1 = identiques, 0 = rien en commun.\n- **Ensemble (set)** : une collection sans doublon, idéale pour calculer ce qui est commun ou différent.\n\n**Ce que ton programme doit faire**\nRecommander des films comme une plateforme de streaming, avec des **dictionnaires** et des **ensembles**. Les notes sont un dictionnaire `utilisateur → {film: note sur 5}`.\n- `aimes(notes, utilisateur)` : l'**ensemble** des films notés 4 ou plus ;\n- `similarite(notes, a, b)` : l'indice de Jaccard entre les films aimés par `a` et par `b` (taille de l'intersection / taille de l'union), arrondi à 2 décimales, 0 si l'union est vide ;\n- `recommander(notes, utilisateur, n=3)` : pour chaque autre utilisateur, chaque film qu'il aime et que `utilisateur` **n'a pas noté** reçoit un score égal à leur similarité. Renvoie les `n` films de meilleur score (score strictement positif), triés par score décroissant puis par titre.",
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
        prompt: "**Mise en situation**\nUn club de radioamateurs forme des bénévoles aux communications de secours, utilisées quand les réseaux téléphoniques tombent en panne lors d'une catastrophe. Le morse reste le moyen le plus fiable de passer un message avec un signal très faible. Les élèves ont besoin d'un outil pour vérifier leurs traductions dans les deux sens. Ton traducteur s'appuie sur un dictionnaire, la structure idéale pour associer chaque lettre à son code.\n\n**Les mots à connaître**\n- **Code morse** : un alphabet fait de signaux courts (.) et longs (-), inventé pour le télégraphe.\n- **Dictionnaire** : une table qui associe une clé (la lettre) à une valeur (son code).\n- **Dictionnaire inverse** : le même tableau dans l'autre sens : du code vers la lettre.\n\n**Ce que ton programme doit faire**\nTraduis du texte en morse et inversement avec un **dictionnaire** (fourni) et son **inverse** (à construire avec une compréhension) :\n- `vers_morse(texte)` : chaque caractère connu devient son code, séparé par **un espace** ; les mots sont séparés par ` / `. Les majuscules sont acceptées, les accents sont d'abord retirés avec le dictionnaire `ACCENTS` (`é` → `e`), les caractères inconnus sont ignorés ;\n- `depuis_morse(code)` : l'inverse, en minuscules ; un code inconnu devient `?` ;\n- `INVERSE` : le dictionnaire code → lettre.",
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
        id: "s4-m11",
        type: "mini",
        title: "Mini-projet 4.11 · Gestion de stock d'une boutique",
        prompt: "**Mise en situation**\nUne épicerie fine vend aussi en ligne. Le gérant suit son stock sur un cahier : un client commande un produit qui n'existe plus en rayon, la commande est annulée et le client laisse un avis négatif. À l'inverse, certains produits dorment en réserve sans que personne ne le sache. Un logiciel de gestion de stock évite ces deux problèmes : ton programme en écrit le cœur avec un dictionnaire produit → quantité.\n\n**Les mots à connaître**\n- **Stock** : les produits disponibles dans la boutique ou l'entrepôt, et leur quantité.\n- **Entrée / sortie de stock** : une livraison du fournisseur ajoute des produits ; une vente en retire.\n- **Rupture de stock** : quand un produit n'est plus disponible.\n- **Seuil d'alerte** : la quantité minimale en dessous de laquelle il faut recommander le produit.\n- **Valeur du stock** : ce que vaut tout le stock : quantité × prix, pour chaque produit.\n\n**Ce que ton programme doit faire**\nLe stock est un dictionnaire `produit → quantité`. Écris :\n- `entree(stock, produit, quantite)` : ajoute la quantité (le produit peut être nouveau). `ValueError` si la quantité est ≤ 0 ;\n- `sortie(stock, produit, quantite)` : retire la quantité. `ValueError` si la quantité est ≤ 0, ou si le produit est absent ou en quantité insuffisante (le stock ne change pas). Un produit à 0 reste dans le dictionnaire ;\n- `alertes(stock, seuils, seuil_defaut=5)` : la liste **triée** des produits dont la quantité est **inférieure ou égale** à leur seuil (`seuils` est un dictionnaire ; un produit absent de `seuils` utilise `seuil_defaut`) ;\n- `valeur_stock(stock, prix)` : la somme de quantité × prix (un produit sans prix compte pour 0), arrondie à 2 décimales.",
        starter: "\n",
        hints: ["`stock.get(produit, 0)` renvoie 0 si le produit n'existe pas encore.","Pour lever l'erreur : `raise ValueError(\"Stock insuffisant.\")`.","`for produit, quantite in stock.items():` parcourt le dictionnaire."],
        solution: "def entree(stock, produit, quantite):\n    if quantite <= 0:\n        raise ValueError(\"La quantité doit être positive.\")\n    stock[produit] = stock.get(produit, 0) + quantite\n\n\ndef sortie(stock, produit, quantite):\n    if quantite <= 0:\n        raise ValueError(\"La quantité doit être positive.\")\n    if stock.get(produit, 0) < quantite:\n        raise ValueError(\"Stock insuffisant.\")\n    stock[produit] -= quantite\n\n\ndef alertes(stock, seuils, seuil_defaut=5):\n    return sorted(p for p, q in stock.items() if q <= seuils.get(p, seuil_defaut))\n\n\ndef valeur_stock(stock, prix):\n    total = 0\n    for produit, quantite in stock.items():\n        total += quantite * prix.get(produit, 0)\n    return round(total, 2)\n",
        test: {"kind":"func","cases":[{"call":"s","setup":"s = {'cafe': 10}\nentree(s, 'cafe', 5)\nentree(s, 'the', 3)","expect":"{'cafe': 15, 'the': 3}"},{"call":"s","setup":"s = {'cafe': 4, 'the': 2}\nsortie(s, 'cafe', 4)","expect":"{'cafe': 0, 'the': 2}"},{"call":"sortie(s, 'cafe', 5)","setup":"s = {'cafe': 4}","raises":"ValueError"},{"call":"sortie(s, 'miel', 1)","setup":"s = {'cafe': 4}","raises":"ValueError"},{"call":"entree(s, 'cafe', 0)","setup":"s = {}","raises":"ValueError"},{"call":"alertes({'cafe': 2, 'the': 8, 'miel': 5, 'sel': 20}, {'the': 10})","expect":"['cafe', 'miel', 'the']"},{"call":"valeur_stock({'cafe': 3, 'the': 2, 'sel': 4}, {'cafe': 7.5, 'the': 4.2})","expect":"30.9"}]},
      },
      {
        id: "s4-m12",
        type: "mini",
        title: "Mini-projet 4.12 · Analyse de paniers d'achat",
        prompt: "**Mise en situation**\nUne chaîne de supérettes veut augmenter son panier moyen sans baisser ses prix. Les grands sites marchands affichent « les clients qui ont acheté ceci ont aussi acheté… » et vendent ainsi beaucoup plus. La chaîne a l'historique de ses tickets de caisse, mais personne ne sait l'exploiter : elle place ses produits au hasard dans les rayons. Ton programme analyse les paniers et révèle les produits achetés ensemble, pour mieux les placer et les recommander.\n\n**Les mots à connaître**\n- **Panier** : la liste des produits d'un même ticket de caisse.\n- **Analyse de panier** : une technique de data mining qui repère les produits souvent achetés ensemble.\n- **Paire** : deux produits différents présents dans le même panier, notée `(a, b)` avec a avant b dans l'ordre alphabétique.\n- **Support** : le pourcentage des paniers qui contiennent les deux produits.\n\n**Ce que ton programme doit faire**\nUn panier est une liste de produits (un produit peut y figurer deux fois). Écris :\n- `paires(panier)` : l'**ensemble** des tuples `(a, b)` de produits différents du panier, avec `a < b` (ordre alphabétique) ;\n- `compter_paires(paniers)` : un dictionnaire `paire → nombre de paniers` qui contiennent cette paire ;\n- `achetes_avec(paniers, produit, n=3)` : les `n` produits le plus souvent achetés avec `produit`, sous forme de liste de tuples `(autre, nombre)`, triée par nombre décroissant puis par nom ;\n- `support(paniers, a, b)` : le pourcentage des paniers qui contiennent `a` et `b`, arrondi à 1 décimale (0.0 s'il n'y a aucun panier).",
        starter: "\n",
        hints: ["`sorted(set(panier))` retire les doublons et trie les produits : il suffit ensuite de deux boucles `for i` / `for j in range(i + 1, ...)`.","`contenu - {produit}` donne les autres produits du panier.","Pour trier par nombre décroissant puis par nom, trie des tuples `(-nombre, autre)`."],
        solution: "def paires(panier):\n    produits = sorted(set(panier))\n    resultat = set()\n    for i in range(len(produits)):\n        for j in range(i + 1, len(produits)):\n            resultat.add((produits[i], produits[j]))\n    return resultat\n\n\ndef compter_paires(paniers):\n    compte = {}\n    for panier in paniers:\n        for paire in paires(panier):\n            compte[paire] = compte.get(paire, 0) + 1\n    return compte\n\n\ndef achetes_avec(paniers, produit, n=3):\n    compte = {}\n    for panier in paniers:\n        contenu = set(panier)\n        if produit in contenu:\n            for autre in contenu - {produit}:\n                compte[autre] = compte.get(autre, 0) + 1\n    classement = sorted((-nombre, autre) for autre, nombre in compte.items())\n    return [(autre, -nombre) for nombre, autre in classement[:n]]\n\n\ndef support(paniers, a, b):\n    if not paniers:\n        return 0.0\n    ensemble = sum(1 for panier in paniers if a in panier and b in panier)\n    return round(ensemble / len(paniers) * 100, 1)\n",
        test: {"kind":"func","cases":[{"call":"sorted(paires(['pain', 'lait', 'pain', 'beurre']))","expect":"[('beurre', 'lait'), ('beurre', 'pain'), ('lait', 'pain')]"},{"call":"paires(['pain'])","expect":"set()"},{"call":"compter_paires(P)[('beurre', 'pain')]","setup":"P = [['pain', 'beurre', 'lait'], ['pain', 'beurre'], ['pain', 'confiture', 'beurre'], ['lait', 'cafe'], ['pain', 'lait', 'pain']]","expect":"3"},{"call":"len(compter_paires(P))","setup":"P = [['pain', 'beurre', 'lait'], ['pain', 'beurre'], ['pain', 'confiture', 'beurre'], ['lait', 'cafe'], ['pain', 'lait', 'pain']]","expect":"6"},{"call":"achetes_avec(P, 'pain')","setup":"P = [['pain', 'beurre', 'lait'], ['pain', 'beurre'], ['pain', 'confiture', 'beurre'], ['lait', 'cafe'], ['pain', 'lait', 'pain']]","expect":"[('beurre', 3), ('lait', 2), ('confiture', 1)]"},{"call":"achetes_avec(P, 'pain', 1)","setup":"P = [['pain', 'beurre', 'lait'], ['pain', 'beurre'], ['pain', 'confiture', 'beurre'], ['lait', 'cafe'], ['pain', 'lait', 'pain']]","expect":"[('beurre', 3)]"},{"call":"[support(P, 'pain', 'beurre'), support(P, 'cafe', 'pain'), support([], 'a', 'b')]","setup":"P = [['pain', 'beurre', 'lait'], ['pain', 'beurre'], ['pain', 'confiture', 'beurre'], ['lait', 'cafe'], ['pain', 'lait', 'pain']]","expect":"[60.0, 0.0, 0.0]"}]},
      },
      {
        id: "s4-m13",
        type: "mini",
        title: "Mini-projet 4.13 · Fusion de carnets de contacts",
        prompt: "**Mise en situation**\nDeux commerciaux d'une même entreprise partent, et leurs carnets de contacts clients doivent être réunis dans le logiciel de l'équipe. Si on copie tout bêtement, certains clients apparaissent deux fois avec des numéros différents, et personne ne sait lequel appeler. Les outils de gestion de la relation client font cette fusion avec soin : ils repèrent les contacts communs, ceux qui n'existent que d'un côté et les conflits. Ton programme le fait avec des ensembles.\n\n**Les mots à connaître**\n- **Carnet de contacts** : ici, un dictionnaire `nom → numéro de téléphone`.\n- **Intersection** : ce qui est commun à deux ensembles (opérateur `&`).\n- **Différence** : ce qui est dans le premier ensemble mais pas dans le second (opérateur `-`).\n- **Conflit** : un même contact avec deux numéros différents.\n\n**Ce que ton programme doit faire**\nÉcris, avec des **ensembles** :\n- `communs(a, b)` : la liste **triée** des noms présents dans les deux carnets ;\n- `seulement_dans(a, b)` : la liste triée des noms de `a` absents de `b` ;\n- `conflits(a, b)` : un dictionnaire `nom → (numéro dans a, numéro dans b)` pour les contacts communs dont les numéros diffèrent ;\n- `fusionner(a, b)` : un **nouveau** dictionnaire avec tous les contacts ; en cas de conflit, le numéro de `a` (le carnet principal) l'emporte. Les deux carnets d'origine ne doivent pas être modifiés.",
        starter: "\n",
        hints: ["`set(a)` donne l'ensemble des clés d'un dictionnaire.","`set(a) & set(b)` : les noms communs ; `set(a) - set(b)` : ceux qui ne sont que dans `a`.","Pour fusionner : `resultat = dict(b)` (une copie), puis `resultat.update(a)`."],
        solution: "def communs(a, b):\n    return sorted(set(a) & set(b))\n\n\ndef seulement_dans(a, b):\n    return sorted(set(a) - set(b))\n\n\ndef conflits(a, b):\n    return {nom: (a[nom], b[nom]) for nom in communs(a, b) if a[nom] != b[nom]}\n\n\ndef fusionner(a, b):\n    resultat = dict(b)\n    resultat.update(a)\n    return resultat\n",
        test: {"kind":"func","cases":[{"call":"communs(A, B)","setup":"A = {'Awa': '0611', 'Marc': '0622', 'Léa': '0633'}\nB = {'Marc': '0699', 'Léa': '0633', 'Tom': '0644'}","expect":"['Léa', 'Marc']"},{"call":"[seulement_dans(A, B), seulement_dans(B, A)]","setup":"A = {'Awa': '0611', 'Marc': '0622', 'Léa': '0633'}\nB = {'Marc': '0699', 'Léa': '0633', 'Tom': '0644'}","expect":"[['Awa'], ['Tom']]"},{"call":"conflits(A, B)","setup":"A = {'Awa': '0611', 'Marc': '0622', 'Léa': '0633'}\nB = {'Marc': '0699', 'Léa': '0633', 'Tom': '0644'}","expect":"{'Marc': ('0622', '0699')}"},{"call":"fusionner(A, B)","setup":"A = {'Awa': '0611', 'Marc': '0622', 'Léa': '0633'}\nB = {'Marc': '0699', 'Léa': '0633', 'Tom': '0644'}","expect":"{'Awa': '0611', 'Marc': '0622', 'Léa': '0633', 'Tom': '0644'}"},{"call":"[A, B]","setup":"A = {'Awa': '0611', 'Marc': '0622', 'Léa': '0633'}\nB = {'Marc': '0699', 'Léa': '0633', 'Tom': '0644'}\nfusionner(A, B)","expect":"[{'Awa': '0611', 'Marc': '0622', 'Léa': '0633'}, {'Marc': '0699', 'Léa': '0633', 'Tom': '0644'}]"},{"call":"conflits({}, B)","setup":"A = {'Awa': '0611', 'Marc': '0622', 'Léa': '0633'}\nB = {'Marc': '0699', 'Léa': '0633', 'Tom': '0644'}","expect":"{}"}]},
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
        id: "s5-c8", type: "mini", title: "Mini-projet 5.9 · Chatbot de service client",
        prompt: "**Mise en situation**\nLe service client d'un site de vente en ligne reçoit 800 messages par jour, dont la moitié posent les mêmes questions : horaires, suivi de commande, remboursement. Les clients attendent jusqu'à deux jours une réponse qui tient en une phrase, et les conseillers n'ont plus le temps pour les vrais problèmes. Un chatbot qui reconnaît l'intention du client et répond tout de suite règle ce problème. Ton programme en construit le cœur, découpé en petites fonctions.\n\n**Les mots à connaître**\n- **Chatbot** : un programme qui dialogue avec un utilisateur par écrit.\n- **Intention** : ce que veut vraiment l'utilisateur (« suivre ma commande »), quelle que soit sa façon de l'écrire.\n- **Mot-clé déclencheur** : un mot qui signale une intention : « colis », « livraison » → suivi de commande.\n- **Fonction** : un bloc de code nommé et réutilisable, qui reçoit des paramètres et renvoie un résultat.\n\n**Ce que ton programme doit faire**\nUn petit assistant qui comprend l'**intention** d'une phrase, découpé en fonctions :\n- `nettoyer(phrase)` : minuscules, et la ponctuation `?!.,;:'` remplacée par des espaces ; renvoie la **liste des mots** ;\n- `detecter_intention(phrase)` : pour chaque intention du dictionnaire `INTENTIONS`, compte combien de ses mots-clés apparaissent dans la phrase ; renvoie l'intention qui en a le plus (la première du dictionnaire en cas d'égalité), ou `\"inconnu\"` si aucun mot-clé n'apparaît ;\n- `repondre(phrase, heure=\"12:00\")` : la réponse de `REPONSES` pour cette intention ; pour `\"heure\"`, renvoie `\"Il est 14:05.\"` avec l'heure reçue.",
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
        id: "s5-m10", type: "mini", title: "Mini-projet 5.10 · Jeu du mot en 6 essais",
        prompt: "**Mise en situation**\nUne application d'apprentissage du français veut un jeu quotidien pour faire revenir ses utilisateurs chaque jour : deviner un mot de 5 lettres en 6 essais, avec des indices de couleur. Ce type de jeu a conquis des millions de joueurs parce que ses règles tiennent en une phrase. Le plus délicat est l'évaluation d'une proposition, surtout quand une lettre apparaît deux fois. Ton programme écrit cette mécanique avec des fonctions bien séparées.\n\n**Les mots à connaître**\n- **Bien placée** : la lettre est dans le mot, à cette position exacte (case verte).\n- **Mal placée** : la lettre est dans le mot, mais à une autre position (case jaune).\n- **Absente** : la lettre n'est pas dans le mot, ou plus assez de fois (case noire).\n\n**Ce que ton programme doit faire**\nRecrée la mécanique d'un jeu de mot caché en 5 lettres et 6 essais :\n- `evaluer(proposition, secret)` : une chaîne de 5 symboles : `🟩` bonne lettre bien placée, `🟨` lettre présente ailleurs, `⬛` absente. **Attention aux doublons** : on marque d'abord les 🟩, puis chaque 🟨 « consomme » une occurrence restante de la lettre dans le secret ;\n- `est_valide(proposition, dictionnaire)` : 5 lettres, et présente dans le dictionnaire (en minuscules) ;\n- `compatibles(candidats, proposition, retour)` : les candidats qui auraient donné exactement ce `retour` : c'est le cœur d'un **solveur** automatique ;\n- `partie(secret, essais)` : renvoie la liste des retours, jusqu'à trouver le secret ou épuiser **6** essais.",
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
        id: "s5-m11", type: "mini", title: "Mini-projet 5.11 · Convertisseur binaire, décimal, hexadécimal",
        prompt: "**Mise en situation**\nUn technicien réseau débutant doit lire des adresses IP en binaire, des couleurs de site web en hexadécimal (#FF5733) et des droits de fichiers en octal. Il convertit à la main, se trompe, et configure mal un routeur : une partie des postes de l'entreprise perd Internet pendant une heure. Tous les développeurs rencontrent ces bases. Ton convertisseur montre comment elles fonctionnent vraiment, sans les fonctions toutes faites de Python.\n\n**Les mots à connaître**\n- **Base 10 (décimal)** : notre façon habituelle de compter, avec les chiffres 0 à 9.\n- **Base 2 (binaire)** : la langue des ordinateurs : seulement 0 et 1. `1011` vaut 11.\n- **Base 16 (hexadécimal)** : les chiffres 0 à 9 puis A à F (A = 10, F = 15). Utilisé pour les couleurs et la mémoire.\n- **Division successive** : la méthode pour changer de base : on divise par la base et on garde les restes.\n\n**Ce que ton programme doit faire**\nLes ordinateurs comptent en binaire, les développeurs web en hexadécimal. Écris ton propre convertisseur, **sans** `bin()`, `hex()`, `oct()` ni `format()` :\n- `vers_base(n, base)` : écrit l'entier `n` (positif, négatif ou nul) en base 2 à 36 avec les chiffres `CHIFFRES` (`255`, 16 → `\"FF\"`) ; `ValueError` si la base est hors de 2 à 36 ;\n- `depuis_base(texte, base)` : l'inverse, sans `int(texte, base)` : majuscules ou minuscules acceptées, signe `-` possible ; `ValueError` pour un chiffre qui n'existe pas dans cette base ;\n- `convertir(texte, base_source, base_cible)` ;\n- `couleur_hex(r, g, b)` : `(79, 143, 214)` → `\"#4F8FD6\"` (chaque composante sur 2 chiffres).",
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
      {
        id: "s5-m12",
        type: "mini",
        title: "Mini-projet 5.12 · Validateur de formulaire d'inscription",
        prompt: "**Mise en situation**\nLe formulaire d'inscription d'une plateforme de cours en ligne refuse les inscriptions avec un simple message « Erreur ». Les visiteurs ne savent pas ce qui ne va pas, essaient deux fois puis abandonnent : l'entreprise perd 30 % de ses inscriptions. Un bon formulaire dit précisément quel champ pose problème et pourquoi. Ton programme est ce validateur : une fonction par règle, puis une fonction qui rassemble toutes les erreurs.\n\n**Les mots à connaître**\n- **Formulaire** : la page où l'utilisateur saisit ses informations (e-mail, mot de passe…).\n- **Champ** : une case du formulaire.\n- **Validation** : la vérification de chaque champ avant d'enregistrer le compte.\n- **Caractère spécial** : un signe qui n'est ni une lettre ni un chiffre, comme ! ou #.\n\n**Ce que ton programme doit faire**\nLa chaîne `SPECIAUX` (les caractères spéciaux acceptés) est fournie. Écris :\n- `valider_email(email)` : `True` si l'adresse a exactement un `@`, une partie non vide avant, et un domaine qui contient un point sans commencer ni finir par un point ;\n- `valider_mot_de_passe(mdp)` : la **liste** des problèmes, dans cet ordre : `\"Au moins 8 caractères.\"`, `\"Au moins une majuscule.\"`, `\"Au moins un chiffre.\"`, `\"Au moins un caractère spécial.\"` (liste vide si tout va bien) ;\n- `valider_age(texte)` : `\"L'âge doit être un nombre.\"` si le texte (sans espaces autour) n'est pas un entier, `\"Inscription réservée aux 16 ans et plus.\"` sous 16 ans, `\"Âge invalide.\"` au-delà de 120, sinon `None` ;\n- `valider_telephone(tel)` : `True` si, sans les espaces, il reste 10 chiffres commençant par 0 ;\n- `valider_formulaire(donnees)` : `donnees` est un dictionnaire avec les clés `email`, `mot_de_passe`, `confirmation`, `age` et `telephone`. Renvoie un dictionnaire `champ → liste de messages` contenant **uniquement** les champs en erreur : `email` → `[\"Adresse e-mail invalide.\"]`, `mot_de_passe` → la liste des problèmes, `confirmation` → `[\"Les mots de passe ne correspondent pas.\"]`, `age` → `[message]`, `telephone` → `[\"Numéro de téléphone invalide.\"]` (le téléphone est **facultatif** : vide, il est accepté). Un formulaire parfait donne `{}`.",
        starter: "SPECIAUX = \"!@#$%^&*()-_=+[]{};:,.?/\"\n\n\n",
        hints: ["`any(c.isupper() for c in mdp)` vaut `True` si au moins un caractère est une majuscule.","Chaque fonction ne vérifie qu'une chose : `valider_formulaire` se contente de les appeler et de remplir le dictionnaire.","Pour le téléphone facultatif : `if tel != \"\" and not valider_telephone(tel):`."],
        solution: "SPECIAUX = \"!@#$%^&*()-_=+[]{};:,.?/\"\n\n\ndef valider_email(email):\n    if email.count(\"@\") != 1:\n        return False\n    utilisateur, domaine = email.split(\"@\")\n    return utilisateur != \"\" and \".\" in domaine and not domaine.startswith(\".\") and not domaine.endswith(\".\")\n\n\ndef valider_mot_de_passe(mdp):\n    erreurs = []\n    if len(mdp) < 8:\n        erreurs.append(\"Au moins 8 caractères.\")\n    if not any(c.isupper() for c in mdp):\n        erreurs.append(\"Au moins une majuscule.\")\n    if not any(c.isdigit() for c in mdp):\n        erreurs.append(\"Au moins un chiffre.\")\n    if not any(c in SPECIAUX for c in mdp):\n        erreurs.append(\"Au moins un caractère spécial.\")\n    return erreurs\n\n\ndef valider_age(texte):\n    texte = texte.strip()\n    if not texte.isdigit():\n        return \"L'âge doit être un nombre.\"\n    age = int(texte)\n    if age < 16:\n        return \"Inscription réservée aux 16 ans et plus.\"\n    if age > 120:\n        return \"Âge invalide.\"\n    return None\n\n\ndef valider_telephone(tel):\n    chiffres = tel.replace(\" \", \"\")\n    return len(chiffres) == 10 and chiffres.isdigit() and chiffres.startswith(\"0\")\n\n\ndef valider_formulaire(donnees):\n    erreurs = {}\n    if not valider_email(donnees.get(\"email\", \"\").strip()):\n        erreurs[\"email\"] = [\"Adresse e-mail invalide.\"]\n    problemes = valider_mot_de_passe(donnees.get(\"mot_de_passe\", \"\"))\n    if problemes:\n        erreurs[\"mot_de_passe\"] = problemes\n    if donnees.get(\"confirmation\", \"\") != donnees.get(\"mot_de_passe\", \"\"):\n        erreurs[\"confirmation\"] = [\"Les mots de passe ne correspondent pas.\"]\n    message = valider_age(donnees.get(\"age\", \"\"))\n    if message:\n        erreurs[\"age\"] = [message]\n    tel = donnees.get(\"telephone\", \"\")\n    if tel != \"\" and not valider_telephone(tel):\n        erreurs[\"telephone\"] = [\"Numéro de téléphone invalide.\"]\n    return erreurs\n",
        test: {"kind":"func","cases":[{"call":"[valider_email('awa@mail.fr'), valider_email('awa@mail'), valider_email('a@b@c.fr'), valider_email('@mail.fr')]","expect":"[True, False, False, False]"},{"call":"valider_mot_de_passe('abc')","expect":"['Au moins 8 caractères.', 'Au moins une majuscule.', 'Au moins un chiffre.', 'Au moins un caractère spécial.']"},{"call":"[valider_mot_de_passe('Python2026!'), valider_mot_de_passe('python2026!')]","expect":"[[], ['Au moins une majuscule.']]"},{"call":"[valider_age('dix'), valider_age('15'), valider_age('130'), valider_age(' 19 ')]","expect":"[\"L'âge doit être un nombre.\", 'Inscription réservée aux 16 ans et plus.', 'Âge invalide.', None]"},{"call":"[valider_telephone('06 12 34 56 78'), valider_telephone('6123'), valider_telephone('16 12 34 56 78')]","expect":"[True, False, False]"},{"call":"valider_formulaire(F)","setup":"F = {'email': 'awa@mail.fr', 'mot_de_passe': 'Python2026!', 'confirmation': 'Python2026!', 'age': '19', 'telephone': ''}","expect":"{}"},{"call":"valider_formulaire({'email': 'awa@mail', 'mot_de_passe': 'abc', 'confirmation': 'abd', 'age': '15', 'telephone': '06 12'})","expect":"{'email': ['Adresse e-mail invalide.'], 'mot_de_passe': ['Au moins 8 caractères.', 'Au moins une majuscule.', 'Au moins un chiffre.', 'Au moins un caractère spécial.'], 'confirmation': ['Les mots de passe ne correspondent pas.'], 'age': ['Inscription réservée aux 16 ans et plus.'], 'telephone': ['Numéro de téléphone invalide.']}"}]},
      },
      {
        id: "s5-m13",
        type: "mini",
        title: "Mini-projet 5.13 · Calculateur de bulletin de notes",
        prompt: "**Mise en situation**\nDans un lycée, les professeurs principaux calculent les moyennes du trimestre dans des tableurs différents. Chaque année, des erreurs de coefficient changent la moyenne d'un élève, parfois sa mention au conseil de classe, et les familles contestent. Un calcul automatique, toujours identique, met fin à ces litiges. Ton programme produit le bulletin d'un élève, avec des fonctions réutilisables pour chaque étape.\n\n**Les mots à connaître**\n- **Moyenne pondérée** : une moyenne où certaines notes comptent plus que d'autres : chaque note est multipliée par son coefficient, puis on divise par la somme des coefficients.\n- **Coefficient** : le poids d'une matière : une matière coefficient 4 compte quatre fois plus qu'une matière coefficient 1.\n- **Mention** : la distinction obtenue selon la moyenne : Assez bien (12), Bien (14), Très bien (16).\n\n**Ce que ton programme doit faire**\nÉcris :\n- `moyenne_ponderee(notes)` : `notes` est une liste de tuples `(note, coefficient)`. Renvoie la moyenne pondérée arrondie à 2 décimales, ou `None` si la somme des coefficients vaut 0 (liste vide comprise) ;\n- `mention(moyenne)` : `\"Très bien\"` (≥ 16), `\"Bien\"` (≥ 14), `\"Assez bien\"` (≥ 12), `\"Sans mention\"` (≥ 10), sinon `\"Non admis\"` ;\n- `appreciation(moyenne)` : `\"Excellent trimestre, continuez ainsi.\"` (≥ 14), `\"Trimestre satisfaisant, des progrès sont possibles.\"` (≥ 10), sinon `\"Trimestre difficile, il faut se ressaisir.\"` ;\n- `bulletin(nom, notes, coefs)` : `notes` est un dictionnaire `matière → liste de notes` et `coefs` un dictionnaire `matière → coefficient` (1 si la matière n'y est pas). Renvoie **un texte** (lignes séparées par `\\n`) :\n```\nBulletin de Awa Diop\nMathématiques : 15.50 (coef 4)\nFrançais : 13.00 (coef 3)\nAnglais : non noté\nHistoire : 9.00 (coef 1)\nMoyenne générale : 13.75\nMention : Assez bien\nAppréciation : Trimestre satisfaisant, des progrès sont possibles.\n```\nUne matière sans note s'affiche `non noté` et ne compte pas. Sans aucune note, la fin du bulletin est seulement `Moyenne générale : aucune note`.",
        starter: "\n",
        hints: ["La moyenne générale est une moyenne pondérée des moyennes de matières : construis la liste `(moyenne_matiere, coef)` et réutilise `moyenne_ponderee`.","`coefs.get(matiere, 1)` donne 1 pour une matière sans coefficient.","Construis une liste de lignes, puis `return \"\\n\".join(lignes)`."],
        solution: "def moyenne_ponderee(notes):\n    total = 0\n    coefficients = 0\n    for note, coef in notes:\n        total += note * coef\n        coefficients += coef\n    if coefficients == 0:\n        return None\n    return round(total / coefficients, 2)\n\n\ndef mention(moyenne):\n    if moyenne >= 16:\n        return \"Très bien\"\n    if moyenne >= 14:\n        return \"Bien\"\n    if moyenne >= 12:\n        return \"Assez bien\"\n    if moyenne >= 10:\n        return \"Sans mention\"\n    return \"Non admis\"\n\n\ndef appreciation(moyenne):\n    if moyenne >= 14:\n        return \"Excellent trimestre, continuez ainsi.\"\n    if moyenne >= 10:\n        return \"Trimestre satisfaisant, des progrès sont possibles.\"\n    return \"Trimestre difficile, il faut se ressaisir.\"\n\n\ndef bulletin(nom, notes, coefs):\n    lignes = [f\"Bulletin de {nom}\"]\n    moyennes = []\n    for matiere, liste in notes.items():\n        if not liste:\n            lignes.append(f\"{matiere} : non noté\")\n            continue\n        m = sum(liste) / len(liste)\n        coef = coefs.get(matiere, 1)\n        moyennes.append((m, coef))\n        lignes.append(f\"{matiere} : {m:.2f} (coef {coef})\")\n    generale = moyenne_ponderee(moyennes)\n    if generale is None:\n        lignes.append(\"Moyenne générale : aucune note\")\n        return \"\\n\".join(lignes)\n    lignes.append(f\"Moyenne générale : {generale:.2f}\")\n    lignes.append(f\"Mention : {mention(generale)}\")\n    lignes.append(f\"Appréciation : {appreciation(generale)}\")\n    return \"\\n\".join(lignes)\n",
        test: {"kind":"func","cases":[{"call":"[moyenne_ponderee([(12, 2), (15, 1)]), moyenne_ponderee([]), moyenne_ponderee([(10, 0)])]","expect":"[13.0, None, None]"},{"call":"moyenne_ponderee([(14.5, 3), (8, 2), (17, 1)])","expect":"12.75"},{"call":"[mention(16), mention(15.99), mention(12), mention(10), mention(9.99)]","expect":"['Très bien', 'Bien', 'Assez bien', 'Sans mention', 'Non admis']"},{"call":"[appreciation(14), appreciation(10), appreciation(4)]","expect":"['Excellent trimestre, continuez ainsi.', 'Trimestre satisfaisant, des progrès sont possibles.', 'Trimestre difficile, il faut se ressaisir.']"},{"call":"bulletin('Awa Diop', N, K)","setup":"N = {'Mathématiques': [15, 16], 'Français': [12, 13, 14], 'Anglais': [], 'Histoire': [9]}\nK = {'Mathématiques': 4, 'Français': 3}","expect":"'Bulletin de Awa Diop\\nMathématiques : 15.50 (coef 4)\\nFrançais : 13.00 (coef 3)\\nAnglais : non noté\\nHistoire : 9.00 (coef 1)\\nMoyenne générale : 13.75\\nMention : Assez bien\\nAppréciation : Trimestre satisfaisant, des progrès sont possibles.'"},{"call":"bulletin('Tom', {'Sport': []}, {})","expect":"'Bulletin de Tom\\nSport : non noté\\nMoyenne générale : aucune note'"}]},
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
        id: "s6-c5", type: "projet", title: "Projet 6.6 · Gestionnaire de mots de passe chiffré",
        prompt: "**Mise en situation**\nUn indépendant utilise le même mot de passe partout, noté dans un fichier texte sur son bureau. Le jour où un site qu'il utilise se fait pirater, les attaquants essaient ce mot de passe sur sa banque et sa messagerie : tout tombe en une soirée. Les experts recommandent un mot de passe différent par site, rangé dans un gestionnaire protégé par un seul mot de passe maître. Ton programme construit ce coffre-fort : c'est le projet de fin de la première partie, qui réunit fichiers, JSON et gestion des erreurs.\n\n**Les mots à connaître**\n- **Mot de passe maître** : l'unique mot de passe à retenir : il ouvre le coffre qui contient tous les autres.\n- **Hachage (empreinte)** : une transformation à sens unique : on peut vérifier un mot de passe sans jamais le stocker en clair. Ici avec `hashlib.sha256`.\n- **Sel** : une valeur aléatoire ajoutée avant le hachage, pour que deux mots de passe identiques n'aient pas la même empreinte.\n- **Chiffrer / masquer** : rendre un texte illisible sans la clé. Ici, un « ou exclusif » (XOR) avec une clé tirée du mot de passe maître.\n- **JSON** : un format texte pour enregistrer des listes et des dictionnaires dans un fichier.\n\n**Ce que ton programme doit faire**\nUn coffre-fort de mots de passe en fichier JSON, protégé par un mot de passe maître. Le fichier contient `{\"sel\": …, \"empreinte\": …, \"entrees\": {site: {\"identifiant\": …, \"secret\": …}}}`.\n- `empreinte(maitre, sel)` : `hashlib.sha256((sel + maitre).encode()).hexdigest()` ;\n- `masquer(texte, maitre, sel)` et `reveler(masque, maitre, sel)` : un « ou exclusif » (XOR) de chaque octet du texte avec la clé `hashlib.sha256((maitre + sel).encode()).digest()` (répétée si besoin), encodé en hexadécimal. `reveler` fait l'inverse ;\n- `creer_coffre(chemin, maitre, sel)` : écrit un coffre vide ;\n- `ouvrir(chemin, maitre)` : renvoie le contenu, ou lève `PermissionError` si le mot de passe maître est faux ;\n- `ajouter(chemin, maitre, site, identifiant, mot_de_passe)` : enregistre l'entrée avec le mot de passe **masqué** ;\n- `lire(chemin, maitre, site)` : renvoie `(identifiant, mot_de_passe en clair)`, `KeyError` si le site est absent ;\n- `force(mdp)` : `\"faible\"`, `\"moyen\"` ou `\"fort\"` : 1 point par critère (au moins 12 caractères, une minuscule, une majuscule, un chiffre, un symbole), fort à 5 points, moyen à 3 ou 4.\n\n⚠️ Ce masquage maison sert à comprendre le principe. Pour un vrai coffre, on utilise une bibliothèque de chiffrement reconnue.",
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
        id: "s6-m7",
        type: "mini",
        title: "Mini-projet 6.7 · Suivi de budget depuis un relevé bancaire",
        prompt: "**Mise en situation**\nUne jeune active voit son compte à découvert le 20 de chaque mois, sans comprendre où passe son argent. Sa banque lui permet de télécharger son relevé au format CSV, mais c'est une longue liste de libellés obscurs comme « CB CARREFOUR MARKET » ou « PRLV LOYER ». Sans vue d'ensemble, impossible de savoir quoi réduire. Ton programme lit ce relevé, range chaque opération dans une catégorie et produit un bilan clair, comme les applications de gestion de budget.\n\n**Les mots à connaître**\n- **Relevé bancaire** : la liste des opérations d'un compte : date, libellé et montant (négatif pour une dépense).\n- **CSV** : un fichier texte en tableau. Les banques françaises séparent souvent les colonnes par `;` et écrivent les décimales avec une virgule (`-84,35`).\n- **Libellé** : le texte qui décrit l'opération (« CB » = carte bancaire, « PRLV » = prélèvement).\n- **Catégorie** : un regroupement de dépenses : logement, courses, transport…\n- **Solde** : revenus moins dépenses sur la période.\n\n**Ce que ton programme doit faire**\nLe relevé a l'en-tête `date;libelle;montant` (séparateur `;`, virgule décimale). Les règles de classement sont un dictionnaire `mot-clé → catégorie`, par exemple `{\"loyer\": \"Logement\", \"carrefour\": \"Courses\"}`. Écris :\n- `categoriser(libelle, regles)` : la catégorie du **premier** mot-clé (dans l'ordre du dictionnaire) trouvé dans le libellé en minuscules, sinon `\"Autres\"` ;\n- `lire_releve(chemin, regles)` : la liste des opérations `{\"date\", \"libelle\", \"montant\", \"categorie\"}` avec `montant` en `float` ; liste vide si le fichier n'existe pas. Un montant illisible lève `ValueError(\"Ligne 3 : montant invalide\")` (la ligne 1 est l'en-tête) ;\n- `bilan(operations)` : `{\"revenus\", \"depenses\", \"solde\"}` (dépenses en positif), arrondis à 2 décimales ;\n- `depenses_par_categorie(operations)` : un dictionnaire `catégorie → total des dépenses` (en positif, arrondi à 2), du plus gros au plus petit (puis par nom) ;\n- `ecrire_rapport(operations, chemin)` : un fichier texte :\n```\nRevenus : 1850.00 €\nDépenses : 785.75 €\nSolde : 1064.25 €\nLogement : 620.00 €\nCourses : 107.45 €\n...\n```",
        starter: "import csv\nfrom pathlib import Path\n\n\n",
        hints: ["`csv.DictReader(f, delimiter=\";\")` lit chaque ligne comme un dictionnaire.","`float(texte.replace(\",\", \".\"))` convertit `\"-84,35\"` ; entoure-le d'un `try` / `except ValueError` pour lever ton propre message.","`enumerate(lecteur, start=2)` numérote les lignes de données à partir de 2."],
        solution: "import csv\nfrom pathlib import Path\n\n\ndef categoriser(libelle, regles):\n    texte = libelle.lower()\n    for mot, categorie in regles.items():\n        if mot in texte:\n            return categorie\n    return \"Autres\"\n\n\ndef lire_releve(chemin, regles):\n    if not Path(chemin).exists():\n        return []\n    operations = []\n    with open(chemin, encoding=\"utf-8\", newline=\"\") as f:\n        lecteur = csv.DictReader(f, delimiter=\";\")\n        for numero, ligne in enumerate(lecteur, start=2):\n            try:\n                montant = float(ligne[\"montant\"].replace(\",\", \".\").replace(\" \", \"\"))\n            except (ValueError, AttributeError):\n                raise ValueError(f\"Ligne {numero} : montant invalide\")\n            operations.append({\n                \"date\": ligne[\"date\"],\n                \"libelle\": ligne[\"libelle\"],\n                \"montant\": montant,\n                \"categorie\": categoriser(ligne[\"libelle\"], regles),\n            })\n    return operations\n\n\ndef bilan(operations):\n    revenus = sum(o[\"montant\"] for o in operations if o[\"montant\"] > 0)\n    depenses = -sum(o[\"montant\"] for o in operations if o[\"montant\"] < 0)\n    return {\"revenus\": round(revenus, 2), \"depenses\": round(depenses, 2), \"solde\": round(revenus - depenses, 2)}\n\n\ndef depenses_par_categorie(operations):\n    totaux = {}\n    for o in operations:\n        if o[\"montant\"] < 0:\n            totaux[o[\"categorie\"]] = totaux.get(o[\"categorie\"], 0) - o[\"montant\"]\n    tri = sorted((-total, cat) for cat, total in totaux.items())\n    return {cat: round(-total, 2) for total, cat in tri}\n\n\ndef ecrire_rapport(operations, chemin):\n    b = bilan(operations)\n    lignes = [f\"Revenus : {b['revenus']:.2f} €\", f\"Dépenses : {b['depenses']:.2f} €\", f\"Solde : {b['solde']:.2f} €\"]\n    for categorie, total in depenses_par_categorie(operations).items():\n        lignes.append(f\"{categorie} : {total:.2f} €\")\n    Path(chemin).write_text(\"\\n\".join(lignes) + \"\\n\", encoding=\"utf-8\")\n",
        test: {"kind":"func","cases":[{"call":"[categoriser('CB CARREFOUR MARKET', R), categoriser('PRLV LOYER', R), categoriser('CB PHARMACIE', R)]","setup":"R = {'loyer': 'Logement', 'carrefour': 'Courses', 'sncf': 'Transport', 'salaire': 'Revenus'}","expect":"['Courses', 'Logement', 'Autres']"},{"call":"len(OPS)","setup":"R = {'loyer': 'Logement', 'carrefour': 'Courses', 'sncf': 'Transport', 'salaire': 'Revenus'}\nopen('releve.csv', 'w', encoding='utf-8').write('date;libelle;montant\\n2026-03-01;VIREMENT SALAIRE MARS;1850,00\\n2026-03-02;PRLV LOYER;-620,00\\n2026-03-05;CB CARREFOUR MARKET;-84,35\\n2026-03-09;CB SNCF CONNECT;-45,90\\n2026-03-12;CB CARREFOUR CITY;-23,10\\n2026-03-20;CB PHARMACIE;-12,40\\n')\nOPS = lire_releve('releve.csv', R)","expect":"6"},{"call":"OPS[2]","setup":"R = {'loyer': 'Logement', 'carrefour': 'Courses', 'sncf': 'Transport', 'salaire': 'Revenus'}\nopen('releve.csv', 'w', encoding='utf-8').write('date;libelle;montant\\n2026-03-01;VIREMENT SALAIRE MARS;1850,00\\n2026-03-02;PRLV LOYER;-620,00\\n2026-03-05;CB CARREFOUR MARKET;-84,35\\n2026-03-09;CB SNCF CONNECT;-45,90\\n2026-03-12;CB CARREFOUR CITY;-23,10\\n2026-03-20;CB PHARMACIE;-12,40\\n')\nOPS = lire_releve('releve.csv', R)","expect":"{'date': '2026-03-05', 'libelle': 'CB CARREFOUR MARKET', 'montant': -84.35, 'categorie': 'Courses'}"},{"call":"bilan(OPS)","setup":"R = {'loyer': 'Logement', 'carrefour': 'Courses', 'sncf': 'Transport', 'salaire': 'Revenus'}\nopen('releve.csv', 'w', encoding='utf-8').write('date;libelle;montant\\n2026-03-01;VIREMENT SALAIRE MARS;1850,00\\n2026-03-02;PRLV LOYER;-620,00\\n2026-03-05;CB CARREFOUR MARKET;-84,35\\n2026-03-09;CB SNCF CONNECT;-45,90\\n2026-03-12;CB CARREFOUR CITY;-23,10\\n2026-03-20;CB PHARMACIE;-12,40\\n')\nOPS = lire_releve('releve.csv', R)","expect":"{'revenus': 1850.0, 'depenses': 785.75, 'solde': 1064.25}"},{"call":"depenses_par_categorie(OPS)","setup":"R = {'loyer': 'Logement', 'carrefour': 'Courses', 'sncf': 'Transport', 'salaire': 'Revenus'}\nopen('releve.csv', 'w', encoding='utf-8').write('date;libelle;montant\\n2026-03-01;VIREMENT SALAIRE MARS;1850,00\\n2026-03-02;PRLV LOYER;-620,00\\n2026-03-05;CB CARREFOUR MARKET;-84,35\\n2026-03-09;CB SNCF CONNECT;-45,90\\n2026-03-12;CB CARREFOUR CITY;-23,10\\n2026-03-20;CB PHARMACIE;-12,40\\n')\nOPS = lire_releve('releve.csv', R)","expect":"{'Logement': 620.0, 'Courses': 107.45, 'Transport': 45.9, 'Autres': 12.4}"},{"call":"open('rapport.txt', encoding='utf-8').read()","setup":"R = {'loyer': 'Logement', 'carrefour': 'Courses', 'sncf': 'Transport', 'salaire': 'Revenus'}\nopen('releve.csv', 'w', encoding='utf-8').write('date;libelle;montant\\n2026-03-01;VIREMENT SALAIRE MARS;1850,00\\n2026-03-02;PRLV LOYER;-620,00\\n2026-03-05;CB CARREFOUR MARKET;-84,35\\n2026-03-09;CB SNCF CONNECT;-45,90\\n2026-03-12;CB CARREFOUR CITY;-23,10\\n2026-03-20;CB PHARMACIE;-12,40\\n')\nOPS = lire_releve('releve.csv', R)\necrire_rapport(OPS, 'rapport.txt')","expect":"'Revenus : 1850.00 €\\nDépenses : 785.75 €\\nSolde : 1064.25 €\\nLogement : 620.00 €\\nCourses : 107.45 €\\nTransport : 45.90 €\\nAutres : 12.40 €\\n'"},{"call":"lire_releve('absent.csv', R)","setup":"R = {'loyer': 'Logement', 'carrefour': 'Courses', 'sncf': 'Transport', 'salaire': 'Revenus'}","expect":"[]"},{"call":"lire_releve('faux.csv', R)","setup":"R = {'loyer': 'Logement', 'carrefour': 'Courses', 'sncf': 'Transport', 'salaire': 'Revenus'}\nopen('faux.csv', 'w', encoding='utf-8').write('date;libelle;montant\\n2026-03-01;A;10\\n2026-03-02;B;dix\\n')","raises":"ValueError"}]},
      },
      {
        id: "s6-m8", type: "mini", title: "Mini-projet 6.8 · Quiz avec tableau des scores",
        prompt: "**Mise en situation**\nUn organisme de formation veut des quiz de fin de module que les formateurs puissent modifier sans toucher au code, et un tableau des meilleurs scores pour motiver les apprenants. Aujourd'hui, les questions sont écrites dans le programme : chaque correction demande un développeur, et une seule faute de frappe fait planter le quiz devant la classe. Ton moteur lit les questions dans un fichier JSON, les vérifie avant de commencer et garde les records d'une séance à l'autre.\n\n**Les mots à connaître**\n- **Fichier de données** : un fichier séparé du code, que l'on peut modifier sans programmer.\n- **Validation** : vérifier qu'un fichier est correct avant de l'utiliser, et expliquer précisément l'erreur sinon.\n- **Tableau des scores** : le classement des meilleurs résultats, enregistré pour durer.\n\n**Ce que ton programme doit faire**\nUn moteur de quiz dont les questions et les records sont dans des fichiers JSON :\n- `charger_quiz(chemin)` : lit une liste de questions `{\"question\", \"choix\", \"reponse\"}` et la **valide** : `ValueError(\"Question 2 : champ manquant\")` si un champ manque, `ValueError(\"Question 2 : réponse hors des choix\")` si `reponse` n'est pas un indice valide de `choix` (les questions sont numérotées à partir de 1) ;\n- `corriger(quiz, reponses)` : le nombre de bonnes réponses (`reponses` est une liste d'indices) ;\n- `enregistrer_record(chemin, nom, score)` : le fichier contient une liste `[{\"nom\", \"score\"}, …]` (vide s'il n'existe pas ou est abîmé) ; ajoute le score, trie par score décroissant (à égalité, le plus ancien reste devant), garde les **5 meilleurs**, sauvegarde, et renvoie le **rang** (1 à 5) du nouveau score, ou `None` s'il n'entre pas dans le top 5.",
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
      {
        id: "s6-m9",
        type: "mini",
        title: "Mini-projet 6.9 · Carnet de clients (mini CRM)",
        prompt: "**Mise en situation**\nUn artisan menuisier note ses clients sur des post-it et dans plusieurs fichiers Excel. Quand un client rappelle pour un devis, il ne retrouve ni son adresse ni ses anciens travaux, et il a déjà oublié de relancer de gros chantiers. Les entreprises utilisent pour cela un CRM, un logiciel de gestion de la relation client. Ton programme en construit le cœur : un fichier JSON toujours à jour, sans doublon, qui sait aussi importer une ancienne liste CSV.\n\n**Les mots à connaître**\n- **CRM** : Customer Relationship Management : le logiciel où une entreprise range ses clients et l'historique de ses échanges avec eux.\n- **Identifiant (id)** : un numéro unique attribué à chaque client, qui ne change jamais.\n- **Persistance** : le fait que les données survivent à la fermeture du programme, grâce au fichier.\n- **Import** : ajouter en une fois des données venant d'un autre fichier.\n\n**Ce que ton programme doit faire**\nLe fichier JSON contient une liste de clients `{\"id\", \"nom\", \"email\", \"ville\"}`. Écris :\n- `charger(chemin)` : la liste des clients, `[]` si le fichier n'existe pas, `ValueError(\"Fichier clients abîmé.\")` si le JSON est illisible ;\n- `sauvegarder(chemin, clients)` : écrit la liste (avec `ensure_ascii=False` et `indent=2`) ;\n- `ajouter_client(chemin, nom, email, ville)` : l'e-mail est enregistré en minuscules, sans espaces autour. `ValueError(\"Ce client existe déjà.\")` si l'e-mail est déjà présent. L'id vaut le plus grand id existant + 1 (1 pour le premier). Sauvegarde et **renvoie l'id** ;\n- `chercher(chemin, texte)` : les clients dont le nom **ou** la ville contient le texte, sans tenir compte des majuscules ;\n- `supprimer_client(chemin, id_client)` : retire le client, `KeyError` s'il n'existe pas ;\n- `importer_csv(chemin_json, chemin_csv)` : le CSV a l'en-tête `nom,email,ville` ; ajoute chaque client et renvoie le tuple `(ajoutés, ignorés)` (un doublon est ignoré, pas une erreur).",
        starter: "import csv\nimport json\nfrom pathlib import Path\n\n\n",
        hints: ["`except json.JSONDecodeError:` attrape un fichier JSON abîmé.","`max((c[\"id\"] for c in clients), default=0) + 1` donne le prochain id, même pour une liste vide.","Dans `importer_csv`, réutilise `ajouter_client` dans un `try` / `except ValueError`."],
        solution: "import csv\nimport json\nfrom pathlib import Path\n\n\ndef charger(chemin):\n    if not Path(chemin).exists():\n        return []\n    try:\n        with open(chemin, encoding=\"utf-8\") as f:\n            return json.load(f)\n    except json.JSONDecodeError:\n        raise ValueError(\"Fichier clients abîmé.\")\n\n\ndef sauvegarder(chemin, clients):\n    with open(chemin, \"w\", encoding=\"utf-8\") as f:\n        json.dump(clients, f, ensure_ascii=False, indent=2)\n\n\ndef ajouter_client(chemin, nom, email, ville):\n    clients = charger(chemin)\n    email = email.strip().lower()\n    if any(c[\"email\"] == email for c in clients):\n        raise ValueError(\"Ce client existe déjà.\")\n    nouvel_id = max((c[\"id\"] for c in clients), default=0) + 1\n    clients.append({\"id\": nouvel_id, \"nom\": nom.strip(), \"email\": email, \"ville\": ville.strip()})\n    sauvegarder(chemin, clients)\n    return nouvel_id\n\n\ndef chercher(chemin, texte):\n    texte = texte.lower()\n    return [c for c in charger(chemin) if texte in c[\"nom\"].lower() or texte in c[\"ville\"].lower()]\n\n\ndef supprimer_client(chemin, id_client):\n    clients = charger(chemin)\n    restants = [c for c in clients if c[\"id\"] != id_client]\n    if len(restants) == len(clients):\n        raise KeyError(id_client)\n    sauvegarder(chemin, restants)\n\n\ndef importer_csv(chemin_json, chemin_csv):\n    ajoutes = ignores = 0\n    with open(chemin_csv, encoding=\"utf-8\", newline=\"\") as f:\n        for ligne in csv.DictReader(f):\n            try:\n                ajouter_client(chemin_json, ligne[\"nom\"], ligne[\"email\"], ligne[\"ville\"])\n                ajoutes += 1\n            except ValueError:\n                ignores += 1\n    return ajoutes, ignores\n",
        test: {"kind":"func","cases":[{"call":"charger('clients.json')","setup":"import os\nfor f in ('clients.json', 'import.csv'):\n    if os.path.exists(f): os.remove(f)\n","expect":"[]"},{"call":"[ajouter_client('clients.json', 'Awa Diop', ' AWA@Mail.fr ', 'Lyon'), ajouter_client('clients.json', 'Marc Petit', 'marc@mail.fr', 'Lille')]","setup":"import os\nfor f in ('clients.json', 'import.csv'):\n    if os.path.exists(f): os.remove(f)\n","expect":"[1, 2]"},{"call":"charger('clients.json')[0]","setup":"import os\nfor f in ('clients.json', 'import.csv'):\n    if os.path.exists(f): os.remove(f)\najouter_client('clients.json', 'Awa Diop', ' AWA@Mail.fr ', 'Lyon')","expect":"{'id': 1, 'nom': 'Awa Diop', 'email': 'awa@mail.fr', 'ville': 'Lyon'}"},{"call":"ajouter_client('clients.json', 'Awa D.', 'awa@mail.fr', 'Paris')","setup":"import os\nfor f in ('clients.json', 'import.csv'):\n    if os.path.exists(f): os.remove(f)\najouter_client('clients.json', 'Awa Diop', 'awa@mail.fr', 'Lyon')","raises":"ValueError"},{"call":"[c['nom'] for c in chercher('clients.json', 'LI')]","setup":"import os\nfor f in ('clients.json', 'import.csv'):\n    if os.path.exists(f): os.remove(f)\najouter_client('clients.json', 'Awa Diop', 'awa@mail.fr', 'Lyon')\najouter_client('clients.json', 'Marc Petit', 'marc@mail.fr', 'Lille')\najouter_client('clients.json', 'Lina Sow', 'lina@mail.fr', 'Nantes')","expect":"['Marc Petit', 'Lina Sow']"},{"call":"[c['id'] for c in charger('clients.json')]","setup":"import os\nfor f in ('clients.json', 'import.csv'):\n    if os.path.exists(f): os.remove(f)\najouter_client('clients.json', 'Awa Diop', 'awa@mail.fr', 'Lyon')\najouter_client('clients.json', 'Marc Petit', 'marc@mail.fr', 'Lille')\nsupprimer_client('clients.json', 1)","expect":"[2]"},{"call":"supprimer_client('clients.json', 9)","setup":"import os\nfor f in ('clients.json', 'import.csv'):\n    if os.path.exists(f): os.remove(f)\najouter_client('clients.json', 'Awa Diop', 'awa@mail.fr', 'Lyon')","raises":"KeyError"},{"call":"ajouter_client('clients.json', 'Tom', 'tom@mail.fr', 'Nice')","setup":"import os\nfor f in ('clients.json', 'import.csv'):\n    if os.path.exists(f): os.remove(f)\najouter_client('clients.json', 'Awa Diop', 'awa@mail.fr', 'Lyon')\najouter_client('clients.json', 'Marc Petit', 'marc@mail.fr', 'Lille')\nsupprimer_client('clients.json', 1)","expect":"3"},{"call":"importer_csv('clients.json', 'import.csv')","setup":"import os\nfor f in ('clients.json', 'import.csv'):\n    if os.path.exists(f): os.remove(f)\najouter_client('clients.json', 'Awa Diop', 'awa@mail.fr', 'Lyon')\nopen('import.csv', 'w', encoding='utf-8').write('nom,email,ville\\nAwa Diop,awa@mail.fr,Lyon\\nPaul Roy,paul@mail.fr,Brest\\nEva Lin,eva@mail.fr,Metz\\n')","expect":"(2, 1)"},{"call":"charger('clients.json')","setup":"import os\nfor f in ('clients.json', 'import.csv'):\n    if os.path.exists(f): os.remove(f)\nopen('clients.json', 'w').write('[{abîmé')","raises":"ValueError"}]},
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
        id: "s7-c6", type: "mini", title: "Mini-projet 7.9 · Analyse d'une conversation WhatsApp",
        prompt: "**Mise en situation**\nUne association étudiante anime un groupe WhatsApp de 150 membres. Le bureau a l'impression que quelques personnes parlent beaucoup et que les autres décrochent, mais personne ne peut le prouver ni savoir à quelle heure publier les annonces importantes pour qu'elles soient lues. WhatsApp permet d'exporter une conversation en fichier texte. Ton programme transforme cet export en statistiques : qui participe, quand, et avec quels mots. C'est exactement le travail d'un analyste de données sur des messages.\n\n**Les mots à connaître**\n- **Export de conversation** : le fichier texte que WhatsApp produit avec tous les messages, une ligne par message (date, heure, auteur, texte).\n- **Analyse de données textuelles** : tirer des chiffres et des tendances d'un ensemble de textes.\n- **Code pythonique** : du code qui utilise les outils propres à Python (compréhensions, Counter, déballage) pour être court et lisible.\n\n**Ce que ton programme doit faire**\nUne conversation WhatsApp exportée ressemble à ceci :\n`12/03/2026, 21:15 - Awa: Salut tout le monde`\nÉcris, en Python « pythonique » (compréhensions, `Counter`, déballage) :\n- `lire_message(ligne)` : renvoie `{\"date\": \"12/03/2026\", \"heure\": \"21:15\", \"auteur\": \"Awa\", \"texte\": \"Salut tout le monde\"}`, ou `None` si la ligne ne commence pas par une date au format `JJ/MM/AAAA, HH:MM - ` ou si c'est un message système (pas de `: ` après le tiret) ;\n- `lire_conversation(lignes)` : la liste des messages ; une ligne qui n'est pas un message et qui suit un message est la **suite** de son texte (ajoutée après un saut de ligne) ;\n- `analyser(messages)` : `{\"messages\": n, \"par_auteur\": [(auteur, nombre), …] du plus bavard au moins bavard, \"heure_de_pointe\": heure (entier) la plus active, \"mots\": les 3 mots de plus de 3 lettres les plus fréquents (en minuscules)}`.",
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
        id: "s7-m10", type: "mini", title: "Mini-projet 7.10 · Bilan annuel de vos écoutes musicales",
        prompt: "**Mise en situation**\nChaque fin d'année, les plateformes de streaming publient un bilan personnalisé de vos écoutes, très partagé sur les réseaux sociaux. Un petit label de musique indépendant voudrait offrir le même bilan aux auditeurs de ses artistes, mais il n'a pas d'équipe technique. Grâce au RGPD, chacun peut télécharger son historique d'écoute au format JSON. Ton programme transforme cet historique en bilan : artistes, titres et heures préférés.\n\n**Les mots à connaître**\n- **Historique d'écoute** : la liste de toutes les écoutes : date, artiste, titre et durée écoutée en millisecondes.\n- **RGPD** : le règlement européen sur les données personnelles. Il oblige les services à te donner une copie de tes données.\n- **Milliseconde (ms)** : un millième de seconde : 3 000 ms = 3 secondes.\n- **Counter** : un dictionnaire spécial du module collections qui compte les éléments et donne les plus fréquents avec `most_common`.\n\n**Ce que ton programme doit faire**\nSpotify permet de télécharger son historique d'écoute en JSON : une liste d'écoutes `{\"endTime\": \"2026-03-12 21:15\", \"artistName\": …, \"trackName\": …, \"msPlayed\": …}`. Écris `bilan(ecoutes, min_ms=30000)` qui renvoie, à la manière d'un « bilan de l'année » :\n- `\"minutes\"` : le temps total d'écoute en minutes (entier, arrondi) ;\n- `\"top_artistes\"` : les 3 artistes les plus écoutés **en temps**, `[(artiste, minutes arrondies), …]` ;\n- `\"top_titres\"` : les 3 titres les plus joués **en nombre d'écoutes**, en ne comptant que les écoutes d'au moins `min_ms` millisecondes, `[(\"Titre — Artiste\", nombre), …]` ;\n- `\"heure_preferee\"` : l'heure (entier) où tu écoutes le plus de minutes ;\n- `\"jours\"` : le nombre de jours différents avec au moins une écoute.\nUtilise des compréhensions, `Counter` et `defaultdict`.",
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
        prompt: "**Mise en situation**\nAvant les grands modèles de langage comme ceux des assistants IA actuels, on générait déjà du texte automatiquement : suggestions de mots sur les claviers de téléphone, faux textes pour tester des maquettes de sites, ou phrases « à la manière de » un auteur. La technique la plus simple, encore utilisée pour comprendre les IA modernes, s'appelle la chaîne de Markov. Ton programme apprend quels mots suivent quels mots dans un texte, puis invente de nouvelles phrases.\n\n**Les mots à connaître**\n- **Chaîne de Markov** : un modèle où l'élément suivant dépend seulement des éléments précédents. Ici, le mot suivant dépend des un ou deux mots d'avant.\n- **Modèle** : ce que le programme a appris : pour chaque groupe de mots, la liste des mots qui l'ont suivi.\n- **Graine (seed)** : un nombre qui fixe le hasard pour obtenir toujours le même résultat, utile pour tester.\n\n**Ce que ton programme doit faire**\nAvant les grands modèles de langage, on générait du texte avec des **chaînes de Markov** : on apprend quels mots suivent chaque groupe de mots, puis on tire au hasard le suivant.\n- `construire_modele(texte, ordre=1)` : découpe le texte en mots (`split()`), et associe à chaque tuple de `ordre` mots consécutifs la **liste** des mots qui le suivent (avec répétitions) ;\n- `generer(modele, debut, longueur, choisir=random.choice)` : part du tuple `debut`, ajoute à chaque étape `choisir(suivants)` du tuple formé par les `ordre` derniers mots, jusqu'à `longueur` mots au total ou jusqu'à un tuple sans suite ; renvoie le texte (mots séparés par des espaces). Le paramètre `choisir` permet de tester sans hasard ;\n- `mot_le_plus_probable(modele, etat)` : le suivant le plus fréquent (le premier rencontré en cas d'égalité), ou `None`.",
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
      {
        id: "s7-m12",
        type: "mini",
        title: "Mini-projet 7.12 · Tableau de bord des ventes",
        prompt: "**Mise en situation**\nLa gérante d'une boutique d'informatique en ligne reçoit chaque mois l'export de ses commandes, mais elle n'a jamais le temps de l'analyser. Elle ne sait pas quels produits rapportent vraiment, si les ventes montent ou baissent, ni qui sont ses meilleurs clients : elle commande au hasard et rate des promotions utiles. Ton programme calcule les indicateurs d'un tableau de bord commercial, en quelques lignes de Python pythonique.\n\n**Les mots à connaître**\n- **Chiffre d'affaires (CA)** : le total des ventes : quantité × prix, pour toutes les commandes.\n- **Indicateur (KPI)** : un chiffre clé qui résume la santé d'une activité.\n- **Panier moyen** : le chiffre d'affaires divisé par le nombre de commandes.\n- **Tableau de bord** : l'écran qui rassemble les indicateurs importants pour décider vite.\n\n**Ce que ton programme doit faire**\nUne commande est un dictionnaire `{\"date\": \"2026-01-14\", \"client\", \"produit\", \"quantite\", \"prix\"}`. Écris, avec des compréhensions, `sorted`, `max` et `key=` :\n- `chiffre_affaires(commandes)` : la somme de quantité × prix, arrondie à 2 ;\n- `ca_par_mois(commandes)` : un dictionnaire `\"AAAA-MM\" → chiffre d'affaires`, trié par mois, montants arrondis à 2 ;\n- `top_produits(commandes, n=3)` : la liste des `n` tuples `(produit, chiffre d'affaires)` les plus élevés, du plus grand au plus petit (puis par nom) ;\n- `meilleur_client(commandes)` : le tuple `(client, total)` du client qui a le plus dépensé (à égalité, le premier par ordre alphabétique), `None` s'il n'y a aucune commande ;\n- `panier_moyen(commandes)` : le chiffre d'affaires divisé par le nombre de commandes, arrondi à 2 (0 si aucune commande).",
        starter: "\n",
        hints: ["`c[\"date\"][:7]` donne le mois `\"2026-01\"`.","`sorted(totaux.items(), key=lambda x: (-x[1], x[0]))` trie par total décroissant puis par nom.","`max(sorted(totaux), key=lambda nom: totaux[nom])` : en triant d'abord les noms, `max` garde le premier par ordre alphabétique en cas d'égalité."],
        solution: "def chiffre_affaires(commandes):\n    return round(sum(c[\"quantite\"] * c[\"prix\"] for c in commandes), 2)\n\n\ndef ca_par_mois(commandes):\n    totaux = {}\n    for c in commandes:\n        mois = c[\"date\"][:7]\n        totaux[mois] = totaux.get(mois, 0) + c[\"quantite\"] * c[\"prix\"]\n    return {mois: round(total, 2) for mois, total in sorted(totaux.items())}\n\n\ndef top_produits(commandes, n=3):\n    totaux = {}\n    for c in commandes:\n        totaux[c[\"produit\"]] = totaux.get(c[\"produit\"], 0) + c[\"quantite\"] * c[\"prix\"]\n    tri = sorted(totaux.items(), key=lambda x: (-x[1], x[0]))\n    return [(produit, round(total, 2)) for produit, total in tri[:n]]\n\n\ndef meilleur_client(commandes):\n    totaux = {}\n    for c in commandes:\n        totaux[c[\"client\"]] = totaux.get(c[\"client\"], 0) + c[\"quantite\"] * c[\"prix\"]\n    if not totaux:\n        return None\n    client = max(sorted(totaux), key=lambda nom: totaux[nom])\n    return client, round(totaux[client], 2)\n\n\ndef panier_moyen(commandes):\n    if not commandes:\n        return 0\n    return round(chiffre_affaires(commandes) / len(commandes), 2)\n",
        test: {"kind":"func","cases":[{"call":"chiffre_affaires(C)","setup":"C = [{'date': '2026-01-14', 'client': 'Awa', 'produit': 'Clavier', 'quantite': 2, 'prix': 49.9}, {'date': '2026-01-20', 'client': 'Marc', 'produit': 'Écran', 'quantite': 1, 'prix': 189.0}, {'date': '2026-02-03', 'client': 'Awa', 'produit': 'Souris', 'quantite': 3, 'prix': 19.9}, {'date': '2026-02-18', 'client': 'Léa', 'produit': 'Clavier', 'quantite': 1, 'prix': 49.9}, {'date': '2026-03-02', 'client': 'Marc', 'produit': 'Câble', 'quantite': 5, 'prix': 8.5}]","expect":"440.9"},{"call":"ca_par_mois(C)","setup":"C = [{'date': '2026-01-14', 'client': 'Awa', 'produit': 'Clavier', 'quantite': 2, 'prix': 49.9}, {'date': '2026-01-20', 'client': 'Marc', 'produit': 'Écran', 'quantite': 1, 'prix': 189.0}, {'date': '2026-02-03', 'client': 'Awa', 'produit': 'Souris', 'quantite': 3, 'prix': 19.9}, {'date': '2026-02-18', 'client': 'Léa', 'produit': 'Clavier', 'quantite': 1, 'prix': 49.9}, {'date': '2026-03-02', 'client': 'Marc', 'produit': 'Câble', 'quantite': 5, 'prix': 8.5}]","expect":"{'2026-01': 288.8, '2026-02': 109.6, '2026-03': 42.5}"},{"call":"top_produits(C)","setup":"C = [{'date': '2026-01-14', 'client': 'Awa', 'produit': 'Clavier', 'quantite': 2, 'prix': 49.9}, {'date': '2026-01-20', 'client': 'Marc', 'produit': 'Écran', 'quantite': 1, 'prix': 189.0}, {'date': '2026-02-03', 'client': 'Awa', 'produit': 'Souris', 'quantite': 3, 'prix': 19.9}, {'date': '2026-02-18', 'client': 'Léa', 'produit': 'Clavier', 'quantite': 1, 'prix': 49.9}, {'date': '2026-03-02', 'client': 'Marc', 'produit': 'Câble', 'quantite': 5, 'prix': 8.5}]","expect":"[('Écran', 189.0), ('Clavier', 149.7), ('Souris', 59.7)]"},{"call":"top_produits(C, 1)","setup":"C = [{'date': '2026-01-14', 'client': 'Awa', 'produit': 'Clavier', 'quantite': 2, 'prix': 49.9}, {'date': '2026-01-20', 'client': 'Marc', 'produit': 'Écran', 'quantite': 1, 'prix': 189.0}, {'date': '2026-02-03', 'client': 'Awa', 'produit': 'Souris', 'quantite': 3, 'prix': 19.9}, {'date': '2026-02-18', 'client': 'Léa', 'produit': 'Clavier', 'quantite': 1, 'prix': 49.9}, {'date': '2026-03-02', 'client': 'Marc', 'produit': 'Câble', 'quantite': 5, 'prix': 8.5}]","expect":"[('Écran', 189.0)]"},{"call":"meilleur_client(C)","setup":"C = [{'date': '2026-01-14', 'client': 'Awa', 'produit': 'Clavier', 'quantite': 2, 'prix': 49.9}, {'date': '2026-01-20', 'client': 'Marc', 'produit': 'Écran', 'quantite': 1, 'prix': 189.0}, {'date': '2026-02-03', 'client': 'Awa', 'produit': 'Souris', 'quantite': 3, 'prix': 19.9}, {'date': '2026-02-18', 'client': 'Léa', 'produit': 'Clavier', 'quantite': 1, 'prix': 49.9}, {'date': '2026-03-02', 'client': 'Marc', 'produit': 'Câble', 'quantite': 5, 'prix': 8.5}]","expect":"('Marc', 231.5)"},{"call":"meilleur_client([{'date': '2026-01-01', 'client': 'Zoé', 'produit': 'A', 'quantite': 1, 'prix': 10}, {'date': '2026-01-02', 'client': 'Ali', 'produit': 'B', 'quantite': 2, 'prix': 5}])","expect":"('Ali', 10)"},{"call":"[panier_moyen(C), panier_moyen([]), meilleur_client([]), chiffre_affaires([])]","setup":"C = [{'date': '2026-01-14', 'client': 'Awa', 'produit': 'Clavier', 'quantite': 2, 'prix': 49.9}, {'date': '2026-01-20', 'client': 'Marc', 'produit': 'Écran', 'quantite': 1, 'prix': 189.0}, {'date': '2026-02-03', 'client': 'Awa', 'produit': 'Souris', 'quantite': 3, 'prix': 19.9}, {'date': '2026-02-18', 'client': 'Léa', 'produit': 'Clavier', 'quantite': 1, 'prix': 49.9}, {'date': '2026-03-02', 'client': 'Marc', 'produit': 'Câble', 'quantite': 5, 'prix': 8.5}]","expect":"[88.18, 0, None, 0]"}]},
      },
      {
        id: "s7-m13",
        type: "mini",
        title: "Mini-projet 7.13 · Classement d'un championnat",
        prompt: "**Mise en situation**\nUn district de football amateur gère 12 championnats de jeunes. Chaque week-end, un bénévole met à jour les classements à la main à partir des feuilles de match : une erreur de calcul et une équipe se croit qualifiée pour la finale alors qu'elle ne l'est pas, ce qui déclenche des réclamations. Ton programme calcule le classement officiel automatiquement, avec les règles de départage du football.\n\n**Les mots à connaître**\n- **Victoire, nul, défaite** : 3 points, 1 point et 0 point.\n- **Différence de buts** : buts marqués moins buts encaissés. Elle départage deux équipes à égalité de points.\n- **Critères de départage** : les règles appliquées dans l'ordre quand des équipes ont autant de points : différence de buts, puis buts marqués, puis ordre alphabétique ici.\n- **Déballage** : écrire `for dom, buts_dom, buts_ext, ext in matchs:` pour nommer directement chaque valeur d'un tuple.\n\n**Ce que ton programme doit faire**\nUn match est un tuple `(domicile, buts_domicile, buts_exterieur, exterieur)`. Écris :\n- `points(buts_pour, buts_contre)` : 3, 1 ou 0 ;\n- `classement(matchs)` : la liste des tuples `(equipe, points, matchs_joues, difference, buts_marques)`, triée par points, puis différence de buts, puis buts marqués (du plus grand au plus petit), puis nom ;\n- `tableau(matchs)` : un texte d'une ligne par équipe, au format `1. Lyon : 6 pts (4 j, +1)` (la différence a toujours un signe : `f\"{diff:+d}\"`), lignes séparées par `\\n`.",
        starter: "\n",
        hints: ["`stats.setdefault(equipe, {...})` crée la fiche d'une équipe la première fois qu'on la rencontre.","Chaque match met à jour **deux** équipes : boucle sur `((dom, buts_dom, buts_ext), (ext, buts_ext, buts_dom))`.","`key=lambda l: (-l[1], -l[3], -l[4], l[0])` trie selon tous les critères d'un coup, et `enumerate(..., start=1)` donne le rang."],
        solution: "def points(buts_pour, buts_contre):\n    if buts_pour > buts_contre:\n        return 3\n    if buts_pour == buts_contre:\n        return 1\n    return 0\n\n\ndef classement(matchs):\n    stats = {}\n    for dom, buts_dom, buts_ext, ext in matchs:\n        for equipe, pour, contre in ((dom, buts_dom, buts_ext), (ext, buts_ext, buts_dom)):\n            s = stats.setdefault(equipe, {\"pts\": 0, \"joues\": 0, \"pour\": 0, \"contre\": 0})\n            s[\"pts\"] += points(pour, contre)\n            s[\"joues\"] += 1\n            s[\"pour\"] += pour\n            s[\"contre\"] += contre\n    lignes = [(eq, s[\"pts\"], s[\"joues\"], s[\"pour\"] - s[\"contre\"], s[\"pour\"]) for eq, s in stats.items()]\n    return sorted(lignes, key=lambda l: (-l[1], -l[3], -l[4], l[0]))\n\n\ndef tableau(matchs):\n    return \"\\n\".join(f\"{rang}. {eq} : {pts} pts ({joues} j, {diff:+d})\"\n                     for rang, (eq, pts, joues, diff, _) in enumerate(classement(matchs), start=1))\n",
        test: {"kind":"func","cases":[{"call":"[points(2, 1), points(0, 0), points(1, 3)]","expect":"[3, 1, 0]"},{"call":"classement(M)","setup":"M = [('Lyon', 2, 1, 'Paris'), ('Nantes', 0, 0, 'Lyon'), ('Paris', 3, 0, 'Nantes'), ('Lyon', 1, 1, 'Nantes'), ('Paris', 2, 2, 'Lyon')]","expect":"[('Lyon', 6, 4, 1, 5), ('Paris', 4, 3, 2, 6), ('Nantes', 2, 3, -3, 1)]"},{"call":"classement([('A', 1, 0, 'B'), ('C', 2, 1, 'D')])","expect":"[('C', 3, 1, 1, 2), ('A', 3, 1, 1, 1), ('D', 0, 1, -1, 1), ('B', 0, 1, -1, 0)]"},{"call":"tableau(M)","setup":"M = [('Lyon', 2, 1, 'Paris'), ('Nantes', 0, 0, 'Lyon'), ('Paris', 3, 0, 'Nantes'), ('Lyon', 1, 1, 'Nantes'), ('Paris', 2, 2, 'Lyon')]","expect":"'1. Lyon : 6 pts (4 j, +1)\\n2. Paris : 4 pts (3 j, +2)\\n3. Nantes : 2 pts (3 j, -3)'"},{"call":"[classement([]), tableau([])]","expect":"[[], '']"}]},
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
        id: "s8-c3", type: "mini", title: "Mini-projet 8.8 · Analyseur de texte en package",
        prompt: "**Mise en situation**\nL'analyseur de conversations du chapitre 7 a plu : trois associations veulent l'utiliser. Mais tout tient dans un seul fichier de 300 lignes, sans explications : personne d'autre que son auteur n'ose le modifier, et chaque correction casse autre chose. En entreprise, un code qui ne peut être repris par personne est une dette. Tu le transformes en vrai package, découpé en modules, documenté et typé, avec un tableau de bord lisible dans le terminal.\n\n**Les mots à connaître**\n- **Package** : un dossier de modules Python qui forme un tout, que l'on peut importer et partager.\n- **Module** : un fichier `.py` qui regroupe des fonctions sur un même sujet.\n- **Docstring** : le texte entre triples guillemets qui explique à quoi sert un module ou une fonction.\n- **Annotation de type** : l'indication du type attendu : `valeur: int` ou `-> str`.\n\n**Ce que ton programme doit faire**\nTu transformes l'analyseur WhatsApp en vrai package (`analyseur/lecture.py`, `analyseur/stats.py`, `analyseur/affichage.py`) avec un tableau de bord dans le terminal (avec `rich` dans VS Code). Ici, écris le module `affichage.py`, **avec une docstring de module, une docstring par fonction et des annotations de type** :\n- `barre(valeur: int, maximum: int, largeur: int = 20) -> str` : `round(largeur * valeur / maximum)` caractères `█` complétés par des `·` jusqu'à `largeur` (tout en `·` si `maximum` vaut 0) ;\n- `tableau_de_bord(par_auteur: list[tuple[str, int]], largeur: int = 20) -> str` : une ligne par auteur, au format `f\"{auteur:<10} {barre} {nombre:>4}\"`, la plus grande valeur servant de maximum ; une ligne de titre `\"Messages par auteur\"` en premier. Liste vide → seulement le titre.\n- Une constante `TITRE = \"Messages par auteur\"` en majuscules.",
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
        id: "s8-m9", type: "mini", title: "Mini-projet 8.9 · Générateur de squelette de projet",
        prompt: "**Mise en situation**\nDans une agence web, chaque développeur démarre ses projets Python à sa façon : ici pas de README, là pas de .gitignore, et des mots de passe partent un jour sur GitHub. Les nouveaux arrivants perdent une journée à comprendre chaque organisation. Les équipes professionnelles utilisent des générateurs de projets pour que tout démarre avec la même structure propre. Ton programme crée cette structure en une commande.\n\n**Les mots à connaître**\n- **Squelette de projet** : l'ensemble des dossiers et fichiers de départ d'un projet : code, tests, documentation, configuration.\n- **README** : le fichier de présentation du projet, la première chose qu'on lit sur GitHub.\n- **.gitignore** : la liste des fichiers que Git ne doit jamais enregistrer (environnement virtuel, fichiers temporaires, secrets).\n- **pyproject.toml** : le fichier qui décrit le projet : nom, version, dépendances.\n- **snake_case** : l'écriture des noms en minuscules avec des tirets bas : `mon_projet`.\n\n**Ce que ton programme doit faire**\nLes pros démarrent un projet avec une structure propre en une commande. Écris-la :\n- `valider_nom(nom)` : un nom de package valide est en `snake_case` : une lettre minuscule, puis des minuscules, chiffres ou `_` (utilise `str.isidentifier()` et `str.islower()`) ; sinon `ValueError` ;\n- `creer_projet(parent, nom, description=\"\")` : crée dans `parent/nom/` : `README.md` (`# nom` puis la description), `.gitignore` (lignes `.venv/`, `__pycache__/`, `*.pyc`), `requirements.txt` (vide), `pyproject.toml` (avec `name = \"nom\"` et `version = \"0.1.0\"`), `nom/__init__.py` (une docstring avec la description et `__version__ = \"0.1.0\"`) et `tests/test_nom.py` (un test qui importe le package). `FileExistsError` si le dossier existe déjà. Renvoie la **liste triée** des chemins créés, relatifs au dossier du projet, avec des `/`.",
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
      {
        id: "s8-m10",
        type: "mini",
        title: "Mini-projet 8.10 · Convertisseur CSV vers JSON en ligne de commande",
        prompt: "**Mise en situation**\nUne équipe marketing exporte ses contacts depuis un tableur au format CSV, mais l'outil d'emailing de l'entreprise n'accepte que du JSON. Chaque semaine, un stagiaire convertit le fichier à la main avec un site en ligne douteux, au risque de faire fuiter les données des clients, et les codes postaux perdent leur zéro (01000 devient 1000). Ton programme est un vrai outil en ligne de commande, rangé en module propre, qui fait la conversion en local et sans erreur.\n\n**Les mots à connaître**\n- **Ligne de commande** : le terminal, où l'on lance un programme avec des arguments : `python csv2json.py contacts.csv -o contacts.json`.\n- **Argument** : une information donnée au programme au lancement. `sys.argv` en contient la liste.\n- **Option** : un argument facultatif qui commence par un tiret, comme `-o sortie.json`.\n- **Typage des valeurs** : dans un CSV tout est texte ; en JSON, 19 est un nombre et true un booléen.\n- **Code de sortie** : le nombre renvoyé au système à la fin : 0 si tout va bien, autre chose en cas d'erreur.\n\n**Ce que ton programme doit faire**\nÉcris le module `csv2json.py`, avec une docstring de module, une docstring par fonction et des annotations de type :\n- `convertir_valeur(texte)` : retire les espaces autour ; `\"\"` → `None` ; `true`/`vrai` → `True`, `false`/`faux` → `False` (majuscules acceptées) ; un nombre devient `int` ou `float`, **sauf** une suite de chiffres qui commence par `0` (code postal, téléphone : `\"01000\"` reste du texte) ; sinon le texte ;\n- `csv_vers_objets(texte_csv, separateur=\",\")` : la liste de dictionnaires typés (première ligne = en-tête) ;\n- `objets_vers_csv(objets, separateur=\",\")` : le texte CSV (fin de ligne `\\n`) ; l'en-tête réunit toutes les clés dans l'ordre d'apparition, une valeur absente ou `None` donne une cellule vide ;\n- `analyser_arguments(arguments)` : lit une liste comme `[\"entree.csv\", \"-o\", \"sortie.json\", \"--sep\", \";\"]` et renvoie `{\"entree\", \"sortie\", \"sep\"}` (`sortie` vaut `None` et `sep` `\",\"` par défaut ; `--sortie` équivaut à `-o`). `ValueError` s'il manque le fichier d'entrée ou la valeur d'une option ;\n- `main(arguments)` : convertit le fichier ; avec `-o`, écrit le JSON (`indent=2`, `ensure_ascii=False`) et affiche `2 lignes converties dans sortie.json`, sinon affiche le JSON. Renvoie 0, ou affiche `Erreur : …` et renvoie 1 (fichier absent, arguments faux) ;\n- en bas du fichier : `if __name__ == \"__main__\": sys.exit(main(sys.argv[1:]))`.",
        starter: "import csv\nimport io\nimport json\nimport sys\n\n\n",
        hints: ["`csv.DictReader(io.StringIO(texte_csv), delimiter=separateur)` lit un CSV contenu dans une chaîne.","Teste `int(texte)` dans un `try`, puis `float(texte)` dans un autre `try`.","Pour écrire : `csv.DictWriter(sortie, fieldnames=colonnes, delimiter=separateur, lineterminator=\"\\n\")`."],
        solution: "\"\"\"csv2json : convertit un fichier CSV en JSON (et l'inverse), en ligne de commande.\"\"\"\nimport csv\nimport io\nimport json\nimport sys\n\n\ndef convertir_valeur(texte: str):\n    \"\"\"Transforme le texte d'une cellule en nombre, booléen, None ou texte.\"\"\"\n    texte = texte.strip()\n    if texte == \"\":\n        return None\n    if texte.lower() in (\"true\", \"vrai\"):\n        return True\n    if texte.lower() in (\"false\", \"faux\"):\n        return False\n    if texte.isdigit() and texte.startswith(\"0\") and len(texte) > 1:\n        return texte  # code postal, téléphone : on garde les zéros du début\n    try:\n        return int(texte)\n    except ValueError:\n        pass\n    try:\n        return float(texte)\n    except ValueError:\n        return texte\n\n\ndef csv_vers_objets(texte_csv: str, separateur: str = \",\") -> list:\n    \"\"\"Lit un texte CSV avec en-tête et renvoie une liste de dictionnaires typés.\"\"\"\n    lecteur = csv.DictReader(io.StringIO(texte_csv), delimiter=separateur)\n    return [{cle: convertir_valeur(valeur) for cle, valeur in ligne.items()} for ligne in lecteur]\n\n\ndef objets_vers_csv(objets: list, separateur: str = \",\") -> str:\n    \"\"\"Écrit une liste de dictionnaires en CSV ; l'en-tête réunit toutes les clés, dans l'ordre d'apparition.\"\"\"\n    colonnes = []\n    for objet in objets:\n        for cle in objet:\n            if cle not in colonnes:\n                colonnes.append(cle)\n    sortie = io.StringIO()\n    ecrivain = csv.DictWriter(sortie, fieldnames=colonnes, delimiter=separateur, lineterminator=\"\\n\")\n    ecrivain.writeheader()\n    for objet in objets:\n        ecrivain.writerow({c: \"\" if objet.get(c) is None else objet.get(c) for c in colonnes})\n    return sortie.getvalue()\n\n\ndef analyser_arguments(arguments: list) -> dict:\n    \"\"\"Lit [\"entree.csv\", \"-o\", \"sortie.json\", \"--sep\", \";\"] et renvoie les options.\"\"\"\n    options = {\"entree\": None, \"sortie\": None, \"sep\": \",\"}\n    i = 0\n    while i < len(arguments):\n        arg = arguments[i]\n        if arg in (\"-o\", \"--sortie\", \"--sep\"):\n            if i + 1 >= len(arguments):\n                raise ValueError(f\"Valeur manquante après {arg}\")\n            options[\"sep\" if arg == \"--sep\" else \"sortie\"] = arguments[i + 1]\n            i += 2\n        else:\n            options[\"entree\"] = arg\n            i += 1\n    if options[\"entree\"] is None:\n        raise ValueError(\"Usage : csv2json FICHIER.csv [-o SORTIE.json] [--sep ;]\")\n    return options\n\n\ndef main(arguments: list) -> int:\n    \"\"\"Point d'entrée : convertit le fichier et renvoie le code de sortie (0 = succès).\"\"\"\n    try:\n        options = analyser_arguments(arguments)\n        with open(options[\"entree\"], encoding=\"utf-8\", newline=\"\") as f:\n            objets = csv_vers_objets(f.read(), options[\"sep\"])\n    except (ValueError, FileNotFoundError) as e:\n        print(f\"Erreur : {e}\")\n        return 1\n    texte = json.dumps(objets, ensure_ascii=False, indent=2)\n    if options[\"sortie\"]:\n        with open(options[\"sortie\"], \"w\", encoding=\"utf-8\") as f:\n            f.write(texte)\n        print(f\"{len(objets)} lignes converties dans {options['sortie']}\")\n    else:\n        print(texte)\n    return 0\n\n\nif __name__ == \"__main__\":\n    sys.exit(main(sys.argv[1:]))\n",
        test: {"kind":"func","cases":[{"call":"[convertir_valeur(x) for x in ['42', ' 3.5', 'true', 'Faux', '', 'Lyon', '01000', '0']]","expect":"[42, 3.5, True, False, None, 'Lyon', '01000', 0]"},{"call":"csv_vers_objets(T, ';')","setup":"T = 'nom;age;actif;ville;cp\\nAwa;19;true;Lyon;01000\\nMarc;;false;;75011\\n'","expect":"[{'nom': 'Awa', 'age': 19, 'actif': True, 'ville': 'Lyon', 'cp': '01000'}, {'nom': 'Marc', 'age': None, 'actif': False, 'ville': None, 'cp': 75011}]"},{"call":"objets_vers_csv([{'nom': 'Awa', 'age': 19}, {'nom': 'Tom', 'ville': 'Nice', 'age': None}])","expect":"'nom,age,ville\\nAwa,19,\\nTom,,Nice\\n'"},{"call":"objets_vers_csv([{'a': 1}], ';')","expect":"'a\\n1\\n'"},{"call":"[analyser_arguments(['d.csv', '-o', 's.json', '--sep', ';']), analyser_arguments(['d.csv'])]","expect":"[{'entree': 'd.csv', 'sortie': 's.json', 'sep': ';'}, {'entree': 'd.csv', 'sortie': None, 'sep': ','}]"},{"call":"analyser_arguments(['-o', 's.json'])","raises":"ValueError"},{"call":"analyser_arguments(['d.csv', '--sep'])","raises":"ValueError"},{"call":"[main(['donnees.csv', '-o', 'sortie.json']), json.load(open('sortie.json', encoding='utf-8'))]","setup":"open('donnees.csv', 'w', encoding='utf-8').write('nom,age\\nAwa,19\\nTom,22\\n')","expect":"[0, [{'nom': 'Awa', 'age': 19}, {'nom': 'Tom', 'age': 22}]]"},{"call":"main(['absent.csv'])","expect":"1"}]},
      },
      {
        id: "s8-m11",
        type: "mini",
        title: "Mini-projet 8.11 · Bibliothèque de validation réutilisable",
        prompt: "**Mise en situation**\nDans une petite entreprise de logiciels, trois projets différents vérifient les e-mails, les codes postaux et les numéros de téléphone, chacun avec son propre code copié-collé. Quand un bug est corrigé dans l'un, il reste dans les deux autres, et un client reçoit des factures avec un SIRET faux. La bonne pratique est d'écrire ces vérifications une seule fois, dans une bibliothèque que tous les projets importent. C'est ce que tu construis : un module propre, versionné, avec une interface publique claire.\n\n**Les mots à connaître**\n- **Bibliothèque** : du code réutilisable, importé par d'autres programmes au lieu d'être recopié.\n- **Interface publique** : les fonctions qu'on a le droit d'utiliser de l'extérieur, listées dans `__all__`. Celles qui commencent par `_` sont internes.\n- **Version** : le numéro `__version__` qui indique l'état de la bibliothèque (1.0.0).\n- **SIRET** : le numéro à 14 chiffres qui identifie un établissement d'entreprise en France. Son dernier chiffre est une clé de contrôle (algorithme de Luhn).\n- **Schéma** : la description des champs attendus et de la règle à appliquer à chacun.\n\n**Ce que ton programme doit faire**\nÉcris le module `validation.py` (docstrings et annotations de type), avec `__version__ = \"1.0.0\"` et `__all__ = [\"est_email\", \"est_code_postal\", \"est_telephone\", \"est_siret\", \"valider\"]` :\n- `_chiffres(texte)` (interne) : retire espaces, points et tirets ;\n- `est_email(valeur)` : un seul `@`, une partie locale non vide, un domaine qui contient un point sans commencer ni finir par un point ;\n- `est_code_postal(valeur)` : 5 chiffres, entre `01000` et `98999` ;\n- `est_telephone(valeur)` : après `_chiffres`, `+33` est remplacé par `0` ; il faut alors 10 chiffres commençant par `0`, le deuxième chiffre n'étant pas `0` ;\n- `est_siret(valeur)` : après `_chiffres`, 14 chiffres qui respectent Luhn : en partant de la droite, on double un chiffre sur deux (le 2e, le 4e…), on retire 9 si le résultat dépasse 9, et la somme doit être un multiple de 10 ;\n- `REGLES` : le dictionnaire `{\"email\": est_email, \"code_postal\": est_code_postal, \"telephone\": est_telephone, \"siret\": est_siret}` ;\n- `valider(donnees, schema)` : `schema` associe un champ à un nom de règle. Renvoie `{champ: message}` : `\"Champ obligatoire.\"` si la valeur est absente ou vide, `\"Format invalide (code_postal).\"` si la règle échoue. `KeyError` pour une règle inconnue.",
        starter: "REGLES = {\"email\": est_email, \"code_postal\": est_code_postal, \"telephone\": est_telephone, \"siret\": est_siret}\n\n\n",
        hints: ["Une fonction est une valeur comme une autre : `REGLES[regle](valeur)` appelle la bonne fonction.","Pour Luhn : `for i, c in enumerate(reversed(valeur)):` et double quand `i % 2 == 1`.","Dans VS Code, crée le dossier `validation/` avec `__init__.py`, puis importe la bibliothèque depuis tes autres projets : `from validation import est_email`."],
        solution: "\"\"\"validation : petite bibliothèque réutilisable pour vérifier des données françaises.\"\"\"\n\n__version__ = \"1.0.0\"\n__all__ = [\"est_email\", \"est_code_postal\", \"est_telephone\", \"est_siret\", \"valider\"]\n\n\ndef _chiffres(texte: str) -> str:\n    \"\"\"Retire espaces, points et tirets.\"\"\"\n    for signe in \" .-\":\n        texte = texte.replace(signe, \"\")\n    return texte\n\n\ndef est_email(valeur: str) -> bool:\n    \"\"\"Vrai si l'adresse a un seul @, une partie locale et un domaine avec un point.\"\"\"\n    valeur = valeur.strip()\n    if valeur.count(\"@\") != 1:\n        return False\n    local, domaine = valeur.split(\"@\")\n    return bool(local) and \".\" in domaine and not domaine.startswith(\".\") and not domaine.endswith(\".\")\n\n\ndef est_code_postal(valeur: str) -> bool:\n    \"\"\"Vrai pour 5 chiffres, de 01000 à 98999.\"\"\"\n    valeur = valeur.strip()\n    return len(valeur) == 5 and valeur.isdigit() and 1000 <= int(valeur) <= 98999\n\n\ndef est_telephone(valeur: str) -> bool:\n    \"\"\"Vrai pour un numéro français : 10 chiffres commençant par 0, ou +33 suivi de 9 chiffres.\"\"\"\n    valeur = _chiffres(valeur.strip())\n    if valeur.startswith(\"+33\"):\n        valeur = \"0\" + valeur[3:]\n    return len(valeur) == 10 and valeur.isdigit() and valeur[0] == \"0\" and valeur[1] != \"0\"\n\n\ndef est_siret(valeur: str) -> bool:\n    \"\"\"Vrai pour 14 chiffres qui respectent l'algorithme de Luhn.\"\"\"\n    valeur = _chiffres(valeur)\n    if len(valeur) != 14 or not valeur.isdigit():\n        return False\n    total = 0\n    for i, c in enumerate(reversed(valeur)):\n        n = int(c)\n        if i % 2 == 1:\n            n *= 2\n            if n > 9:\n                n -= 9\n        total += n\n    return total % 10 == 0\n\n\nREGLES = {\"email\": est_email, \"code_postal\": est_code_postal, \"telephone\": est_telephone, \"siret\": est_siret}\n\n\ndef valider(donnees: dict, schema: dict) -> dict:\n    \"\"\"Vérifie chaque champ du schéma (champ -> nom de règle) et renvoie {champ: message} pour les erreurs.\"\"\"\n    erreurs = {}\n    for champ, regle in schema.items():\n        if regle not in REGLES:\n            raise KeyError(f\"Règle inconnue : {regle}\")\n        valeur = donnees.get(champ)\n        if valeur is None or str(valeur).strip() == \"\":\n            erreurs[champ] = \"Champ obligatoire.\"\n        elif not REGLES[regle](str(valeur)):\n            erreurs[champ] = f\"Format invalide ({regle}).\"\n    return erreurs\n",
        test: {"kind":"func","cases":[{"call":"[est_email('awa@mail.fr'), est_email('awa@mail'), est_email('a@b@c.fr')]","expect":"[True, False, False]"},{"call":"[est_code_postal(x) for x in ['75001', '01000', '00999', '99000', '7500']]","expect":"[True, True, False, False, False]"},{"call":"[est_telephone(x) for x in ['06 12 34 56 78', '+33 6 12 34 56 78', '06.12.34.56.78', '00 12 34 56 78', '0612']]","expect":"[True, True, True, False, False]"},{"call":"[est_siret('732 829 320 00074'), est_siret('73282932000075'), est_siret('123')]","expect":"[True, False, False]"},{"call":"[__version__, sorted(__all__)]","expect":"['1.0.0', ['est_code_postal', 'est_email', 'est_siret', 'est_telephone', 'valider']]"},{"call":"valider({'email': 'a@b.fr', 'cp': '7500', 'siret': ''}, {'email': 'email', 'cp': 'code_postal', 'siret': 'siret'})","expect":"{'cp': 'Format invalide (code_postal).', 'siret': 'Champ obligatoire.'}"},{"call":"valider({'x': '1'}, {'x': 'iban'})","raises":"KeyError"}]},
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
        id: "s9-c3", type: "mini", title: "Mini-projet 9.9 · Validateur de carte bancaire et d'IBAN",
        prompt: "**Mise en situation**\nUne association encaisse les adhésions sur son site. Un adhérent tape son numéro de carte avec un chiffre inversé : le paiement échoue après plusieurs secondes, il réessaie, se décourage et n'adhère jamais. Les sites professionnels vérifient le format des numéros de carte et d'IBAN avant même de contacter la banque, grâce à des clés de contrôle. Comme une erreur sur l'argent ne pardonne pas, tu écris ce validateur en commençant par les tests : c'est le développement piloté par les tests.\n\n**Les mots à connaître**\n- **Clé de contrôle** : des chiffres calculés à partir des autres, qui permettent de repérer une faute de frappe.\n- **Algorithme de Luhn** : le calcul qui vérifie les numéros de carte bancaire.\n- **IBAN** : le numéro international d'un compte bancaire (FR76…). Il se vérifie avec un calcul « modulo 97 ».\n- **TDD** : Test-Driven Development : on écrit d'abord le test qui échoue, puis le code qui le fait passer, puis on améliore le code.\n\n**Ce que ton programme doit faire**\nÉcris les validateurs (dans VS Code, écris **d'abord** les tests pytest, puis le code) :\n- `luhn_valide(numero)` : l'algorithme de Luhn. Les espaces sont ignorés ; tout autre caractère non numérique, ou moins de 12 chiffres → `False`. En partant de la droite, on double un chiffre sur deux (le 2ᵉ, le 4ᵉ…) en retirant 9 si le résultat dépasse 9 ; le numéro est valide si la somme est un multiple de 10 ;\n- `type_carte(numero)` : `\"Visa\"` (commence par 4), `\"Mastercard\"` (51 à 55), `\"American Express\"` (34 ou 37), sinon `\"Inconnue\"` ;\n- `iban_valide(iban)` : espaces ignorés, majuscules ; au moins 15 caractères ; on déplace les 4 premiers caractères à la fin, on remplace chaque lettre par un nombre (A = 10 … Z = 35) ; l'IBAN est valide si ce grand nombre modulo 97 vaut 1.",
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
        id: "s9-m10", type: "mini", title: "Mini-projet 9.10 · Convertisseur de chiffres romains",
        prompt: "**Mise en situation**\nUn éditeur de livres numériques doit afficher les numéros de chapitres, de siècles et les pages de préface en chiffres romains (XIV, XXI, iv). Son ancien code se trompait sur les cas comme 4, 9 ou 1994, et personne ne l'avait remarqué faute de tests. C'est l'exercice classique pour apprendre le TDD : les règles sont simples mais pleines de pièges. Ton module convertit dans les deux sens, et chaque piège est d'abord écrit sous forme de test.\n\n**Les mots à connaître**\n- **Notation soustractive** : un symbole plus petit placé avant un plus grand se soustrait : IV = 4, IX = 9, CM = 900.\n- **Cas limite** : une valeur au bord des règles (0, 4000, une chaîne vide) qu'un bon test vérifie toujours.\n- **Aller-retour** : convertir dans un sens puis dans l'autre doit redonner la valeur de départ : un test très efficace.\n\n**Ce que ton programme doit faire**\nLe module `romains.py` :\n- `vers_romain(n)` : `1994` → `\"MCMXCIV\"`, pour 1 ≤ n ≤ 3999, sinon `ValueError`\n- `depuis_romain(s)` : `\"MCMXCIV\"` → `1994`, lève `ValueError` si la chaîne contient un caractère invalide\nLe correcteur lance les mêmes tests que le livre : 1, 3, 4, 9, 14, 40, 90, 400, 1994, 3999, les erreurs 0 et 4000, et l'**aller-retour** pour tout n de 1 à 3999.",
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
      {
        id: "s9-m11",
        type: "mini",
        title: "Mini-projet 9.11 · Moteur de panier et de codes promo",
        prompt: "**Mise en situation**\nPendant le Black Friday, un site de vêtements a laissé ses clients cumuler deux codes de 30 % : certaines commandes sont parties presque gratuitement, et l'entreprise a perdu des milliers d'euros en une nuit. Les règles de remise sont un des endroits les plus risqués d'un site marchand : une petite erreur coûte très cher. Ton moteur de panier applique des règles précises, et chaque règle est protégée par un test écrit avant le code.\n\n**Les mots à connaître**\n- **Code promo** : un code saisi par le client pour obtenir une réduction.\n- **Remise en pourcentage** : une réduction proportionnelle au sous-total (10 %).\n- **Remise en montant** : une réduction fixe (5 €), jamais supérieure au panier.\n- **Cumul** : le fait d'utiliser plusieurs codes sur la même commande.\n- **Minimum d'achat** : le montant de panier nécessaire pour qu'un code soit accepté.\n\n**Ce que ton programme doit faire**\nUn article est un tuple `(nom, prix_unitaire, quantite)`. Les codes sont un dictionnaire `CODE → {\"type\": \"pourcentage\" ou \"montant\", \"valeur\": …, \"minimum\": …}` (`minimum` facultatif). Écris (dans VS Code, **d'abord** les tests pytest) :\n- `sous_total(articles)` : la somme prix × quantité, arrondie à 2 ;\n- `appliquer_code(montant, code, codes)` : le code est accepté en minuscules ou majuscules. Renvoie la remise arrondie à 2 (un code « montant » ne dépasse jamais `montant`). `ValueError(\"Code inconnu.\")` ou `ValueError(\"Montant minimum non atteint : 100.00 €\")` ;\n- `total(articles, codes_saisis, codes, frais_port=4.90, seuil_port=60)` : applique chaque code au sous-total. `ValueError(\"Code déjà utilisé.\")` si un code est saisi deux fois, `ValueError(\"Un seul code en pourcentage par commande.\")` si on cumule deux codes en pourcentage (les codes « montant » se cumulent). La remise totale ne dépasse jamais le sous-total. Le port est offert si le montant après remise atteint le seuil (ou si le panier est vide). Renvoie `{\"sous_total\", \"remise\", \"port\", \"total\"}`.",
        starter: "\n",
        hints: ["Commence par un test très simple : un panier vide coûte 0. Puis ajoute les règles une par une.","Garde une liste `deja` des codes appliqués, en majuscules.","`any(codes[c][\"type\"] == \"pourcentage\" for c in deja)` dit si un code en pourcentage est déjà passé."],
        solution: "def sous_total(articles):\n    return round(sum(prix * quantite for _, prix, quantite in articles), 2)\n\n\ndef appliquer_code(montant, code, codes):\n    code = code.strip().upper()\n    if code not in codes:\n        raise ValueError(\"Code inconnu.\")\n    regle = codes[code]\n    if montant < regle.get(\"minimum\", 0):\n        raise ValueError(f\"Montant minimum non atteint : {regle['minimum']:.2f} €\")\n    if regle[\"type\"] == \"pourcentage\":\n        return round(montant * regle[\"valeur\"] / 100, 2)\n    return round(min(regle[\"valeur\"], montant), 2)\n\n\ndef total(articles, codes_saisis, codes, frais_port=4.90, seuil_port=60):\n    st = sous_total(articles)\n    deja = []\n    remise = 0\n    for code in codes_saisis:\n        code = code.strip().upper()\n        if code in deja:\n            raise ValueError(\"Code déjà utilisé.\")\n        if code in codes and codes[code][\"type\"] == \"pourcentage\" and any(codes[c][\"type\"] == \"pourcentage\" for c in deja):\n            raise ValueError(\"Un seul code en pourcentage par commande.\")\n        remise += appliquer_code(st, code, codes)\n        deja.append(code)\n    remise = min(round(remise, 2), st)\n    apres_remise = st - remise\n    port = 0 if apres_remise >= seuil_port or st == 0 else frais_port\n    return {\"sous_total\": st, \"remise\": remise, \"port\": port, \"total\": round(apres_remise + port, 2)}\n",
        test: {"kind":"func","cases":[{"call":"sous_total(A)","setup":"A = [('Clavier', 49.9, 1), ('Souris', 19.9, 2), ('Tapis', 9.5, 1)]\nK = {'BIENVENUE': {'type': 'pourcentage', 'valeur': 10}, 'CADEAU5': {'type': 'montant', 'valeur': 5}, 'VIP20': {'type': 'pourcentage', 'valeur': 20, 'minimum': 100}}","expect":"99.2"},{"call":"[appliquer_code(99.2, 'bienvenue', K), appliquer_code(3, 'CADEAU5', K)]","setup":"A = [('Clavier', 49.9, 1), ('Souris', 19.9, 2), ('Tapis', 9.5, 1)]\nK = {'BIENVENUE': {'type': 'pourcentage', 'valeur': 10}, 'CADEAU5': {'type': 'montant', 'valeur': 5}, 'VIP20': {'type': 'pourcentage', 'valeur': 20, 'minimum': 100}}","expect":"[9.92, 3]"},{"call":"appliquer_code(99.2, 'VIP20', K)","setup":"A = [('Clavier', 49.9, 1), ('Souris', 19.9, 2), ('Tapis', 9.5, 1)]\nK = {'BIENVENUE': {'type': 'pourcentage', 'valeur': 10}, 'CADEAU5': {'type': 'montant', 'valeur': 5}, 'VIP20': {'type': 'pourcentage', 'valeur': 20, 'minimum': 100}}","raises":"ValueError"},{"call":"appliquer_code(99.2, 'NOEL', K)","setup":"A = [('Clavier', 49.9, 1), ('Souris', 19.9, 2), ('Tapis', 9.5, 1)]\nK = {'BIENVENUE': {'type': 'pourcentage', 'valeur': 10}, 'CADEAU5': {'type': 'montant', 'valeur': 5}, 'VIP20': {'type': 'pourcentage', 'valeur': 20, 'minimum': 100}}","raises":"ValueError"},{"call":"total(A, [], K)","setup":"A = [('Clavier', 49.9, 1), ('Souris', 19.9, 2), ('Tapis', 9.5, 1)]\nK = {'BIENVENUE': {'type': 'pourcentage', 'valeur': 10}, 'CADEAU5': {'type': 'montant', 'valeur': 5}, 'VIP20': {'type': 'pourcentage', 'valeur': 20, 'minimum': 100}}","expect":"{'sous_total': 99.2, 'remise': 0, 'port': 0, 'total': 99.2}"},{"call":"total(A, ['bienvenue', 'CADEAU5'], K)","setup":"A = [('Clavier', 49.9, 1), ('Souris', 19.9, 2), ('Tapis', 9.5, 1)]\nK = {'BIENVENUE': {'type': 'pourcentage', 'valeur': 10}, 'CADEAU5': {'type': 'montant', 'valeur': 5}, 'VIP20': {'type': 'pourcentage', 'valeur': 20, 'minimum': 100}}","expect":"{'sous_total': 99.2, 'remise': 14.92, 'port': 0, 'total': 84.28}"},{"call":"total([('Câble', 8, 1)], ['cadeau5'], K)","setup":"A = [('Clavier', 49.9, 1), ('Souris', 19.9, 2), ('Tapis', 9.5, 1)]\nK = {'BIENVENUE': {'type': 'pourcentage', 'valeur': 10}, 'CADEAU5': {'type': 'montant', 'valeur': 5}, 'VIP20': {'type': 'pourcentage', 'valeur': 20, 'minimum': 100}}","expect":"{'sous_total': 8, 'remise': 5, 'port': 4.9, 'total': 7.9}"},{"call":"total(A, ['BIENVENUE', 'VIP20'], K)","setup":"A = [('Clavier', 49.9, 1), ('Souris', 19.9, 2), ('Tapis', 9.5, 1)]\nK = {'BIENVENUE': {'type': 'pourcentage', 'valeur': 10}, 'CADEAU5': {'type': 'montant', 'valeur': 5}, 'VIP20': {'type': 'pourcentage', 'valeur': 20, 'minimum': 100}}\nA = A * 2","raises":"ValueError"},{"call":"total(A, ['CADEAU5', 'cadeau5'], K)","setup":"A = [('Clavier', 49.9, 1), ('Souris', 19.9, 2), ('Tapis', 9.5, 1)]\nK = {'BIENVENUE': {'type': 'pourcentage', 'valeur': 10}, 'CADEAU5': {'type': 'montant', 'valeur': 5}, 'VIP20': {'type': 'pourcentage', 'valeur': 20, 'minimum': 100}}","raises":"ValueError"},{"call":"total([('Clé', 3, 1)], ['CADEAU5'], K)","setup":"A = [('Clavier', 49.9, 1), ('Souris', 19.9, 2), ('Tapis', 9.5, 1)]\nK = {'BIENVENUE': {'type': 'pourcentage', 'valeur': 10}, 'CADEAU5': {'type': 'montant', 'valeur': 5}, 'VIP20': {'type': 'pourcentage', 'valeur': 20, 'minimum': 100}}","expect":"{'sous_total': 3, 'remise': 3, 'port': 4.9, 'total': 4.9}"}]},
      },
      {
        id: "s9-m12",
        type: "mini",
        title: "Mini-projet 9.12 · Calcul de l'impôt sur le revenu",
        prompt: "**Mise en situation**\nChaque printemps, des millions de foyers se demandent combien ils paieront d'impôt, et beaucoup croient à tort qu'en « changeant de tranche », tout leur revenu sera taxé plus fort. Un cabinet comptable veut un simulateur fiable pour répondre à ses clients. Une erreur de calcul engage sa responsabilité : chaque règle du barème doit donc être vérifiée par des tests. Ton module calcule l'impôt comme l'administration, en version simplifiée.\n\n**Les mots à connaître**\n- **Revenu imposable** : le revenu sur lequel on calcule l'impôt, après certaines déductions.\n- **Barème progressif par tranches** : chaque tranche de revenu a son taux : seule la partie du revenu dans une tranche est taxée à ce taux.\n- **Quotient familial** : on divise le revenu par le nombre de parts du foyer, on calcule l'impôt d'une part, puis on multiplie par le nombre de parts.\n- **Parts** : 1 par adulte seul, 2 pour un couple, + 0,5 pour chacun des deux premiers enfants, + 1 à partir du troisième.\n- **Taux moyen et tranche marginale** : le taux moyen est l'impôt divisé par le revenu ; la tranche marginale est le taux de la tranche la plus haute atteinte.\n\n**Ce que ton programme doit faire**\nLa constante `TRANCHES = [(11497, 0), (29315, 11), (83823, 30), (180294, 41), (None, 45)]` est fournie : chaque tuple donne la limite haute d'une tranche et son taux (le barème utilisé ici s'inspire du barème français 2025 ; on ignore les plafonds et décotes). Écris :\n- `parts(situation, enfants=0)` : `\"celibataire\"` → 1, `\"couple\"` → 2, plus les parts des enfants. `ValueError` pour une autre situation ou un nombre d'enfants négatif ;\n- `impot_par_part(revenu)` : l'impôt d'une part avec le barème progressif (0 pour un revenu nul ou négatif) ;\n- `tranche_marginale(revenu_par_part)` : le taux de la tranche atteinte ;\n- `impot(revenu, situation, enfants=0)` : revenu ÷ parts, impôt d'une part × parts, arrondi à l'euro avec `round` ;\n- `taux_moyen(revenu, montant_impot)` : en %, arrondi à 1 décimale (0.0 si le revenu est nul).",
        starter: "TRANCHES = [(11497, 0), (29315, 11), (83823, 30), (180294, 41), (None, 45)]\n\n\n",
        hints: ["Écris d'abord les tests des cas connus : un célibataire à 30 000 € paie 2 165 €.","Dans `impot_par_part`, parcours les tranches avec une variable `bas` (limite basse) : tant que le revenu dépasse la limite haute, ajoute toute la tranche ; sinon ajoute la partie restante et arrête.","`min(enfants, 2)` enfants comptent 0,5 ; `max(enfants - 2, 0)` enfants comptent 1."],
        solution: "TRANCHES = [(11497, 0), (29315, 11), (83823, 30), (180294, 41), (None, 45)]\n\n\ndef parts(situation, enfants=0):\n    if situation == \"celibataire\":\n        n = 1\n    elif situation == \"couple\":\n        n = 2\n    else:\n        raise ValueError(\"Situation inconnue.\")\n    if enfants < 0:\n        raise ValueError(\"Nombre d'enfants invalide.\")\n    n += 0.5 * min(enfants, 2) + max(enfants - 2, 0)\n    return n\n\n\ndef impot_par_part(revenu):\n    impot = 0\n    bas = 0\n    for haut, taux in TRANCHES:\n        if haut is None or revenu <= haut:\n            impot += (revenu - bas) * taux / 100\n            break\n        impot += (haut - bas) * taux / 100\n        bas = haut\n    return impot if revenu > 0 else 0\n\n\ndef tranche_marginale(revenu_par_part):\n    for haut, taux in TRANCHES:\n        if haut is None or revenu_par_part <= haut:\n            return taux\n\n\ndef impot(revenu, situation, enfants=0):\n    n = parts(situation, enfants)\n    return round(impot_par_part(revenu / n) * n)\n\n\ndef taux_moyen(revenu, montant_impot):\n    if revenu <= 0:\n        return 0.0\n    return round(montant_impot / revenu * 100, 1)\n",
        test: {"kind":"func","cases":[{"call":"[parts('celibataire'), parts('couple', 1), parts('couple', 2), parts('couple', 3), parts('celibataire', 4)]","expect":"[1, 2.5, 3.0, 4.0, 4.0]"},{"call":"parts('pacsé')","raises":"ValueError"},{"call":"parts('couple', -1)","raises":"ValueError"},{"call":"[round(impot_par_part(30000), 2), impot_par_part(11497), impot_par_part(-5)]","expect":"[2165.48, 0, 0]"},{"call":"[impot(30000, 'celibataire'), impot(60000, 'couple', 2), impot(10000, 'celibataire'), impot(250000, 'celibataire')]","expect":"[2165, 2806, 0, 89233]"},{"call":"[tranche_marginale(5000), tranche_marginale(30000), tranche_marginale(200000)]","expect":"[0, 30, 45]"},{"call":"[taux_moyen(30000, 2165), taux_moyen(0, 0)]","expect":"[7.2, 0.0]"}]},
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
        id: "s10-c4", type: "mini", title: "Mini-projet 10.7 · Détection d'intrusions dans des journaux serveur",
        prompt: "**Mise en situation**\nLe serveur d'une petite boutique en ligne ralentit toutes les nuits. En regardant les journaux de connexion, l'hébergeur découvre des milliers de tentatives de connexion au compte administrateur depuis quelques adresses : une attaque par force brute. Personne ne lisait ces journaux, trop longs pour un humain. Ton programme les analyse automatiquement et signale les adresses suspectes, comme les outils de sécurité des entreprises.\n\n**Les mots à connaître**\n- **Journal (log)** : le fichier où un serveur écrit chaque événement : date, heure, résultat, utilisateur, adresse.\n- **Adresse IP** : le numéro qui identifie une machine sur Internet (ex. 192.168.1.24).\n- **Attaque par force brute** : essayer des milliers de mots de passe jusqu'à trouver le bon.\n- **Expression régulière** : un motif qui décrit la forme d'un texte, pour le retrouver ou le découper (module `re`).\n\n**Ce que ton programme doit faire**\nAnalyse un journal de connexions pour repérer les attaques. Chaque ligne ressemble à :\n`2026-11-26 03:14:07 ECHEC user=admin ip=192.168.1.24`\nÉcris avec `re`, `datetime` et `collections.Counter` :\n- `lire_evenement(ligne)` : `{\"moment\": datetime, \"statut\": \"ECHEC\" ou \"SUCCES\", \"utilisateur\": …, \"ip\": …}`, ou `None` si la ligne ne correspond pas ;\n- `ips_suspectes(lignes, seuil=5)` : les IP ayant au moins `seuil` échecs, `[(ip, nombre), …]` du plus grand au plus petit nombre ;\n- `attaques_rapides(lignes, n=3, fenetre=60)` : l'ensemble des IP qui ont au moins `n` échecs en `fenetre` secondes ou moins (entre le premier et le dernier de ces `n` échecs) ;\n- `compromis(lignes, seuil=3)` : les IP qui ont réussi une connexion **après** au moins `seuil` échecs (triées).",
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
        id: "s10-m8", type: "mini", title: "Mini-projet 10.8 · Rangement automatique d'un dossier",
        prompt: "**Mise en situation**\nLe dossier Téléchargements d'une assistante de direction contient 2 000 fichiers : factures, photos, contrats, installateurs. Retrouver un document prend dix minutes, et un contrat important a déjà été supprimé par erreur avec un lot de fichiers inutiles. Ton programme range automatiquement chaque fichier dans un sous-dossier selon son type, sans jamais écraser un fichier existant, et propose un mode simulation pour voir ce qu'il ferait avant d'agir.\n\n**Les mots à connaître**\n- **Extension** : la fin du nom de fichier qui indique son type : `.pdf`, `.jpg`, `.zip`.\n- **pathlib** : le module de la bibliothèque standard pour manipuler chemins, dossiers et fichiers.\n- **Mode simulation (dry run)** : le programme affiche ce qu'il ferait, sans rien modifier : indispensable avant une opération risquée.\n- **Collision de noms** : deux fichiers qui porteraient le même nom au même endroit : on en renomme un au lieu d'écraser.\n\n**Ce que ton programme doit faire**\nLes trois fonctions pures de l'indice 2 du livre, avec `pathlib` :\n- `categorie_de(fichier)` : la catégorie d'un `Path` selon son extension (insensible à la casse), `\"Autres\"` sinon\n- `chemin_libre(destination)` : renvoie `destination` si elle n'existe pas, sinon `nom (1).ext`, `nom (2).ext`…\n- `planifier(dossier)` : la liste triée des couples `(nom_du_fichier, categorie)` pour les fichiers du dossier, **en ignorant les sous-dossiers et les fichiers cachés**",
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
        id: "s10-m9", type: "mini", title: "Mini-projet 10.9 · Minuteur Pomodoro",
        prompt: "**Mise en situation**\nUn étudiant en télétravail passe ses journées devant l'écran mais n'avance pas : notifications, réseaux sociaux, pauses qui s'éternisent. La méthode Pomodoro, utilisée par beaucoup de développeurs, alterne 25 minutes de concentration et de courtes pauses. Il lui faut un minuteur simple dans le terminal, qui planifie la séance et garde la trace du travail accompli. Ton programme en écrit la logique avec `datetime` et `argparse`.\n\n**Les mots à connaître**\n- **Méthode Pomodoro** : travailler 25 minutes, faire 5 minutes de pause, et une pause longue après 4 cycles.\n- **Cycle** : un bloc de travail suivi de sa pause.\n- **timedelta** : une durée en Python, que l'on ajoute à une heure ou une date.\n- **argparse** : le module qui lit les options de la ligne de commande, comme `--cycles 4`.\n\n**Ce que ton programme doit faire**\nPrépare la logique d'un minuteur Pomodoro en ligne de commande (`python pomodoro.py --cycles 4 --debut 09:00`) :\n- `formater(secondes)` : `\"MM:SS\"` (`1500` → `\"25:00\"`) ;\n- `planifier(debut, cycles=4, travail=25, pause=5, longue=15)` : la liste des séances `(\"09:00\", \"09:25\", \"travail\")`… avec `datetime` et `timedelta`. Après chaque séance de travail vient une pause, **longue** après chaque 4ᵉ séance de travail ; pas de pause après la dernière séance de travail ;\n- `heure_de_fin(debut, **options)` : l'heure de fin de la dernière séance ;\n- `construire_parser()` : `argparse` avec `--debut` (texte, `\"09:00\"` par défaut), `--cycles` (entier, 4), `--travail` (entier, 25), `--pause` (entier, 5).",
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
      {
        id: "s10-m10",
        type: "mini",
        title: "Mini-projet 10.10 · Calculateur de jours ouvrés",
        prompt: "**Mise en situation**\nUn e-commerçant promet « livraison en 3 jours ouvrés ». En mai, avec ses nombreux jours fériés, les dates affichées sur le site étaient fausses : des clients ont attendu leurs colis plus longtemps que promis et ont demandé des remboursements. Les services juridiques comptent aussi les délais de contrats en jours ouvrés. Ton programme calcule ces délais exactement, y compris les jours fériés qui dépendent de la date de Pâques.\n\n**Les mots à connaître**\n- **Jour ouvré** : un jour normalement travaillé : du lundi au vendredi, hors jours fériés.\n- **Jour férié** : un jour de fête légale, non travaillé. La France en compte 11.\n- **Fête mobile** : un jour férié dont la date change chaque année : le lundi de Pâques, l'Ascension (Pâques + 39 jours) et le lundi de Pentecôte (Pâques + 50 jours).\n- **datetime.date** : un objet Python qui représente une date ; `weekday()` vaut 0 le lundi et 6 le dimanche.\n\n**Ce que ton programme doit faire**\nÉcris, avec `datetime.date` et `timedelta` :\n- `paques(annee)` : la date du dimanche de Pâques, avec l'algorithme de Meeus (calendrier grégorien) :\n```\na = annee % 19 ; b, c = divmod(annee, 100) ; d, e = divmod(b, 4)\nf = (b + 8) // 25 ; g = (b - f + 1) // 3\nh = (19*a + b - d - g + 15) % 30 ; i, k = divmod(c, 4)\nl = (32 + 2*e + 2*i - h - k) % 7 ; m = (a + 11*h + 22*l) // 451\nmois, jour = divmod(h + l - 7*m + 114, 31) → date(annee, mois, jour + 1)\n```\n- `jours_feries(annee)` : l'**ensemble** des 11 jours fériés : 1er janvier, lundi de Pâques, 1er mai, 8 mai, Ascension, lundi de Pentecôte, 14 juillet, 15 août, 1er novembre, 11 novembre, 25 décembre ;\n- `est_ouvre(jour)` : `True` du lundi au vendredi, hors jours fériés ;\n- `ajouter_jours_ouvres(debut, n)` : la date atteinte après `n` jours ouvrés (le jour de départ ne compte pas) ;\n- `jours_ouvres_entre(debut, fin)` : le nombre de jours ouvrés de `debut` à `fin` inclus (0 si `fin` est avant `debut`).",
        starter: "from datetime import date, timedelta\n\n\n",
        hints: ["`date(2026, 4, 5) + timedelta(days=1)` donne le lendemain.","`{date(annee, m, j) for m, j in fixes}` construit l'ensemble des fêtes à date fixe, puis `|=` ajoute les fêtes mobiles.","Pour ajouter des jours ouvrés : avance d'un jour à la fois et ne décompte que les jours où `est_ouvre` est vrai."],
        solution: "from datetime import date, timedelta\n\n\ndef paques(annee):\n    \"\"\"Date du dimanche de Pâques (algorithme de Meeus, calendrier grégorien).\"\"\"\n    a = annee % 19\n    b, c = divmod(annee, 100)\n    d, e = divmod(b, 4)\n    f = (b + 8) // 25\n    g = (b - f + 1) // 3\n    h = (19 * a + b - d - g + 15) % 30\n    i, k = divmod(c, 4)\n    l = (32 + 2 * e + 2 * i - h - k) % 7\n    m = (a + 11 * h + 22 * l) // 451\n    mois, jour = divmod(h + l - 7 * m + 114, 31)\n    return date(annee, mois, jour + 1)\n\n\ndef jours_feries(annee):\n    p = paques(annee)\n    fixes = [(1, 1), (5, 1), (5, 8), (7, 14), (8, 15), (11, 1), (11, 11), (12, 25)]\n    feries = {date(annee, m, j) for m, j in fixes}\n    feries |= {p + timedelta(days=1), p + timedelta(days=39), p + timedelta(days=50)}\n    return feries\n\n\ndef est_ouvre(jour):\n    return jour.weekday() < 5 and jour not in jours_feries(jour.year)\n\n\ndef ajouter_jours_ouvres(debut, n):\n    jour = debut\n    while n > 0:\n        jour += timedelta(days=1)\n        if est_ouvre(jour):\n            n -= 1\n    return jour\n\n\ndef jours_ouvres_entre(debut, fin):\n    compte = 0\n    jour = debut\n    while jour <= fin:\n        if est_ouvre(jour):\n            compte += 1\n        jour += timedelta(days=1)\n    return compte\n",
        test: {"kind":"func","cases":[{"call":"[paques(2024), paques(2025), paques(2026)]","setup":"from datetime import date","expect":"[date(2024, 3, 31), date(2025, 4, 20), date(2026, 4, 5)]"},{"call":"len(jours_feries(2026))","setup":"from datetime import date","expect":"11"},{"call":"sorted(jours_feries(2026))[1:5]","setup":"from datetime import date","expect":"[date(2026, 4, 6), date(2026, 5, 1), date(2026, 5, 8), date(2026, 5, 14)]"},{"call":"[est_ouvre(date(2026, 7, 14)), est_ouvre(date(2026, 7, 15)), est_ouvre(date(2026, 7, 18))]","setup":"from datetime import date","expect":"[False, True, False]"},{"call":"[ajouter_jours_ouvres(date(2026, 4, 30), 3), ajouter_jours_ouvres(date(2026, 12, 24), 2), ajouter_jours_ouvres(date(2026, 3, 2), 0)]","setup":"from datetime import date","expect":"[date(2026, 5, 6), date(2026, 12, 29), date(2026, 3, 2)]"},{"call":"[jours_ouvres_entre(date(2026, 5, 1), date(2026, 5, 31)), jours_ouvres_entre(date(2026, 5, 31), date(2026, 5, 1))]","setup":"from datetime import date","expect":"[17, 0]"}]},
      },
      {
        id: "s10-m11",
        type: "mini",
        title: "Mini-projet 10.11 · Extracteur de données de factures",
        prompt: "**Mise en situation**\nLe service comptable d'une PME reçoit 300 factures fournisseurs par mois. Une personne recopie à la main le numéro, la date et le montant de chacune dans le logiciel de comptabilité : c'est long, et les fautes de frappe créent des écarts que l'expert-comptable doit chercher pendant des heures. Les entreprises automatisent ce travail en extrayant ces informations du texte des factures. Ton programme le fait avec des expressions régulières, même quand chaque fournisseur écrit différemment.\n\n**Les mots à connaître**\n- **Extraction de données** : retrouver automatiquement des informations précises dans un texte libre.\n- **Expression régulière** : un motif comme `\\d{2}/\\d{2}/\\d{4}` qui reconnaît une date écrite 14/03/2026.\n- **Groupe de capture** : la partie entre parenthèses d'un motif, que l'on récupère avec `group(1)`.\n- **Espace insécable** : un espace spécial (`\\u00a0` ou `\\u202f`) souvent utilisé dans les montants : 1 234,56 €.\n\n**Ce que ton programme doit faire**\nÉcris, avec le module `re` :\n- `extraire_numero(texte)` : le numéro après « Facture N° » (ou « no », avec ou sans `:`), de la forme lettres-année-chiffres comme `F-2026-0042`, en majuscules ; `None` s'il est absent. Majuscules et minuscules acceptées partout ;\n- `extraire_date(texte)` : la première date `JJ/MM/AAAA`, en objet `date` ; `None` si absente ou impossible (31/02) ;\n- `extraire_montant(texte)` : le montant après « Total TTC » (avec ou sans `:`), suivi de `€`. Il peut contenir des espaces (normaux ou insécables) et une virgule : `1 234,56 €` → `1234.56` ; `None` s'il est absent ;\n- `extraire_facture(texte)` : `{\"numero\", \"date\", \"montant\"}`, ou `ValueError(\"Champs manquants : numero\")` (champs séparés par `, `) ;\n- `total_par_mois(textes)` : un dictionnaire `\"AAAA-MM\" → total` (arrondi à 2), trié par mois, qui ignore les textes illisibles.",
        starter: "import re\nfrom datetime import date\nRE_NUMERO = re.compile(r\"facture\\s+n[°o]?\\s*:?\\s*([A-Z]+-\\d{4}-\\d+)\", re.IGNORECASE)\nRE_DATE = re.compile(r\"\\b(\\d{2})/(\\d{2})/(\\d{4})\\b\")\nRE_MONTANT = re.compile(r\"total\\s+ttc\\s*:?\\s*([\\d\\s  ]+(?:,\\d{1,2})?)\\s*€\", re.IGNORECASE)\n\n\n",
        hints: ["`re.compile(r\"total\\s+ttc\\s*:?\\s*([\\d\\s\\u00a0\\u202f]+(?:,\\d{1,2})?)\\s*€\", re.IGNORECASE)` capture le montant.","Pour nettoyer le montant : `re.sub(r\"[\\s\\u00a0\\u202f]\", \"\", brut).replace(\",\", \".\")`.","`date(annee, mois, jour)` lève `ValueError` pour une date impossible : attrape-la pour renvoyer `None`."],
        solution: "import re\nfrom datetime import date\n\nRE_NUMERO = re.compile(r\"facture\\s+n[°o]?\\s*:?\\s*([A-Z]+-\\d{4}-\\d+)\", re.IGNORECASE)\nRE_DATE = re.compile(r\"\\b(\\d{2})/(\\d{2})/(\\d{4})\\b\")\nRE_MONTANT = re.compile(r\"total\\s+ttc\\s*:?\\s*([\\d\\s  ]+(?:,\\d{1,2})?)\\s*€\", re.IGNORECASE)\n\n\ndef extraire_numero(texte):\n    m = RE_NUMERO.search(texte)\n    return m.group(1).upper() if m else None\n\n\ndef extraire_date(texte):\n    m = RE_DATE.search(texte)\n    if not m:\n        return None\n    jour, mois, annee = (int(x) for x in m.groups())\n    try:\n        return date(annee, mois, jour)\n    except ValueError:\n        return None\n\n\ndef extraire_montant(texte):\n    m = RE_MONTANT.search(texte)\n    if not m:\n        return None\n    brut = re.sub(r\"[\\s  ]\", \"\", m.group(1)).replace(\",\", \".\")\n    return float(brut)\n\n\ndef extraire_facture(texte):\n    facture = {\"numero\": extraire_numero(texte), \"date\": extraire_date(texte), \"montant\": extraire_montant(texte)}\n    manquants = [champ for champ, valeur in facture.items() if valeur is None]\n    if manquants:\n        raise ValueError(\"Champs manquants : \" + \", \".join(manquants))\n    return facture\n\n\ndef total_par_mois(textes):\n    totaux = {}\n    for texte in textes:\n        try:\n            f = extraire_facture(texte)\n        except ValueError:\n            continue\n        mois = f[\"date\"].strftime(\"%Y-%m\")\n        totaux[mois] = round(totaux.get(mois, 0) + f[\"montant\"], 2)\n    return dict(sorted(totaux.items()))\n",
        test: {"kind":"func","cases":[{"call":"[extraire_numero(F1), extraire_numero(F2), extraire_numero(F3)]","setup":"F1 = 'FACTURE N° F-2026-0042\\nDate : 14/03/2026\\nClient : Boulangerie Martin\\nTotal TTC : 1 234,56 €'\nF2 = 'Facture no INV-2026-7 du 02/04/2026 - total TTC 89,90€'\nF3 = 'Devis 12/03/2026 Total TTC : 50 €'\nfrom datetime import date","expect":"['F-2026-0042', 'INV-2026-7', None]"},{"call":"[extraire_date(F1), extraire_date('31/02/2026'), extraire_date('aucune')]","setup":"F1 = 'FACTURE N° F-2026-0042\\nDate : 14/03/2026\\nClient : Boulangerie Martin\\nTotal TTC : 1 234,56 €'\nF2 = 'Facture no INV-2026-7 du 02/04/2026 - total TTC 89,90€'\nF3 = 'Devis 12/03/2026 Total TTC : 50 €'\nfrom datetime import date","expect":"[date(2026, 3, 14), None, None]"},{"call":"[extraire_montant(F1), extraire_montant(F2), extraire_montant('Total TTC : 1\\u202f234,5 €'), extraire_montant('rien')]","setup":"F1 = 'FACTURE N° F-2026-0042\\nDate : 14/03/2026\\nClient : Boulangerie Martin\\nTotal TTC : 1 234,56 €'\nF2 = 'Facture no INV-2026-7 du 02/04/2026 - total TTC 89,90€'\nF3 = 'Devis 12/03/2026 Total TTC : 50 €'\nfrom datetime import date","expect":"[1234.56, 89.9, 1234.5, None]"},{"call":"extraire_facture(F1)","setup":"F1 = 'FACTURE N° F-2026-0042\\nDate : 14/03/2026\\nClient : Boulangerie Martin\\nTotal TTC : 1 234,56 €'\nF2 = 'Facture no INV-2026-7 du 02/04/2026 - total TTC 89,90€'\nF3 = 'Devis 12/03/2026 Total TTC : 50 €'\nfrom datetime import date","expect":"{'numero': 'F-2026-0042', 'date': date(2026, 3, 14), 'montant': 1234.56}"},{"call":"extraire_facture(F3)","setup":"F1 = 'FACTURE N° F-2026-0042\\nDate : 14/03/2026\\nClient : Boulangerie Martin\\nTotal TTC : 1 234,56 €'\nF2 = 'Facture no INV-2026-7 du 02/04/2026 - total TTC 89,90€'\nF3 = 'Devis 12/03/2026 Total TTC : 50 €'\nfrom datetime import date","raises":"ValueError"},{"call":"total_par_mois([F1, F2, F3, 'FACTURE N° A-2026-1 03/03/2026 TOTAL TTC : 100 €'])","setup":"F1 = 'FACTURE N° F-2026-0042\\nDate : 14/03/2026\\nClient : Boulangerie Martin\\nTotal TTC : 1 234,56 €'\nF2 = 'Facture no INV-2026-7 du 02/04/2026 - total TTC 89,90€'\nF3 = 'Devis 12/03/2026 Total TTC : 50 €'\nfrom datetime import date","expect":"{'2026-03': 1334.56, '2026-04': 89.9}"}]},
      },
    ],
  },
  );
})();
