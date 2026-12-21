// Fiche produit : choix de la taille puis ajout au panier ; galerie, zoom, guide des tailles et barre d'achat mobile.

import { openCart } from './panier.js';
import { addLine, readProduct } from './panier-store.js';
import { setupDialog } from './utils.js';

export function initProductForm() {
  const form = document.querySelector('[data-product-form]');
  if (!form) return;

  const error = form.querySelector('[data-size-error]');
  const { product, sizes } = readProduct(form);

  form.addEventListener('change', () => {
    if (error) error.hidden = true;
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const size = sizes.length === 1 ? sizes[0] : new FormData(form).get('taille');
    if (!size) {
      error.hidden = false;
      form.querySelector('input[name="taille"]')?.focus();
      return;
    }
    addLine(product, size);
    openCart();
  });

  initGalerie();
  initZoom();
  initGuide();
  initAchatMobile(form);
}

// Galerie : défilement tactile (scroll-snap) sur mobile, compteur de position
function initGalerie() {
  const vues = document.querySelector('[data-galerie-vues]');
  const position = document.querySelector('[data-galerie-position]');
  if (!vues || !position || !('IntersectionObserver' in window)) return;
  const items = [...vues.children];
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) position.textContent = String(items.indexOf(entry.target) + 1);
    },
    { root: vues, threshold: 0.6 },
  );
  items.forEach((item) => observer.observe(item));
}

// Zoom : la photo s'ouvre en grand ; la souris (ou le doigt) déplace la zone agrandie
function initZoom() {
  const dialogue = document.getElementById('zoom-photo');
  if (!dialogue) return;
  const cadre = dialogue.querySelector('[data-zoom-cadre]');
  const image = dialogue.querySelector('[data-zoom-image]');
  setupDialog(dialogue);
  let declencheur = null;
  for (const bouton of document.querySelectorAll('[data-zoom]')) {
    bouton.addEventListener('click', () => {
      declencheur = bouton;
      image.src = bouton.dataset.zoom;
      image.alt = bouton.querySelector('img')?.alt ?? '';
      dialogue.showModal();
      requestAnimationFrame(() => {
        cadre.scrollLeft = (cadre.scrollWidth - cadre.clientWidth) / 2;
        cadre.scrollTop = (cadre.scrollHeight - cadre.clientHeight) / 2;
      });
    });
  }
  cadre.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return; // au doigt, le défilement natif suffit
    const zone = cadre.getBoundingClientRect();
    cadre.scrollLeft = ((event.clientX - zone.left) / zone.width) * (cadre.scrollWidth - cadre.clientWidth);
    cadre.scrollTop = ((event.clientY - zone.top) / zone.height) * (cadre.scrollHeight - cadre.clientHeight);
  });
  dialogue.addEventListener('close', () => declencheur?.focus());
}

function initGuide() {
  const dialogue = document.getElementById('guide-tailles');
  const ouvrir = document.querySelector('[data-guide-ouvrir]');
  if (!dialogue || !ouvrir) return;
  setupDialog(dialogue);
  ouvrir.addEventListener('click', () => dialogue.showModal());
  dialogue.addEventListener('close', () => ouvrir.focus());
}

// Barre d'achat fixe en bas de l'écran (mobile) tant que le bouton principal n'est pas visible
function initAchatMobile(form) {
  const barre = document.querySelector('[data-achat-mobile]');
  const principal = form.querySelector('[data-ajouter-principal]');
  if (!barre || !principal || !('IntersectionObserver' in window)) return;
  const mobile = window.matchMedia('(max-width: 1020px)');
  let visible = true;
  const maj = () => {
    barre.hidden = !mobile.matches || visible;
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    maj();
  }).observe(principal);
  mobile.addEventListener('change', maj);
  barre.querySelector('[data-achat-mobile-bouton]').addEventListener('click', () => {
    const choisie = form.querySelector('input[name="taille"]:checked');
    const aChoisir = form.querySelector('input[name="taille"]');
    if (aChoisir && !choisie) {
      // Taille à choisir : on amène la personne au sélecteur
      form.querySelector('.fiche__tailles')?.scrollIntoView({ block: 'center' });
      aChoisir.focus({ preventScroll: true });
      return;
    }
    form.requestSubmit();
  });
}
