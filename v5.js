(() => {
document.querySelector('#me')?.remove();
const old = document.querySelector('.avatar');
if (!old) return;
const avatar = old.cloneNode(false);
['tabindex', 'role', 'title'].forEach(a => avatar.removeAttribute(a));
avatar.innerHTML = `<svg viewBox="326 176 627 627" role="img" aria-label="${DATA.name}"><image href="photo.jpg" width="1254" height="1254"/></svg>`;
old.replaceWith(avatar);
})();
