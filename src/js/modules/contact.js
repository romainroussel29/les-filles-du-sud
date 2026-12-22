// Formulaire de contact SIMULÉ (boutique de démonstration) : rien n'est enregistré ni envoyé.
// La validation native du navigateur (champs requis, format d'e-mail) s'applique avant cet envoi fictif.

export function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;
  const status = form.querySelector('[data-contact-status]');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.reset();
    status.hidden = false;
    status.textContent = 'Message simulé : dans une vraie boutique, il serait parti au service client. Ici, rien n’a été envoyé ni conservé.';
  });
}
