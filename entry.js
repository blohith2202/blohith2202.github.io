(() => {
  const BL = '<span class="bl-b">B</span><span class="bl-l">L</span>';
  document.querySelector('#intro')?.remove();

  const orbit = 'M-56 0a56 20 0 1 0 112 0a56 20 0 1 0-112 0';
  const atom = [0, 60, 120].map((angle, i) => `<g transform="rotate(${angle})"><ellipse rx="56" ry="20"/>
<circle r="3"><animateMotion dur="${4 + i}s" repeatCount="indefinite" path="${orbit}"/></circle></g>`).join('');

  const entry = document.createElement('div');
  entry.id = 'entry';
  entry.innerHTML = `<div class="logo">${BL}</div>
<div class="text"><h1><span>B.</span><span>Lohith</span></h1>
<h2>Electronics Engineer &amp; <em>Developer</em></h2>
<p>I build hardware-software systems that connect real-world sensors with <em>intelligent data processing</em>.</p>
<button type="button">Explore My Portfolio &rarr;</button></div>
<div class="photo"><svg class="orb" viewBox="-60 -60 120 120" aria-hidden="true">${atom}<circle r="8"/></svg>
<img src="entry-photo.png" alt="B. Lohith"></div>
<svg class="wave" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M-2 60C240 5 480 25 720 60S1200 100 1442 35V102H-2Z"/></svg>`;
  document.body.append(entry);

  const rest = ['aside', 'header', 'main'].map(s => document.querySelector(s)).filter(Boolean);
  rest.forEach(el => el.inert = true);
  document.body.classList.add('locked');
  const button = entry.querySelector('button');
  button.focus({ preventScroll: true });

  function go() {
    removeEventListener('keydown', key, true);
    entry.classList.add('gone');
    document.body.classList.remove('locked');
    document.body.classList.add('entered');
    rest.forEach(el => el.inert = false);
    scrollTo(0, 0);
    setTimeout(() => entry.remove(), 220);
  }
  function key(e) {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    e.stopImmediatePropagation();
    go();
  }
  button.onclick = go;
  addEventListener('keydown', key, true);

  document.querySelector('#about p')?.insertAdjacentHTML('afterend',
    `<h3>Open to internships in</h3><div class="row">${['Embedded Systems and Firmware', 'IoT', 'AI/ML and Hardware + AI', 'Research and Engineering']
      .map(t => `<span class="tag">${t}</span>`).join('')}</div>`);

  addEventListener('load', () => {
    const logo = document.querySelector('aside .blx');
    if (logo) logo.innerHTML = `<span style="background:none;filter:none;animation:none;-webkit-text-fill-color:initial">${BL}</span>`;
  });
})();


