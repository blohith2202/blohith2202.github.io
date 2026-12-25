addEventListener('load', () => {
  const hello = document.querySelector('#hello');
  if (!hello) return;

  const lines = Array.from({ length: 14 }, (_, i) =>
    `<path opacity="${1 - i * .06}" d="M0 ${80 + i * 6} C240 ${10 + i * 11} 480 ${200 - i * 3} 720 ${130 + i * 3} S1200 ${20 + i * 10} 1440 ${80 + i * 6}"/>`).join('');
  hello.insertAdjacentHTML('afterbegin',
    `<svg id="ribbon" viewBox="0 0 1440 220" preserveAspectRatio="none">
      <defs><linearGradient id="rg" gradientUnits="userSpaceOnUse" x1="0" x2="1440">
        <stop offset="0" stop-color="#39E6A0" stop-opacity=".8"/>
        <stop offset=".5" stop-color="#39E6A0" stop-opacity=".3"/>
        <stop offset="1" stop-color="#39E6A0" stop-opacity=".8"/>
      </linearGradient></defs><g>${lines}</g></svg>`);

  hello.querySelectorAll('*').forEach(el => {
    if (el.closest('#v9, #ribbon') || el.matches('img.v9photo')) return;
    const r = el.getBoundingClientRect();
    if (r.width && r.width < innerWidth * .45 && r.left + r.width / 2 < innerWidth * .35 && r.top + r.height / 2 < innerHeight * .35)
      el.style.setProperty('display', 'none', 'important');
  });
});
