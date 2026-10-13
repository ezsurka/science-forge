/* Keep the saved leaf arrangement, removing only leaves that cross the lower edge. */
(() => {
  const canopy = document.querySelector('.canopy');
  const crown = document.querySelector('.crown');
  const edge = document.querySelector('.crown-edge');
  const foliage = document.querySelector('.foliage');
  const svg = document.querySelector('.crown-leaves');
  if (!canopy || !crown || !edge || !foliage || !svg) return;

  const boundary = svg.querySelector('#crown-boundary');
  if (!boundary || typeof boundary.isPointInFill !== 'function') return;
  const instances = svg.querySelector('.crown-leaf-instances');
  const tileWidth = Number(svg.dataset.tileWidth);
  const tileHeight = Number(svg.dataset.tileHeight);
  const boundaryWidth = Number(boundary.dataset.width);
  const boundaryHeight = Number(boundary.dataset.height);
  const namespace = 'http://www.w3.org/2000/svg';
  const makeLeaf = id => {
    const leaf = document.createElementNS(namespace, 'use');
    leaf.setAttribute('href', `#${id}`);
    return leaf;
  };

  // Measure the original vectors after all their rotations/transforms. A full
  // bounding rectangle is conservative: even curved tips keep clear of the edge.
  svg.style.display = 'block';
  const leaves = [...svg.querySelectorAll('#leaf-layout > g')].map(source => {
    const leaf = makeLeaf(source.id);
    instances.append(leaf);
    const bounds = leaf.getBBox();
    leaf.remove();
    return { id: source.id, bounds };
  });
  if (leaves.length === 0 || leaves.some(({ bounds }) => bounds.width <= 0)) {
    svg.style.removeProperty('display');
    return; // Retain the static tile if vector measurement is unavailable.
  }

  let lastSize = '';
  const render = () => {
    const width = canopy.getBoundingClientRect().width;
    const height = canopy.getBoundingClientRect().height;
    const heroHeight = crown.getBoundingClientRect().height;
    const edgeHeight = edge.getBoundingClientRect().height;
    const gap = parseFloat(getComputedStyle(canopy).getPropertyValue('--crown-leaf-edge-gap')) || 14;
    const size = [width, height, heroHeight, edgeHeight, gap].join(',');
    if (!width || !edgeHeight || size === lastSize) return;
    lastSize = size;
    const originX = (width - tileWidth) / 2; // Matches background-position: center top.
    const fragment = document.createDocumentFragment();
    const point = svg.createSVGPoint();

    const fits = (left, right, bottom) => {
      if (bottom + gap <= heroHeight) return true;
      point.y = (bottom + gap - heroHeight) / edgeHeight * boundaryHeight;
      if (point.y >= boundaryHeight) return false;
      // Check the entire lower side, not just the corners: the outline has dips.
      const start = Math.max(0, left);
      const end = Math.min(width, right);
      const steps = Math.max(1, Math.ceil((end - start) / 2));
      for (let step = 0; step <= steps; step++) {
        point.x = Math.min(width - 0.01, Math.max(0.01, start + (end - start) * step / steps)) / width * boundaryWidth;
        if (!boundary.isPointInFill(point)) return false;
      }
      return true;
    };

    for (let row = -1; row <= Math.ceil(height / tileHeight); row++) {
      for (let column = Math.floor(-originX / tileWidth) - 1; column <= Math.ceil((width - originX) / tileWidth); column++) {
        const x = originX + column * tileWidth;
        const y = row * tileHeight;
        for (const { id, bounds } of leaves) {
          const left = x + bounds.x, right = left + bounds.width;
          const top = y + bounds.y, bottom = top + bounds.height;
          if (right <= 0 || left >= width || bottom <= 0 || top >= height) continue;
          if (!fits(left, right, bottom)) continue;
          const leaf = makeLeaf(id);
          leaf.setAttribute('transform', `translate(${x} ${y})`);
          fragment.append(leaf);
        }
      }
    }
    instances.replaceChildren(fragment);
    foliage.classList.add('has-whole-leaves');
    svg.style.removeProperty('display');
  };

  render();
  let frame = 0;
  const scheduleRender = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(render);
  };
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(scheduleRender);
    [canopy, crown, edge].forEach(element => observer.observe(element));
  } else {
    window.addEventListener('resize', scheduleRender, { passive: true });
  }
})();
