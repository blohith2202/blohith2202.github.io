(() => {
const make = (tag, props) => Object.assign(document.createElement(tag), props);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const orbit = 'M -150 0 a 150 55 0 1 0 300 0 a 150 55 0 1 0 -300 0';
const atom = `<svg class="atom" viewBox="-170 -170 340 340" aria-hidden="true">
${[0, 60, 120].map((angle, i) => `<g transform="rotate(${angle})"><ellipse rx="150" ry="55"/>
<circle r="8"><animateMotion dur="${2.4 + i * .7}s" repeatCount="indefinite" path="${orbit}"/></circle></g>`).join('')}
<circle r="36" style="opacity:.15"/><text y="3">&lt;/&gt;</text></svg>`;

const intro = make('div', { id: 'intro', innerHTML: `${atom}
<h2 aria-label="${DATA.name}">${[...DATA.name].map((c, i) => `<i style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</i>`).join('')}</h2>
<p>${DATA.title}</p><button id="enter" class="fill">Enter Portfolio &#8594;</button>` });
document.body.append(intro);
document.body.classList.add('locked');
const rest = ['aside', 'header', 'main'].map(s => document.querySelector(s));
rest.forEach(el => el.inert = true);
const enter = intro.querySelector('button');
enter.focus();
enter.onclick = () => {
  intro.classList.add('gone');
  document.body.classList.remove('locked');
  rest.forEach(el => el.inert = false);
  scrollTo(0, 0);
  setTimeout(() => intro.remove(), 800);
};

const nav = make('nav', { innerHTML: ['overview', 'projects', 'about', 'contact']
  .map(id => `<a href="#${id}">${id[0].toUpperCase() + id.slice(1)}</a>`).join('') });
document.querySelector('header').prepend(nav);

document.querySelector('h1').innerHTML = ['Building', 'ideas', 'into', 'real-world', 'impact.']
  .map((w, i) => `<b class="${i === 3 ? 'g' : ''}" style="--i:${i}">${w}</b>`).join(' ');

document.querySelector('#overview').append(make('div', { className: 'hero-atom', innerHTML: atom }));

const subs = {
  projects: 'Innovative solutions for a smarter tomorrow.',
  skills: 'Tools I use to build intelligent solutions.'
};
for (const id in subs)
  document.querySelector(`#${id} h2`).after(make('p', { className: 'sub', textContent: subs[id] }));

addEventListener('click', e => {
  const b = e.target.closest('button, .btn');
  if (!b || !e.clientX) return;
  const r = b.getBoundingClientRect(), dot = make('span', { className: 'ripple' });
  dot.style.left = e.clientX - r.left + 'px';
  dot.style.top = e.clientY - r.top + 'px';
  b.append(dot);
  setTimeout(() => dot.remove(), 600);
});

if (calm) document.querySelectorAll('.atom').forEach(s => s.pauseAnimations());
})();
