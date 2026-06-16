// ── THEME TOGGLE ──
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') { body.classList.add('light'); themeToggle.innerHTML = '<i class="fas fa-sun"></i>'; }
themeToggle.addEventListener('click', () => {
  body.classList.toggle('light');
  const isLight = body.classList.contains('light');
  themeToggle.innerHTML = isLight ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// ── CUSTOM CURSOR ──
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
const cursorClaw = document.getElementById('cursorClaw');
const spotlight = document.getElementById('cursorSpotlight');
document.addEventListener('mousemove', e => {
  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top = e.clientY + 'px';
  cursorRing.style.left = e.clientX + 'px';
  cursorRing.style.top = e.clientY + 'px';
  cursorClaw.style.left = e.clientX + 'px';
  cursorClaw.style.top = e.clientY + 'px';
  spotlight.style.left = e.clientX + 'px';
  spotlight.style.top = e.clientY + 'px';
});
document.querySelectorAll('a, button, [onclick]').forEach(el => {
  el.addEventListener('mouseenter', () => body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => body.classList.remove('cursor-hover'));
});

// ── SCROLL: back-to-top + nav shadow ──
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  document.getElementById('nav').style.boxShadow = window.scrollY > 20 ? '0 4px 30px rgba(0,0,0,0.4)' : 'none';
  backToTop.classList.toggle('visible', window.scrollY > 400);
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── TYPED TEXT ──
const phrases = ['Frontend Developer', 'React Specialist', 'Freelance Available', 'Remote-Ready Worldwide'];
let pi = 0, ci = 0, deleting = false;
function type() {
  const el = document.getElementById('typedText');
  const current = phrases[pi];
  el.textContent = deleting ? current.slice(0, ci--) : current.slice(0, ci++);
  if (!deleting && ci > current.length) { deleting = true; setTimeout(type, 1400); return; }
  if (deleting && ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; }
  setTimeout(type, deleting ? 50 : 90);
}
type();

// ── HAMBURGER ──
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});
function closeMobile() { document.getElementById('mobileMenu').classList.remove('open'); }

// ── ACTIVE NAV LINK ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
});

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.project-card, .skill-category, .timeline-item, .contact-item, .stat, .cert, .service-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// ── COPY EMAIL ──
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}
function copyEmail() {
  navigator.clipboard.writeText('mutimurapatrick3@gmail.com').then(() => showToast('✓ Email copied to clipboard!'));
}

// ── CONTACT FORM ──
function handleSubmit(e) {
  e.preventDefault();
  showToast('✓ Message sent! Patrick will get back to you soon.');
  e.target.reset();
}
