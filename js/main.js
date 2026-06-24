/* NAPOLETANA — JavaScript */

// Scroll Reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Hamburger
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }));
}

// Active nav
const page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  if (a.getAttribute('href') === page) a.classList.add('active');
});

// Navbar shadow on scroll
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.style.boxShadow = window.scrollY > 40 ? '0 4px 30px rgba(0,0,0,0.7)' : 'none';
  });
}

// Form Validation
const form = document.getElementById('reservationForm') || document.getElementById('contactForm');
if (form) {
  function showError(field, msg) {
    const e = document.getElementById(field.id + 'Error');
    field.classList.add('error');
    if (e) { e.textContent = msg; e.classList.add('visible'); }
  }
  function clearError(field) {
    const e = document.getElementById(field.id + 'Error');
    field.classList.remove('error');
    if (e) e.classList.remove('visible');
  }
  function validateField(field) {
    const val = field.value.trim();
    if (field.hasAttribute('required') && val === '') { showError(field, 'This field is required.'); return false; }
    if (field.type === 'email' && val !== '') {
      if (!/^[^\s@]+@azhar\.edu\.eg$/i.test(val)) { showError(field, 'Email must end with @azhar.edu.eg'); return false; }
    }
    if (field.type === 'password' && val !== '') {
      if (val.length < 8) { showError(field, 'Password must be at least 8 characters.'); return false; }
    }
    if (field.type === 'tel' && val !== '') {
      if (!/^[\d\s\+\-\(\)]{7,}$/.test(val)) { showError(field, 'Enter a valid phone number.'); return false; }
    }
    if (field.type === 'checkbox' && field.hasAttribute('required') && !field.checked) { showError(field, 'This field is required.'); return false; }
    clearError(field); return true;
  }
  form.querySelectorAll('input,select,textarea').forEach(f => {
    f.addEventListener('blur',  () => validateField(f));
    f.addEventListener('input', () => clearError(f));
    f.addEventListener('change', () => clearError(f));
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('input,select,textarea').forEach(f => { if (!validateField(f)) valid = false; });
    if (valid) {
      const s = document.getElementById('formSuccess');
      if (s) { s.style.display = 'flex'; s.scrollIntoView({ behavior:'smooth', block:'center' }); form.reset(); setTimeout(() => s.style.display = 'none', 6000); }
    } else {
      const first = form.querySelector('.error');
      if (first) first.scrollIntoView({ behavior:'smooth', block:'center' });
    }
  });
}

document.querySelectorAll('a[target="_blank"]').forEach(a => a.setAttribute('rel','noopener noreferrer'));
