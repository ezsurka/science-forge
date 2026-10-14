# Crown leaf pattern

The crown uses the supplied `leaf_1.svg`, `leaf_2.svg`, and `leaf_3.svg`, randomly positioned and rotated in a densely packed, seamless tile over **#ADC178**. The saved pattern fills the entire crown; it has no spirals or blank central area.

All three leaves use **one shared scale of 0.6**. The original relative dimensions are preserved: leaves 1 and 3 have 90 × 90 px unrotated canvases, while leaf 2 has a 30.6 × 55.2 px canvas. Rotation can change the axis-aligned bounding box, but never the shape's proportions or relative size.

Each complete tile contains exactly **11 of each leaf type (33 total)**. The generator only selects underrepresented types and exports complete equal-count sets, so the ratio stays **1:1:1** after regeneration. Cropping at viewport edges can make the visible counts differ.

The tile repeats at its native **640 × 640 CSS pixel size** on desktop and mobile. It is not stretched to fit the screen, so leaf size and spacing stay consistent as the viewport changes.

## Change the overall arrangement

Edit `crown-pattern.json`, then run from the project root:

```sh
node prototype/artwork/build-crown-pattern.mjs
```

- `seed`: change this number to produce a different randomized arrangement. The same seed reproduces the same layout; nothing jumps around on page reload.
- `scale`: one scale factor applied equally to all three SVGs. There is no per-type resizing or random size variation.
- `minimumGap`: the desired minimum distance between the actual visible outlines. The packing grid adds a small safety margin. The current arrangement has approximately **29–43 px nearest-neighbour gaps**, including at tile seams.
- `rotations`: the angles from which each placement is selected randomly. The current set includes every 15° around a full turn.
- `width`, `height`: the repeating tile size in CSS pixels.
- `packingAttempts`: how many random placements to try while filling the remaining spaces. Placements that would overlap or violate spacing are rejected; types with the lowest current count are prioritized to preserve equal abundance.
- `gridStep`: the resolution of the shape-packing calculation; currently 2 px.
- `background`: tile color. If changing this, also update `--crown-background` in `../styles.css` for the lower crown edge and fallback.

The generator embeds the original SVG paths and transforms directly, preserving their colors and curves. The outline sampling is used only to check spacing; displayed leaves remain vectors. Copies of the source SVGs are in `../assets/leaves/`; root-level source files remain unchanged.

`crown-pattern-spacing.json` records the leaf counts, shared scale, and approximate nearest-neighbour edge gaps. Spacing is measured between visible outer contours, not between SVG canvas rectangles. The gap across a larger empty pocket or between two non-neighbouring leaves is naturally larger.

## Edit individual leaves

Open `../assets/crown-pattern.svg`. Each placement has a stable ID and editable transform inside `leaf-layout`:

```xml
<g id="leaf-1" transform="translate(160 110) rotate(150) scale(0.6)">
  <use href="#leaf_1"/>
</g>
```

Change `translate` to move a leaf, `rotate` to turn it, or `href` to choose its type. Then run `node prototype/artwork/build-crown-edge.mjs` to synchronize the page’s inline leaf definitions. Keep `scale(0.6)` the same across placements to preserve the original relative sizes. Copies around the tile boundaries provide seamless repetition automatically.

Rebuilding from JSON overwrites direct edits to the generated SVG. Direct edits also invalidate the recorded spacing measurements until rechecked, so preserve a separate copy if you want to maintain hand adjustments.

The static tile displays without a build step. JavaScript fits whole leaves to the lower edge; rebuilding is only needed after editing artwork sources or configuration.

## Trunk artwork

`../assets/tree_trunk.svg` is an unchanged copy of the supplied trunk. The two `.bark` elements in `../index.html` reference it directly. CSS displays it at its original viewBox dimensions: **325 CSS px wide × 1080 CSS px per vertical repeat**, on both desktop and mobile. On desktop it stays centered, with text in separate columns to either side. Below 1000 px, the full-size artwork shifts to the left edge and is cropped to a 72 px visible strip, leaving a separate readable text column. Its scale never changes. The sizing tokens are `--tree-width` and `--tree-repeat-height` in `../styles.css`.

## Complementary lower crown

The main crown and lower edge share **one continuous leaf-pattern layer** inside `.canopy`. This derives the lower pattern from the exact same saved tile, maintaining identical leaf positions across the boundary. `../canopy.js` repeats the saved vector placements at their original size and omits any leaf whose bounding rectangle would cross the lower outline or its safety margin. Surviving leaves keep their positions and rotations. The saved tile retains its 1:1:1 ratio; visible counts vary with viewport cropping and edge omissions.

`../assets/crown-edge-mask.svg` defines the editable scalloped outline. CSS combines a full hero mask with this lower-edge mask to shape the green background. The script checks each leaf against that same outline before displaying it, preventing half-leaves at the lower boundary. The leaf pattern itself stays at its native pixel size; only the outline adapts to the screen.

The mask is embedded as a data URL in `styles.css` so it also renders when the page is opened directly from disk, where browsers can block external SVG mask requests. After editing `../assets/crown-edge-mask.svg`, update the embedded copy from the project root:

```sh
node prototype/artwork/build-crown-edge.mjs
```

This updates the embedded mask and inline vector definitions from the saved artwork; it does not regenerate or rearrange the tile. The pattern generator runs this step automatically. The page opens directly from disk without fetching SVGs through JavaScript. Without JavaScript, the original masked tile remains as a static fallback, which can clip leaves along the lower boundary.

Adjust `--crown-leaf-edge-gap` on `.canopy` in `../styles.css` to control the clear space below whole leaves (currently 14 px). Fitting uses transformed bounding rectangles and responds to viewport and content-height changes. It only omits leaves, so it cannot create new overlaps or reduce the existing gaps between leaves.

Adjust `--crown-edge-height` on `.canopy` in `../styles.css` to change the depth: the current desktop range is 110–180 px and the mobile range is 80–110 px. The continuous layer responds to changes in the hero's height automatically, including when text wraps.

## Ground, root ends, and custom navigation

The prototype uses unchanged copies of the supplied `tree_bottom_3.svg`, `menu_bar_background.svg`, and `button_1.svg` through `button_4.svg` in `../assets/`. The old separate ground/root placeholder illustrations are removed. When replacing an original in the project root, copy the updated file into `prototype/assets/` as well.

Both root pieces share a **1920 px-wide canvas**, displayed at native size. The trunk’s left edge is **x = 797.9 px** in this same canvas, controlled by `--trunk-art-x` in `../styles.css`. Both bark sections use this offset; the mobile crop moves the connected artwork together. `tree_bottom_3.svg` is 357 px tall; its final 0.79 px of empty canvas is trimmed in CSS to join the 100 px-tall menu background. The trunk repeat ends at its native bottom edge to meet the base, and JavaScript synchronizes the crown-edge repeat phase when the trunk height changes. The trunk remains 325 × 1080 px per repeat.

At viewport widths of 1360 px and above, the root canvas is centered and the links use these **bottom-left coordinates relative to the menu SVG**, with y increasing down from its top:

| Button | Destination | x | y | SVG dimensions |
| --- | --- | --- | --- | --- |
| `button_1.svg` | Games | 330.2 px | 100 px | 322 × 84 px |
| `button_2.svg` | Our approach | 650.4 px | 100 px | 323 × 91 px |
| `button_3.svg` | Studio | 971.9 px | 100 px | 323 × 84 px |
| `button_4.svg` | Contact | 1293.4 px | 100 px | 319 × 86 px |

These values are editable on the links in `../index.html`. Below 1360 px, buttons reflow into four equal columns; below 720 px, they use two rows. Their original SVG proportions are preserved, and each link has a minimum 44 px touch height. Below 1000 px, both root pieces share the trunk's leftward offset, preserving the connection to the cropped, full-size trunk. The root ends and custom buttons stay together when the menu sticks to the top.

The underground background is `--earth: #79675c`; accents use `--accent: #f0ead2` in `../styles.css`. SVG fills/strokes already match these supplied colors. Text labels remain HTML links, so keyboard navigation and anchor destinations work independently of the artwork.

## Optional scroll inertia experiment

`../canopy-motion.js` adds temporary rotation wrappers around the whole leaves produced by `canopy.js`. The saved `crown-pattern.svg`, source leaf SVGs, and static renderer are unchanged. The motion script can be removed from `index.html` without affecting the standard canopy.

For an immediate comparison, open `prototype/index.html?canopy-motion=off` (or append `?canopy-motion=off` to its local server URL). The normal URL enables the experiment. Reduced-motion preferences keep the leaves stationary.

Pivot coordinates use original SVG viewBox pixels, measured right and up from the bottom-left:

| Leaf | Bottom-left pivot | Equivalent SVG top-left coordinates |
| --- | --- | --- |
| `leaf_1` | (25, 25) | (25, 125) |
| `leaf_2` | (25, 25) | (25, 67) |
| `leaf_3` | (12.5, 12.5) | (12.5, 137.5) |

The script applies the saved placement, rotation, and shared scale to these pivots. Vertical scroll speed applies a signed force to an underdamped torsional spring; the rotation direction depends on which side of its pivot each leaf extends toward. Leaves lag opposite the page content’s movement, reverse their deflection with scrolling, and swing past their original poses several times with decreasing amplitude before settling. The resting angle remains fixed at zero; the scroll force is `scrollForce × scrollSpeed`, opposed by restoring torque and damping. There is no continuous idle animation.

Tune the `settings` object near the top of `canopy-motion.js`: `scrollForce` controls sensitivity (higher values apply a stronger force), `stiffness` controls swing frequency and `damping` controls how quickly oscillations decay, `torqueGain` increases the visible rotational response, and `maxDegrees`/`maxTravel` cap movement. Current caps are 20 degrees and 12 SVG/CSS pixels of displacement; whichever is smaller applies, and leaves near the outline receive additional boundary checks. The active layer rebuilds after responsive layout changes, pauses outside the viewport or in a hidden tab, and respects `prefers-reduced-motion`.

## Scroll crossfade through root stages

`../root-growth.js` fades the supplied `tree_bottom_1.svg` → `tree_bottom_2.svg` → `tree_bottom_3.svg` in order. All three remain at their shared native 1920 × 357 size and horizontal offset; the existing grass overlay stays above them. Edit these assets directly in `prototype/assets/`.

The transition starts when the ground section’s top reaches 90% of viewport height and finishes at 15%. Adjust `settings.start` and `settings.end` in `root-growth.js` to change that scroll range. The first half fades in stage 2 over stage 1; the second fades in stage 3 over stage 2. Keeping the outgoing stage opaque avoids a transparency dip in the common trunk and soil. Scrolling upward reverses the sequence without a separate timed animation.

All stages are decoded before the effect is enabled. Stage 3 is the static fallback when JavaScript is disabled, reduced motion is preferred, or an intermediate asset fails to load. The obsolete `assets/tree_bottom.svg` reference has been replaced.
