# Vibe du Sud

Site de Vibe du Sud (vibe-du-sud.fr), marque de prêt-à-porter féminin née à Marseille.

Le site est **entièrement statique** : du HTML, un fichier CSS et un fichier JavaScript. Ni PHP, ni base de données, ni Node.js ne sont nécessaires sur le serveur. **Seul le dossier `public/` est mis en ligne.**

## Arborescence

```
vibe-du-sud/
├── public/                          ← seul dossier mis en ligne
│   ├── index.html                   → /
│   ├── boutique/
│   │   ├── index.html               → /boutique/              (les 43 pièces)
│   │   ├── nouveautes/index.html    → /boutique/nouveautes/
│   │   ├── robes/
│   │   │   ├── index.html           → /boutique/robes/        (une page par catégorie)
│   │   │   └── robe-calanque/
│   │   │       └── index.html       → /boutique/robes/robe-calanque/   (une page par produit)
│   │   └── hauts/, jupes-et-shorts/, pantalons/, maillots-de-bain/, sacs/, accessoires/
│   ├── a-propos/index.html          → notre histoire
│   ├── contact/index.html           → contact, FAQ livraison / retours, guide des tailles
│   ├── mentions-legales/index.html
│   ├── politique-confidentialite/index.html
│   ├── 404.html
│   ├── assets/
│   │   ├── css/style.min.css        ← compilé depuis src/scss (ne pas modifier à la main)
│   │   ├── js/main.min.js           ← compilé depuis src/js (ne pas modifier à la main)
│   │   ├── img/                     ← photos .webp, noms descriptifs, en 2 ou 3 largeurs
│   │   ├── video/                   ← vidéo de l'accueil (720 et 1280 px)
│   │   ├── fonts/                   ← polices .woff2 en local
│   │   └── icons/                   ← sprite.svg (icônes), favicon.svg, icônes du manifeste
│   ├── favicon.ico
│   ├── apple-touch-icon.png
│   ├── site.webmanifest
│   ├── robots.txt
│   ├── sitemap.xml
│   └── .htaccess                    ← HTTPS, redirections, cache, compression, sécurité
├── src/                             ← sources (jamais mises en ligne)
│   ├── donnees/                     ← source unique : produits.json (43 produits), categories.json
│   ├── gabarits/                    ← en-tête, pied de page, fiche produit, listes (communs à toutes les pages)
│   ├── pages/                       ← contenu des pages uniques (accueil, à propos, contact…) et pages.json
│   ├── build/                       ← generer.mjs (produit les pages de public/), verifier.mjs
│   ├── scss/
│   │   ├── base/                    ← variables, polices et typo, reset, animations, utilitaires
│   │   ├── layout/                  ← header, footer, grille
│   │   ├── components/              ← boutons, cartes, formulaires, panier, commande…
│   │   ├── pages/                   ← accueil, boutique, produit, à propos, contact…
│   │   └── main.scss
│   ├── js/
│   │   ├── main.js                  ← point d'entrée
│   │   └── modules/                 ← panier, commande, recherche, menu, vidéo…
│   └── img-originales/              ← photos d'origine, avant compression
│       ├── portrait/                (produits et visuels verticaux)
│       ├── paysage/                 (grands visuels horizontaux)
│       └── archives/                (anciennes versions)
├── .gitignore
├── package.json
└── README.md
```

## Installation

Il faut [Node.js](https://nodejs.org) 22 ou plus récent, uniquement sur votre ordinateur.

```bash
npm install
```

## Commandes

| Commande          | Rôle                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------ |
| `npm run dev`     | Compile, puis ouvre le site sur http://localhost:8080 et recompile à chaque modification.  |
| `npm run build`   | Compile `style.min.css` et `main.min.js`, puis génère les 59 pages HTML, le `sitemap.xml` et l'index de recherche (`assets/recherche.json`) à partir de `src/`. |
| `npm run verifier` | Contrôle les pages générées : adresses conservées, liens, images, prix et tailles, SEO, éléments du panier. |
| `npm test`        | Tests automatiques (recherche tolérante, sur les vrais produits).                          |
| `npm run images`  | Optimise les photos de `src/img-originales/` vers `public/assets/img/`.                     |
| `npm run format`  | Met en forme le SCSS et le JavaScript (Prettier).                                          |

Lancez toujours `npm run build` avant une mise en ligne.

## Mise en ligne (OVH, hébergement mutualisé)

**Avant chaque envoi : sauvegarder la version en ligne.** Avec FileZilla, téléchargez tout le contenu de `www/` (fichiers cachés compris) dans un dossier daté, par exemple `Vibe du sud - en ligne 2026-12-22`.

1. `npm run build`, puis `npm run verifier` et `npm test` : aucune erreur.
2. Avec FileZilla ou Cyberduck, envoyez **le contenu** de `public/` (pas le dossier lui-même) dans `www/`, en écrasant les fichiers existants.
3. Vérifiez que le fichier caché `.htaccess` est bien parti (FileZilla : Serveur › Forcer l'affichage des fichiers cachés).
4. Contrôle en ligne : accueil, une fiche, ajout au panier, commande simulée ; en-tête `X-Robots-Tag: noindex, follow` présent (`curl -I https://vibe-du-sud.fr/`).

Les fichiers retirés du projet restent sur le serveur tant qu'on ne les supprime pas : ils ne gênent pas, mais on peut les effacer de `www/` après la mise en ligne.

**Retour arrière** : renvoyez dans `www/` le dossier sauvegardé à l'étape préalable. Pour reconstruire une version précédente depuis Git : `git checkout <commit>` (par exemple le tag `sauvegarde-avant-v2-riviera`), `npm run build`, puis envoi de `public/`.

Le `.htaccess` force `https://vibe-du-sud.fr` (sans www), redirige les anciennes adresses (`/histoire` → `/a-propos/`) et envoie l'en-tête `X-Robots-Tag: noindex, follow` : **boutique de démonstration, rien n'est indexé**. Pour autoriser l'indexation, supprimez cette ligne.

## Démonstration

Vibe du Sud est une marque fictive, boutique de démonstration réalisée par Phénix Dev. La commande, le paiement, le formulaire de contact et la lettre d'information sont simulés : aucun champ bancaire, rien n'est enregistré ni envoyé. Seuls le panier et les favoris sont gardés dans le stockage local du navigateur. Les mentions légales et la politique de confidentialité contiennent des emplacements « à renseigner » (informations de Phénix Dev et de l'hébergeur).

## Modifier le site

**Les pages HTML de `public/` sont générées** : ne les modifiez pas à la main, elles seraient écrasées au prochain `npm run build`.

**Un produit** (prix, tailles, description, coloris…) : modifiez `src/donnees/produits.json`, puis `npm run build`. Fiche, cartes, listes, données structurées et sitemap sont mis à jour ensemble.

**Une page unique** (accueil, à propos, contact, mentions légales…) : son contenu est dans `src/pages/<page>.html`, son titre et sa description dans `src/pages/pages.json`.

**L'en-tête, le pied de page ou le menu** : un seul endroit, `src/gabarits/commun.mjs`.

**Le style** : modifiez les fichiers de `src/scss/`, puis `npm run build` (ou laissez tourner `npm run dev`).

**Le comportement** (panier, commande, recherche…) : modifiez `src/js/modules/`, puis `npm run build`. Les réglages de livraison sont dans `src/js/modules/config.js`. Le seuil de livraison offerte (80 €) est aussi écrit dans les pages : changez-le aux deux endroits.

**Ajouter un produit** :

1. Déposez sa photo (format portrait 3:4, JPEG, PNG ou WebP) dans `src/img-originales/portrait/`, nommée comme le produit : `robe-cassis.jpg`. Lancez `npm run images`.
2. Ajoutez-le dans `src/donnees/produits.json` (nouvel `id` et `sku`, `slug` identique au nom de la photo).
3. `npm run build`, puis `npm run verifier`.

**Champs facultatifs d'un produit** :

- `teintes` : familles de couleur pour le filtre « Couleur » (bleu, blanc, rose, jaune, vert, lavande, naturel). Les matières du filtre sont déduites de `matiere`.
- `vueSurvol` : nom de base de la photo affichée au survol des cartes. Par défaut, la vue de dos si elle existe.
- `cadrages` : point de cadrage par vue, quand une photo doit être recadrée (cartes du catalogue) : `{ "face": "50% 20%" }`. Par défaut `50% 15%`, pour ne jamais couper la tête.

**Vues des fiches** : quatre photos du **même article**, détectées automatiquement si elles existent dans `public/assets/img/` (en 480w et 896w) :
`<slug>-1-face` (silhouette entière, photo principale), `<slug>-2-dos`, `<slug>-3-detail` (gros plan matière), `<slug>-4-situation`. Déposez-les dans `src/img-originales/portrait/` puis lancez `npm run images`. Sans vue `1-face`, la photo actuelle `<slug>` reste la principale. Les dimensions réelles sont lues dans les fichiers : aucune photo n’est rognée sur la fiche.

**Fiches produits** : un gabarit unique, `src/gabarits/fiche-produit.mjs`, pour les 43 produits.

**Panier** : le navigateur ne garde que l'identifiant, la taille et la quantité ; prix, nom et photo sont relus dans le catalogue intégré aux pages. Un prix modifié dans le stockage du navigateur n'a donc aucun effet.

**Remplacer une photo** : les photos sont gardées un an en cache par les navigateurs. Donnez un **nouveau nom** à la nouvelle photo plutôt que d'écraser l'ancienne.

## Référencement (SEO)

- Une adresse propre et unique par page (`/boutique/robes/robe-calanque/`), avec URL canonique.
- Titre et meta description propres à chaque page, balises Open Graph pour le partage.
- Un seul `<h1>` par page, fil d'Ariane visible.
- Données structurées schema.org : `Organization` et `WebSite` (accueil), `Product` avec prix, stock, livraison et politique de retour (fiches produit), `CollectionPage` (catégories), `FAQPage` (contact), `BreadcrumbList` (toutes les pages).
- `sitemap.xml` avec les photos des produits, `robots.txt`.
- Tout le contenu est dans le HTML : rien ne dépend du JavaScript pour être lu par Google.
- Indexation coupée pendant la démonstration (`X-Robots-Tag` dans `.htaccess`) ; le reste est prêt pour une vraie boutique.
- Performance : photos WebP responsives (AVIF pour le hero mobile) (`srcset`) avec dimensions déclarées, photo principale préchargée, polices locales préchargées, CSS et JS minifiés, cache long et compression via `.htaccess`.

## À compléter

- **Mentions légales et confidentialité** : informations de Phénix Dev (forme juridique, SIREN, adresse, directeur de la publication, e-mail) et de l'hébergeur, marquées « à renseigner ».
- **Guide des tailles** : mesures indicatives, données de démonstration.
- Pour une vraie boutique : brancher un prestataire de paiement (Stripe Checkout…) dans `src/js/modules/commande.js`, un envoi réel dans `contact.js` et `newsletter.js`, rédiger de vraies mentions légales et CGV, puis retirer le noindex.
