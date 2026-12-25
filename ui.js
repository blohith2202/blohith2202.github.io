(() => {
  const shown = el => el && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';

  document.addEventListener('click', e => {
    const aside = document.querySelector('aside');
    const toggle = [...document.querySelectorAll('button,[role=button]')].find(b => shown(b) &&
      (b.textContent.trim() === '\u2630' || /menu|burger|hamburger/i.test(`${b.id} ${b.className} ${b.getAttribute('aria-label')}`)));
    if (aside && toggle && shown(aside) && !aside.contains(e.target) && !toggle.contains(e.target)) {
      const r = aside.getBoundingClientRect();
      if (r.right > 20 && r.left < innerWidth - 20) toggle.click();
    }

    const input = [...document.querySelectorAll('input[type=search], input[placeholder*=search i], dialog input, [id*=search i] input, [class*=palette i] input')].find(shown);
    if (!input) return;
    let panel = input.closest('dialog') || input;
    while (panel.tagName !== 'DIALOG' && panel.parentElement !== document.body) {
      const p = panel.parentElement.getBoundingClientRect();
      if (p.width >= innerWidth * .9 && p.height >= innerHeight * .8) break;
      panel = panel.parentElement;
    }
    const r = panel.getBoundingClientRect();
    const inside = panel.contains(e.target) && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (inside || !e.isTrusted || (!e.clientX && !e.clientY)) return;

    if (panel.tagName === 'DIALOG') return panel.close();
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    setTimeout(() => {
      if (shown(input)) document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }));
    }, 250);
  }, true);
})();
