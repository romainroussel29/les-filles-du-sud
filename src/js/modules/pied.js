// Pied de page : colonnes en accordéon sur mobile, toujours ouvertes ailleurs.
const MOBILE = window.matchMedia('(max-width: 640px)');

export function initPied() {
  const boutons = [...document.querySelectorAll('[data-accordeon]')];
  if (!boutons.length) return;

  const appliquer = () => {
    for (const bouton of boutons) {
      bouton.disabled = !MOBILE.matches; // hors mobile, le titre n'est pas un bouton actif
      bouton.setAttribute('aria-expanded', String(!MOBILE.matches));
    }
  };
  for (const bouton of boutons) {
    bouton.addEventListener('click', () => {
      bouton.setAttribute('aria-expanded', String(bouton.getAttribute('aria-expanded') !== 'true'));
    });
  }
  MOBILE.addEventListener('change', appliquer);
  appliquer();
}
