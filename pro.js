(() => {
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sec = document.createElement('section');
sec.id = 'gallery';
sec.innerHTML = '<h2>Quantum Gallery</h2>';
document.querySelector('#skills').before(sec);

document.querySelectorAll('nav').forEach(nav => {
  const a = document.createElement('a');
  a.href = '#gallery';
  a.textContent = 'Gallery';
  nav.querySelector('a[href="#about"]').before(a);
});

new IntersectionObserver(list => list.forEach(x => {
  if (!x.isIntersecting) return;
  sec.classList.add('seen');
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.hash === '#gallery'));
}), { rootMargin: '-40% 0px -55% 0px' }).observe(sec);

if (calm) return;

document.querySelectorAll('.card').forEach(c => {
  c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(700px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  });
  c.addEventListener('pointerleave', () => c.style.transform = '');
});

const cv = document.createElement('canvas'), g = cv.getContext('2d');
cv.id = 'particles';
document.body.append(cv);
const size = () => { cv.width = innerWidth; cv.height = innerHeight; };
size();
addEventListener('resize', size);
const P = Array.from({ length: 45 }, () => ({ x: Math.random(), y: Math.random(), dx: (Math.random() - .5) / 2500, dy: (Math.random() - .5) / 2500 }));
(function draw() {
  g.clearRect(0, 0, cv.width, cv.height);
  g.fillStyle = g.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--ac').trim();
  P.forEach((p, i) => {
    p.x = (p.x + p.dx + 1) % 1;
    p.y = (p.y + p.dy + 1) % 1;
    const x = p.x * cv.width, y = p.y * cv.height;
    g.globalAlpha = .6;
    g.fillRect(x, y, 2, 2);
    P.slice(i + 1).forEach(q => {
      const d = Math.hypot(x - q.x * cv.width, y - q.y * cv.height);
      if (d > 120) return;
      g.globalAlpha = (1 - d / 120) * .25;
      g.beginPath(); g.moveTo(x, y); g.lineTo(q.x * cv.width, q.y * cv.height); g.stroke();
    });
  });
  requestAnimationFrame(draw);
})();
})();
