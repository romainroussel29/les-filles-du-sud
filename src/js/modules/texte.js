// Recherche locale tolérante : sans accents ni majuscules, par début de mot, avec une faute de frappe permise.

export const normaliser = (texte) =>
  String(texte ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

// Distance d'édition (Levenshtein) entre deux mots courts
function distance(a, b) {
  let precedente = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const ligne = [i];
    for (let j = 1; j <= b.length; j++) {
      ligne[j] = Math.min(precedente[j] + 1, ligne[j - 1] + 1, precedente[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    precedente = ligne;
  }
  return precedente[b.length];
}

// Une lettre fausse, oubliée ou en trop est tolérée à partir de 5 lettres (en deçà, trop de faux résultats : « robe » et « rose »)
const motCorrespond = (terme, mot) =>
  mot.startsWith(terme) ||
  (terme.length >= 5 && [-1, 0, 1].some((d) => distance(terme, mot.slice(0, terme.length + d)) <= 1));

/** Vrai si chaque terme de la requête correspond au début d'un mot du texte (texte déjà normalisé). */
export function correspond(requete, texteNormalise) {
  const termes = normaliser(requete).split(' ').filter(Boolean);
  if (!termes.length) return true;
  const mots = texteNormalise.split(' ');
  return termes.every((terme) => mots.some((mot) => motCorrespond(terme, mot)));
}
