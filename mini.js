addEventListener('load', () => {
  const original = [...document.querySelectorAll('button, a')]
    .find(el => /Explore My Portfolio/i.test(el.textContent + (el.ariaLabel || '')));
  const outline = 'M584,236 569,246 544,274 531,293 521,316 521,342 530,377 525,391 525,412 538,444 553,459 568,497 572,514 572,543 560,566 531,595 387,655 373,671 349,879 348,955 341,991 340,1026 331,1061 336,1103 330,1158 327,1253 982,1253 998,1205 1037,1138 1046,1110 1057,1089 1069,1038 1018,861 1010,818 990,745 967,696 954,643 941,632 867,615 769,580 733,556 709,530 704,510 708,486 717,470 736,460 755,424 757,410 754,394 778,341 779,324 774,287 764,264 757,257 724,242 669,224 620,224Z M911,944 922,999 937,1052 920,1118 891,1134Z';
  let mini;

  if (original) {
    mini = document.createElement('div');
    mini.id = 'mini';
    mini.innerHTML = `<div class="t"><div class="logo">BL</div><h1>B. Lohith</h1>
<h2>Electronics Engineer &amp; <em>Developer</em></h2>
<p>I build hardware-software systems that connect real-world sensors with <em>intelligent data processing</em>.</p>
<button>Explore My Portfolio &rarr;</button></div>
<div class="pic"><svg class="me" viewBox="320 215 756 1039" preserveAspectRatio="xMidYMax meet" role="img" aria-label="B. Lohith">
<clipPath id="minicut"><path clip-rule="evenodd" d="${outline}"/></clipPath>
<image href="photo.jpg" width="1254" height="1254" clip-path="url(#minicut)"/></svg></div>`;
    document.body.append(mini);
    const shown = () => getComputedStyle(mini).display !== 'none';
    const done = () => { removeEventListener('keydown', key, true); mini.remove(); };
    const go = () => { mini.classList.add('gone'); original.click(); setTimeout(done, 700); };
    function key(e) {
      if (e.key !== 'Enter') return;
      if (!shown()) return done();
      e.preventDefault();
      e.stopImmediatePropagation();
      go();
    }
    mini.querySelector('button').onclick = go;
    addEventListener('keydown', key, true);
    original.addEventListener('click', () => { if (!shown()) done(); });
  }

  const polish = () => {
    document.querySelectorAll('h1').forEach(h => {
      if (h.classList.contains('name-grade') || !/^B\.\s*Lohith$/.test(h.textContent.trim())) return;
      h.innerHTML = 'B. <span class="grade">Lohith</span>';
      h.classList.add('name-grade');
    });
    const logos = [...document.querySelectorAll('body *')]
      .filter(el => !el.closest('svg') && el.textContent.trim() === 'BL');
    logos.forEach(logo => {
      if (!logo.children.length) logo.classList.add('bl-grade');
      const a = logo.getBoundingClientRect();
      if (!a.width) return;
      document.querySelectorAll('svg').forEach(svg => {
        const b = svg.getBoundingClientRect();
        if (svg.querySelector('ellipse') && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top)
          svg.style.display = 'none';
      });
    });
  };
  polish();
  setTimeout(polish, 1500);
});
