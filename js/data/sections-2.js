/* Pythonnn — Partie 3 du livre « Maîtriser Python » (sections 11 à 15 = chapitres 11 à 15).
   Programmation orientée objet et Python avancé. Mêmes exercices et mini-projets que le livre. */
window.SECTIONS = window.SECTIONS || [];
(function () {
  const R = String.raw;
  const T = (call, expect, setup) => (setup ? { setup, call, expect } : { call, expect });
  const RAISE = (call, raises, setup) => (setup ? { setup, call, raises } : { call, raises });
  const F = (...cases) => ({ kind: "func", cases });

  window.SECTIONS.push(
  /* ============================== SECTION 11 · chapitre 11 */
  {
    id: "s11", phase: 3, label: "Section 11", book: "Chapitre 11",
    title: "Classes et objets",
    goal: "Modéliser le monde avec tes propres types : classes, attributs, méthodes et objets qui collaborent.",
    lesson: {
      points: [
        "Une **classe** est un plan de fabrication ; un **objet** (ou instance) est une chose fabriquée avec ce plan. `class Chien:` puis `rex = Chien(\"Rex\")`.",
        "`__init__(self, ...)` initialise l'objet. `self` désigne l'objet lui-même : `self.nom = nom` crée un **attribut d'instance**.",
        "Une **méthode** est une fonction définie dans la classe ; elle reçoit toujours `self` en premier.",
        "Un **attribut de classe** est partagé par tous les objets : idéal pour un compteur (`Rectangle.nombre_crees += 1`).",
        "`__str__` : le texte lisible pour `print()`. `__repr__` : la version « développeur », idéalement du code qui recrée l'objet.",
        "Des objets **collaborent** : un `Panier` contient des `Article`. Une classe protège ses règles en levant une exception (`raise ValueError(...)`).",
      ],
      example: R`class Chien:
    espece = "canis familiaris"          # attribut de classe

    def __init__(self, nom, age):
        self.nom = nom                    # attributs d'instance
        self.age = age

    def aboyer(self):
        return f"{self.nom} dit : Wouf !"

    def __str__(self):
        return f"{self.nom} ({self.age} ans)"

    def __repr__(self):
        return f"Chien({self.nom!r}, {self.age})"

rex = Chien("Rex", 3)
print(rex.aboyer())
print(rex, repr(rex))`,
    },
    vscode: {
      todo: "Dans chapitre-11/, fais les exercices du chapitre puis portefeuille.py et reservation.py, chacun avec son fichier de tests pytest.",
      git: "git add chapitre-11\ngit commit -m \"Chapitre 11 : portefeuille et réservation de vols\"\ngit push",
    },
    challenges: [
      {
        id: "s11-c1", type: "exercice", title: "Exercices 11.1 et 11.4 · Rectangle",
        prompt: "Crée une classe `Rectangle(largeur, hauteur)` avec :\n- `aire()`, `perimetre()` et `est_carre()` ;\n- `__str__` → `\"Rectangle 4 x 3\"` ;\n- `__repr__` → `\"Rectangle(largeur=4, hauteur=3)\"` ;\n- **(11.4)** un attribut de classe `nombre_crees` qui compte les rectangles créés.",
        starter: R`class Rectangle:
    nombre_crees = 0

    def __init__(self, largeur, hauteur):
        self.largeur = largeur
        self.hauteur = hauteur
`,
        hints: ["Dans `__init__`, ajoute `Rectangle.nombre_crees += 1` (avec le nom de la classe, pas `self`).", "`def aire(self): return self.largeur * self.hauteur`.", "`return f\"Rectangle(largeur={self.largeur}, hauteur={self.hauteur})\"`."],
        solution: R`class Rectangle:
    nombre_crees = 0

    def __init__(self, largeur, hauteur):
        self.largeur = largeur
        self.hauteur = hauteur
        Rectangle.nombre_crees += 1

    def aire(self):
        return self.largeur * self.hauteur

    def perimetre(self):
        return 2 * (self.largeur + self.hauteur)

    def est_carre(self):
        return self.largeur == self.hauteur

    def __str__(self):
        return f"Rectangle {self.largeur} x {self.hauteur}"

    def __repr__(self):
        return f"Rectangle(largeur={self.largeur}, hauteur={self.hauteur})"`,
        test: F(
          T("Rectangle(4, 3).aire()", "12"),
          T("Rectangle(4, 3).perimetre()", "14"),
          T("[Rectangle(4, 3).est_carre(), Rectangle(5, 5).est_carre()]", "[False, True]"),
          T("str(Rectangle(4, 3))", "'Rectangle 4 x 3'"),
          T("repr(Rectangle(4, 3))", "'Rectangle(largeur=4, hauteur=3)'"),
          T("Rectangle.nombre_crees", "3", "Rectangle.nombre_crees = 0\na = Rectangle(1, 2)\nb = Rectangle(3, 3)\nc = Rectangle(2, 8)"),
        ),
      },
      {
        id: "s11-c2", type: "exercice", title: "Exercice 11.2 · Minuteur",
        prompt: "Crée une classe `Minuteur(secondes=0)` :\n- `ajouter(s)` et `retirer(s)` (le minuteur ne descend **jamais sous 0**) ;\n- `__str__` affiche le temps au format `MM:SS`, par exemple `01:55`.",
        starter: R`class Minuteur:
    def __init__(self, secondes=0):
        self.secondes = max(0, secondes)
`,
        hints: ["`self.secondes = max(0, self.secondes - s)`.", "`minutes, secondes = divmod(self.secondes, 60)`.", "`f\"{minutes:02d}:{secondes:02d}\"` complète avec des zéros."],
        solution: R`class Minuteur:
    def __init__(self, secondes=0):
        self.secondes = max(0, secondes)

    def ajouter(self, s):
        self.secondes += s

    def retirer(self, s):
        self.secondes = max(0, self.secondes - s)

    def __str__(self):
        minutes, secondes = divmod(self.secondes, 60)
        return f"{minutes:02d}:{secondes:02d}"`,
        test: F(
          T("str(m)", "'01:55'", "m = Minuteur(125)\nm.retirer(10)"),
          T("str(m)", "'00:00'", "m = Minuteur(30)\nm.retirer(100)"),
          T("str(m)", "'10:05'", "m = Minuteur()\nm.ajouter(600)\nm.ajouter(5)"),
          T("Minuteur(-5).secondes", "0"),
        ),
      },
      {
        id: "s11-c3", type: "exercice", title: "Exercice 11.3 · Panier",
        prompt: "Une classe `Article(nom, prix)` et une classe `Panier` dont l'attribut `contenu` est un dictionnaire `nom → (article, quantité)` :\n- `ajouter(article, quantite=1)` : si l'article est déjà là, **additionne** les quantités ;\n- `retirer(nom)` : enlève l'article (sans erreur s'il n'y est pas) ;\n- `total()` : le prix total.",
        starter: R`class Article:
    def __init__(self, nom, prix):
        self.nom = nom
        self.prix = prix


class Panier:
    def __init__(self):
        self.contenu = {}          # nom -> (article, quantité)
`,
        hints: ["`if article.nom in self.contenu: _, deja = self.contenu[article.nom]` puis `quantite += deja`.", "`self.contenu.pop(nom, None)` ne plante pas si la clé manque.", "`sum(a.prix * q for a, q in self.contenu.values())`."],
        solution: R`class Article:
    def __init__(self, nom, prix):
        self.nom = nom
        self.prix = prix


class Panier:
    def __init__(self):
        self.contenu = {}          # nom -> (article, quantité)

    def ajouter(self, article, quantite=1):
        if article.nom in self.contenu:
            _, deja = self.contenu[article.nom]
            quantite += deja
        self.contenu[article.nom] = (article, quantite)

    def retirer(self, nom):
        self.contenu.pop(nom, None)

    def total(self):
        return sum(a.prix * q for a, q in self.contenu.values())`,
        test: F(
          T("round(p.total(), 2)", "11.2", "p = Panier()\np.ajouter(Article('cahier', 2.5), 3)\np.ajouter(Article('stylo', 1.2))\np.ajouter(Article('cahier', 2.5))"),
          T("p.contenu['cahier'][1]", "4", "p = Panier()\np.ajouter(Article('cahier', 2.5), 3)\np.ajouter(Article('cahier', 2.5))"),
          T("(list(p.contenu), p.total())", "(['stylo'], 1.2)", "p = Panier()\np.ajouter(Article('cahier', 2.5))\np.ajouter(Article('stylo', 1.2))\np.retirer('cahier')\np.retirer('gomme')"),
          T("Panier().total()", "0"),
        ),
      },
      {
        id: "s11-c4", type: "mini", title: "Mini-projet 11.8 · Portefeuille d'investissement simulé",
        prompt: "Simule un portefeuille d'actions avec une classe `Portefeuille(liquidites)` :\n- `positions` : dictionnaire `symbole → [quantite, prix_moyen]` ;\n- `acheter(symbole, quantite, prix)` : `ValueError` si quantité ou prix ≤ 0, ou si les liquidités ne suffisent pas. Le **prix moyen** est pondéré : `(ancienne_qte × ancien_prix + qte × prix) / nouvelle_qte`, arrondi à 2 décimales ;\n- `vendre(symbole, quantite, prix)` : `ValueError` si on n'a pas assez d'actions ; la position disparaît quand la quantité tombe à 0. Renvoie la **plus-value réalisée** `(prix - prix_moyen) × quantite`, arrondie à 2 décimales ;\n- chaque opération ajoute `(\"achat\" ou \"vente\", symbole, quantite, prix)` à `historique` ;\n- `valeur(cours)` : liquidités + valeur des positions au cours actuel (`cours` est un dictionnaire symbole → prix), arrondie à 2 décimales ;\n- `performance(cours)` : variation en % par rapport au capital de départ, arrondie à 2 décimales ;\n- `__str__` → `Portefeuille : 10250.00 € de liquidités, 2 position(s)`.",
        starter: R`class Portefeuille:
    def __init__(self, liquidites):
        self.capital_initial = liquidites
        self.liquidites = liquidites
        self.positions = {}       # symbole -> [quantite, prix_moyen]
        self.historique = []
`,
        hints: ["Dans `acheter` : `cout = quantite * prix` ; `if cout > self.liquidites: raise ValueError(...)`.", "Prix moyen : `ancienne_qte, ancien_prix = self.positions.get(symbole, [0, 0])`.", "`valeur` : `self.liquidites + sum(q * cours[s] for s, (q, _) in self.positions.items())`.", "Performance : `(valeur - capital_initial) / capital_initial * 100`."],
        solution: R`class Portefeuille:
    def __init__(self, liquidites):
        self.capital_initial = liquidites
        self.liquidites = liquidites
        self.positions = {}       # symbole -> [quantite, prix_moyen]
        self.historique = []

    def acheter(self, symbole, quantite, prix):
        if quantite <= 0 or prix <= 0:
            raise ValueError("Quantité et prix doivent être positifs")
        cout = quantite * prix
        if cout > self.liquidites:
            raise ValueError(f"Liquidités insuffisantes ({self.liquidites:.2f} €)")
        ancienne_qte, ancien_prix = self.positions.get(symbole, [0, 0])
        nouvelle_qte = ancienne_qte + quantite
        prix_moyen = round((ancienne_qte * ancien_prix + quantite * prix) / nouvelle_qte, 2)
        self.positions[symbole] = [nouvelle_qte, prix_moyen]
        self.liquidites -= cout
        self.historique.append(("achat", symbole, quantite, prix))

    def vendre(self, symbole, quantite, prix):
        detenu, prix_moyen = self.positions.get(symbole, [0, 0])
        if quantite <= 0 or quantite > detenu:
            raise ValueError(f"Tu ne détiens que {detenu} action(s) {symbole}")
        self.liquidites += quantite * prix
        if quantite == detenu:
            del self.positions[symbole]
        else:
            self.positions[symbole][0] = detenu - quantite
        self.historique.append(("vente", symbole, quantite, prix))
        return round((prix - prix_moyen) * quantite, 2)

    def valeur(self, cours):
        return round(self.liquidites + sum(q * cours[s] for s, (q, _) in self.positions.items()), 2)

    def performance(self, cours):
        return round((self.valeur(cours) - self.capital_initial) / self.capital_initial * 100, 2)

    def __str__(self):
        return f"Portefeuille : {self.liquidites:.2f} € de liquidités, {len(self.positions)} position(s)"`,
        test: F(
          T("(p.positions, p.liquidites)", "({'ORA': [15, 10.67]}, 840)", "p = Portefeuille(1000)\np.acheter('ORA', 10, 10)\np.acheter('ORA', 5, 12)"),
          RAISE("p.acheter('SNT', 10, 200)", "ValueError", "p = Portefeuille(1000)"),
          RAISE("p.acheter('SNT', 0, 20)", "ValueError", "p = Portefeuille(1000)"),
          T("(gain, p.positions, p.liquidites)", "(40, {'ORA': [6, 10.0]}, 980)", "p = Portefeuille(1000)\np.acheter('ORA', 10, 10)\ngain = p.vendre('ORA', 4, 20)"),
          T("(p.vendre('ORA', 10, 8), p.positions)", "(-20, {})", "p = Portefeuille(1000)\np.acheter('ORA', 10, 10)"),
          RAISE("p.vendre('ORA', 11, 10)", "ValueError", "p = Portefeuille(1000)\np.acheter('ORA', 10, 10)"),
          T("[h[0] for h in p.historique]", "['achat', 'achat', 'vente']", "p = Portefeuille(1000)\np.acheter('A', 1, 10)\np.acheter('B', 1, 10)\np.vendre('A', 1, 12)"),
          T("(p.valeur({'A': 12, 'B': 25}), p.performance({'A': 12, 'B': 25}))", "(10300, 3.0)", "p = Portefeuille(10000)\np.acheter('A', 50, 10)\np.acheter('B', 20, 15)"),
          T("str(p)", "'Portefeuille : 9200.00 € de liquidités, 2 position(s)'", "p = Portefeuille(10000)\np.acheter('A', 50, 10)\np.acheter('B', 20, 15)"),
        ),
      },
      {
        id: "s11-m9", type: "mini", title: "Mini-projet 11.9 · Le système de réservation de vols",
        prompt: "Modélise la réservation de sièges dans un avion avec des classes qui collaborent :\n- `Passager(nom, passeport)` avec `__str__` → `\"Awa Diop (SN1234567)\"` ;\n- `Vol(numero, depart, arrivee, rangees=10, lettres=\"ABCDEF\", prix_base=200)` ;\n- `sieges()` : tous les sièges dans l'ordre (`\"1A\"`, `\"1B\"`, …, `\"10F\"`) ; `sieges_libres()` ;\n- `taux_remplissage()` : entre 0 et 1, arrondi à 2 décimales ;\n- `prix_actuel()` : prix dynamique `prix_base × (1 + taux_remplissage)`, arrondi à 2 décimales (plus l'avion est plein, plus c'est cher) ;\n- `reserver(passager, siege=None)` : sans siège, prend le premier libre ; `ValueError` si le siège n'existe pas, est déjà pris, si le vol est complet ou si ce passeport a déjà une place. Renvoie le **code de réservation** `\"SN204-12C\"` (numéro-siège) et mémorise le prix payé ;\n- `annuler(code)` : libère le siège (`KeyError` si le code est inconnu) ;\n- `manifeste()` : liste triée des `\"siège : passager\"` (tri dans l'ordre des sièges).",
        starter: R`class Passager:
    def __init__(self, nom, passeport):
        self.nom = nom
        self.passeport = passeport

    def __str__(self):
        return f"{self.nom} ({self.passeport})"


class Vol:
    def __init__(self, numero, depart, arrivee, rangees=10, lettres="ABCDEF", prix_base=200):
        self.numero = numero
        self.depart, self.arrivee = depart, arrivee
        self.rangees, self.lettres = rangees, lettres
        self.prix_base = prix_base
        self.reservations = {}    # siège -> (passager, prix payé)
`,
        hints: ["`[f\"{r}{l}\" for r in range(1, self.rangees + 1) for l in self.lettres]`.", "Passeport déjà présent : `any(p.passeport == passager.passeport for p, _ in self.reservations.values())`.", "Le code contient le siège : `siege = code.split(\"-\", 1)[1]` (vérifie aussi que le numéro de vol correspond).", "Manifeste : parcours `self.sieges()` dans l'ordre et garde ceux qui sont réservés."],
        solution: R`class Passager:
    def __init__(self, nom, passeport):
        self.nom = nom
        self.passeport = passeport

    def __str__(self):
        return f"{self.nom} ({self.passeport})"


class Vol:
    def __init__(self, numero, depart, arrivee, rangees=10, lettres="ABCDEF", prix_base=200):
        self.numero = numero
        self.depart, self.arrivee = depart, arrivee
        self.rangees, self.lettres = rangees, lettres
        self.prix_base = prix_base
        self.reservations = {}    # siège -> (passager, prix payé)

    def sieges(self):
        return [f"{r}{l}" for r in range(1, self.rangees + 1) for l in self.lettres]

    def sieges_libres(self):
        return [s for s in self.sieges() if s not in self.reservations]

    def taux_remplissage(self):
        return round(len(self.reservations) / len(self.sieges()), 2)

    def prix_actuel(self):
        return round(self.prix_base * (1 + self.taux_remplissage()), 2)

    def reserver(self, passager, siege=None):
        libres = self.sieges_libres()
        if not libres:
            raise ValueError("Vol complet")
        if any(p.passeport == passager.passeport for p, _ in self.reservations.values()):
            raise ValueError(f"{passager} a déjà une place sur ce vol")
        if siege is None:
            siege = libres[0]
        if siege not in self.sieges():
            raise ValueError(f"Le siège {siege} n'existe pas")
        if siege in self.reservations:
            raise ValueError(f"Le siège {siege} est déjà pris")
        self.reservations[siege] = (passager, self.prix_actuel())
        return f"{self.numero}-{siege}"

    def annuler(self, code):
        numero, _, siege = code.partition("-")
        if numero != self.numero or siege not in self.reservations:
            raise KeyError(code)
        del self.reservations[siege]

    def manifeste(self):
        return [f"{s} : {self.reservations[s][0]}" for s in self.sieges() if s in self.reservations]`,
        test: (function () {
          const V = "v = Vol('SN204', 'Dakar', 'Paris', rangees=2, lettres='AB', prix_base=100)\nawa = Passager('Awa Diop', 'SN1234567')\nmoussa = Passager('Moussa Ba', 'SN7654321')";
          return F(
            T("(v.sieges(), str(awa))", "(['1A', '1B', '2A', '2B'], 'Awa Diop (SN1234567)')", V),
            T("(v.reserver(awa), v.reserver(moussa, '2B'), v.sieges_libres())", "('SN204-1A', 'SN204-2B', ['1B', '2A'])", V),
            T("[v.reservations['1A'][1], v.reservations['2B'][1], v.prix_actuel(), v.taux_remplissage()]", "[100, 125.0, 150.0, 0.5]", V + "\nv.reserver(awa)\nv.reserver(moussa, '2B')"),
            RAISE("v.reserver(moussa, '1A')", "ValueError", V + "\nv.reserver(awa)"),
            RAISE("v.reserver(Passager('Awa', 'SN1234567'))", "ValueError", V + "\nv.reserver(awa)"),
            RAISE("v.reserver(moussa, '9Z')", "ValueError", V),
            RAISE("v.reserver(Passager('E', 'E5'))", "ValueError", V + "\nfor i in range(4):\n    v.reserver(Passager(f'P{i}', f'X{i}'))"),
            T("(v.sieges_libres(), v.manifeste())", "(['1A', '1B', '2A'], ['2B : Moussa Ba (SN7654321)'])", V + "\nc = v.reserver(awa)\nv.reserver(moussa, '2B')\nv.annuler(c)"),
            RAISE("v.annuler('SN999-1A')", "KeyError", V + "\nv.reserver(awa)"),
            T("v.manifeste()", "['1A : Moussa Ba (SN7654321)', '2A : Awa Diop (SN1234567)']", V + "\nv.reserver(awa, '2A')\nv.reserver(moussa)"),
          );
        })(),
      },
    ],
  },

  /* ============================== SECTION 12 · chapitre 12 */
  {
    id: "s12", phase: 3, label: "Section 12", book: "Chapitre 12",
    title: "Héritage, polymorphisme et composition",
    goal: "Réutiliser du code avec l'héritage, écrire des comportements polymorphes et des classes abstraites.",
    lesson: {
      points: [
        "**Héritage** : `class Manager(Employe):` récupère tout ce que fait `Employe`. `super().__init__(...)` appelle le constructeur du parent.",
        "**Redéfinir** une méthode : l'enfant écrit sa propre version de `salaire()` et peut réutiliser celle du parent avec `super().salaire()`.",
        "**Polymorphisme** : un même appel (`e.salaire()`) donne un résultat différent selon le type de l'objet. La boucle n'a pas besoin de savoir qui est qui.",
        "**Classe abstraite** (`from abc import ABC, abstractmethod`) : un modèle qu'on ne peut pas instancier ; chaque enfant doit écrire les méthodes abstraites.",
        "**Composition** : « a un » plutôt que « est un ». Une voiture *a un* moteur, elle n'*est* pas un moteur.",
        "Tes propres **exceptions** héritent de `Exception` : `class SoldeInsuffisant(ErreurBanque): pass`.",
      ],
      example: R`from abc import ABC, abstractmethod

class Animal(ABC):
    def __init__(self, nom):
        self.nom = nom

    @abstractmethod
    def cri(self): ...

    def presenter(self):
        return f"{self.nom} fait {self.cri()}"

class Chat(Animal):
    def cri(self):
        return "miaou"

class Vache(Animal):
    def cri(self):
        return "meuh"

for a in [Chat("Tom"), Vache("Marguerite")]:
    print(a.presenter())          # polymorphisme`,
    },
    vscode: {
      todo: "Dans chapitre-12/, fais les exercices du chapitre puis ecosysteme.py, arene.py (avec des tests pour subir() et les capacités) et art_svg.py : ouvre les images générées dans ton navigateur.",
      git: "git add chapitre-12\ngit commit -m \"Chapitre 12 : écosystème, arène et art génératif\"\ngit push",
    },
    challenges: [
      {
        id: "s12-c1", type: "exercice", title: "Exercice 12.1 · Employés",
        prompt: "Classe `Employe(nom, salaire_base)` avec `salaire()`. Trois sous-classes :\n- `Manager(nom, salaire_base, prime)` : salaire + prime ;\n- `Commercial(nom, salaire_base, chiffre_affaires)` : salaire + 5 % du chiffre d'affaires ;\n- `Stagiaire(nom)` : salaire fixe de 600.\nUtilise `super()`.",
        starter: R`class Employe:
    def __init__(self, nom, salaire_base):
        self.nom = nom
        self.salaire_base = salaire_base

    def salaire(self):
        return self.salaire_base
`,
        hints: ["`class Manager(Employe):` puis dans `__init__` : `super().__init__(nom, salaire_base)` et `self.prime = prime`.", "`def salaire(self): return super().salaire() + self.prime`.", "`Stagiaire.__init__(self, nom)` appelle `super().__init__(nom, 600)`."],
        solution: R`class Employe:
    def __init__(self, nom, salaire_base):
        self.nom = nom
        self.salaire_base = salaire_base

    def salaire(self):
        return self.salaire_base


class Manager(Employe):
    def __init__(self, nom, salaire_base, prime):
        super().__init__(nom, salaire_base)
        self.prime = prime

    def salaire(self):
        return super().salaire() + self.prime


class Commercial(Employe):
    def __init__(self, nom, salaire_base, chiffre_affaires):
        super().__init__(nom, salaire_base)
        self.chiffre_affaires = chiffre_affaires

    def salaire(self):
        return super().salaire() + 0.05 * self.chiffre_affaires


class Stagiaire(Employe):
    def __init__(self, nom):
        super().__init__(nom, 600)`,
        test: F(
          T("Manager('Awa', 3000, 800).salaire()", "3800"),
          T("Commercial('Moussa', 2000, 40000).salaire()", "4000"),
          T("Stagiaire('Fatou').salaire()", "600"),
          T("sum(e.salaire() for e in [Manager('Awa', 3000, 800), Commercial('Moussa', 2000, 40000), Stagiaire('Fatou')])", "8400"),
          T("[isinstance(Stagiaire('F'), Employe), issubclass(Manager, Employe)]", "[True, True]"),
        ),
      },
      {
        id: "s12-c2", type: "exercice", title: "Exercice 12.2 · Formes",
        prompt: "La classe abstraite `Forme` a deux méthodes abstraites, `aire()` et `perimetre()`. Écris :\n- `Rectangle(largeur, hauteur)` ;\n- `Triangle(a, b, c)` : lève `ValueError` si les longueurs ne forment pas un triangle ; aire avec la **formule de Héron** ;\n- `trier_par_aire(formes)` qui renvoie la liste triée par aire croissante.",
        starter: R`import math
from abc import ABC, abstractmethod


class Forme(ABC):
    @abstractmethod
    def aire(self): ...

    @abstractmethod
    def perimetre(self): ...
`,
        hints: ["Triangle impossible si `a + b <= c` (ou une des deux autres combinaisons).", "Héron : `p = perimetre / 2` puis `math.sqrt(p * (p - a) * (p - b) * (p - c))`.", "`sorted(formes, key=lambda f: f.aire())`."],
        solution: R`import math
from abc import ABC, abstractmethod


class Forme(ABC):
    @abstractmethod
    def aire(self): ...

    @abstractmethod
    def perimetre(self): ...


class Rectangle(Forme):
    def __init__(self, largeur, hauteur):
        self.largeur, self.hauteur = largeur, hauteur

    def aire(self):
        return self.largeur * self.hauteur

    def perimetre(self):
        return 2 * (self.largeur + self.hauteur)


class Triangle(Forme):
    def __init__(self, a, b, c):
        if a + b <= c or a + c <= b or b + c <= a:
            raise ValueError("Ces longueurs ne forment pas un triangle")
        self.a, self.b, self.c = a, b, c

    def perimetre(self):
        return self.a + self.b + self.c

    def aire(self):
        p = self.perimetre() / 2
        return math.sqrt(p * (p - self.a) * (p - self.b) * (p - self.c))


def trier_par_aire(formes):
    return sorted(formes, key=lambda f: f.aire())`,
        test: F(
          T("Triangle(3, 4, 5).aire()", "6.0"),
          T("Triangle(3, 4, 5).perimetre()", "12"),
          T("Rectangle(2, 5).perimetre()", "14"),
          RAISE("Triangle(1, 2, 10)", "ValueError"),
          RAISE("Forme()", "TypeError"),
          T("[round(f.aire(), 2) for f in trier_par_aire([Rectangle(2, 5), Triangle(3, 4, 5), Rectangle(1, 1)])]", "[1, 6.0, 10]"),
        ),
      },
      {
        id: "s12-c3", type: "exercice", title: "Exercices 12.3 et 12.4 · Exceptions métier et compte épargne",
        prompt: "**12.3** Crée `ErreurBanque(Exception)` et ses deux enfants `MontantInvalide` et `SoldeInsuffisant`. Le `CompteBancaire` fourni doit les lever **à la place** de `ValueError`.\n\n**12.4** Crée `CompteEpargne(CompteBancaire)` avec un `taux` (3 % par défaut) :\n- `appliquer_interets()` dépose les intérêts (arrondis à 2 décimales) et les renvoie ;\n- au maximum **3 retraits par mois** : le 4ᵉ lève `ErreurBanque`. Utilise `super().retirer(...)`.",
        starter: R`from datetime import date


class CompteBancaire:
    def __init__(self, titulaire, solde=0.0):
        self.titulaire = titulaire
        self.solde = float(solde)
        self.historique = []          # (date, type, montant, solde_apres)

    def _enregistrer(self, type_op, montant):
        self.historique.append((date.today(), type_op, montant, self.solde))

    def deposer(self, montant, libelle="dépôt"):
        if montant <= 0:
            raise ValueError("Le montant doit être strictement positif")
        self.solde += montant
        self._enregistrer(libelle, montant)

    def retirer(self, montant, libelle="retrait"):
        if montant <= 0:
            raise ValueError("Le montant doit être strictement positif")
        if montant > self.solde:
            raise ValueError(f"Solde insuffisant ({self.solde:.2f} €)")
        self.solde -= montant
        self._enregistrer(libelle, montant)
`,
        hints: ["Les classes d'exception peuvent être vides : `class MontantInvalide(ErreurBanque): pass`.", "Compte les retraits du mois : `sum(1 for d, t, _, _ in self.historique if t == \"retrait\" and (d.year, d.month) == (auj.year, auj.month))`.", "Dans `CompteEpargne.retirer` : vérifie la limite, puis `super().retirer(montant, libelle)`."],
        solution: R`from datetime import date


class ErreurBanque(Exception):
    pass


class MontantInvalide(ErreurBanque):
    pass


class SoldeInsuffisant(ErreurBanque):
    pass


class CompteBancaire:
    def __init__(self, titulaire, solde=0.0):
        self.titulaire = titulaire
        self.solde = float(solde)
        self.historique = []          # (date, type, montant, solde_apres)

    def _enregistrer(self, type_op, montant):
        self.historique.append((date.today(), type_op, montant, self.solde))

    def deposer(self, montant, libelle="dépôt"):
        if montant <= 0:
            raise MontantInvalide("Le montant doit être strictement positif")
        self.solde += montant
        self._enregistrer(libelle, montant)

    def retirer(self, montant, libelle="retrait"):
        if montant <= 0:
            raise MontantInvalide("Le montant doit être strictement positif")
        if montant > self.solde:
            raise SoldeInsuffisant(f"Solde insuffisant ({self.solde:.2f} €)")
        self.solde -= montant
        self._enregistrer(libelle, montant)


class CompteEpargne(CompteBancaire):
    RETRAITS_MAX_PAR_MOIS = 3

    def __init__(self, titulaire, solde=0.0, taux=0.03):
        super().__init__(titulaire, solde)
        self.taux = taux

    def appliquer_interets(self):
        interets = round(self.solde * self.taux, 2)
        if interets > 0:
            self.deposer(interets, "intérêts")
        return interets

    def _retraits_ce_mois(self):
        auj = date.today()
        return sum(1 for d, t, _, _ in self.historique
                   if t == "retrait" and (d.year, d.month) == (auj.year, auj.month))

    def retirer(self, montant, libelle="retrait"):
        if self._retraits_ce_mois() >= self.RETRAITS_MAX_PAR_MOIS:
            raise ErreurBanque("Limite de 3 retraits par mois atteinte")
        super().retirer(montant, libelle)`,
        test: F(
          T("[issubclass(MontantInvalide, ErreurBanque), issubclass(SoldeInsuffisant, ErreurBanque)]", "[True, True]"),
          RAISE("CompteBancaire('Awa').deposer(-5)", "MontantInvalide"),
          RAISE("CompteBancaire('Awa', 20).retirer(50)", "SoldeInsuffisant"),
          T("(c.appliquer_interets(), c.solde)", "(30.0, 1030.0)", "c = CompteEpargne('Awa', 1000)"),
          T("CompteEpargne('Awa', 100, taux=0.05).taux", "0.05"),
          RAISE("c.retirer(10)", "ErreurBanque", "c = CompteEpargne('Awa', 100)\nfor _ in range(3):\n    c.retirer(10)"),
          T("c.solde", "70", "c = CompteEpargne('Awa', 100)\nfor _ in range(3):\n    c.retirer(10)"),
        ),
      },
      {
        id: "s12-m7", type: "mini", title: "Mini-projet 12.7 · Écosystème proies-prédateurs",
        prompt: "Simule un écosystème de lapins et de renards grâce à l'héritage et au polymorphisme :\n- `Animal(ABC)` : `energie`, `age = 0`, `vivant = True` ; attributs de classe `AGE_MAX` et `ENERGIE_REPRO` ; `vieillir()` (âge +1, énergie -1, meurt si énergie ≤ 0 ou âge > `AGE_MAX`) ; `peut_se_reproduire()` ; `se_reproduire()` crée un bébé **du même type** (`type(self)`) avec la moitié de l'énergie (division entière), que le parent perd ; `agir(eco)` abstraite, qui renvoie la liste des naissances.\n- `Lapin` : `AGE_MAX = 8`, `ENERGIE_REPRO = 6` ; agir = brouter (+2 énergie), puis se reproduire si possible.\n- `Renard` : `AGE_MAX = 15`, `ENERGIE_REPRO = 12` ; agir = manger la première proie vivante de `eco` (`eco.premiere_proie()`) : elle meurt, +6 énergie ; puis se reproduire si possible.\n- `Ecosysteme(animaux)` : `premiere_proie()` ; `tour()` : chaque animal vivant agit (dans l'ordre de la liste), puis chaque animal vivant vieillit, on retire les morts et on ajoute les naissances à la fin ; `compter()` → `{\"Lapin\": n, \"Renard\": m}` ; `simuler(tours)` → la liste des comptes après chaque tour. Lance-le : tu verras l'explosion des lapins, puis celle des renards, puis l'effondrement, comme dans la nature.",
        starter: R`from abc import ABC, abstractmethod


class Animal(ABC):
    AGE_MAX = 10
    ENERGIE_REPRO = 10

    def __init__(self, energie):
        self.energie = energie
        self.age = 0
        self.vivant = True
`,
        hints: ["`bebe = type(self)(self.energie // 2)` puis `self.energie -= bebe.energie`.", "`premiere_proie` : `next((a for a in self.animaux if isinstance(a, Lapin) and a.vivant), None)`.", "Dans `tour` : `naissances = []`, puis `naissances += a.agir(self)` pour chaque vivant. Ne modifie pas la liste pendant que tu la parcours.", "`compter` : `{\"Lapin\": sum(isinstance(a, Lapin) for a in self.animaux), ...}`."],
        solution: R`from abc import ABC, abstractmethod


class Animal(ABC):
    AGE_MAX = 10
    ENERGIE_REPRO = 10

    def __init__(self, energie):
        self.energie = energie
        self.age = 0
        self.vivant = True

    def vieillir(self):
        self.age += 1
        self.energie -= 1
        if self.energie <= 0 or self.age > self.AGE_MAX:
            self.vivant = False

    def peut_se_reproduire(self):
        return self.energie >= self.ENERGIE_REPRO

    def se_reproduire(self):
        bebe = type(self)(self.energie // 2)
        self.energie -= bebe.energie
        return bebe

    @abstractmethod
    def agir(self, eco):
        ...


class Lapin(Animal):
    AGE_MAX = 8
    ENERGIE_REPRO = 6

    def agir(self, eco):
        self.energie += 2
        return [self.se_reproduire()] if self.peut_se_reproduire() else []


class Renard(Animal):
    AGE_MAX = 15
    ENERGIE_REPRO = 12

    def agir(self, eco):
        proie = eco.premiere_proie()
        if proie:
            proie.vivant = False
            self.energie += 6
        return [self.se_reproduire()] if self.peut_se_reproduire() else []


class Ecosysteme:
    def __init__(self, animaux):
        self.animaux = list(animaux)

    def premiere_proie(self):
        return next((a for a in self.animaux if isinstance(a, Lapin) and a.vivant), None)

    def tour(self):
        naissances = []
        for a in self.animaux:
            if a.vivant:
                naissances += a.agir(self)
        for a in self.animaux:
            if a.vivant:
                a.vieillir()
        self.animaux = [a for a in self.animaux if a.vivant] + naissances

    def compter(self):
        return {"Lapin": sum(isinstance(a, Lapin) for a in self.animaux),
                "Renard": sum(isinstance(a, Renard) for a in self.animaux)}

    def simuler(self, tours):
        resultats = []
        for _ in range(tours):
            self.tour()
            resultats.append(self.compter())
        return resultats`,
        test: F(
          RAISE("Animal(5)", "TypeError"),
          T("(l.age, l.energie, l.vivant, m.vivant)", "(1, 0, False, False)", "l = Lapin(1)\nl.vieillir()\nm = Lapin(50)\nm.age = 8\nm.vieillir()"),
          T("(type(b).__name__, b.energie, l.energie)", "('Lapin', 3, 4)", "l = Lapin(7)\nb = l.se_reproduire()"),
          T("(len(n), l.energie, n[0].energie)", "(1, 3, 3)", "l = Lapin(4)\nn = l.agir(None)"),
          T("(lapins[0].vivant, lapins[1].vivant, r.energie)", "(False, True, 11)", "lapins = [Lapin(3), Lapin(3)]\nr = Renard(5)\neco = Ecosysteme(lapins + [r])\nr.agir(eco)"),
          T("eco.simuler(6)", "[{'Lapin': 11, 'Renard': 1}, {'Lapin': 10, 'Renard': 2}, {'Lapin': 14, 'Renard': 4}, {'Lapin': 12, 'Renard': 7}, {'Lapin': 11, 'Renard': 11}, {'Lapin': 1, 'Renard': 19}]", "eco = Ecosysteme([Lapin(4) for _ in range(6)] + [Renard(3)])"),
        ),
      },
      {
        id: "s12-c4", type: "mini", title: "Mini-projet 12.8 · L'arène de combat",
        prompt: "Écris les personnages du jeu de rôle :\n- `Personnage(ABC)` : `nom`, `pv`, `pv_max`, `attaque`, `defense` ; `est_vivant()` ; `subir(degats, ignorer_defense=False)` qui retire `max(1, degats - defense)` PV (ou `degats` si on ignore la défense), sans descendre sous 0, et renvoie les dégâts réels ; `attaquer(cible)` inflige `attaque + random.randint(-2, 2)` et renvoie `\"Arya attaque Ombre : -12 PV\"` ; `debut_tour()` ; `peut_utiliser_capacite()` (vrai par défaut) ; `capacite_speciale(cible)` abstraite ; `barre_vie()` → 15 cases `█`/`░` (`pleins = round(15 * pv / pv_max)`), au format `\"Arya       [███████████████] 120/120\"` (nom aligné sur 10 caractères).\n- `Guerrier(nom)` : 120 PV, attaque 14, défense 5 ; coup puissant = double attaque, puis recharge de 3 tours (`debut_tour` la diminue).\n- `Mage(nom)` : 90 PV, attaque 10, défense 2, `mana` 100 (+10 par tour, max 100) ; boule de feu : 22 dégâts qui **ignorent la défense**, coûte 30 mana.\n- `Soigneur(nom)` : 100 PV, attaque 9, défense 4 ; soin de 30 % des PV max, sans dépasser le maximum.",
        starter: R`import random
from abc import ABC, abstractmethod


class Personnage(ABC):
    def __init__(self, nom, pv, attaque, defense):
        self.nom = nom
        self.pv = self.pv_max = pv
        self.attaque = attaque
        self.defense = defense

    def est_vivant(self):
        return self.pv > 0

    def subir(self, degats, ignorer_defense=False):
        ...

    @abstractmethod
    def capacite_speciale(self, cible):
        ...
`,
        hints: ["`reels = degats if ignorer_defense else max(1, degats - self.defense)` puis `self.pv = max(0, self.pv - reels)`.", "Guerrier : `self.recharge = 0` ; `peut_utiliser_capacite` renvoie `self.recharge == 0` ; la capacité met `self.recharge = 3` et appelle `cible.subir(self.attaque * 2)`.", "Soigneur : `soin = min(round(self.pv_max * 0.3), self.pv_max - self.pv)`.", "Barre : `f\"{self.nom:<10} [{'█' * pleins}{'░' * (15 - pleins)}] {self.pv}/{self.pv_max}\"`."],
        solution: R`import random
from abc import ABC, abstractmethod


class Personnage(ABC):
    def __init__(self, nom, pv, attaque, defense):
        self.nom = nom
        self.pv = self.pv_max = pv
        self.attaque = attaque
        self.defense = defense

    def est_vivant(self):
        return self.pv > 0

    def subir(self, degats, ignorer_defense=False):
        reels = degats if ignorer_defense else max(1, degats - self.defense)
        self.pv = max(0, self.pv - reels)
        return reels

    def attaquer(self, cible):
        degats = cible.subir(self.attaque + random.randint(-2, 2))
        return f"{self.nom} attaque {cible.nom} : -{degats} PV"

    def debut_tour(self):
        pass

    def peut_utiliser_capacite(self):
        return True

    @abstractmethod
    def capacite_speciale(self, cible):
        ...

    def barre_vie(self, largeur=15):
        pleins = round(largeur * self.pv / self.pv_max)
        return f"{self.nom:<10} [{'█' * pleins}{'░' * (largeur - pleins)}] {self.pv}/{self.pv_max}"


class Guerrier(Personnage):
    nom_capacite = "Coup puissant"

    def __init__(self, nom):
        super().__init__(nom, pv=120, attaque=14, defense=5)
        self.recharge = 0

    def debut_tour(self):
        self.recharge = max(0, self.recharge - 1)

    def peut_utiliser_capacite(self):
        return self.recharge == 0

    def capacite_speciale(self, cible):
        self.recharge = 3
        degats = cible.subir(self.attaque * 2)
        return f"{self.nom} assène un COUP PUISSANT à {cible.nom} : -{degats} PV"


class Mage(Personnage):
    nom_capacite = "Boule de feu"
    COUT = 30

    def __init__(self, nom):
        super().__init__(nom, pv=90, attaque=10, defense=2)
        self.mana = 100

    def debut_tour(self):
        self.mana = min(100, self.mana + 10)

    def peut_utiliser_capacite(self):
        return self.mana >= self.COUT

    def capacite_speciale(self, cible):
        self.mana -= self.COUT
        degats = cible.subir(22, ignorer_defense=True)
        return f"{self.nom} lance une BOULE DE FEU sur {cible.nom} : -{degats} PV (mana {self.mana})"


class Soigneur(Personnage):
    nom_capacite = "Soin"

    def __init__(self, nom):
        super().__init__(nom, pv=100, attaque=9, defense=4)

    def capacite_speciale(self, cible):
        soin = min(round(self.pv_max * 0.3), self.pv_max - self.pv)
        self.pv += soin
        return f"{self.nom} se soigne : +{soin} PV"`,
        test: F(
          RAISE("Personnage('x', 10, 1, 1)", "TypeError"),
          T("(g.subir(20), g.pv)", "(15, 105)", "g = Guerrier('Arya')"),
          T("(g.subir(3), g.subir(500), g.pv, g.est_vivant())", "(1, 495, 0, False)", "g = Guerrier('Arya')"),
          T("(g.subir(22, ignorer_defense=True), g.pv)", "(22, 98)", "g = Guerrier('Arya')"),
          T("(m.attaquer(s), s.pv)", "('Merlin attaque Ombre : -6 PV', 94)", "import random\nrandom.randint = lambda a, b: 0\nm = Mage('Merlin')\ns = Soigneur('Ombre')"),
          T("(g.capacite_speciale(m), g.peut_utiliser_capacite())", "('Arya assène un COUP PUISSANT à Merlin : -26 PV', False)", "g = Guerrier('Arya')\nm = Mage('Merlin')"),
          T("[g.peut_utiliser_capacite() for _ in range(3) if not g.debut_tour()]", "[False, False, True]", "g = Guerrier('Arya')\ng.capacite_speciale(Mage('M'))"),
          T("(m.mana, m.peut_utiliser_capacite(), g.pv)", "(10, False, 54)", "m = Mage('Merlin')\ng = Guerrier('Arya')\nfor _ in range(3):\n    m.capacite_speciale(g)"),
          T("(s.capacite_speciale(s), s.pv)", "('Ombre se soigne : +20 PV', 100)", "s = Soigneur('Ombre')\ns.pv = 80"),
          T("Guerrier('Arya').barre_vie()", "'Arya       [███████████████] 120/120'"),
          T("g.barre_vie()", "'Arya       [████████░░░░░░░] 60/120'", "g = Guerrier('Arya')\ng.pv = 60"),
        ),
      },
      {
        id: "s12-m9", type: "mini", title: "Mini-projet 12.9 · Art génératif en SVG",
        prompt: "Crée des œuvres d'art avec du code ! Le format SVG décrit une image avec du texte. Grâce au **polymorphisme**, la toile n'a pas besoin de savoir quelles formes elle contient :\n- `Forme(ABC)` avec une `couleur` et une méthode abstraite `svg()` ;\n- `Cercle(x, y, r, couleur)` → `<circle cx=\"50\" cy=\"40\" r=\"10\" fill=\"#f2c84b\"/>` ;\n- `Rectangle(x, y, largeur, hauteur, couleur)` → `<rect x=\"0\" y=\"0\" width=\"20\" height=\"10\" fill=\"#4f8fd6\"/>` ;\n- `Ligne(x1, y1, x2, y2, couleur, epaisseur=1)` → `<line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#fff\" stroke-width=\"1\"/>` ;\n- `Toile(largeur, hauteur, fond=\"#0a101b\")` (**composition** : elle *a des* formes) : `ajouter(forme)` (renvoie la toile pour pouvoir enchaîner), `__len__`, `svg()` → `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"…\" height=\"…\">`, puis un `<rect width=\"100%\" height=\"100%\" fill=\"fond\"/>`, puis chaque forme, puis `</svg>`, **une balise par ligne** ;\n- `generer_motif(largeur, hauteur, n, graine)` : une toile de `n` cercles placés avec `random.Random(graine)` (même graine = même œuvre) : pour chaque cercle, `x = rnd.randint(0, largeur)`, `y = rnd.randint(0, hauteur)`, `r = rnd.randint(5, 40)`, couleur `rnd.choice(PALETTE)`.",
        starter: R`import random
from abc import ABC, abstractmethod

PALETTE = ["#4f8fd6", "#f2c84b", "#46c48a", "#f06e6e", "#c792ea"]


class Forme(ABC):
    def __init__(self, couleur):
        self.couleur = couleur

    @abstractmethod
    def svg(self):
        ...
`,
        hints: ["`return f'<circle cx=\"{self.x}\" cy=\"{self.y}\" r=\"{self.r}\" fill=\"{self.couleur}\"/>'` (guillemets simples autour de la f-string).", "`Toile.svg` : construis une liste de lignes puis `\"\\n\".join(lignes)`.", "`rnd = random.Random(graine)` : un générateur indépendant, reproductible."],
        solution: R`import random
from abc import ABC, abstractmethod

PALETTE = ["#4f8fd6", "#f2c84b", "#46c48a", "#f06e6e", "#c792ea"]


class Forme(ABC):
    def __init__(self, couleur):
        self.couleur = couleur

    @abstractmethod
    def svg(self):
        ...


class Cercle(Forme):
    def __init__(self, x, y, r, couleur):
        super().__init__(couleur)
        self.x, self.y, self.r = x, y, r

    def svg(self):
        return f'<circle cx="{self.x}" cy="{self.y}" r="{self.r}" fill="{self.couleur}"/>'


class Rectangle(Forme):
    def __init__(self, x, y, largeur, hauteur, couleur):
        super().__init__(couleur)
        self.x, self.y, self.largeur, self.hauteur = x, y, largeur, hauteur

    def svg(self):
        return (f'<rect x="{self.x}" y="{self.y}" width="{self.largeur}" '
                f'height="{self.hauteur}" fill="{self.couleur}"/>')


class Ligne(Forme):
    def __init__(self, x1, y1, x2, y2, couleur, epaisseur=1):
        super().__init__(couleur)
        self.x1, self.y1, self.x2, self.y2, self.epaisseur = x1, y1, x2, y2, epaisseur

    def svg(self):
        return (f'<line x1="{self.x1}" y1="{self.y1}" x2="{self.x2}" y2="{self.y2}" '
                f'stroke="{self.couleur}" stroke-width="{self.epaisseur}"/>')


class Toile:
    def __init__(self, largeur, hauteur, fond="#0a101b"):
        self.largeur, self.hauteur, self.fond = largeur, hauteur, fond
        self.formes = []

    def ajouter(self, forme):
        self.formes.append(forme)
        return self

    def __len__(self):
        return len(self.formes)

    def svg(self):
        lignes = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.largeur}" height="{self.hauteur}">',
                  f'<rect width="100%" height="100%" fill="{self.fond}"/>']
        lignes += [f.svg() for f in self.formes]
        lignes.append("</svg>")
        return "\n".join(lignes)


def generer_motif(largeur, hauteur, n, graine):
    rnd = random.Random(graine)
    toile = Toile(largeur, hauteur)
    for _ in range(n):
        x, y = rnd.randint(0, largeur), rnd.randint(0, hauteur)
        toile.ajouter(Cercle(x, y, rnd.randint(5, 40), rnd.choice(PALETTE)))
    return toile`,
        test: F(
          RAISE("Forme('#fff')", "TypeError"),
          T("Cercle(50, 40, 10, '#f2c84b').svg()", "'<circle cx=\"50\" cy=\"40\" r=\"10\" fill=\"#f2c84b\"/>'"),
          T("Rectangle(0, 0, 20, 10, '#4f8fd6').svg()", "'<rect x=\"0\" y=\"0\" width=\"20\" height=\"10\" fill=\"#4f8fd6\"/>'"),
          T("Ligne(0, 0, 10, 10, '#fff', 3).svg()", "'<line x1=\"0\" y1=\"0\" x2=\"10\" y2=\"10\" stroke=\"#fff\" stroke-width=\"3\"/>'"),
          T("Toile(100, 50, '#000').ajouter(Cercle(1, 2, 3, 'red')).ajouter(Ligne(0, 0, 1, 1, 'blue')).svg().splitlines()", "['<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"50\">', '<rect width=\"100%\" height=\"100%\" fill=\"#000\"/>', '<circle cx=\"1\" cy=\"2\" r=\"3\" fill=\"red\"/>', '<line x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\" stroke=\"blue\" stroke-width=\"1\"/>', '</svg>']"),
          T("(len(a), a.svg() == b.svg(), a.svg() == c.svg(), a.svg().count('<circle'))", "(25, True, False, 25)", "a = generer_motif(400, 300, 25, graine=7)\nb = generer_motif(400, 300, 25, graine=7)\nc = generer_motif(400, 300, 25, graine=8)"),
          T("all(isinstance(f, Cercle) and 5 <= f.r <= 40 and f.couleur in PALETTE for f in generer_motif(200, 200, 50, 1).formes)", "True"),
        ),
      },
    ],
  },

  /* ============================== SECTION 13 · chapitre 13 */
  {
    id: "s13", phase: 3, label: "Section 13", book: "Chapitre 13",
    title: "POO avancée : encapsulation, méthodes spéciales, dataclasses",
    goal: "Protéger les données avec des propriétés, faire parler tes objets avec les opérateurs de Python, et écrire moins de code avec les dataclasses.",
    lesson: {
      points: [
        "**Encapsulation** : un nom qui commence par `_` signifie « usage interne, n'y touche pas de l'extérieur ».",
        "`@property` transforme une méthode en attribut calculé ; `@x.setter` contrôle l'écriture (validation au moment de l'affectation).",
        "`@classmethod` reçoit la classe (`cls`) : parfait pour des constructeurs alternatifs comme `depuis_json`. `@staticmethod` n'a besoin ni de `self` ni de `cls`.",
        "**Méthodes spéciales** : `__add__` (+), `__sub__` (-), `__mul__` (*), `__eq__` (==), `__lt__` (<), `__abs__`, `__len__`, `__iter__`, `__float__`…",
        "`@dataclass` écrit pour toi `__init__`, `__repr__` et `__eq__`. Pour une liste par défaut : `field(default_factory=list)`.",
      ],
      example: R`from dataclasses import dataclass, field

@dataclass
class Eleve:
    nom: str
    notes: list[float] = field(default_factory=list)

    @property
    def moyenne(self):
        return sum(self.notes) / len(self.notes) if self.notes else 0

    @classmethod
    def depuis_texte(cls, texte):
        nom, *notes = texte.split(";")
        return cls(nom, [float(n) for n in notes])

e = Eleve.depuis_texte("Awa;15;17;12")
print(e, e.moyenne)`,
    },
    vscode: {
      todo: "Dans chapitre-13/, fais les exercices du chapitre puis physique.py, mediatheque.py avec sa sauvegarde JSON et ses tests (fixture pytest, tmp_path), et fractions_calc.py.",
      git: "git add chapitre-13\ngit commit -m \"Chapitre 13 : moteur physique, médiathèque et fractions\"\ngit push",
    },
    challenges: [
      {
        id: "s13-c1", type: "exercice", title: "Exercice 13.1 · Propriétés",
        prompt: "Classe `Utilisateur(nom, email, mot_de_passe)` :\n- propriété `email` : le setter vérifie le format avec `re.fullmatch` (sinon `ValueError`) et le stocke **en minuscules** ;\n- `mot_de_passe` est en **écriture seule** : le setter stocke seulement l'empreinte SHA-256 dans `_hash` ; lire `u.mot_de_passe` lève `AttributeError` ;\n- `verifier_mot_de_passe(valeur)` renvoie `True` ou `False`.",
        starter: R`import hashlib
import re


class Utilisateur:
    def __init__(self, nom, email, mot_de_passe):
        self.nom = nom
        self.email = email
        self.mot_de_passe = mot_de_passe
`,
        hints: ["`@property def email(self): return self._email` puis `@email.setter def email(self, valeur): ...`.", "Motif simple : `r\"[\\w.+-]+@[\\w-]+(\\.[\\w-]+)+\"`.", "`hashlib.sha256(valeur.encode()).hexdigest()`."],
        solution: R`import hashlib
import re


class Utilisateur:
    def __init__(self, nom, email, mot_de_passe):
        self.nom = nom
        self.email = email
        self.mot_de_passe = mot_de_passe

    @property
    def email(self):
        return self._email

    @email.setter
    def email(self, valeur):
        if not re.fullmatch(r"[\w.+-]+@[\w-]+(\.[\w-]+)+", valeur):
            raise ValueError(f"E-mail invalide : {valeur}")
        self._email = valeur.lower()

    @property
    def mot_de_passe(self):
        raise AttributeError("Le mot de passe n'est pas lisible")

    @mot_de_passe.setter
    def mot_de_passe(self, valeur):
        self._hash = hashlib.sha256(valeur.encode()).hexdigest()

    def verifier_mot_de_passe(self, valeur):
        return hashlib.sha256(valeur.encode()).hexdigest() == self._hash`,
        test: F(
          T("u.email", "'awa@ecole.sn'", "u = Utilisateur('Awa', 'Awa@Ecole.sn', 's3cret!')"),
          T("[u.verifier_mot_de_passe('s3cret!'), u.verifier_mot_de_passe('faux')]", "[True, False]", "u = Utilisateur('Awa', 'awa@ecole.sn', 's3cret!')"),
          T("u._hash", "__import__('hashlib').sha256(b's3cret!').hexdigest()", "u = Utilisateur('Awa', 'awa@ecole.sn', 's3cret!')"),
          RAISE("u.mot_de_passe", "AttributeError", "u = Utilisateur('Awa', 'awa@ecole.sn', 's3cret!')"),
          RAISE("Utilisateur('Awa', 'pas-un-email', 'x')", "ValueError"),
          RAISE("setattr(u, 'email', 'awa@')", "ValueError", "u = Utilisateur('Awa', 'awa@ecole.sn', 'x')"),
        ),
      },
      {
        id: "s13-c2", type: "exercice", title: "Exercice 13.2 · Vecteur",
        prompt: "Classe `Vecteur(x, y)` qui supporte `+`, `-`, `*` par un nombre (dans les deux sens : `v * 2` et `2 * v`), `==`, `abs()` (la longueur) et `repr` → `Vecteur(4, 6)`.",
        starter: R`import math


class Vecteur:
    def __init__(self, x, y):
        self.x, self.y = x, y
`,
        hints: ["`def __add__(self, autre): return Vecteur(self.x + autre.x, self.y + autre.y)`.", "`__rmul__ = __mul__` permet `2 * v`.", "`math.hypot(self.x, self.y)` calcule la longueur."],
        solution: R`import math


class Vecteur:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __add__(self, autre):
        return Vecteur(self.x + autre.x, self.y + autre.y)

    def __sub__(self, autre):
        return Vecteur(self.x - autre.x, self.y - autre.y)

    def __mul__(self, k):
        return Vecteur(self.x * k, self.y * k)

    __rmul__ = __mul__

    def __eq__(self, autre):
        return (self.x, self.y) == (autre.x, autre.y)

    def __abs__(self):
        return math.hypot(self.x, self.y)

    def __repr__(self):
        return f"Vecteur({self.x}, {self.y})"`,
        test: F(
          T("repr(Vecteur(1, 2) + Vecteur(3, 4))", "'Vecteur(4, 6)'"),
          T("Vecteur(5, 5) - Vecteur(1, 2) == Vecteur(4, 3)", "True"),
          T("[Vecteur(1, 1) * 3 == Vecteur(3, 3), 2 * Vecteur(1, 2) == Vecteur(2, 4)]", "[True, True]"),
          T("abs(Vecteur(3, 4))", "5.0"),
          T("Vecteur(1, 2) == Vecteur(2, 1)", "False"),
        ),
      },
      {
        id: "s13-c3", type: "exercice", title: "Exercice 13.3 · Fraction",
        prompt: "Classe `Fraction(num, den=1)` **toujours simplifiée** (avec `math.gcd`), signe porté par le numérateur, dénominateur nul interdit (`ZeroDivisionError`). Elle supporte `+`, `*`, `==`, `<`, `float()` et `str()` → `\"3/4\"` (ou `\"2\"` si le dénominateur vaut 1).",
        starter: R`import math


class Fraction:
    def __init__(self, num, den=1):
        ...
`,
        hints: ["Si `den < 0` : `num, den = -num, -den`. Puis `pgcd = math.gcd(num, den)` et divise les deux.", "`a/b + c/d = (a*d + c*b) / (b*d)` : renvoie une nouvelle `Fraction`, elle se simplifie toute seule.", "`__lt__` : compare `self.num * autre.den < autre.num * self.den`."],
        solution: R`import math


class Fraction:
    def __init__(self, num, den=1):
        if den == 0:
            raise ZeroDivisionError("Dénominateur nul")
        if den < 0:
            num, den = -num, -den
        pgcd = math.gcd(num, den)
        self.num, self.den = num // pgcd, den // pgcd

    def __add__(self, autre):
        return Fraction(self.num * autre.den + autre.num * self.den, self.den * autre.den)

    def __mul__(self, autre):
        return Fraction(self.num * autre.num, self.den * autre.den)

    def __eq__(self, autre):
        return (self.num, self.den) == (autre.num, autre.den)

    def __lt__(self, autre):
        return self.num * autre.den < autre.num * self.den

    def __float__(self):
        return self.num / self.den

    def __str__(self):
        return f"{self.num}/{self.den}" if self.den != 1 else str(self.num)

    def __repr__(self):
        return f"Fraction({self.num}, {self.den})"`,
        test: F(
          T("str(Fraction(1, 2) + Fraction(1, 4))", "'3/4'"),
          T("Fraction(2, 4) == Fraction(1, 2)", "True"),
          T("str(Fraction(6, -4))", "'-3/2'"),
          T("str(Fraction(2, 3) * Fraction(3, 2))", "'1'"),
          T("[float(Fraction(3, 8)), Fraction(1, 3) < Fraction(1, 2)]", "[0.375, True]"),
          RAISE("Fraction(1, 0)", "ZeroDivisionError"),
        ),
      },
      {
        id: "s13-c4", type: "exercice", title: "Exercice 13.4 · Dataclass",
        prompt: "Réécris `Article` et `Panier` avec des **dataclasses** :\n- `Article(nom, prix)` ;\n- `Panier` a un champ `lignes` : dictionnaire `nom → [article, quantité]` (vide par défaut) ;\n- `ajouter(article, quantite=1)`, `total()` ;\n- une méthode de classe `depuis_json(chemin)` qui lit `[{\"nom\": \"stylo\", \"prix\": 1.2, \"quantite\": 3}, ...]` (quantité 1 si absente).",
        starter: R`import json
from dataclasses import dataclass, field


@dataclass
class Article:
    nom: str
    prix: float
`,
        hints: ["`lignes: dict = field(default_factory=dict)` : jamais `= {}` dans une dataclass.", "`@classmethod def depuis_json(cls, chemin):` puis `panier = cls()`.", "`d.get(\"quantite\", 1)`."],
        solution: R`import json
from dataclasses import dataclass, field


@dataclass
class Article:
    nom: str
    prix: float


@dataclass
class Panier:
    lignes: dict = field(default_factory=dict)     # nom -> [Article, quantité]

    def ajouter(self, article, quantite=1):
        if article.nom in self.lignes:
            self.lignes[article.nom][1] += quantite
        else:
            self.lignes[article.nom] = [article, quantite]

    def total(self):
        return sum(a.prix * q for a, q in self.lignes.values())

    @classmethod
    def depuis_json(cls, chemin):
        with open(chemin, encoding="utf-8") as f:
            donnees = json.load(f)
        panier = cls()
        for d in donnees:
            panier.ajouter(Article(d["nom"], d["prix"]), d.get("quantite", 1))
        return panier`,
        test: F(
          T("Article('stylo', 1.2) == Article('stylo', 1.2)", "True"),
          T("repr(Article('stylo', 1.2))", "\"Article(nom='stylo', prix=1.2)\""),
          T("(p.lignes['cahier'][1], p.total())", "(3, 7.5)", "p = Panier()\np.ajouter(Article('cahier', 2.5), 2)\np.ajouter(Article('cahier', 2.5))"),
          T("Panier().lignes is not Panier().lignes", "True"),
          T("(round(p.total(), 2), sorted(p.lignes))", "(6.1, ['cahier', 'stylo'])", "import json\njson.dump([{'nom': 'stylo', 'prix': 1.2, 'quantite': 3}, {'nom': 'cahier', 'prix': 2.5}], open('panier.json', 'w'))\np = Panier.depuis_json('panier.json')"),
        ),
      },
      {
        id: "s13-m7", type: "mini", title: "Mini-projet 13.7 · Moteur physique 2D",
        prompt: "Un petit moteur physique, comme dans les jeux vidéo, construit sur des classes « intelligentes » :\n- la dataclass `Vecteur(x, y)` (gelée : `frozen=True`) avec `+`, `-`, `*` par un nombre (dans les deux sens), `abs()` et `normalise()` (vecteur de longueur 1, `Vecteur(0, 0)` reste nul) ;\n- la dataclass `Corps(position, vitesse, masse=1.0)` avec un champ `acceleration` initialisé à `Vecteur(0, 0)` : `appliquer_force(force)` ajoute `force / masse` à l'accélération ; `mettre_a_jour(dt)` : vitesse += accélération × dt, puis position += vitesse × dt, puis accélération remise à zéro ; propriété `energie_cinetique` = ½ m v² ;\n- `Monde(gravite=Vecteur(0, -9.81), restitution=0.8)` : `ajouter(corps)`, `pas(dt)` applique la gravité (force = masse × gravité) à chaque corps, le met à jour, puis gère le **rebond** sur le sol `y = 0` : si `y < 0`, `y` revient à 0 et la vitesse verticale est inversée et multipliée par `restitution`.",
        starter: R`import math
from dataclasses import dataclass, field


@dataclass(frozen=True)
class Vecteur:
    x: float
    y: float
`,
        hints: ["Avec `frozen=True`, on ne modifie jamais un vecteur : on en crée un nouveau (`return Vecteur(self.x + autre.x, self.y + autre.y)`).", "`acceleration: Vecteur = field(default_factory=lambda: Vecteur(0, 0))`.", "Rebond : `c.position = Vecteur(c.position.x, 0)` et `c.vitesse = Vecteur(c.vitesse.x, -c.vitesse.y * self.restitution)`."],
        solution: R`import math
from dataclasses import dataclass, field


@dataclass(frozen=True)
class Vecteur:
    x: float
    y: float

    def __add__(self, autre):
        return Vecteur(self.x + autre.x, self.y + autre.y)

    def __sub__(self, autre):
        return Vecteur(self.x - autre.x, self.y - autre.y)

    def __mul__(self, k):
        return Vecteur(self.x * k, self.y * k)

    __rmul__ = __mul__

    def __abs__(self):
        return math.hypot(self.x, self.y)

    def normalise(self):
        n = abs(self)
        return Vecteur(0, 0) if n == 0 else Vecteur(self.x / n, self.y / n)


@dataclass
class Corps:
    position: Vecteur
    vitesse: Vecteur
    masse: float = 1.0
    acceleration: Vecteur = field(default_factory=lambda: Vecteur(0, 0))

    def appliquer_force(self, force):
        self.acceleration = self.acceleration + force * (1 / self.masse)

    def mettre_a_jour(self, dt):
        self.vitesse = self.vitesse + self.acceleration * dt
        self.position = self.position + self.vitesse * dt
        self.acceleration = Vecteur(0, 0)

    @property
    def energie_cinetique(self):
        return 0.5 * self.masse * abs(self.vitesse) ** 2


class Monde:
    def __init__(self, gravite=Vecteur(0, -9.81), restitution=0.8):
        self.gravite = gravite
        self.restitution = restitution
        self.corps = []

    def ajouter(self, corps):
        self.corps.append(corps)

    def pas(self, dt):
        for c in self.corps:
            c.appliquer_force(self.gravite * c.masse)
            c.mettre_a_jour(dt)
            if c.position.y < 0:
                c.position = Vecteur(c.position.x, 0)
                c.vitesse = Vecteur(c.vitesse.x, -c.vitesse.y * self.restitution)`,
        test: F(
          T("[Vecteur(1, 2) + Vecteur(3, 4), Vecteur(5, 5) - Vecteur(1, 2), 2 * Vecteur(1, 3), abs(Vecteur(3, 4))]", "[Vecteur(4, 6), Vecteur(4, 3), Vecteur(2, 6), 5.0]"),
          T("[Vecteur(3, 4).normalise(), Vecteur(0, 0).normalise()]", "[Vecteur(0.6, 0.8), Vecteur(0, 0)]"),
          RAISE("setattr(Vecteur(1, 2), 'x', 5)", "FrozenInstanceError"),
          T("(c.vitesse, c.position, c.acceleration)", "(Vecteur(1.0, 2.0), Vecteur(1.0, 2.0), Vecteur(0, 0))", "c = Corps(Vecteur(0, 0), Vecteur(0, 0), masse=2)\nc.appliquer_force(Vecteur(2, 4))\nc.mettre_a_jour(1)"),
          T("Corps(Vecteur(0, 0), Vecteur(3, 4), masse=2).energie_cinetique", "25.0"),
          T("(round(b.position.y, 3), round(b.vitesse.y, 3))", "(9.946, -0.981)", "m = Monde()\nb = Corps(Vecteur(0, 10), Vecteur(0, 0))\nm.ajouter(b)\nfor _ in range(10):\n    m.pas(0.01)"),
          T("(b.position, round(b.vitesse.y, 4))", "(Vecteur(1.0, 0), 4.0)", "m = Monde(gravite=Vecteur(0, 0), restitution=0.5)\nb = Corps(Vecteur(0, 0.5), Vecteur(1, -8))\nm.ajouter(b)\nm.pas(1)"),
        ),
      },
      {
        id: "s13-c5", type: "mini", title: "Mini-projet 13.8 · La médiathèque",
        prompt: "Écris la médiathèque (le squelette contient déjà les exceptions et `Media`) :\n- `Livre(auteur, pages)`, `Film(realisateur, duree_min)`, `Album(artiste, pistes)` héritent de `Media` ; chacun a une propriété `createur` ;\n- `Membre(nom, emprunts)` avec `LIMITE = 3` ;\n- `Mediatheque` : `ajouter_media`, `inscrire(nom)`, `emprunter(identifiant, nom_membre)` (lève `MediaIntrouvable`, `DejaEmprunte` ou `LimiteAtteinte`), `rendre(identifiant)`, `rechercher(texte)` (dans le titre **et** le créateur, sans tenir compte des majuscules), `disponibles()`, `__len__`, `__iter__` ;\n- `sauvegarder(chemin)` et la méthode de classe `charger(chemin)` en JSON, avec un champ `\"type\"` pour recréer la bonne classe (dictionnaire `TYPES`).",
        starter: R`import json
from dataclasses import asdict, dataclass, field


class ErreurMediatheque(Exception):
    pass


class MediaIntrouvable(ErreurMediatheque):
    pass


class DejaEmprunte(ErreurMediatheque):
    pass


class LimiteAtteinte(ErreurMediatheque):
    pass


@dataclass
class Media:
    identifiant: str
    titre: str
    annee: int
    emprunte_par: str | None = None

    @property
    def disponible(self):
        return self.emprunte_par is None

    @property
    def createur(self):
        return ""


class Mediatheque:
    def __init__(self):
        self.medias = {}
        self.membres = {}
`,
        hints: ["`@dataclass class Livre(Media): auteur: str = \"\"` puis `pages: int = 0` (des valeurs par défaut sont obligatoires après `emprunte_par`).", "`inscrire` : `return self.membres.setdefault(nom, Membre(nom))`.", "Sauvegarde : `asdict(m) | {\"type\": type(m).__name__}`. Chargement : `classe = TYPES[d.pop(\"type\")]` puis `classe(**d)`."],
        solution: R`import json
from dataclasses import asdict, dataclass, field


class ErreurMediatheque(Exception):
    pass


class MediaIntrouvable(ErreurMediatheque):
    pass


class DejaEmprunte(ErreurMediatheque):
    pass


class LimiteAtteinte(ErreurMediatheque):
    pass


@dataclass
class Media:
    identifiant: str
    titre: str
    annee: int
    emprunte_par: str | None = None

    @property
    def disponible(self):
        return self.emprunte_par is None

    @property
    def createur(self):
        return ""


@dataclass
class Livre(Media):
    auteur: str = ""
    pages: int = 0

    @property
    def createur(self):
        return self.auteur


@dataclass
class Film(Media):
    realisateur: str = ""
    duree_min: int = 0

    @property
    def createur(self):
        return self.realisateur


@dataclass
class Album(Media):
    artiste: str = ""
    pistes: int = 0

    @property
    def createur(self):
        return self.artiste


TYPES = {"Livre": Livre, "Film": Film, "Album": Album}


@dataclass
class Membre:
    nom: str
    emprunts: list = field(default_factory=list)
    LIMITE = 3


class Mediatheque:
    def __init__(self):
        self.medias = {}
        self.membres = {}

    def __len__(self):
        return len(self.medias)

    def __iter__(self):
        return iter(self.medias.values())

    def ajouter_media(self, media):
        self.medias[media.identifiant] = media

    def inscrire(self, nom):
        return self.membres.setdefault(nom, Membre(nom))

    def _media(self, identifiant):
        try:
            return self.medias[identifiant]
        except KeyError:
            raise MediaIntrouvable(identifiant) from None

    def emprunter(self, identifiant, nom_membre):
        media = self._media(identifiant)
        membre = self.inscrire(nom_membre)
        if not media.disponible:
            raise DejaEmprunte(f"{media.titre} est déjà emprunté")
        if len(membre.emprunts) >= Membre.LIMITE:
            raise LimiteAtteinte(f"{membre.nom} a déjà {Membre.LIMITE} emprunts")
        media.emprunte_par = membre.nom
        membre.emprunts.append(identifiant)

    def rendre(self, identifiant):
        media = self._media(identifiant)
        if media.emprunte_par:
            self.membres[media.emprunte_par].emprunts.remove(identifiant)
            media.emprunte_par = None

    def rechercher(self, texte):
        t = texte.lower()
        return [m for m in self if t in m.titre.lower() or t in m.createur.lower()]

    def disponibles(self):
        return [m for m in self if m.disponible]

    def sauvegarder(self, chemin):
        donnees = {
            "medias": [asdict(m) | {"type": type(m).__name__} for m in self],
            "membres": [asdict(m) for m in self.membres.values()],
        }
        with open(chemin, "w", encoding="utf-8") as f:
            json.dump(donnees, f, ensure_ascii=False, indent=2)

    @classmethod
    def charger(cls, chemin):
        with open(chemin, encoding="utf-8") as f:
            donnees = json.load(f)
        mediatheque = cls()
        for d in donnees["medias"]:
            classe = TYPES[d.pop("type")]
            mediatheque.ajouter_media(classe(**d))
        for d in donnees["membres"]:
            mediatheque.membres[d["nom"]] = Membre(**d)
        return mediatheque`,
        test: (function () {
          const M = "m = Mediatheque()\nm.ajouter_media(Livre('L1', 'Une si longue lettre', 1979, auteur='Mariama Bâ'))\nm.ajouter_media(Film('F1', 'Black Panther', 2018, realisateur='Ryan Coogler'))\nfor i in range(2, 6):\n    m.ajouter_media(Livre(f'L{i}', f'Livre {i}', 2000))";
          return F(
            T("(len(m), m.medias['F1'].createur)", "(6, 'Ryan Coogler')", M),
            T("(m.medias['L1'].disponible, m.membres['Awa'].emprunts)", "(False, ['L1'])", M + "\nm.emprunter('L1', 'Awa')"),
            T("(m.medias['L1'].disponible, m.membres['Awa'].emprunts)", "(True, [])", M + "\nm.emprunter('L1', 'Awa')\nm.rendre('L1')"),
            RAISE("m.emprunter('L1', 'Moussa')", "DejaEmprunte", M + "\nm.emprunter('L1', 'Awa')"),
            RAISE("m.emprunter('L5', 'Awa')", "LimiteAtteinte", M + "\nfor ident in ['L2', 'L3', 'L4']:\n    m.emprunter(ident, 'Awa')"),
            RAISE("m.emprunter('X9', 'Awa')", "MediaIntrouvable", M),
            T("issubclass(LimiteAtteinte, ErreurMediatheque)", "True"),
            T("[x.identifiant for x in m.rechercher('coogler')] + [x.identifiant for x in m.rechercher('LETTRE')]", "['F1', 'L1']", M),
            T("len(m.disponibles())", "5", M + "\nm.emprunter('F1', 'Awa')"),
            T("(len(c), type(c.medias['F1']).__name__, c.medias['F1'].emprunte_par, c.membres['Awa'].emprunts)", "(6, 'Film', 'Awa', ['F1'])", M + "\nm.emprunter('F1', 'Awa')\nm.sauvegarder('media.json')\nc = Mediatheque.charger('media.json')"),
          );
        })(),
      },
      {
        id: "s13-m9", type: "mini", title: "Mini-projet 13.9 · La calculatrice de fractions",
        prompt: "Va plus loin que l'exercice 13.3 : une calculatrice exacte, sans aucune erreur d'arrondi.\n- `Fraction(num, den=1)` toujours simplifiée, avec `+`, `-`, `*`, `/` (`ZeroDivisionError` pour une division par zéro), `==`, `<` (avec `@total_ordering` pour avoir aussi `<=`, `>`…), `float()`, `str()` (`\"3/4\"`, `\"-2\"`), et **les opérations avec un entier** (`Fraction(1, 2) + 1`, `2 * Fraction(1, 3)`) ;\n- la méthode de classe `depuis_texte(\"3/4\")` (accepte aussi `\"5\"` et `\"-7/14\"`) ;\n- `calculer(expression)` : évalue une expression dont les éléments sont séparés par des espaces, comme `\"1/2 + 3/4 * 2\"`, en respectant la **priorité** de `*` et `/` sur `+` et `-`, et renvoie une `Fraction`.",
        starter: R`import math
from functools import total_ordering


@total_ordering
class Fraction:
    def __init__(self, num, den=1):
        if den == 0:
            raise ZeroDivisionError("Dénominateur nul")
        if den < 0:
            num, den = -num, -den
        pgcd = math.gcd(num, den)
        self.num, self.den = num // pgcd, den // pgcd
`,
        hints: ["Une méthode interne `_vers_fraction(x)` qui transforme un `int` en `Fraction(x)` permet à chaque opérateur d'accepter les deux.", "`__radd__ = __add__` et `__rmul__ = __mul__` gèrent `1 + f` et `2 * f`.", "Priorité : un premier passage qui calcule tous les `*` et `/` dans la liste des éléments, puis un second pour les `+` et `-` de gauche à droite."],
        solution: R`import math
from functools import total_ordering


@total_ordering
class Fraction:
    def __init__(self, num, den=1):
        if den == 0:
            raise ZeroDivisionError("Dénominateur nul")
        if den < 0:
            num, den = -num, -den
        pgcd = math.gcd(num, den)
        self.num, self.den = num // pgcd, den // pgcd

    @staticmethod
    def _vers_fraction(x):
        return x if isinstance(x, Fraction) else Fraction(x)

    @classmethod
    def depuis_texte(cls, texte):
        num, _, den = texte.strip().partition("/")
        return cls(int(num), int(den) if den else 1)

    def __add__(self, autre):
        autre = self._vers_fraction(autre)
        return Fraction(self.num * autre.den + autre.num * self.den, self.den * autre.den)

    __radd__ = __add__

    def __sub__(self, autre):
        autre = self._vers_fraction(autre)
        return Fraction(self.num * autre.den - autre.num * self.den, self.den * autre.den)

    def __rsub__(self, autre):
        return self._vers_fraction(autre) - self

    def __mul__(self, autre):
        autre = self._vers_fraction(autre)
        return Fraction(self.num * autre.num, self.den * autre.den)

    __rmul__ = __mul__

    def __truediv__(self, autre):
        autre = self._vers_fraction(autre)
        if autre.num == 0:
            raise ZeroDivisionError("Division par zéro")
        return Fraction(self.num * autre.den, self.den * autre.num)

    def __eq__(self, autre):
        autre = self._vers_fraction(autre)
        return (self.num, self.den) == (autre.num, autre.den)

    def __lt__(self, autre):
        autre = self._vers_fraction(autre)
        return self.num * autre.den < autre.num * self.den

    def __float__(self):
        return self.num / self.den

    def __str__(self):
        return f"{self.num}/{self.den}" if self.den != 1 else str(self.num)

    def __repr__(self):
        return f"Fraction({self.num}, {self.den})"


def calculer(expression):
    elements = expression.split()
    pile = [Fraction.depuis_texte(elements[0])]
    for i in range(1, len(elements), 2):
        op, valeur = elements[i], Fraction.depuis_texte(elements[i + 1])
        if op == "*":
            pile[-1] = pile[-1] * valeur
        elif op == "/":
            pile[-1] = pile[-1] / valeur
        else:
            pile += [op, valeur]
    resultat = pile[0]
    for i in range(1, len(pile), 2):
        resultat = resultat + pile[i + 1] if pile[i] == "+" else resultat - pile[i + 1]
    return resultat`,
        test: F(
          T("[str(Fraction(1, 2) + Fraction(1, 3)), str(Fraction(1, 2) - Fraction(3, 4)), str(Fraction(2, 3) / Fraction(4, 9))]", "['5/6', '-1/4', '3/2']"),
          T("[str(Fraction(1, 2) + 1), str(1 - Fraction(1, 4)), str(2 * Fraction(1, 3)), Fraction(4, 2) == 2]", "['3/2', '3/4', '2/3', True]"),
          RAISE("Fraction(1, 2) / Fraction(0, 5)", "ZeroDivisionError"),
          T("[Fraction(1, 3) <= Fraction(1, 2), Fraction(3, 4) > Fraction(2, 3), sorted([Fraction(3, 4), Fraction(1, 8), Fraction(1, 2)])]", "[True, True, [Fraction(1, 8), Fraction(1, 2), Fraction(3, 4)]]"),
          T("[str(Fraction.depuis_texte('-7/14')), str(Fraction.depuis_texte('5'))]", "['-1/2', '5']"),
          T("[str(calculer('1/2 + 3/4 * 2')), str(calculer('1 - 1/3 - 1/3')), str(calculer('2/3 / 4 + 1/6 * 3'))]", "['2', '1/3', '2/3']"),
          T("str(sum([Fraction(1, n) for n in range(1, 7)], Fraction(0)))", "'49/20'"),
        ),
      },
    ],
  },

  /* ============================== SECTION 14 · chapitre 14 */
  {
    id: "s14", phase: 3, label: "Section 14", book: "Chapitre 14",
    title: "Python avancé : itérateurs, générateurs, décorateurs",
    goal: "Produire des données à la demande avec yield, enrichir des fonctions avec des décorateurs et gérer les ressources avec with.",
    lesson: {
      points: [
        "Un **itérable** se parcourt avec `for` ; `iter()` en tire un **itérateur**, et `next()` donne l'élément suivant.",
        "Un **générateur** est une fonction qui utilise `yield` : elle produit les valeurs une par une, à la demande, sans tout garder en mémoire. Elle peut même être infinie.",
        "Les fonctions sont des objets : on peut les ranger dans une variable, les passer en argument, en renvoyer une.",
        "Un **décorateur** prend une fonction et renvoie une version enrichie : `@journaliser` au-dessus de `def`. Utilise toujours `@functools.wraps`.",
        "Un décorateur **avec paramètres** (`@reessayer(tentatives=3)`) est une fonction qui renvoie un décorateur : trois niveaux imbriqués.",
        "Les **gestionnaires de contexte** (`with`) garantissent le nettoyage. `@contextmanager` : le code avant `yield` s'exécute à l'entrée, celui du `finally` à la sortie.",
        "Les **annotations de type** (`def f(x: int) -> str:`) documentent le code et aident ton éditeur.",
      ],
      example: R`import functools
import time

def compte_a_rebours(n):
    while n > 0:
        yield n
        n -= 1

def chronometre(fonction):
    @functools.wraps(fonction)
    def enveloppe(*args, **kwargs):
        debut = time.perf_counter()
        resultat = fonction(*args, **kwargs)
        print(f"{fonction.__name__} : {time.perf_counter() - debut:.4f} s")
        return resultat
    return enveloppe

@chronometre
def somme(n):
    return sum(range(n))

print(list(compte_a_rebours(3)), somme(1_000_000))`,
    },
    vscode: {
      todo: "Dans chapitre-14/, fais les exercices du chapitre puis pipeline.py, devtools.py (module documenté et typé, avec test_devtools.py) et crible.py. Lance ruff check pour vérifier le style.",
      git: "git add chapitre-14\ngit commit -m \"Chapitre 14 : pipeline, décorateurs et crible infini\"\ngit push",
    },
    challenges: [
      {
        id: "s14-c1", type: "exercice", title: "Exercice 14.1 · Générateurs",
        prompt: "Écris trois générateurs (avec `yield`) :\n- `pairs(n)` : les nombres pairs de 0 à `n` inclus ;\n- `lire_par_blocs(liste, taille)` : des morceaux de `taille` éléments (le dernier peut être plus court) ;\n- `premiers()` : les nombres premiers, **à l'infini**.",
        starter: R`from itertools import count


def pairs(n):
    ...
`,
        hints: ["`for i in range(0, n + 1, 2): yield i`.", "`for i in range(0, len(liste), taille): yield liste[i:i + taille]`.", "`for n in count(2):` puis garde la liste des premiers trouvés : `n` est premier si aucun d'eux (jusqu'à √n) ne le divise."],
        solution: R`from itertools import count


def pairs(n):
    for i in range(0, n + 1, 2):
        yield i


def lire_par_blocs(liste, taille):
    for i in range(0, len(liste), taille):
        yield liste[i:i + taille]


def premiers():
    trouves = []
    for n in count(2):
        if all(n % p != 0 for p in trouves if p * p <= n):
            trouves.append(n)
            yield n`,
        test: F(
          T("list(pairs(10))", "[0, 2, 4, 6, 8, 10]"),
          T("type(pairs(4)).__name__", "'generator'"),
          T("list(lire_par_blocs([1, 2, 3, 4, 5, 6, 7], 3))", "[[1, 2, 3], [4, 5, 6], [7]]"),
          T("[next(g) for _ in range(10)]", "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]", "g = premiers()"),
          T("type(premiers()).__name__", "'generator'"),
        ),
      },
      {
        id: "s14-c2", type: "exercice", title: "Exercice 14.2 · Décorateur @journaliser",
        prompt: "Écris le décorateur `journaliser` : avant l'appel, il affiche `→ ajouter(2, b=3)` (nom de la fonction et arguments, avec `repr`) ; après, `← ajouter a renvoyé 5`. Il renvoie le résultat et conserve le nom de la fonction (`functools.wraps`).",
        starter: R`import functools


def journaliser(fonction):
    ...
`,
        hints: ["`morceaux = [repr(a) for a in args] + [f\"{k}={v!r}\" for k, v in kwargs.items()]`.", "`print(f\"→ {fonction.__name__}({', '.join(morceaux)})\")`.", "N'oublie pas `return enveloppe` à la fin du décorateur."],
        solution: R`import functools


def journaliser(fonction):
    @functools.wraps(fonction)
    def enveloppe(*args, **kwargs):
        morceaux = [repr(a) for a in args] + [f"{k}={v!r}" for k, v in kwargs.items()]
        print(f"→ {fonction.__name__}({', '.join(morceaux)})")
        resultat = fonction(*args, **kwargs)
        print(f"← {fonction.__name__} a renvoyé {resultat!r}")
        return resultat
    return enveloppe`,
        test: (function () {
          const S = "import io, contextlib\n@journaliser\ndef ajouter(a, b=0):\n    return a + b\nbuf = io.StringIO()\nwith contextlib.redirect_stdout(buf):\n    r = ajouter(2, b=3)";
          return F(
            T("r", "5", S),
            T("buf.getvalue()", "'→ ajouter(2, b=3)\\n← ajouter a renvoyé 5\\n'", S),
            T("ajouter.__name__", "'ajouter'", S),
            T("buf.getvalue().splitlines()", "[\"→ saluer('Awa')\", \"← saluer a renvoyé 'Salut Awa'\"]", "import io, contextlib\n@journaliser\ndef saluer(nom):\n    return 'Salut ' + nom\nbuf = io.StringIO()\nwith contextlib.redirect_stdout(buf):\n    saluer('Awa')"),
          );
        })(),
      },
      {
        id: "s14-c3", type: "exercice", title: "Exercice 14.3 · Décorateur @reessayer",
        prompt: "Écris `reessayer(tentatives=3, delai=0.5)` : un décorateur **avec paramètres**. Si la fonction lève une exception, il attend `delai` secondes et réessaie, jusqu'à `tentatives` fois au total. À la dernière tentative ratée, il **relance** l'exception.",
        starter: R`import functools
import time


def reessayer(tentatives=3, delai=0.5):
    ...
`,
        hints: ["Trois niveaux : `reessayer(...)` renvoie `decorateur(fonction)`, qui renvoie `enveloppe(*args, **kwargs)`.", "`for essai in range(1, tentatives + 1): try: return fonction(*args, **kwargs)`.", "Dans le `except Exception:` : `if essai == tentatives: raise` sinon `time.sleep(delai)`."],
        solution: R`import functools
import time


def reessayer(tentatives=3, delai=0.5):
    def decorateur(fonction):
        @functools.wraps(fonction)
        def enveloppe(*args, **kwargs):
            for essai in range(1, tentatives + 1):
                try:
                    return fonction(*args, **kwargs)
                except Exception as e:
                    if essai == tentatives:
                        raise
                    print(f"Échec ({e}), nouvel essai {essai + 1}/{tentatives}...")
                    time.sleep(delai)
        return enveloppe
    return decorateur`,
        test: (function () {
          const S = (t) => "appels = []\n@reessayer(tentatives=" + t + ", delai=0)\ndef fragile():\n    appels.append(1)\n    if len(appels) < 3:\n        raise ConnectionError('réseau')\n    return 'ok'";
          return F(
            T("(fragile(), len(appels))", "('ok', 3)", S(3)),
            RAISE("fragile()", "ConnectionError", S(2)),
            T("len(appels)", "2", S(2) + "\ntry:\n    fragile()\nexcept ConnectionError:\n    pass"),
            T("(fragile(), len(appels), fragile.__name__)", "('ok', 3, 'fragile')", S(5)),
          );
        })(),
      },
      {
        id: "s14-c4", type: "exercice", title: "Exercice 14.4 · Gestionnaire de contexte",
        prompt: "Écris `fichier_sauvegarde(chemin)` avec `@contextmanager` : à l'entrée, il copie le fichier en `nom.ext.bak` ; si une exception se produit dans le bloc `with`, il **restaure** la copie puis relance l'erreur ; dans tous les cas, il supprime le `.bak` à la fin.",
        starter: R`import shutil
from contextlib import contextmanager
from pathlib import Path


@contextmanager
def fichier_sauvegarde(chemin):
    ...
`,
        hints: ["`copie = chemin.with_suffix(chemin.suffix + \".bak\")` puis `shutil.copy2(chemin, copie)`.", "`try: yield chemin` / `except Exception: shutil.copy2(copie, chemin); raise` / `finally: copie.unlink(missing_ok=True)`."],
        solution: R`import shutil
from contextlib import contextmanager
from pathlib import Path


@contextmanager
def fichier_sauvegarde(chemin):
    chemin = Path(chemin)
    copie = chemin.with_suffix(chemin.suffix + ".bak")
    shutil.copy2(chemin, copie)
    try:
        yield chemin
    except Exception:
        shutil.copy2(copie, chemin)
        raise
    finally:
        copie.unlink(missing_ok=True)`,
        test: F(
          T("(open('a.txt').read(), os.path.exists('a.txt.bak'))", "('modifié', False)", "import os\nopen('a.txt', 'w').write('original')\nwith fichier_sauvegarde('a.txt') as p:\n    p.write_text('modifié')"),
          T("(open('b.txt').read(), os.path.exists('b.txt.bak'))", "('original', False)", "import os\nopen('b.txt', 'w').write('original')\ntry:\n    with fichier_sauvegarde('b.txt') as p:\n        p.write_text('à moitié écr')\n        raise RuntimeError('panne')\nexcept RuntimeError:\n    pass"),
          RAISE("exec(\"with fichier_sauvegarde('c.txt'):\\n    raise KeyError('x')\")", "KeyError", "open('c.txt', 'w').write('x')"),
          T("vu", "True", "import os\nopen('d.txt', 'w').write('x')\nwith fichier_sauvegarde('d.txt'):\n    vu = os.path.exists('d.txt.bak')"),
        ),
      },
      {
        id: "s14-m8", type: "mini", title: "Mini-projet 14.8 · Pipeline de données en streaming",
        prompt: "Traite un flux de mesures de capteurs **sans jamais le charger en entier**, avec des générateurs enchaînés (chaque étape consomme la précédente) :\n- `lire(lignes)` : renvoie les lignes nettoyées (`strip`), sans les lignes vides ni les commentaires (`#…`) ;\n- `parser(lignes)` : chaque ligne `\"capteur;valeur\"` devient `(\"capteur\", float)` ; une ligne mal formée est **ignorée** ;\n- `filtrer(mesures, mini, maxi)` : garde les valeurs entre `mini` et `maxi` inclus ;\n- `moyenne_glissante(mesures, taille)` : pour chaque capteur, dès qu'il a `taille` valeurs, produit `(capteur, moyenne des taille dernières valeurs, arrondie à 2)` ;\n- le décorateur `@etape` : chaque générateur décoré compte les éléments qu'il a produits dans `fonction.compteur` (remis à 0 à chaque nouvel appel).\nToutes ces fonctions doivent être des **générateurs** paresseux : elles marchent même sur un flux infini.",
        starter: R`import functools
from collections import deque


def etape(generateur):
    @functools.wraps(generateur)
    def enveloppe(*args, **kwargs):
        enveloppe.compteur = 0
        for element in generateur(*args, **kwargs):
            ...
    enveloppe.compteur = 0
    return enveloppe
`,
        hints: ["Dans `enveloppe` : `enveloppe.compteur += 1` puis `yield element`.", "Parser : `capteur, _, valeur = ligne.partition(\";\")` puis `try: yield capteur, float(valeur)` / `except ValueError: continue`.", "Moyenne glissante : un dictionnaire `capteur → deque(maxlen=taille)` ; `if len(fenetre) == taille: yield ...`."],
        solution: R`import functools
from collections import deque


def etape(generateur):
    @functools.wraps(generateur)
    def enveloppe(*args, **kwargs):
        enveloppe.compteur = 0
        for element in generateur(*args, **kwargs):
            enveloppe.compteur += 1
            yield element
    enveloppe.compteur = 0
    return enveloppe


@etape
def lire(lignes):
    for ligne in lignes:
        ligne = ligne.strip()
        if ligne and not ligne.startswith("#"):
            yield ligne


@etape
def parser(lignes):
    for ligne in lignes:
        capteur, sep, valeur = ligne.partition(";")
        if not sep or not capteur:
            continue
        try:
            yield capteur, float(valeur)
        except ValueError:
            continue


@etape
def filtrer(mesures, mini, maxi):
    for capteur, valeur in mesures:
        if mini <= valeur <= maxi:
            yield capteur, valeur


@etape
def moyenne_glissante(mesures, taille):
    fenetres = {}
    for capteur, valeur in mesures:
        fenetre = fenetres.setdefault(capteur, deque(maxlen=taille))
        fenetre.append(valeur)
        if len(fenetre) == taille:
            yield capteur, round(sum(fenetre) / taille, 2)`,
        test: (function () {
          const L = "L = ['# capteurs de la salle', 'salon;21.5', '', 'cuisine;24', 'salon;22.5', 'salon;abc', 'erreur', 'salon;99', 'cuisine;25', 'salon;23']";
          return F(
            T("list(lire(L))[:3]", "['salon;21.5', 'cuisine;24', 'salon;22.5']", L),
            T("list(parser(lire(L)))", "[('salon', 21.5), ('cuisine', 24.0), ('salon', 22.5), ('salon', 99.0), ('cuisine', 25.0), ('salon', 23.0)]", L),
            T("list(moyenne_glissante(filtrer(parser(lire(L)), -10, 50), 2))", "[('salon', 22.0), ('cuisine', 24.5), ('salon', 22.75)]", L),
            T("(parser.compteur, filtrer.compteur)", "(6, 5)", L + "\nlist(filtrer(parser(lire(L)), -10, 50))"),
            T("[type(lire([])).__name__, type(moyenne_glissante([], 2)).__name__]", "['generator', 'generator']"),
            T("list(itertools.islice(moyenne_glissante(parser(flux()), 3), 2))", "[('t', 1.0), ('t', 2.0)]", "import itertools\ndef flux():\n    n = 0\n    while True:\n        yield f't;{n}'\n        n += 1"),
            T("lire.__name__", "'lire'"),
          );
        })(),
      },
      {
        id: "s14-c5", type: "mini", title: "Mini-projet 14.9 · Décorateurs : la boîte à outils du développeur",
        prompt: "Écris le module `devtools.py` :\n- `@chronometre` : affiche `nom : 0.0012 s` et renvoie le résultat ;\n- `@memoiser` : garde les résultats en cache et compte `fonction.stats = {\"hits\": …, \"misses\": …}` ;\n- `@valider_types` : vérifie les arguments avec `inspect.signature` et les annotations (seulement celles qui sont de vrais types) ; lève `TypeError` sinon ;\n- `lire_csv(chemin)` : un **générateur** de dictionnaires, qui convertit les nombres (`\"19\"` → `19`, `\"1.7\"` → `1.7`) ;\n- `minuteur(nom)` : gestionnaire de contexte qui affiche `[nom] 0.0005 s`.",
        starter: R`"""Petits outils pour développeurs : décorateurs, générateurs, contextes."""
import csv
import functools
import inspect
import time
from contextlib import contextmanager


def chronometre(fonction):
    ...
`,
        hints: ["Mémoïsation : `cle = (args, tuple(sorted(kwargs.items())))`, un dictionnaire `cache`, et `enveloppe.stats = {\"hits\": 0, \"misses\": 0}` après la définition de `enveloppe`.", "`liens = signature.bind(*args, **kwargs)` puis `for nom, valeur in liens.arguments.items(): attendu = annotations.get(nom)`.", "Conversion : essaie `int(valeur)`, puis `float(valeur)`, sinon garde le texte.", "Dans `chronometre`, utilise `try: return ...` et `finally: print(...)`."],
        solution: R`"""Petits outils pour développeurs : décorateurs, générateurs, contextes."""
import csv
import functools
import inspect
import time
from contextlib import contextmanager


def chronometre(fonction):
    @functools.wraps(fonction)
    def enveloppe(*args, **kwargs):
        debut = time.perf_counter()
        try:
            return fonction(*args, **kwargs)
        finally:
            print(f"{fonction.__name__} : {time.perf_counter() - debut:.4f} s")
    return enveloppe


def memoiser(fonction):
    cache = {}

    @functools.wraps(fonction)
    def enveloppe(*args, **kwargs):
        cle = (args, tuple(sorted(kwargs.items())))
        if cle in cache:
            enveloppe.stats["hits"] += 1
        else:
            enveloppe.stats["misses"] += 1
            cache[cle] = fonction(*args, **kwargs)
        return cache[cle]

    enveloppe.stats = {"hits": 0, "misses": 0}
    return enveloppe


def valider_types(fonction):
    signature = inspect.signature(fonction)
    annotations = fonction.__annotations__

    @functools.wraps(fonction)
    def enveloppe(*args, **kwargs):
        liens = signature.bind(*args, **kwargs)
        for nom, valeur in liens.arguments.items():
            attendu = annotations.get(nom)
            if isinstance(attendu, type) and not isinstance(valeur, attendu):
                raise TypeError(f"{nom} doit être de type {attendu.__name__}, reçu {type(valeur).__name__}")
        return fonction(*args, **kwargs)
    return enveloppe


def _convertir(valeur):
    for type_ in (int, float):
        try:
            return type_(valeur)
        except ValueError:
            pass
    return valeur


def lire_csv(chemin, delimiter=","):
    with open(chemin, newline="", encoding="utf-8") as f:
        for ligne in csv.DictReader(f, delimiter=delimiter):
            yield {cle: _convertir(val) for cle, val in ligne.items()}


@contextmanager
def minuteur(nom="bloc"):
    debut = time.perf_counter()
    try:
        yield
    finally:
        print(f"[{nom}] {time.perf_counter() - debut:.4f} s")`,
        test: F(
          T("carre.stats", "{'hits': 1, 'misses': 2}", "@memoiser\ndef carre(x):\n    return x * x\ncarre(3); carre(3); carre(4)"),
          T("(fib(60), fib.__name__)", "(1548008755920, 'fib')", "@memoiser\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)"),
          T("repeter('ab', 2)", "'abab'", "@valider_types\ndef repeter(texte: str, fois: int) -> str:\n    return texte * fois"),
          RAISE("repeter('ab', '2')", "TypeError", "@valider_types\ndef repeter(texte: str, fois: int) -> str:\n    return texte * fois"),
          T("list(lire_csv('d.csv'))", "[{'nom': 'Awa', 'age': 19, 'taille': 1.7}, {'nom': 'Moussa', 'age': 23, 'taille': 1.82}]", "open('d.csv', 'w', encoding='utf-8').write('nom,age,taille\\nAwa,19,1.7\\nMoussa,23,1.82\\n')"),
          T("type(lire_csv('d.csv')).__name__", "'generator'", "open('d.csv', 'w', encoding='utf-8').write('a\\n1\\n')"),
          T("(r, buf.getvalue().startswith('somme : '), buf.getvalue().strip().endswith(' s'))", "(4950, True, True)", "import io, contextlib\n@chronometre\ndef somme(n):\n    return sum(range(n))\nbuf = io.StringIO()\nwith contextlib.redirect_stdout(buf):\n    r = somme(100)"),
          T("(buf.getvalue().startswith('[calcul] '), buf.getvalue().strip().endswith(' s'))", "(True, True)", "import io, contextlib\nbuf = io.StringIO()\nwith contextlib.redirect_stdout(buf):\n    with minuteur('calcul'):\n        sum(range(1000))"),
        ),
      },
      {
        id: "s14-m10", type: "mini", title: "Mini-projet 14.10 · Le crible infini des nombres premiers",
        prompt: "Le crible d'Ératosthène classique a besoin de connaître la limite à l'avance. Écris une version **infinie** et rapide, avec un générateur :\n- `premiers()` : produit 2, 3, 5, 7… sans fin. Garde un dictionnaire `composites` qui associe à chaque prochain multiple connu la liste des premiers qui le « couvrent » : pour chaque entier `n` à partir de 2, s'il n'est pas dans le dictionnaire, il est premier (on le produit et on note `n * n` → `[n]`) ; sinon, on déplace chacun de ses premiers `p` vers `n + p`, puis on supprime `n` ;\n- `nieme_premier(n)` (le 1ᵉʳ est 2) ;\n- `premiers_entre(a, b)` : la liste des premiers dans `[a, b]` (s'arrête dès qu'on dépasse `b`) ;\n- `jumeaux()` : un générateur des couples de premiers jumeaux `(3, 5)`, `(5, 7)`, `(11, 13)`…\nUtilise `itertools` (`count`, `islice`, `takewhile`…).",
        starter: R`from itertools import count, islice, takewhile


def premiers():
    composites = {}
    for n in count(2):
        ...
`,
        hints: ["`if n not in composites: yield n; composites[n * n] = [n]`.", "Sinon : `for p in composites.pop(n): composites.setdefault(n + p, []).append(p)`.", "`next(islice(premiers(), n - 1, None))` donne le n-ième ; `takewhile(lambda p: p <= b, premiers())` s'arrête tout seul.", "Jumeaux : garde le premier précédent dans une variable et compare `p - precedent == 2`."],
        solution: R`from itertools import count, islice, takewhile


def premiers():
    composites = {}
    for n in count(2):
        if n not in composites:
            yield n
            composites[n * n] = [n]
        else:
            for p in composites.pop(n):
                composites.setdefault(n + p, []).append(p)


def nieme_premier(n):
    return next(islice(premiers(), n - 1, None))


def premiers_entre(a, b):
    return [p for p in takewhile(lambda p: p <= b, premiers()) if p >= a]


def jumeaux():
    precedent = None
    for p in premiers():
        if precedent is not None and p - precedent == 2:
            yield precedent, p
        precedent = p`,
        test: F(
          T("list(islice(premiers(), 10))", "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]", "from itertools import islice"),
          T("type(premiers()).__name__", "'generator'"),
          T("[nieme_premier(1), nieme_premier(100), nieme_premier(10000)]", "[2, 541, 104729]"),
          T("premiers_entre(90, 130)", "[97, 101, 103, 107, 109, 113, 127]"),
          T("list(islice(jumeaux(), 6))", "[(3, 5), (5, 7), (11, 13), (17, 19), (29, 31), (41, 43)]", "from itertools import islice"),
        ),
      },
    ],
  },

  /* ============================== SECTION 15 · chapitre 15 */
  {
    id: "s15", phase: 3, label: "Section 15", book: "Chapitre 15",
    title: "Bases de données et API web",
    goal: "Stocker des données avec SQLite et SQL, et exploiter les réponses JSON d'une API web.",
    lesson: {
      points: [
        "Une **base de données** garde des données structurées, fiables, et permet de les interroger vite. SQLite tient dans un seul fichier et est fourni avec Python.",
        "Le SQL en 6 instructions : `CREATE TABLE`, `INSERT`, `SELECT … WHERE … ORDER BY`, `UPDATE`, `DELETE`, et `JOIN` pour relier deux tables.",
        "Agrégats : `COUNT`, `AVG`, `MIN`, `MAX` avec `GROUP BY`. `LEFT JOIN` garde aussi les lignes sans correspondance.",
        "Depuis Python : `cx = sqlite3.connect(\"notes.db\")`, `cx.execute(sql, (valeur,))`. Toujours des **paramètres `?`**, jamais de f-string dans le SQL (injection SQL).",
        "`with cx:` valide (commit) ou annule automatiquement. `cx.row_factory = sqlite3.Row` permet `ligne[\"nom\"]`.",
        "Le web : une requête HTTP (GET, POST) reçoit une réponse avec un code (200, 404…) et souvent du **JSON**. `requests.get(url, params=..., timeout=10).json()`.",
        "Les **secrets** (clés d'API) vont dans des variables d'environnement ou un fichier `.env` ignoré par Git, jamais dans le code.",
      ],
      example: R`import sqlite3

cx = sqlite3.connect(":memory:")
cx.row_factory = sqlite3.Row
cx.execute("CREATE TABLE villes (nom TEXT, habitants INTEGER)")
with cx:
    cx.executemany("INSERT INTO villes VALUES (?, ?)",
                   [("Dakar", 1_200_000), ("Thiès", 320_000)])

for ligne in cx.execute("SELECT * FROM villes WHERE habitants > ? ORDER BY nom", (100_000,)):
    print(ligne["nom"], ligne["habitants"])`,
    },
    vscode: {
      todo: "Dans chapitre-15/, fais les exercices du chapitre (pip install requests) puis seismes.py, la station météo (api.py, base.py, meteo.py et test_base.py) et recherche.py. Ajoute les fichiers .db et .env au .gitignore.",
      git: "echo \"*.db\" >> .gitignore\necho \".env\" >> .gitignore\ngit add .gitignore chapitre-15\ngit commit -m \"Chapitre 15 : séismes, station météo et moteur de recherche\"\ngit push",
    },
    challenges: [
      {
        id: "s15-c1", type: "exercice", title: "Exercice 15.1 · Notes en SQL",
        prompt: "Réécris le stockage du gestionnaire de notes avec SQLite. Le schéma est fourni. Écris :\n- `connecter(chemin)` : connexion avec `row_factory = sqlite3.Row`, et création des tables ;\n- `ajouter_etudiant(cx, nom)` ;\n- `ajouter_note(cx, nom, matiere, valeur)` : `ValueError` si l'étudiant n'existe pas ;\n- `bulletin(cx, nom)` : lignes `(matiere, moyenne, nb)` triées par matière ;\n- `classement(cx)` : lignes `(nom, moyenne)` par moyenne décroissante, où la moyenne est **la moyenne des moyennes par matière**.",
        starter: R`import sqlite3

SCHEMA = """
CREATE TABLE IF NOT EXISTS etudiants (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT NULL UNIQUE
);
CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    etudiant_id INTEGER NOT NULL REFERENCES etudiants(id),
    matiere TEXT NOT NULL,
    valeur REAL NOT NULL CHECK (valeur BETWEEN 0 AND 20)
);
"""


def connecter(chemin="notes.db"):
    ...
`,
        hints: ["`cx.executescript(SCHEMA)` exécute plusieurs instructions d'un coup.", "Bulletin : `SELECT n.matiere, AVG(n.valeur) AS moyenne, COUNT(*) AS nb FROM notes n JOIN etudiants e ON e.id = n.etudiant_id WHERE e.nom = ? GROUP BY n.matiere ORDER BY n.matiere`.", "Classement : une sous-requête qui calcule la moyenne par (étudiant, matière), puis `SELECT nom, AVG(moy_matiere) … GROUP BY nom ORDER BY moyenne DESC`."],
        solution: R`import sqlite3

SCHEMA = """
CREATE TABLE IF NOT EXISTS etudiants (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT NULL UNIQUE
);
CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    etudiant_id INTEGER NOT NULL REFERENCES etudiants(id),
    matiere TEXT NOT NULL,
    valeur REAL NOT NULL CHECK (valeur BETWEEN 0 AND 20)
);
"""


def connecter(chemin="notes.db"):
    connexion = sqlite3.connect(chemin)
    connexion.row_factory = sqlite3.Row
    connexion.executescript(SCHEMA)
    return connexion


def ajouter_etudiant(cx, nom):
    with cx:
        cx.execute("INSERT INTO etudiants (nom) VALUES (?)", (nom,))


def ajouter_note(cx, nom, matiere, valeur):
    ligne = cx.execute("SELECT id FROM etudiants WHERE nom = ?", (nom,)).fetchone()
    if ligne is None:
        raise ValueError(f"Étudiant inconnu : {nom}")
    with cx:
        cx.execute(
            "INSERT INTO notes (etudiant_id, matiere, valeur) VALUES (?, ?, ?)",
            (ligne["id"], matiere, valeur),
        )


def bulletin(cx, nom):
    return cx.execute("""
        SELECT n.matiere, AVG(n.valeur) AS moyenne, COUNT(*) AS nb
        FROM notes n JOIN etudiants e ON e.id = n.etudiant_id
        WHERE e.nom = ?
        GROUP BY n.matiere ORDER BY n.matiere
    """, (nom,)).fetchall()


def classement(cx):
    return cx.execute("""
        SELECT nom, AVG(moy_matiere) AS moyenne FROM (
            SELECT e.nom AS nom, n.matiere, AVG(n.valeur) AS moy_matiere
            FROM etudiants e JOIN notes n ON n.etudiant_id = e.id
            GROUP BY e.id, n.matiere
        )
        GROUP BY nom ORDER BY moyenne DESC
    """).fetchall()`,
        test: (function () {
          const S = "cx = connecter(':memory:')\nfor nom in ['Awa', 'Moussa', 'Fatou']:\n    ajouter_etudiant(cx, nom)\nfor nom, mat, v in [('Awa', 'maths', 15), ('Awa', 'maths', 17), ('Awa', 'anglais', 12), ('Moussa', 'maths', 10), ('Moussa', 'anglais', 18)]:\n    ajouter_note(cx, nom, mat, v)";
          return F(
            T("[tuple(l) for l in bulletin(cx, 'Awa')]", "[('anglais', 12.0, 1), ('maths', 16.0, 2)]", S),
            T("[(l['nom'], l['moyenne']) for l in classement(cx)]", "[('Moussa', 14.5), ('Awa', 14.0)]", S + "\najouter_note(cx, 'Moussa', 'maths', 12)"),
            RAISE("ajouter_note(cx, 'Inconnu', 'maths', 12)", "ValueError", S),
            RAISE("ajouter_etudiant(cx, 'Awa')", "IntegrityError", S),
          );
        })(),
      },
      {
        id: "s15-c2", type: "exercice", title: "Exercice 15.2 · Requêtes SQL",
        prompt: "Sur la base de l'exercice précédent (schéma et données déjà créés par `preparer()`), écris trois fonctions qui exécutent **une seule requête SQL** chacune :\n- `meilleures_notes(cx)` : `[(matiere, meilleure), …]` triées par matière ;\n- `sans_notes(cx)` : la liste des noms des étudiants sans aucune note (`LEFT JOIN`) ;\n- `nb_notes(cx)` : `[(nom, nb_notes), …]` du plus grand au plus petit nombre, 0 compris (à égalité, par nom).",
        starter: R`import sqlite3


def preparer():
    cx = sqlite3.connect(":memory:")
    cx.executescript("""
        CREATE TABLE etudiants (id INTEGER PRIMARY KEY, nom TEXT UNIQUE);
        CREATE TABLE notes (id INTEGER PRIMARY KEY, etudiant_id INTEGER, matiere TEXT, valeur REAL);
        INSERT INTO etudiants (id, nom) VALUES (1, 'Awa'), (2, 'Moussa'), (3, 'Fatou'), (4, 'Ibrahima');
        INSERT INTO notes (etudiant_id, matiere, valeur) VALUES
            (1, 'maths', 15), (1, 'maths', 17), (1, 'anglais', 12),
            (2, 'maths', 10), (2, 'anglais', 18), (4, 'physique', 13);
    """)
    return cx


def meilleures_notes(cx):
    ...
`,
        hints: ["`SELECT matiere, MAX(valeur) FROM notes GROUP BY matiere ORDER BY matiere`.", "`SELECT e.nom FROM etudiants e LEFT JOIN notes n ON n.etudiant_id = e.id WHERE n.id IS NULL`.", "`COUNT(n.id)` (et pas `COUNT(*)`) compte 0 pour un étudiant sans note."],
        solution: R`import sqlite3


def preparer():
    cx = sqlite3.connect(":memory:")
    cx.executescript("""
        CREATE TABLE etudiants (id INTEGER PRIMARY KEY, nom TEXT UNIQUE);
        CREATE TABLE notes (id INTEGER PRIMARY KEY, etudiant_id INTEGER, matiere TEXT, valeur REAL);
        INSERT INTO etudiants (id, nom) VALUES (1, 'Awa'), (2, 'Moussa'), (3, 'Fatou'), (4, 'Ibrahima');
        INSERT INTO notes (etudiant_id, matiere, valeur) VALUES
            (1, 'maths', 15), (1, 'maths', 17), (1, 'anglais', 12),
            (2, 'maths', 10), (2, 'anglais', 18), (4, 'physique', 13);
    """)
    return cx


def meilleures_notes(cx):
    return cx.execute(
        "SELECT matiere, MAX(valeur) FROM notes GROUP BY matiere ORDER BY matiere"
    ).fetchall()


def sans_notes(cx):
    lignes = cx.execute("""
        SELECT e.nom FROM etudiants e
        LEFT JOIN notes n ON n.etudiant_id = e.id
        WHERE n.id IS NULL
    """).fetchall()
    return [nom for (nom,) in lignes]


def nb_notes(cx):
    return cx.execute("""
        SELECT e.nom, COUNT(n.id) AS nb
        FROM etudiants e LEFT JOIN notes n ON n.etudiant_id = e.id
        GROUP BY e.id ORDER BY nb DESC, e.nom
    """).fetchall()`,
        test: F(
          T("meilleures_notes(preparer())", "[('anglais', 18.0), ('maths', 17.0), ('physique', 13.0)]"),
          T("sans_notes(preparer())", "['Fatou']"),
          T("nb_notes(preparer())", "[('Awa', 3), ('Moussa', 2), ('Ibrahima', 1), ('Fatou', 0)]"),
        ),
      },
      {
        id: "s15-c3", type: "exercice", title: "Exercice 15.3 · Une API publique",
        prompt: "L'API de géocodage d'Open-Meteo répond en JSON. Le réseau n'est pas utilisé ici : écris `decrire_ville(donnees)` qui reçoit le JSON **déjà décodé** (un dictionnaire) et renvoie :\n- `\"Ville introuvable.\"` s'il n'y a pas de clé `\"results\"` ou si elle est vide ;\n- sinon, pour le premier résultat : `\"Dakar (Sénégal) : 14.6937, -17.44406 · population 2476400\"`. Pays absent → `?` ; population absente → `inconnue`.",
        starter: R`def decrire_ville(donnees):
    ...


# Dans ton vrai programme (avec le réseau) :
# import requests
# r = requests.get("https://geocoding-api.open-meteo.com/v1/search",
#                  params={"name": ville, "count": 1, "language": "fr"}, timeout=10)
# print(decrire_ville(r.json()))
`,
        hints: ["`resultats = donnees.get(\"results\")` puis `if not resultats:`.", "`v = resultats[0]`, `v.get(\"country\", \"?\")`, `v.get(\"population\", \"inconnue\")`."],
        solution: R`def decrire_ville(donnees):
    resultats = donnees.get("results")
    if not resultats:
        return "Ville introuvable."
    v = resultats[0]
    return (f"{v['name']} ({v.get('country', '?')}) : {v['latitude']}, {v['longitude']}"
            f" · population {v.get('population', 'inconnue')}")`,
        test: F(
          T("decrire_ville({'results': [{'name': 'Dakar', 'country': 'Sénégal', 'latitude': 14.6937, 'longitude': -17.44406, 'population': 2476400}], 'generationtime_ms': 0.5})", "'Dakar (Sénégal) : 14.6937, -17.44406 · population 2476400'"),
          T("decrire_ville({'generationtime_ms': 0.3})", "'Ville introuvable.'"),
          T("decrire_ville({'results': []})", "'Ville introuvable.'"),
          T("decrire_ville({'results': [{'name': 'Xyz', 'latitude': 1.5, 'longitude': 2.0}]})", "'Xyz (?) : 1.5, 2.0 · population inconnue'"),
        ),
      },
      {
        id: "s15-m8", type: "mini", title: "Mini-projet 15.8 · Explorateur de séismes",
        prompt: "L'institut géologique américain (USGS) publie en direct les séismes du monde entier au format GeoJSON. Écris le cœur de l'explorateur, testable sans réseau :\n- `lire_seismes(geojson)` : pour chaque élément de `geojson[\"features\"]`, un dictionnaire `{\"id\", \"magnitude\", \"lieu\", \"moment\", \"lon\", \"lat\", \"profondeur\"}` où `moment` est la date UTC au format `\"2026-11-26 03:14\"` (le champ `time` est en **millisecondes** depuis 1970) ; ignore les séismes sans magnitude ;\n- `categorie(magnitude)` : `\"mineur\"` (< 4), `\"léger\"` (< 5), `\"modéré\"` (< 6), `\"fort\"` (< 7), `\"majeur\"` ;\n- `distance_km(lat1, lon1, lat2, lon2)` : la distance à vol d'oiseau (formule de haversine, rayon 6371 km), arrondie à 1 décimale ;\n- `enregistrer(cx, seismes)` : table `seismes(id TEXT PRIMARY KEY, magnitude, lieu, moment, lon, lat, profondeur)` créée si besoin ; un séisme déjà présent est ignoré (`INSERT OR IGNORE`) ; renvoie le nombre de **nouvelles** lignes ;\n- `plus_forts(cx, n=3)` : `[(magnitude, lieu), …]` par magnitude décroissante.",
        starter: R`import math
import sqlite3
from datetime import datetime, timezone


def lire_seismes(geojson):
    seismes = []
    for f in geojson["features"]:
        p = f["properties"]
        lon, lat, profondeur = f["geometry"]["coordinates"]
        ...
    return seismes
`,
        hints: ["`datetime.fromtimestamp(p[\"time\"] / 1000, tz=timezone.utc).strftime(\"%Y-%m-%d %H:%M\")`.", "Haversine : `a = sin²(Δφ/2) + cos φ1 · cos φ2 · sin²(Δλ/2)` puis `2 * 6371 * asin(sqrt(a))`, avec les angles en radians (`math.radians`).", "Nouvelles lignes : compte avec `cx.total_changes` avant et après, ou utilise `cur.rowcount` de `executemany`."],
        solution: R`import math
import sqlite3
from datetime import datetime, timezone


def lire_seismes(geojson):
    seismes = []
    for f in geojson["features"]:
        p = f["properties"]
        lon, lat, profondeur = f["geometry"]["coordinates"]
        if p.get("mag") is None:
            continue
        seismes.append({
            "id": f["id"],
            "magnitude": p["mag"],
            "lieu": p["place"],
            "moment": datetime.fromtimestamp(p["time"] / 1000, tz=timezone.utc).strftime("%Y-%m-%d %H:%M"),
            "lon": lon,
            "lat": lat,
            "profondeur": profondeur,
        })
    return seismes


def categorie(magnitude):
    for seuil, nom in ((4, "mineur"), (5, "léger"), (6, "modéré"), (7, "fort")):
        if magnitude < seuil:
            return nom
    return "majeur"


def distance_km(lat1, lon1, lat2, lon2):
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp, dl = math.radians(lat2 - lat1), math.radians(lon2 - lon1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return round(2 * 6371 * math.asin(math.sqrt(a)), 1)


def enregistrer(cx, seismes):
    cx.execute("""CREATE TABLE IF NOT EXISTS seismes (
        id TEXT PRIMARY KEY, magnitude REAL, lieu TEXT, moment TEXT,
        lon REAL, lat REAL, profondeur REAL)""")
    avant = cx.total_changes
    with cx:
        cx.executemany(
            "INSERT OR IGNORE INTO seismes VALUES (:id, :magnitude, :lieu, :moment, :lon, :lat, :profondeur)",
            seismes,
        )
    return cx.total_changes - avant


def plus_forts(cx, n=3):
    return cx.execute(
        "SELECT magnitude, lieu FROM seismes ORDER BY magnitude DESC LIMIT ?", (n,)
    ).fetchall()`,
        test: (function () {
          const G = "G = {'type': 'FeatureCollection', 'features': [{'id': 'us7000a', 'properties': {'mag': 6.2, 'place': '45 km S of Hualien, Taiwan', 'time': 1795662847000}, 'geometry': {'coordinates': [121.6, 23.6, 15.2]}}, {'id': 'ci4012', 'properties': {'mag': 3.1, 'place': '10 km NE of Ridgecrest, CA', 'time': 1795600000000}, 'geometry': {'coordinates': [-117.6, 35.7, 8.0]}}, {'id': 'ak0099', 'properties': {'mag': None, 'place': 'Alaska', 'time': 1795600000000}, 'geometry': {'coordinates': [-150.0, 61.0, 30.0]}}, {'id': 'us7000b', 'properties': {'mag': 7.4, 'place': 'Kermadec Islands', 'time': 1795500000000}, 'geometry': {'coordinates': [-177.9, -29.5, 35.0]}}]}";
          return F(
            T("lire_seismes(G)[0]", "{'id': 'us7000a', 'magnitude': 6.2, 'lieu': '45 km S of Hualien, Taiwan', 'moment': '2026-11-26 03:14', 'lon': 121.6, 'lat': 23.6, 'profondeur': 15.2}", G),
            T("[s['id'] for s in lire_seismes(G)]", "['us7000a', 'ci4012', 'us7000b']", G),
            T("[categorie(m) for m in (2.5, 4.0, 5.9, 6.2, 7.4)]", "['mineur', 'léger', 'modéré', 'fort', 'majeur']"),
            T("[distance_km(14.6937, -17.4441, 48.8566, 2.3522), distance_km(0, 0, 0, 0)]", "[4206.5, 0.0]"),
            T("(enregistrer(cx, lire_seismes(G)), enregistrer(cx, lire_seismes(G)))", "(3, 0)", G + "\nimport sqlite3\ncx = sqlite3.connect(':memory:')"),
            T("plus_forts(cx, 2)", "[(7.4, 'Kermadec Islands'), (6.2, '45 km S of Hualien, Taiwan')]", G + "\nimport sqlite3\ncx = sqlite3.connect(':memory:')\nenregistrer(cx, lire_seismes(G))"),
          );
        })(),
      },
      {
        id: "s15-c4", type: "mini", title: "Mini-projet 15.9 · La station météo personnelle",
        prompt: "Le cœur de la station météo, testable sans réseau :\n\n**base.py**\n- `connecter(chemin)` crée la table `releves(id, ville, date_heure, temperature, vent)` ;\n- `enregistrer(cx, ville, temperature, vent, date_heure=None)` (date actuelle si absente, `isoformat(timespec=\"minutes\")`) ;\n- `historique(cx)` : relevés du plus récent au plus ancien ;\n- `stats(cx, ville)` : ligne `(n, moyenne, mini, maxi)`, **sans tenir compte des majuscules** de la ville.\n\n**api.py** (analyse des réponses JSON)\n- `ErreurMeteo(Exception)` ;\n- `premier_lieu(donnees, ville)` : le premier résultat de géocodage, ou `ErreurMeteo(\"Ville inconnue : …\")` ;\n- `lire_actuelle(lieu, donnees)` → `{\"ville\", \"temperature\", \"vent\"}` depuis `donnees[\"current\"]` (`temperature_2m`, `wind_speed_10m`) ;\n- `lire_previsions(donnees)` → liste de `(jour, mini, maxi)` depuis `donnees[\"daily\"]`.",
        starter: R`import sqlite3
from datetime import datetime


# ---------- base.py ----------
def connecter(chemin="meteo.db"):
    cx = sqlite3.connect(chemin)
    cx.row_factory = sqlite3.Row
    ...
    return cx


# ---------- api.py ----------
class ErreurMeteo(Exception):
    pass
`,
        hints: ["Stats : `SELECT COUNT(*) AS n, AVG(temperature) AS moyenne, MIN(temperature) AS mini, MAX(temperature) AS maxi FROM releves WHERE ville = ? COLLATE NOCASE`.", "`date_heure = date_heure or datetime.now().isoformat(timespec=\"minutes\")`.", "Prévisions : `d = donnees[\"daily\"]` puis `list(zip(d[\"time\"], d[\"temperature_2m_min\"], d[\"temperature_2m_max\"]))`."],
        solution: R`import sqlite3
from datetime import datetime


# ---------- base.py ----------
def connecter(chemin="meteo.db"):
    cx = sqlite3.connect(chemin)
    cx.row_factory = sqlite3.Row
    cx.execute("""
        CREATE TABLE IF NOT EXISTS releves (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ville TEXT NOT NULL,
            date_heure TEXT NOT NULL,
            temperature REAL NOT NULL,
            vent REAL NOT NULL
        )
    """)
    return cx


def enregistrer(cx, ville, temperature, vent, date_heure=None):
    date_heure = date_heure or datetime.now().isoformat(timespec="minutes")
    with cx:
        cx.execute(
            "INSERT INTO releves (ville, date_heure, temperature, vent) VALUES (?, ?, ?, ?)",
            (ville, date_heure, temperature, vent),
        )


def historique(cx):
    return cx.execute("SELECT * FROM releves ORDER BY date_heure DESC").fetchall()


def stats(cx, ville):
    return cx.execute("""
        SELECT COUNT(*) AS n, AVG(temperature) AS moyenne,
               MIN(temperature) AS mini, MAX(temperature) AS maxi
        FROM releves WHERE ville = ? COLLATE NOCASE
    """, (ville,)).fetchone()


# ---------- api.py ----------
class ErreurMeteo(Exception):
    pass


def premier_lieu(donnees, ville):
    resultats = donnees.get("results")
    if not resultats:
        raise ErreurMeteo(f"Ville inconnue : {ville}")
    return resultats[0]


def lire_actuelle(lieu, donnees):
    actuel = donnees["current"]
    return {"ville": lieu["name"], "temperature": actuel["temperature_2m"],
            "vent": actuel["wind_speed_10m"]}


def lire_previsions(donnees):
    d = donnees["daily"]
    return list(zip(d["time"], d["temperature_2m_min"], d["temperature_2m_max"]))`,
        test: (function () {
          const S = "cx = connecter(':memory:')\nenregistrer(cx, 'Dakar', 28.0, 12.0, '2026-11-25T10:00')\nenregistrer(cx, 'Dakar', 30.0, 10.0, '2026-11-26T10:00')\nenregistrer(cx, 'Thiès', 33.0, 8.0, '2026-11-24T09:00')";
          return F(
            T("tuple(stats(cx, 'dakar'))", "(2, 29.0, 28.0, 30.0)", S),
            T("[r['ville'] + ' ' + r['date_heure'][:10] for r in historique(cx)]", "['Dakar 2026-11-26', 'Dakar 2026-11-25', 'Thiès 2026-11-24']", S),
            T("tuple(stats(cx, 'Paris'))[0]", "0", S),
            T("len(historique(cx)[0]['date_heure'])", "16", "cx = connecter(':memory:')\nenregistrer(cx, 'Dakar', 27.5, 9.0)"),
            T("premier_lieu({'results': [{'name': 'Dakar', 'latitude': 14.69, 'longitude': -17.44}]}, 'dakar')['name']", "'Dakar'"),
            RAISE("premier_lieu({}, 'Zzz')", "ErreurMeteo"),
            T("lire_actuelle({'name': 'Dakar'}, {'current': {'time': '2026-11-26T12:00', 'temperature_2m': 29.4, 'wind_speed_10m': 14.2}})", "{'ville': 'Dakar', 'temperature': 29.4, 'vent': 14.2}"),
            T("lire_previsions({'daily': {'time': ['2026-11-26', '2026-11-27'], 'temperature_2m_min': [22.1, 21.8], 'temperature_2m_max': [30.2, 29.9]}})", "[('2026-11-26', 22.1, 30.2), ('2026-11-27', 21.8, 29.9)]"),
          );
        })(),
      },
      {
        id: "s15-m10", type: "mini", title: "Mini-projet 15.10 · Un mini moteur de recherche avec SQLite",
        prompt: "Construis le cœur d'un moteur de recherche : un **index inversé** stocké dans SQLite.\n- `mots(texte)` : les mots en minuscules (découpés sur tout ce qui n'est pas une lettre ou un chiffre, avec `re.findall(r\"\\w+\", …)`), sans ceux de moins de 2 lettres ni ceux de `MOTS_VIDES` ;\n- `indexer(cx, documents)` : `documents` est un dictionnaire `id → (titre, texte)`. Crée les tables `documents(id INTEGER PRIMARY KEY, titre, texte)` et `index_mots(mot, doc_id, occurrences)`, et remplis-les (le titre compte aussi : indexe `titre + \" \" + texte`) ;\n- `rechercher(cx, requete)` : les documents qui contiennent **tous** les mots de la requête, classés par score décroissant (somme des occurrences des mots de la requête), puis par id ; renvoie `[(id, titre, score), …]`, `[]` si la requête est vide après nettoyage ;\n- `extrait(texte, mot, largeur=20)` : le passage autour de la première occurrence du mot (sans tenir compte des majuscules), `largeur` caractères avant et après, avec `…` aux bouts coupés.",
        starter: R`import re
import sqlite3
from collections import Counter

MOTS_VIDES = {"le", "la", "les", "de", "des", "du", "un", "une", "et", "en", "est", "pour", "dans", "sur", "avec", "qui", "que"}


def mots(texte):
    ...
`,
        hints: ["`[m for m in re.findall(r\"\\w+\", texte.lower()) if len(m) >= 2 and m not in MOTS_VIDES]`.", "Indexation : `Counter(mots(titre + \" \" + texte))` puis `executemany` des triplets `(mot, doc_id, occurrences)`.", "Recherche en une requête : `WHERE mot IN (?, ?, …) GROUP BY doc_id HAVING COUNT(DISTINCT mot) = ?` avec `SUM(occurrences)` comme score ; construis la liste de `?` avec `\", \".join(\"?\" * len(termes))`.", "Extrait : `i = texte.lower().find(mot.lower())`, puis `texte[max(0, i - largeur):i + len(mot) + largeur]`."],
        solution: R`import re
import sqlite3
from collections import Counter

MOTS_VIDES = {"le", "la", "les", "de", "des", "du", "un", "une", "et", "en", "est", "pour", "dans", "sur", "avec", "qui", "que"}


def mots(texte):
    return [m for m in re.findall(r"\w+", texte.lower()) if len(m) >= 2 and m not in MOTS_VIDES]


def indexer(cx, documents):
    cx.execute("CREATE TABLE IF NOT EXISTS documents (id INTEGER PRIMARY KEY, titre TEXT, texte TEXT)")
    cx.execute("CREATE TABLE IF NOT EXISTS index_mots (mot TEXT, doc_id INTEGER, occurrences INTEGER)")
    with cx:
        for doc_id, (titre, texte) in documents.items():
            cx.execute("INSERT INTO documents VALUES (?, ?, ?)", (doc_id, titre, texte))
            compte = Counter(mots(titre + " " + texte))
            cx.executemany("INSERT INTO index_mots VALUES (?, ?, ?)",
                           [(m, doc_id, n) for m, n in compte.items()])


def rechercher(cx, requete):
    termes = sorted(set(mots(requete)))
    if not termes:
        return []
    marques = ", ".join("?" * len(termes))
    return cx.execute(f"""
        SELECT d.id, d.titre, SUM(i.occurrences) AS score
        FROM index_mots i JOIN documents d ON d.id = i.doc_id
        WHERE i.mot IN ({marques})
        GROUP BY d.id HAVING COUNT(DISTINCT i.mot) = ?
        ORDER BY score DESC, d.id
    """, (*termes, len(termes))).fetchall()


def extrait(texte, mot, largeur=20):
    i = texte.lower().find(mot.lower())
    if i == -1:
        return ""
    debut, fin = max(0, i - largeur), min(len(texte), i + len(mot) + largeur)
    return ("…" if debut > 0 else "") + texte[debut:fin] + ("…" if fin < len(texte) else "")`,
        test: (function () {
          const D = "import sqlite3\ncx = sqlite3.connect(':memory:')\nindexer(cx, {1: ('Les boucles en Python', 'La boucle for parcourt une liste. Python aime les boucles.'), 2: ('Les dictionnaires', 'Un dictionnaire associe des clés à des valeurs en Python.'), 3: ('SQLite et Python', 'SQLite stocke des données ; Python les interroge avec SQL. Python, Python !')})";
          return F(
            T("mots(\"L'été, le Python est-il en 3D ?\")", "['été', 'python', 'il', '3d']"),
            T("rechercher(cx, 'Python')", "[(3, 'SQLite et Python', 4), (1, 'Les boucles en Python', 2), (2, 'Les dictionnaires', 1)]", D),
            T("rechercher(cx, 'python boucles')", "[(1, 'Les boucles en Python', 4)]", D),
            T("[rechercher(cx, 'java'), rechercher(cx, 'le de la')]", "[[], []]", D),
            T("cx.execute('SELECT occurrences FROM index_mots WHERE mot = ? AND doc_id = 2', ('dictionnaire',)).fetchone()", "(1,)", D),
            T("[extrait('La boucle for parcourt une liste en Python.', 'liste', 10), extrait('Python', 'python', 5), extrait('abc', 'z')]", "['…court une liste en Python…', 'Python', '']"),
          );
        })(),
      },
    ],
  },
  );
})();
