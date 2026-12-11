const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

const savedTheme = localStorage.getItem('konisha-theme');
if (savedTheme) root.setAttribute('data-theme', savedTheme);
function updateThemeIcon() {
  const dark = root.getAttribute('data-theme') !== 'light';
  themeToggle.innerHTML = `<i data-lucide="${dark ? 'sun' : 'moon'}"></i>`;
  if (window.lucide) lucide.createIcons();
}
updateThemeIcon();

themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  if (next === 'dark') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', next);
  localStorage.setItem('konisha-theme', next);
  updateThemeIcon();
});

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  menuToggle.innerHTML = `<i data-lucide="${navLinks.classList.contains('open') ? 'x' : 'menu'}"></i>`;
  if (window.lucide) lucide.createIcons();
});
document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const sections = [...document.querySelectorAll('main section[id]')];
const navItems = [...document.querySelectorAll('.nav-link')];
window.addEventListener('scroll', () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('progress').style.width = `${scrollable > 0 ? window.scrollY / scrollable * 100 : 0}%`;
  let current = 'home';
  sections.forEach(section => { if (window.scrollY >= section.offsetTop - 160) current = section.id; });
  navItems.forEach(item => item.classList.toggle('active', item.getAttribute('href') === `#${current}`));
}, {passive:true});

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${encodeURIComponent(message)}`;
  window.location.href = `mailto:konishabala33@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
});
document.getElementById('year').textContent = new Date().getFullYear();
if (window.lucide) lucide.createIcons();
