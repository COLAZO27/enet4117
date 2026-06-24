const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  const scrollPos = window.scrollY + 100;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
    }
  });
}

window.addEventListener('scroll', updateActiveLink);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  '.specialty-card, .news-card, .timeline-item, .contact-item, .history-note'
).forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = new FormData(contactForm);
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.textContent = 'Enviando...';
  submitBtn.disabled = true;

  fetch(contactForm.action, {
    method: 'POST',
    body: formData,
    headers: { 'Accept': 'application/json' }
  })
  .then(response => {
    if (response.ok) {
      contactForm.reset();
      submitBtn.textContent = 'Mensaje enviado';
      submitBtn.classList.add('btn-success');
      setTimeout(() => {
        submitBtn.textContent = 'Enviar Mensaje';
        submitBtn.disabled = false;
        submitBtn.classList.remove('btn-success');
      }, 4000);
    } else {
      submitBtn.textContent = 'Error al enviar. Intentá de nuevo.';
      submitBtn.disabled = false;
      setTimeout(() => {
        submitBtn.textContent = 'Enviar Mensaje';
      }, 3000);
    }
  })
  .catch(() => {
    submitBtn.textContent = 'Error de conexión. Intentá de nuevo.';
    submitBtn.disabled = false;
    setTimeout(() => {
      submitBtn.textContent = 'Enviar Mensaje';
    }, 3000);
  });
});
