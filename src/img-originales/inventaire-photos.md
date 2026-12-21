# Inventaire photographique — Vibe du Sud V2 « Riviera »

Document de production des photographies, à générer avec ChatGPT. Il a été créé automatiquement à partir de `src/donnees/produits.json` le 21/12/2026 : les noms, coloris, matières et descriptions des prompts sont exactement ceux du site.

**Aucune image n’a été générée et aucune dépense n’a été engagée.**

## Sommaire

1. [Direction photographique](#direction-photographique)
2. [Méthode pour garder un vêtement identique d’une vue à l’autre](#méthode)
3. [Photographies actuelles](#photographies-actuelles)
4. [Lot 1 — Hero, campagne, catégories, lookbook, histoire](#lot-1)
5. [Lot 2 — Produits signatures et nouveautés](#lot-2)
6. [Lot 3 — Les 29 autres fiches produits](#lot-3)
7. [Livraison des fichiers](#livraison)

## Récapitulatif

| Lot | Contenu | Images | Priorité |
|---|---|---|---|
| 1 | Hero ordinateur et mobile, campagne, 7 catégories, lookbook (3 univers), notre histoire | 25 | P1 : 9 · P2 : 16 |
| 2 | 14 produits (8 nouveautés + 6 incontournables), 4 vues chacun | 56 | P1 : vue principale · P2 : autres vues |
| 3 | 29 autres produits, 4 vues chacun | 116 | P2 : vue principale · P3 : autres vues |
| **Total** | | **197** | |

Les 14 produits du lot 2 et les 29 du lot 3 couvrent les 43 fiches : chacune aura 4 photos (vue principale + 3 vues complémentaires).

**Priorités** : **P1** = nécessaire pour présenter la nouvelle page d’accueil ; **P2** = nécessaire avant la généralisation de la refonte ; **P3** = complète les galeries produits (le site fonctionne sans, avec moins de vues).

## Direction photographique

Inspirée des trois références fournies (falaise dorée et robe de lin blanc, studio sable, promenade de village à l’heure dorée), sans les copier.

- **Photos produits (studio)** : Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau.
- **Campagne, catégories, lookbook (extérieur)** : Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle.
- **Décors** : calanques et roche calcaire blanche, grès doré, villages de pierre blonde, marchés provençaux, terrasses, vignes et oliviers. Jamais de décor urbain moderne.
- **Palette** : ivoire, sable, lin naturel, bleu calanque, terracotta, vert olivier ; les couleurs des vêtements restent exactes.
- **Modèles récurrents** (personnages fictifs, toujours la même modèle pour toutes les vues d’un même produit) :
  - Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération.
  - Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant.
  - Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles.
  - Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme.
- **Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.**

## Méthode

Le risque principal est d’obtenir des « vues » qui ne montrent pas exactement le même vêtement. Pour l’éviter :

1. **Une conversation ChatGPT par produit.** Ne mélangez jamais deux produits dans la même conversation.
2. **Joignez l’image de référence** avant le premier prompt : la photo actuelle du produit, `src/img-originales/portrait/<produit>.webp` (par exemple `robe-calanque.webp`). C’est elle qui définit le vêtement : couleur, motif, coupe.
3. Générez d’abord la **vue 1 (principale)**. Comparez-la à la référence : coloris, motif et échelle du motif, longueur, bretelles, col, boutons, poches. Si un seul détail diffère, regénérez.
4. Pour les vues 2, 3 et 4, restez dans **la même conversation** et ajoutez au début du prompt : « Utilise l’image 1 validée comme référence exacte du vêtement et de la modèle. »
5. Refaites la même vérification sur chaque vue. **Une vue douteuse doit être écartée, pas publiée** : il vaut mieux 3 vues justes que 4 dont une contradictoire.
6. Pour le lot 1 (scènes portant plusieurs pièces), joignez **toutes** les images de référence citées dans le prompt. Idéalement, faites d’abord les vues principales des produits concernés (lot 2), puis utilisez-les comme références.

## Photographies actuelles

| Fichier (sans suffixe de largeur) | Résolution source | Emplacement et usage | Décision |
|---|---|---|---|
| `amies-terrasse-village-provence` | 1376 × 768 | / | À remplacer : campagne-terrasse-village |
| `atelier-couture-marseille` | 1376 × 768 | /a-propos/ | À remplacer : histoire-atelier-marseille |
| `blouse-arles` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `blouse-arles-1-face` (lot 3) ; conservée comme image de référence |
| `blouse-mistral` | 896 × 1200 | Fiche produit, cartes (8 pages) | À remplacer par `blouse-mistral-1-face` (lot 2) ; conservée comme image de référence |
| `cabas-cours-mirabeau` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `cabas-cours-mirabeau-1-face` (lot 3) ; conservée comme image de référence |
| `cabas-vieux-port` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `cabas-vieux-port-1-face` (lot 3) ; conservée comme image de référence |
| `capeline-soleil` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `capeline-soleil-1-face` (lot 3) ; conservée comme image de référence |
| `caraco-menton` | 896 × 1200 | Fiche produit, cartes (8 pages) | À remplacer par `caraco-menton-1-face` (lot 2) ; conservée comme image de référence |
| `chapeau-saintes-maries` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `chapeau-saintes-maries-1-face` (lot 3) ; conservée comme image de référence |
| `chemise-camargue` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `chemise-camargue-1-face` (lot 2) ; conservée comme image de référence |
| `chemise-uzes` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `chemise-uzes-1-face` (lot 3) ; conservée comme image de référence |
| `creoles-lunettes-foulard-soleil` | 896 × 1200 | / | À remplacer : categorie-accessoires |
| `creoles-soleil` | 896 × 1200 | Fiche produit, cartes (8 pages) | À remplacer par `creoles-soleil-1-face` (lot 2) ; conservée comme image de référence |
| `debardeur-olivette` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `debardeur-olivette-1-face` (lot 3) ; conservée comme image de référence |
| `femme-robe-lin-calanque-marseille` | 1376 × 768 | / | À remplacer : hero-calanque-desktop + hero-calanque-mobile |
| `foulard-calisson` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `foulard-calisson-1-face` (lot 3) ; conservée comme image de référence |
| `foulard-cigalon` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `foulard-cigalon-1-face` (lot 3) ; conservée comme image de référence |
| `jupe-bandol` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `jupe-bandol-1-face` (lot 3) ; conservée comme image de référence |
| `jupe-biot` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `jupe-biot-1-face` (lot 3) ; conservée comme image de référence |
| `jupe-esterel` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `jupe-esterel-1-face` (lot 3) ; conservée comme image de référence |
| `jupe-luberon` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `jupe-luberon-1-face` (lot 3) ; conservée comme image de référence |
| `lunettes-cote-d-azur` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `lunettes-cote-d-azur-1-face` (lot 3) ; conservée comme image de référence |
| `maillot-agay` | 896 × 1200 | Fiche produit, cartes (5 pages) | À remplacer par `maillot-agay-1-face` (lot 3) ; conservée comme image de référence |
| `maillot-pampelonne` | 896 × 1200 | Fiche produit, cartes (7 pages) | À remplacer par `maillot-pampelonne-1-face` (lot 2) ; conservée comme image de référence |
| `maillot-raye-crique-mediterranee` | 896 × 1200 | / | À remplacer : campagne-crique-maillot |
| `maillot-sanary` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `maillot-sanary-1-face` (lot 2) ; conservée comme image de référence |
| `mariniere-cigale` | 896 × 1200 | Fiche produit, cartes (7 pages) | À remplacer par `mariniere-cigale-1-face` (lot 3) ; conservée comme image de référence |
| `panier-marche-d-aix` | 896 × 1200 | Fiche produit, cartes (7 pages) | À remplacer par `panier-marche-d-aix-1-face` (lot 2) ; conservée comme image de référence |
| `panier-moustiers` | 896 × 1200 | Fiche produit, cartes (8 pages) | À remplacer par `panier-moustiers-1-face` (lot 2) ; conservée comme image de référence |
| `panier-raphia-place-du-village` | 896 × 1200 | / | À remplacer : campagne-panier-muret |
| `pantalon-aigues-mortes` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `pantalon-aigues-mortes-1-face` (lot 3) ; conservée comme image de référence |
| `pantalon-lourmarin` | 896 × 1200 | Fiche produit, cartes (7 pages) | À remplacer par `pantalon-lourmarin-1-face` (lot 2) ; conservée comme image de référence |
| `pantalon-sirocco` | 896 × 1200 | Fiche produit, cartes (8 pages) | À remplacer par `pantalon-sirocco-1-face` (lot 2) ; conservée comme image de référence |
| `pantalon-tramontane` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `pantalon-tramontane-1-face` (lot 3) ; conservée comme image de référence |
| `pochette-croisette` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `pochette-croisette-1-face` (lot 3) ; conservée comme image de référence |
| `pochette-riviera` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `pochette-riviera-1-face` (lot 3) ; conservée comme image de référence |
| `robe-calanque` | 896 × 1200 | Fiche produit, cartes (8 pages) | À remplacer par `robe-calanque-1-face` (lot 2) ; conservée comme image de référence |
| `robe-cassis` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `robe-cassis-1-face` (lot 3) ; conservée comme image de référence |
| `robe-collioure` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `robe-collioure-1-face` (lot 3) ; conservée comme image de référence |
| `robe-garrigue` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `robe-garrigue-1-face` (lot 3) ; conservée comme image de référence |
| `robe-lavandin` | 896 × 1200 | Fiche produit, cartes (8 pages) | À remplacer par `robe-lavandin-1-face` (lot 2) ; conservée comme image de référence |
| `robe-lin-champ-de-lavande` | 896 × 1200 | / | À remplacer : categorie-robes (tuile Robes de l’accueil) |
| `robe-mimosa` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `robe-mimosa-1-face` (lot 3) ; conservée comme image de référence |
| `robe-porquerolles` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `robe-porquerolles-1-face` (lot 3) ; conservée comme image de référence |
| `robe-ramatuelle` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `robe-ramatuelle-1-face` (lot 2) ; conservée comme image de référence |
| `robe-sainte-victoire` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `robe-sainte-victoire-1-face` (lot 2) ; conservée comme image de référence |
| `sandales-camargue` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `sandales-camargue-1-face` (lot 3) ; conservée comme image de référence |
| `short-cap-ferrat` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `short-cap-ferrat-1-face` (lot 3) ; conservée comme image de référence |
| `short-saint-tropez` | 896 × 1200 | Fiche produit, cartes (7 pages) | À remplacer par `short-saint-tropez-1-face` (lot 3) ; conservée comme image de référence |
| `top-gordes` | 896 × 1200 | Fiche produit, cartes (6 pages) | À remplacer par `top-gordes-1-face` (lot 3) ; conservée comme image de référence |
| `vibe-du-sud-mode-femme-marseille` | 1200 × 630 | Image de partage (Open Graph) de 15 pages | À remplacer : recadrage 1200 × 630 de hero-calanque-desktop (fait par script) |

**Vidéo** : `public/assets/video/femme-robe-lin-calanque-720.mp4` (388 Ko) et `-1280.mp4` (1,1 Mo), premier écran de l’accueil. **À supprimer** : elle porte le filigrane « KlingAI ». Elle est remplacée par les images fixes `hero-calanque-desktop` et `hero-calanque-mobile` (pas de nouvelle vidéo prévue).

**Archives** : `src/img-originales/archives/visuel-hero-v1.webp` et `visuel-hero-v2-maillot.webp` ne sont utilisées nulle part. À supprimer après votre accord.

## Lot 1

Hero, campagne, catégories, lookbook et notre histoire. Format de sortie ChatGPT indiqué dans « Résolution à fournir ».

### 1. `hero-calanque-desktop` — P1

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Hero | Premier écran de l’accueil sur ordinateur et tablette | Paysage 3:2 | 1536 × 1024 | Recadrage 16:9 (1536 × 864) ; WebP 960 et 1536 px | `robe-calanque.webp` |

Fichier attendu : `src/img-originales/campagne/hero-calanque-desktop.png`

```text
Photographie de campagne de mode, format paysage. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération, pieds nus, porte « Robe Calanque » — Une robe longue à fines bretelles, fluide du matin au soir, avec un dos légèrement décolleté. Coloris : Bleu calanque. Matière : 100 % lin lavé. Elle se tient debout sur les rochers calcaires blancs d’une calanque près de Marseille, de trois-quarts dos, regardant la mer turquoise, le vent soulevant légèrement le bas de la robe. Composition : la femme occupe le tiers droit de l’image ; les deux tiers gauches sont calmes (mer et falaise) pour accueillir un titre. Lumière de fin d’après-midi, ombres longues. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« robe-calanque ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 2. `hero-calanque-mobile` — P1

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Hero | Premier écran de l’accueil sur mobile (image fixe, pas de vidéo) | Portrait 2:3 | 1024 × 1536 | WebP 480, 768 et 1024 px | `robe-calanque.webp` |

Fichier attendu : `src/img-originales/campagne/hero-calanque-mobile.png`

```text
Même séance que l’image hero paysage, cadrage vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération, même robe : « Robe Calanque » — Une robe longue à fines bretelles, fluide du matin au soir, avec un dos légèrement décolleté. Coloris : Bleu calanque. Matière : 100 % lin lavé. Plein pied, de trois-quarts, sur les rochers de la calanque. Composition : la femme dans les deux tiers supérieurs, le tiers inférieur calme et légèrement plus sombre (roche et eau) pour accueillir le titre et deux boutons. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« robe-calanque ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 3. `campagne-terrasse-village` — P1

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Campagne | Accueil, section « Campagne éditoriale » (grande image) | Paysage 3:2 | 1536 × 1024 | WebP 960 et 1536 px | `robe-ramatuelle.webp`, `chemise-camargue.webp` |

Fichier attendu : `src/img-originales/campagne/campagne-terrasse-village.png`

```text
Photographie de campagne, format paysage. Deux amies attablées en terrasse dans un village provençal en pierre au coucher du soleil, verres de rosé et carafe d’eau sur une table en métal. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte « Robe Ramatuelle » — Fleurs jaunes sur fond corail, pour les dîners en terrasse quand le soleil descend. Coloris : Corail fleuri. Matière : Viscose écoresponsable. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte « Chemise Camargue » — Chemise ample à rayures bleu ciel, à nouer à la taille ou porter ouverte sur un maillot. Coloris : Rayé ciel. Matière : Popeline de coton. avec un pantalon blanc cassé uni. Rires naturels, lumière dorée rasante. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« robe-ramatuelle », « chemise-camargue ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 4. `campagne-panier-muret` — P1

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Campagne | Accueil, section « Campagne éditoriale » (image secondaire) | Portrait 2:3 | 1024 × 1536 | WebP 480 et 1024 px | `panier-marche-d-aix.webp`, `foulard-cigalon.webp` |

Fichier attendu : `src/img-originales/campagne/campagne-panier-muret.png`

```text
Nature morte de campagne, format vertical. « Panier Marché d’Aix » — Le panier rond pour le marché du samedi, anses en cuir et grand volume. Coloris : Raphia naturel. Matière : Raphia tressé main. posé sur un muret en pierre sèche, rempli de citrons et d’un bouquet de lavande, avec « Foulard Cigalon » — À nouer dans les cheveux, autour du cou ou sur l’anse d’un panier. Coloris : Ciel fleuri. Matière : Soie et coton. noué sur l’anse. Ombre de feuillage d’olivier sur la pierre, plein soleil. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« panier-marche-d-aix », « foulard-cigalon ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 5. `campagne-crique-maillot` — P1

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Campagne | Accueil, section « Campagne éditoriale » (image secondaire) | Portrait 2:3 | 1024 × 1536 | WebP 480 et 1024 px | `maillot-sanary.webp`, `chapeau-saintes-maries.webp` |

Fichier attendu : `src/img-originales/campagne/campagne-crique-maillot.png`

```text
Photographie de campagne, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte « Maillot Sanary » — Maillot une pièce rayé, dos échancré et bretelles fines réglables. Coloris : Rayé marine. Matière : Polyamide recyclé. et « Chapeau Saintes-Maries » — Bord moyen et ruban marine, le chapeau qui tient même quand ça souffle. Coloris : Paille claire et ruban marine. Matière : Paille naturelle. Assise sur un rocher lisse au bord d’une crique, jambes vers l’eau, regard hors champ. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« maillot-sanary », « chapeau-saintes-maries ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 6. `categorie-robes` — P1

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Catégorie | Tuile « Robes » de l’accueil et en-tête de la catégorie | Portrait 2:3 | 1024 × 1536 | Recadrage 4:5 ; WebP 480 et 1024 px | `robe-sainte-victoire.webp` |

Fichier attendu : `src/img-originales/campagne/categorie-robes.png`

```text
Photographie de campagne, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte « Robe Sainte-Victoire » — Notre robe longue la plus habillée, en écru, pour les mariages au milieu des vignes. Coloris : Écru. Matière : Lin et coton brodés. Décor : au bout d’une allée de vignes en fin de journée, mas en pierre au loin. La pièce est le sujet principal, entièrement lisible. Laisser de l’air dans le tiers supérieur. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« robe-sainte-victoire ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 7. `categorie-maillots-de-bain` — P1

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Catégorie | Tuile « Maillots de bain » de l’accueil et en-tête de la catégorie | Portrait 2:3 | 1024 × 1536 | Recadrage 4:5 ; WebP 480 et 1024 px | `maillot-agay.webp` |

Fichier attendu : `src/img-originales/campagne/categorie-maillots-de-bain.png`

```text
Photographie de campagne, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte « Maillot Agay » — Un rouge franc qu’on repère de loin sur la plage, coupe simple et gainante. Coloris : Rouge tomate. Matière : Polyamide recyclé. Décor : au bord d’un plongeoir en pierre d’une crique, eau turquoise. La pièce est le sujet principal, entièrement lisible. Laisser de l’air dans le tiers supérieur. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« maillot-agay ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 8. `categorie-sacs` — P1

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Catégorie | Tuile « Sacs » de l’accueil et en-tête de la catégorie | Portrait 2:3 | 1024 × 1536 | Recadrage 4:5 ; WebP 480 et 1024 px | `panier-moustiers.webp` |

Fichier attendu : `src/img-originales/campagne/categorie-sacs.png`

```text
Photographie de campagne, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération avec « Panier Moustiers » — Le panier rond, tressé de fils jaunes, avec pompons sur les côtés. Coloris : Raphia et mimosa. Matière : Raphia tressé main. Tenue simple en lin blanc cassé. Décor : sur une place de village ensoleillée, fontaine en pierre, platanes. La pièce est le sujet principal, entièrement lisible. Laisser de l’air dans le tiers supérieur. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« panier-moustiers ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 9. `categorie-accessoires` — P1

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Catégorie | Tuile « Accessoires » de l’accueil et en-tête de la catégorie | Portrait 2:3 | 1024 × 1536 | Recadrage 4:5 ; WebP 480 et 1024 px | `capeline-soleil.webp` |

Fichier attendu : `src/img-originales/campagne/categorie-accessoires.png`

```text
Photographie de campagne, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme avec « Capeline Soleil » — Une capeline à large bord qui protège vraiment du soleil de midi. Coloris : Paille et ruban rose. Matière : Paille naturelle. Tenue simple en lin blanc cassé. Décor : terrasse en pierre au-dessus de la mer, cadrage buste, la capeline et le visage nets. La pièce est le sujet principal, entièrement lisible. Laisser de l’air dans le tiers supérieur. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« capeline-soleil ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 10. `categorie-hauts` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Catégorie | Tuile « Hauts » de l’accueil et en-tête de la catégorie | Portrait 2:3 | 1024 × 1536 | Recadrage 4:5 ; WebP 480 et 1024 px | `blouse-mistral.webp` |

Fichier attendu : `src/img-originales/campagne/categorie-hauts.png`

```text
Photographie de campagne, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte « Blouse Mistral » — Une blouse légère aux manches courtes bouffantes, presque transparente au soleil. Coloris : Blanc chaux. Matière : Voile de coton. Décor : marché provençal du matin, étals de fruits flous. La pièce est le sujet principal, entièrement lisible. Laisser de l’air dans le tiers supérieur. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« blouse-mistral ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 11. `categorie-jupes-et-shorts` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Catégorie | Tuile « Jupes & shorts » de l’accueil et en-tête de la catégorie | Portrait 2:3 | 1024 × 1536 | Recadrage 4:5 ; WebP 480 et 1024 px | `jupe-esterel.webp` |

Fichier attendu : `src/img-originales/campagne/categorie-jupes-et-shorts.png`

```text
Photographie de campagne, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte « Jupe Estérel » — Jupe mi-longue évasée, couleur des roches rouges au bord de l’eau. Coloris : Corail. Matière : Lin et viscose. Décor : sentier côtier, roches rouges de l’Estérel. La pièce est le sujet principal, entièrement lisible. Laisser de l’air dans le tiers supérieur. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« jupe-esterel ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 12. `categorie-pantalons` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Catégorie | Tuile « Pantalons » de l’accueil et en-tête de la catégorie | Portrait 2:3 | 1024 × 1536 | Recadrage 4:5 ; WebP 480 et 1024 px | `pantalon-lourmarin.webp` |

Fichier attendu : `src/img-originales/campagne/categorie-pantalons.png`

```text
Photographie de campagne, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte « Pantalon Lourmarin » — Pantalon large en lin écru, taille haute et jambe qui flotte au vent. Coloris : Écru. Matière : 100 % lin lavé. Décor : champ d’herbes sèches devant un mas, lumière dorée. La pièce est le sujet principal, entièrement lisible. Laisser de l’air dans le tiers supérieur. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« pantalon-lourmarin ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 13. `lookbook-marche-ouverture` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Lookbook · Matin au marché | Page « Un été dans le Sud », univers « Matin au marché » | Paysage 3:2 | 1536 × 1024 | WebP 960 et 1536 px | `blouse-arles.webp`, `jupe-bandol.webp`, `panier-marche-d-aix.webp` |

Fichier attendu : `src/img-originales/campagne/lookbook-marche-ouverture.png`

```text
Photographie de lookbook de mode, format paysage. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte « Blouse Arles » — Un imprimé inspiré des indiennes provençales, sur une blouse ample. Coloris : Écru fleuri rouge. Matière : Viscose écoresponsable. « Jupe Bandol » — Un vichy jaune pâle sur une jupe trapèze qui va avec tous les hauts blancs. Coloris : Vichy jaune. Matière : 100 % coton. et tient « Panier Marché d’Aix » — Le panier rond pour le marché du samedi, anses en cuir et grand volume. Coloris : Raphia naturel. Matière : Raphia tressé main. Elle choisit des pêches sur un étal d’un marché provençal du matin, auvents en toile écrue, lumière douce. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« blouse-arles », « jupe-bandol », « panier-marche-d-aix ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 14. `lookbook-marche-portrait` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Lookbook · Matin au marché | Page « Un été dans le Sud », univers « Matin au marché » | Portrait 2:3 | 1024 × 1536 | WebP 480 et 1024 px | `chemise-uzes.webp`, `pantalon-sirocco.webp`, `cabas-vieux-port.webp` |

Fichier attendu : `src/img-originales/campagne/lookbook-marche-portrait.png`

```text
Photographie de lookbook de mode, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte « Chemise Uzès » — La chemise en lin couleur sable, à manches longues qu’on retrousse. Coloris : Sable. Matière : 100 % lin lavé. « Pantalon Sirocco » — Rayures sable et blanc sur un pantalon de plage à cordon. Coloris : Rayé sable. Matière : Popeline de coton. et « Cabas Vieux-Port » — Grand cabas en toile rayée, qui avale serviette, livre et crème solaire. Coloris : Écru rayé marine. Matière : Toile de coton épaisse. à l’épaule ; elle marche dans une ruelle du marché, plein pied. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« chemise-uzes », « pantalon-sirocco », « cabas-vieux-port ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 15. `lookbook-marche-detail` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Lookbook · Matin au marché | Page « Un été dans le Sud », univers « Matin au marché » | Portrait 2:3 | 1024 × 1536 | WebP 480 et 1024 px | `panier-moustiers.webp` |

Fichier attendu : `src/img-originales/campagne/lookbook-marche-detail.png`

```text
Photographie de lookbook de mode, format vertical. Gros plan sur des mains qui déposent un bouquet de fleurs des champs dans « Panier Moustiers » — Le panier rond, tressé de fils jaunes, avec pompons sur les côtés. Coloris : Raphia et mimosa. Matière : Raphia tressé main. posé sur une table de marché en bois. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« panier-moustiers ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 16. `lookbook-calanques-ouverture` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Lookbook · Après-midi dans les calanques | Page « Un été dans le Sud », univers « Après-midi dans les calanques » | Paysage 3:2 | 1536 × 1024 | WebP 960 et 1536 px | `maillot-pampelonne.webp`, `chemise-camargue.webp` |

Fichier attendu : `src/img-originales/campagne/lookbook-calanques-ouverture.png`

```text
Photographie de lookbook de mode, format paysage. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte « Maillot Pampelonne » — Le vichy de la Robe Cassis, version maillot, pour l’ensemble parfait. Coloris : Vichy framboise. Matière : Polyamide recyclé. et, ouverte par-dessus, « Chemise Camargue » — Chemise ample à rayures bleu ciel, à nouer à la taille ou porter ouverte sur un maillot. Coloris : Rayé ciel. Matière : Popeline de coton. Elle marche pieds nus sur les rochers blancs d’une calanque, eau turquoise, plein soleil. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« maillot-pampelonne », « chemise-camargue ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 17. `lookbook-calanques-portrait` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Lookbook · Après-midi dans les calanques | Page « Un été dans le Sud », univers « Après-midi dans les calanques » | Portrait 2:3 | 1024 × 1536 | WebP 480 et 1024 px | `maillot-sanary.webp`, `capeline-soleil.webp` |

Fichier attendu : `src/img-originales/campagne/lookbook-calanques-portrait.png`

```text
Photographie de lookbook de mode, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte « Maillot Sanary » — Maillot une pièce rayé, dos échancré et bretelles fines réglables. Coloris : Rayé marine. Matière : Polyamide recyclé. « Capeline Soleil » — Une capeline à large bord qui protège vraiment du soleil de midi. Coloris : Paille et ruban rose. Matière : Paille naturelle. Assise sur une serviette en lin sur un rocher plat, mer en arrière-plan. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« maillot-sanary », « capeline-soleil ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 18. `lookbook-calanques-detail` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Lookbook · Après-midi dans les calanques | Page « Un été dans le Sud », univers « Après-midi dans les calanques » | Portrait 2:3 | 1024 × 1536 | WebP 480 et 1024 px | `short-saint-tropez.webp`, `top-gordes.webp`, `sandales-camargue.webp` |

Fichier attendu : `src/img-originales/campagne/lookbook-calanques-detail.png`

```text
Photographie de lookbook de mode, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte « Short Saint-Tropez » — Short taille haute en lin blanc, avec poches et ceinture froncée. Coloris : Blanc. Matière : 100 % lin lavé. « Top Gordes » — Un petit top à bretelles en vichy bleu ciel, frais et sans chichi. Coloris : Vichy ciel. Matière : 100 % coton. et « Sandales Camargue » — Sandales plates à deux brides en cuir naturel, qui se patinent avec l’été. Coloris : Cuir naturel. Matière : Cuir tanné végétal. Cadrage de la taille aux pieds sur un sentier de calanque. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« short-saint-tropez », « top-gordes », « sandales-camargue ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 19. `lookbook-terrasse-ouverture` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Lookbook · Soirée en terrasse | Page « Un été dans le Sud », univers « Soirée en terrasse » | Paysage 3:2 | 1536 × 1024 | WebP 960 et 1536 px | `robe-lavandin.webp`, `robe-ramatuelle.webp` |

Fichier attendu : `src/img-originales/campagne/lookbook-terrasse-ouverture.png`

```text
Photographie de lookbook de mode, format paysage. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte « Robe Lavandin » — Imprimé de petites fleurs blanches sur fond lavande, coupe longue qui danse en marchant. Coloris : Lavande fleurie. Matière : Viscose écoresponsable. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte « Robe Ramatuelle » — Fleurs jaunes sur fond corail, pour les dîners en terrasse quand le soleil descend. Coloris : Corail fleuri. Matière : Viscose écoresponsable. Elles trinquent sur une terrasse de village au crépuscule, guirlande d’ampoules chaudes floue, ciel rose et bleu. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« robe-lavandin », « robe-ramatuelle ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 20. `lookbook-terrasse-portrait` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Lookbook · Soirée en terrasse | Page « Un été dans le Sud », univers « Soirée en terrasse » | Portrait 2:3 | 1024 × 1536 | WebP 480 et 1024 px | `caraco-menton.webp`, `jupe-luberon.webp`, `creoles-soleil.webp` |

Fichier attendu : `src/img-originales/campagne/lookbook-terrasse-portrait.png`

```text
Photographie de lookbook de mode, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte « Caraco Menton » — Un caraco satiné couleur laurier-rose, du jean le jour à la jupe le soir. Coloris : Rose laurier. Matière : Satin de viscose. « Jupe Luberon » — Une jupe fluide couleur lavande, plissée à la taille. Coloris : Lavande. Matière : Lin et viscose. et « Créoles Soleil » — Des créoles légères qu’on garde du café du matin au dernier bain. Coloris : Doré. Matière : Laiton doré à l’or fin. Debout contre un mur de pierre chaude, lumière du soir. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« caraco-menton », « jupe-luberon », « creoles-soleil ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 21. `lookbook-terrasse-detail` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Lookbook · Soirée en terrasse | Page « Un été dans le Sud », univers « Soirée en terrasse » | Portrait 2:3 | 1024 × 1536 | WebP 480 et 1024 px | `pochette-croisette.webp`, `lunettes-cote-d-azur.webp` |

Fichier attendu : `src/img-originales/campagne/lookbook-terrasse-detail.png`

```text
Photographie de lookbook de mode, format vertical. Nature morte : « Pochette Croisette » — Petite pochette à rabat avec chaînette amovible, pour les soirées. Coloris : Rose laurier. Matière : Cuir grainé. et « Lunettes Côte d’Azur » — Monture ronde écaille et verres fumés, protection UV 400. Coloris : Écaille. Matière : Acétate, verres catégorie 3. posées sur une table de terrasse en fer forgé, deux verres de rosé, lumière dorée. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Chaque pièce portée doit être STRICTEMENT identique à son image de référence jointe (« pochette-croisette », « lunettes-cote-d-azur ») : coupe, longueur, couleur exacte, motif, finitions. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 22. `histoire-atelier-marseille` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Notre histoire | Page « Notre histoire », ouverture | Paysage 3:2 | 1536 × 1024 | WebP 960 et 1536 px | aucune |

Fichier attendu : `src/img-originales/campagne/histoire-atelier-marseille.png`

```text
Photographie éditoriale, format paysage. Atelier de couture lumineux dans un immeuble ancien de Marseille : grande table de coupe en bois, rouleaux de lin naturel, sable et bleu, patrons en papier kraft, ciseaux de tailleur, grandes fenêtres et lumière du matin. Une couturière (femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles) découpe du lin, visage de trois-quarts. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 23. `histoire-matiere-lin` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Notre histoire | Page « Notre histoire », section matières | Carré 1:1 | 1024 × 1024 | WebP 480 et 1024 px | aucune |

Fichier attendu : `src/img-originales/campagne/histoire-matiere-lin.png`

```text
Gros plan macro, format carré : pile de lins lavés pliés (écru, sable, bleu calanque, vert olivier) sur une table en bois, lumière rasante qui révèle le tissage. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 24. `histoire-matiere-raphia` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Notre histoire | Page « Notre histoire », section matières | Carré 1:1 | 1024 × 1024 | WebP 480 et 1024 px | aucune |

Fichier attendu : `src/img-originales/campagne/histoire-matiere-raphia.png`

```text
Gros plan macro, format carré : mains d’artisane tressant du raphia naturel, brins en attente sur un établi, lumière naturelle chaude. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### 25. `histoire-paysage-calanques` — P2

| Section | Usage | Format | Résolution à fournir | Déclinaisons sur le site | Références à joindre |
|---|---|---|---|---|---|
| Notre histoire | Page « Notre histoire » et pied de page de l’accueil | Paysage 3:2 | 1536 × 1024 | WebP 960 et 1536 px | aucune |

Fichier attendu : `src/img-originales/campagne/histoire-paysage-calanques.png`

```text
Paysage sans personnage, format paysage : vue plongeante depuis une colline de garrigue sur une calanque et la mer turquoise, pins d’Alep, roche calcaire blanche, fin d’après-midi. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

## Lot 2

Produits signatures et nouveautés : Robe Calanque, Robe Lavandin, Robe Ramatuelle, Robe Sainte-Victoire, Blouse Mistral, Chemise Camargue, Caraco Menton, Pantalon Lourmarin, Pantalon Sirocco, Maillot Sanary, Maillot Pampelonne, Panier Marché d’Aix, Panier Moustiers, Créoles Soleil.

### Robe Calanque · Robes · 89 € · nouveauté

Référence à joindre : `src/img-originales/portrait/robe-calanque.webp` · Modèle A · fiche : « Robe Calanque » — Une robe longue à fines bretelles, fluide du matin au soir, avec un dos légèrement décolleté. Coloris : Bleu calanque. Matière : 100 % lin lavé.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P1 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-calanque-1-face.png` |
| Vue de dos ou de trois-quarts dos | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-calanque-2-dos.png` |
| Détail matière en gros plan | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-calanque-3-detail.png` |
| Porté en situation méditerranéenne | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-calanque-4-situation.png` |

**Vue principale de face, plein pied** (`robe-calanque-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération, pieds nus, porte « Robe Calanque » — Une robe longue à fines bretelles, fluide du matin au soir, avec un dos légèrement décolleté. Coloris : Bleu calanque. Matière : 100 % lin lavé. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-calanque ») : même coupe, même longueur, même couleur exacte (bleu calanque), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`robe-calanque-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Robe Calanque » — Une robe longue à fines bretelles, fluide du matin au soir, avec un dos légèrement décolleté. Coloris : Bleu calanque. Matière : 100 % lin lavé. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-calanque ») : même coupe, même longueur, même couleur exacte (bleu calanque), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`robe-calanque-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Robe Calanque » — Une robe longue à fines bretelles, fluide du matin au soir, avec un dos légèrement décolleté. Coloris : Bleu calanque. Matière : 100 % lin lavé. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du 100 % lin lavé. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-calanque ») : même coupe, même longueur, même couleur exacte (bleu calanque), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`robe-calanque-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Robe Calanque » — Une robe longue à fines bretelles, fluide du matin au soir, avec un dos légèrement décolleté. Coloris : Bleu calanque. Matière : 100 % lin lavé. Décor : ruelle d’un village provençal en pierre blonde, volets bleu passé, laurier-rose en fleurs. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-calanque ») : même coupe, même longueur, même couleur exacte (bleu calanque), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Robe Lavandin · Robes · 95 € · nouveauté

Référence à joindre : `src/img-originales/portrait/robe-lavandin.webp` · Modèle C · fiche : « Robe Lavandin » — Imprimé de petites fleurs blanches sur fond lavande, coupe longue qui danse en marchant. Coloris : Lavande fleurie. Matière : Viscose écoresponsable.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P1 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-lavandin-1-face.png` |
| Vue de dos ou de trois-quarts dos | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-lavandin-2-dos.png` |
| Détail matière en gros plan | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-lavandin-3-detail.png` |
| Porté en situation méditerranéenne | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-lavandin-4-situation.png` |

**Vue principale de face, plein pied** (`robe-lavandin-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles, pieds nus, porte « Robe Lavandin » — Imprimé de petites fleurs blanches sur fond lavande, coupe longue qui danse en marchant. Coloris : Lavande fleurie. Matière : Viscose écoresponsable. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-lavandin ») : même coupe, même longueur, même couleur exacte (lavande fleurie), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`robe-lavandin-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même vêtement : « Robe Lavandin » — Imprimé de petites fleurs blanches sur fond lavande, coupe longue qui danse en marchant. Coloris : Lavande fleurie. Matière : Viscose écoresponsable. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-lavandin ») : même coupe, même longueur, même couleur exacte (lavande fleurie), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`robe-lavandin-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Robe Lavandin » — Imprimé de petites fleurs blanches sur fond lavande, coupe longue qui danse en marchant. Coloris : Lavande fleurie. Matière : Viscose écoresponsable. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du viscose écoresponsable. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-lavandin ») : même coupe, même longueur, même couleur exacte (lavande fleurie), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`robe-lavandin-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même vêtement : « Robe Lavandin » — Imprimé de petites fleurs blanches sur fond lavande, coupe longue qui danse en marchant. Coloris : Lavande fleurie. Matière : Viscose écoresponsable. Décor : ruelle d’un village provençal en pierre blonde, volets bleu passé, laurier-rose en fleurs. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-lavandin ») : même coupe, même longueur, même couleur exacte (lavande fleurie), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Robe Ramatuelle · Robes · 79 € · incontournable

Référence à joindre : `src/img-originales/portrait/robe-ramatuelle.webp` · Modèle C · fiche : « Robe Ramatuelle » — Fleurs jaunes sur fond corail, pour les dîners en terrasse quand le soleil descend. Coloris : Corail fleuri. Matière : Viscose écoresponsable.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P1 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-ramatuelle-1-face.png` |
| Vue de dos ou de trois-quarts dos | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-ramatuelle-2-dos.png` |
| Détail matière en gros plan | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-ramatuelle-3-detail.png` |
| Porté en situation méditerranéenne | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-ramatuelle-4-situation.png` |

**Vue principale de face, plein pied** (`robe-ramatuelle-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles, pieds nus, porte « Robe Ramatuelle » — Fleurs jaunes sur fond corail, pour les dîners en terrasse quand le soleil descend. Coloris : Corail fleuri. Matière : Viscose écoresponsable. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-ramatuelle ») : même coupe, même longueur, même couleur exacte (corail fleuri), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`robe-ramatuelle-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même vêtement : « Robe Ramatuelle » — Fleurs jaunes sur fond corail, pour les dîners en terrasse quand le soleil descend. Coloris : Corail fleuri. Matière : Viscose écoresponsable. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-ramatuelle ») : même coupe, même longueur, même couleur exacte (corail fleuri), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`robe-ramatuelle-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Robe Ramatuelle » — Fleurs jaunes sur fond corail, pour les dîners en terrasse quand le soleil descend. Coloris : Corail fleuri. Matière : Viscose écoresponsable. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du viscose écoresponsable. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-ramatuelle ») : même coupe, même longueur, même couleur exacte (corail fleuri), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`robe-ramatuelle-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même vêtement : « Robe Ramatuelle » — Fleurs jaunes sur fond corail, pour les dîners en terrasse quand le soleil descend. Coloris : Corail fleuri. Matière : Viscose écoresponsable. Décor : ruelle d’un village provençal en pierre blonde, volets bleu passé, laurier-rose en fleurs. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-ramatuelle ») : même coupe, même longueur, même couleur exacte (corail fleuri), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Robe Sainte-Victoire · Robes · 110 € · incontournable

Référence à joindre : `src/img-originales/portrait/robe-sainte-victoire.webp` · Modèle A · fiche : « Robe Sainte-Victoire » — Notre robe longue la plus habillée, en écru, pour les mariages au milieu des vignes. Coloris : Écru. Matière : Lin et coton brodés.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P1 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-sainte-victoire-1-face.png` |
| Vue de dos ou de trois-quarts dos | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-sainte-victoire-2-dos.png` |
| Détail matière en gros plan | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-sainte-victoire-3-detail.png` |
| Porté en situation méditerranéenne | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-sainte-victoire-4-situation.png` |

**Vue principale de face, plein pied** (`robe-sainte-victoire-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération, pieds nus, porte « Robe Sainte-Victoire » — Notre robe longue la plus habillée, en écru, pour les mariages au milieu des vignes. Coloris : Écru. Matière : Lin et coton brodés. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-sainte-victoire ») : même coupe, même longueur, même couleur exacte (écru), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`robe-sainte-victoire-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Robe Sainte-Victoire » — Notre robe longue la plus habillée, en écru, pour les mariages au milieu des vignes. Coloris : Écru. Matière : Lin et coton brodés. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-sainte-victoire ») : même coupe, même longueur, même couleur exacte (écru), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`robe-sainte-victoire-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Robe Sainte-Victoire » — Notre robe longue la plus habillée, en écru, pour les mariages au milieu des vignes. Coloris : Écru. Matière : Lin et coton brodés. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du lin et coton brodés. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-sainte-victoire ») : même coupe, même longueur, même couleur exacte (écru), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`robe-sainte-victoire-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Robe Sainte-Victoire » — Notre robe longue la plus habillée, en écru, pour les mariages au milieu des vignes. Coloris : Écru. Matière : Lin et coton brodés. Décor : ruelle d’un village provençal en pierre blonde, volets bleu passé, laurier-rose en fleurs. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-sainte-victoire ») : même coupe, même longueur, même couleur exacte (écru), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Blouse Mistral · Hauts · 49 € · nouveauté

Référence à joindre : `src/img-originales/portrait/blouse-mistral.webp` · Modèle B · fiche : « Blouse Mistral » — Une blouse légère aux manches courtes bouffantes, presque transparente au soleil. Coloris : Blanc chaux. Matière : Voile de coton.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P1 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `blouse-mistral-1-face.png` |
| Vue de dos ou de trois-quarts dos | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `blouse-mistral-2-dos.png` |
| Détail matière en gros plan | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `blouse-mistral-3-detail.png` |
| Porté en situation méditerranéenne | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `blouse-mistral-4-situation.png` |

**Vue principale de face, plein pied** (`blouse-mistral-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant, pieds nus, porte « Blouse Mistral » — Une blouse légère aux manches courtes bouffantes, presque transparente au soleil. Coloris : Blanc chaux. Matière : Voile de coton. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« blouse-mistral ») : même coupe, même longueur, même couleur exacte (blanc chaux), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`blouse-mistral-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Blouse Mistral » — Une blouse légère aux manches courtes bouffantes, presque transparente au soleil. Coloris : Blanc chaux. Matière : Voile de coton. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« blouse-mistral ») : même coupe, même longueur, même couleur exacte (blanc chaux), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`blouse-mistral-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Blouse Mistral » — Une blouse légère aux manches courtes bouffantes, presque transparente au soleil. Coloris : Blanc chaux. Matière : Voile de coton. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du voile de coton. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« blouse-mistral ») : même coupe, même longueur, même couleur exacte (blanc chaux), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`blouse-mistral-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Blouse Mistral » — Une blouse légère aux manches courtes bouffantes, presque transparente au soleil. Coloris : Blanc chaux. Matière : Voile de coton. Décor : marché provençal du matin, étals de fruits flous en arrière-plan, auvents en toile écrue. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« blouse-mistral ») : même coupe, même longueur, même couleur exacte (blanc chaux), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Chemise Camargue · Hauts · 59 € · incontournable

Référence à joindre : `src/img-originales/portrait/chemise-camargue.webp` · Modèle B · fiche : « Chemise Camargue » — Chemise ample à rayures bleu ciel, à nouer à la taille ou porter ouverte sur un maillot. Coloris : Rayé ciel. Matière : Popeline de coton.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P1 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `chemise-camargue-1-face.png` |
| Vue de dos ou de trois-quarts dos | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `chemise-camargue-2-dos.png` |
| Détail matière en gros plan | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `chemise-camargue-3-detail.png` |
| Porté en situation méditerranéenne | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `chemise-camargue-4-situation.png` |

**Vue principale de face, plein pied** (`chemise-camargue-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant, pieds nus, porte « Chemise Camargue » — Chemise ample à rayures bleu ciel, à nouer à la taille ou porter ouverte sur un maillot. Coloris : Rayé ciel. Matière : Popeline de coton. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« chemise-camargue ») : même coupe, même longueur, même couleur exacte (rayé ciel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`chemise-camargue-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Chemise Camargue » — Chemise ample à rayures bleu ciel, à nouer à la taille ou porter ouverte sur un maillot. Coloris : Rayé ciel. Matière : Popeline de coton. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« chemise-camargue ») : même coupe, même longueur, même couleur exacte (rayé ciel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`chemise-camargue-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Chemise Camargue » — Chemise ample à rayures bleu ciel, à nouer à la taille ou porter ouverte sur un maillot. Coloris : Rayé ciel. Matière : Popeline de coton. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du popeline de coton. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« chemise-camargue ») : même coupe, même longueur, même couleur exacte (rayé ciel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`chemise-camargue-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Chemise Camargue » — Chemise ample à rayures bleu ciel, à nouer à la taille ou porter ouverte sur un maillot. Coloris : Rayé ciel. Matière : Popeline de coton. Décor : marché provençal du matin, étals de fruits flous en arrière-plan, auvents en toile écrue. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« chemise-camargue ») : même coupe, même longueur, même couleur exacte (rayé ciel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Caraco Menton · Hauts · 39 € · nouveauté

Référence à joindre : `src/img-originales/portrait/caraco-menton.webp` · Modèle D · fiche : « Caraco Menton » — Un caraco satiné couleur laurier-rose, du jean le jour à la jupe le soir. Coloris : Rose laurier. Matière : Satin de viscose.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P1 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `caraco-menton-1-face.png` |
| Vue de dos ou de trois-quarts dos | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `caraco-menton-2-dos.png` |
| Détail matière en gros plan | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `caraco-menton-3-detail.png` |
| Porté en situation méditerranéenne | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `caraco-menton-4-situation.png` |

**Vue principale de face, plein pied** (`caraco-menton-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme, pieds nus, porte « Caraco Menton » — Un caraco satiné couleur laurier-rose, du jean le jour à la jupe le soir. Coloris : Rose laurier. Matière : Satin de viscose. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« caraco-menton ») : même coupe, même longueur, même couleur exacte (rose laurier), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`caraco-menton-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte exactement le même vêtement : « Caraco Menton » — Un caraco satiné couleur laurier-rose, du jean le jour à la jupe le soir. Coloris : Rose laurier. Matière : Satin de viscose. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« caraco-menton ») : même coupe, même longueur, même couleur exacte (rose laurier), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`caraco-menton-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Caraco Menton » — Un caraco satiné couleur laurier-rose, du jean le jour à la jupe le soir. Coloris : Rose laurier. Matière : Satin de viscose. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du satin de viscose. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« caraco-menton ») : même coupe, même longueur, même couleur exacte (rose laurier), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`caraco-menton-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte exactement le même vêtement : « Caraco Menton » — Un caraco satiné couleur laurier-rose, du jean le jour à la jupe le soir. Coloris : Rose laurier. Matière : Satin de viscose. Décor : marché provençal du matin, étals de fruits flous en arrière-plan, auvents en toile écrue. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« caraco-menton ») : même coupe, même longueur, même couleur exacte (rose laurier), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Pantalon Lourmarin · Pantalons · 75 € · incontournable

Référence à joindre : `src/img-originales/portrait/pantalon-lourmarin.webp` · Modèle D · fiche : « Pantalon Lourmarin » — Pantalon large en lin écru, taille haute et jambe qui flotte au vent. Coloris : Écru. Matière : 100 % lin lavé.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P1 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-lourmarin-1-face.png` |
| Vue de dos ou de trois-quarts dos | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-lourmarin-2-dos.png` |
| Détail matière en gros plan | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-lourmarin-3-detail.png` |
| Porté en situation méditerranéenne | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-lourmarin-4-situation.png` |

**Vue principale de face, plein pied** (`pantalon-lourmarin-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme, pieds nus, porte « Pantalon Lourmarin » — Pantalon large en lin écru, taille haute et jambe qui flotte au vent. Coloris : Écru. Matière : 100 % lin lavé. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-lourmarin ») : même coupe, même longueur, même couleur exacte (écru), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`pantalon-lourmarin-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte exactement le même vêtement : « Pantalon Lourmarin » — Pantalon large en lin écru, taille haute et jambe qui flotte au vent. Coloris : Écru. Matière : 100 % lin lavé. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-lourmarin ») : même coupe, même longueur, même couleur exacte (écru), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`pantalon-lourmarin-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Pantalon Lourmarin » — Pantalon large en lin écru, taille haute et jambe qui flotte au vent. Coloris : Écru. Matière : 100 % lin lavé. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du 100 % lin lavé. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-lourmarin ») : même coupe, même longueur, même couleur exacte (écru), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`pantalon-lourmarin-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte exactement le même vêtement : « Pantalon Lourmarin » — Pantalon large en lin écru, taille haute et jambe qui flotte au vent. Coloris : Écru. Matière : 100 % lin lavé. Décor : terrasse d’un mas en pierre, oliviers et lumière de fin d’après-midi. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-lourmarin ») : même coupe, même longueur, même couleur exacte (écru), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Pantalon Sirocco · Pantalons · 69 € · nouveauté

Référence à joindre : `src/img-originales/portrait/pantalon-sirocco.webp` · Modèle B · fiche : « Pantalon Sirocco » — Rayures sable et blanc sur un pantalon de plage à cordon. Coloris : Rayé sable. Matière : Popeline de coton.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P1 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-sirocco-1-face.png` |
| Vue de dos ou de trois-quarts dos | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-sirocco-2-dos.png` |
| Détail matière en gros plan | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-sirocco-3-detail.png` |
| Porté en situation méditerranéenne | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-sirocco-4-situation.png` |

**Vue principale de face, plein pied** (`pantalon-sirocco-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant, pieds nus, porte « Pantalon Sirocco » — Rayures sable et blanc sur un pantalon de plage à cordon. Coloris : Rayé sable. Matière : Popeline de coton. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-sirocco ») : même coupe, même longueur, même couleur exacte (rayé sable), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`pantalon-sirocco-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Pantalon Sirocco » — Rayures sable et blanc sur un pantalon de plage à cordon. Coloris : Rayé sable. Matière : Popeline de coton. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-sirocco ») : même coupe, même longueur, même couleur exacte (rayé sable), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`pantalon-sirocco-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Pantalon Sirocco » — Rayures sable et blanc sur un pantalon de plage à cordon. Coloris : Rayé sable. Matière : Popeline de coton. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du popeline de coton. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-sirocco ») : même coupe, même longueur, même couleur exacte (rayé sable), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`pantalon-sirocco-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Pantalon Sirocco » — Rayures sable et blanc sur un pantalon de plage à cordon. Coloris : Rayé sable. Matière : Popeline de coton. Décor : terrasse d’un mas en pierre, oliviers et lumière de fin d’après-midi. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-sirocco ») : même coupe, même longueur, même couleur exacte (rayé sable), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Maillot Sanary · Maillots de bain · 65 € · incontournable

Référence à joindre : `src/img-originales/portrait/maillot-sanary.webp` · Modèle D · fiche : « Maillot Sanary » — Maillot une pièce rayé, dos échancré et bretelles fines réglables. Coloris : Rayé marine. Matière : Polyamide recyclé.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P1 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `maillot-sanary-1-face.png` |
| Vue de dos ou de trois-quarts dos | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `maillot-sanary-2-dos.png` |
| Détail matière en gros plan | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `maillot-sanary-3-detail.png` |
| Porté en situation méditerranéenne | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `maillot-sanary-4-situation.png` |

**Vue principale de face, plein pied** (`maillot-sanary-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme, pieds nus, porte « Maillot Sanary » — Maillot une pièce rayé, dos échancré et bretelles fines réglables. Coloris : Rayé marine. Matière : Polyamide recyclé. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« maillot-sanary ») : même coupe, même longueur, même couleur exacte (rayé marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`maillot-sanary-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte exactement le même vêtement : « Maillot Sanary » — Maillot une pièce rayé, dos échancré et bretelles fines réglables. Coloris : Rayé marine. Matière : Polyamide recyclé. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« maillot-sanary ») : même coupe, même longueur, même couleur exacte (rayé marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`maillot-sanary-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Maillot Sanary » — Maillot une pièce rayé, dos échancré et bretelles fines réglables. Coloris : Rayé marine. Matière : Polyamide recyclé. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du polyamide recyclé. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« maillot-sanary ») : même coupe, même longueur, même couleur exacte (rayé marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`maillot-sanary-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte exactement le même vêtement : « Maillot Sanary » — Maillot une pièce rayé, dos échancré et bretelles fines réglables. Coloris : Rayé marine. Matière : Polyamide recyclé. Décor : rochers calcaires blancs d’une calanque, eau turquoise transparente, plein soleil. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« maillot-sanary ») : même coupe, même longueur, même couleur exacte (rayé marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Maillot Pampelonne · Maillots de bain · 62 € · nouveauté

Référence à joindre : `src/img-originales/portrait/maillot-pampelonne.webp` · Modèle B · fiche : « Maillot Pampelonne » — Le vichy de la Robe Cassis, version maillot, pour l’ensemble parfait. Coloris : Vichy framboise. Matière : Polyamide recyclé.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P1 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `maillot-pampelonne-1-face.png` |
| Vue de dos ou de trois-quarts dos | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `maillot-pampelonne-2-dos.png` |
| Détail matière en gros plan | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `maillot-pampelonne-3-detail.png` |
| Porté en situation méditerranéenne | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `maillot-pampelonne-4-situation.png` |

**Vue principale de face, plein pied** (`maillot-pampelonne-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant, pieds nus, porte « Maillot Pampelonne » — Le vichy de la Robe Cassis, version maillot, pour l’ensemble parfait. Coloris : Vichy framboise. Matière : Polyamide recyclé. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« maillot-pampelonne ») : même coupe, même longueur, même couleur exacte (vichy framboise), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`maillot-pampelonne-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Maillot Pampelonne » — Le vichy de la Robe Cassis, version maillot, pour l’ensemble parfait. Coloris : Vichy framboise. Matière : Polyamide recyclé. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« maillot-pampelonne ») : même coupe, même longueur, même couleur exacte (vichy framboise), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`maillot-pampelonne-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Maillot Pampelonne » — Le vichy de la Robe Cassis, version maillot, pour l’ensemble parfait. Coloris : Vichy framboise. Matière : Polyamide recyclé. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du polyamide recyclé. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« maillot-pampelonne ») : même coupe, même longueur, même couleur exacte (vichy framboise), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`maillot-pampelonne-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Maillot Pampelonne » — Le vichy de la Robe Cassis, version maillot, pour l’ensemble parfait. Coloris : Vichy framboise. Matière : Polyamide recyclé. Décor : rochers calcaires blancs d’une calanque, eau turquoise transparente, plein soleil. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« maillot-pampelonne ») : même coupe, même longueur, même couleur exacte (vichy framboise), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Panier Marché d’Aix · Sacs · 49 € · incontournable

Référence à joindre : `src/img-originales/portrait/panier-marche-d-aix.webp` · Modèle C · fiche : « Panier Marché d’Aix » — Le panier rond pour le marché du samedi, anses en cuir et grand volume. Coloris : Raphia naturel. Matière : Raphia tressé main.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale, objet seul de face | P1 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `panier-marche-d-aix-1-face.png` |
| Vue de côté ou ouvert | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `panier-marche-d-aix-2-cote.png` |
| Détail tressage, anse ou fermoir | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `panier-marche-d-aix-3-detail.png` |
| Porté en situation | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `panier-marche-d-aix-4-situation.png` |

**Vue principale, objet seul de face** (`panier-marche-d-aix-1-face.png`)

```text
Photographie produit e-commerce, format vertical. « Panier Marché d’Aix » — Le panier rond pour le marché du samedi, anses en cuir et grand volume. Coloris : Raphia naturel. Matière : Raphia tressé main. Posé seul, de face, sur un bloc de pierre calcaire clair, anses dressées, centré avec de l’air autour. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« panier-marche-d-aix ») : même coupe, même longueur, même couleur exacte (raphia naturel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de côté ou ouvert** (`panier-marche-d-aix-2-cote.png`)

```text
Même séance, même éclairage, même fond. Le même sac exactement : « Panier Marché d’Aix » — Le panier rond pour le marché du samedi, anses en cuir et grand volume. Coloris : Raphia naturel. Matière : Raphia tressé main. Vu de trois-quarts, légèrement ouvert pour montrer l’intérieur et la profondeur, sans contenu de marque. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« panier-marche-d-aix ») : même coupe, même longueur, même couleur exacte (raphia naturel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail tressage, anse ou fermoir** (`panier-marche-d-aix-3-detail.png`)

```text
Gros plan macro, format vertical, sur le même sac : « Panier Marché d’Aix » — Le panier rond pour le marché du samedi, anses en cuir et grand volume. Coloris : Raphia naturel. Matière : Raphia tressé main. Cadrer l’attache de l’anse ou le tressage pour montrer la matière (raphia tressé main) et la qualité des finitions. Lumière rasante douce. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« panier-marche-d-aix ») : même coupe, même longueur, même couleur exacte (raphia naturel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation** (`panier-marche-d-aix-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles, tenue simple en lin blanc cassé, porte à l’épaule ou à la main exactement le même sac : « Panier Marché d’Aix » — Le panier rond pour le marché du samedi, anses en cuir et grand volume. Coloris : Raphia naturel. Matière : Raphia tressé main. Décor : place de village ombragée de platanes, fontaine en pierre, sol en calade. Le sac est le sujet principal, net et entièrement visible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« panier-marche-d-aix ») : même coupe, même longueur, même couleur exacte (raphia naturel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Panier Moustiers · Sacs · 55 € · nouveauté

Référence à joindre : `src/img-originales/portrait/panier-moustiers.webp` · Modèle B · fiche : « Panier Moustiers » — Le panier rond, tressé de fils jaunes, avec pompons sur les côtés. Coloris : Raphia et mimosa. Matière : Raphia tressé main.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale, objet seul de face | P1 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `panier-moustiers-1-face.png` |
| Vue de côté ou ouvert | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `panier-moustiers-2-cote.png` |
| Détail tressage, anse ou fermoir | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `panier-moustiers-3-detail.png` |
| Porté en situation | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `panier-moustiers-4-situation.png` |

**Vue principale, objet seul de face** (`panier-moustiers-1-face.png`)

```text
Photographie produit e-commerce, format vertical. « Panier Moustiers » — Le panier rond, tressé de fils jaunes, avec pompons sur les côtés. Coloris : Raphia et mimosa. Matière : Raphia tressé main. Posé seul, de face, sur un bloc de pierre calcaire clair, anses dressées, centré avec de l’air autour. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« panier-moustiers ») : même coupe, même longueur, même couleur exacte (raphia et mimosa), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de côté ou ouvert** (`panier-moustiers-2-cote.png`)

```text
Même séance, même éclairage, même fond. Le même sac exactement : « Panier Moustiers » — Le panier rond, tressé de fils jaunes, avec pompons sur les côtés. Coloris : Raphia et mimosa. Matière : Raphia tressé main. Vu de trois-quarts, légèrement ouvert pour montrer l’intérieur et la profondeur, sans contenu de marque. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« panier-moustiers ») : même coupe, même longueur, même couleur exacte (raphia et mimosa), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail tressage, anse ou fermoir** (`panier-moustiers-3-detail.png`)

```text
Gros plan macro, format vertical, sur le même sac : « Panier Moustiers » — Le panier rond, tressé de fils jaunes, avec pompons sur les côtés. Coloris : Raphia et mimosa. Matière : Raphia tressé main. Cadrer l’attache de l’anse ou le tressage pour montrer la matière (raphia tressé main) et la qualité des finitions. Lumière rasante douce. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« panier-moustiers ») : même coupe, même longueur, même couleur exacte (raphia et mimosa), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation** (`panier-moustiers-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant, tenue simple en lin blanc cassé, porte à l’épaule ou à la main exactement le même sac : « Panier Moustiers » — Le panier rond, tressé de fils jaunes, avec pompons sur les côtés. Coloris : Raphia et mimosa. Matière : Raphia tressé main. Décor : place de village ombragée de platanes, fontaine en pierre, sol en calade. Le sac est le sujet principal, net et entièrement visible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« panier-moustiers ») : même coupe, même longueur, même couleur exacte (raphia et mimosa), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Créoles Soleil · Accessoires · 35 € · nouveauté

Référence à joindre : `src/img-originales/portrait/creoles-soleil.webp` · Modèle A · fiche : « Créoles Soleil » — Des créoles légères qu’on garde du café du matin au dernier bain. Coloris : Doré. Matière : Laiton doré à l’or fin.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale, objet seul | P1 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `creoles-soleil-1-face.png` |
| Autre angle | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `creoles-soleil-2-angle.png` |
| Détail de fabrication | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `creoles-soleil-3-detail.png` |
| Porté | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `creoles-soleil-4-porte.png` |

**Vue principale, objet seul** (`creoles-soleil-1-face.png`)

```text
Photographie produit e-commerce, format vertical. « Créoles Soleil » — Des créoles légères qu’on garde du café du matin au dernier bain. Coloris : Doré. Matière : Laiton doré à l’or fin. Présenté seul sur une étoffe de lin naturel froissée posée sur une pierre claire, vue de face légèrement plongeante, centré avec de l’air autour. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« creoles-soleil ») : même coupe, même longueur, même couleur exacte (doré), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Autre angle** (`creoles-soleil-2-angle.png`)

```text
Même séance, même éclairage, même fond. Exactement le même objet : « Créoles Soleil » — Des créoles légères qu’on garde du café du matin au dernier bain. Coloris : Doré. Matière : Laiton doré à l’or fin. Vu sous un autre angle (profil ou dessus) pour montrer sa forme et ses dimensions. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« creoles-soleil ») : même coupe, même longueur, même couleur exacte (doré), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail de fabrication** (`creoles-soleil-3-detail.png`)

```text
Gros plan macro, format vertical, sur le même objet : « Créoles Soleil » — Des créoles légères qu’on garde du café du matin au dernier bain. Coloris : Doré. Matière : Laiton doré à l’or fin. Cadrer un détail (tressage, ruban, fermoir, couture ou surface) pour montrer la matière (laiton doré à l’or fin). Lumière rasante douce. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« creoles-soleil ») : même coupe, même longueur, même couleur exacte (doré), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté** (`creoles-soleil-4-porte.png`)

```text
Photographie de campagne, format vertical, cadrage serré buste ou visage. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même accessoire : « Créoles Soleil » — Des créoles légères qu’on garde du café du matin au dernier bain. Coloris : Doré. Matière : Laiton doré à l’or fin. Tenue simple en lin blanc cassé. Décor : terrasse en pierre au-dessus de la mer, lumière dorée de fin de journée. L’accessoire est le sujet, net et entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« creoles-soleil ») : même coupe, même longueur, même couleur exacte (doré), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

## Lot 3

Les 29 autres fiches produits.

### Robe Cassis · Robes · 69 € 

Référence à joindre : `src/img-originales/portrait/robe-cassis.webp` · Modèle B · fiche : « Robe Cassis » — Le vichy des pique-niques sur une robe courte évasée, taille marquée par une couture. Coloris : Vichy framboise. Matière : 100 % coton.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-cassis-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-cassis-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-cassis-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-cassis-4-situation.png` |

**Vue principale de face, plein pied** (`robe-cassis-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant, pieds nus, porte « Robe Cassis » — Le vichy des pique-niques sur une robe courte évasée, taille marquée par une couture. Coloris : Vichy framboise. Matière : 100 % coton. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-cassis ») : même coupe, même longueur, même couleur exacte (vichy framboise), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`robe-cassis-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Robe Cassis » — Le vichy des pique-niques sur une robe courte évasée, taille marquée par une couture. Coloris : Vichy framboise. Matière : 100 % coton. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-cassis ») : même coupe, même longueur, même couleur exacte (vichy framboise), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`robe-cassis-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Robe Cassis » — Le vichy des pique-niques sur une robe courte évasée, taille marquée par une couture. Coloris : Vichy framboise. Matière : 100 % coton. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du 100 % coton. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-cassis ») : même coupe, même longueur, même couleur exacte (vichy framboise), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`robe-cassis-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Robe Cassis » — Le vichy des pique-niques sur une robe courte évasée, taille marquée par une couture. Coloris : Vichy framboise. Matière : 100 % coton. Décor : ruelle d’un village provençal en pierre blonde, volets bleu passé, laurier-rose en fleurs. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-cassis ») : même coupe, même longueur, même couleur exacte (vichy framboise), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Robe Mimosa · Robes · 65 € 

Référence à joindre : `src/img-originales/portrait/robe-mimosa.webp` · Modèle D · fiche : « Robe Mimosa » — Jaune soleil et pois blancs : la robe qui annonce le printemps dès février. Coloris : Jaune mimosa à pois. Matière : Coton et lin.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-mimosa-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-mimosa-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-mimosa-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-mimosa-4-situation.png` |

**Vue principale de face, plein pied** (`robe-mimosa-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme, pieds nus, porte « Robe Mimosa » — Jaune soleil et pois blancs : la robe qui annonce le printemps dès février. Coloris : Jaune mimosa à pois. Matière : Coton et lin. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-mimosa ») : même coupe, même longueur, même couleur exacte (jaune mimosa à pois), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`robe-mimosa-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte exactement le même vêtement : « Robe Mimosa » — Jaune soleil et pois blancs : la robe qui annonce le printemps dès février. Coloris : Jaune mimosa à pois. Matière : Coton et lin. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-mimosa ») : même coupe, même longueur, même couleur exacte (jaune mimosa à pois), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`robe-mimosa-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Robe Mimosa » — Jaune soleil et pois blancs : la robe qui annonce le printemps dès février. Coloris : Jaune mimosa à pois. Matière : Coton et lin. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du coton et lin. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-mimosa ») : même coupe, même longueur, même couleur exacte (jaune mimosa à pois), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`robe-mimosa-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte exactement le même vêtement : « Robe Mimosa » — Jaune soleil et pois blancs : la robe qui annonce le printemps dès février. Coloris : Jaune mimosa à pois. Matière : Coton et lin. Décor : ruelle d’un village provençal en pierre blonde, volets bleu passé, laurier-rose en fleurs. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-mimosa ») : même coupe, même longueur, même couleur exacte (jaune mimosa à pois), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Robe Porquerolles · Robes · 72 € 

Référence à joindre : `src/img-originales/portrait/robe-porquerolles.webp` · Modèle A · fiche : « Robe Porquerolles » — Les rayures de la marinière sur une robe courte facile, à porter avec des espadrilles. Coloris : Rayé marine. Matière : Jersey de coton.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-porquerolles-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-porquerolles-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-porquerolles-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-porquerolles-4-situation.png` |

**Vue principale de face, plein pied** (`robe-porquerolles-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération, pieds nus, porte « Robe Porquerolles » — Les rayures de la marinière sur une robe courte facile, à porter avec des espadrilles. Coloris : Rayé marine. Matière : Jersey de coton. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-porquerolles ») : même coupe, même longueur, même couleur exacte (rayé marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`robe-porquerolles-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Robe Porquerolles » — Les rayures de la marinière sur une robe courte facile, à porter avec des espadrilles. Coloris : Rayé marine. Matière : Jersey de coton. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-porquerolles ») : même coupe, même longueur, même couleur exacte (rayé marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`robe-porquerolles-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Robe Porquerolles » — Les rayures de la marinière sur une robe courte facile, à porter avec des espadrilles. Coloris : Rayé marine. Matière : Jersey de coton. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du jersey de coton. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-porquerolles ») : même coupe, même longueur, même couleur exacte (rayé marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`robe-porquerolles-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Robe Porquerolles » — Les rayures de la marinière sur une robe courte facile, à porter avec des espadrilles. Coloris : Rayé marine. Matière : Jersey de coton. Décor : ruelle d’un village provençal en pierre blonde, volets bleu passé, laurier-rose en fleurs. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-porquerolles ») : même coupe, même longueur, même couleur exacte (rayé marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Robe Garrigue · Robes · 99 € 

Référence à joindre : `src/img-originales/portrait/robe-garrigue.webp` · Modèle B · fiche : « Robe Garrigue » — Un vert profond comme les collines en août, en lin épais qui se froisse joliment. Coloris : Vert olivier. Matière : 100 % lin lavé.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-garrigue-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-garrigue-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-garrigue-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-garrigue-4-situation.png` |

**Vue principale de face, plein pied** (`robe-garrigue-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant, pieds nus, porte « Robe Garrigue » — Un vert profond comme les collines en août, en lin épais qui se froisse joliment. Coloris : Vert olivier. Matière : 100 % lin lavé. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-garrigue ») : même coupe, même longueur, même couleur exacte (vert olivier), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`robe-garrigue-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Robe Garrigue » — Un vert profond comme les collines en août, en lin épais qui se froisse joliment. Coloris : Vert olivier. Matière : 100 % lin lavé. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-garrigue ») : même coupe, même longueur, même couleur exacte (vert olivier), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`robe-garrigue-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Robe Garrigue » — Un vert profond comme les collines en août, en lin épais qui se froisse joliment. Coloris : Vert olivier. Matière : 100 % lin lavé. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du 100 % lin lavé. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-garrigue ») : même coupe, même longueur, même couleur exacte (vert olivier), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`robe-garrigue-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Robe Garrigue » — Un vert profond comme les collines en août, en lin épais qui se froisse joliment. Coloris : Vert olivier. Matière : 100 % lin lavé. Décor : ruelle d’un village provençal en pierre blonde, volets bleu passé, laurier-rose en fleurs. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-garrigue ») : même coupe, même longueur, même couleur exacte (vert olivier), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Robe Collioure · Robes · 75 € 

Référence à joindre : `src/img-originales/portrait/robe-collioure.webp` · Modèle D · fiche : « Robe Collioure » — Rayures rouges et blanches, comme les barques catalanes du port. Coloris : Rayé tomate. Matière : Popeline de coton.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-collioure-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-collioure-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-collioure-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `robe-collioure-4-situation.png` |

**Vue principale de face, plein pied** (`robe-collioure-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme, pieds nus, porte « Robe Collioure » — Rayures rouges et blanches, comme les barques catalanes du port. Coloris : Rayé tomate. Matière : Popeline de coton. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-collioure ») : même coupe, même longueur, même couleur exacte (rayé tomate), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`robe-collioure-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte exactement le même vêtement : « Robe Collioure » — Rayures rouges et blanches, comme les barques catalanes du port. Coloris : Rayé tomate. Matière : Popeline de coton. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-collioure ») : même coupe, même longueur, même couleur exacte (rayé tomate), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`robe-collioure-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Robe Collioure » — Rayures rouges et blanches, comme les barques catalanes du port. Coloris : Rayé tomate. Matière : Popeline de coton. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du popeline de coton. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-collioure ») : même coupe, même longueur, même couleur exacte (rayé tomate), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`robe-collioure-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte exactement le même vêtement : « Robe Collioure » — Rayures rouges et blanches, comme les barques catalanes du port. Coloris : Rayé tomate. Matière : Popeline de coton. Décor : ruelle d’un village provençal en pierre blonde, volets bleu passé, laurier-rose en fleurs. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« robe-collioure ») : même coupe, même longueur, même couleur exacte (rayé tomate), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Marinière Cigale · Hauts · 45 € 

Référence à joindre : `src/img-originales/portrait/mariniere-cigale.webp` · Modèle C · fiche : « Marinière Cigale » — La marinière revisitée en manches courtes, coupe droite qui tombe juste. Coloris : Blanc et marine. Matière : Jersey de coton bio.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `mariniere-cigale-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `mariniere-cigale-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `mariniere-cigale-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `mariniere-cigale-4-situation.png` |

**Vue principale de face, plein pied** (`mariniere-cigale-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles, pieds nus, porte « Marinière Cigale » — La marinière revisitée en manches courtes, coupe droite qui tombe juste. Coloris : Blanc et marine. Matière : Jersey de coton bio. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« mariniere-cigale ») : même coupe, même longueur, même couleur exacte (blanc et marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`mariniere-cigale-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même vêtement : « Marinière Cigale » — La marinière revisitée en manches courtes, coupe droite qui tombe juste. Coloris : Blanc et marine. Matière : Jersey de coton bio. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« mariniere-cigale ») : même coupe, même longueur, même couleur exacte (blanc et marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`mariniere-cigale-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Marinière Cigale » — La marinière revisitée en manches courtes, coupe droite qui tombe juste. Coloris : Blanc et marine. Matière : Jersey de coton bio. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du jersey de coton bio. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« mariniere-cigale ») : même coupe, même longueur, même couleur exacte (blanc et marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`mariniere-cigale-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même vêtement : « Marinière Cigale » — La marinière revisitée en manches courtes, coupe droite qui tombe juste. Coloris : Blanc et marine. Matière : Jersey de coton bio. Décor : marché provençal du matin, étals de fruits flous en arrière-plan, auvents en toile écrue. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« mariniere-cigale ») : même coupe, même longueur, même couleur exacte (blanc et marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Débardeur Olivette · Hauts · 29 € 

Référence à joindre : `src/img-originales/portrait/debardeur-olivette.webp` · Modèle D · fiche : « Débardeur Olivette » — Le débardeur côtelé qu’on porte tous les jours, sous une chemise ou seul. Coloris : Olive. Matière : Côtes de coton.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `debardeur-olivette-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `debardeur-olivette-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `debardeur-olivette-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `debardeur-olivette-4-situation.png` |

**Vue principale de face, plein pied** (`debardeur-olivette-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme, pieds nus, porte « Débardeur Olivette » — Le débardeur côtelé qu’on porte tous les jours, sous une chemise ou seul. Coloris : Olive. Matière : Côtes de coton. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« debardeur-olivette ») : même coupe, même longueur, même couleur exacte (olive), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`debardeur-olivette-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte exactement le même vêtement : « Débardeur Olivette » — Le débardeur côtelé qu’on porte tous les jours, sous une chemise ou seul. Coloris : Olive. Matière : Côtes de coton. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« debardeur-olivette ») : même coupe, même longueur, même couleur exacte (olive), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`debardeur-olivette-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Débardeur Olivette » — Le débardeur côtelé qu’on porte tous les jours, sous une chemise ou seul. Coloris : Olive. Matière : Côtes de coton. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du côtes de coton. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« debardeur-olivette ») : même coupe, même longueur, même couleur exacte (olive), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`debardeur-olivette-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte exactement le même vêtement : « Débardeur Olivette » — Le débardeur côtelé qu’on porte tous les jours, sous une chemise ou seul. Coloris : Olive. Matière : Côtes de coton. Décor : marché provençal du matin, étals de fruits flous en arrière-plan, auvents en toile écrue. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« debardeur-olivette ») : même coupe, même longueur, même couleur exacte (olive), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Top Gordes · Hauts · 35 € 

Référence à joindre : `src/img-originales/portrait/top-gordes.webp` · Modèle A · fiche : « Top Gordes » — Un petit top à bretelles en vichy bleu ciel, frais et sans chichi. Coloris : Vichy ciel. Matière : 100 % coton.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `top-gordes-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `top-gordes-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `top-gordes-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `top-gordes-4-situation.png` |

**Vue principale de face, plein pied** (`top-gordes-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération, pieds nus, porte « Top Gordes » — Un petit top à bretelles en vichy bleu ciel, frais et sans chichi. Coloris : Vichy ciel. Matière : 100 % coton. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« top-gordes ») : même coupe, même longueur, même couleur exacte (vichy ciel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`top-gordes-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Top Gordes » — Un petit top à bretelles en vichy bleu ciel, frais et sans chichi. Coloris : Vichy ciel. Matière : 100 % coton. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« top-gordes ») : même coupe, même longueur, même couleur exacte (vichy ciel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`top-gordes-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Top Gordes » — Un petit top à bretelles en vichy bleu ciel, frais et sans chichi. Coloris : Vichy ciel. Matière : 100 % coton. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du 100 % coton. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« top-gordes ») : même coupe, même longueur, même couleur exacte (vichy ciel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`top-gordes-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Top Gordes » — Un petit top à bretelles en vichy bleu ciel, frais et sans chichi. Coloris : Vichy ciel. Matière : 100 % coton. Décor : marché provençal du matin, étals de fruits flous en arrière-plan, auvents en toile écrue. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« top-gordes ») : même coupe, même longueur, même couleur exacte (vichy ciel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Blouse Arles · Hauts · 55 € 

Référence à joindre : `src/img-originales/portrait/blouse-arles.webp` · Modèle C · fiche : « Blouse Arles » — Un imprimé inspiré des indiennes provençales, sur une blouse ample. Coloris : Écru fleuri rouge. Matière : Viscose écoresponsable.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `blouse-arles-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `blouse-arles-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `blouse-arles-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `blouse-arles-4-situation.png` |

**Vue principale de face, plein pied** (`blouse-arles-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles, pieds nus, porte « Blouse Arles » — Un imprimé inspiré des indiennes provençales, sur une blouse ample. Coloris : Écru fleuri rouge. Matière : Viscose écoresponsable. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« blouse-arles ») : même coupe, même longueur, même couleur exacte (écru fleuri rouge), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`blouse-arles-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même vêtement : « Blouse Arles » — Un imprimé inspiré des indiennes provençales, sur une blouse ample. Coloris : Écru fleuri rouge. Matière : Viscose écoresponsable. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« blouse-arles ») : même coupe, même longueur, même couleur exacte (écru fleuri rouge), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`blouse-arles-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Blouse Arles » — Un imprimé inspiré des indiennes provençales, sur une blouse ample. Coloris : Écru fleuri rouge. Matière : Viscose écoresponsable. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du viscose écoresponsable. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« blouse-arles ») : même coupe, même longueur, même couleur exacte (écru fleuri rouge), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`blouse-arles-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même vêtement : « Blouse Arles » — Un imprimé inspiré des indiennes provençales, sur une blouse ample. Coloris : Écru fleuri rouge. Matière : Viscose écoresponsable. Décor : marché provençal du matin, étals de fruits flous en arrière-plan, auvents en toile écrue. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« blouse-arles ») : même coupe, même longueur, même couleur exacte (écru fleuri rouge), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Chemise Uzès · Hauts · 65 € 

Référence à joindre : `src/img-originales/portrait/chemise-uzes.webp` · Modèle A · fiche : « Chemise Uzès » — La chemise en lin couleur sable, à manches longues qu’on retrousse. Coloris : Sable. Matière : 100 % lin lavé.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `chemise-uzes-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `chemise-uzes-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `chemise-uzes-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `chemise-uzes-4-situation.png` |

**Vue principale de face, plein pied** (`chemise-uzes-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération, pieds nus, porte « Chemise Uzès » — La chemise en lin couleur sable, à manches longues qu’on retrousse. Coloris : Sable. Matière : 100 % lin lavé. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« chemise-uzes ») : même coupe, même longueur, même couleur exacte (sable), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`chemise-uzes-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Chemise Uzès » — La chemise en lin couleur sable, à manches longues qu’on retrousse. Coloris : Sable. Matière : 100 % lin lavé. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« chemise-uzes ») : même coupe, même longueur, même couleur exacte (sable), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`chemise-uzes-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Chemise Uzès » — La chemise en lin couleur sable, à manches longues qu’on retrousse. Coloris : Sable. Matière : 100 % lin lavé. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du 100 % lin lavé. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« chemise-uzes ») : même coupe, même longueur, même couleur exacte (sable), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`chemise-uzes-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Chemise Uzès » — La chemise en lin couleur sable, à manches longues qu’on retrousse. Coloris : Sable. Matière : 100 % lin lavé. Décor : marché provençal du matin, étals de fruits flous en arrière-plan, auvents en toile écrue. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« chemise-uzes ») : même coupe, même longueur, même couleur exacte (sable), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Jupe Estérel · Jupes & shorts · 55 € 

Référence à joindre : `src/img-originales/portrait/jupe-esterel.webp` · Modèle B · fiche : « Jupe Estérel » — Jupe mi-longue évasée, couleur des roches rouges au bord de l’eau. Coloris : Corail. Matière : Lin et viscose.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-esterel-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-esterel-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-esterel-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-esterel-4-situation.png` |

**Vue principale de face, plein pied** (`jupe-esterel-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant, pieds nus, porte « Jupe Estérel » — Jupe mi-longue évasée, couleur des roches rouges au bord de l’eau. Coloris : Corail. Matière : Lin et viscose. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-esterel ») : même coupe, même longueur, même couleur exacte (corail), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`jupe-esterel-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Jupe Estérel » — Jupe mi-longue évasée, couleur des roches rouges au bord de l’eau. Coloris : Corail. Matière : Lin et viscose. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-esterel ») : même coupe, même longueur, même couleur exacte (corail), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`jupe-esterel-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Jupe Estérel » — Jupe mi-longue évasée, couleur des roches rouges au bord de l’eau. Coloris : Corail. Matière : Lin et viscose. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du lin et viscose. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-esterel ») : même coupe, même longueur, même couleur exacte (corail), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`jupe-esterel-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Jupe Estérel » — Jupe mi-longue évasée, couleur des roches rouges au bord de l’eau. Coloris : Corail. Matière : Lin et viscose. Décor : chemin côtier au-dessus de la mer, roches rouges de l’Estérel, pins parasols. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-esterel ») : même coupe, même longueur, même couleur exacte (corail), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Jupe Biot · Jupes & shorts · 59 € 

Référence à joindre : `src/img-originales/portrait/jupe-biot.webp` · Modèle C · fiche : « Jupe Biot » — Petites fleurs blanches sur fond bleu, taille élastiquée pour les longues journées. Coloris : Ciel fleuri. Matière : Viscose écoresponsable.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-biot-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-biot-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-biot-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-biot-4-situation.png` |

**Vue principale de face, plein pied** (`jupe-biot-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles, pieds nus, porte « Jupe Biot » — Petites fleurs blanches sur fond bleu, taille élastiquée pour les longues journées. Coloris : Ciel fleuri. Matière : Viscose écoresponsable. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-biot ») : même coupe, même longueur, même couleur exacte (ciel fleuri), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`jupe-biot-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même vêtement : « Jupe Biot » — Petites fleurs blanches sur fond bleu, taille élastiquée pour les longues journées. Coloris : Ciel fleuri. Matière : Viscose écoresponsable. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-biot ») : même coupe, même longueur, même couleur exacte (ciel fleuri), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`jupe-biot-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Jupe Biot » — Petites fleurs blanches sur fond bleu, taille élastiquée pour les longues journées. Coloris : Ciel fleuri. Matière : Viscose écoresponsable. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du viscose écoresponsable. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-biot ») : même coupe, même longueur, même couleur exacte (ciel fleuri), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`jupe-biot-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même vêtement : « Jupe Biot » — Petites fleurs blanches sur fond bleu, taille élastiquée pour les longues journées. Coloris : Ciel fleuri. Matière : Viscose écoresponsable. Décor : chemin côtier au-dessus de la mer, roches rouges de l’Estérel, pins parasols. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-biot ») : même coupe, même longueur, même couleur exacte (ciel fleuri), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Jupe Bandol · Jupes & shorts · 49 € 

Référence à joindre : `src/img-originales/portrait/jupe-bandol.webp` · Modèle D · fiche : « Jupe Bandol » — Un vichy jaune pâle sur une jupe trapèze qui va avec tous les hauts blancs. Coloris : Vichy jaune. Matière : 100 % coton.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-bandol-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-bandol-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-bandol-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-bandol-4-situation.png` |

**Vue principale de face, plein pied** (`jupe-bandol-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme, pieds nus, porte « Jupe Bandol » — Un vichy jaune pâle sur une jupe trapèze qui va avec tous les hauts blancs. Coloris : Vichy jaune. Matière : 100 % coton. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-bandol ») : même coupe, même longueur, même couleur exacte (vichy jaune), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`jupe-bandol-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte exactement le même vêtement : « Jupe Bandol » — Un vichy jaune pâle sur une jupe trapèze qui va avec tous les hauts blancs. Coloris : Vichy jaune. Matière : 100 % coton. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-bandol ») : même coupe, même longueur, même couleur exacte (vichy jaune), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`jupe-bandol-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Jupe Bandol » — Un vichy jaune pâle sur une jupe trapèze qui va avec tous les hauts blancs. Coloris : Vichy jaune. Matière : 100 % coton. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du 100 % coton. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-bandol ») : même coupe, même longueur, même couleur exacte (vichy jaune), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`jupe-bandol-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte exactement le même vêtement : « Jupe Bandol » — Un vichy jaune pâle sur une jupe trapèze qui va avec tous les hauts blancs. Coloris : Vichy jaune. Matière : 100 % coton. Décor : chemin côtier au-dessus de la mer, roches rouges de l’Estérel, pins parasols. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-bandol ») : même coupe, même longueur, même couleur exacte (vichy jaune), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Short Saint-Tropez · Jupes & shorts · 45 € 

Référence à joindre : `src/img-originales/portrait/short-saint-tropez.webp` · Modèle A · fiche : « Short Saint-Tropez » — Short taille haute en lin blanc, avec poches et ceinture froncée. Coloris : Blanc. Matière : 100 % lin lavé.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `short-saint-tropez-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `short-saint-tropez-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `short-saint-tropez-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `short-saint-tropez-4-situation.png` |

**Vue principale de face, plein pied** (`short-saint-tropez-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération, pieds nus, porte « Short Saint-Tropez » — Short taille haute en lin blanc, avec poches et ceinture froncée. Coloris : Blanc. Matière : 100 % lin lavé. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« short-saint-tropez ») : même coupe, même longueur, même couleur exacte (blanc), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`short-saint-tropez-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Short Saint-Tropez » — Short taille haute en lin blanc, avec poches et ceinture froncée. Coloris : Blanc. Matière : 100 % lin lavé. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« short-saint-tropez ») : même coupe, même longueur, même couleur exacte (blanc), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`short-saint-tropez-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Short Saint-Tropez » — Short taille haute en lin blanc, avec poches et ceinture froncée. Coloris : Blanc. Matière : 100 % lin lavé. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du 100 % lin lavé. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« short-saint-tropez ») : même coupe, même longueur, même couleur exacte (blanc), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`short-saint-tropez-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Short Saint-Tropez » — Short taille haute en lin blanc, avec poches et ceinture froncée. Coloris : Blanc. Matière : 100 % lin lavé. Décor : chemin côtier au-dessus de la mer, roches rouges de l’Estérel, pins parasols. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« short-saint-tropez ») : même coupe, même longueur, même couleur exacte (blanc), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Short Cap Ferrat · Jupes & shorts · 42 € 

Référence à joindre : `src/img-originales/portrait/short-cap-ferrat.webp` · Modèle B · fiche : « Short Cap Ferrat » — Rayures roses et blanches pour un short à porter avec la Chemise Camargue. Coloris : Rayé rose. Matière : Popeline de coton.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `short-cap-ferrat-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `short-cap-ferrat-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `short-cap-ferrat-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `short-cap-ferrat-4-situation.png` |

**Vue principale de face, plein pied** (`short-cap-ferrat-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant, pieds nus, porte « Short Cap Ferrat » — Rayures roses et blanches pour un short à porter avec la Chemise Camargue. Coloris : Rayé rose. Matière : Popeline de coton. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« short-cap-ferrat ») : même coupe, même longueur, même couleur exacte (rayé rose), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`short-cap-ferrat-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Short Cap Ferrat » — Rayures roses et blanches pour un short à porter avec la Chemise Camargue. Coloris : Rayé rose. Matière : Popeline de coton. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« short-cap-ferrat ») : même coupe, même longueur, même couleur exacte (rayé rose), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`short-cap-ferrat-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Short Cap Ferrat » — Rayures roses et blanches pour un short à porter avec la Chemise Camargue. Coloris : Rayé rose. Matière : Popeline de coton. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du popeline de coton. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« short-cap-ferrat ») : même coupe, même longueur, même couleur exacte (rayé rose), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`short-cap-ferrat-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même vêtement : « Short Cap Ferrat » — Rayures roses et blanches pour un short à porter avec la Chemise Camargue. Coloris : Rayé rose. Matière : Popeline de coton. Décor : chemin côtier au-dessus de la mer, roches rouges de l’Estérel, pins parasols. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« short-cap-ferrat ») : même coupe, même longueur, même couleur exacte (rayé rose), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Jupe Luberon · Jupes & shorts · 52 € 

Référence à joindre : `src/img-originales/portrait/jupe-luberon.webp` · Modèle C · fiche : « Jupe Luberon » — Une jupe fluide couleur lavande, plissée à la taille. Coloris : Lavande. Matière : Lin et viscose.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-luberon-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-luberon-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-luberon-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `jupe-luberon-4-situation.png` |

**Vue principale de face, plein pied** (`jupe-luberon-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles, pieds nus, porte « Jupe Luberon » — Une jupe fluide couleur lavande, plissée à la taille. Coloris : Lavande. Matière : Lin et viscose. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-luberon ») : même coupe, même longueur, même couleur exacte (lavande), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`jupe-luberon-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même vêtement : « Jupe Luberon » — Une jupe fluide couleur lavande, plissée à la taille. Coloris : Lavande. Matière : Lin et viscose. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-luberon ») : même coupe, même longueur, même couleur exacte (lavande), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`jupe-luberon-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Jupe Luberon » — Une jupe fluide couleur lavande, plissée à la taille. Coloris : Lavande. Matière : Lin et viscose. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du lin et viscose. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-luberon ») : même coupe, même longueur, même couleur exacte (lavande), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`jupe-luberon-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même vêtement : « Jupe Luberon » — Une jupe fluide couleur lavande, plissée à la taille. Coloris : Lavande. Matière : Lin et viscose. Décor : chemin côtier au-dessus de la mer, roches rouges de l’Estérel, pins parasols. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« jupe-luberon ») : même coupe, même longueur, même couleur exacte (lavande), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Pantalon Tramontane · Pantalons · 79 € 

Référence à joindre : `src/img-originales/portrait/pantalon-tramontane.webp` · Modèle A · fiche : « Pantalon Tramontane » — Le pantalon marine bien coupé, pour les jours où le vent se lève. Coloris : Marine. Matière : Coton et lin.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-tramontane-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-tramontane-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-tramontane-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-tramontane-4-situation.png` |

**Vue principale de face, plein pied** (`pantalon-tramontane-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération, pieds nus, porte « Pantalon Tramontane » — Le pantalon marine bien coupé, pour les jours où le vent se lève. Coloris : Marine. Matière : Coton et lin. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-tramontane ») : même coupe, même longueur, même couleur exacte (marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`pantalon-tramontane-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Pantalon Tramontane » — Le pantalon marine bien coupé, pour les jours où le vent se lève. Coloris : Marine. Matière : Coton et lin. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-tramontane ») : même coupe, même longueur, même couleur exacte (marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`pantalon-tramontane-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Pantalon Tramontane » — Le pantalon marine bien coupé, pour les jours où le vent se lève. Coloris : Marine. Matière : Coton et lin. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du coton et lin. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-tramontane ») : même coupe, même longueur, même couleur exacte (marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`pantalon-tramontane-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Pantalon Tramontane » — Le pantalon marine bien coupé, pour les jours où le vent se lève. Coloris : Marine. Matière : Coton et lin. Décor : terrasse d’un mas en pierre, oliviers et lumière de fin d’après-midi. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-tramontane ») : même coupe, même longueur, même couleur exacte (marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Pantalon Aigues-Mortes · Pantalons · 72 € 

Référence à joindre : `src/img-originales/portrait/pantalon-aigues-mortes.webp` · Modèle C · fiche : « Pantalon Aigues-Mortes » — Le rose des marais salants sur un pantalon large et léger. Coloris : Rose salin. Matière : 100 % lin lavé.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-aigues-mortes-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-aigues-mortes-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-aigues-mortes-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pantalon-aigues-mortes-4-situation.png` |

**Vue principale de face, plein pied** (`pantalon-aigues-mortes-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles, pieds nus, porte « Pantalon Aigues-Mortes » — Le rose des marais salants sur un pantalon large et léger. Coloris : Rose salin. Matière : 100 % lin lavé. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-aigues-mortes ») : même coupe, même longueur, même couleur exacte (rose salin), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`pantalon-aigues-mortes-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même vêtement : « Pantalon Aigues-Mortes » — Le rose des marais salants sur un pantalon large et léger. Coloris : Rose salin. Matière : 100 % lin lavé. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-aigues-mortes ») : même coupe, même longueur, même couleur exacte (rose salin), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`pantalon-aigues-mortes-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Pantalon Aigues-Mortes » — Le rose des marais salants sur un pantalon large et léger. Coloris : Rose salin. Matière : 100 % lin lavé. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du 100 % lin lavé. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-aigues-mortes ») : même coupe, même longueur, même couleur exacte (rose salin), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`pantalon-aigues-mortes-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même vêtement : « Pantalon Aigues-Mortes » — Le rose des marais salants sur un pantalon large et léger. Coloris : Rose salin. Matière : 100 % lin lavé. Décor : terrasse d’un mas en pierre, oliviers et lumière de fin d’après-midi. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pantalon-aigues-mortes ») : même coupe, même longueur, même couleur exacte (rose salin), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Maillot Agay · Maillots de bain · 59 € 

Référence à joindre : `src/img-originales/portrait/maillot-agay.webp` · Modèle A · fiche : « Maillot Agay » — Un rouge franc qu’on repère de loin sur la plage, coupe simple et gainante. Coloris : Rouge tomate. Matière : Polyamide recyclé.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale de face, plein pied | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `maillot-agay-1-face.png` |
| Vue de dos ou de trois-quarts dos | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `maillot-agay-2-dos.png` |
| Détail matière en gros plan | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `maillot-agay-3-detail.png` |
| Porté en situation méditerranéenne | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `maillot-agay-4-situation.png` |

**Vue principale de face, plein pied** (`maillot-agay-1-face.png`)

```text
Photographie de mode e-commerce, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération, pieds nus, porte « Maillot Agay » — Un rouge franc qu’on repère de loin sur la plage, coupe simple et gainante. Coloris : Rouge tomate. Matière : Polyamide recyclé. Pose de face, plein pied, bras détendus, regard vers l’objectif, posture naturelle. Garder une marge au-dessus de la tête et sous les pieds (l’image sera recadrée en 3:4). Le haut ou le bas complémentaire éventuel est un basique blanc cassé uni sans détail. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« maillot-agay ») : même coupe, même longueur, même couleur exacte (rouge tomate), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de dos ou de trois-quarts dos** (`maillot-agay-2-dos.png`)

```text
Même séance, même modèle, même éclairage et même fond que l’image précédente. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Maillot Agay » — Un rouge franc qu’on repère de loin sur la plage, coupe simple et gainante. Coloris : Rouge tomate. Matière : Polyamide recyclé. Vue de dos (ou trois-quarts dos si le dos n’apporte rien), plein pied, montrant le dos, les bretelles ou l’encolure arrière et le tombé du tissu. Marge au-dessus de la tête et sous les pieds. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« maillot-agay ») : même coupe, même longueur, même couleur exacte (rouge tomate), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail matière en gros plan** (`maillot-agay-3-detail.png`)

```text
Gros plan macro, format vertical, sur la matière du même vêtement porté : « Maillot Agay » — Un rouge franc qu’on repère de loin sur la plage, coupe simple et gainante. Coloris : Rouge tomate. Matière : Polyamide recyclé. Cadrer une zone de 15 à 20 cm (encolure, bouton, couture, ourlet ou motif) pour montrer le tissage, le grain et la couleur exacte du polyamide recyclé. Lumière rasante douce venant de la gauche. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« maillot-agay ») : même coupe, même longueur, même couleur exacte (rouge tomate), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation méditerranéenne** (`maillot-agay-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même vêtement : « Maillot Agay » — Un rouge franc qu’on repère de loin sur la plage, coupe simple et gainante. Coloris : Rouge tomate. Matière : Polyamide recyclé. Décor : rochers calcaires blancs d’une calanque, eau turquoise transparente, plein soleil. Pose naturelle en mouvement léger, plein pied ou trois-quarts, le vêtement entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« maillot-agay ») : même coupe, même longueur, même couleur exacte (rouge tomate), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Cabas Vieux-Port · Sacs · 39 € 

Référence à joindre : `src/img-originales/portrait/cabas-vieux-port.webp` · Modèle D · fiche : « Cabas Vieux-Port » — Grand cabas en toile rayée, qui avale serviette, livre et crème solaire. Coloris : Écru rayé marine. Matière : Toile de coton épaisse.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale, objet seul de face | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `cabas-vieux-port-1-face.png` |
| Vue de côté ou ouvert | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `cabas-vieux-port-2-cote.png` |
| Détail tressage, anse ou fermoir | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `cabas-vieux-port-3-detail.png` |
| Porté en situation | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `cabas-vieux-port-4-situation.png` |

**Vue principale, objet seul de face** (`cabas-vieux-port-1-face.png`)

```text
Photographie produit e-commerce, format vertical. « Cabas Vieux-Port » — Grand cabas en toile rayée, qui avale serviette, livre et crème solaire. Coloris : Écru rayé marine. Matière : Toile de coton épaisse. Posé seul, de face, sur un bloc de pierre calcaire clair, anses dressées, centré avec de l’air autour. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« cabas-vieux-port ») : même coupe, même longueur, même couleur exacte (écru rayé marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de côté ou ouvert** (`cabas-vieux-port-2-cote.png`)

```text
Même séance, même éclairage, même fond. Le même sac exactement : « Cabas Vieux-Port » — Grand cabas en toile rayée, qui avale serviette, livre et crème solaire. Coloris : Écru rayé marine. Matière : Toile de coton épaisse. Vu de trois-quarts, légèrement ouvert pour montrer l’intérieur et la profondeur, sans contenu de marque. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« cabas-vieux-port ») : même coupe, même longueur, même couleur exacte (écru rayé marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail tressage, anse ou fermoir** (`cabas-vieux-port-3-detail.png`)

```text
Gros plan macro, format vertical, sur le même sac : « Cabas Vieux-Port » — Grand cabas en toile rayée, qui avale serviette, livre et crème solaire. Coloris : Écru rayé marine. Matière : Toile de coton épaisse. Cadrer l’attache de l’anse ou le tressage pour montrer la matière (toile de coton épaisse) et la qualité des finitions. Lumière rasante douce. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« cabas-vieux-port ») : même coupe, même longueur, même couleur exacte (écru rayé marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation** (`cabas-vieux-port-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme, tenue simple en lin blanc cassé, porte à l’épaule ou à la main exactement le même sac : « Cabas Vieux-Port » — Grand cabas en toile rayée, qui avale serviette, livre et crème solaire. Coloris : Écru rayé marine. Matière : Toile de coton épaisse. Décor : place de village ombragée de platanes, fontaine en pierre, sol en calade. Le sac est le sujet principal, net et entièrement visible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« cabas-vieux-port ») : même coupe, même longueur, même couleur exacte (écru rayé marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Pochette Croisette · Sacs · 45 € 

Référence à joindre : `src/img-originales/portrait/pochette-croisette.webp` · Modèle A · fiche : « Pochette Croisette » — Petite pochette à rabat avec chaînette amovible, pour les soirées. Coloris : Rose laurier. Matière : Cuir grainé.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale, objet seul de face | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pochette-croisette-1-face.png` |
| Vue de côté ou ouvert | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pochette-croisette-2-cote.png` |
| Détail tressage, anse ou fermoir | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pochette-croisette-3-detail.png` |
| Porté en situation | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pochette-croisette-4-situation.png` |

**Vue principale, objet seul de face** (`pochette-croisette-1-face.png`)

```text
Photographie produit e-commerce, format vertical. « Pochette Croisette » — Petite pochette à rabat avec chaînette amovible, pour les soirées. Coloris : Rose laurier. Matière : Cuir grainé. Posé seul, de face, sur un bloc de pierre calcaire clair, anses dressées, centré avec de l’air autour. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pochette-croisette ») : même coupe, même longueur, même couleur exacte (rose laurier), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de côté ou ouvert** (`pochette-croisette-2-cote.png`)

```text
Même séance, même éclairage, même fond. Le même sac exactement : « Pochette Croisette » — Petite pochette à rabat avec chaînette amovible, pour les soirées. Coloris : Rose laurier. Matière : Cuir grainé. Vu de trois-quarts, légèrement ouvert pour montrer l’intérieur et la profondeur, sans contenu de marque. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pochette-croisette ») : même coupe, même longueur, même couleur exacte (rose laurier), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail tressage, anse ou fermoir** (`pochette-croisette-3-detail.png`)

```text
Gros plan macro, format vertical, sur le même sac : « Pochette Croisette » — Petite pochette à rabat avec chaînette amovible, pour les soirées. Coloris : Rose laurier. Matière : Cuir grainé. Cadrer l’attache de l’anse ou le tressage pour montrer la matière (cuir grainé) et la qualité des finitions. Lumière rasante douce. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pochette-croisette ») : même coupe, même longueur, même couleur exacte (rose laurier), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation** (`pochette-croisette-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération, tenue simple en lin blanc cassé, porte à l’épaule ou à la main exactement le même sac : « Pochette Croisette » — Petite pochette à rabat avec chaînette amovible, pour les soirées. Coloris : Rose laurier. Matière : Cuir grainé. Décor : place de village ombragée de platanes, fontaine en pierre, sol en calade. Le sac est le sujet principal, net et entièrement visible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pochette-croisette ») : même coupe, même longueur, même couleur exacte (rose laurier), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Cabas Cours Mirabeau · Sacs · 42 € 

Référence à joindre : `src/img-originales/portrait/cabas-cours-mirabeau.webp` · Modèle C · fiche : « Cabas Cours Mirabeau » — Le cabas de tous les jours, poche intérieure zippée et fond renforcé. Coloris : Olive. Matière : Toile de coton épaisse.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale, objet seul de face | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `cabas-cours-mirabeau-1-face.png` |
| Vue de côté ou ouvert | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `cabas-cours-mirabeau-2-cote.png` |
| Détail tressage, anse ou fermoir | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `cabas-cours-mirabeau-3-detail.png` |
| Porté en situation | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `cabas-cours-mirabeau-4-situation.png` |

**Vue principale, objet seul de face** (`cabas-cours-mirabeau-1-face.png`)

```text
Photographie produit e-commerce, format vertical. « Cabas Cours Mirabeau » — Le cabas de tous les jours, poche intérieure zippée et fond renforcé. Coloris : Olive. Matière : Toile de coton épaisse. Posé seul, de face, sur un bloc de pierre calcaire clair, anses dressées, centré avec de l’air autour. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« cabas-cours-mirabeau ») : même coupe, même longueur, même couleur exacte (olive), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de côté ou ouvert** (`cabas-cours-mirabeau-2-cote.png`)

```text
Même séance, même éclairage, même fond. Le même sac exactement : « Cabas Cours Mirabeau » — Le cabas de tous les jours, poche intérieure zippée et fond renforcé. Coloris : Olive. Matière : Toile de coton épaisse. Vu de trois-quarts, légèrement ouvert pour montrer l’intérieur et la profondeur, sans contenu de marque. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« cabas-cours-mirabeau ») : même coupe, même longueur, même couleur exacte (olive), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail tressage, anse ou fermoir** (`cabas-cours-mirabeau-3-detail.png`)

```text
Gros plan macro, format vertical, sur le même sac : « Cabas Cours Mirabeau » — Le cabas de tous les jours, poche intérieure zippée et fond renforcé. Coloris : Olive. Matière : Toile de coton épaisse. Cadrer l’attache de l’anse ou le tressage pour montrer la matière (toile de coton épaisse) et la qualité des finitions. Lumière rasante douce. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« cabas-cours-mirabeau ») : même coupe, même longueur, même couleur exacte (olive), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation** (`cabas-cours-mirabeau-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles, tenue simple en lin blanc cassé, porte à l’épaule ou à la main exactement le même sac : « Cabas Cours Mirabeau » — Le cabas de tous les jours, poche intérieure zippée et fond renforcé. Coloris : Olive. Matière : Toile de coton épaisse. Décor : place de village ombragée de platanes, fontaine en pierre, sol en calade. Le sac est le sujet principal, net et entièrement visible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« cabas-cours-mirabeau ») : même coupe, même longueur, même couleur exacte (olive), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Pochette Riviera · Sacs · 39 € 

Référence à joindre : `src/img-originales/portrait/pochette-riviera.webp` · Modèle D · fiche : « Pochette Riviera » — Une pochette rayée jaune et blanc, comme les transats de plage. Coloris : Rayé mimosa. Matière : Toile enduite.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale, objet seul de face | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pochette-riviera-1-face.png` |
| Vue de côté ou ouvert | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pochette-riviera-2-cote.png` |
| Détail tressage, anse ou fermoir | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pochette-riviera-3-detail.png` |
| Porté en situation | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `pochette-riviera-4-situation.png` |

**Vue principale, objet seul de face** (`pochette-riviera-1-face.png`)

```text
Photographie produit e-commerce, format vertical. « Pochette Riviera » — Une pochette rayée jaune et blanc, comme les transats de plage. Coloris : Rayé mimosa. Matière : Toile enduite. Posé seul, de face, sur un bloc de pierre calcaire clair, anses dressées, centré avec de l’air autour. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pochette-riviera ») : même coupe, même longueur, même couleur exacte (rayé mimosa), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Vue de côté ou ouvert** (`pochette-riviera-2-cote.png`)

```text
Même séance, même éclairage, même fond. Le même sac exactement : « Pochette Riviera » — Une pochette rayée jaune et blanc, comme les transats de plage. Coloris : Rayé mimosa. Matière : Toile enduite. Vu de trois-quarts, légèrement ouvert pour montrer l’intérieur et la profondeur, sans contenu de marque. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pochette-riviera ») : même coupe, même longueur, même couleur exacte (rayé mimosa), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail tressage, anse ou fermoir** (`pochette-riviera-3-detail.png`)

```text
Gros plan macro, format vertical, sur le même sac : « Pochette Riviera » — Une pochette rayée jaune et blanc, comme les transats de plage. Coloris : Rayé mimosa. Matière : Toile enduite. Cadrer l’attache de l’anse ou le tressage pour montrer la matière (toile enduite) et la qualité des finitions. Lumière rasante douce. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pochette-riviera ») : même coupe, même longueur, même couleur exacte (rayé mimosa), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté en situation** (`pochette-riviera-4-situation.png`)

```text
Photographie de campagne, format vertical. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme, tenue simple en lin blanc cassé, porte à l’épaule ou à la main exactement le même sac : « Pochette Riviera » — Une pochette rayée jaune et blanc, comme les transats de plage. Coloris : Rayé mimosa. Matière : Toile enduite. Décor : place de village ombragée de platanes, fontaine en pierre, sol en calade. Le sac est le sujet principal, net et entièrement visible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« pochette-riviera ») : même coupe, même longueur, même couleur exacte (rayé mimosa), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Capeline Soleil · Accessoires · 45 € 

Référence à joindre : `src/img-originales/portrait/capeline-soleil.webp` · Modèle A · fiche : « Capeline Soleil » — Une capeline à large bord qui protège vraiment du soleil de midi. Coloris : Paille et ruban rose. Matière : Paille naturelle.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale, objet seul | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `capeline-soleil-1-face.png` |
| Autre angle | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `capeline-soleil-2-angle.png` |
| Détail de fabrication | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `capeline-soleil-3-detail.png` |
| Porté | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `capeline-soleil-4-porte.png` |

**Vue principale, objet seul** (`capeline-soleil-1-face.png`)

```text
Photographie produit e-commerce, format vertical. « Capeline Soleil » — Une capeline à large bord qui protège vraiment du soleil de midi. Coloris : Paille et ruban rose. Matière : Paille naturelle. Présenté seul sur une étoffe de lin naturel froissée posée sur une pierre claire, vue de face légèrement plongeante, centré avec de l’air autour. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« capeline-soleil ») : même coupe, même longueur, même couleur exacte (paille et ruban rose), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Autre angle** (`capeline-soleil-2-angle.png`)

```text
Même séance, même éclairage, même fond. Exactement le même objet : « Capeline Soleil » — Une capeline à large bord qui protège vraiment du soleil de midi. Coloris : Paille et ruban rose. Matière : Paille naturelle. Vu sous un autre angle (profil ou dessus) pour montrer sa forme et ses dimensions. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« capeline-soleil ») : même coupe, même longueur, même couleur exacte (paille et ruban rose), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail de fabrication** (`capeline-soleil-3-detail.png`)

```text
Gros plan macro, format vertical, sur le même objet : « Capeline Soleil » — Une capeline à large bord qui protège vraiment du soleil de midi. Coloris : Paille et ruban rose. Matière : Paille naturelle. Cadrer un détail (tressage, ruban, fermoir, couture ou surface) pour montrer la matière (paille naturelle). Lumière rasante douce. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« capeline-soleil ») : même coupe, même longueur, même couleur exacte (paille et ruban rose), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté** (`capeline-soleil-4-porte.png`)

```text
Photographie de campagne, format vertical, cadrage serré buste ou visage. Modèle A : femme d’environ 30 ans, peau mate dorée, cheveux châtains ondulés mi-longs, taille 38, allure naturelle et souriante sans exagération porte exactement le même accessoire : « Capeline Soleil » — Une capeline à large bord qui protège vraiment du soleil de midi. Coloris : Paille et ruban rose. Matière : Paille naturelle. Tenue simple en lin blanc cassé. Décor : terrasse en pierre au-dessus de la mer, lumière dorée de fin de journée. L’accessoire est le sujet, net et entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« capeline-soleil ») : même coupe, même longueur, même couleur exacte (paille et ruban rose), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Chapeau Saintes-Maries · Accessoires · 49 € 

Référence à joindre : `src/img-originales/portrait/chapeau-saintes-maries.webp` · Modèle B · fiche : « Chapeau Saintes-Maries » — Bord moyen et ruban marine, le chapeau qui tient même quand ça souffle. Coloris : Paille claire et ruban marine. Matière : Paille naturelle.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale, objet seul | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `chapeau-saintes-maries-1-face.png` |
| Autre angle | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `chapeau-saintes-maries-2-angle.png` |
| Détail de fabrication | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `chapeau-saintes-maries-3-detail.png` |
| Porté | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `chapeau-saintes-maries-4-porte.png` |

**Vue principale, objet seul** (`chapeau-saintes-maries-1-face.png`)

```text
Photographie produit e-commerce, format vertical. « Chapeau Saintes-Maries » — Bord moyen et ruban marine, le chapeau qui tient même quand ça souffle. Coloris : Paille claire et ruban marine. Matière : Paille naturelle. Présenté seul sur une étoffe de lin naturel froissée posée sur une pierre claire, vue de face légèrement plongeante, centré avec de l’air autour. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« chapeau-saintes-maries ») : même coupe, même longueur, même couleur exacte (paille claire et ruban marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Autre angle** (`chapeau-saintes-maries-2-angle.png`)

```text
Même séance, même éclairage, même fond. Exactement le même objet : « Chapeau Saintes-Maries » — Bord moyen et ruban marine, le chapeau qui tient même quand ça souffle. Coloris : Paille claire et ruban marine. Matière : Paille naturelle. Vu sous un autre angle (profil ou dessus) pour montrer sa forme et ses dimensions. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« chapeau-saintes-maries ») : même coupe, même longueur, même couleur exacte (paille claire et ruban marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail de fabrication** (`chapeau-saintes-maries-3-detail.png`)

```text
Gros plan macro, format vertical, sur le même objet : « Chapeau Saintes-Maries » — Bord moyen et ruban marine, le chapeau qui tient même quand ça souffle. Coloris : Paille claire et ruban marine. Matière : Paille naturelle. Cadrer un détail (tressage, ruban, fermoir, couture ou surface) pour montrer la matière (paille naturelle). Lumière rasante douce. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« chapeau-saintes-maries ») : même coupe, même longueur, même couleur exacte (paille claire et ruban marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté** (`chapeau-saintes-maries-4-porte.png`)

```text
Photographie de campagne, format vertical, cadrage serré buste ou visage. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même accessoire : « Chapeau Saintes-Maries » — Bord moyen et ruban marine, le chapeau qui tient même quand ça souffle. Coloris : Paille claire et ruban marine. Matière : Paille naturelle. Tenue simple en lin blanc cassé. Décor : terrasse en pierre au-dessus de la mer, lumière dorée de fin de journée. L’accessoire est le sujet, net et entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« chapeau-saintes-maries ») : même coupe, même longueur, même couleur exacte (paille claire et ruban marine), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Foulard Cigalon · Accessoires · 29 € 

Référence à joindre : `src/img-originales/portrait/foulard-cigalon.webp` · Modèle C · fiche : « Foulard Cigalon » — À nouer dans les cheveux, autour du cou ou sur l’anse d’un panier. Coloris : Ciel fleuri. Matière : Soie et coton.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale, objet seul | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `foulard-cigalon-1-face.png` |
| Autre angle | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `foulard-cigalon-2-angle.png` |
| Détail de fabrication | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `foulard-cigalon-3-detail.png` |
| Porté | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `foulard-cigalon-4-porte.png` |

**Vue principale, objet seul** (`foulard-cigalon-1-face.png`)

```text
Photographie produit e-commerce, format vertical. « Foulard Cigalon » — À nouer dans les cheveux, autour du cou ou sur l’anse d’un panier. Coloris : Ciel fleuri. Matière : Soie et coton. Présenté seul sur une étoffe de lin naturel froissée posée sur une pierre claire, vue de face légèrement plongeante, centré avec de l’air autour. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« foulard-cigalon ») : même coupe, même longueur, même couleur exacte (ciel fleuri), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Autre angle** (`foulard-cigalon-2-angle.png`)

```text
Même séance, même éclairage, même fond. Exactement le même objet : « Foulard Cigalon » — À nouer dans les cheveux, autour du cou ou sur l’anse d’un panier. Coloris : Ciel fleuri. Matière : Soie et coton. Vu sous un autre angle (profil ou dessus) pour montrer sa forme et ses dimensions. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« foulard-cigalon ») : même coupe, même longueur, même couleur exacte (ciel fleuri), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail de fabrication** (`foulard-cigalon-3-detail.png`)

```text
Gros plan macro, format vertical, sur le même objet : « Foulard Cigalon » — À nouer dans les cheveux, autour du cou ou sur l’anse d’un panier. Coloris : Ciel fleuri. Matière : Soie et coton. Cadrer un détail (tressage, ruban, fermoir, couture ou surface) pour montrer la matière (soie et coton). Lumière rasante douce. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« foulard-cigalon ») : même coupe, même longueur, même couleur exacte (ciel fleuri), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté** (`foulard-cigalon-4-porte.png`)

```text
Photographie de campagne, format vertical, cadrage serré buste ou visage. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même accessoire : « Foulard Cigalon » — À nouer dans les cheveux, autour du cou ou sur l’anse d’un panier. Coloris : Ciel fleuri. Matière : Soie et coton. Tenue simple en lin blanc cassé. Décor : terrasse en pierre au-dessus de la mer, lumière dorée de fin de journée. L’accessoire est le sujet, net et entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« foulard-cigalon ») : même coupe, même longueur, même couleur exacte (ciel fleuri), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Foulard Calisson · Accessoires · 25 € 

Référence à joindre : `src/img-originales/portrait/foulard-calisson.webp` · Modèle D · fiche : « Foulard Calisson » — Un carré de coton vichy jaune, doux et facile à laver. Coloris : Vichy jaune. Matière : 100 % coton.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale, objet seul | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `foulard-calisson-1-face.png` |
| Autre angle | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `foulard-calisson-2-angle.png` |
| Détail de fabrication | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `foulard-calisson-3-detail.png` |
| Porté | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `foulard-calisson-4-porte.png` |

**Vue principale, objet seul** (`foulard-calisson-1-face.png`)

```text
Photographie produit e-commerce, format vertical. « Foulard Calisson » — Un carré de coton vichy jaune, doux et facile à laver. Coloris : Vichy jaune. Matière : 100 % coton. Présenté seul sur une étoffe de lin naturel froissée posée sur une pierre claire, vue de face légèrement plongeante, centré avec de l’air autour. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« foulard-calisson ») : même coupe, même longueur, même couleur exacte (vichy jaune), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Autre angle** (`foulard-calisson-2-angle.png`)

```text
Même séance, même éclairage, même fond. Exactement le même objet : « Foulard Calisson » — Un carré de coton vichy jaune, doux et facile à laver. Coloris : Vichy jaune. Matière : 100 % coton. Vu sous un autre angle (profil ou dessus) pour montrer sa forme et ses dimensions. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« foulard-calisson ») : même coupe, même longueur, même couleur exacte (vichy jaune), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail de fabrication** (`foulard-calisson-3-detail.png`)

```text
Gros plan macro, format vertical, sur le même objet : « Foulard Calisson » — Un carré de coton vichy jaune, doux et facile à laver. Coloris : Vichy jaune. Matière : 100 % coton. Cadrer un détail (tressage, ruban, fermoir, couture ou surface) pour montrer la matière (100 % coton). Lumière rasante douce. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« foulard-calisson ») : même coupe, même longueur, même couleur exacte (vichy jaune), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté** (`foulard-calisson-4-porte.png`)

```text
Photographie de campagne, format vertical, cadrage serré buste ou visage. Modèle D : femme d’environ 25 ans, peau olive, longs cheveux noirs lisses, taille 36, expression calme porte exactement le même accessoire : « Foulard Calisson » — Un carré de coton vichy jaune, doux et facile à laver. Coloris : Vichy jaune. Matière : 100 % coton. Tenue simple en lin blanc cassé. Décor : terrasse en pierre au-dessus de la mer, lumière dorée de fin de journée. L’accessoire est le sujet, net et entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« foulard-calisson ») : même coupe, même longueur, même couleur exacte (vichy jaune), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Lunettes Côte d’Azur · Accessoires · 59 € 

Référence à joindre : `src/img-originales/portrait/lunettes-cote-d-azur.webp` · Modèle B · fiche : « Lunettes Côte d’Azur » — Monture ronde écaille et verres fumés, protection UV 400. Coloris : Écaille. Matière : Acétate, verres catégorie 3.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale, objet seul | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `lunettes-cote-d-azur-1-face.png` |
| Autre angle | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `lunettes-cote-d-azur-2-angle.png` |
| Détail de fabrication | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `lunettes-cote-d-azur-3-detail.png` |
| Porté | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `lunettes-cote-d-azur-4-porte.png` |

**Vue principale, objet seul** (`lunettes-cote-d-azur-1-face.png`)

```text
Photographie produit e-commerce, format vertical. « Lunettes Côte d’Azur » — Monture ronde écaille et verres fumés, protection UV 400. Coloris : Écaille. Matière : Acétate, verres catégorie 3. Présenté seul sur une étoffe de lin naturel froissée posée sur une pierre claire, vue de face légèrement plongeante, centré avec de l’air autour. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« lunettes-cote-d-azur ») : même coupe, même longueur, même couleur exacte (écaille), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Autre angle** (`lunettes-cote-d-azur-2-angle.png`)

```text
Même séance, même éclairage, même fond. Exactement le même objet : « Lunettes Côte d’Azur » — Monture ronde écaille et verres fumés, protection UV 400. Coloris : Écaille. Matière : Acétate, verres catégorie 3. Vu sous un autre angle (profil ou dessus) pour montrer sa forme et ses dimensions. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« lunettes-cote-d-azur ») : même coupe, même longueur, même couleur exacte (écaille), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail de fabrication** (`lunettes-cote-d-azur-3-detail.png`)

```text
Gros plan macro, format vertical, sur le même objet : « Lunettes Côte d’Azur » — Monture ronde écaille et verres fumés, protection UV 400. Coloris : Écaille. Matière : Acétate, verres catégorie 3. Cadrer un détail (tressage, ruban, fermoir, couture ou surface) pour montrer la matière (acétate, verres catégorie 3). Lumière rasante douce. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« lunettes-cote-d-azur ») : même coupe, même longueur, même couleur exacte (écaille), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté** (`lunettes-cote-d-azur-4-porte.png`)

```text
Photographie de campagne, format vertical, cadrage serré buste ou visage. Modèle B : femme d’environ 35 ans, peau brun foncé, cheveux bouclés naturels attachés en chignon bas, taille 40, port de tête élégant porte exactement le même accessoire : « Lunettes Côte d’Azur » — Monture ronde écaille et verres fumés, protection UV 400. Coloris : Écaille. Matière : Acétate, verres catégorie 3. Tenue simple en lin blanc cassé. Décor : terrasse en pierre au-dessus de la mer, lumière dorée de fin de journée. L’accessoire est le sujet, net et entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« lunettes-cote-d-azur ») : même coupe, même longueur, même couleur exacte (écaille), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

### Sandales Camargue · Accessoires · 69 € 

Référence à joindre : `src/img-originales/portrait/sandales-camargue.webp` · Modèle C · fiche : « Sandales Camargue » — Sandales plates à deux brides en cuir naturel, qui se patinent avec l’été. Coloris : Cuir naturel. Matière : Cuir tanné végétal.

| Vue | Priorité | Format | Résolution à fournir | Fichier attendu |
|---|---|---|---|---|
| Vue principale, objet seul | P2 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `sandales-camargue-1-face.png` |
| Autre angle | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `sandales-camargue-2-angle.png` |
| Détail de fabrication | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `sandales-camargue-3-detail.png` |
| Porté | P3 | Portrait 2:3, recadré en 3:4 | 1024 × 1536 | `sandales-camargue-4-porte.png` |

**Vue principale, objet seul** (`sandales-camargue-1-face.png`)

```text
Photographie produit e-commerce, format vertical. « Sandales Camargue » — Sandales plates à deux brides en cuir naturel, qui se patinent avec l’été. Coloris : Cuir naturel. Matière : Cuir tanné végétal. Présenté seul sur une étoffe de lin naturel froissée posée sur une pierre claire, vue de face légèrement plongeante, centré avec de l’air autour. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« sandales-camargue ») : même coupe, même longueur, même couleur exacte (cuir naturel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Autre angle** (`sandales-camargue-2-angle.png`)

```text
Même séance, même éclairage, même fond. Exactement le même objet : « Sandales Camargue » — Sandales plates à deux brides en cuir naturel, qui se patinent avec l’été. Coloris : Cuir naturel. Matière : Cuir tanné végétal. Vu sous un autre angle (profil ou dessus) pour montrer sa forme et ses dimensions. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« sandales-camargue ») : même coupe, même longueur, même couleur exacte (cuir naturel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Détail de fabrication** (`sandales-camargue-3-detail.png`)

```text
Gros plan macro, format vertical, sur le même objet : « Sandales Camargue » — Sandales plates à deux brides en cuir naturel, qui se patinent avec l’été. Coloris : Cuir naturel. Matière : Cuir tanné végétal. Cadrer un détail (tressage, ruban, fermoir, couture ou surface) pour montrer la matière (cuir tanné végétal). Lumière rasante douce. Studio photo : fond continu uni couleur sable chaud (proche de #D9C3A0), sol du même ton sans raccord visible, lumière naturelle douce venant d’une grande fenêtre à gauche, ombre portée légère et réaliste au sol. Rendu photographie argentique moyen format, grain fin, couleurs naturelles légèrement chaudes, netteté réaliste, aucune retouche excessive de la peau. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« sandales-camargue ») : même coupe, même longueur, même couleur exacte (cuir naturel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

**Porté** (`sandales-camargue-4-porte.png`)

```text
Photographie de campagne, format vertical, cadrage serré buste ou pieds et chevilles. Modèle C : femme d’environ 45 ans, peau claire légèrement hâlée, cheveux blond cendré coupés au carré, taille 42, quelques rides d’expression visibles porte exactement le même modèle : « Sandales Camargue » — Sandales plates à deux brides en cuir naturel, qui se patinent avec l’été. Coloris : Cuir naturel. Matière : Cuir tanné végétal. Tenue simple en lin blanc cassé. Décor : terrasse en pierre au-dessus de la mer, lumière dorée de fin de journée. L’accessoire est le sujet, net et entièrement lisible. Rendu photographie argentique 35 mm de campagne de mode méditerranéenne : lumière naturelle du sud de la France, grain visible mais fin, couleurs chaudes et authentiques, ciel bleu profond, aucune saturation artificielle. Le vêtement doit être STRICTEMENT identique à l’image de référence jointe (« sandales-camargue ») : même coupe, même longueur, même couleur exacte (cuir naturel), même motif à la même échelle, mêmes bretelles, cols, boutons, coutures et finitions. Ne rien ajouter, ne rien inventer. Interdits : aucun texte, aucun logo, aucune marque, aucun filigrane, aucune signature ; mains, doigts et pieds anatomiquement corrects ; pas de bijoux ni d’accessoires non mentionnés ; aucune personne réelle ou célèbre.
```

## Livraison

- **Format** : PNG ou JPEG tels que fournis par ChatGPT (portrait 1024 × 1536, paysage 1536 × 1024, carré 1024 × 1024). Ne pas recompresser.
- **Dossiers** : lot 1 dans `src/img-originales/campagne/`, lots 2 et 3 dans `src/img-originales/produits/`.
- **Noms** : exactement ceux indiqués (par exemple `robe-calanque-1-face.png`). Je m’occupe ensuite du recadrage (3:4 pour les produits, 16:9 pour le hero ordinateur), des formats WebP en plusieurs largeurs, des textes alternatifs et de l’image de partage 1200 × 630.
- **Limite connue** : ChatGPT fournit au plus 1536 px sur le grand côté. Le hero ordinateur sera légèrement agrandi sur les écrans de 1920 px ; le grain argentique masque bien cet agrandissement. Le zoom des fiches produits sera limité à environ 1,5 fois.
