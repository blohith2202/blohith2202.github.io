addEventListener('load', async () => {
  const hello = document.querySelector('#hello');
  if (!hello) return;
  document.querySelectorAll('#mphoto, #mglow').forEach(el => el.remove());

  const sources = [...new Set([...[...hello.querySelectorAll('img')].map(i => i.getAttribute('src')),
    'cutout.png', 'photo.png', 'hero.png', 'photo.jpg'])].filter(Boolean);

  const transparent = src => new Promise(done => {
    const i = new Image();
    i.onerror = () => done(false);
    i.onload = () => {
      const c = document.createElement('canvas');
      c.width = c.height = 50;
      const g = c.getContext('2d');
      g.drawImage(i, 0, 0, 50, 50);
      const a = (x, y) => g.getImageData(x, y, 1, 1).data[3];
      done([a(0, 0), a(49, 0), a(0, 20), a(49, 20)].every(v => v < 25) && a(25, 40) > 200);
    };
    i.src = src;
  });

  let pick;
  for (const src of sources) if (await transparent(src)) { pick = src; break; }

  const img = document.createElement('img');
  img.id = 'mphoto';
  img.alt = 'B. Lohith';
  img.src = pick || 'photo.jpg';
  if (!pick) img.className = 'boxed';
  hello.append(img);

  function fit() {
    img.style.height = '';
    const button = document.querySelector('#v9go');
    if (!button || innerWidth > 1100) return;
    if (innerWidth / innerHeight >= 1.3) return img.style.height = '78vh';
    const space = hello.getBoundingClientRect().bottom - button.getBoundingClientRect().bottom - 12;
    img.style.height = Math.max(space, 140) + 'px';
  }
  [0, 700, 1500].forEach(t => setTimeout(fit, t));
  addEventListener('resize', fit);
});
