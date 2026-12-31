// Isi nomor WhatsApp format internasional tanpa "+", contoh: 628xxxxxxxxxx
const WA_NUMBER = "";
const $ = id => document.getElementById(id);
const chips = [...document.querySelectorAll('.chip')];
let state = window.claude?.hot?.data || {};
function render(){
  const en = document.documentElement.lang === 'en';
  const sel = chips.filter(c => c.getAttribute('aria-pressed') === 'true');
  $('picked').replaceChildren(...sel.map(c => {
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.textContent = c.textContent.trim() + '  ×';
    b.setAttribute('aria-label', (en ? 'Remove ' : 'Hapus ') + c.textContent.trim());
    b.onclick = () => { c.setAttribute('aria-pressed','false'); render(); };
    li.append(b); return li;
  }));
  const msg = en
    ? 'Hello Satu Bangku, I am ' + ($('nama').value.trim() || '...') +
      ($('org').value.trim() ? ' from ' + $('org').value.trim() : '') + '.' +
      ($('contact').value.trim() ? '\nContact: ' + $('contact').value.trim() : '') + '\n' +
      'Services: ' + (sel.length ? '\n- ' + sel.map(c => c.textContent.trim()).join('\n- ') : 'I would like to consult first') +
      ($('cerita').value.trim() ? '\nDetails: ' + $('cerita').value.trim() : '')
    : 'Halo Satu Bangku, saya ' + ($('nama').value.trim() || '...') +
      ($('org').value.trim() ? ' dari ' + $('org').value.trim() : '') + '.' +
      ($('contact').value.trim() ? '\nKontak: ' + $('contact').value.trim() : '') + '\n' +
      'Layanan: ' + (sel.length ? '\n- ' + sel.map(c => c.dataset.s).join('\n- ') : 'ingin konsultasi dulu') +
      ($('cerita').value.trim() ? '\nKebutuhan: ' + $('cerita').value.trim() : '');
  $('preview').textContent = msg;
  $('status').textContent = '';
  if (WA_NUMBER) { $('wa').hidden = false; $('wa').href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg); }
}
addEventListener('sb-lang-change', render);
chips.forEach(c => c.onclick = () => { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'); render(); });
$('f').addEventListener('input', render);
$('f').addEventListener('submit', e => e.preventDefault());
$('copy').onclick = async () => {
  const en = document.documentElement.lang === 'en';
  try { await navigator.clipboard.writeText($('preview').textContent); $('status').textContent = en ? 'Message copied.' : 'Pesan disalin.'; }
  catch { $('status').textContent = en ? 'Copy failed. Select the message text and copy manually.' : 'Gagal menyalin. Blok teks pesan lalu salin manual.'; }
};
$('y').textContent = new Date().getFullYear();
const desktopNotice = document.getElementById('desktop-notice');
desktopNotice?.querySelector('.desktop-notice-close')?.addEventListener('click', () => {
  desktopNotice.hidden = true;
});
function start(d){
  ['nama','contact','org','cerita'].forEach(k => { if (d && d[k]) $(k).value = d[k]; });
  chips.forEach(c => { if (d?.sel?.includes(c.dataset.s)) c.setAttribute('aria-pressed','true'); });
  render();
}
window.claude?.hot?.snapshot(() => ({nama:$('nama').value, contact:$('contact').value, org:$('org').value, cerita:$('cerita').value, sel:chips.filter(c=>c.getAttribute('aria-pressed')==='true').map(c=>c.dataset.s)}));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(state);
// Lanyard: tarik lalu lepas, kartu membal seperti pegas
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.lanyard').forEach(li => {
  const hang = li.querySelector('.hang'), lines = li.querySelectorAll('line');
  let x = 0, y = 0, vx = 0, vy = 0, grab = null, raf = 0;
  const draw = () => {
    hang.style.transform = `translate(${x}px,${y}px) rotate(${-x / 12}deg)`;
    lines.forEach(l => { l.setAttribute('x2', x); l.setAttribute('y2', 110 + y); });
  };
  const spring = () => {
    vx = (vx - x * .03) * .95; vy = (vy - y * .09) * .88;
    x += vx; y += vy; draw();
    if (Math.abs(x) + Math.abs(y) + Math.abs(vx) + Math.abs(vy) > .3) raf = requestAnimationFrame(spring);
    else { x = y = 0; draw(); }
  };
  const release = () => {
    if (!grab) return;
    grab = null; hang.classList.remove('drag');
    if (calm) { x = y = vx = vy = 0; draw(); } else spring();
  };
  li.addEventListener('reveal', () => { if (!grab) { cancelAnimationFrame(raf); vx = 7; vy = 6; spring(); } });
  hang.addEventListener('pointerdown', e => {
    if (e.button) return;
    cancelAnimationFrame(raf);
    grab = { px: e.clientX - x, py: e.clientY - y };
    hang.setPointerCapture(e.pointerId); hang.classList.add('drag');
  });
  hang.addEventListener('pointermove', e => {
    if (!grab) return;
    const nx = Math.max(-170, Math.min(170, e.clientX - grab.px)), ny = Math.max(-50, Math.min(190, e.clientY - grab.py));
    vx = nx - x; vy = ny - y; x = nx; y = ny; draw();
  });
  ['pointerup','pointercancel','lostpointercapture'].forEach(t => hang.addEventListener(t, release));
  hang.addEventListener('keydown', e => {
    if (calm || (e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault(); cancelAnimationFrame(raf); vx = 9; vy = 14; spring();
  });
});
// Animasi saat scroll
if (!calm) {
  // elemen yang terlihat bersamaan dimunculkan bergiliran
  const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting)
    .sort((a, b) => a.target.compareDocumentPosition(b.target) & 4 ? -1 : 1)
    .forEach((e, k) => {
      const el = e.target, delay = k * 180;
      io.unobserve(el);
      el.style.transitionDelay = delay + 'ms';
      el.style.setProperty('--d', delay + 'ms');
      el.classList.add('in');
      if (el.matches('.card')) el.classList.add('pop');
      setTimeout(() => el.dispatchEvent(new Event('reveal')), delay);
    }), { threshold: .12 });
  chips.forEach(c => c.parentElement.style.setProperty('--i', [...c.closest('ul').children].indexOf(c.parentElement)));
  document.querySelectorAll('.head > *, .card, #tentang h2, #tentang p, #tim > h2, #tim > p, .lanyard, #alur > h2, .steps li, #kontak, #f > label').forEach(el => {
    el.classList.add('rv'); io.observe(el);
  });
  // setelah muncul, lepas kelas supaya hover dan tarikan tetap responsif
  document.addEventListener('transitionend', e => {
    if (e.propertyName === 'translate' && e.target.classList.contains('rv')) { e.target.classList.remove('rv', 'in'); e.target.style.transitionDelay = ''; }
  });
}
const bar = document.querySelector('.bar'), scene = document.querySelector('.sitters');
const links = [...document.querySelectorAll('nav ul a')];
const up = document.querySelector('.up'), nav = document.querySelector('nav'), menu = document.querySelector('.menu');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu'); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
addEventListener('pointerdown', e => nav.contains(e.target) || setMenu(false));
const onScroll = () => {
  up.classList.toggle('show', scrollY > 500);
  up.style.setProperty('--p', scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  links.forEach(a => {
    const target = a.hash && document.querySelector(a.hash);
    if (!target) { a.removeAttribute('aria-current'); return; }
    const r = target.getBoundingClientRect();
    r.top < innerHeight * .4 && r.bottom > innerHeight * .4 ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  });
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const lenis = !calm && window.Lenis ? new Lenis({ autoRaf: true, lerp: .16 }) : null;
const header = document.querySelector('header');
const scrollToAnchor = (target, hash) => {
  const heading = target.id === 'top' ? 0 : target.querySelector('h1,h2') || target.querySelector('h3') || target;
  const reveal = heading && heading.closest('.rv');
  if (reveal) {
    reveal.classList.remove('rv', 'in');
    reveal.style.transitionDelay = '';
  }
  const offset = Math.ceil(header.getBoundingClientRect().bottom + 20);
  const top = heading === 0 ? 0 : heading.getBoundingClientRect().top + scrollY - offset;

  if (hash && location.hash !== hash) history.pushState(null, '', hash);
  if (lenis) {
    lenis.scrollTo(top, { duration: 1.1 });
    return;
  }

  window.scrollTo({ top, behavior: calm ? 'auto' : 'smooth' });
};
const findAnchor = hash => {
  if (!hash || hash === '#') return null;
  try { return document.getElementById(decodeURIComponent(hash.slice(1))); }
  catch { return null; }
};
document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search) return;
  const target = findAnchor(url.hash);
  if (!target) return;

  event.preventDefault();
  scrollToAnchor(target, url.hash);
});
addEventListener('popstate', () => {
  const target = findAnchor(location.hash);
  if (target) scrollToAnchor(target);
});
if (location.hash) {
  const target = findAnchor(location.hash);
  if (target) requestAnimationFrame(() => scrollToAnchor(target));
}

// Sorotan cahaya mengikuti kursor di kartu layanan
document.querySelectorAll('.card').forEach(card => card.addEventListener('pointermove', e => {
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', e.clientX - r.left + 'px');
  card.style.setProperty('--my', e.clientY - r.top + 'px');
}));
