const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Flower Timer page: the video plays while it is on screen, unless the visitor paused it.
const box = document.querySelector('.vid');
if (box) {
  const v = box.querySelector('video'), b = box.querySelector('button');
  let paused = calm;
  const label = () => b.textContent = v.paused ? 'Play video' : 'Pause video';
  v.addEventListener('play', label); v.addEventListener('pause', label);
  b.addEventListener('click', () => { paused = !v.paused; v.paused ? v.play() : v.pause(); });
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) v.pause(); else if (!paused) v.play().catch(() => {}); }).observe(v);
}

// Contact menu: copy the email address.
const copy = document.querySelector('.copy'), said = document.querySelector('.copied'), menu = document.querySelector('.menu');
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(copy.dataset.copy); said.textContent = 'Email address copied'; }
  catch { said.textContent = 'Copying didn’t work. Click the address to send an email.'; }
});
menu.addEventListener('toggle', e => { if (e.newState === 'closed') said.textContent = ''; });
