// Tunnel de commande SIMULÉ en fenêtre : livraison → paiement simulé → confirmation fictive.
// Boutique de démonstration : aucun champ bancaire, rien n'est enregistré ni envoyé.

import { PAYMENT_METHODS, SHIPPING_METHODS, isShippingFree } from './config.js';
import { clearCart, getCart } from './panier-store.js';
import { escapeHtml, formatPrice, icon, setupDialog } from './utils.js';

const PROCESSING_DELAY = 1200; // courte attente simulée

const emptyAddress = () => ({
  email: '',
  firstName: '',
  lastName: '',
  address: '',
  addressLine2: '',
  postalCode: '',
  city: '',
  phone: '',
  shippingMethod: 'domicile',
});
// Coordonnées fictives, pour tester sans saisir de vraies données
const DEMO_ADDRESS = {
  email: 'camille.demo@example.com',
  firstName: 'Camille',
  lastName: 'Exemple',
  address: '12 rue des Calanques',
  addressLine2: '',
  postalCode: '13000',
  city: 'Marseille',
  phone: '06 00 00 00 00',
};

let dialog = null;
let state = { step: 'shipping', address: emptyAddress(), paymentMethod: 'card', errors: {}, order: null };

const createOrderNumber = () => `VDS-${Math.floor(100000 + Math.random() * 900000)}`;

function totals() {
  const { lines, subtotal } = getCart();
  const method = SHIPPING_METHODS.find((m) => m.id === state.address.shippingMethod);
  const shippingCost = isShippingFree(method, subtotal) ? 0 : method.price;
  return { lines, subtotal, method, shippingCost, total: subtotal + shippingCost };
}

// ---------- Gabarits ----------

const field = (label, name, attributes = '', value = state.address[name]) => `
  <label class="field">
    ${label}
    <input name="${name}" value="${escapeHtml(value)}" ${attributes}>
  </label>`;

function shippingStep() {
  const { subtotal } = totals();
  return `
    <form class="checkout-form" data-step-form="shipping">
      <h2 class="title-wide">Vos coordonnées</h2>
      <p class="demo-note">Démonstration : n’indiquez pas vos vraies coordonnées. Rien n’est enregistré ni envoyé.</p>
      <button type="button" class="btn btn--line btn--block" data-demo-fill>Utiliser des données fictives</button>
      ${field('E-mail', 'email', 'required type="email" autocomplete="email"')}
      <div class="form-row form-row--even">
        ${field('Prénom', 'firstName', 'required autocomplete="given-name"')}
        ${field('Nom', 'lastName', 'required autocomplete="family-name"')}
      </div>
      ${field('Adresse', 'address', 'required autocomplete="address-line1"')}
      ${field('Complément d’adresse (facultatif)', 'addressLine2', 'autocomplete="address-line2"')}
      <div class="form-row">
        ${field('Code postal', 'postalCode', 'required inputmode="numeric" pattern="[0-9]{5}" title="5 chiffres" autocomplete="postal-code"')}
        ${field('Ville', 'city', 'required autocomplete="address-level2"')}
      </div>
      ${field('Téléphone, pour le transporteur', 'phone', 'required type="tel" autocomplete="tel" pattern="[0-9 +.]{10,}" title="Numéro de téléphone"')}
      <fieldset class="choice-group">
        <legend>Mode de livraison</legend>
        ${SHIPPING_METHODS.map(
          (method) => `
          <label class="choice">
            <input type="radio" name="shippingMethod" value="${method.id}" ${state.address.shippingMethod === method.id ? 'checked' : ''}>
            <span class="choice__text"><strong>${method.name}</strong><span>${method.delay}</span></span>
            <span class="choice__price">${isShippingFree(method, subtotal) ? 'Offerte' : formatPrice(method.price)}</span>
          </label>`,
        ).join('')}
      </fieldset>
      <button type="submit" class="btn btn--dark btn--block">Continuer vers le paiement</button>
    </form>`;
}

function paymentStep() {
  return `
    <form class="checkout-form" data-step-form="payment">
      <h2 class="title-wide">Paiement simulé</h2>
      <p class="demo-note">Boutique de démonstration réalisée par Phénix Dev : aucun paiement réel, aucune donnée bancaire demandée.</p>
      <fieldset class="choice-group">
        <legend>Moyen de paiement (illustration)</legend>
        ${PAYMENT_METHODS.map(
          (option) => `
          <label class="choice">
            <input type="radio" name="paymentMethod" value="${option.id}" ${state.paymentMethod === option.id ? 'checked' : ''}>
            <span class="choice__text"><strong>${option.name}</strong><span>${option.detail}</span></span>
          </label>`,
        ).join('')}
      </fieldset>
      <button type="submit" class="btn btn--dark btn--block">Simuler le paiement</button>
    </form>`;
}

function summary() {
  const { lines, subtotal, shippingCost, total } = totals();
  return `
    <aside class="checkout__summary" aria-labelledby="order-summary-title">
      <h2 id="order-summary-title" class="title-wide">Votre commande</h2>
      <ul class="summary-list">
        ${lines
          .map(
            (line) => `
          <li>
            <span class="summary-thumb">
              <img class="media" src="${escapeHtml(line.image)}" alt="" width="56" height="72" loading="lazy">
              <span class="summary-thumb__quantity" aria-label="Quantité : ${line.quantity}">${line.quantity}</span>
            </span>
            <span class="summary-name">${escapeHtml(line.name)}<small>${escapeHtml(line.color)}, ${escapeHtml(line.size)}</small></span>
            <span>${formatPrice(line.price * line.quantity)}</span>
          </li>`,
          )
          .join('')}
      </ul>
      <dl class="totals">
        <div><dt>Sous-total</dt><dd>${formatPrice(subtotal)}</dd></div>
        <div><dt>Livraison</dt><dd>${shippingCost === 0 ? 'Offerte' : formatPrice(shippingCost)}</dd></div>
        <div class="totals__grand"><dt>Total TTC</dt><dd>${formatPrice(total)}</dd></div>
      </dl>
    </aside>`;
}

function confirmation(order) {
  return `
    <div class="order-confirmation" role="status">
      ${icon('valide', 'order-confirmation__icon')}
      <h2 class="title-wide">Merci ${escapeHtml(order.firstName)} !</h2>
      <p>Commande simulée <strong>${order.number}</strong> (référence fictive).</p>
      <dl class="order-confirmation__details">
        <div><dt>Montant (simulé)</dt><dd>${formatPrice(order.total)}</dd></div>
        <div><dt>Livraison</dt><dd>${order.shippingMethod.name}, ${order.shippingMethod.delay.toLowerCase()}</dd></div>
        <div><dt>Adresse</dt><dd>${escapeHtml(order.address)}</dd></div>
      </dl>
      <p>Ceci est une démonstration : aucun paiement n’a été effectué, aucun e-mail envoyé et rien ne sera expédié.</p>
      <button type="button" class="btn btn--dark" data-checkout-finish>Continuer mes achats</button>
    </div>`;
}

function render() {
  let content;
  if (state.step === 'confirmed') {
    content = confirmation(state.order);
  } else if (state.step === 'processing') {
    content = `
      <div class="checkout-processing" role="status" aria-live="polite">
        <span class="spinner" aria-hidden="true"></span>
        <p>Simulation du paiement…</p>
      </div>`;
  } else {
    const onPayment = state.step === 'payment';
    content = `
      <div class="checkout">
        <div class="checkout__main">
          <ol class="checkout-steps" aria-label="Étapes de la commande">
            <li ${onPayment ? '' : 'aria-current="step"'}>${onPayment ? '<button type="button" data-goto="shipping">Livraison</button>' : 'Livraison'}</li>
            <li ${onPayment ? 'aria-current="step"' : ''}>Paiement simulé</li>
          </ol>
          ${onPayment ? paymentStep() : shippingStep()}
        </div>
        ${summary()}
      </div>`;
  }
  const closeButton =
    state.step === 'processing'
      ? ''
      : `<button type="button" class="dialog__close" data-dialog-close aria-label="Fermer">${icon('fermer')}</button>`;
  dialog.innerHTML = `<div class="dialog__body">${closeButton}${content}</div>`;
}

// ---------- Actions ----------

function goTo(step) {
  state.step = step;
  state.errors = {};
  render();
  dialog.querySelector('input:not([type="radio"]), button')?.focus();
}

function pay() {
  const { method, total } = totals();
  state.step = 'processing';
  render();
  setTimeout(() => {
    const { address } = state;
    state.order = {
      number: createOrderNumber(),
      total,
      shippingMethod: method,
      firstName: address.firstName,
      address: `${address.address}, ${address.postalCode} ${address.city}`,
    };
    state.step = 'confirmed';
    clearCart();
    render();
  }, PROCESSING_DELAY);
}

function finish() {
  state = { step: 'shipping', address: emptyAddress(), paymentMethod: 'card', errors: {}, order: null };
  dialog.close();
}

function handleInput(event) {
  const input = event.target;
  const form = input.closest('[data-step-form]');
  if (!form) return;

  if (form.dataset.stepForm === 'shipping') {
    state.address[input.name] = input.value;
    // Le prix de la livraison choisie change le récapitulatif
    if (input.name === 'shippingMethod') {
      dialog.querySelector('.checkout__summary').outerHTML = summary();
    }
    return;
  }

  if (input.name === 'paymentMethod') state.paymentMethod = input.value;
}

function handleSubmit(event) {
  const form = event.target.closest('[data-step-form]');
  if (!form) return;
  event.preventDefault();

  if (form.dataset.stepForm === 'shipping') {
    goTo('payment');
    return;
  }
  pay();
}

export function openCheckout() {
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.className = 'dialog dialog--checkout';
    dialog.setAttribute('aria-label', 'Commande');
    document.body.append(dialog);

    // Pas de fermeture pendant le paiement ; après la confirmation, la commande est remise à zéro.
    setupDialog(dialog, () => {
      if (state.step === 'processing') return false;
      if (state.step === 'confirmed') {
        finish();
        return false;
      }
      return true;
    });
    dialog.addEventListener('input', handleInput);
    dialog.addEventListener('change', handleInput);
    dialog.addEventListener('submit', handleSubmit);
    dialog.addEventListener('click', (event) => {
      const back = event.target.closest('[data-goto]');
      if (back) goTo(back.dataset.goto);
      if (event.target.closest('[data-checkout-finish]')) finish();
      if (event.target.closest('[data-demo-fill]')) {
        Object.assign(state.address, DEMO_ADDRESS);
        render();
        dialog.querySelector('[data-step-form="shipping"] button[type="submit"]')?.focus();
      }
    });
  }
  if (getCart().count === 0 && state.step !== 'confirmed') return;
  render();
  dialog.showModal();
}
