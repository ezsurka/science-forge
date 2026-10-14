/* Optional scroll inertia. The saved SVG and static canopy renderer stay intact. */
(() => {
  const canopy = document.querySelector('.canopy');
  const svg = canopy?.querySelector('.crown-leaves');
  const instances = svg?.querySelector('.crown-leaf-instances');
  if (!instances || new URLSearchParams(location.search).get('canopy-motion') === 'off') return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const namespace = 'http://www.w3.org/2000/svg';
  // Source SVG pixels, measured right/up from the bottom-left of each viewBox.
  const pivots = {
    leaf_1: { x: 25, y: 25, height: 150 },
    leaf_2: { x: 12.5, y: 12.5, height: 92 },
    leaf_3: { x: 25, y: 25, height: 150 },
  };
  // Unit-inertia torsional spring: force = scrollForce * scroll speed.
  // Low damping lets the leaves cross equilibrium several times after release.
  const settings = {
    scrollForce: 0.1, // Higher values apply a stronger force at the same scroll speed.
    stiffness: 60,   // Higher values make the oscillation faster.
    damping: 2,    // Lower values let the oscillation last longer.
    maxDegrees: 40,
    maxTravel: 60,
    torqueGain: 2.5,
  };
  const boundary = svg.querySelector('#crown-boundary');
  let leaves = [], frame = 0, previousTime = 0, previousY = scrollY;
  let speed = 0, position = 0, velocity = 0;

  const matrixOf = element => {
    let matrix = new DOMMatrix();
    const transforms = element.transform.baseVal;
    for (let i = 0; i < transforms.numberOfItems; i++) {
      matrix = matrix.multiply(transforms.getItem(i).matrix);
    }
    return matrix;
  };
  const reset = () => {
    cancelAnimationFrame(frame);
    frame = previousTime = speed = position = velocity = 0;
    previousY = scrollY;
    for (const leaf of leaves) leaf.group.removeAttribute('transform');
  };

  const prepare = () => {
    reset();
    observer.disconnect();
    leaves = [];
    const width = canopy.getBoundingClientRect().width;
    const heroHeight = canopy.querySelector('.crown').getBoundingClientRect().height;
    const edgeHeight = canopy.querySelector('.crown-edge').getBoundingClientRect().height;
    const fits = (bounds, travel) => {
      if (bounds.bottom + travel <= heroHeight) return true;
      const y = (bounds.bottom + travel - heroHeight) / edgeHeight * Number(boundary.dataset.height);
      const start = Math.max(.01, bounds.left - travel);
      const end = Math.min(width - .01, bounds.right + travel);
      const samples = Math.max(1, Math.ceil(end - start));
      for (let i = 0; i <= samples; i++) {
        const x = (start + (end - start) * i / samples) / width * Number(boundary.dataset.width);
        if (!boundary.isPointInFill(new DOMPoint(x, y))) return false;
      }
      return true;
    };
    for (const instance of [...instances.children]) {
      // A resize replaces these children with fresh static <use> instances.
      if (instance.tagName.toLowerCase() !== 'use') continue;
      const source = svg.querySelector(instance.getAttribute('href'));
      const type = source?.querySelector('use')?.getAttribute('href').slice(1);
      const spec = pivots[type];
      if (!spec) continue;
      const glyph = svg.querySelector(`#${type}`);
      const placement = matrixOf(instance).multiply(matrixOf(source));
      const pivot = new DOMPoint(spec.x, spec.height - spec.y)
        .matrixTransform(placement.multiply(matrixOf(glyph)));
      const box = instance.getBBox();
      const tile = matrixOf(instance);
      const corners = [[box.x, box.y], [box.x + box.width, box.y],
        [box.x, box.y + box.height], [box.x + box.width, box.y + box.height]]
        .map(([x, y]) => new DOMPoint(x, y).matrixTransform(tile));
      const bounds = { left: Math.min(...corners.map(p => p.x)), right: Math.max(...corners.map(p => p.x)), bottom: Math.max(...corners.map(p => p.y)) };
      const radius = Math.max(...corners.map(p => Math.hypot(p.x - pivot.x, p.y - pivot.y)));
      let travel = settings.maxTravel;
      while (travel > .1 && !fits(bounds, travel)) travel /= 2;
      const angle = Math.min(settings.maxDegrees * Math.PI / 180, 2 * Math.asin(Math.min(1, travel / (2 * radius))));
      // Vertical inertia produces opposite torque on left- and right-facing leaves.
      const centerX = (bounds.left + bounds.right) / 2;
      const leverage = Math.max(-1, Math.min(1, settings.torqueGain * (centerX - pivot.x) / radius));
      const group = document.createElementNS(namespace, 'g');
      group.classList.add('leaf-motion');
      group.dataset.leafType = type;
      group.dataset.pivotX = pivot.x;
      group.dataset.pivotY = pivot.y;
      instance.replaceWith(group);
      group.append(instance);
      leaves.push({ group, pivot, angle, leverage });
    }
    observer.observe(instances, { childList: true });
  };

  const tick = now => {
    frame = 0;
    if (reducedMotion.matches || document.hidden) { reset(); return; }
    const rect = canopy.getBoundingClientRect();
    if (rect.bottom <= 0 || rect.top >= innerHeight) { reset(); return; }
    const elapsed = previousTime ? (now - previousTime) / 1000 : 1 / 60;
    const dt = Math.min(.05, Math.max(.001, elapsed));
    const delta = scrollY - previousY;
    previousY = scrollY;
    previousTime = now;
    const measuredSpeed = Math.max(-4000, Math.min(4000, delta / dt));
    speed += (measuredSpeed - speed) * (1 - Math.exp(-dt / .05));
    // Signed force is proportional to speed; equilibrium stays at angle zero.
    const force = settings.scrollForce * speed;
    // Small integration steps keep the spring stable on slower displays.
    const steps = Math.ceil(dt / (1 / 120));
    for (let i = 0; i < steps; i++) {
      velocity += (force - settings.stiffness * position - settings.damping * velocity) * dt / steps;
      position += velocity * dt / steps;
      // A travel stop protects the canopy edge and prevents hidden energy buildup.
      if (Math.abs(position) > 1) {
        position = Math.sign(position);
        if (velocity * position > 0) velocity = 0;
      }
    }
    for (const leaf of leaves) {
      const degrees = Math.max(-1, Math.min(1, position)) * leaf.leverage * leaf.angle * 180 / Math.PI;
      leaf.group.setAttribute('transform', `rotate(${degrees} ${leaf.pivot.x} ${leaf.pivot.y})`);
    }
    if (Math.abs(speed) < .5 && Math.abs(position) < .0001 && Math.abs(velocity) < .001) {
      reset();
    } else frame = requestAnimationFrame(tick);
  };
  const onScroll = () => {
    if (frame || reducedMotion.matches || document.hidden) return;
    frame = requestAnimationFrame(tick);
  };
  const observer = new MutationObserver(prepare);
  prepare();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('pageshow', reset);
  document.addEventListener('visibilitychange', reset);
  reducedMotion.addEventListener('change', reset);
})();
