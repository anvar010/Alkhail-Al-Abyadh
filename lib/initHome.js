export function initHome() {
// Header shadow on scroll
const nav = document.querySelector('header.nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 10));

// Mobile menu
const mobile = document.getElementById('mobile'), scrim = document.getElementById('scrim');
const openM = () => { mobile.classList.add('open'); scrim.classList.add('open'); };
const closeM = () => { mobile.classList.remove('open'); scrim.classList.remove('open'); };
document.getElementById('hamb').onclick = openM;
document.getElementById('mclose').onclick = closeM;
scrim.onclick = closeM;
mobile.querySelectorAll('a').forEach(a => a.onclick = closeM);

// Reveal on scroll
const io = new IntersectionObserver((es) => {
  es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}
