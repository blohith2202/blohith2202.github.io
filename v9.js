(() => {
  const hello = document.querySelector('#hello');
  const old = hello && hello.querySelector('.txt button');
  if (!old) return;
  const photo = hello.querySelector('img');
  if (photo) photo.classList.add('v9photo');

  const name = [...'B. Lohith']
    .map((c, i) => `<span style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
  const v9 = document.createElement('div');
  v9.id = 'v9';
  v9.innerHTML = `<div class="box"><h1>${name}</h1>
    <h2>Electronics Engineer &amp; <em>Developer</em></h2><hr>
    <p>I build hardware-software systems that connect real-world sensors with <em>intelligent data processing</em>.</p>
    <button id="v9go">Explore My Portfolio <b>&#8594;</b></button></div>`;
  hello.append(v9);

  hello.addEventListener('pointermove', e => {
    if (photo) photo.style.setProperty('--px', (e.clientX / innerWidth - .5) * -12 + 'px');
  });

  v9.querySelector('#v9go').addEventListener('click', () => {
    v9.classList.add('out');
    if (photo) photo.classList.add('out');
    setTimeout(() => {
      old.click();
      const show = (sel, from, start, step = 0) =>
        document.querySelectorAll(sel).forEach((el, i) => el.animate(
          [{ opacity: 0, translate: from }, { opacity: 1, translate: '0 0' }],
          { duration: 450, delay: start + i * step, easing: 'ease-out', fill: 'backwards' }));
      show('aside', '-40px 0', 100);
      show('header', '0 -25px', 150);
      show('#overview > :not(.hero-atom)', '0 25px', 200, 70);
    }, 200);
  });
})();


