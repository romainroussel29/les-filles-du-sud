// Gabarit des listes de produits : boutique complète, nouveautés et catégories.
import { SITE, echapper, urlProduit, carteProduit, filAriane, filArianeHtml, miseEnPage } from './commun.mjs';

/** liste : { url, titre, description, h1, intro, nomFil, produits } */
export function listeProduits(liste, ctx) {
  const etapes = [['Accueil', '/']];
  if (liste.url !== '/boutique/') etapes.push(['Boutique', '/boutique/']);
  etapes.push([liste.nomFil, liste.url]);
  const n = liste.produits.length;
  const puces = [['/boutique/', 'Tout voir'], ['/boutique/nouveautes/', 'Nouveautés'], ...ctx.categories.map((c) => [`/boutique/${c.slug}/`, c.nom])]
    .map(([url, nom]) => `            <a href="${url}" class="filter-chip"${url === liste.url ? ' aria-current="page"' : ''}>${echapper(nom)}</a>`)
    .join('\n');
  const page = {
    url: liste.url,
    titre: `${liste.titre} | Vibe du Sud`,
    description: liste.description,
    navActive: liste.url,
    donneesStructurees: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: liste.h1,
        description: liste.description,
        url: SITE + liste.url,
        isPartOf: { '@id': `${SITE}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: n,
          itemListElement: liste.produits.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + urlProduit(p), name: p.nom })),
        },
      },
      filAriane(etapes),
    ],
  };
  const contenu = `      <div class="page--text">
${filArianeHtml(etapes)}

      <section class="section shop" data-shop aria-labelledby="shop-title">
        <header class="section-header shop-header">
          <p class="eyebrow">Boutique — <span data-shop-count>${n} pièce${n > 1 ? 's' : ''}</span></p>
          <h1 id="shop-title" class="section-title title-display">${echapper(liste.h1)}</h1>
          <p class="shop-header__intro">${echapper(liste.intro)}</p>
        </header>

        <div class="shop-filters">
          <nav class="shop-filters__categories" aria-label="Catégories">
${puces}
          </nav>
          <div class="shop-filters__tools">
            <label class="search-field">
              <span class="visually-hidden">Rechercher une pièce</span>
              <svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#recherche"></use></svg>
              <input id="recherche" type="search" placeholder="Rechercher" data-shop-search autocomplete="off">
            </label>
            <label class="sort-field">
              <span class="visually-hidden">Trier par</span>
              <select data-shop-sort>
                <option value="default">Notre sélection</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
              </select>
            </label>
          </div>
        </div>

        <div class="product-grid" data-shop-grid>
${liste.produits.map((p) => carteProduit(p, ctx, 'h2')).join('\n')}
        </div>

        <div class="shop-empty" role="status" data-shop-empty hidden>
          <p>Aucune pièce ne correspond à « <span data-shop-query></span> ».</p>
          <button type="button" class="btn btn--dark" data-shop-reset>Effacer la recherche</button>
        </div>
      </section>
      </div>`;
  return miseEnPage(page, contenu, ctx);
}
