// Définitions des filtres du catalogue. Les valeurs de chaque produit sont lues dans src/donnees/produits.json
// (tailles, prix, teintes) ou déduites de sa matière (mots-clés ci-dessous).

export const TEINTES = {
  bleu: ['Bleu', '#4f7d96'],
  blanc: ['Blanc et écru', '#f3ecdf'],
  rose: ['Rose et rouge', '#cf6f62'],
  jaune: ['Jaune', '#e2bb4a'],
  vert: ['Vert', '#7c8450'],
  lavande: ['Lavande', '#a99bc7'],
  naturel: ['Tons naturels', '#c8a878'],
};

const MATIERES = [
  ['lin', 'Lin', /\blin\b/i],
  ['coton', 'Coton', /coton/i],
  ['viscose', 'Viscose', /viscose/i],
  ['raphia', 'Raphia et paille', /raphia|paille/i],
  ['cuir', 'Cuir', /cuir/i],
  ['soie', 'Soie', /soie/i],
  ['polyamide', 'Polyamide recyclé', /polyamide/i],
];
export const NOMS_MATIERES = Object.fromEntries([...MATIERES.map(([k, nom]) => [k, nom]), ['autres', 'Autres matières']]);
export function matieres(p) {
  const trouvees = MATIERES.filter(([, , r]) => r.test(p.matiere)).map(([k]) => k);
  return trouvees.length ? trouvees : ['autres'];
}

// Tranches de prix : [clé, libellé, min inclus, max exclu]
export const PRIX = [
  ['0-40', 'Moins de 40 €', 0, 40],
  ['40-60', '40 à 60 €', 40, 60],
  ['60-80', '60 à 80 €', 60, 80],
  ['80-', '80 € et plus', 80, Infinity],
];
export const tranchePrix = (prix) => PRIX.find(([, , min, max]) => prix >= min && prix < max)[0];

const ORDRE_TAILLES = ['XS', 'S', 'M', 'L', 'XL'];
export function trierTailles(tailles) {
  const rang = (t) => (ORDRE_TAILLES.includes(t) ? ORDRE_TAILLES.indexOf(t) : t === 'Taille unique' ? 999 : 10 + Number(t));
  return [...tailles].sort((a, b) => rang(a) - rang(b));
}
