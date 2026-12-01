// Formulaire de contact :
// 1. présélectionne le sujet et l'expérience depuis l'adresse (?sujet=professionnel, ?format=journee) ;
// 2. désactive les champs des sujets non choisis, pour qu'ils ne soient pas envoyés.
(() => {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const subjects = ['reserver', 'sur-mesure', 'professionnel', 'partenariat'];
  const formats = ['escapade', 'coucher-de-soleil', 'demi-journee', 'journee'];

  let subject = params.get('sujet');
  const format = params.get('format');
  if (formats.includes(format)) {
    subject = 'reserver';
    const select = form.querySelector('#r-experience');
    if (select) select.value = format;
  }
  if (subjects.includes(subject)) {
    const radio = form.querySelector(`#sujet-${subject}`);
    if (radio) radio.checked = true;
  }

  // ?dossier=1 : coche la demande de dossier professionnel.
  if (params.get('dossier') === '1') {
    subject = 'professionnel';
    const radio = form.querySelector('#sujet-professionnel');
    if (radio) radio.checked = true;
    const box = form.querySelector('#p-dossier');
    if (box) box.checked = true;
  }

  const sync = () => {
    const chosen = form.querySelector('input[name="sujet"]:checked')?.value;
    form.querySelectorAll('fieldset[data-for]').forEach((fs) => {
      fs.disabled = fs.dataset.for !== chosen;
    });
  };
  form.addEventListener('change', (e) => { if (e.target.name === 'sujet') sync(); });
  sync();
})();
