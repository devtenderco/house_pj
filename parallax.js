(() => {
  const hero = document.querySelector('.hero');
  const image = document.querySelector('.hero-background');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!hero || !image || reduceMotion.matches) return;

  let scheduled = false;
  const update = () => {
    const rect = hero.getBoundingClientRect();
    const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    const strength = window.innerWidth < 650 ? 22 : 46;
    const offset = (progress - 0.5) * strength;
    image.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
    scheduled = false;
  };
  const requestUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(update);
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  update();
})();
