/* Pythonnn · journal des mises à jour affiché dans le site (cloche en haut à droite + bandeau).
   AJOUTER UNE MISE À JOUR : copier un bloc EN HAUT de la liste, avec un id NOUVEAU (jamais réutilisé).
   - date      : AAAA-MM-JJ
   - type      : "livre" | "section" | "site" | "podcast"
   - titre / texte : { fr, en, de } (en et de facultatifs : le français sert de secours)
   - lien      : page du site à ouvrir (ex. "#section-s6"), facultatif
   - action    : bouton principal, ex. { fr: "Télécharger le livre", en: "Download the book", de: "Buch herunterladen" }
   - livre     : true = le bouton télécharge le livre PDF (lien vers livre/Maitriser-Python.pdf)
   - sections  : ["s6", "s9"] = étiquette « MIS À JOUR » sur ces sections dans le Parcours pendant 21 jours
   - bandeau   : true = afficher aussi le bandeau fin sous la barre du haut tant que ce n'est pas lu
   Exemple pour une nouvelle édition du livre :
   { id: "livre-v2-1", date: "2027-01-10", type: "livre", livre: true, bandeau: true, sections: ["s6"],
     titre: { fr: "Nouvelle édition du livre (v2.1)", en: "New edition of the book (v2.1)", de: "Neue Ausgabe des Buches (v2.1)" },
     texte: { fr: "Chapitre 6 revu. Télécharge le nouveau PDF pour rester aligné avec le site.", en: "...", de: "..." },
     action: { fr: "Télécharger le livre", en: "Download the book", de: "Buch herunterladen" } }, */
window.MAJ = [
  { id: "pro3-2026-12", date: "2026-12-16", type: "site", bandeau: true, lien: "#parcours",
    titre: { fr: "Nouvelle mise en page et règle de passage", en: "New layout and a new rule to move on", de: "Neues Layout und neue Regel zum Weiterkommen" },
    texte: { fr: "Accueil, sections, exercices et paramètres reprennent la nouvelle mise en page. Désormais, une section s'ouvre seulement quand la précédente est finie à 100 %, mini-projets compris.", en: "Home, sections, exercises and settings use the new layout. From now on, a section opens only when the previous one is 100% finished, mini-projects included.", de: "Startseite, Abschnitte, Übungen und Einstellungen nutzen das neue Layout. Ab jetzt öffnet sich ein Abschnitt erst, wenn der vorherige zu 100 % fertig ist, Mini-Projekte inklusive." },
    action: { fr: "Voir mon parcours", en: "See my path", de: "Mein Lernpfad" } },
  { id: "pro2-2026-12", date: "2026-12-16", type: "site", bandeau: true, lien: "#badges",
    titre: { fr: "Nouveau design : plus sobre, plus pro", en: "New design: cleaner and more professional", de: "Neues Design: schlichter und professioneller" },
    texte: { fr: "Fond plus calme avec du vrai code Python, nouveaux badges, nouvelle icône de l'application. Ta progression ne change pas.", en: "A calmer background with real Python code, new badges and a new app icon. Your progress stays the same.", de: "Ruhigerer Hintergrund mit echtem Python-Code, neue Abzeichen und ein neues App-Symbol. Dein Fortschritt bleibt gleich." },
    action: { fr: "Voir mes badges", en: "See my badges", de: "Meine Abzeichen" } },
  { id: "livre-en-de-2026-12", date: "2026-12-14", type: "livre", livre: true, bandeau: true,
    titre: { fr: "Le livre existe maintenant en anglais et en allemand", en: "The book is now available in English: Mastering Python", de: "Das Buch gibt es jetzt auf Deutsch: Python meistern" },
    texte: { fr: "« Mastering Python » (anglais) et « Python meistern » (allemand) : le livre complet, 14 grands projets et solutions. Quand le site est en anglais ou en allemand, le bouton du livre ouvre la bonne version, à la bonne page. Le code reste en français, comme sur le site.",
             en: "The complete book, with the 14 big projects and all the solutions, translated into English. When the site is in English, every book button opens this version at the right page. The code keeps its French names, exactly as the site checks them.",
             de: "Das komplette Buch mit den 14 großen Projekten und allen Lösungen, ins Deutsche übersetzt. Wenn die Website auf Deutsch ist, öffnet jeder Buch-Knopf diese Version auf der richtigen Seite. Der Code behält seine französischen Namen, genau wie die Website sie prüft." },
    action: { fr: "Télécharger le livre", en: "Download the book", de: "Buch herunterladen" } },
  { id: "livre-v2-1-2026-12", date: "2026-12-14", type: "livre", livre: true, bandeau: true,
    titre: { fr: "Nouvelle édition du livre (2.1) : tous les nouveaux projets", en: "New edition of the book (2.1): all the new projects", de: "Neue Ausgabe des Buches (2.1): alle neuen Projekte" },
    texte: { fr: "Le livre suit maintenant le site une à une : les 68 mini-projets avec leur mise en situation, les 14 grands projets (6 nouveaux : emploi, fraude, surveillance de sites, documents, finances, restaurant) et leurs solutions. Les numéros de page affichés dans le site renvoient à cette édition. Les versions anglaise et allemande arrivent bientôt.",
             en: "The book now matches the site one to one: all 68 mini-projects with their scenario, the 14 major projects (6 new: job search, fraud, website monitoring, documents, finances, restaurant) and their solutions. The page numbers shown on the site point to this edition. The English and German versions are coming soon.",
             de: "Das Buch entspricht jetzt eins zu eins der Website: alle 68 Mini-Projekte mit ihrer Ausgangslage, die 14 großen Projekte (6 neue: Jobsuche, Betrug, Website-Überwachung, Dokumente, Finanzen, Restaurant) und ihre Lösungen. Die auf der Website angezeigten Seitenzahlen beziehen sich auf diese Ausgabe. Die englische und die deutsche Fassung folgen bald." },
    action: { fr: "Télécharger le livre", en: "Download the book", de: "Buch herunterladen" } },
  { id: "contenu-en-de-2026-12", date: "2026-12-14", type: "site", bandeau: true, lien: "#parametres",
    titre: { fr: "Tout le contenu existe maintenant en anglais et en allemand", en: "All the content is now available in English and German", de: "Alle Inhalte gibt es jetzt auf Englisch und Deutsch" },
    texte: { fr: "Leçons, Python Express, énoncés des 194 défis, indices, cartes, quiz et exercices flash sont traduits. Seuls le code et ce que le programme doit afficher restent en français, pour que la vérification fonctionne pareil dans les trois langues.",
             en: "Lessons, Python Express, the statements of all 194 challenges, hints, cards, quizzes and flash exercises are now translated. Only the code and what the program must print stay in French, so the checker works the same in all three languages.",
             de: "Lektionen, Python Express, die Aufgabenstellungen aller 194 Aufgaben, Hinweise, Karten, Quiz und Blitzübungen sind übersetzt. Nur der Code und die erwartete Programmausgabe bleiben auf Französisch, damit die Prüfung in allen drei Sprachen gleich funktioniert." },
    action: { fr: "Choisir la langue", en: "Choose the language", de: "Sprache wählen" } },
  { id: "rapide-anime-langues-2026-12", date: "2026-12-14", type: "site", bandeau: true, lien: "#parametres",
    titre: { fr: "Site plus rapide, plus animé, et traduit en anglais et en allemand", en: "Faster, more animated site, now translated into English and German", de: "Schnellere, lebendigere Website, jetzt auf Englisch und Deutsch" },
    texte: { fr: "Le site s'affiche tout de suite (polices et éditeur hébergés sur le site, Python chargé seulement quand il sert). Nouveau fond Python animé : du vrai code qui s'écrit tout seul et deux rubans aux couleurs du logo. En anglais et en allemand, toute l'interface est traduite, ainsi que les titres, objectifs et résumés des sections ; les énoncés et les leçons suivent.",
             en: "The site now shows up instantly (fonts and editor hosted on the site, Python loaded only when needed). New animated Python background: real code that types itself and two ribbons in the logo's colours. In English and German, the whole interface is translated, along with section titles, goals and summaries; statements and lessons are coming next.",
             de: "Die Website erscheint jetzt sofort (Schriften und Editor auf der Website gehostet, Python wird nur bei Bedarf geladen). Neuer animierter Python-Hintergrund: echter Code, der sich selbst schreibt, und zwei Bänder in den Farben des Logos. Auf Englisch und Deutsch ist die ganze Oberfläche übersetzt, dazu Titel, Ziele und Zusammenfassungen der Abschnitte; Aufgabenstellungen und Lektionen folgen." },
    action: { fr: "Choisir la langue", en: "Choose the language", de: "Sprache wählen" } },
  { id: "projets-pro-2026-12", date: "2026-12-13", type: "section", bandeau: true, lien: "#parcours",
    sections: ["s1","s2","s3","s4","s5","s6","s7","s8","s9","s10","s11","s12","s13","s14","s15","s16","s17","s18","s19","s20","s21","s22","s23","s24","s25","s26","s27","s28","s29"],
    titre: { fr: "Nouveaux mini-projets et 6 nouveaux grands projets", en: "New mini-projects and 6 new major projects", de: "Neue Mini-Projekte und 6 neue große Projekte" },
    texte: { fr: "Tous les mini-projets et projets ont été revus : chacun commence par une mise en situation réelle et les mots à connaître. Il y a maintenant 69 mini-projets (2 au choix suffisent pour passer au chapitre suivant) et 14 grands projets, tous ouverts une fois les chapitres validés. Ta progression est conservée.",
             en: "All mini-projects and projects have been reworked: each one starts with a real-world scenario and the key terms. There are now 69 mini-projects (any 2 are enough to move on to the next chapter) and 14 major projects, all open once the chapters are validated. Your progress is kept.",
             de: "Alle Mini-Projekte und Projekte wurden überarbeitet: Jedes beginnt mit einem realen Szenario und den wichtigsten Begriffen. Es gibt jetzt 69 Mini-Projekte (2 beliebige reichen, um zum nächsten Kapitel zu gelangen) und 14 große Projekte, die alle offen sind, sobald die Kapitel bestätigt sind. Dein Fortschritt bleibt erhalten." },
    action: { fr: "Voir le parcours", en: "Open the path", de: "Lernpfad öffnen" } },
  { id: "design-pro-2026-12", date: "2026-12-13", type: "site", bandeau: true, lien: "#parametres",
    titre: { fr: "Nouveau design et choix de la langue", en: "New design and language choice", de: "Neues Design und Sprachauswahl" },
    texte: { fr: "Le site change d'allure : plus sobre, plus lisible, avec un fond animé discret. Tu peux aussi passer l'interface en anglais ou en allemand (bouton FR en haut).",
             en: "The site has a new look: cleaner, easier to read, with a subtle animated background. You can now switch the interface to English or German (FR button at the top).",
             de: "Die Seite hat ein neues Aussehen: klarer, besser lesbar, mit einem dezenten animierten Hintergrund. Die Oberfläche gibt es jetzt auch auf Englisch und Deutsch (Taste FR oben)." },
    action: { fr: "Voir les paramètres", en: "Open settings", de: "Einstellungen öffnen" } },
  { id: "delais-2026-12", date: "2026-12-11", type: "site", lien: "#parcours",
    titre: { fr: "Délais pour les mini-projets et les projets", en: "Deadlines for mini-projects and projects", de: "Fristen für Mini-Projekte und Projekte" },
    texte: { fr: "Un compte à rebours s'affiche quand tu ouvres un mini-projet ou un projet, et un exercice flash par jour garde ta flamme allumée.",
             en: "A countdown starts when you open a mini-project or project, and one flash exercise a day keeps your streak alive.",
             de: "Beim Öffnen eines Mini-Projekts oder Projekts startet ein Countdown, und eine tägliche Blitzübung hält deine Serie am Leben." } },
  { id: "badges-quiz-2026-12", date: "2026-12-10", type: "site", lien: "#badges",
    titre: { fr: "Badges et quiz plus variés", en: "Badges and more varied quizzes", de: "Abzeichen und abwechslungsreichere Quiz" },
    texte: { fr: "17 badges à collectionner et 15 questions de quiz par section, sans répétition.",
             en: "17 badges to collect and 15 quiz questions per section, without repeats.",
             de: "17 Abzeichen zum Sammeln und 15 Quizfragen pro Abschnitt, ohne Wiederholungen." } },
];
