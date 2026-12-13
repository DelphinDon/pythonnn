# Pythonnn 🐍

**Apprendre Python en écrivant du vrai code, section après section.**

Pythonnn est un site gratuit pour apprendre Python en français, ouvert à tous, et le compagnon du livre **« Maîtriser Python »** : chaque chapitre du livre correspond à une section du site (« Pratiquez sur Pythonnn : section N »). Chaque section contient une leçon et des défis de code. Tu écris ton programme directement dans le navigateur, il est exécuté et vérifié automatiquement, et la section suivante ne se débloque que lorsque tous tes défis sont réussis.

![HTML](https://img.shields.io/badge/HTML-CSS-4f8fd6) ![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f2c84b) ![Pyodide](https://img.shields.io/badge/Python-Pyodide%200.26-3776AB?logo=python&logoColor=white) ![Vercel](https://img.shields.io/badge/h%C3%A9berg%C3%A9%20sur-Vercel-000?logo=vercel)

## Fonctionnalités

- **29 sections, 194 défis**, alignés sur le livre :
  - sections 1 à 15 = chapitres 1 à 15 : des variables aux bases de données, avec **69 mini-projets** tirés de situations réelles (empreinte carbone d'un trajet, simulateur de prêt immobilier, calcul du salaire net, distributeur de billets, nettoyage d'un fichier clients, gestion de stock, mini CRM, tableau de bord des ventes, validation de SIRET, calcul de l'impôt sur le revenu, extracteur de factures, système de paie, limiteur de requêtes, suivi de candidatures en SQLite…). Chaque sujet commence par une mise en situation et les mots à connaître ; 2 mini-projets au choix suffisent pour ouvrir le chapitre suivant ;
  - sections 16 à 29 = les **14 grands projets**, tous ouverts une fois les chapitres validés : analyse d'activité de dépôts Git, observatoire de données publiques, jeu d'arcade avec IA, bot Discord d'entraide, API REST de suivi d'habitudes, analyse de sentiment d'avis clients, plateforme d'apprentissage en Flask, assistant de recherche d'emploi, détection de fraude bancaire, surveillance de sites web, assistant qui répond à partir de documents, application de finances personnelles, système de réservation de restaurant et **votre propre portfolio** (ouvert après 3 grands projets), construit de A à Z et mis en ligne avec GitHub Actions.
- **Python dans le navigateur** grâce à [Pyodide](https://pyodide.org) : rien à installer pour commencer.
- **Correction automatique** : chaque défi a des tests. En cas d'erreur, le site explique le problème en français (ligne, type d'erreur, conseil) et tu recommences jusqu'à ce que ce soit juste.
- **Avant chaque défi** : les notions à maîtriser (avec la page du livre), un lien vers la leçon de la section et vers le passage exact du livre.
- **Sortie attendue exacte** pour chaque exercice, mini-projet et projet : une exécution d'exemple (saisies et affichage) ou les appels de fonction et leurs résultats, obtenus en exécutant la solution.
- **Sans code de départ** : l'éditeur ne contient que le contexte (données fournies, code à corriger) et les noms exigés par la correction automatique ; on écrit tout le reste soi-même. Le livre garde ses codes de départ, avec les mêmes noms et les mêmes sorties.
- **Indices progressifs**, et une solution consultable après 3 essais.
- **Parcours à débloquer**, XP, niveaux et série de jours d'affilée.
- **XP selon la difficulté** : chaque défi affiche Facile (10 XP), Moyen (20 à 40 XP) ou Difficile (50 ou 60 XP), généré par `outils/vivant/gen_difficulte.js` dans `js/data/difficulte.js`. Message d'accueil qui change selon le jour et l'heure, badge de niveau animé, et **visite guidée** au premier passage (à revoir depuis Paramètres).
- **La flamme de série** : éteinte chaque nouveau jour, elle se rallume au premier défi réussi (chiffre toujours visible) ; plus intense après 10 jours, déchaînée après 20. 1 jour manqué : flamme gelée. 2 jours : mission de sauvetage (un ancien défi tiré au hasard, à refaire de mémoire). 3 jours : la série repart de 0.
- **Rappels quotidiens** : notification du navigateur à l'heure choisie, ou événement quotidien à ajouter à son agenda (.ics).
- **Paramètres** : thème clair, sombre ou automatique, taille du texte, animations, image de fond, taille du code et retour à la ligne, sons, lecteur de musique, méthode Git, rappels, sauvegarde et import de la progression.
- **Effets sonores** : réussite, erreur, section débloquée, niveau suivant (désactivables).
- **Application installable** sur ordinateur, Android et iPhone, utilisable hors ligne une fois chargée.
- **Tableau de bord** avec la courbe « Régularité » (30 ou 90 jours, survol pour le détail, tableau des données).
- **L'Atelier** : un seul onglet pour réviser, noter et publier.
  - **Cartes de révision** (146 cartes, 6 ou 7 par section) avec répétition espacée : une carte réussie monte d'une boîte et revient plus tard (1, 3, 7, 14 puis 30 jours), une carte ratée revient demain. Carte qui se retourne en 3D, glisser à droite ou à gauche sur téléphone, raccourcis clavier (Espace, ← →), bilan de séance.
  - **Quiz** (115 questions) : un quiz par section avec 3 étoiles à gagner, un quiz mélangé, un contre-la-montre de 60 secondes avec record, et « Mes erreurs » pour retravailler les questions ratées. Explication après chaque réponse, séries, sons et confettis.
  - **Journal d'apprentissage** pour noter difficultés et victoires, et le guide **Git** (avec le compteur de sections publiées).
  - Les cartes et les quiz **suivent la progression** : sections terminées, plus la section en cours jusqu'au défi en cours et au suivant (`REVISIONS_NIVEAUX` dans `revisions.js`).
  - Sur l'accueil, la carte **« Révision du jour »** rappelle les cartes à revoir.
- **Bandeau du jour** en haut des pages : une notion à se rappeler (section en cours) et une citation (46 citations), qui changent tout seuls à minuit ; masquable jusqu'au lendemain.
- **Noms de fichiers parlants** dans l'éditeur (`calculatrice.py`, `eco_trajet.py`…, les mêmes que dans le livre pour les mini-projets) et, en tête du code, un **bref résumé du contexte** de l'exercice.
- **S'adapte à tous les écrans** : la page s'élargit jusqu'à 1680 px sur ordinateur (éditeur plus haut qui suit le défilement), et reste confortable sur téléphone.
- **Écran d'accueil** à la première visite : créer un compte, se connecter ou continuer sans compte.
- **Comptes (facultatifs)** : prénom, nom, pseudo unique (vérifié en direct), email et mot de passe (8 caractères minimum, adresse confirmée par email), photo de profil facultative recadrée dans le navigateur ; la progression (défis, code, journal, flamme, réglages) est synchronisée sur tous les appareils et fusionnée proprement avec celle déjà présente. Le site reste entièrement utilisable sans compte.
- **Défis entre joueurs** : 15 problèmes préparés (3 niveaux), chacun joue sa partie quand il veut comme aux échecs par correspondance, chrono mesuré par le serveur, pénalité par essai raté, classement Elo, invitation par lien et revanche ; on découvre le code de l'adversaire à la fin.
- **GitHub et VS Code** : au premier envoi, on choisit l'un de ses dépôts (ou on en crée un) ; le code y est rangé comme dans le livre (`chapitre-06/6.2-….py`, un dossier par grand projet : `gitpulse/`, `neon-escape/`…) avec un README de présentation prêt pour un recruteur, et « VS Code » l'ouvre directement dans vscode.dev.
- **Lecteur plein écran** pour la musique et le podcast : fond animé tiré de la jaquette (une par épisode, pochette du fichier pour la musique), visualiseur, grandes commandes.
- **Git & GitHub, facultatif et adapté à chacun** : trois méthodes au choix (dans le navigateur, GitHub Desktop, terminal), et dans chaque section les étapes de la méthode choisie.
- **Ma musique de travail** : chacun ajoute ses propres morceaux depuis son ordinateur ou son téléphone (gardés dans le navigateur), avec un minuteur de concentration. Le lecteur se réduit en une petite bulle et se rouvre d'un geste.
- **Le livre à télécharger** (PDF), directement depuis la page d'accueil.
- **« Maîtriser Python, le podcast »** : la version audio du livre, un épisode par chapitre (24 épisodes, environ 2 h 45). L'épisode N = le chapitre N = la section N. Lecteur qui continue pendant la navigation, reprise là où on s'était arrêté, vitesse de lecture (0,8× à 2×), enchaînement automatique, commandes sur l'écran verrouillé et dans le casque, et épisodes à garder sur l'appareil pour les écouter hors ligne. Textes adaptés à l'oral (le code est expliqué, pas dicté), voix de synthèse française.
- **Pages « À propos et FAQ » et « Mentions légales et confidentialité »**, et un bel aperçu quand on partage le lien (réseaux sociaux, messageries) : image `img/apercu-v2.jpg` (1200 × 630).
- **Mesure d'audience anonyme** avec Vercel Web Analytics (sans cookie, sans identifier personne) : nombre de visiteurs, pages vues, pays, appareils. Résultats dans Vercel, onglet Analytics. Expliquée dans la page confidentialité.
- **Accessible** : navigation au clavier, lien « Aller au contenu », contrastes vérifiés, mise en page testée sur téléphone.
- **Image de fond** « constellation de code » et un petit secret caché quelque part dans le site…
- **Animé** : apparitions en cascade, barres de progression qui se remplissent, compteurs qui défilent, « +XP » qui s'envole, confettis et section qui s'illumine quand elle se débloque (tout se calme si l'appareil demande moins d'animations).
- Fonctionne sur **ordinateur et téléphone**, en thème sombre ou clair.

## Comment ça marche

- Les progrès, le code et la musique sont enregistrés **dans le navigateur de chaque visiteur** (localStorage et IndexedDB). Chaque ami qui ouvre le site a donc sa propre progression, sans compte ni serveur. Avec un compte (facultatif, base Supabase en Europe), elle est aussi gardée en ligne et synchronisée entre ses appareils.
- Le bouton « Exporter ma progression » (Paramètres, roue dentée en haut) permet de sauvegarder ou de changer d'appareil.
- Python (environ 10 Mo) est téléchargé au premier défi, puis mis en cache par le navigateur.

## Structure du projet

```
pythonnn/
├── index.html              # la page unique du site
├── favicon.svg
├── manifest.webmanifest   # l'application installable (nom, icônes)
├── sw.js                  # le service worker (hors ligne, notifications)
├── img/icon-*.png         # les icônes de l'application
├── img/fond.svg            # l'image de fond
├── img/apercu.jpg          # l'image d'aperçu du lien partagé
├── livre/                  # le livre en PDF (téléchargeable depuis l'accueil)
├── audio/                  # le podcast : episode-00.mp3 à episode-23.mp3 (MP3 mono 48 kbit/s, 2 à 4 Mo chacun)
├── vercel.json             # réglages d'hébergement (cache)
├── css/style.css           # le design (thème sombre)
├── css/podcast.css         # le design de la page Podcast et de son lecteur
├── css/comptes.css         # le design des comptes et des défis entre joueurs
├── css/design.css          # le design v2 (fond animé, cartes, lecteurs, plein écran)
├── css/atelier.css         # le design de l'Atelier (cartes de révision, quiz)
├── css/ecran.css           # l'adaptation à tous les écrans (grand écran, téléphone)
└── js/
    ├── app.js              # l'application : vues, progression, journal, musique
    ├── runner.js           # lance Python en arrière-plan (avec délai max)
    ├── py-worker.js        # charge Pyodide dans un Web Worker
    ├── harness.py          # le correcteur : exécute le code et les tests
    ├── music.js            # le lecteur de musique (IndexedDB)
    ├── podcast.js          # le podcast : liste des épisodes, jaquettes, lecteur, hors ligne
    ├── lecteur.js          # le lecteur plein écran (musique et podcast)
    ├── comptes.js          # comptes Supabase, synchronisation, défis entre joueurs, GitHub
    ├── atelier.js          # l'Atelier : cartes (répétition espacée), quiz, journal, Git
    └── data/
        ├── sections-1.js   # sections 1 à 10 (chapitres 1 à 10)
        ├── sections-2.js   # sections 11 à 15 (chapitres 11 à 15)
        ├── sections-3.js   # sections 16 à 19 (projets 1 à 4)
        ├── sections-4.js   # sections 20 à 29 (projets 5 à 14, le portfolio en dernier)
        ├── revisions.js    # cartes de révision et questions de quiz, par section
        ├── duels.js        # les 15 problèmes des défis entre joueurs
        └── extra.js        # généré : code de départ du site, sorties attendues, notions, pages du livre
```

Pour ajouter ou modifier un défi, édite `js/data/sections-*.js` : chaque défi contient un énoncé, un code de départ (celui du livre), des indices, une solution et des tests. Puis régénère `js/data/extra.js` avec le script `outils/gen_extra.py` (livré à côté du site, pas dans le site).

## Tester sur ton ordinateur

Le site doit être servi par un petit serveur (il ne marche pas en double-cliquant sur `index.html`, à cause du moteur Python). Dans un terminal, dans le dossier du projet :

```bash
python -m http.server 8000
```

Puis ouvre http://localhost:8000 dans ton navigateur.

## Mettre le site en ligne avec Vercel (gratuit)

### Étape 1 : mettre le projet sur GitHub

**Option simple, sans terminal :**

1. Va sur [github.com](https://github.com), clique sur **New** (nouveau dépôt).
2. Nom du dépôt : `pythonnn`. Laisse-le **Public**, ne coche rien d'autre, clique sur **Create repository**.
3. Sur la page qui s'affiche, clique sur le lien **uploading an existing file**.
4. Glisse **le contenu** du dossier `pythonnn` (les fichiers `index.html`, `README.md`… et les dossiers `css` et `js`), pas le dossier lui-même.
5. En bas, écris un message comme `Première version du site` et clique sur **Commit changes**.

**Option avec Git (recommandée pour t'entraîner) :**

```bash
cd pythonnn
git init
git add .
git commit -m "Première version du site"
git branch -M main
git remote add origin https://github.com/<ton-pseudo>/pythonnn.git
git push -u origin main
```

### Étape 2 : déployer sur Vercel

1. Va sur [vercel.com](https://vercel.com) et clique sur **Sign Up**, puis **Continue with GitHub** (choisis l'offre gratuite *Hobby*).
2. Clique sur **Add New… → Project**.
3. Dans la liste de tes dépôts GitHub, trouve `pythonnn` et clique sur **Import** (si tu ne le vois pas, clique sur *Adjust GitHub App Permissions* pour autoriser Vercel à le voir).
4. Laisse **Framework Preset** sur **Other**. Ne change ni la commande de build ni le dossier de sortie.
5. Clique sur **Deploy**. Après quelques secondes, Vercel te donne une adresse comme `https://pythonnn-eight.vercel.app`. 🎉

Envoie ce lien à tes amis : chacun aura sa propre progression.

### Mettre à jour le site

Avec le téléversement par glisser-déposer, GitHub accepte au plus 100 fichiers et 25 Mo par fichier à la fois : les épisodes du podcast font chacun moins de 5 Mo. Si le navigateur peine avec tout le dossier d'un coup, envoie d'abord le dossier `audio`, puis le reste.

Chaque fois que tu modifies un fichier sur GitHub (avec `git push` ou en ligne), Vercel remet le site à jour tout seul en moins d'une minute.

### Changer l'adresse

Dans Vercel : ton projet → **Settings → Domains**. Tu peux changer le sous-domaine `.vercel.app` gratuitement, ou brancher un nom de domaine que tu possèdes.

## Technologies

HTML, CSS, JavaScript (sans framework), [Pyodide](https://pyodide.org) pour exécuter Python, [CodeMirror 5](https://codemirror.net/5/) pour l'éditeur de code, IndexedDB pour la musique.

## Ce que j'ai appris en construisant ce projet

*À compléter : ce projet est aussi une pièce de mon portfolio.*

<!-- Pythonnn · une création de DZ. Don'N -->
