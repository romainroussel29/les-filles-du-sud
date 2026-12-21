// Recherche instantanée de l'en-tête : suggestions avec miniatures, catégories, navigation au clavier.
// L'index (/assets/recherche.json, généré par npm run build) n'est chargé qu'à la première ouverture.
// Sans JavaScript, l'icône mène à la recherche de la page Boutique.

import { correspond, normaliser } from './texte.js';
import { escapeHtml, formatPrice, pluralize, setupDialog } from './utils.js';

const MAX = 6;

export function initRecherche() {
  const dialogue = document.getElementById('recherche-site');
  const ouvrir = document.querySelector('[data-recherche-ouvrir]');
  if (!dialogue || !ouvrir) return;

  const champ = dialogue.querySelector('#recherche-champ');
  const statut = dialogue.querySelector('[data-recherche-statut]');
  const suggestions = dialogue.querySelector('[data-recherche-suggestions]');
  const listeCategories = dialogue.querySelector('[data-recherche-categories]');
  const resultats = dialogue.querySelector('[data-recherche-resultats]');
  const tout = dialogue.querySelector('[data-recherche-tout]');
  let index = null;

  async function charger() {
    if (index) return index;
    try {
      const reponse = await fetch('/assets/recherche.json');
      if (!reponse.ok) throw new Error(String(reponse.status));
      const donnees = await reponse.json();
      index = {
        categories: donnees.categories.map((c) => ({ ...c, texte: normaliser(c.nom) })),
        produits: donnees.produits.map((p) => ({ ...p, texte: normaliser(p.texte) })),
      };
    } catch {
      statut.textContent = 'La recherche est momentanément indisponible. Parcourez la collection.';
      index = null;
    }
    return index;
  }

  function afficher() {
    const requete = champ.value.trim();
    suggestions.hidden = requete !== '';
    if (!requete || !index) {
      resultats.replaceChildren();
      listeCategories.hidden = true;
      tout.hidden = true;
      statut.textContent = '';
      return;
    }
    const produits = index.produits.filter((p) => correspond(requete, p.texte));
    const categories = index.categories.filter((c) => correspond(requete, c.texte));
    listeCategories.hidden = !categories.length;
    listeCategories.innerHTML = categories
      .map((c) => `<li><a href="${escapeHtml(c.url)}">${escapeHtml(c.nom)}</a></li>`)
      .join('');
    resultats.innerHTML = produits
      .slice(0, MAX)
      .map(
        (p) => `<li><a class="recherche__produit" href="${escapeHtml(p.url)}">
          <img src="${escapeHtml(p.image)}" width="480" height="643" alt="" decoding="async">
          <span class="recherche__nom">${escapeHtml(p.nom)}</span>
          <span class="recherche__detail">${escapeHtml(p.detail)}</span>
          <span class="recherche__prix">${formatPrice(p.prix)}</span>
        </a></li>`,
      )
      .join('');
    tout.hidden = produits.length <= MAX;
    tout.querySelector('a').href = `/boutique/?q=${encodeURIComponent(requete)}`;
    statut.textContent = produits.length
      ? `${produits.length} ${pluralize(produits.length, 'pièce trouvée', 'pièces trouvées')}`
      : `Aucune pièce pour « ${requete} ». Essayez une matière (lin, raphia) ou une couleur.`;
    if (!produits.length) suggestions.hidden = false;
  }

  ouvrir.addEventListener('click', async (event) => {
    event.preventDefault();
    dialogue.showModal();
    champ.focus();
    await charger();
    afficher();
  });
  setupDialog(dialogue);
  dialogue.addEventListener('close', () => ouvrir.focus());
  champ.addEventListener('input', afficher);
  // Dans un champ de recherche, Échap vide d'abord le texte : ici, il ferme directement la fenêtre
  champ.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      dialogue.close();
    }
  });
  for (const bouton of dialogue.querySelectorAll('[data-recherche-terme]')) {
    bouton.addEventListener('click', () => {
      champ.value = bouton.textContent;
      afficher();
      champ.focus();
    });
  }

  // Flèches : du champ vers les résultats, puis d'un lien à l'autre
  dialogue.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const liens = [...dialogue.querySelectorAll('.recherche__corps a')].filter((a) => a.offsetParent);
    if (!liens.length) return;
    const position = liens.indexOf(document.activeElement);
    event.preventDefault();
    if (event.key === 'ArrowDown') liens[Math.min(position + 1, liens.length - 1)].focus();
    else if (position <= 0) champ.focus();
    else liens[position - 1].focus();
  });
}
