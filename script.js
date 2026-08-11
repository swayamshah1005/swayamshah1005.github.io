// ── entry hover spotlight (cursor-tracked glow) ──────────────────
document.querySelectorAll('a.entry').forEach((el) => {
  el.addEventListener('mousemove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--x', ((e.clientX - r.left) / r.width) * 100 + '%');
    el.style.setProperty('--y', ((e.clientY - r.top) / r.height) * 100 + '%');
  });
});

// ── reveal-on-load ────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('is-visible'), 60 * i);
  });
});

// ── lightbox ─────────────────────────────────────────────────────
function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  document.getElementById('lightbox-img').src = src;
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.remove('active');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
