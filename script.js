// Pour l'amour des maths — interactions légères, sans dépendance.
(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open', !expanded);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  const words = ['aimer', 'kiffer', 'adorer', 'apprivoiser', 'célébrer', 'chérir', 'idolâtrer', 'vénérer'];
  const changingWord = document.getElementById('changing-word');
  if (changingWord && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let index = 0;
    window.setInterval(() => {
      index = (index + 1) % words.length;
      changingWord.animate([{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 350 });
      changingWord.textContent = words[index];
    }, 2300);
  }

  const form = document.getElementById('contribution-form');
  const feedback = document.getElementById('form-feedback');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = encodeURIComponent('Contribution au festival Pour l’amour des maths — 2027');
      const body = encodeURIComponent(
        `Bonjour,\n\nJe souhaite contribuer au festival Pour l’amour des maths.\n\nNom : ${data.get('name')}\nE-mail : ${data.get('email')}\nProfil : ${data.get('profile') || 'Non précisé'}\n\nProposition :\n${data.get('idea')}\n\nÀ bientôt !`
      );
      // Adresse volontairement non préremplie : à configurer lorsque le contact officiel sera défini.
      window.location.href = `mailto:?subject=${subject}&body=${body}`;
      if (feedback) feedback.textContent = 'Votre logiciel de messagerie devrait s’ouvrir avec votre proposition préremplie. Ajoutez l’adresse officielle du festival comme destinataire avant l’envoi.';
    });
  }
})();
