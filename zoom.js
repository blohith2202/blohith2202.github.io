setInterval(() => {
  const entry = document.querySelector('#entry');
  const onFirst = entry && entry.contains(document.elementFromPoint(innerWidth / 2, innerHeight / 2));
  const zoom = !onFirst && innerWidth >= 1000 ? '1.1' : '';
  if (document.documentElement.style.zoom !== zoom) document.documentElement.style.zoom = zoom;
}, 200);
