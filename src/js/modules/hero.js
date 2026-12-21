// Premier écran de l'accueil : parallaxe légère de la photo et vidéo facultative.
import { prefersReducedMotion } from './utils.js';

export function initHero() {
  const media = document.querySelector('[data-parallaxe]');
  if (!media || prefersReducedMotion() || window.matchMedia('(max-aspect-ratio: 1/1)').matches) return; // en portrait, la photo est dans le flux
  const hero = media.parentElement;

  // Parallaxe : la photo défile à 75 % de la vitesse de la page, seulement tant que le hero est visible
  let attente = false;
  const deplacer = () => {
    attente = false;
    const y = window.scrollY;
    if (y <= hero.offsetHeight) media.style.translate = `0 ${Math.round(y * 0.25)}px`;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!attente) {
        attente = true;
        requestAnimationFrame(deplacer);
      }
    },
    { passive: true },
  );

  // Vidéo : chargée seulement sur grand écran et hors économie de données ; la photo reste dessous
  const video = media.querySelector('[data-hero-video]');
  const economie = navigator.connection?.saveData;
  if (!video || economie || !window.matchMedia('(min-width: 1021px)').matches) return;
  video.src = video.dataset.src;
  video.addEventListener('playing', () => video.classList.add('is-playing'), { once: true });
  video.play().catch(() => {}); // lecture refusée : la photo reste affichée
}
