// Gabarits partagés par toutes les pages : <head>, en-tête, pied de page, carte produit.
import { matieres } from './filtres.mjs';
export const SITE = 'https://vibe-du-sud.fr';
export const IMAGE_PARTAGE = `${SITE}/assets/img/vibe-du-sud-mode-femme-marseille.jpg`;

export const echapper = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const prix = (n) => `${n.toFixed(2).replace('.', ',')}\u00a0€`;
export const minuscule = (s) => s[0].toLowerCase() + s.slice(1);
export const urlProduit = (p) => `/boutique/${p.categorie}/${p.slug}/`;
export const img = (slug, largeur) => `/assets/img/${slug}-${largeur}w.webp`;
// Carte 3:4 : si la photo n'est pas au même format, le point de cadrage garde la tête (par défaut, haut de l'image)
const cadrage = (vue) => (vue && (vue.cadrage || Math.abs(vue.largeur / vue.hauteur - 0.75) > 0.01) ? ` style="object-position: ${vue.cadrage || '50% 15%'}"` : '');
export const altProduit = (p) => `${p.nom}, ${p.coloris.toLowerCase()} — ${p.matiere}`;
const json = (o) => `<script type="application/ld+json">${JSON.stringify(o, null, 2)}</script>`;

export function filAriane(etapes) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: etapes.map(([nom, url], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: nom,
      item: SITE + url,
    })),
  };
}

export function filArianeHtml(etapes) {
  const li = etapes.map(([nom, url], i) =>
    i === etapes.length - 1
      ? `          <li><span aria-current="page">${echapper(nom)}</span></li>`
      : `          <li><a href="${url}">${echapper(nom)}</a></li>`,
  );
  return `      <nav class="breadcrumb" aria-label="Fil d’Ariane">
        <ol>
${li.join('\n')}
        </ol>
      </nav>`;
}

/** page : { url, titre, description, robots, canonique, ogType, ogImage, prechargerImage, donneesStructurees } */
function tete(page, v) {
  const titre = echapper(page.titre);
  const desc = echapper(page.description);
  const canon = page.canonique !== false;
  const ogImage = page.ogImage || IMAGE_PARTAGE;
  const pre = page.prechargerImage;
  return `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${titre}</title>
    <meta name="description" content="${desc}">
    <meta name="robots" content="${page.robots || 'index, follow, max-image-preview:large'}">
${canon ? `    <link rel="canonical" href="${SITE}${page.url}">\n` : ''}
    <link rel="icon" href="/favicon.ico" sizes="48x48">
    <link rel="icon" href="/assets/icons/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">
    <link rel="manifest" href="/site.webmanifest">
    <meta name="theme-color" content="#faf5eb">

    <meta property="og:type" content="${page.ogType || 'website'}">
    <meta property="og:site_name" content="Vibe du Sud">
    <meta property="og:locale" content="fr_FR">
    <meta property="og:title" content="${titre}">
    <meta property="og:description" content="${desc}">
${canon ? `    <meta property="og:url" content="${SITE}${page.url}">\n` : ''}    <meta property="og:image" content="${ogImage}">
${ogImage === IMAGE_PARTAGE ? '    <meta property="og:image:width" content="1200">\n    <meta property="og:image:height" content="630">\n' : ''}    <meta name="twitter:card" content="summary_large_image">

    <link rel="preload" href="/assets/fonts/cormorant-garamond-latin-500.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/assets/fonts/manrope-latin-400.woff2" as="font" type="font/woff2" crossorigin>
${[pre, page.prechargerImageMobile].filter(Boolean).map((i) => `    <link rel="preload" as="image" href="${i.href}" imagesrcset="${i.srcset}" imagesizes="${i.sizes}"${i.type ? ` type="${i.type}"` : ''}${i.media ? ` media="${i.media}"` : ''} fetchpriority="high">\n`).join('')}    <link rel="stylesheet" href="/assets/css/style.min.css?v=${v.css}">
    <script>document.documentElement.classList.add('js')</script>
    <script src="/assets/js/main.min.js?v=${v.js}" defer></script>
${(page.donneesStructurees || []).map((o) => '    ' + json(o)).join('\n')}
  </head>`;
}

const icone = (nom, classe = '') => `<svg class="icon${classe ? ' ' + classe : ''}" aria-hidden="true"><use href="/assets/icons/sprite.svg#${nom}"></use></svg>`;
export const MENTION_DEMO = 'Boutique de démonstration réalisée par Phénix Dev. Aucun achat ni paiement réel n’est possible.';

const LOGO = `<svg class="logo__mark" viewBox="0 0 40 40" aria-hidden="true">
            <g stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
              <path d="M20 4 V8" /><path d="M8.7 8.7 L11.5 11.5" /><path d="M31.3 8.7 L28.5 11.5" /><path d="M3 18 H7" /><path d="M33 18 H37" />
            </g>
            <path d="M9.5 22 A10.5 10.5 0 0 1 30.5 22 Z" fill="currentColor" />
            <path d="M2 27.5 q4.5 -3 9 0 t9 0 t9 0 t9 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            <path d="M6.5 33 q4.5 -3 9 0 t9 0 t9 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
          <span class="logo__text">Vibe <em>du</em> Sud</span>`;

function entete(page, categories) {
  const actif = (url) => (url === page.navActive ? ' aria-current="page"' : '');
  const lien = (url, nom) => `<a href="${url}" class="site-nav__link"${actif(url)}>${nom}</a>`;
  const sousMenu = [['/boutique/', 'Toute la collection'], ...categories.map((c) => [`/boutique/${c.slug}/`, echapper(c.nom)])]
    .map(([url, nom]) => `              <li><a href="${url}"${actif(url)}>${nom}</a></li>`)
    .join('\n');
  return `    <header class="site-header"${page.enteteTransparente ? ' data-transparent' : ''}>
      <p class="site-header__annonce"><span class="site-header__livraison">Livraison offerte dès 80 €</span><span class="site-header__sep" aria-hidden="true">·</span><span class="site-header__demo">Boutique de démonstration Phénix Dev, aucun achat réel</span></p>
      <nav class="site-nav" aria-label="Navigation principale">
        <button type="button" class="site-nav__toggle" data-menu-toggle aria-expanded="false" aria-controls="menu-principal" aria-label="Ouvrir le menu">${icone('menu', 'icon--menu')}${icone('fermer', 'icon--fermer')}</button>
        <ul class="site-nav__links" id="menu-principal">
          <li>${lien('/boutique/nouveautes/', 'Nouveautés')}</li>
          <li class="site-nav__groupe">
            <button type="button" class="site-nav__link" data-submenu-toggle aria-expanded="false" aria-controls="sous-menu-collection">Collection<span class="site-nav__chevron" aria-hidden="true"></span></button>
            <ul class="site-nav__sous-menu" id="sous-menu-collection">
${sousMenu}
            </ul>
          </li>
          <li>${lien('/boutique/robes/', 'Robes')}</li>
          <li>${lien('/boutique/maillots-de-bain/', 'Maillots de bain')}</li>
          <li>${lien('/a-propos/', 'Notre histoire')}</li>
        </ul>
        <a href="/" class="site-nav__home logo" aria-label="Vibe du Sud, accueil">
          ${LOGO}
        </a>
        <div class="site-nav__actions">
          <a href="/boutique/#recherche" class="site-nav__icon" data-recherche-ouvrir aria-haspopup="dialog" aria-label="Rechercher">${icone('recherche')}</a>
          <a href="/favoris/" class="site-nav__icon" data-fav-link aria-label="Favoris"${actif('/favoris/')}>${icone('coeur', 'icon--coeur')}<span class="site-nav__count" data-fav-count hidden></span></a>
          <button type="button" class="site-nav__icon" data-cart-open aria-label="Ouvrir le panier">${icone('sac')}<span class="site-nav__count" data-cart-count hidden></span></button>
        </div>
      </nav>
    </header>`;
}

function pied(categories) {
  const liste = (liens) => liens.map(([url, nom]) => `              <li><a href="${url}">${nom}</a></li>`).join('\n');
  return `    <footer class="site-footer">
      <div class="site-footer__haut">
        <section class="newsletter" aria-labelledby="newsletter-titre">
          <h2 id="newsletter-titre" class="newsletter__titre title-display">Des nouvelles <em>du Sud</em></h2>
          <p class="newsletter__texte">Les nouvelles pièces et les carnets d’été, une fois par mois.</p>
          <form class="newsletter__form" data-newsletter novalidate>
            <label for="newsletter-email">Adresse e-mail</label>
            <div class="newsletter__champ">
              <input id="newsletter-email" name="email" type="email" autocomplete="email" required aria-describedby="newsletter-aide">
              <button type="submit" class="btn btn--dark">S’inscrire</button>
            </div>
            <p id="newsletter-aide" class="newsletter__aide">Inscription simulée : aucune adresse n’est enregistrée ni transmise.</p>
          </form>
        </section>

        <nav class="footer-nav" aria-label="Pied de page">
          <div>
            <h2 class="footer-nav__titre"><button type="button" class="footer-nav__bouton" data-accordeon aria-expanded="true" aria-controls="pied-collection">La collection<span class="footer-nav__chevron" aria-hidden="true"></span></button></h2>
            <ul class="footer-nav__list" id="pied-collection">
${liste([['/boutique/nouveautes/', 'Nouveautés'], ...categories.map((c) => [`/boutique/${c.slug}/`, echapper(c.nom)])])}
            </ul>
          </div>
          <div>
            <h2 class="footer-nav__titre"><button type="button" class="footer-nav__bouton" data-accordeon aria-expanded="true" aria-controls="pied-service">Service client<span class="footer-nav__chevron" aria-hidden="true"></span></button></h2>
            <ul class="footer-nav__list" id="pied-service">
${liste([['/contact/#livraison', 'Livraison'], ['/contact/#retours', 'Retours et échanges'], ['/contact/#guide-des-tailles', 'Guide des tailles'], ['/contact/', 'Nous écrire']])}
            </ul>
          </div>
          <div>
            <h2 class="footer-nav__titre"><button type="button" class="footer-nav__bouton" data-accordeon aria-expanded="true" aria-controls="pied-univers">Notre univers<span class="footer-nav__chevron" aria-hidden="true"></span></button></h2>
            <ul class="footer-nav__list" id="pied-univers">
${liste([['/a-propos/', 'Notre histoire'], ['/favoris/', 'Vos favoris']])}
            </ul>
          </div>
          <div class="footer-nav__demo">
            <h2 class="footer-nav__titre">Cette démonstration</h2>
            <p>Vibe du Sud est une marque fictive. ${MENTION_DEMO}</p>
            <ul class="footer-nav__list">
${liste([['/mentions-legales/', 'Mentions légales'], ['/politique-confidentialite/', 'Confidentialité']])}
            </ul>
          </div>
        </nav>
      </div>
      <div class="site-footer__bas">
        <a href="/" class="logo" aria-label="Vibe du Sud, accueil">
          ${LOGO}
        </a>
        <p>© <span data-year>2026</span> Vibe du Sud · Conception et réalisation <a href="https://phenixdev.fr" rel="noopener">Phénix Dev</a></p>
      </div>
    </footer>`;
}

/** Page complète : tête, en-tête commun, contenu principal, pied de page commun, tiroir du panier. */
// Référence des prix et tailles pour le panier : le navigateur ne garde que l'identifiant, la taille et la quantité
let catalogueCache;
function catalogueJson(produits) {
  catalogueCache ??= JSON.stringify(
    Object.fromEntries(produits.map((p) => [p.id, { nom: p.nom, prix: p.prix, tailles: p.tailles, coloris: p.coloris, image: img(p.photo, 480), url: urlProduit(p) }])),
  ).replace(/</g, '\\u003c');
  return catalogueCache;
}

export function miseEnPage(page, contenu, ctx) {
  return `${tete(page, ctx.versions)}
  <body>
    <a href="#contenu" class="skip-link">Aller au contenu</a>
${entete(page, ctx.categories)}

    <main id="contenu">
${contenu.replace(/\n+$/, '')}
    </main>

${pied(ctx.categories)}

    <script type="application/json" id="catalogue">${catalogueJson(ctx.produits)}</script>
    <dialog class="dialog dialog--drawer" id="panier" aria-label="Votre panier"></dialog>
    <dialog class="dialog dialog--recherche" id="recherche-site" aria-labelledby="recherche-titre">
      <div class="recherche">
        <form class="recherche__barre" role="search" action="/boutique/" data-recherche-form>
          <h2 id="recherche-titre" class="visually-hidden">Rechercher une pièce</h2>
          <label for="recherche-champ" class="visually-hidden">Pièce, matière ou couleur</label>
          ${icone('recherche')}
          <input id="recherche-champ" name="q" type="search" placeholder="Robe en lin, raphia, marinière…" autocomplete="off" enterkeyhint="search">
          <button type="button" class="recherche__fermer" data-dialog-close aria-label="Fermer la recherche">${icone('fermer')}</button>
        </form>
        <div class="recherche__corps">
          <p class="recherche__statut" role="status" data-recherche-statut></p>
          <div class="recherche__suggestions" data-recherche-suggestions>
            <p class="recherche__libelle">Suggestions</p>
            <ul class="recherche__termes">
${['Lin', 'Raphia', 'Marinière', 'Vichy', 'Maillot', 'Sandales'].map((t) => `              <li><button type="button" data-recherche-terme>${t}</button></li>`).join('\n')}
            </ul>
          </div>
          <ul class="recherche__categories" data-recherche-categories hidden></ul>
          <ul class="recherche__resultats" data-recherche-resultats></ul>
          <p class="recherche__tout" data-recherche-tout hidden><a class="lien-fleche" href="/boutique/">Voir tous les résultats dans la collection</a></p>
        </div>
      </div>
    </dialog>
  </body>
</html>
`;
}

/**
 * Carte produit. options.sizes : attribut sizes de l'image ; options.chargement : 'lazy' (défaut) ou 'eager' ;
 * options.prioritaire : image chargée en priorité (premier produit visible).
 * p.vueSurvol (facultatif) : nom de base d'une deuxième photo du même article, affichée au survol sur ordinateur.
 */
export function carteProduit(p, ctx, titre = 'h3', options = {}) {
  const url = urlProduit(p);
  const nomCat = ctx.categories.find((c) => c.slug === p.categorie).nom;
  const unique = p.tailles[0] === 'Taille unique';
  const nom = echapper(p.nom);
  const tailles = options.sizes || '(max-width: 640px) 50vw, (max-width: 1020px) 33vw, 25vw';
  const variantes = unique ? 'Taille unique' : `${p.tailles.length} ${p.categorie === 'accessoires' ? 'pointures' : 'tailles'}`;
  return `          <article class="product-card" data-product-card data-id="${p.id}" data-name="${nom}" data-price="${p.prix}" data-color="${echapper(p.coloris)}" data-image="${img(p.photo, 480)}" data-url="${url}" data-sizes="${echapper(p.tailles.join('|'))}" data-search="${echapper(`${p.nom} ${p.coloris} ${p.matiere} ${nomCat}`)}" data-categorie="${p.categorie}" data-teintes="${p.teintes.join(' ')}" data-matieres="${matieres(p).join(' ')}"${p.nouveau ? ' data-nouveau' : ''}>
            <div class="product-card__media">
              <a href="${url}" class="product-card__image" tabindex="-1" aria-hidden="true">
                <img class="media" src="${img(p.photo, 896)}" srcset="${img(p.photo, 480)} 480w, ${img(p.photo, 896)} 896w" sizes="${tailles}" width="896" height="1200" alt="${echapper(altProduit(p))}"${cadrage(p.vues?.[0])} loading="${options.chargement || 'lazy'}"${options.prioritaire ? ' fetchpriority="high"' : ''} decoding="async">
${p.vueSurvol ? `                <img class="media media--survol" src="${img(p.vueSurvol, 896)}" srcset="${img(p.vueSurvol, 480)} 480w, ${img(p.vueSurvol, 896)} 896w" sizes="${tailles}" width="896" height="1200" alt="" loading="lazy" decoding="async">\n` : ''}
              </a>
${p.nouveau ? '              <span class="product-card__badge">Nouveau</span>\n' : ''}              <button type="button" class="product-card__fav" data-fav="${p.slug}" aria-pressed="false" aria-label="Ajouter ${nom} aux favoris"><svg class="icon icon--coeur" aria-hidden="true"><use href="/assets/icons/sprite.svg#coeur"></use></svg></button>
              <button type="button" class="product-card__add" data-quick-add aria-label="${unique ? `Ajouter ${nom} au panier"` : `Ajout rapide de ${nom}" aria-expanded="false"`}><svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#plus"></use></svg></button>
            </div>
            <div class="product-card__info">
              <${titre} class="product-card__name"><a href="${url}">${nom}</a></${titre}>
              <p class="product-card__price">${prix(p.prix)}</p>
            </div>
            <p class="product-card__meta">${echapper(p.coloris)} · ${variantes}</p>
          </article>`;
}

