(() => {
const hello = document.querySelector('#hello');
if (!hello) return;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

hello.querySelector('h3').innerHTML = 'Electronics Engineer &amp; <em>Developer</em>';
hello.querySelector('p').innerHTML = DATA.intro.replace('intelligent data processing', '<em>intelligent data processing</em>');
const button = hello.querySelector('button');
button.classList.remove('fill');
button.innerHTML = 'Explore My Portfolio <span>&rarr;</span>';

const lines = Array.from({ length: 16 }, (_, i) =>
  `<path d="M0 ${110 + i * 8} C180 ${10 + i * 11} 400 ${240 - i * 5} 700 ${110 + i * 7}"/>`).join('');
const wave = side => `<svg class="wave ${side}" viewBox="0 0 700 240" aria-hidden="true">${lines}</svg>`;
hello.insertAdjacentHTML('afterbegin', `<div class="arc"></div>${wave('l')}${wave('r')}`);

const atom = hello.querySelector('.atom');
if (atom) hello.querySelector('.txt').before(atom.cloneNode(true));

if (calm) return hello.querySelectorAll('.atom').forEach(a => a.pauseAnimations());
hello.addEventListener('pointermove', e => {
  hello.style.setProperty('--mx', (e.clientX / innerWidth - .5) * 14 + 'px');
});
})();
