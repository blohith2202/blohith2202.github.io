addEventListener('load', () => {
  const logo = [...document.querySelectorAll('aside *')].find(el => el.textContent.trim() === 'BL');
  if (!logo) return;
  logo.classList.add('blx');
  logo.innerHTML = '<span>BL</span>';

  const next = logo.nextElementSibling;
  if (next && !next.textContent.trim() && next.offsetHeight < 10) next.style.display = 'none';
});
