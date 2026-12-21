// Gabarit des listes de produits : boutique complète, nouveautés et catégories.
import { SITE, echapper, urlProduit, carteProduit, filAriane, filArianeHtml, miseEnPage } from './commun.mjs';
import { TEINTES, NOMS_MATIERES, PRIX, matieres, tranchePrix, trierTailles } from './filtres.mjs';

// Panneau de filtres (tiroir) : seules les valeurs présentes dans la liste sont proposées
function panneauFiltres(liste, categories) {
  const ps = liste.produits;
  const groupe = (nom, titre, options, classe = '') =>
    options.length < 2
      ? ''
      : `          <fieldset class="filtres__groupe${classe}">
            <legend>${titre}</legend>
            <div class="filtres__options">
${options.map(([valeur, libelle, extra = '']) => `              <label class="filtres__option"><input type="checkbox" name="${nom}" value="${valeur}"><span>${extra}${echapper(libelle)}</span></label>`).join('\n')}
            </div>
          </fieldset>`;
  const present = (valeurs) => [...new Set(valeurs)];
  const cats = categories.filter((c) => ps.some((p) => p.categorie === c.slug)).map((c) => [c.slug, c.nom]);
  const tailles = trierTailles(present(ps.flatMap((p) => p.tailles))).map((t) => [t, t]);
  const prix = PRIX.filter(([k]) => ps.some((p) => tranchePrix(p.prix) === k)).map(([k, l]) => [k, l]);
  const teintes = Object.entries(TEINTES).filter(([k]) => ps.some((p) => p.teintes.includes(k))).map(([k, [l, c]]) => [k, l, `<i class="filtres__pastille" style="background:${c}"></i>`]);
  const mats = Object.keys(NOMS_MATIERES).filter((k) => ps.some((p) => matieres(p).includes(k))).map((k) => [k, NOMS_MATIERES[k]]);
  return `      <dialog class="dialog dialog--filtres" id="filtres" aria-labelledby="filtres-titre">
        <form class="filtres" data-filtres method="dialog">
          <header class="filtres__entete">
            <h2 id="filtres-titre" class="filtres__titre">Filtrer</h2>
            <button type="button" class="dialog__close" data-dialog-close aria-label="Fermer les filtres"><svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#fermer"></use></svg></button>
          </header>
          <div class="filtres__corps">
${[groupe('categorie', 'Catégorie', cats), groupe('taille', 'Taille', tailles, ' filtres__groupe--tailles'), groupe('prix', 'Prix', prix), groupe('couleur', 'Couleur', teintes), groupe('matiere', 'Matière', mats)].filter(Boolean).join('\n')}
          </div>
          <footer class="filtres__pied">
            <button type="button" class="btn btn--line" data-filtres-effacer>Effacer</button>
            <button type="submit" class="btn btn--dark" data-filtres-voir>Voir les pièces</button>
          </footer>
        </form>
      </dialog>`;
}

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
  const contenu = `      <div class="catalogue" data-shop>
${filArianeHtml(etapes)}
        <header class="catalogue__entete">
          <h1 id="shop-title" class="catalogue__titre title-display">${echapper(liste.h1)}</h1>
          <p class="catalogue__intro">${echapper(liste.intro)}</p>
        </header>

        <nav class="catalogue__categories" aria-label="Catégories">
${puces}
        </nav>

        <div class="catalogue__barre">
          <button type="button" class="catalogue__filtrer" data-filtres-ouvrir aria-haspopup="dialog" aria-controls="filtres">
            <svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#filtres"></use></svg>Filtrer<span class="catalogue__nb-filtres" data-filtres-nombre hidden></span>
          </button>
          <p class="catalogue__compte" data-shop-count>${n} pièce${n > 1 ? 's' : ''}</p>
          <label class="catalogue__recherche">
            <span class="visually-hidden">Rechercher dans ${liste.url === '/boutique/' ? 'la collection' : 'cette page'}</span>
            <svg class="icon" aria-hidden="true"><use href="/assets/icons/sprite.svg#recherche"></use></svg>
            <input id="recherche" type="search" placeholder="Rechercher" data-shop-search autocomplete="off">
          </label>
          <label class="catalogue__tri">
            <span class="catalogue__tri-libelle">Trier</span>
            <select data-shop-sort>
              <option value="default">Notre sélection</option>
              <option value="nouveau">Nouveautés d’abord</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
          </label>
        </div>
        <div class="catalogue__actifs" data-filtres-actifs hidden></div>
        <p class="visually-hidden" role="status" data-shop-annonce></p>

        <div class="product-grid product-grid--catalogue" data-shop-grid>
${liste.produits.map((p, i) => carteProduit(p, ctx, 'h2', i < 4 ? { chargement: 'eager', prioritaire: i === 0 } : {})).join('\n')}
        </div>

        <div class="catalogue__vide" data-shop-empty hidden>
          <p class="catalogue__vide-titre">Aucune pièce ne correspond à votre sélection.</p>
          <p>Retirez un filtre ou essayez une autre recherche : <a href="/boutique/robes/">robes</a>, <a href="/boutique/?matiere=lin">lin</a>, <a href="/boutique/?couleur=bleu">tons bleus</a>.</p>
          <button type="button" class="btn btn--dark" data-shop-reset>Tout effacer</button>
        </div>
      </div>

${panneauFiltres(liste, ctx.categories)}`;
  return miseEnPage(page, contenu, ctx);
}
