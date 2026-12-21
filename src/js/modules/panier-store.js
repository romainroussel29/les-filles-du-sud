// Contenu du panier, enregistré dans le localStorage du navigateur et synchronisé entre onglets.
// Le stockage n'est pas une source de confiance : on n'y garde que { id, size, quantity } ; nom, prix et photo
// viennent du catalogue intégré à la page (généré depuis src/donnees/produits.json). Ligne inconnue ou invalide : écartée.

const STORAGE_KEY = 'vds_panier_v2';
const LEGACY_KEYS = ['vds_cart', 'vds_panier', 'lfs_panier']; // anciennes versions du site

const CATALOGUE = (() => {
  try {
    return JSON.parse(document.getElementById('catalogue')?.textContent || '{}');
  } catch {
    return {};
  }
})();
const MAX_QUANTITY = 20;

/** Reconstruit une ligne affichable depuis le catalogue ; null si l'article, la taille ou la quantité ne sont pas valides. */
function hydrate({ id, size, quantity }) {
  const item = Object.hasOwn(CATALOGUE, id) ? CATALOGUE[id] : null;
  if (!item || !item.tailles.includes(size) || !Number.isInteger(quantity) || quantity < 1) return null;
  return {
    key: `${id}-${size}`,
    id,
    size,
    quantity: Math.min(quantity, MAX_QUANTITY),
    name: item.nom,
    price: item.prix,
    color: item.coloris,
    image: item.image,
    url: item.url,
  };
}

let lines = load();
const listeners = new Set();

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(parsed) ? parsed.map((line) => hydrate(line ?? {})).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines.map(({ id, size, quantity }) => ({ id, size, quantity }))));
    LEGACY_KEYS.forEach((key) => localStorage.removeItem(key));
  } catch {
    /* stockage indisponible (navigation privée) : le panier reste en mémoire */
  }
}

const notify = () => listeners.forEach((listener) => listener(getCart()));

// Garde le panier à jour quand il change dans un autre onglet.
window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY) return;
  lines = load();
  notify();
});

/** { lines, count, subtotal } */
export function getCart() {
  return {
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal: lines.reduce((sum, line) => sum + line.price * line.quantity, 0),
  };
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * Ajoute une pièce au panier.
 * @param {{ id: string, name: string, price: number, color: string, image: string, url: string }} product
 * @param {string} size
 */
export function addLine(product, size) {
  const key = `${product.id}-${size}`;
  const existing = lines.find((line) => line.key === key);
  const nouvelle = existing ? null : hydrate({ id: product.id, size, quantity: 1 });
  if (!existing && !nouvelle) return; // article ou taille inconnus du catalogue
  lines = existing
    ? lines.map((line) => (line.key === key ? { ...line, quantity: Math.min(line.quantity + 1, MAX_QUANTITY) } : line))
    : [...lines, nouvelle];
  save();
  notify();
}

export function changeQuantity(key, delta) {
  lines = lines
    .map((line) => (line.key === key ? { ...line, quantity: Math.min(line.quantity + delta, MAX_QUANTITY) } : line))
    .filter((line) => line.quantity > 0);
  save();
  notify();
}

export function clearCart() {
  lines = [];
  save();
  notify();
}

/** Lit les informations produit portées par un élément HTML (attributs data-*). */
export function readProduct(element) {
  const { id, name, price, color, image, url, sizes } = element.dataset;
  return {
    product: { id, name, price: Number(price), color, image, url },
    sizes: sizes ? sizes.split('|') : [],
  };
}
