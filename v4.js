(() => {
const outline = 'M584,236 569,246 544,274 531,293 521,316 521,342 530,377 525,391 525,412 538,444 553,459 568,497 572,514 572,543 560,566 531,595 387,655 373,671 349,879 348,955 341,991 340,1026 331,1061 336,1103 330,1158 327,1253 982,1253 998,1205 1037,1138 1046,1110 1057,1089 1069,1038 1018,861 1010,818 990,745 967,696 954,643 941,632 867,615 769,580 733,556 709,530 704,510 708,486 717,470 736,460 755,424 757,410 754,394 778,341 779,324 774,287 764,264 757,257 724,242 669,224 620,224Z M911,944 922,999 937,1052 920,1118 891,1134Z';
let n = 0;
const cut = (box, cls = '', fit = 'xMidYMax meet') => {
  const id = 'cut' + n++;
  return `<svg class="${cls}" viewBox="${box}" preserveAspectRatio="${fit}" role="img" aria-label="${DATA.name}">
<clipPath id="${id}"><path clip-rule="evenodd" d="${outline}"/></clipPath>
<image href="photo.jpg" width="1254" height="1254" clip-path="url(#${id})"/></svg>`;
};
const role = 'Electronics Engineer & Developer';

const img = document.querySelector('#hello .stage img');
if (img) img.outerHTML = cut('320 215 756 1039', 'me');
const h3 = document.querySelector('#hello h3');
if (h3) h3.textContent = role;
const small = document.querySelector('aside small');
if (small) small.textContent = role;

const avatar = document.querySelector('.avatar');
const box = document.createElement('dialog');
box.id = 'me';
box.innerHTML = `${cut('340 210 620 660')}<h2>BL</h2><h3>${DATA.name}</h3><p>${role}</p><form method="dialog"><button>Close</button></form>`;
document.body.append(box);
box.onclick = e => { if (e.target === box) box.close(); };
if (avatar) {
  avatar.innerHTML = cut('450 210 400 400', '', 'xMidYMid slice');
  Object.assign(avatar, { tabIndex: 0, role: 'button', title: 'View photo', onclick: () => box.showModal() });
  avatar.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); box.showModal(); } };
}

const cards = [...document.querySelectorAll('#projects article')];
['QuantumVerse', 'Personal Health Companion', 'Smart Safety Helmet'].forEach(name => {
  const card = cards.find(c => c.querySelector('h3').textContent === name);
  if (card) card.parentNode.append(card);
});

const copy = document.querySelector('#copy');
if (copy) {
  const mail = document.createElement('div');
  mail.className = 'card mail';
  mail.innerHTML = `<a href="mailto:${DATA.email}">${DATA.email}</a>`;
  copy.parentNode.before(mail);
  copy.classList.add('fill');
  mail.append(copy);
}
})();
