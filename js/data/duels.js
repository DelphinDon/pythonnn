/* Pythonnn — défis entre joueurs (duels) : problèmes préparés à l'avance.
   Les deux joueurs résolvent le même problème ; le serveur mesure le temps.
   Format : { id, level: 1 | 2 | 3, title, prompt, fn, solution, test: { kind: "func", cases: [...] } }
   Les identifiants (d1, d2…) ne doivent jamais changer : ils sont enregistrés dans la base. */
window.DUELS = (function () {
  const R = String.raw;
  const T = (call, expect) => ({ call, expect });
  const F = (...cases) => ({ kind: "func", cases });
  return [
    /* ---------- Niveau 1 : échauffement ---------- */
    {
      id: "d1", level: 1, title: "Le plus grand écart", fn: "ecart",
      prompt: "Écris une fonction `ecart(nombres)` qui renvoie la différence entre le plus grand et le plus petit nombre de la liste. Une liste vide renvoie `0`.",
      solution: R`def ecart(nombres):
    if not nombres:
        return 0
    return max(nombres) - min(nombres)`,
      test: F(T("ecart([3, 9, 1, 4])", "8"), T("ecart([5])", "0"), T("ecart([])", "0"), T("ecart([-2, 7, -10])", "17")),
    },
    {
      id: "d2", level: 1, title: "Compter les voyelles", fn: "voyelles",
      prompt: "Écris une fonction `voyelles(texte)` qui renvoie le nombre de voyelles (a, e, i, o, u, y), en minuscules comme en majuscules.",
      solution: R`def voyelles(texte):
    return sum(1 for c in texte.lower() if c in "aeiouy")`,
      test: F(T("voyelles('Python')", "2"), T("voyelles('BONJOUR')", "3"), T("voyelles('')", "0"), T("voyelles('rythme et blues')", "5")),
    },
    {
      id: "d3", level: 1, title: "FizzBuzz express", fn: "fizzbuzz",
      prompt: "Écris une fonction `fizzbuzz(n)` qui renvoie `'Fizz'` si n est divisible par 3, `'Buzz'` s'il est divisible par 5, `'FizzBuzz'` s'il est divisible par les deux, et sinon le nombre sous forme de texte (`'7'`).",
      solution: R`def fizzbuzz(n):
    if n % 15 == 0:
        return "FizzBuzz"
    if n % 3 == 0:
        return "Fizz"
    if n % 5 == 0:
        return "Buzz"
    return str(n)`,
      test: F(T("fizzbuzz(9)", "'Fizz'"), T("fizzbuzz(10)", "'Buzz'"), T("fizzbuzz(30)", "'FizzBuzz'"), T("fizzbuzz(7)", "'7'")),
    },
    {
      id: "d4", level: 1, title: "Palindrome", fn: "est_palindrome",
      prompt: "Écris une fonction `est_palindrome(texte)` qui renvoie `True` si le texte se lit pareil dans les deux sens, en ignorant les espaces et les majuscules.",
      solution: R`def est_palindrome(texte):
    t = texte.replace(" ", "").lower()
    return t == t[::-1]`,
      test: F(T("est_palindrome('kayak')", "True"), T("est_palindrome('Esope reste ici et se repose')", "True"), T("est_palindrome('python')", "False"), T("est_palindrome('')", "True")),
    },
    {
      id: "d5", level: 1, title: "Somme des chiffres", fn: "somme_chiffres",
      prompt: "Écris une fonction `somme_chiffres(n)` qui renvoie la somme des chiffres d'un entier positif ou nul (`1234` donne `10`).",
      solution: R`def somme_chiffres(n):
    return sum(int(c) for c in str(n))`,
      test: F(T("somme_chiffres(1234)", "10"), T("somme_chiffres(0)", "0"), T("somme_chiffres(99999)", "45"), T("somme_chiffres(7)", "7")),
    },
    /* ---------- Niveau 2 : intermédiaire ---------- */
    {
      id: "d6", level: 2, title: "Compter les mots", fn: "frequences",
      prompt: "Écris une fonction `frequences(texte)` qui renvoie un dictionnaire `{mot: nombre d'apparitions}`. Les mots sont séparés par des espaces et comptés en minuscules.",
      solution: R`def frequences(texte):
    d = {}
    for mot in texte.lower().split():
        d[mot] = d.get(mot, 0) + 1
    return d`,
      test: F(T("frequences('le chat et le chien')", "{'le': 2, 'chat': 1, 'et': 1, 'chien': 1}"), T("frequences('')", "{}"), T("frequences('Oui oui OUI')", "{'oui': 3}")),
    },
    {
      id: "d7", level: 2, title: "Anagrammes", fn: "sont_anagrammes",
      prompt: "Écris une fonction `sont_anagrammes(a, b)` qui renvoie `True` si les deux mots utilisent exactement les mêmes lettres (sans tenir compte des majuscules ni des espaces).",
      solution: R`def sont_anagrammes(a, b):
    net = lambda s: sorted(s.replace(" ", "").lower())
    return net(a) == net(b)`,
      test: F(T("sont_anagrammes('chien', 'niche')", "True"), T("sont_anagrammes('Marie', 'aimer')", "True"), T("sont_anagrammes('python', 'typhons')", "False"), T("sont_anagrammes('a b', 'ba')", "True")),
    },
    {
      id: "d8", level: 2, title: "Compression", fn: "compresser",
      prompt: "Écris une fonction `compresser(texte)` qui remplace chaque suite de caractères identiques par le caractère suivi de sa longueur : `'aaabcc'` devient `'a3b1c2'`.",
      solution: R`def compresser(texte):
    res = ""
    i = 0
    while i < len(texte):
        j = i
        while j < len(texte) and texte[j] == texte[i]:
            j += 1
        res += texte[i] + str(j - i)
        i = j
    return res`,
      test: F(T("compresser('aaabcc')", "'a3b1c2'"), T("compresser('')", "''"), T("compresser('zzzzzzzzzzzz')", "'z12'"), T("compresser('abab')", "'a1b1a1b1'")),
    },
    {
      id: "d9", level: 2, title: "Deuxième plus grand", fn: "deuxieme",
      prompt: "Écris une fonction `deuxieme(nombres)` qui renvoie la deuxième plus grande valeur **distincte** de la liste, ou `None` s'il n'y en a pas.",
      solution: R`def deuxieme(nombres):
    valeurs = sorted(set(nombres), reverse=True)
    return valeurs[1] if len(valeurs) > 1 else None`,
      test: F(T("deuxieme([4, 9, 2, 9, 7])", "7"), T("deuxieme([5, 5])", "None"), T("deuxieme([])", "None"), T("deuxieme([-1, -5])", "-5")),
    },
    {
      id: "d10", level: 2, title: "Parenthèses équilibrées", fn: "equilibre",
      prompt: "Écris une fonction `equilibre(texte)` qui renvoie `True` si les parenthèses `()`, crochets `[]` et accolades `{}` du texte sont bien ouverts et fermés dans le bon ordre. Les autres caractères sont ignorés.",
      solution: R`def equilibre(texte):
    paires = {")": "(", "]": "[", "}": "{"}
    pile = []
    for c in texte:
        if c in "([{":
            pile.append(c)
        elif c in paires:
            if not pile or pile.pop() != paires[c]:
                return False
    return not pile`,
      test: F(T("equilibre('(a[b]{c})')", "True"), T("equilibre('(]')", "False"), T("equilibre('((')", "False"), T("equilibre('')", "True"), T("equilibre('}{')", "False")),
    },
    /* ---------- Niveau 3 : expert ---------- */
    {
      id: "d11", level: 3, title: "Chiffres romains", fn: "romain",
      prompt: "Écris une fonction `romain(n)` qui convertit un entier entre 1 et 3999 en chiffres romains (`1994` donne `'MCMXCIV'`).",
      solution: R`def romain(n):
    table = [(1000, "M"), (900, "CM"), (500, "D"), (400, "CD"), (100, "C"), (90, "XC"),
             (50, "L"), (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
    res = ""
    for valeur, lettres in table:
        while n >= valeur:
            res += lettres
            n -= valeur
    return res`,
      test: F(T("romain(1994)", "'MCMXCIV'"), T("romain(4)", "'IV'"), T("romain(3999)", "'MMMCMXCIX'"), T("romain(58)", "'LVIII'")),
    },
    {
      id: "d12", level: 3, title: "Nombres premiers", fn: "premiers",
      prompt: "Écris une fonction `premiers(n)` qui renvoie la liste des nombres premiers inférieurs ou égaux à `n`, dans l'ordre. Elle doit rester rapide pour `n = 100000`.",
      solution: R`def premiers(n):
    if n < 2:
        return []
    crible = [True] * (n + 1)
    crible[0] = crible[1] = False
    for i in range(2, int(n ** 0.5) + 1):
        if crible[i]:
            for j in range(i * i, n + 1, i):
                crible[j] = False
    return [i for i, p in enumerate(crible) if p]`,
      test: F(T("premiers(20)", "[2, 3, 5, 7, 11, 13, 17, 19]"), T("premiers(1)", "[]"), T("len(premiers(100000))", "9592")),
    },
    {
      id: "d13", level: 3, title: "Fusion d'intervalles", fn: "fusionner",
      prompt: "Écris une fonction `fusionner(intervalles)` qui reçoit une liste de couples `(début, fin)` et renvoie la liste triée des intervalles fusionnés quand ils se chevauchent ou se touchent : `[(1, 3), (2, 6), (8, 10)]` donne `[(1, 6), (8, 10)]`.",
      solution: R`def fusionner(intervalles):
    res = []
    for debut, fin in sorted(intervalles):
        if res and debut <= res[-1][1]:
            res[-1] = (res[-1][0], max(res[-1][1], fin))
        else:
            res.append((debut, fin))
    return res`,
      test: F(T("fusionner([(1, 3), (2, 6), (8, 10)])", "[(1, 6), (8, 10)]"), T("fusionner([])", "[]"), T("fusionner([(5, 7), (1, 2), (2, 4)])", "[(1, 4), (5, 7)]"), T("fusionner([(1, 10), (2, 3)])", "[(1, 10)]")),
    },
    {
      id: "d14", level: 3, title: "Le rendu de monnaie", fn: "rendu",
      prompt: "Écris une fonction `rendu(montant, pieces)` qui renvoie le **plus petit nombre** de pièces pour obtenir exactement `montant` avec les valeurs de `pieces` (chaque valeur disponible en quantité illimitée), ou `-1` si c'est impossible. Attention : prendre toujours la plus grosse pièce ne marche pas toujours !",
      solution: R`def rendu(montant, pieces):
    inf = float("inf")
    meilleur = [0] + [inf] * montant
    for m in range(1, montant + 1):
        for p in pieces:
            if p <= m and meilleur[m - p] + 1 < meilleur[m]:
                meilleur[m] = meilleur[m - p] + 1
    return meilleur[montant] if meilleur[montant] != inf else -1`,
      test: F(T("rendu(11, [1, 2, 5])", "3"), T("rendu(6, [1, 3, 4])", "2"), T("rendu(3, [2])", "-1"), T("rendu(0, [1])", "0"), T("rendu(100, [1, 5, 10, 25])", "4")),
    },
    {
      id: "d15", level: 3, title: "Le plus long sans répétition", fn: "plus_long",
      prompt: "Écris une fonction `plus_long(texte)` qui renvoie la longueur du plus long morceau de texte (caractères consécutifs) sans aucun caractère répété : `'abcabcbb'` donne `3` (`'abc'`).",
      solution: R`def plus_long(texte):
    vu = {}
    debut = meilleur = 0
    for i, c in enumerate(texte):
        if c in vu and vu[c] >= debut:
            debut = vu[c] + 1
        vu[c] = i
        meilleur = max(meilleur, i - debut + 1)
    return meilleur`,
      test: F(T("plus_long('abcabcbb')", "3"), T("plus_long('bbbb')", "1"), T("plus_long('')", "0"), T("plus_long('pwwkew')", "3"), T("plus_long('abcdef')", "6")),
    },
  ];
})();
