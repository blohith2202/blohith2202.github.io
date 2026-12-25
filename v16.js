addEventListener('load', () => {
  const hello = document.querySelector('#hello');
  if (!hello) return;
  document.querySelector('#ribbon')?.remove();

  hello.querySelectorAll('*').forEach(el => {
    if (el.closest('#v9') || el.matches('img.v9photo')) return;
    const r = el.getBoundingClientRect();
    if (r.height && r.top > innerHeight * .55) el.style.setProperty('display', 'none', 'important');
  });

  const edge = 'M0 95 C240 40 460 60 720 100 S1200 150 1440 70';
  hello.insertAdjacentHTML('afterbegin',
    `<svg id="wave" viewBox="0 0 1440 160" preserveAspectRatio="none">
      <defs>
        <linearGradient id="wf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#39E6A0" stop-opacity=".28"/>
          <stop offset="1" stop-color="#39E6A0" stop-opacity=".02"/>
        </linearGradient>
        <linearGradient id="wl">
          <stop offset="0" stop-color="#39E6A0" stop-opacity=".2"/>
          <stop offset=".35" stop-color="#b9ffdf"/>
          <stop offset="1" stop-color="#39E6A0" stop-opacity=".3"/>
        </linearGradient>
      </defs>
      <path class="a" d="M0 70 C300 140 560 120 820 75 S1260 40 1440 110 V160 H0Z"/>
      <path class="b" d="${edge} V160 H0Z"/>
      <path class="c" d="${edge}"/>
    </svg>`);
});
