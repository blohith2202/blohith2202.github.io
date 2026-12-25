(() => {
const old = document.querySelector('#intro');
const atom = old?.querySelector('.atom');
old?.remove();
const hello = document.createElement('div');
hello.id = 'hello';
const letters = [...DATA.name].map((c, i) => `<i style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</i>`).join('');
hello.innerHTML = `<div class="txt"><h1 aria-label="${DATA.name}">${letters}</h1>
<h3>ECE Developer</h3><p>${DATA.intro}</p><button class="fill">Enter Portfolio</button></div>
<div class="stage"><img src="cutout.png" alt="${DATA.name}"></div>`;
if (atom) hello.querySelector('.stage img').before(atom);
document.body.append(hello);
document.body.classList.add('locked');
const rest = ['aside', 'header', 'main'].map(s => document.querySelector(s));
rest.forEach(el => el.inert = true);
const button = hello.querySelector('button');
button.focus();

function go(e) {
  removeEventListener('keydown', key);
  if (e?.clientX) {
    hello.style.setProperty('--px', e.clientX + 'px');
    hello.style.setProperty('--py', e.clientY + 'px');
  }
  hello.classList.add('gone');
  document.body.classList.remove('locked');
  document.body.classList.add('entered');
  rest.forEach(el => el.inert = false);
  scrollTo(0, 0);
  setTimeout(() => hello.remove(), 900);
}
function key(e) {
  if (e.key === 'Enter') { e.preventDefault(); go(); }
}
button.onclick = go;
addEventListener('keydown', key);

document.querySelector('#about p')?.insertAdjacentHTML('afterend',
  `<h3>Open to internships in</h3><div class="row">${['Embedded Systems and Firmware', 'IoT', 'AI/ML and Hardware + AI', 'Research and Engineering']
  .map(t => `<span class="tag">${t}</span>`).join('')}</div>`);
})();
