// Gabarits partagés par toutes les pages : <head>, en-tête, pied de page, carte produit.
export const SITE = 'https://vibe-du-sud.fr';
export const IMAGE_PARTAGE = `${SITE}/assets/img/vibe-du-sud-mode-femme-marseille.jpg`;

export const echapper = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const prix = (n) => `${n.toFixed(2).replace('.', ',')}\u00a0€`;
export const minuscule = (s) => s[0].toLowerCase() + s.slice(1);
export const urlProduit = (p) => `/boutique/${p.categorie}/${p.slug}/`;
export const img = (slug, largeur) => `/assets/img/${slug}-${largeur}w.webp`;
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
    <meta name="theme-color" content="#ff5a3c">

    <meta property="og:type" content="${page.ogType || 'website'}">
    <meta property="og:site_name" content="Vibe du Sud">
    <meta property="og:locale" content="fr_FR">
    <meta property="og:title" content="${titre}">
    <meta property="og:description" content="${desc}">
${canon ? `    <meta property="og:url" content="${SITE}${page.url}">\n` : ''}    <meta property="og:image" content="${ogImage}">
${ogImage === IMAGE_PARTAGE ? '    <meta property="og:image:width" content="1200">\n    <meta property="og:image:height" content="630">\n' : ''}    <meta name="twitter:card" content="summary_large_image">

    <link rel="preload" href="/assets/fonts/ibm-plex-mono-latin-400.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/assets/fonts/unbounded-latin-900.woff2" as="font" type="font/woff2" crossorigin>
${pre ? `    <link rel="preload" as="image" href="${pre.href}" imagesrcset="${pre.srcset}" imagesizes="${pre.sizes}" fetchpriority="high">\n` : ''}    <link rel="stylesheet" href="/assets/css/style.min.css?v=${v.css}">
    <script>document.documentElement.classList.add('js')</script>
    <script src="/assets/js/main.min.js?v=${v.js}" defer></script>
${(page.donneesStructurees || []).map((o) => '    ' + json(o)).join('\n')}
  </head>`;
}

const NAV = [
  ['/boutique/', 'Boutique'],
  ['/boutique/nouveautes/', 'Nouveautés'],
  ['/boutique/robes/', 'Robes'],
  ['/boutique/maillots-de-bain/', 'Maillots'],
  ['/boutique/sacs/', 'Sacs'],
  ['/boutique/accessoires/', 'Accessoires'],
];
const ANNONCES = ['Livraison offerte dès 80 €', 'Retours gratuits sous 30 jours', 'Nouveau drop été 2026', 'Dessiné à Marseille'];
const defilant = (classe, items) => {
  const groupe = items
    .map((t) => `<span class="marquee__item">${t}<span class="marquee__star" aria-hidden="true">✺</span></span>`)
    .join('');
  return `<div class="marquee ${classe}"><div class="marquee__track"><span class="marquee__group">${groupe}</span><span class="marquee__group" aria-hidden="true">${groupe}</span></div></div>`;
};

function entete(page) {
  const liens = NAV.map(
    ([url, nom]) =>
      `          <li><a href="${url}" class="site-nav__link"${url === page.navActive ? ' aria-current="page"' : ''}>${nom}</a></li>`,
  ).join('\n');
  return `    <header class="site-header"${page.enteteTransparente ? ' data-transparent' : ''}>
      ${defilant('marquee--announcement', ANNONCES)}
      <nav class="site-nav" aria-label="Navigation principale">
        <a href="/" class="site-nav__home" aria-label="Vibe du Sud, accueil">
          <span class="logo">
          <svg class="logo__mark" viewBox="0 0 40 40" aria-hidden="true">
            <g class="logo__rays" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
              <path d="M20 4 V8" /><path d="M8.7 8.7 L11.5 11.5" /><path d="M31.3 8.7 L28.5 11.5" /><path d="M3 18 H7" /><path d="M33 18 H37" />
            </g>
            <path d="M9.5 22 A10.5 10.5 0 0 1 30.5 22 Z" fill="currentColor" />
            <path d="M2 27.5 q4.5 -3 9 0 t9 0 t9 0 t9 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            <path d="M6.5 33 q4.5 -3 9 0 t9 0 t9 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
            <span class="logo__text title-display">Vibe <em>du</em> Sud</span>
          </span>
        </a>
        <ul class="site-nav__links" id="menu-principal">
${liens}
        </ul>
        <div class="site-nav__actions">
          <a href="/boutique/#recherche" class="site-nav__link">Recherche</a>
          <button type="button" class="site-nav__link" data-cart-open aria-label="Ouvrir le panier">Panier (<span data-cart-count>0</span>)</button>
        </div>
        <button type="button" class="site-nav__toggle" data-menu-toggle aria-expanded="false" aria-controls="menu-principal" aria-label="Ouvrir le menu"><svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#menu"></use></svg></button>
      </nav>
    </header>`;
}

function pied(categories) {
  const collection = categories
    .map((c) => `              <li><a href="/boutique/${c.slug}/">${echapper(c.nom)}</a></li>`)
    .join('\n');
  return `    <footer class="site-footer">
      <div class="site-footer__top">
        <section class="newsletter" aria-labelledby="newsletter-title">
          <h2 id="newsletter-title" class="newsletter__title title-display">Rejoins la vibe</h2>
          <p>Les drops, les ventes privées et un peu de soleil direct dans ta boîte mail.</p>
          <form class="newsletter__form" data-newsletter>
            <label for="newsletter-email" class="visually-hidden">Votre adresse e-mail</label>
            <input id="newsletter-email" name="email" type="email" autocomplete="email" required placeholder="Votre adresse e-mail">
            <button type="submit">S’inscrire</button>
          </form>
          <address class="site-footer__contact">
            Vibe du Sud · 14 chemin des Cigales, 13007 Marseille<br>
            <a href="mailto:contact@vibe-du-sud.fr">contact@vibe-du-sud.fr</a>
          </address>
        </section>

        <nav class="footer-nav" aria-label="Pied de page">
          <div>
            <h2 class="title-wide">Collection</h2>
            <ul class="footer-nav__list">
              <li><a href="/boutique/nouveautes/">Nouveautés</a></li>
${collection}
            </ul>
          </div>
          <div>
            <h2 class="title-wide">Aide</h2>
            <ul class="footer-nav__list">
              <li><a href="/contact/#livraison">Livraison</a></li>
              <li><a href="/contact/#retours">Retours et échanges</a></li>
              <li><a href="/contact/#guide-des-tailles">Guide des tailles</a></li>
              <li><a href="/contact/">Nous contacter</a></li>
            </ul>
          </div>
          <div>
            <h2 class="title-wide">La maison</h2>
            <ul class="footer-nav__list">
              <li><a href="/a-propos/">Notre histoire</a></li>
              <li><a href="/contact/">Contact</a></li>
              <li><a href="/mentions-legales/">Mentions légales</a></li>
              <li><a href="/politique-confidentialite/">Confidentialité</a></li>
            </ul>
          </div>
        </nav>
      </div>

      <div aria-hidden="true">${defilant('marquee--footer', ['Vibe du Sud', 'Soleil, sel &amp; lin', 'vibe-du-sud.fr'])}</div>
      <div class="site-footer__brand" aria-hidden="true">
        <svg class="site-footer__emblem" aria-hidden="true"><use href="/assets/icons/sprite.svg#soleil"></use></svg>
        <p class="site-footer__wordmark title-display text-gradient">Vibe du Sud</p>
      </div>
      <p class="site-footer__legal">© <span data-year>2026</span> Vibe du Sud. Tous droits réservés.</p>
    </footer>`;
}

/** Page complète : tête, en-tête commun, contenu principal, pied de page commun, tiroir du panier. */
export function miseEnPage(page, contenu, ctx) {
  return `${tete(page, ctx.versions)}
  <body>
    <a href="#contenu" class="skip-link">Aller au contenu</a>
    <div class="scroll-progress" aria-hidden="true"></div>
${entete(page)}

    <main id="contenu">
${contenu.replace(/\n+$/, '')}
    </main>

${pied(ctx.categories)}

    <dialog class="dialog dialog--drawer" id="panier" aria-label="Votre panier"></dialog>
  </body>
</html>
`;
}

export function carteProduit(p, ctx, titre = 'h3') {
  const url = urlProduit(p);
  const nomCat = ctx.categories.find((c) => c.slug === p.categorie).nom;
  const tailles = p.tailles.join('|');
  return `          <article class="product-card reveal" data-product-card data-id="${p.id}" data-name="${echapper(p.nom)}" data-price="${p.prix}" data-color="${echapper(p.coloris)}" data-image="${img(p.slug, 480)}" data-url="${url}" data-sizes="${echapper(tailles)}" data-search="${echapper(`${p.nom} ${p.coloris} ${p.matiere} ${nomCat}`)}">
            <div class="product-card__media">
              <a href="${url}" class="product-card__image" tabindex="-1" aria-hidden="true">
                <img class="media" src="${img(p.slug, 896)}" srcset="${img(p.slug, 480)} 480w, ${img(p.slug, 896)} 896w" sizes="(max-width: 640px) 72vw, (max-width: 1020px) 50vw, 400px" width="896" height="1200" alt="${echapper(altProduit(p))}" loading="lazy" decoding="async">
              </a>
              <button type="button" class="product-card__add" data-quick-add aria-label="${p.tailles[0] === 'Taille unique' ? `Ajouter ${echapper(p.nom)} au panier"` : `Ajout rapide de ${echapper(p.nom)}" aria-expanded="false"`}><svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#plus"></use></svg></button>
            </div>
            <div class="product-card__info">
              <${titre} class="product-card__name"><a href="${url}">${echapper(p.nom)}</a></${titre}>
${p.nouveau ? '              <span class="badge-new">Nouveau</span>\n' : ''}            </div>
            <p class="product-card__price">${prix(p.prix)}</p>
          </article>`;
}
