const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const D = DATA, icon = n => `<i data-lucide="${n}"></i>`;
const tags = a => a.map(t => `<span class="tag">${t}</span>`).join('');
const pages = [['overview','home'],['projects','layout-grid'],['about','user'],['skills','cpu'],['achievements','trophy'],['education','graduation-cap'],['contact','mail']];
const label = s => s[0].toUpperCase() + s.slice(1);

$('#side').innerHTML = `<h2>BL</h2><div class="avatar"><img src="photo.jpg" alt="${D.name}" onerror="this.parentNode.textContent='</>'"></div>
<h3>${D.name}</h3><small>${D.title}</small>
<nav>${pages.map(([p,i]) => `<a href="#${p}">${icon(i)}${label(p)}</a>`).join('')}</nav>
<a class="btn" href="#contact">Contact Me</a>
<div class="social"><a href="${D.github}" target="_blank" aria-label="GitHub">${icon('github')}</a><a href="${D.linkedin}" target="_blank" aria-label="LinkedIn">${icon('linkedin')}</a><a href="mailto:${D.email}" aria-label="Email">${icon('mail')}</a></div>`;

const types = ['All', ...new Set(D.projects.map(p => p.type))];
$('#app').innerHTML = `
<section id="overview"><span class="badge">${D.status}</span>
<h1>${D.headline.map(w => `<span>${w}</span>`).join(' ')}</h1>
<h3>I work with <span id="typed">${D.roles[0]}</span></h3><p>${D.intro}</p>
<div class="row"><a class="btn fill" href="#projects">Explore My Projects</a><a class="btn" href="resume.pdf" download="B_Lohith_Resume.pdf">${icon('download')}Download Resume</a><a class="btn" href="#contact">Get In Touch</a></div>
<div class="row">${D.stats.map(([n,t]) => `<div class="card"><div class="num" data-n="${n}">${n}</div><small>${t}</small></div>`).join('')}</div></section>
<section id="projects"><h2>Projects</h2><div class="row">${types.map(t => `<button data-f="${t}" class="${t === 'All' ? 'on-filter' : ''}">${t}</button>`).join('')}</div>
<div class="grid">${D.projects.map((p,i) => `<article class="card" data-type="${p.type}">${icon(p.icon)}<h3>${p.name}</h3><p>${p.text}</p><div class="row">${tags(p.tags)}</div><div class="row"><button data-p="${i}">Details &rarr;</button>${p.code ? `<a class="btn" href="${p.code}" target="_blank">GitHub</a>` : ''}${p.live ? `<a class="btn fill" href="${p.live}" target="_blank">Live Demo</a>` : ''}</div></article>`).join('')}</div></section>
<section id="about"><h2>About Me</h2><p>${D.about}</p><div class="grid">${[['circuit-board','Electronics and Embedded'],['code','Intelligent Software'],['atom','Quantum Technology']].map(([i,t]) => `<div class="card">${icon(i)}<h3>${t}</h3></div>`).join('')}</div></section>
<section id="skills"><h2>Skills</h2><div class="grid">${Object.entries(D.skills).map(([k,v]) => `<div class="card"><h3>${k}</h3><div class="row">${tags(v)}</div></div>`).join('')}</div></section>
<section id="achievements"><h2>Achievements</h2><div class="grid">${D.achievements.map(([i,h,t]) => `<div class="card">${icon(i)}<h3>${h}</h3><p>${t}</p></div>`).join('')}</div></section>
<section id="education"><h2>Education</h2><div class="line">${D.education.map(([y,h,t]) => `<div class="card"><small>${y}</small><h3>${h}</h3><p>${t}</p></div>`).join('')}</div></section>
<section id="contact"><h2>Let's Connect</h2><p>${D.location}</p><div class="row"><button id="copy">${icon('copy')}Copy Email</button></div>
<form id="form"><input name="n" placeholder="Name" required><input name="e" type="email" placeholder="Email" required><input name="s" placeholder="Subject" required><textarea name="m" rows="4" placeholder="Message" required></textarea><button class="fill">Open in Email App</button></form></section>`;
if (window.lucide) lucide.createIcons();

const root = document.documentElement;
try { if (localStorage.theme === 'light') root.classList.add('light'); } catch (e) {}
$('#theme').onclick = () => { const l = root.classList.toggle('light'); try { localStorage.theme = l ? 'light' : 'dark'; } catch (e) {} };
$('#menu').onclick = () => $('#side').classList.toggle('open');
$$('#side a').forEach(a => a.addEventListener('click', () => $('#side').classList.remove('open')));

$$('[data-f]').forEach(b => b.onclick = () => {
  $$('[data-f]').forEach(x => x.classList.toggle('on-filter', x === b));
  $$('[data-type]').forEach(c => c.classList.toggle('hide', b.dataset.f !== 'All' && c.dataset.type !== b.dataset.f));
});
$$('[data-p]').forEach(b => b.onclick = () => {
  const p = D.projects[b.dataset.p];
  $('#modal').innerHTML = `<h3>${p.name}</h3><ul>${p.points.map(x => `<li>${x}</li>`).join('')}</ul><form method="dialog"><button>Close</button></form>`;
  $('#modal').showModal();
});

function search() {
  const q = $('#q').value.toLowerCase();
  $('#results').innerHTML = pages.filter(([p]) => p.includes(q)).map(([p]) => `<a href="#${p}">${label(p)}</a>`).join('');
}
function openSearch() { if ($('#palette').open) return; $('#q').value = ''; search(); $('#palette').showModal(); }
$('#find').onclick = openSearch;
$('#q').oninput = search;
$('#q').onkeydown = e => { if (e.key === 'Enter') { const a = $('#results a'); if (a) a.click(); } };
$('#results').onclick = e => { if (e.target.closest('a')) $('#palette').close(); };
addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#palette').open) { $('#palette').close(); return; }
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
});

addEventListener('scroll', () => {
  const max = root.scrollHeight - innerHeight;
  $('#bar').style.width = (max ? scrollY / max * 100 : 0) + '%';
  $('#top').classList.toggle('show', scrollY > 500);
});
$('#top').onclick = () => scrollTo({ top: 0 });
$$('.card').forEach(c => c.onpointermove = e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--x', e.clientX - r.left + 'px');
  c.style.setProperty('--y', e.clientY - r.top + 'px');
});

if ('IntersectionObserver' in window) {
  root.classList.add('js');
  const show = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) x.target.classList.add('seen'); }), { threshold: .05 });
  const active = new IntersectionObserver(l => l.forEach(x => {
    if (x.isIntersecting) $$('nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + x.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  $$('section').forEach(s => { show.observe(s); active.observe(s); });
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let w = 0, c = D.roles[0].length, d = -1;
  (function type() {
    c += d;
    $('#typed').textContent = D.roles[w].slice(0, c);
    let wait = d > 0 ? 90 : 45;
    if (c >= D.roles[w].length) { d = -1; wait = 1600; }
    else if (c <= 0) { d = 1; w = (w + 1) % D.roles.length; }
    setTimeout(type, wait);
  })();
}

$('#copy').onclick = () => navigator.clipboard.writeText(D.email).then(() => $('#copy').textContent = 'Copied', () => $('#copy').textContent = D.email);
$('#form').onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  location.href = `mailto:${D.email}?subject=${encodeURIComponent(f.get('s'))}&body=${encodeURIComponent(f.get('m') + '\n\n' + f.get('n') + ' (' + f.get('e') + ')')}`;
};
