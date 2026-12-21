// Gabarit unique des 43 fiches produits.
import { SITE, echapper, prix, img, urlProduit, altProduit, carteProduit, filAriane, filArianeHtml, miseEnPage } from './commun.mjs';

const ENTRETIEN = {
  'maillots-de-bain': 'Rincer à l’eau claire après chaque baignade, lavage à la main, séchage à l’ombre.',
  sacs: 'Brosser à sec, éviter l’eau, ranger à plat garni de papier pour garder la forme.',
  accessoires: 'Ranger à l’abri de l’humidité ; essuyer avec un chiffon doux et sec.',
};
const FABRICATION = {
  sacs: 'Dessiné à Marseille. Nos paniers en raphia sont tressés à la main au Maroc, nos cabas et pochettes confectionnés en petite série.',
  accessoires: 'Sélectionné et dessiné à Marseille, produit en petite série.',
};

function donneesProduit(p, cat) {
  const url = SITE + urlProduit(p);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#produit`,
    name: p.nom,
    description: p.description,
    sku: p.sku,
    url,
    image: [SITE + img(p.slug, 896), SITE + img(p.slug, 480)],
    brand: { '@type': 'Brand', name: 'Vibe du Sud' },
    category: cat.nom,
    color: p.coloris,
    material: p.matiere,
    size: p.tailles[0] === 'Taille unique' ? undefined : p.tailles,
    audience: { '@type': 'PeopleAudience', suggestedGender: 'female' },
    offers: {
      '@type': 'Offer',
      url,
      price: p.prix.toFixed(2),
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': `${SITE}/#marque` },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: { '@type': 'MonetaryAmount', value: p.prix >= 80 ? '0.00' : '4.90', currency: 'EUR' },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'FR' },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
          transitTime: { '@type': 'QuantitativeValue', minValue: 2, maxValue: 4, unitCode: 'DAY' },
        },
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'FR',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 30,
        returnMethod: 'https://schema.org/ReturnByMail',
        returnFees: 'https://schema.org/FreeReturn',
      },
    },
  };
}

export function ficheProduit(p, ctx) {
  const cat = ctx.categories.find((c) => c.slug === p.categorie);
  const url = urlProduit(p);
  const etapes = [['Accueil', '/'], ['Boutique', '/boutique/'], [cat.nom, `/boutique/${cat.slug}/`], [p.nom, url]];
  const mot = p.categorie === 'accessoires' ? 'pointure' : 'taille';
  const unique = p.tailles.length === 1 && p.tailles[0] === 'Taille unique';
  const choixTaille = unique
    ? '            <p class="product-detail__one-size">Taille unique</p>'
    : `            <fieldset class="size-picker">
              <legend>${mot[0].toUpperCase() + mot.slice(1)}</legend>
              <div class="size-picker__list">
${p.tailles.map((t) => `                <label class="size-picker__option"><input type="radio" name="taille" value="${t}">${t}</label>`).join('\n')}
              </div>
              <p class="field-error" role="alert" data-size-error hidden>Choisissez une ${mot} pour ajouter cette pièce au panier.</p>
            </fieldset>`;
  // Vous aimerez aussi : les trois pièces suivantes de la même catégorie, en revenant au début si besoin
  const memeCat = ctx.produits.filter((x) => x.categorie === p.categorie);
  const rang = memeCat.indexOf(p);
  const associes = [1, 2, 3].map((k) => memeCat[(rang + k) % memeCat.length]).filter((x) => x !== p);
  const page = {
    url,
    titre: `${p.nom} · ${p.matiere} | Vibe du Sud`,
    description: p.metaDescription,
    ogType: 'product',
    ogImage: SITE + img(p.slug, 896),
    prechargerImage: {
      href: img(p.slug, 896),
      srcset: `${img(p.slug, 480)} 480w, ${img(p.slug, 896)} 896w`,
      sizes: '(max-width: 1020px) 100vw, 640px',
    },
    donneesStructurees: [donneesProduit(p, cat), filAriane(etapes)],
  };
  const contenu = `      <div class="page--text">
${filArianeHtml(etapes)}

      <article class="product-detail">
        <div class="product-detail__media">
          <img class="media" src="${img(p.slug, 896)}" srcset="${page.prechargerImage.srcset}" sizes="${page.prechargerImage.sizes}" width="896" height="1200" alt="${echapper(altProduit(p))}" fetchpriority="high" decoding="async">
        </div>

        <div class="product-detail__info">
          <p class="product-detail__category"><a href="/boutique/${cat.slug}/">${echapper(cat.nom)}</a></p>
          <h1 class="product-detail__name title-wide">${echapper(p.nom)}</h1>
          <div class="product-detail__badges">
            <p class="product-detail__price">${prix(p.prix)}</p>
${p.nouveau ? '            <span class="badge-new">Nouveau</span>\n' : ''}          </div>
          <p class="product-detail__description">${echapper(p.description)}</p>
          <p class="product-detail__color">Coloris : ${echapper(p.coloris)}</p>
          <p class="product-detail__status">En stock, expédié sous 24 h ouvrées.</p>

          <form class="product-detail__form" data-product-form data-id="${p.id}" data-name="${echapper(p.nom)}" data-price="${p.prix}" data-color="${echapper(p.coloris)}" data-image="${img(p.slug, 480)}" data-url="${url}" data-sizes="${echapper(p.tailles.join('|'))}">
${choixTaille}
            <button type="submit" class="btn btn--dark btn--block">Ajouter au panier, ${prix(p.prix)}</button>
          </form>

          <div class="product-detail__more">
            <details open>
              <summary>Matière et entretien</summary>
              <p>${echapper(p.matiere)}. ${ENTRETIEN[p.categorie] || 'Lavage délicat à 30 °C, séchage à plat, repassage doux sur l’envers.'}</p>
            </details>
            <details>
              <summary>Fabrication</summary>
              <p>${FABRICATION[p.categorie] || 'Dessinée dans notre atelier à Marseille, confectionnée en petite série par nos ateliers partenaires au Portugal et en Italie.'}</p>
            </details>
            <details>
              <summary>Livraison et retours</summary>
              <p>Livraison offerte dès 80 € d’achat, en 2 à 4 jours ouvrés. Retours gratuits sous 30 jours. <a href="/contact/#livraison">Tous les détails</a></p>
            </details>
          </div>
        </div>
      </article>

      <section class="section related" aria-labelledby="related-title">
        <header class="section-header">
          <p class="eyebrow">${echapper(cat.nom)}</p>
          <h2 id="related-title" class="section-title title-display">Vous aimerez aussi</h2>
        </header>
        <div class="product-grid">
${associes.map((x) => carteProduit(x, ctx)).join('\n')}
        </div>
        <div class="section__actions">
          <a href="/boutique/${cat.slug}/" class="btn btn--gradient">Voir toute la catégorie ${echapper(cat.nom)}</a>
        </div>
      </section>
      </div>`;
  return miseEnPage(page, contenu, ctx);
}
