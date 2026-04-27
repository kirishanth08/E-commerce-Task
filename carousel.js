/* ================================================
   LUXE — Modern Shopping | carousel.js
   Hero offer carousel — auto-slide, dots, swipe
   ================================================ */

(function () {
  const track  = document.getElementById('carouselTrack');
  const dotsEl = document.getElementById('carouselDots');
  if (!track || !dotsEl) return;

  const slides = track.children;
  const total  = slides.length;
  let current  = 0;
  let autoTimer;

  /* --- Build dot indicators --- */
  function buildDots() {
    dotsEl.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const d = document.createElement('button');
      d.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', `Go to slide ${i + 1}`);
      d.onclick = () => goTo(i);
      dotsEl.appendChild(d);
    }
  }

  /* --- Navigate to a slide --- */
  function goTo(idx) {
    current = ((idx % total) + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    document.querySelectorAll('.carousel-dot').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
    resetTimer();
  }

  /* --- Auto-play timer --- */
  function resetTimer() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 4500);
  }

  /* --- Arrow buttons --- */
  document.getElementById('carouselPrev').onclick = () => goTo(current - 1);
  document.getElementById('carouselNext').onclick = () => goTo(current + 1);

  /* --- Touch / swipe support --- */
  let startX = 0;
  track.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
  });

  /* --- Mouse drag support --- */
  let mouseDown = false;
  let mouseStartX = 0;

  track.addEventListener('mousedown', e => {
    mouseDown   = true;
    mouseStartX = e.clientX;
  });

  track.addEventListener('mouseup', e => {
    if (!mouseDown) return;
    mouseDown = false;
    const diff = mouseStartX - e.clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
  });

  /* --- Pause on hover --- */
  track.addEventListener('mouseenter', () => clearInterval(autoTimer));
  track.addEventListener('mouseleave', () => resetTimer());

  /* --- Keyboard support --- */
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
  });

  /* --- Init --- */
  buildDots();
  resetTimer();
})();
