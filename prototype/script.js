/* Scrolling and navigation work in CSS/HTML. JavaScript only refines presentation. */
(() => {
  const navigation = document.querySelector('.root-navigation');
  const sentinel = document.querySelector('#navigation-sentinel');
  if (!navigation || !sentinel) return;

  const trunk = document.querySelector('.trunk');
  const journey = document.querySelector('.tree-journey');
  const updateTrunkJoin = () => {
    if (trunk && journey) journey.style.setProperty('--trunk-section-height', `${trunk.getBoundingClientRect().height}px`);
  };
  updateTrunkJoin();
  if (trunk && 'ResizeObserver' in window) {
    new ResizeObserver(updateTrunkJoin).observe(trunk);
  } else {
    window.addEventListener('resize', updateTrunkJoin, { passive: true });
  }

  const updateNavigationHeight = () => {
    document.documentElement.style.setProperty('--nav-height', `${navigation.getBoundingClientRect().height}px`);
  };
  updateNavigationHeight();
  if ('ResizeObserver' in window) {
    new ResizeObserver(updateNavigationHeight).observe(navigation);
  } else {
    window.addEventListener('resize', updateNavigationHeight, { passive: true });
  }

  // Checking position also handles anchor jumps that skip across the viewport.
  let scheduled = false;
  const updatePinnedAppearance = () => {
    navigation.classList.toggle('is-stuck', sentinel.getBoundingClientRect().top < 0);
    scheduled = false;
  };
  const scheduleUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updatePinnedAppearance);
  };
  updatePinnedAppearance();
  document.documentElement.classList.add('navigation-enhanced');
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  window.addEventListener('pageshow', scheduleUpdate);
})();
