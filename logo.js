addEventListener('load', () => {
  document.head.insertAdjacentHTML('beforeend', '<style>aside .blx::after{display:none!important}</style>');
  const draw = size => `<span style="display:table;margin:0;font:800 ${size}/1 Sora,'Segoe UI',sans-serif;letter-spacing:1px;text-shadow:none;filter:none">
<span style="display:inline!important;color:#2fd98c;-webkit-text-fill-color:#2fd98c">B</span><span style="display:inline!important;color:#fff;-webkit-text-fill-color:#fff">L</span>
<span style="display:block;height:3px;margin-top:6px;border-radius:3px;background:#2fd98c"></span></span>`.replace(/>\n</g, '><');
  const set = (el, size) => {
    if (!el) return;
    el.innerHTML = draw(size);
    el.style.cssText += ';background:none;animation:none;filter:none;text-shadow:none';
  };
  set(document.querySelector('#entry .logo'), 'clamp(34px,6vmin,54px)');
  set(document.querySelector('aside .blx'), '32px');
});

