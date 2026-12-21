// En-tête : fond plein au défilement (page d'accueil), menu mobile et menu déroulant « Collection ».
const SCROLL_OFFSET = 40;
const TABLET = window.matchMedia('(max-width: 1020px)');

export function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  if (header.hasAttribute('data-transparent')) {
    const update = () => header.classList.toggle('is-scrolled', window.scrollY > SCROLL_OFFSET);
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  // Menu déroulant : ouverture au clic (et au clavier), fermeture avec Échap, clic extérieur ou sortie du focus
  const sousMenus = [...header.querySelectorAll('[data-submenu-toggle]')];
  const fermerSousMenus = (sauf) => {
    for (const bouton of sousMenus) if (bouton !== sauf) bouton.setAttribute('aria-expanded', 'false');
  };
  for (const bouton of sousMenus) {
    bouton.addEventListener('click', () => {
      const ouvert = bouton.getAttribute('aria-expanded') === 'true';
      fermerSousMenus(bouton);
      bouton.setAttribute('aria-expanded', String(!ouvert));
    });
    bouton.parentElement.addEventListener('focusout', (event) => {
      if (!TABLET.matches && !bouton.parentElement.contains(event.relatedTarget)) bouton.setAttribute('aria-expanded', 'false');
    });
  }
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-nav__groupe')) fermerSousMenus();
  });

  const toggle = header.querySelector('[data-menu-toggle]');
  const setOpen = (open) => {
    header.classList.toggle('is-menu-open', open);
    toggle?.setAttribute('aria-expanded', String(open));
    toggle?.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    document.documentElement.classList.toggle('no-scroll', open);
    if (!open) fermerSousMenus();
  };
  toggle?.addEventListener('click', () => setOpen(!header.classList.contains('is-menu-open')));

  header.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const ouvert = sousMenus.find((b) => b.getAttribute('aria-expanded') === 'true');
    if (ouvert && !TABLET.matches) {
      ouvert.setAttribute('aria-expanded', 'false');
      ouvert.focus();
    } else if (header.classList.contains('is-menu-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  // Un lien du menu referme le menu (utile pour les ancres de la même page)
  header.querySelector('#menu-principal')?.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  TABLET.addEventListener('change', () => {
    setOpen(false);
    fermerSousMenus();
  });
}
