document.getElementById('yr').textContent = new Date().getFullYear();
const top = document.getElementById('totop');
addEventListener('scroll', () => top.classList.toggle('show', scrollY > 600), {passive:true});
const items = document.querySelectorAll('.about-text, .about-photo, .col, .yellow, .two > div, .work .proj, footer .display');
items.forEach(el => el.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12});
  items.forEach(el => io.observe(el));
} else items.forEach(el => el.classList.add('in'));
