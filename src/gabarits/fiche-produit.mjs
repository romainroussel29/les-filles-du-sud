// Gabarit des 43 fiches produits.
// Fiche « Riviera » : d'abord sur trois fiches pilotes (PILOTES) ; les autres gardent l'ancienne fiche jusqu'à validation.
import { SITE, echapper, prix, img, urlProduit, altProduit, carteProduit, filAriane, filArianeHtml, miseEnPage } from './commun.mjs';
import { guideTailles } from './guide-tailles.mjs';

const PILOTES = new Set(['robe-calanque', 'maillot-pampelonne', 'sandales-camargue']);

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
    image: (p.vues ?? [{ base: p.photo }]).map((v) => SITE + img(v.base, 896)),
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
  if (PILOTES.has(p.slug)) return ficheRiviera(p, ctx);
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
    ogImage: SITE + img(p.photo, 896),
    prechargerImage: {
      href: img(p.photo, 896),
      srcset: `${img(p.photo, 480)} 480w, ${img(p.photo, 896)} 896w`,
      sizes: '(max-width: 1020px) 100vw, 640px',
    },
    donneesStructurees: [donneesProduit(p, cat), filAriane(etapes)],
  };
  const contenu = `      <div class="page--text">
${filArianeHtml(etapes)}

      <article class="product-detail">
        <div class="product-detail__media">
          <img class="media" src="${img(p.photo, 896)}" srcset="${page.prechargerImage.srcset}" sizes="${page.prechargerImage.sizes}" width="896" height="1200" alt="${echapper(altProduit(p))}" fetchpriority="high" decoding="async">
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

          <form class="product-detail__form" data-product-form data-id="${p.id}" data-name="${echapper(p.nom)}" data-price="${p.prix}" data-color="${echapper(p.coloris)}" data-image="${img(p.photo, 480)}" data-url="${url}" data-sizes="${echapper(p.tailles.join('|'))}">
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

// ---------- Fiche « Riviera » ----------

// Compléter le look : catégories qui s'associent naturellement à chaque famille
const ASSOCIATIONS = {
  robes: ['sacs', 'accessoires'],
  hauts: ['jupes-et-shorts', 'pantalons', 'sacs'],
  'jupes-et-shorts': ['hauts', 'sacs', 'accessoires'],
  pantalons: ['hauts', 'sacs', 'accessoires'],
  'maillots-de-bain': ['accessoires', 'sacs'],
  sacs: ['robes', 'accessoires'],
  accessoires: ['robes', 'sacs'],
};
// Trois pièces de catégories complémentaires, choisies par affinité de couleur (même teinte, ou tons naturels qui vont avec tout)
export function completerLeLook(p, produits) {
  const score = (x) => (x.teintes.some((t) => p.teintes.includes(t)) ? 2 : 0) + (x.teintes.includes('naturel') ? 1 : 0);
  const parCat = ASSOCIATIONS[p.categorie].map((c) =>
    produits.filter((x) => x.categorie === c && x !== p).sort((a, b) => score(b) - score(a) || produits.indexOf(a) - produits.indexOf(b)),
  );
  const choix = [];
  for (let rang = 0; choix.length < 3 && parCat.some((l) => l[rang]); rang++) for (const l of parCat) if (l[rang] && choix.length < 3) choix.push(l[rang]);
  return choix;
}


function ficheRiviera(p, ctx) {
  const cat = ctx.categories.find((c) => c.slug === p.categorie);
  const url = urlProduit(p);
  const etapes = [['Accueil', '/'], ['Boutique', '/boutique/'], [cat.nom, `/boutique/${cat.slug}/`], [p.nom, url]];
  const mot = p.categorie === 'accessoires' ? 'pointure' : 'taille';
  const Mot = mot[0].toUpperCase() + mot.slice(1);
  const unique = p.tailles[0] === 'Taille unique';
  const guide = guideTailles(p);
  const images = p.vues ?? [{ base: p.photo ?? p.slug, type: 'face', alt: altProduit(p), largeur: 896, hauteur: 1200 }];
  const nom = echapper(p.nom);
  const tailles = '(max-width: 1020px) 85vw, 600px';
  const memeCat = ctx.produits.filter((x) => x.categorie === p.categorie);
  const rang = memeCat.indexOf(p);
  const aimerez = [1, 2, 3, 4].map((k) => memeCat[(rang + k) % memeCat.length]).filter((x, i, l) => x !== p && l.indexOf(x) === i);
  const look = completerLeLook(p, ctx.produits);
  const page = {
    url,
    titre: `${p.nom} · ${p.matiere} | Vibe du Sud`,
    description: p.metaDescription,
    ogType: 'product',
    ogImage: SITE + img(p.photo, 896),
    prechargerImage: { href: img(p.photo, 896), srcset: `${img(p.photo, 480)} 480w, ${img(p.photo, 896)} 896w`, sizes: tailles },
    donneesStructurees: [donneesProduit(p, cat), filAriane(etapes)],
  };
  const choixTaille = unique
    ? '              <p class="fiche__unique">Taille unique</p>'
    : `              <fieldset class="fiche__tailles">
                <legend class="fiche__legende"><span>${Mot}</span>${guide ? `<button type="button" class="fiche__guide" data-guide-ouvrir aria-haspopup="dialog" aria-controls="guide-tailles">Guide des ${mot}s</button>` : ''}</legend>
                <div class="fiche__options-taille">
${p.tailles.map((t) => `                  <label class="fiche__taille"><input type="radio" name="taille" value="${t}"><span>${t}</span></label>`).join('\n')}
                </div>
                <p class="field-error" role="alert" data-size-error hidden>Choisissez une ${mot} pour ajouter cette pièce au panier.</p>
              </fieldset>`;
  const contenu = `      <div class="fiche-page">
${filArianeHtml(etapes)}
        <article class="fiche">
          <div class="fiche__galerie" data-galerie style="--ratio: ${(images[0].largeur / images[0].hauteur).toFixed(3)}">
            <ul class="fiche__vues" data-galerie-vues aria-label="Photos de ${nom}">
${images
  .map(
    (v, i) => `              <li class="fiche__vue fiche__vue--${v.type}">
                <button type="button" class="fiche__zoom" data-zoom="${img(v.base, 896)}" aria-label="Agrandir la photo ${i + 1} sur ${images.length}">
                  <img src="${img(v.base, 896)}" srcset="${img(v.base, 480)} 480w, ${img(v.base, 896)} 896w" sizes="${tailles}" width="${v.largeur}" height="${v.hauteur}" alt="${echapper(v.alt)}"${i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">
                </button>
              </li>`,
  )
  .join('\n')}
            </ul>
${images.length > 1 ? `            <p class="fiche__compteur" aria-hidden="true"><span data-galerie-position>1</span> / ${images.length}</p>\n` : ''}          </div>

          <div class="fiche__infos">
            <div class="fiche__colle">
              <p class="fiche__surtitre"><a href="/boutique/${cat.slug}/">${echapper(cat.nom)}</a>${p.nouveau ? ' · <span>Nouveau</span>' : ''}</p>
              <h1 class="fiche__nom title-display">${nom}</h1>
              <p class="fiche__prix">${prix(p.prix)}</p>
              <p class="fiche__description">${echapper(p.description)}</p>

              <form class="fiche__achat" data-product-form data-id="${p.id}" data-name="${nom}" data-price="${p.prix}" data-color="${echapper(p.coloris)}" data-image="${img(p.photo, 480)}" data-url="${url}" data-sizes="${echapper(p.tailles.join('|'))}">
                <p class="fiche__coloris"><span class="fiche__legende-texte">Coloris</span> ${echapper(p.coloris)}</p>
${choixTaille}
                <p class="fiche__dispo"><span class="fiche__point" aria-hidden="true"></span>Disponible · expédition sous 24 h <span class="fiche__simule">(simulation)</span></p>
                <div class="fiche__boutons">
                  <button type="submit" class="btn btn--dark fiche__ajouter" data-ajouter-principal>Ajouter au panier</button>
                  <button type="button" class="fiche__fav" data-fav="${p.slug}" aria-pressed="false" aria-label="Ajouter ${nom} aux favoris"><svg class="icon icon--coeur" aria-hidden="true"><use href="/assets/icons/sprite.svg#coeur"></use></svg></button>
                </div>
                <p class="fiche__reassurance">Livraison offerte dès 80 € · Retours sous 30 jours · Boutique de démonstration : aucun paiement réel</p>
              </form>

              <div class="fiche__details">
                <details open>
                  <summary>Matière et entretien</summary>
                  <p><strong>${echapper(p.matiere)}.</strong> ${ENTRETIEN[p.categorie] || 'Lavage délicat à 30 °C, séchage à plat, repassage doux sur l’envers.'}</p>
                </details>
                <details>
                  <summary>Livraison et retours</summary>
                  <p>Livraison offerte dès 80 € d’achat, 4,90 € en dessous, en 2 à 4 jours ouvrés. Retours gratuits sous 30 jours. Conditions de démonstration : aucune commande n’est réellement expédiée. <a href="/contact/#livraison">Tous les détails</a></p>
                </details>
              </div>
            </div>
          </div>
        </article>

        <section class="fiche-suite" aria-labelledby="look-titre">
          <header class="entete-section">
            <h2 id="look-titre" class="entete-section__titre title-display">Compléter <em>le look</em></h2>
          </header>
          <div class="product-grid reveal-groupe">
${look.map((x) => carteProduit(x, ctx)).join('\n')}
          </div>
        </section>

        <section class="fiche-suite" aria-labelledby="aimerez-titre">
          <header class="entete-section">
            <h2 id="aimerez-titre" class="entete-section__titre title-display">Vous aimerez <em>aussi</em></h2>
            <a class="lien-fleche" href="/boutique/${cat.slug}/">Toute la catégorie ${echapper(cat.nom)}</a>
          </header>
          <div class="product-grid product-grid--4 reveal-groupe">
${aimerez.map((x) => carteProduit(x, ctx)).join('\n')}
          </div>
        </section>
      </div>

      <div class="achat-mobile" data-achat-mobile hidden>
        <p class="achat-mobile__texte"><span>${nom}</span> ${prix(p.prix)}</p>
        <button type="button" class="btn btn--dark" data-achat-mobile-bouton>Ajouter au panier</button>
      </div>

${guide ? `      <dialog class="dialog dialog--guide" id="guide-tailles" aria-labelledby="guide-titre">
        <div class="guide">
          <header class="guide__entete">
            <h2 id="guide-titre" class="guide__titre">Guide des ${mot}s</h2>
            <button type="button" class="dialog__close" data-dialog-close aria-label="Fermer le guide"><svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#fermer"></use></svg></button>
          </header>
${guide}
        </div>
      </dialog>\n` : ''}      <dialog class="dialog dialog--zoom" id="zoom-photo" aria-label="Photo agrandie de ${nom}">
        <button type="button" class="dialog__close" data-dialog-close aria-label="Fermer la photo"><svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#fermer"></use></svg></button>
        <div class="zoom" data-zoom-cadre><img data-zoom-image alt="" width="896" height="1200"></div>
        <p class="zoom__aide">Déplacez la souris ou faites glisser pour explorer la matière.</p>
      </dialog>`;
  return miseEnPage(page, contenu, ctx);
}
