// Favoris : liste d'envies sans compte, enregistrée dans le navigateur (localStorage) et synchronisée entre onglets.
// On ne stocke que des identifiants de produits ; tout le reste est lu sur la page (source : src/donnees/produits.json).

const CLE = 'vds_favoris_v1';
const SLUG = /^[a-z0-9-]{1,60}$/;

function lire() {
  try {
    const valeur = JSON.parse(localStorage.getItem(CLE));
    return Array.isArray(valeur) ? [...new Set(valeur.filter((s) => typeof s === 'string' && SLUG.test(s)))] : [];
  } catch {
    return [];
  }
}
let favoris = lire();

function enregistrer() {
  try {
    localStorage.setItem(CLE, JSON.stringify(favoris));
  } catch {
    /* stockage indisponible (navigation privée) : les favoris restent en mémoire pour cette page */
  }
}

let annonce;
function annoncer(texte) {
  if (!annonce) {
    annonce = document.createElement('p');
    annonce.className = 'visually-hidden';
    annonce.setAttribute('role', 'status');
    document.body.append(annonce);
  }
  annonce.textContent = texte;
}

const nomDe = (bouton) => bouton.dataset.name || bouton.closest('[data-name]')?.dataset.name || 'Cette pièce';
const pluriel = (n) => `${n} pièce${n > 1 ? 's' : ''}`;

function afficher() {
  for (const bouton of document.querySelectorAll('[data-fav]')) {
    const actif = favoris.includes(bouton.dataset.fav);
    bouton.setAttribute('aria-pressed', String(actif));
    bouton.setAttribute('aria-label', `${actif ? 'Retirer' : 'Ajouter'} ${nomDe(bouton)} ${actif ? 'des' : 'aux'} favoris`);
  }
  for (const compteur of document.querySelectorAll('[data-fav-count]')) {
    compteur.textContent = String(favoris.length);
    compteur.hidden = favoris.length === 0;
  }
  for (const lien of document.querySelectorAll('[data-fav-link]')) {
    lien.setAttribute('aria-label', favoris.length ? `Favoris, ${pluriel(favoris.length)}` : 'Favoris');
  }
  afficherPage();
}

// Page /favoris/ : toutes les cartes y sont générées, on n'affiche que celles des favoris.
function afficherPage() {
  const liste = document.querySelector('[data-fav-list]');
  if (!liste) return;
  const cartes = [...liste.querySelectorAll('[data-product-card]')];
  const existants = new Set(cartes.map((c) => c.querySelector('[data-fav]')?.dataset.fav));
  const disparus = favoris.filter((slug) => !existants.has(slug));
  if (disparus.length) {
    // Produit retiré du catalogue : on le sort des favoris et on le signale
    favoris = favoris.filter((slug) => existants.has(slug));
    enregistrer();
    const info = document.querySelector('[data-fav-missing]');
    if (info) {
      info.textContent = `${pluriel(disparus.length)} de vos favoris ${disparus.length > 1 ? 'ne sont' : 'n’est'} plus disponible${disparus.length > 1 ? 's' : ''} et ${disparus.length > 1 ? 'ont été retirées' : 'a été retirée'}.`;
      info.hidden = false;
    }
  }
  // Ordre d'ajout, du plus récent au plus ancien
  const ordre = [...favoris].reverse();
  for (const carte of cartes) {
    const rang = ordre.indexOf(carte.querySelector('[data-fav]').dataset.fav);
    carte.hidden = rang === -1;
    carte.style.order = String(rang);
  }
  const vide = document.querySelector('[data-fav-empty]');
  if (vide) vide.hidden = favoris.length > 0;
  for (const total of document.querySelectorAll('[data-fav-total]')) total.textContent = pluriel(favoris.length);
  liste.classList.add('is-ready');
}

export function initFavoris() {
  document.addEventListener('click', (event) => {
    const bouton = event.target.closest('[data-fav]');
    if (!bouton) return;
    const slug = bouton.dataset.fav;
    const actif = favoris.includes(slug);
    favoris = actif ? favoris.filter((s) => s !== slug) : [...favoris, slug];
    enregistrer();
    afficher();
    annoncer(`${nomDe(bouton)} ${actif ? 'retirée des' : 'ajoutée aux'} favoris.`);
    bouton.classList.add('is-pulse');
    setTimeout(() => bouton.classList.remove('is-pulse'), 300);
  });
  window.addEventListener('storage', (event) => {
    if (event.key === CLE) {
      favoris = lire();
      afficher();
    }
  });
  afficher();
}
