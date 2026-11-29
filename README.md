# Pythonnn 🐍

**Apprendre Python en écrivant du vrai code, section après section.**

Pythonnn est un site gratuit pour apprendre Python en français, ouvert à tous, et le compagnon du livre **« Maîtriser Python »** : chaque chapitre du livre correspond à une section du site (« Pratiquez sur Pythonnn : section N »). Chaque section contient une leçon et des défis de code. Tu écris ton programme directement dans le navigateur, il est exécuté et vérifié automatiquement, et la section suivante ne se débloque que lorsque tous tes défis sont réussis.

![HTML](https://img.shields.io/badge/HTML-CSS-4f8fd6) ![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f2c84b) ![Pyodide](https://img.shields.io/badge/Python-Pyodide%200.26-3776AB?logo=python&logoColor=white) ![Vercel](https://img.shields.io/badge/h%C3%A9berg%C3%A9%20sur-Vercel-000?logo=vercel)

## Fonctionnalités

- **23 sections, 143 défis**, alignés sur le livre :
  - sections 1 à 15 = chapitres 1 à 15 : des variables aux bases de données, avec **42 mini-projets** (éco-trajet, simulateur de crédit, casseur de code César, jeu de la vie, moteur de recommandation de films, analyseur WhatsApp, bilan Spotify, générateur de Markov, détecteur d'intrusions, écosystème proies-prédateurs, moteur physique 2D, art génératif SVG, crible infini, explorateur de séismes, mini moteur de recherche…) ;
  - sections 16 à 23 = les **8 grands projets** : GitPulse (outil CLI publié sur PyPI), l'Observatoire (journalisme de données), Neon Escape (jeu Pygame avec IA A\*), PyBot (bot Discord), HabitAPI (API REST), Sentimètre (apprentissage automatique), PyApprendre (site Flask avec API et tuteur IA) et **votre propre portfolio**, construit de A à Z et mis en ligne avec GitHub Actions.
- **Python dans le navigateur** grâce à [Pyodide](https://pyodide.org) : rien à installer pour commencer.
- **Correction automatique** : chaque défi a des tests. En cas d'erreur, le site explique le problème en français (ligne, type d'erreur, conseil) et tu recommences jusqu'à ce que ce soit juste.
- **Indices progressifs**, et une solution consultable après 3 essais.
- **Parcours à débloquer**, XP, niveaux et série de jours d'affilée.
- **Série et mission de rattrapage** : rater un jour arrête la série et retire quelques XP ; réussir à nouveau, de mémoire, un défi déjà fait les rend (et sauve la série si 2 jours ou moins ont été manqués).
- **Rappels quotidiens** : notification du navigateur à l'heure choisie, ou événement quotidien à ajouter à son agenda (.ics).
- **Paramètres** : thème clair, sombre ou automatique, taille du texte, animations, image de fond, taille du code et retour à la ligne, sons, lecteur de musique, méthode Git, rappels, sauvegarde et import de la progression.
- **Effets sonores** : réussite, erreur, section débloquée, niveau suivant (désactivables).
- **Application installable** sur ordinateur, Android et iPhone, utilisable hors ligne une fois chargée.
- **Tableau de bord** avec grille de régularité.
- **Journal d'apprentissage** pour noter difficultés et victoires.
- **Git & GitHub, facultatif et adapté à chacun** : trois méthodes au choix (dans le navigateur, GitHub Desktop, terminal), et dans chaque section les étapes de la méthode choisie.
- **Ma musique de travail** : chacun ajoute ses propres morceaux depuis son ordinateur ou son téléphone (gardés dans le navigateur), avec un minuteur de concentration. Le lecteur se réduit en une petite bulle et se rouvre d'un geste.
- **Le livre à télécharger** (PDF), directement depuis la page d'accueil.
- **Pages « À propos et FAQ » et « Mentions légales et confidentialité »**, et un bel aperçu quand on partage le lien (réseaux sociaux, messageries).
- **Accessible** : navigation au clavier, lien « Aller au contenu », contrastes vérifiés, mise en page testée sur téléphone.
- **Image de fond** « constellation de code » et un petit secret caché quelque part dans le site…
- **Animé** : apparitions en cascade, barres de progression qui se remplissent, compteurs qui défilent, « +XP » qui s'envole, confettis et section qui s'illumine quand elle se débloque (tout se calme si l'appareil demande moins d'animations).
- Fonctionne sur **ordinateur et téléphone**, en thème sombre ou clair.

## Comment ça marche

- Les progrès, le code et la musique sont enregistrés **dans le navigateur de chaque visiteur** (localStorage et IndexedDB). Chaque ami qui ouvre le site a donc sa propre progression, sans compte ni serveur.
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
├── vercel.json             # réglages d'hébergement (cache)
├── css/style.css           # le design (thème sombre)
└── js/
    ├── app.js              # l'application : vues, progression, journal, musique
    ├── runner.js           # lance Python en arrière-plan (avec délai max)
    ├── py-worker.js        # charge Pyodide dans un Web Worker
    ├── harness.py          # le correcteur : exécute le code et les tests
    ├── music.js            # le lecteur de musique (IndexedDB)
    └── data/
        ├── sections-1.js   # sections 1 à 10 (chapitres 1 à 10)
        ├── sections-2.js   # sections 11 à 15 (chapitres 11 à 15)
        ├── sections-3.js   # sections 16 à 19 (projets 1 à 4)
        └── sections-4.js   # sections 20 à 23 (projets 5 à 8)
```

Pour ajouter ou modifier un défi, il suffit d'éditer `js/data/sections-*.js` : chaque défi contient un énoncé, un code de départ, des indices, une solution et des tests.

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
5. Clique sur **Deploy**. Après quelques secondes, Vercel te donne une adresse comme `https://pythonnn.vercel.app`. 🎉

Envoie ce lien à tes amis : chacun aura sa propre progression.

### Mettre à jour le site

Chaque fois que tu modifies un fichier sur GitHub (avec `git push` ou en ligne), Vercel remet le site à jour tout seul en moins d'une minute.

### Changer l'adresse

Dans Vercel : ton projet → **Settings → Domains**. Tu peux changer le sous-domaine `.vercel.app` gratuitement, ou brancher un nom de domaine que tu possèdes.

## Technologies

HTML, CSS, JavaScript (sans framework), [Pyodide](https://pyodide.org) pour exécuter Python, [CodeMirror 5](https://codemirror.net/5/) pour l'éditeur de code, IndexedDB pour la musique.

## Ce que j'ai appris en construisant ce projet

*À compléter : ce projet est aussi une pièce de mon portfolio.*

<!-- Pythonnn · une création de DZ. Don'N -->
