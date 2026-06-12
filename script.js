const header = document.querySelector('[data-header]');
const nav = document.querySelector('[data-nav]');
const toggle = document.querySelector('[data-nav-toggle]');
const revealItems = document.querySelectorAll('.reveal');

function setHeaderState() {
  header.classList.toggle('is-scrolled', window.scrollY > 8);
}

setHeaderState();
window.addEventListener('scroll', setHeaderState, { passive: true });

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.addEventListener('click', (event) => {
    if (event.target.matches('a')) {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealItems.forEach((item) => observer.observe(item));

const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    const phone = form.querySelector('input[name="phone"]');
    const name = form.querySelector('input[name="name"]');
    if (!name.value.trim() || !phone.value.trim()) {
      event.preventDefault();
      alert('Please enter a name and phone number before sending.');
    }
  });
}
