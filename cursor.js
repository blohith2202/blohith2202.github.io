addEventListener('load', () => setTimeout(() => {
  if (!matchMedia('(pointer:fine)').matches) return;

  document.querySelectorAll('body *').forEach(el => {
    const s = getComputedStyle(el);
    if (s.position === 'fixed' && s.pointerEvents === 'none' && el.offsetWidth <= 100 && el.offsetHeight <= 100 && s.borderRadius !== '0px')
      el.classList.add('oldcur');
  });

  document.head.insertAdjacentHTML('beforeend', `<style>
    .oldcur{display:none!important}
    html,body{cursor:auto!important}
    a,button,figure,[role=button]{cursor:pointer!important}
    .cur{position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;border-radius:50%;opacity:0}
    #cdot{width:6px;height:6px;margin:-3px;background:#39E6A0;box-shadow:0 0 8px #39E6A0}
    #cring{width:30px;height:30px;margin:-15px;border:1.5px solid rgba(57,230,160,.75);box-sizing:border-box;transition:scale .1s,background-color .1s,opacity .1s}
    #cring.hot{scale:1.55;background:rgba(57,230,160,.12)}
    #cring.down{scale:.75}
  </style>`);

  const make = id => {
    const el = document.createElement('div');
    el.id = id;
    el.className = 'cur';
    el.style.zoom = 1 / (parseFloat(getComputedStyle(document.documentElement).zoom) || 1);
    document.documentElement.append(el);
    return el;
  };
  const dot = make('cdot'), ring = make('cring');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let x = 0, y = 0, rx = 0, ry = 0;

  addEventListener('pointermove', e => {
    x = e.clientX; y = e.clientY;
    dot.style.opacity = ring.style.opacity = 1;
    dot.style.translate = `${x}px ${y}px`;
    ring.classList.toggle('hot', !!e.target.closest?.('a,button,figure,input,textarea,[role=button]'));
  });
  addEventListener('pointerdown', () => ring.classList.add('down'));
  addEventListener('pointerup', () => ring.classList.remove('down'));
  document.documentElement.addEventListener('pointerleave', () => dot.style.opacity = ring.style.opacity = 0);

  (function follow() {
    const k = calm ? 1 : .65;
    rx += (x - rx) * k;
    ry += (y - ry) * k;
    ring.style.translate = `${rx}px ${ry}px`;
    requestAnimationFrame(follow);
  })();
}, 300));


