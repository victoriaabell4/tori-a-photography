const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menuButton.textContent = open ? '×' : '☰';
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  menuButton.textContent = '☰';
}));

document.getElementById('year').textContent = new Date().getFullYear();


// GOOGLE APPS SCRIPT INQUIRY FORM

const scriptURL = 'https://script.google.com/macros/s/AKfycbxAGD-S6CVIz2eeN-_RXC_PcD-_t9lnc1nRKuMNGcD0tXJaRp6du8kxSnR6xhwvPoy8/exec';

const form = document.getElementById('inquiry-form');

form.addEventListener('submit', event => {
  event.preventDefault();

  const submitButton = form.querySelector('button[type="submit"]');

  submitButton.disabled = true;
  submitButton.textContent = 'SENDING...';

  fetch(scriptURL, {
    method: 'POST',
    body: new FormData(form)
  })
  .then(() => {
    form.reset();
    submitButton.textContent = 'INQUIRY SENT ✓';

    alert('Thank you for your inquiry! I will be in touch soon.');

    setTimeout(() => {
      submitButton.disabled = false;
      submitButton.innerHTML = 'SEND YOUR INQUIRY <span>↗</span>';
    }, 4000);
  })
  .catch(error => {
    console.error('Error!', error.message);

    submitButton.disabled = false;
    submitButton.innerHTML = 'SEND YOUR INQUIRY <span>↗</span>';

    alert('Something went wrong. Please email me directly at tori.a.photographs@gmail.com.');
  });
});
