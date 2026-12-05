/* RUWWAD pinned scroll-story controller — homepage only */
(() => {
  const journey = document.querySelector('.ruwwad-journey');
  if (!journey) return;
  const stage = journey.querySelector('.ruwwad-stage');
  const chapters = [...journey.querySelectorAll('.ruwwad-chapter')];
  const steps = [...journey.querySelectorAll('.ruwwad-steps li')];
  const progress = document.querySelector('.ruwwad-progress');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let active = -1;
  let ticking = false;

  function update() {
    const rect = journey.getBoundingClientRect();
    const travel = Math.max(1, journey.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, -rect.top / travel));
    const index = Math.min(chapters.length - 1, Math.floor(p * chapters.length));
    stage.style.setProperty('--journey-p', p.toFixed(4));
    stage.style.setProperty('--journey-dark', (p > .68 ? Math.min(1, (p - .68) / .25) : 0).toFixed(3));
    stage.classList.toggle('is-dark', p > .68);
    if (index !== active) {
      active = index;
      chapters.forEach((item, i) => item.classList.toggle('is-active', i === active));
      steps.forEach((item, i) => item.classList.toggle('is-active', i === active));
    }
    if (progress) {
      const pageRange = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${pageRange > 0 ? window.scrollY / pageRange * 100 : 0}%`;
    }
    ticking = false;
  }
  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }
  if (reduceMotion) {
    journey.style.height = 'auto';
    stage.style.position = 'relative';
    stage.style.height = 'auto';
    stage.style.minHeight = '100svh';
    chapters.forEach((item, i) => {
      item.style.position = 'relative';
      item.style.opacity = '1';
      item.style.visibility = 'visible';
      item.style.transform = 'none';
      item.style.marginBottom = i === chapters.length - 1 ? '0' : '28px';
    });
    const copy = journey.querySelector('.ruwwad-copy');
    copy.style.display = 'block';
    copy.style.padding = '70px 0 20px';
    journey.querySelector('.ruwwad-visual').style.display = 'none';
    journey.querySelector('.ruwwad-steps').style.display = 'none';
    return;
  }
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  update();
})();
