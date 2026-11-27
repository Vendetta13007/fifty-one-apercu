// Aperçu sans serveur : le formulaire n'envoie rien, il montre la page de remerciement.
document.querySelector('[data-contact-form]')?.addEventListener('submit',e=>{e.preventDefault();location.href='/fifty-one-apercu/merci/';});
