addEventListener('load', () => {
  [...document.querySelectorAll('body *')]
    .filter(el => !el.closest('svg') && el.textContent.trim() === 'BL' &&
      ![...el.children].some(c => c.textContent.trim() === 'BL'))
    .forEach(el => {
      el.classList.remove('bl-grade');
      el.classList.add('bl2');
      el.innerHTML = '<span class="b">B</span><span class="l">L</span>';
    });
});
