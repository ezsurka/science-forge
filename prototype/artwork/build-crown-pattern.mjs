// Run: node prototype/artwork/build-crown-pattern.mjs
// Packs the supplied vector outlines, then saves a static, editable SVG tile.
import { readFile, writeFile } from 'node:fs/promises';
const config = JSON.parse(await readFile(new URL('./crown-pattern.json', import.meta.url), 'utf8'));
const { width, height, gridStep: step, minimumGap: gap } = config;
if (width % step || height % step) throw new Error('Tile dimensions must be multiples of gridStep.');
const round = n => Number(n.toFixed(3));
const cols = width / step, rows = height / step;
const blocked = new Uint8Array(cols * rows);
const wrap = (n, size) => (n % size + size) % size;
const cell = (x, y) => wrap(y, rows) * cols + wrap(x, cols);
let state = config.seed >>> 0;
const random = () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; };

// The supplied outer paths use M/C/Z. Sampling is for packing only;
// rendering preserves every original vector path and transform unchanged.
function outline(d, offset) {
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d*\.)?\d+(?:e[-+]?\d+)?/g);
  const points = [];
  let i = 0, current = [0, 0];
  const pair = () => [+tokens[i++], +tokens[i++]];
  while (i < tokens.length) {
    const command = tokens[i++];
    if (command === 'M') { current = pair(); points.push(current); }
    else if (command === 'C') {
      const a = current, b = pair(), c = pair(), d = pair();
      for (let j = 1; j <= 18; j++) {
        const t = j / 18, u = 1 - t;
        points.push([0, 1].map(axis => u*u*u*a[axis] + 3*u*u*t*b[axis] + 3*u*t*t*c[axis] + t*t*t*d[axis]));
      }
      current = d;
    } else if (command !== 'Z') throw new Error(`Unsupported outline command: ${command}`);
  }
  return points.map(([x, y]) => [x + offset[0], y + offset[1]]);
}
function inside(x, y, points) {
  let result = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [ax, ay] = points[i], [bx, by] = points[j];
    if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) result = !result;
  }
  return result;
}
function distanceSquared(x, y, points) {
  let best = Infinity;
  for (let i = 0; i < points.length; i++) {
    const a = points[i], b = points[(i + 1) % points.length];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const t = Math.max(0, Math.min(1, ((x-a[0])*dx + (y-a[1])*dy) / (dx*dx+dy*dy || 1)));
    best = Math.min(best, (x-a[0]-t*dx)**2 + (y-a[1]-t*dy)**2);
  }
  return best;
}
const definitions = [], variants = [];
for (const [id, source] of Object.entries(config.leaves)) {
  const svg = await readFile(new URL(source.file, import.meta.url), 'utf8');
  const opening = svg.match(/<svg\b[^>]*>/)[0];
  const viewBox = opening.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  const style = opening.match(/style="([^"]+)"/)?.[1] || '';
  const body = svg.slice(svg.indexOf(opening) + opening.length, svg.lastIndexOf('</svg>')).trim();
  const firstPath = body.match(/<path\b[^>]*\bd="([^"]+)"/)[1];
  const points = outline(firstPath, source.outlineOffset);
  // One shared scale preserves the relative sizes of all supplied leaves.
  const scale = config.scale;
  const leafExtent = Math.max(viewBox[2], viewBox[3]) * scale;
  definitions.push(`    <g id="${id}" style="${style}" transform="translate(${-viewBox[2]/2} ${-viewBox[3]/2})">\n${body}\n    </g>`);
  for (const rotation of config.rotations) {
    const angle = rotation * Math.PI / 180, cos = Math.cos(angle), sin = Math.sin(angle);
    const boundary = points.map(([x, y]) => {
      const px = (x-viewBox[2]/2)*scale, py = (y-viewBox[3]/2)*scale;
      return [px*cos-py*sin, px*sin+py*cos];
    });
    const mask = [], halo = [];
    // A small safety margin compensates for the discretized collision grid.
    const clearance = gap + step * 1.5;
    const extent = Math.ceil((leafExtent + clearance) / step);
    for (let gy = -extent; gy <= extent; gy++) for (let gx = -extent; gx <= extent; gx++) {
      const x = gx*step, y = gy*step;
      const filled = inside(x, y, boundary);
      if (filled) mask.push([gx, gy]);
      if (filled || distanceSquared(x, y, boundary) <= clearance*clearance) halo.push([gx, gy]);
    }
    variants.push({ id, rotation, scale, boundary, mask, halo });
  }
}
const placements = [];
const leafIds = Object.keys(config.leaves);
const counts = Object.fromEntries(leafIds.map(id => [id, 0]));
const variantsByType = Object.fromEntries(leafIds.map(id => [id, variants.filter(v => v.id === id)]));
for (let attempt = 0; attempt < config.packingAttempts; attempt++) {
  // Choose only an underrepresented type, so smaller leaves cannot dominate.
  const minimum = Math.min(...Object.values(counts));
  const eligible = leafIds.filter(id => counts[id] === minimum);
  const type = eligible[Math.floor(random()*eligible.length)];
  const choices = variantsByType[type];
  const variant = choices[Math.floor(random()*choices.length)];
  const x = Math.floor(random()*cols), y = Math.floor(random()*rows);
  if (variant.mask.some(([dx,dy]) => blocked[cell(x+dx,y+dy)])) continue;
  placements.push({ x: x*step, y: y*step, variant });
  counts[type]++;
  for (const [dx,dy] of variant.halo) blocked[cell(x+dx,y+dy)] = 1;
}
// Keep only complete balanced sets; every exported tile has an exact 1:1:1 ratio.
while (placements.length % leafIds.length) {
  counts[placements.pop().variant.id]--;
}
if (!placements.length || new Set(Object.values(counts)).size !== 1) {
  throw new Error('Could not create a nonempty pattern with equal leaf counts.');
}
// Measure each leaf's nearest visible neighbour, including across tile seams.
const distances = placements.map((a, i) => {
  let best = Infinity;
  for (let j = 0; j < placements.length; j++) {
    if (i === j) continue;
    const b = placements[j];
    const dx = b.x-a.x-Math.round((b.x-a.x)/width)*width;
    const dy = b.y-a.y-Math.round((b.y-a.y)/height)*height;
    if (Math.hypot(dx,dy) > 150*config.scale*2 + 60) continue;
    for (const [x,y] of a.variant.boundary) best = Math.min(best, distanceSquared(x-dx,y-dy,b.variant.boundary));
  }
  return Math.sqrt(best);
});
const uses = [];
for (const [index, placement] of placements.entries()) {
  const { x, y, variant: v } = placement;
  const transform = `translate(${x} ${y}) rotate(${v.rotation}) scale(${round(v.scale)})`;
  uses.push(`  <g id="leaf-${index+1}" transform="${transform}"><use href="#${v.id}"/></g>`);
}
// Reuse the same placements at tile boundaries; the browser clips the tile.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <title>Educational Foundry — densely packed vector leaves</title>
  <desc>Seamless fixed-size tile using the three supplied SVG leaves. Every leaf has an editable translate, rotate and scale transform. No spirals or blank center.</desc>
  <defs>
${definitions.join('\n')}
    <g id="leaf-layout">
${uses.join('\n')}
    </g>
  </defs>
  <rect width="100%" height="100%" fill="${config.background}"/>
${[-height,0,height].flatMap(y => [-width,0,width].map(x => `  <use href="#leaf-layout" transform="translate(${x} ${y})"/>`)).join('\n')}
</svg>
`;
await writeFile(new URL('../assets/crown-pattern.svg', import.meta.url), svg);
const report = { leaves: placements.length, size: [width,height], sharedScale: config.scale, leafRatio: '1:1:1', targetMinimumGap: gap, measuredNearestGaps: { min: round(Math.min(...distances)), max: round(Math.max(...distances)) }, leafTypes: Object.fromEntries(Object.keys(config.leaves).map(id => [id, placements.filter(p => p.variant.id === id).length])) };
await writeFile(new URL('./crown-pattern-spacing.json', import.meta.url), JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));

// Refresh the inline definitions used to keep leaves whole at the canopy edge.
await import('./build-crown-edge.mjs');
