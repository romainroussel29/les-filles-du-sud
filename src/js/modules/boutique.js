// Catalogue : filtres (tiroir), recherche, tri et filtres actifs.
// Les produits sont déjà dans le HTML (lisibles par Google) : on ne fait que les masquer ou les réordonner.
// L'état est gardé dans l'adresse (?taille=M&prix=40-60…) : le retour depuis une fiche produit le retrouve.

import { correspond, normaliser } from './texte.js';
import { pluralize, setupDialog } from './utils.js';

const TRIS = {
  default: (a, b) => a.ordre - b.ordre,
  nouveau: (a, b) => b.nouveau - a.nouveau || a.ordre - b.ordre,
  'price-asc': (a, b) => a.prix - b.prix || a.ordre - b.ordre,
  'price-desc': (a, b) => b.prix - a.prix || a.ordre - b.ordre,
};
const GROUPES = ['categorie', 'taille', 'prix', 'couleur', 'matiere'];

const dansTranche = (prix, tranche) => {
  const [min, max] = tranche.split('-').map((v) => (v === '' ? Infinity : Number(v)));
  return prix >= min && prix < max;
};

export function initShop() {
  const shop = document.querySelector('[data-shop]');
  if (!shop) return;

  const grille = shop.querySelector('[data-shop-grid]');
  const recherche = shop.querySelector('[data-shop-search]');
  const tri = shop.querySelector('[data-shop-sort]');
  const compte = shop.querySelector('[data-shop-count]');
  const annonce = shop.querySelector('[data-shop-annonce]');
  const vide = shop.querySelector('[data-shop-empty]');
  const actifs = shop.querySelector('[data-filtres-actifs]');
  const nombreFiltres = shop.querySelector('[data-filtres-nombre]');
  const dialogue = document.getElementById('filtres');
  const form = dialogue?.querySelector('[data-filtres]');
  const voir = dialogue?.querySelector('[data-filtres-voir]');

  const produits = [...grille.children].map((element, ordre) => ({
    element,
    ordre,
    prix: Number(element.dataset.price),
    nouveau: element.hasAttribute('data-nouveau') ? 1 : 0,
    texte: normaliser(element.dataset.search ?? element.textContent),
    valeurs: {
      categorie: [element.dataset.categorie],
      taille: (element.dataset.sizes ?? '').split('|'),
      couleur: (element.dataset.teintes ?? '').split(' '),
      matiere: (element.dataset.matieres ?? '').split(' '),
    },
  }));
  const cases = form ? [...form.querySelectorAll('input[type="checkbox"]')] : [];
  const libelle = (input) => input.closest('label').textContent.trim();

  const selection = () => {
    const choix = {};
    for (const nom of GROUPES) choix[nom] = cases.filter((c) => c.name === nom && c.checked).map((c) => c.value);
    return choix;
  };
  const retenu = (produit, choix, requete) =>
    GROUPES.every((nom) => {
      const voulus = choix[nom];
      if (!voulus.length) return true;
      if (nom === 'prix') return voulus.some((t) => dansTranche(produit.prix, t));
      return voulus.some((v) => produit.valeurs[nom].includes(v));
    }) && correspond(requete, produit.texte);

  function majAdresse(choix) {
    const params = new URLSearchParams();
    for (const nom of GROUPES) if (choix[nom].length) params.set(nom, choix[nom].join(','));
    if (recherche?.value.trim()) params.set('q', recherche.value.trim());
    if (tri && tri.value !== 'default') params.set('tri', tri.value);
    const qs = params.toString();
    history.replaceState(history.state, '', qs ? `?${qs}` : location.pathname);
  }

  function majActifs() {
    const coches = cases.filter((c) => c.checked);
    if (nombreFiltres) {
      nombreFiltres.textContent = String(coches.length);
      nombreFiltres.hidden = coches.length === 0;
    }
    if (!actifs) return;
    actifs.hidden = coches.length === 0;
    actifs.replaceChildren(
      ...coches.map((c) => {
        const bouton = document.createElement('button');
        bouton.type = 'button';
        bouton.className = 'catalogue__actif';
        bouton.textContent = libelle(c);
        bouton.setAttribute('aria-label', `Retirer le filtre ${libelle(c)}`);
        bouton.addEventListener('click', () => {
          c.checked = false;
          appliquer();
          (actifs.querySelector('button') ?? shop.querySelector('[data-filtres-ouvrir]'))?.focus();
        });
        return bouton;
      }),
    );
    if (coches.length > 1) {
      const tout = document.createElement('button');
      tout.type = 'button';
      tout.className = 'catalogue__effacer';
      tout.textContent = 'Tout effacer';
      tout.addEventListener('click', effacer);
      actifs.append(tout);
    }
  }

  function appliquer({ annoncer = true } = {}) {
    const choix = selection();
    const requete = recherche?.value ?? '';
    let visibles = 0;
    for (const produit of [...produits].sort(TRIS[tri?.value] ?? TRIS.default)) {
      const ok = retenu(produit, choix, requete);
      produit.element.hidden = !ok;
      if (ok) visibles++;
      grille.append(produit.element); // réordonne sans recréer les éléments
    }
    const texte = `${visibles} ${pluralize(visibles, 'pièce')}`;
    if (compte) compte.textContent = texte;
    if (annonce && annoncer) annonce.textContent = texte;
    if (voir) voir.textContent = visibles ? `Voir ${texte}` : 'Aucune pièce';
    if (vide) vide.hidden = visibles > 0;
    majActifs();
    majAdresse(choix);
  }

  function effacer() {
    for (const c of cases) c.checked = false;
    if (recherche) recherche.value = '';
    appliquer();
  }

  // État initial depuis l'adresse (retour arrière, lien partagé)
  const params = new URLSearchParams(location.search);
  for (const c of cases) c.checked = (params.get(c.name) ?? '').split(',').includes(c.value);
  if (recherche && params.get('q')) recherche.value = params.get('q');
  if (tri && TRIS[params.get('tri')]) tri.value = params.get('tri');
  if ([...params.keys()].length) appliquer({ annoncer: false });

  recherche?.addEventListener('input', () => appliquer());
  tri?.addEventListener('change', () => appliquer());
  form?.addEventListener('change', () => appliquer());
  shop.querySelector('[data-shop-reset]')?.addEventListener('click', () => {
    effacer();
    recherche?.focus();
  });

  if (dialogue) {
    setupDialog(dialogue);
    const ouvrir = shop.querySelector('[data-filtres-ouvrir]');
    ouvrir?.addEventListener('click', () => dialogue.showModal());
    dialogue.addEventListener('close', () => ouvrir?.focus());
    dialogue.querySelector('[data-filtres-effacer]')?.addEventListener('click', effacer);
  }

  // Lien « Recherche » d'une ancienne adresse : /boutique/#recherche
  if (recherche && location.hash === '#recherche') recherche.focus({ preventScroll: true });
}
