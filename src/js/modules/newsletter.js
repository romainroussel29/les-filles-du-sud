// Lettre d'information (pied de page) : inscription SIMULÉE.
// L'adresse est seulement vérifiée dans le navigateur : elle n'est ni enregistrée ni envoyée.

const FORMAT_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function initNewsletter() {
  for (const form of document.querySelectorAll('[data-newsletter]')) {
    const input = form.querySelector('input[type="email"]');
    const erreur = document.createElement('p');
    erreur.className = 'newsletter__erreur';
    erreur.id = `${input.id}-erreur`;
    erreur.hidden = true;
    input.closest('.newsletter__champ').after(erreur);

    const signaler = (message) => {
      erreur.textContent = message;
      erreur.hidden = !message;
      input.setAttribute('aria-invalid', String(Boolean(message)));
      input.setAttribute('aria-describedby', message ? `${erreur.id} newsletter-aide` : 'newsletter-aide');
    };
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true' && FORMAT_EMAIL.test(input.value.trim())) signaler('');
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = input.value.trim();
      if (!email) return signaler('Indiquez une adresse e-mail.'), input.focus();
      if (!FORMAT_EMAIL.test(email)) return signaler('Cette adresse ne semble pas valide, par exemple : prenom@exemple.fr'), input.focus();
      const message = document.createElement('p');
      message.className = 'newsletter__message';
      message.setAttribute('role', 'status');
      message.textContent = 'Merci ! Inscription simulée : dans cette démonstration, aucune adresse n’est enregistrée ni envoyée.';
      input.value = '';
      form.replaceWith(message);
    });
  }
}
