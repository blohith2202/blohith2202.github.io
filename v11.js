addEventListener('load', () => {
  const photo = document.querySelector('#hello img.v9photo');
  if (!photo || innerHeight > innerWidth) return;
  setTimeout(() => photo.style.setProperty('transform', getComputedStyle(photo).transform, 'important'), 900);
});

