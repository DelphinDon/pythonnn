/* Pythonnn — version pro 2 : colonnes de vrai code Python qui défilent derrière le contenu
   (comme sur les maquettes validées le 16 décembre 2026). Coupé si « fond animé » est désactivé
   dans les Paramètres, immobile si l'appareil demande moins d'animations (géré en CSS). */
(function () {
  "use strict";
  if (document.getElementById("pn-code-bg")) return;
  const BLOCS = [
    'def bonjour(prenom):\n    """Salue l\'élève."""\n    return f"Bonjour {prenom} !"\n\nfor jour in range(1, 8):\n    print(f"Jour {jour} : un défi")\n',
    'compte = {}\nfor lettre in texte.lower():\n    if lettre.isalpha():\n        compte[lettre] = compte.get(lettre, 0) + 1\nprint(sorted(compte.items()))\n',
    '@dataclass\nclass Eleve:\n    pseudo: str\n    xp: int = 0\n\n    def gagner(self, points):\n        self.xp += points\n',
    'import json\nfrom pathlib import Path\n\nprogres = json.loads(Path("progres.json").read_text())\ncarres = [n ** 2 for n in range(10)]\n',
    'try:\n    age = int(input("Ton âge ? "))\nexcept ValueError:\n    print("Un nombre, s\'il te plaît")\n\nwith open("notes.txt") as f:\n    lignes = f.readlines()\n',
  ];
  const KW = new Set("def return for in if else elif import from class try except with as and or not None True False lambda pass while yield".split(" "));
  const BI = new Set("print range int len sorted input open str float dict list set enumerate zip self".split(" "));
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const ligne = (l) => l.replace(/(#.*$)|(f?"""[^"]*"""|f?"[^"]*")|(@\w+)|(\b\w+\b)|([^\w"#@]+)/g, (m, c, s, d, w) => {
    if (c) return '<span class="c">' + esc(m) + "</span>";
    if (s) return '<span class="s">' + esc(m) + "</span>";
    if (d) return '<span class="d">' + esc(m) + "</span>";
    if (w && KW.has(w)) return '<span class="k">' + w + "</span>";
    if (w && BI.has(w)) return '<span class="b">' + w + "</span>";
    return esc(m);
  });
  const DUREES = [80, 104, 90, 116, 96], DECAL = [0, -90, -40, -150, -60];
  const box = document.createElement("div");
  box.id = "pn-code-bg"; box.setAttribute("aria-hidden", "true");
  box.innerHTML = BLOCS.map((b, i) => {
    const html = b.split("\n").map(ligne).join("\n");
    return '<div class="col" style="animation-duration:' + DUREES[i] + "s;margin-top:" + DECAL[i] + 'px">' + new Array(10).fill(html).join("\n") + "</div>";
  }).join("");
  const put = () => document.body.prepend(box);
  document.body ? put() : document.addEventListener("DOMContentLoaded", put);
})();
