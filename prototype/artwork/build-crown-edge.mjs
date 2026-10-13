import { readFile, writeFile } from 'node:fs/promises';

// Keep the editable SVG as the source, but avoid external mask requests at runtime.
const source = await readFile(new URL('../assets/crown-edge-mask.svg', import.meta.url), 'utf8');
const stylesheet = new URL('../styles.css', import.meta.url);
const css = await readFile(stylesheet, 'utf8');
const marker = /\/\* BEGIN GENERATED CROWN MASK \*\/[\s\S]*?\/\* END GENERATED CROWN MASK \*\//;
if (!marker.test(css)) throw new Error('Missing generated crown mask markers in styles.css');
const uri = `data:image/svg+xml,${encodeURIComponent(source.trim())}`;
const block = `/* BEGIN GENERATED CROWN MASK */
  --crown-edge-mask: url("${uri}");
  /* END GENERATED CROWN MASK */`;
await writeFile(stylesheet, css.replace(marker, () => block));
console.log('Embedded crown-edge-mask.svg in styles.css');

// Inline vector definitions let the page select whole leaves without file:// fetches.
const pattern = await readFile(new URL('../assets/crown-pattern.svg', import.meta.url), 'utf8');
const definitions = pattern.match(/<defs>([\s\S]*?)<\/defs>/)?.[1];
const tileSize = pattern.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
const edgeSize = source.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
const edgePath = source.match(/<path\b[^>]*\bd="([^"]+)"/)?.[1];
if (!definitions || !tileSize || !edgeSize || !edgePath) {
  throw new Error('Expected crown tile definitions and a single edge path with zero-origin viewBoxes');
}
const page = new URL('../index.html', import.meta.url);
const html = await readFile(page, 'utf8');
const artworkMarker = /<!-- BEGIN GENERATED CROWN LEAVES -->[\s\S]*?<!-- END GENERATED CROWN LEAVES -->/;
if (!artworkMarker.test(html)) throw new Error('Missing generated crown leaves markers in index.html');
const artwork = `<!-- BEGIN GENERATED CROWN LEAVES -->
          <svg class="crown-leaves" width="100%" height="100%" aria-hidden="true" focusable="false" data-tile-width="${tileSize[1]}" data-tile-height="${tileSize[2]}">
            <defs>${definitions}
              <path id="crown-boundary" data-width="${edgeSize[1]}" data-height="${edgeSize[2]}" d="${edgePath}"/>
            </defs>
            <g class="crown-leaf-instances"></g>
          </svg>
          <!-- END GENERATED CROWN LEAVES -->`;
await writeFile(page, html.replace(artworkMarker, () => artwork));
console.log('Embedded editable leaf definitions and crown boundary in index.html');
