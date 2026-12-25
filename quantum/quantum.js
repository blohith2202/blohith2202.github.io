addEventListener('load', () => {
  const home = document.querySelector('#gallery');
  if (!home || document.querySelector('#qg')) return;
  const items = [
    ['interference', 'Superposition', 'Waves from two paths combine into bright and dark fringes'],
    ['entanglement', 'Entanglement', 'An artistic view of two linked particles'],
    ['bloch', 'Qubit', 'A Bloch sphere showing one qubit state']
  ];
  document.head.insertAdjacentHTML('beforeend', `<style>
    #qg{margin:0 0 40px;grid-column:1/-1;width:100%}
    #qg h3{font:800 28px Sora,sans-serif;margin:0 0 18px}
    #qg .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px}
    html body #qg figure{margin:0;position:relative;overflow:hidden;border-radius:14px;border:1px solid rgba(57,230,160,.3);cursor:zoom-in;aspect-ratio:16/10;background:#020908;transition:translate .25s,box-shadow .25s}
    #qg figure:hover,#qg figure:focus-visible{translate:0 -4px;box-shadow:0 12px 34px rgba(57,230,160,.35)}
    #qg img{width:100%;height:100%;object-fit:cover;display:block;transition:scale .4s}
    #qg figure:hover img{scale:1.07}
    #qg figcaption{position:absolute;inset:auto 0 0;padding:34px 16px 13px;background:linear-gradient(transparent,rgba(2,9,8,.95));color:#eafff5;font:700 16px Sora,sans-serif}
    #qv{width:min(94vw,1200px);padding:0;border:1px solid #39E6A0;border-radius:14px;background:#020908;color:#eafff5;font:15px Sora,sans-serif}
    #qv::backdrop{background:rgba(0,6,4,.9)}
    #qv img{width:100%;max-height:78vh;object-fit:contain;display:block}
    #qv p{margin:0;padding:14px 18px}
  </style>`);
  const box = document.createElement('div');
  box.id = 'qg';
  box.innerHTML = '<div class="grid">' + items.map(([f, t], i) =>
    `<figure tabindex="0" data-i="${i}"><img src="quantum/${f}.jpg" alt="${t}"><figcaption>${t}</figcaption></figure>`).join('') + '</div>';
  (home.querySelector('h1,h2') || { after: el => home.prepend(el) }).after(box);

  const view = document.createElement('dialog');
  view.id = 'qv';
  document.body.append(view);
  const open = e => {
    const card = e.target.closest('figure');
    if (!card) return;
    const [f, t, d] = items[card.dataset.i];
    view.innerHTML = `<img src="quantum/${f}.jpg" alt="${t}"><p><b>${t}.</b> ${d}. Click to close.</p>`;
    view.showModal();
  };
  box.addEventListener('click', open);
  box.addEventListener('keydown', e => e.key === 'Enter' && open(e));
  view.addEventListener('click', () => view.close());
});

