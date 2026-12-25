(() => {
const photo = () => Object.assign(new Image(), { src: 'photo.jpg', alt: DATA.name, className: 'photo-box' });
document.querySelector('#intro')?.append(photo());
document.querySelector('.hero-atom')?.replaceChildren(photo());
document.querySelector('.avatar')?.replaceChildren(Object.assign(photo(), { className: '' }));
document.querySelector('#enter')?.addEventListener('click', () => document.body.classList.add('entered'));

// page order now matches the menu: Projects, Gallery, About
const gallery = document.querySelector('#gallery');
if (gallery) document.querySelector('#about').before(gallery);
const side = document.querySelector('aside a[href="#gallery"]');
if (side) {
  side.innerHTML = '<i data-lucide="image"></i>Gallery';
  side.addEventListener('click', () => document.querySelector('aside').classList.remove('open'));
  window.lucide?.createIcons();
}

if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
const dot = Object.assign(document.createElement('div'), { id: 'cur' });
const ring = Object.assign(document.createElement('div'), { id: 'ring' });
document.body.append(dot, ring);
let x = -100, y = -100, rx = x, ry = y;
addEventListener('pointermove', e => {
  x = e.clientX;
  y = e.clientY;
  ring.classList.toggle('big', !!e.target.closest('a, button, .card'));
});
addEventListener('pointerdown', () => ring.classList.add('down'));
addEventListener('pointerup', () => ring.classList.remove('down'));
(function follow() {
  rx += (x - rx) * .18;
  ry += (y - ry) * .18;
  dot.style.translate = `${x}px ${y}px`;
  ring.style.translate = `${rx}px ${ry}px`;
  requestAnimationFrame(follow);
})();
})();
