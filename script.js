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

// Temporary mailto form. Change YOUR-EMAIL@example.com in this file and index.html.
// For a proper online form, follow the setup notes in README.md.
document.getElementById('inquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent('Photography inquiry — ' + data.get('name'));
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nDate: ${data.get('date')}\nLocation: ${data.get('location')}\n\nPlans:\n${data.get('message')}`
  );
  window.location.href = `mailto:tori.a.photographs@gmail.com?subject=${subject}&body=${body}`;
});
