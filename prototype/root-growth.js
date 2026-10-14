/* Scroll-scrubbed crossfade through the three supplied root illustrations. */
(() => {
  const ground = document.querySelector('.ground');
  const stages = [...document.querySelectorAll('.ground-art[data-root-stage]')];
  if (!ground || stages.length !== 3) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  // Viewport fractions: begin near the bottom, finish near the top.
  const settings = { start: 0.75, end: 0.6 };
  let ready = false, frame = 0;
  const clamp = value => Math.max(0, Math.min(1, value));

  const update = () => {
    frame = 0;
    if (!ready || reducedMotion.matches) {
      ground.classList.remove('root-growth-enabled');
      return;
    }
    const top = ground.getBoundingClientRect().top;
    const progress = clamp((innerHeight * settings.start - top) /
      (innerHeight * (settings.start - settings.end)));
    ground.style.setProperty('--root-stage-2', clamp(progress * 2));
    ground.style.setProperty('--root-stage-3', clamp(progress * 2 - 1));
    ground.classList.add('root-growth-enabled');
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  // Decode all stages before enabling fades, so an incoming image cannot be blank.
  Promise.all(stages.map(image => image.decode())).then(() => {
    ready = true;
    update();
  }).catch(() => {
    // Keep the final static illustration if an intermediate asset cannot load.
    ground.classList.remove('root-growth-enabled');
  });
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  addEventListener('pageshow', schedule);
  reducedMotion.addEventListener('change', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.querySelector('.tree-journey'));
})();
