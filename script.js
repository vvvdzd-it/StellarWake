const header = document.querySelector('.site-header');
const backToTop = document.getElementById('backToTop');
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

function updateScrollUI() {
  const scrolled = window.scrollY > 40;
  header.classList.toggle('compact', scrolled);
  backToTop.classList.toggle('visible', window.scrollY > 420);
}
window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});
