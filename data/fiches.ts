import type { Fiche } from '@/lib/types';

export const fiches: Fiche[] = [
  {
    slug: 'suites-numeriques',
    title: 'Suites numériques',
    chapter: 'Suites',
    difficulty: 'moyen',
    description: 'Suites arithmétiques, géométriques, convergence et calculs de sommes.',
    duration: 12,
    tags: ['suites', 'arithmétique', 'géométrique', 'somme', 'convergence'],
    sections: [
      {
        title: 'Suites arithmétiques',
        content: 'Une suite est arithmétique si la différence entre deux termes consécutifs est constante. Cette constante s\'appelle la raison r.',
        formulas: [
          { label: 'Terme général', latex: 'u_n = u_0 + n \\cdot r', note: 'u_0 = premier terme, r = raison' },
          { label: 'Somme des termes', latex: 'S_n = \\sum_{k=0}^{n} u_k = \\frac{(n+1)(u_0 + u_n)}{2}' },
          { label: 'Somme classique', latex: '1 + 2 + 3 + \\cdots + n = \\frac{n(n+1)}{2}' },
        ],
        examples: [
          {
            title: 'Terme général',
            statement: 'La suite (uₙ) est arithmétique avec u₀ = 3 et r = 5. Calculer u₁₀.',
            solution: 'u₁₀ = 3 + 10 × 5 = 53',
            latex: 'u_{10} = 3 + 10 \\times 5 = 53',
          },
          {
            title: 'Somme',
            statement: 'Calculer S = 1 + 2 + 3 + … + 100',
            solution: 'S = 100 × 101 / 2 = 5050',
            latex: 'S = \\frac{100 \\times 101}{2} = 5050',
          },
        ],
        keyPoints: [
          'La raison r = uₙ₊₁ − uₙ est constante',
          'Une suite arithmétique diverge sauf si r = 0 (suite constante)',
          'Reconnaître la forme u₀ + nr permet d\'identifier directement u₀ et r',
        ],
      },
      {
        title: 'Suites géométriques',
        content: 'Une suite est géométrique si le rapport entre deux termes consécutifs est constant. Cette constante s\'appelle la raison q.',
        formulas: [
          { label: 'Terme général', latex: 'u_n = u_0 \\cdot q^n', note: 'q = raison' },
          { label: 'Somme des termes (q ≠ 1)', latex: 'S_n = u_0 \\cdot \\frac{1 - q^{n+1}}{1 - q}' },
          { label: 'Convergence', latex: '|q| < 1 \\Rightarrow u_n \\to 0' },
        ],
        examples: [
          {
            title: 'Terme général',
            statement: 'Soit (uₙ) géométrique avec u₀ = 2 et q = 3. Calculer u₄.',
            solution: 'u₄ = 2 × 3⁴ = 2 × 81 = 162',
            latex: 'u_4 = 2 \\times 3^4 = 162',
          },
        ],
        keyPoints: [
          'La raison q = uₙ₊₁ / uₙ est constante (q ≠ 0)',
          'Si |q| < 1, la suite converge vers 0',
          'Si q = 1, tous les termes sont égaux',
        ],
      },
      {
        title: 'Suites définies par récurrence',
        content: 'Une suite peut être définie par un premier terme et une relation reliant uₙ₊₁ à uₙ.',
        formulas: [
          { label: 'Suite affine', latex: 'u_{n+1} = au_n + b', note: 'Point fixe : l = al + b ⟹ l = b/(1-a) si a ≠ 1' },
          { label: 'Suite associée', latex: 'v_n = u_n - l \\Rightarrow v_{n+1} = a \\cdot v_n', note: '(vₙ) est géométrique de raison a' },
        ],
        examples: [
          {
            title: 'Résolution par suite auxiliaire',
            statement: 'uₙ₊₁ = 2uₙ + 3, u₀ = 1. Trouver la formule explicite.',
            solution: 'Point fixe : l = 2l + 3 → l = −3. vₙ = uₙ + 3 est géométrique de raison 2. v₀ = 4, donc vₙ = 4 × 2ⁿ. Ainsi uₙ = 4 × 2ⁿ − 3.',
            latex: 'u_n = 4 \\times 2^n - 3',
          },
        ],
        keyPoints: [
          'Trouver le point fixe l en résolvant l = f(l)',
          'La suite vₙ = uₙ − l est géométrique de raison a',
          'Toujours vérifier avec les premières valeurs',
        ],
      },
    ],
  },
  {
    slug: 'limites-continuite',
    title: 'Limites et continuité',
    chapter: 'Limites',
    difficulty: 'difficile',
    description: 'Calcul de limites, formes indéterminées, continuité et théorème des valeurs intermédiaires.',
    duration: 15,
    tags: ['limites', 'continuité', 'TVI', 'formes indéterminées', 'croissances comparées'],
    sections: [
      {
        title: 'Limites usuelles et règles de calcul',
        content: 'La limite d\'une fonction décrit son comportement quand x tend vers un certain point ou l\'infini.',
        formulas: [
          { label: 'Limite en +∞ de xⁿ', latex: '\\lim_{x \\to +\\infty} x^n = +\\infty \\quad (n > 0)' },
          { label: 'Limite en 0⁺ de ln x', latex: '\\lim_{x \\to 0^+} \\ln x = -\\infty' },
          { label: 'Croissances comparées', latex: '\\lim_{x \\to +\\infty} \\frac{e^x}{x^n} = +\\infty \\quad \\text{et} \\quad \\lim_{x \\to +\\infty} \\frac{\\ln x}{x^n} = 0' },
          { label: 'Taux dérivé', latex: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1 \\quad \\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1 \\quad \\lim_{x \\to 0} \\frac{\\ln(1+x)}{x} = 1' },
        ],
        keyPoints: [
          '∞ − ∞, 0 × ∞, ∞/∞ sont des formes indéterminées à lever',
          'Factoriser par le terme dominant pour les polynômes et fractions rationnelles',
          'Utiliser les croissances comparées pour les combinaisons exp/ln/puissances',
        ],
      },
      {
        title: 'Lever les formes indéterminées',
        content: 'Pour lever une forme indéterminée, on utilise des techniques algébriques : factorisation, conjugué, ou développements limités.',
        formulas: [
          { label: 'Factorisation (∞/∞)', latex: '\\lim_{x \\to +\\infty} \\frac{3x^2 + 1}{x^2 - 2} = \\lim_{x \\to +\\infty} \\frac{x^2(3 + 1/x^2)}{x^2(1 - 2/x^2)} = 3' },
          { label: 'Quantité conjuguée (∞ − ∞)', latex: '\\sqrt{x+1} - \\sqrt{x} = \\frac{1}{\\sqrt{x+1} + \\sqrt{x}} \\to 0' },
        ],
        examples: [
          {
            title: 'Forme ∞/∞',
            statement: 'Calculer lim(x→+∞) (2x² − 3x) / (x² + 1)',
            solution: 'On factorise par x² : lim = (2 − 3/x) / (1 + 1/x²) → 2',
            latex: '\\lim_{x \\to +\\infty} \\frac{2x^2 - 3x}{x^2 + 1} = 2',
          },
        ],
        keyPoints: [
          'Pour x → ±∞ avec un polynôme ou fraction : factoriser par le terme de plus haut degré',
          'Pour x → a avec 0/0 : factoriser ou simplifier',
        ],
      },
      {
        title: 'Continuité et TVI',
        content: 'Une fonction est continue en a si sa limite en a est égale à sa valeur en a. Le Théorème des Valeurs Intermédiaires (TVI) garantit l\'existence d\'une solution.',
        formulas: [
          { label: 'Définition', latex: '\\lim_{x \\to a} f(x) = f(a)' },
          { label: 'TVI', latex: 'f \\text{ continue sur } [a,b],\\; f(a) \\cdot f(b) < 0 \\Rightarrow \\exists c \\in ]a,b[ : f(c) = 0' },
        ],
        keyPoints: [
          'Le TVI s\'applique uniquement aux fonctions continues',
          'La condition f(a) × f(b) < 0 signifie changement de signe → au moins une racine',
          'Corollaire : si f est strictement monotone, cette racine est unique',
        ],
      },
    ],
  },
  {
    slug: 'derivation',
    title: 'Dérivation',
    chapter: 'Dérivation',
    difficulty: 'moyen',
    description: 'Dérivées usuelles, règles de calcul, variations de fonctions et extrema.',
    duration: 14,
    tags: ['dérivée', 'extrema', 'tableau de variation', 'tangente', 'règles'],
    sections: [
      {
        title: 'Dérivées usuelles',
        content: 'Le tableau des dérivées usuelles est la base de toute dérivation.',
        formulas: [
          { label: 'Puissance', latex: "(x^n)' = nx^{n-1}" },
          { label: 'Exponentielle', latex: "(e^x)' = e^x" },
          { label: 'Logarithme', latex: "(\\ln x)' = \\frac{1}{x}" },
          { label: 'Sinus', latex: "(\\sin x)' = \\cos x" },
          { label: 'Cosinus', latex: "(\\cos x)' = -\\sin x" },
          { label: 'Racine carrée', latex: "(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}" },
        ],
        keyPoints: [
          'Mémoriser absolument ces dérivées de base',
          '(constante)\' = 0',
        ],
      },
      {
        title: 'Règles de dérivation',
        content: 'Ces règles permettent de dériver des fonctions composées à partir des dérivées de base.',
        formulas: [
          { label: 'Linéarité', latex: "(af + bg)' = af' + bg'" },
          { label: 'Produit', latex: "(uv)' = u'v + uv'" },
          { label: 'Quotient', latex: "\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}" },
          { label: 'Composée', latex: "(f \\circ g)' = g' \\cdot (f' \\circ g)" },
          { label: 'Composée (e)', latex: "(e^{u})' = u' e^{u}" },
          { label: 'Composée (ln)', latex: "(\\ln u)' = \\frac{u'}{u}" },
        ],
        examples: [
          {
            title: 'Dérivée d\'un produit',
            statement: 'Dériver f(x) = x² · eˣ',
            solution: 'u = x², u\' = 2x ; v = eˣ, v\' = eˣ → f\'(x) = 2xeˣ + x²eˣ = eˣ(x² + 2x)',
            latex: "f'(x) = e^x(x^2 + 2x)",
          },
          {
            title: 'Dérivée d\'une composée',
            statement: 'Dériver g(x) = ln(3x² + 1)',
            solution: 'u = 3x² + 1, u\' = 6x → g\'(x) = 6x / (3x² + 1)',
            latex: "g'(x) = \\frac{6x}{3x^2 + 1}",
          },
        ],
        keyPoints: [
          'Pour la composée : dériver l\'extérieur × dériver l\'intérieur',
          'Le quotient est souvent source d\'erreur : bien respecter u\'v − uv\'',
          'Factoriser le résultat pour étudier le signe',
        ],
      },
      {
        title: 'Signe de la dérivée et variations',
        content: 'La dérivée donne directement le sens de variation d\'une fonction.',
        formulas: [
          { label: 'Croissance', latex: "f'(x) > 0 \\Rightarrow f \\text{ croissante}" },
          { label: 'Décroissance', latex: "f'(x) < 0 \\Rightarrow f \\text{ décroissante}" },
          { label: 'Extremum', latex: "f'(a) = 0 \\text{ et changement de signe} \\Rightarrow \\text{extremum en } a" },
          { label: 'Tangente', latex: "y = f'(a)(x - a) + f(a)" },
        ],
        keyPoints: [
          'Dresser un tableau de signes de f\' pour construire le tableau de variations',
          'Un zéro de f\' n\'est un extremum que s\'il y a changement de signe',
          'Équation de la tangente en (a, f(a)) : y = f\'(a)(x − a) + f(a)',
        ],
      },
    ],
  },
  {
    slug: 'integration',
    title: 'Intégration',
    chapter: 'Intégration',
    difficulty: 'difficile',
    description: 'Primitives, intégrales définies, intégration par parties, changement de variable.',
    duration: 16,
    tags: ['intégrale', 'primitive', 'IPP', 'changement de variable', 'aire'],
    sections: [
      {
        title: 'Primitives usuelles',
        content: 'Une primitive F de f vérifie F\' = f. Toute primitive est définie à une constante additive près.',
        formulas: [
          { label: 'Puissance (n ≠ −1)', latex: '\\int x^n \\, dx = \\frac{x^{n+1}}{n+1} + C' },
          { label: 'Exponentielle', latex: '\\int e^x \\, dx = e^x + C' },
          { label: 'Inverse', latex: '\\int \\frac{1}{x} \\, dx = \\ln|x| + C' },
          { label: 'Sinus', latex: '\\int \\sin x \\, dx = -\\cos x + C' },
          { label: 'Cosinus', latex: '\\int \\cos x \\, dx = \\sin x + C' },
          { label: 'Composée (e)', latex: '\\int u\'e^u \\, dx = e^u + C' },
          { label: 'Composée (ln)', latex: "\\int \\frac{u'}{u} \\, dx = \\ln|u| + C" },
        ],
        keyPoints: [
          'La primitive de xⁿ est xⁿ⁺¹/(n+1) — ne pas oublier la constante C',
          'Reconnaître la forme u\'f(u) pour utiliser la dérivée d\'une composée',
        ],
      },
      {
        title: 'Intégrale définie',
        content: 'L\'intégrale définie entre a et b représente (algébriquement) l\'aire entre la courbe et l\'axe des abscisses.',
        formulas: [
          { label: 'Calcul', latex: '\\int_a^b f(x)\\,dx = \\Big[F(x)\\Big]_a^b = F(b) - F(a)' },
          { label: 'Positivité', latex: 'f \\geq 0 \\text{ sur } [a,b] \\Rightarrow \\int_a^b f \\geq 0' },
          { label: 'Aire entre courbes', latex: '\\mathcal{A} = \\int_a^b |f(x) - g(x)| \\, dx' },
          { label: 'Valeur moyenne', latex: '\\bar{f} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx' },
        ],
        examples: [
          {
            title: 'Calcul d\'intégrale',
            statement: 'Calculer ∫₀² (x² + 1) dx',
            solution: '[x³/3 + x]₀² = (8/3 + 2) − 0 = 14/3',
            latex: '\\int_0^2 (x^2 + 1)\\,dx = \\left[\\frac{x^3}{3} + x\\right]_0^2 = \\frac{14}{3}',
          },
        ],
        keyPoints: [
          'Toujours préciser les bornes — une intégrale définie n\'a pas de constante C',
          'Pour une aire, utiliser la valeur absolue si la fonction change de signe',
        ],
      },
      {
        title: 'Intégration par parties (IPP)',
        content: 'L\'IPP est la technique de base pour intégrer un produit de fonctions.',
        formulas: [
          { label: 'Formule IPP', latex: '\\int_a^b u\'v \\, dx = \\Big[uv\\Big]_a^b - \\int_a^b uv\' \\, dx' },
        ],
        examples: [
          {
            title: 'IPP classique',
            statement: 'Calculer ∫ xeˣ dx',
            solution: 'u\' = eˣ → u = eˣ ; v = x → v\' = 1. IPP : [xeˣ] − ∫eˣ dx = xeˣ − eˣ + C = eˣ(x − 1) + C',
            latex: '\\int xe^x\\,dx = e^x(x-1) + C',
          },
        ],
        keyPoints: [
          'Choisir u\' = la fonction dont on connaît la primitive, v = l\'autre',
          'Pour ∫xⁿeˣ, ∫xⁿln(x), ∫eˣsin(x) : IPP est la technique appropriée',
        ],
      },
    ],
  },
  {
    slug: 'equations-differentielles',
    title: 'Équations différentielles',
    chapter: 'Équations diff.',
    difficulty: 'difficile',
    description: 'Résolution des équations différentielles du 1er et 2ème ordre.',
    duration: 12,
    tags: ['équations différentielles', 'y\'=ay', 'y\'=ay+b', 'second ordre'],
    sections: [
      {
        title: 'Équations du 1er ordre : y\' = ay',
        content: 'La forme y\' = ay est l\'équation différentielle homogène la plus simple.',
        formulas: [
          { label: 'Solution générale', latex: "y' = ay \\Rightarrow y = Ce^{ax} \\quad (C \\in \\mathbb{R})" },
        ],
        examples: [
          {
            title: 'Avec condition initiale',
            statement: 'Résoudre y\' = 2y avec y(0) = 3',
            solution: 'Solution générale : y = Ce²ˣ. Condition : y(0) = C = 3. Donc y = 3e²ˣ.',
            latex: 'y = 3e^{2x}',
          },
        ],
        keyPoints: [
          'La solution est toujours de la forme Ce^(ax)',
          'La constante C est déterminée par la condition initiale',
        ],
      },
      {
        title: 'Équations du 1er ordre : y\' = ay + b',
        content: 'On cherche d\'abord une solution particulière, puis on ajoute la solution homogène.',
        formulas: [
          { label: 'Solution particulière constante', latex: "y_p = -\\frac{b}{a} \\quad (a \\neq 0)" },
          { label: 'Solution générale', latex: "y = Ce^{ax} - \\frac{b}{a}" },
        ],
        examples: [
          {
            title: 'Résolution complète',
            statement: 'Résoudre y\' = 3y − 6 avec y(0) = 4',
            solution: 'yₚ = 2 (solution particulière). y = Ce³ˣ + 2. y(0) = C + 2 = 4 → C = 2. Donc y = 2e³ˣ + 2.',
            latex: 'y = 2e^{3x} + 2',
          },
        ],
        keyPoints: [
          'Solution particulière : chercher y constant tel que ay + b = 0',
          'Solution générale = solution homogène + solution particulière',
        ],
      },
      {
        title: 'Équations du 2ème ordre',
        content: 'Les équations du type y\'\' + py\' + qy = 0 se résolvent via l\'équation caractéristique.',
        formulas: [
          { label: 'Équation caractéristique', latex: "r^2 + pr + q = 0" },
          { label: '\\Delta > 0 (deux racines réelles r₁, r₂)', latex: "y = C_1 e^{r_1 x} + C_2 e^{r_2 x}" },
          { label: '\\Delta = 0 (racine double r₀)', latex: "y = (C_1 + C_2 x)e^{r_0 x}" },
          { label: '\\Delta < 0 (racines complexes α ± βi)', latex: "y = e^{\\alpha x}(C_1 \\cos(\\beta x) + C_2 \\sin(\\beta x))" },
        ],
        keyPoints: [
          'Toujours commencer par calculer le discriminant Δ = p² − 4q',
          'Les deux conditions initiales y(0) et y\'(0) déterminent C₁ et C₂',
          'Cas harmonique pur : y\'\' + ω²y = 0 → y = A cos(ωx) + B sin(ωx)',
        ],
      },
    ],
  },
  {
    slug: 'probabilites-statistiques',
    title: 'Probabilités & Statistiques',
    chapter: 'Probabilités',
    difficulty: 'moyen',
    description: 'Probabilités conditionnelles, loi binomiale, loi normale et espérance.',
    duration: 15,
    tags: ['probabilités', 'binomiale', 'normale', 'espérance', 'variance', 'Bayes'],
    sections: [
      {
        title: 'Probabilités conditionnelles et indépendance',
        content: 'La probabilité conditionnelle mesure la probabilité d\'un événement sachant qu\'un autre est réalisé.',
        formulas: [
          { label: 'Probabilité conditionnelle', latex: 'P(B|A) = \\frac{P(A \\cap B)}{P(A)}' },
          { label: 'Union', latex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)' },
          { label: 'Probabilité totale', latex: 'P(B) = P(B|A)P(A) + P(B|\\bar{A})P(\\bar{A})' },
          { label: 'Formule de Bayes', latex: 'P(A|B) = \\frac{P(B|A) \\cdot P(A)}{P(B)}' },
          { label: 'Indépendance', latex: 'A \\perp B \\Leftrightarrow P(A \\cap B) = P(A) \\cdot P(B)' },
        ],
        keyPoints: [
          'P(A|B) ≠ P(B|A) en général — attention à l\'inversion',
          'Pour la probabilité totale, la partition de l\'univers est souvent {A, Ā}',
          'Bayes inverse la conditionnelle : de P(B|A) vers P(A|B)',
        ],
      },
      {
        title: 'Variable aléatoire et espérance',
        content: 'Une variable aléatoire associe à chaque issue un nombre réel. L\'espérance est la valeur moyenne à long terme.',
        formulas: [
          { label: 'Espérance', latex: 'E(X) = \\sum_i x_i P(X = x_i)' },
          { label: 'Variance', latex: 'V(X) = E(X^2) - [E(X)]^2' },
          { label: 'Écart-type', latex: '\\sigma(X) = \\sqrt{V(X)}' },
          { label: 'Linéarité', latex: 'E(aX + b) = aE(X) + b' },
        ],
        keyPoints: [
          'L\'espérance est linéaire : E(aX + b) = aE(X) + b',
          'La variance n\'est pas linéaire : V(aX + b) = a²V(X)',
        ],
      },
      {
        title: 'Loi binomiale',
        content: 'La loi binomiale modélise le nombre de succès dans n épreuves de Bernoulli indépendantes.',
        formulas: [
          { label: 'Probabilité', latex: 'P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}' },
          { label: 'Espérance', latex: 'E(X) = np' },
          { label: 'Variance', latex: 'V(X) = np(1-p)' },
          { label: 'Coefficient binomial', latex: '\\binom{n}{k} = \\frac{n!}{k!(n-k)!}' },
        ],
        examples: [
          {
            title: 'Application',
            statement: 'X ~ B(10, 0.3). Calculer E(X) et V(X).',
            solution: 'E(X) = 10 × 0.3 = 3 et V(X) = 10 × 0.3 × 0.7 = 2.1',
            latex: 'E(X) = 3, \\quad V(X) = 2{,}1',
          },
        ],
        keyPoints: [
          'Condition : n épreuves identiques, indépendantes, même probabilité p',
          'X ~ B(n, p) : n épreuves, p probabilité de succès',
        ],
      },
      {
        title: 'Loi normale',
        content: 'La loi normale N(μ, σ) est la loi en cloche fondamentale en statistiques.',
        formulas: [
          { label: 'Standardisation', latex: 'X \\sim \\mathcal{N}(\\mu, \\sigma) \\Rightarrow Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0,1)' },
          { label: 'Intervalle de fluctuation (95%)', latex: "P\\left(\\mu - 1{,}96\\sigma \\leq X \\leq \\mu + 1{,}96\\sigma\\right) \\approx 0{,}95" },
          { label: 'Règle empirique', latex: 'P(|Z| \\leq 1) \\approx 0{,}68 \\quad P(|Z| \\leq 2) \\approx 0{,}95 \\quad P(|Z| \\leq 3) \\approx 0{,}997' },
        ],
        keyPoints: [
          'Standardiser X pour se ramener à N(0,1) et utiliser la table',
          'La loi normale approxime la binomiale quand n est grand (n ≥ 30, np ≥ 5)',
        ],
      },
    ],
  },
  {
    slug: 'nombres-complexes',
    title: 'Nombres complexes',
    chapter: 'Complexes',
    difficulty: 'difficile',
    description: 'Formes algébrique, trigonométrique et exponentielle. Module, argument, racines n-ièmes.',
    duration: 14,
    tags: ['complexes', 'module', 'argument', 'forme exponentielle', 'racines'],
    sections: [
      {
        title: 'Forme algébrique',
        content: 'Un nombre complexe z = a + bi est déterminé par sa partie réelle a et sa partie imaginaire b.',
        formulas: [
          { label: 'Définition', latex: 'i^2 = -1' },
          { label: 'Module', latex: '|z| = \\sqrt{a^2 + b^2}' },
          { label: 'Conjugué', latex: '\\bar{z} = a - bi' },
          { label: 'Inverse', latex: 'z^{-1} = \\frac{\\bar{z}}{|z|^2}' },
          { label: 'Propriétés module', latex: '|z_1 z_2| = |z_1||z_2| \\qquad \\left|\\frac{z_1}{z_2}\\right| = \\frac{|z_1|}{|z_2|}' },
        ],
        examples: [
          {
            title: 'Module d\'un complexe',
            statement: 'Calculer |3 + 4i|',
            solution: '|3 + 4i| = √(9 + 16) = √25 = 5',
            latex: '|3 + 4i| = \\sqrt{9 + 16} = 5',
          },
          {
            title: 'Produit de complexes',
            statement: 'Calculer (2 + 3i)(1 − i)',
            solution: '= 2 − 2i + 3i − 3i² = 2 + i + 3 = 5 + i',
            latex: '(2+3i)(1-i) = 5 + i',
          },
        ],
        keyPoints: [
          'i² = −1 est la règle fondamentale',
          'Pour diviser : multiplier par le conjugué du dénominateur',
          '|z|² = z·z̄ est souvent utile',
        ],
      },
      {
        title: 'Forme trigonométrique et exponentielle',
        content: 'On peut écrire z = r(cos θ + i sin θ) = re^(iθ), où r = |z| et θ = arg(z).',
        formulas: [
          { label: 'Forme trigonométrique', latex: 'z = r(\\cos\\theta + i\\sin\\theta)' },
          { label: 'Forme exponentielle (Euler)', latex: 'z = re^{i\\theta}' },
          { label: 'Formule d\'Euler', latex: 'e^{i\\theta} = \\cos\\theta + i\\sin\\theta' },
          { label: 'Formule de Moivre', latex: '(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)' },
          { label: 'Multiplication', latex: 'z_1 z_2 = r_1 r_2 e^{i(\\theta_1 + \\theta_2)}' },
        ],
        examples: [
          {
            title: 'Passage en forme exponentielle',
            statement: 'Écrire z = 1 + i en forme exponentielle',
            solution: 'r = √2, θ = π/4. Donc z = √2 · e^(iπ/4)',
            latex: 'z = \\sqrt{2}\\, e^{i\\pi/4}',
          },
        ],
        keyPoints: [
          'arg(z₁z₂) = arg(z₁) + arg(z₂) (modulo 2π)',
          'Pour calculer zⁿ facilement : utiliser la forme exponentielle',
          'Formule de Moivre → formules de cos(nθ) et sin(nθ)',
        ],
      },
      {
        title: 'Racines n-ièmes',
        content: 'L\'équation zⁿ = a admet exactement n solutions complexes.',
        formulas: [
          { label: 'Racines de zⁿ = re^{iθ}', latex: 'z_k = r^{1/n} e^{i(\\theta + 2k\\pi)/n} \\quad k = 0, 1, \\ldots, n-1' },
          { label: 'Racines de l\'unité', latex: '\\omega_k = e^{2ik\\pi/n} \\quad k = 0, \\ldots, n-1' },
        ],
        examples: [
          {
            title: 'Racines carrées',
            statement: 'Résoudre z² = −4',
            solution: '−4 = 4e^(iπ). Racines : 2e^(iπ/2) = 2i et 2e^(i3π/2) = −2i',
            latex: 'z = \\pm 2i',
          },
        ],
        keyPoints: [
          'Il y a toujours exactement n racines n-ièmes régulièrement espacées sur un cercle',
          'Les racines sont espacées d\'un angle de 2π/n',
        ],
      },
    ],
  },
  {
    slug: 'geometrie-espace',
    title: 'Géométrie dans l\'espace',
    chapter: 'Géométrie',
    difficulty: 'moyen',
    description: 'Vecteurs, droites et plans dans l\'espace, distances, produit scalaire et vectoriel.',
    duration: 14,
    tags: ['espace', 'vecteurs', 'plans', 'droites', 'distance', 'produit scalaire'],
    sections: [
      {
        title: 'Produit scalaire dans l\'espace',
        content: 'Le produit scalaire de deux vecteurs est un outil fondamental pour les angles et les distances.',
        formulas: [
          { label: 'Définition algébrique', latex: '\\vec{u} \\cdot \\vec{v} = x_u x_v + y_u y_v + z_u z_v' },
          { label: 'Définition géométrique', latex: '\\vec{u} \\cdot \\vec{v} = |\\vec{u}||\\vec{v}|\\cos\\theta' },
          { label: 'Norme', latex: '|\\vec{u}| = \\sqrt{x^2 + y^2 + z^2}' },
          { label: 'Perpendicularité', latex: '\\vec{u} \\perp \\vec{v} \\Leftrightarrow \\vec{u} \\cdot \\vec{v} = 0' },
        ],
        keyPoints: [
          'Le produit scalaire est commutatif : u·v = v·u',
          'u·u = |u|² ≥ 0',
          'Pour prouver une perpendicularité : montrer que le produit scalaire est nul',
        ],
      },
      {
        title: 'Plans et droites dans l\'espace',
        content: 'Un plan est caractérisé par un point et un vecteur normal. Une droite par un point et un vecteur directeur.',
        formulas: [
          { label: 'Équation cartésienne d\'un plan', latex: 'ax + by + cz + d = 0 \\quad \\text{(vecteur normal: } \\vec{n} = (a,b,c)\\text{)}' },
          { label: 'Équation paramétrique de droite', latex: '\\begin{cases} x = x_0 + t \\cdot l \\\\ y = y_0 + t \\cdot m \\\\ z = z_0 + t \\cdot n \\end{cases}' },
          { label: 'Distance point-plan', latex: 'd(M, \\pi) = \\frac{|ax_M + by_M + cz_M + d|}{\\sqrt{a^2 + b^2 + c^2}}' },
        ],
        examples: [
          {
            title: 'Distance d\'un point à un plan',
            statement: 'Distance du point M(1, 2, 3) au plan x + 2y − 2z + 1 = 0',
            solution: 'd = |1 + 4 − 6 + 1| / √(1 + 4 + 4) = |0| / 3 = 0 (M est dans le plan)',
            latex: 'd = \\frac{|1 + 4 - 6 + 1|}{\\sqrt{1+4+4}} = 0',
          },
        ],
        keyPoints: [
          'Deux plans sont parallèles si leurs vecteurs normaux sont colinéaires',
          'Une droite est perpendiculaire à un plan si son vecteur directeur est colinéaire au vecteur normal du plan',
          'Pour trouver l\'intersection de deux plans : résoudre le système des deux équations',
        ],
      },
    ],
  },
  {
    slug: 'logarithme-exponentielle',
    title: 'Logarithme & Exponentielle',
    chapter: 'Ln & exp',
    difficulty: 'facile',
    description: 'Propriétés algébriques et analytiques des fonctions ln et exp.',
    duration: 10,
    tags: ['logarithme', 'exponentielle', 'ln', 'exp', 'propriétés'],
    sections: [
      {
        title: 'Propriétés de ln',
        content: 'Le logarithme naturel (ou néperien) est la fonction réciproque de l\'exponentielle.',
        formulas: [
          { label: 'Domaine et image', latex: '\\ln : ]0, +\\infty[ \\to \\mathbb{R}' },
          { label: 'Produit', latex: '\\ln(ab) = \\ln a + \\ln b' },
          { label: 'Quotient', latex: '\\ln\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b' },
          { label: 'Puissance', latex: '\\ln(a^n) = n\\ln a' },
          { label: 'Valeurs remarquables', latex: '\\ln 1 = 0 \\qquad \\ln e = 1' },
          { label: 'Dérivée', latex: '(\\ln x)\' = \\frac{1}{x}' },
          { label: 'Limite en 0⁺', latex: '\\lim_{x \\to 0^+} x\\ln x = 0' },
        ],
        keyPoints: [
          'ln est strictement croissante : ln a < ln b ⟺ a < b',
          'ln x = 0 ⟺ x = 1 et ln x = 1 ⟺ x = e',
          'Croissances comparées : ln(x)/xⁿ → 0 quand x → +∞',
        ],
      },
      {
        title: 'Propriétés de exp',
        content: 'La fonction exponentielle est l\'unique fonction dérivable égale à sa propre dérivée, valant 1 en 0.',
        formulas: [
          { label: 'Domaine et image', latex: '\\exp : \\mathbb{R} \\to ]0, +\\infty[' },
          { label: 'Règle de somme', latex: 'e^{a+b} = e^a \\cdot e^b' },
          { label: 'Puissance', latex: '(e^a)^n = e^{na}' },
          { label: 'Réciproque', latex: 'e^{\\ln x} = x \\quad (x > 0) \\qquad \\ln(e^x) = x' },
          { label: 'Dérivée', latex: '(e^u)\' = u\'e^u' },
        ],
        keyPoints: [
          'exp est strictement croissante et toujours positive',
          'eˣ > 0 pour tout x ∈ ℝ',
          'Pour résoudre eˣ = k (k > 0) : x = ln k',
        ],
      },
    ],
  },
];

export function getFicheBySlug(slug: string): Fiche | undefined {
  return fiches.find((f) => f.slug === slug);
}

export const chapters = Array.from(new Set(fiches.map((f) => f.chapter)));
