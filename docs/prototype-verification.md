# Prototype verification

Verified locally in installed Firefox on 2026-10-13 using its WebDriver BiDi interface. The prototype was loaded from the filesystem, which is also a supported way to open it.

| Viewport | No horizontal overflow | Root links ≥44 × 44 px | Navigation pins at top | Anchors clear the navigation | Scrolling back restores initial state |
| --- | --- | --- | --- | --- | --- |
| 320 × 568 | Pass | Pass | Pass | Pass | Pass |
| 390 × 844 | Pass | Pass | Pass | Pass | Pass |
| 768 × 1024 | Pass | Pass | Pass | Pass | Pass |
| 844 × 390 | Pass | Pass | Pass | Pass | Pass |
| 1440 × 900 | Pass | Pass | Pass | Pass | Pass |
| 2560 × 1440 | Pass | Pass | Pass | Pass | Pass |

Also checked JavaScript syntax, unique HTML IDs, all nine fragment links, stylesheet/script references, and local documentation links. Visually inspected crown and roots screenshots at 1440 × 900 and 390 × 844.

Testing identified and fixed an appearance-state bug after jumping back to the top. The final navigation enhancement checks the sentinel's position through a frame-coalesced passive scroll listener, so it also handles jumps that bypass the viewport entirely.

## Limits

These checks cover the local schematic prototype only. No claim is made about Safari/Chrome behavior, real-device testing, screen-reader testing, OS reduced-motion testing, final image continuity or weight, Core Web Vitals, production routes, or deployment. The static markup and CSS provide the intended no-JavaScript fallback, but browser testing with scripting disabled remains on the production checklist.

The final artwork, real contact link, and separate production pages have not been added. This kit has not been published.

## Crown leaf artwork update

After integrating the three supplied leaf PNGs, repeated the six viewport checks above. Both desktop and mobile SVG compositions loaded successfully; the computed crown background and lower-edge fill were exactly `rgb(173, 193, 120)` (`#ADC178`). No horizontal overflow or navigation regressions were found. Visually inspected the desktop and mobile crown screenshots. The source PNGs are preserved unchanged, and the saved SVGs use all three leaf types with unique, editable placement IDs.

## Packed SVG crown update

Replaced the spiral compositions with one 640 × 640 CSS px repeating tile made from the supplied vector paths. All placements use scale 0.6, preserving the three originals' relative sizes. Positions and rotation choices are seeded and randomized; the saved arrangement is stable across reloads. Sampled nearest-neighbour outline distances are approximately 35–50 px, including across the tile seams; exact measurements are recorded in `prototype/artwork/crown-pattern-spacing.json`.

Verified the SVG contains no raster image elements and that the source SVG copies are byte-identical to the supplied files. Firefox checks passed at 1440 × 900, 390 × 844, and 320 × 568 for asset loading, horizontal overflow, sticky navigation, and anchor visibility. Desktop and mobile crown screenshots were visually inspected. The previous separate mobile spiral asset is removed.

## Equal leaf counts and supplied trunk

The current saved tile contains exactly 11 instances of each leaf type, all at scale 0.6. The generator enforces equal counts on every export. The nearest-neighbour edge spacing is approximately 29–43 px. The supplied `tree_trunk.svg` is preserved byte-for-byte in the prototype assets and referenced by both HTML bark elements, replacing the CSS stripe placeholders.

Firefox checks passed at 1440 × 900, 390 × 844, and 320 × 568 for both artwork files loading, horizontal overflow, and navigation behavior. Desktop and mobile trunk screenshots were inspected after ensuring the SVG repeats proportionally through the full section.

## Trunk text and continuous lower crown

The trunk text now occupies grid columns outside the 325 px artwork. Below 1000 px, the artwork remains full size but is cropped at the left edge, with a separate text column beginning 24 px beyond its visible strip. The crown and shorter lower edge now share a continuous masked pattern layer using `crown-edge-mask.svg`.

Firefox checks passed at widths 1440, 1024, 999, 768, 390, and 320 px: neither text block intersects the trunk bounds; the SVG remains 325 × 1080 px per repeat; the shared foliage covers the full canopy; there is no horizontal overflow; and navigation and anchors still work. Inspected desktop and mobile screenshots of the crown join and trunk text. The generated leaf tile is unchanged, with 11 instances of each type.

## Lower crown mask loading fix

Embedded the editable `crown-edge-mask.svg` in the stylesheet as an SVG data URL, removing the external mask request that can fail in local file previews. Explicit additive mask composition retains both the main crown and its curved lower edge. Run `node prototype/artwork/build-crown-edge.mjs` after editing the source outline.

Firefox filesystem-preview checks passed at widths 1440, 1024, 999, 768, 390, and 320 px. Screenshot pixel checks confirmed #ADC178 coverage below the hero boundary on desktop and mobile; the desktop screenshot was visually inspected for the continuous pattern and curved silhouette. Confirmed the embedded mask exactly matches its source SVG, trunk sizing and text separation remain correct, and navigation still works. Chrome and Safari were not available for verification.

## Whole leaves along the lower edge

Added an inline SVG layer derived from the saved tile. The renderer preserves every retained placement and checks its transformed bounding rectangle against the canopy outline, omitting leaves that would cross the curve or the 14 px margin. The background retains its existing mask and #ADC178 color. Inline definitions avoid local-file fetch restrictions. Source tile counts and relative leaf sizes are unchanged; the visible border can contain fewer leaves of any type.

Firefox checks passed at widths 320, 390, 768, 999, 1024, and 1440 px. Independently sampled each rendered leaf’s lower bounds at 1 px intervals against the boundary, confirming every retained leaf fits and that leaves extend into the lower crown. Inspected desktop/mobile seam screenshots. Live resizing without reload also passed at 1917 → 390 → 1440 px. Trunk dimensions, text clearance, overflow, sticky navigation, and anchors passed. Regenerating inline artwork is idempotent, script syntax checks pass, and HTML/SVG IDs are unique. Chrome/Safari were not tested. With JavaScript disabled, the earlier static masked tile remains as a fallback and may still clip edge leaves.

## Supplied ground, roots, and custom menu

Integrated unchanged copies of `tree_bottom.svg`, `menu_bar_background.svg`, and `button_1.svg` through `button_4.svg`. The ground and root-end canvases share their native 1920 px width and horizontal offset. The trunk repeat ends at its original bottom edge for the base connection; its crown-edge phase updates with trunk height. Underground CSS now uses #79675C and accents #F0EAD2.

Firefox filesystem-preview checks passed at widths 1920, 1440, 1360, 1359, 1024, 999, 719, 390, and 320 px. At desktop widths, measured button bottom-left positions match x = 330.2, 650.4, 971.9, 1293.4 and y = 100 in the menu SVG canvas, within 0.05 px. Checked image decoding, root-piece alignment, trunk axis, minimum 44 px link targets, no horizontal overflow, the preserved whole-leaf canopy, sticky navigation, and unobscured anchor destinations. The narrow-screen links reflow into four columns, then two rows, rather than being cropped. Live resizing 1920 → 390 → 1440 also passed.

Inspected desktop and mobile screenshots of the assembled artwork, including the corrected trunk-to-base join. Verified copied SVGs match the originals byte-for-byte, all local image/script references exist, HTML/SVG IDs are unique, and fragment targets resolve. Script syntax passes. Chrome/Safari and real-device checks were not performed.

## Optional canopy scroll inertia

Added `canopy-motion.js` as a separate enhancement; the static canopy renderer, saved tile, and original leaf SVGs were not edited. Pivots use source viewBox coordinates: leaf_1 bottom-left (25,25), leaf_2 (25,25), leaf_3 (12.5,12.5), converted through each leaf’s original scale and rotation.

Firefox browser checks independently reconstructed all 115 desktop pivots and confirmed they remain stationary during rotation. Simulated slow and faster scrolling produced stronger deflection at higher speed; reverse scrolling reversed the signed response. Leaves returned to exact original transforms after settling. Checked leaf bounds against the lower crown curve during motion, responsive rebuilding at 390 px, and the static `?canopy-motion=off` fallback (30 static mobile leaf instances, no motion wrappers). A simulated reduced-motion media preference kept leaves still during scrolling. JavaScript syntax passed. Native OS preference switching, real-device feel, and Chrome/Safari were not tested.

## Visible scroll response correction

Investigated the reported invisible animation. Chromium (installed Brave) initialized the motion groups without JavaScript errors, and the foliage layer’s computed background image was `none`, so the static image was not covering the moving vectors. The original response was too small: the previous Firefox harness measured roughly 0.06° mean slow-scroll deflection and 0.28° for faster scrolling.

Increased scroll sensitivity and spring responsiveness, added bounded torque gain, and raised the travel cap to 12 px with the existing edge-containment checks. Used indexed SVGTransformList access for browser compatibility. The static assets and CSS layering were preserved.

Firefox and Chromium passed pivot invariance, lower-edge containment during motion, settling, direction reversal, mobile resizing, and static-query fallback checks. The same slow-scroll exercise now produces about 1.2° mean deflection in both browsers; faster scrolling produces about 3.5–4.3°. The simulated reduced-motion check still keeps leaves static. Safari and real-device input were not tested.

## Oscillating return to equilibrium

Changed the motion to an explicitly forced, underdamped torsional spring: acceleration = scrollForce × filtered scroll speed − stiffness × angle − damping × angular velocity. The equilibrium is fixed at zero. Lower damping allows visible repeated crossings after scrolling stops; a bounded travel stop prevents hidden energy buildup during extreme inputs while preserving the existing edge limits.

Firefox checks verified the original pivot positions, stronger response at higher scroll speeds, reversal of the applied response, and 5–6 measurable equilibrium crossings after release. The tail amplitude fell below 1% of the initial release amplitude and all transforms eventually returned to their exact static state. Lower-edge containment passed during both forcing and free oscillation. Responsive rebuilding at 390 px and the static-query fallback also passed. This change was checked in Firefox; earlier Chromium coverage applies to the unchanged rendering and layer setup.

## Three-stage root crossfade

Replaced the missing single `tree_bottom.svg` reference with the supplied `tree_bottom_1.svg`, `tree_bottom_2.svg`, and `tree_bottom_3.svg`, preserving their native dimensions, the grass overlay, trunk positioning, and navigation. Added scroll-scrubbed incoming-image fades with the final stage as the static/reduced-motion fallback.

Firefox checks passed at 1440 × 900 and 390 × 844. Verified image decoding and identical stage geometry; opacity samples at progress 0, 0.25, 0.5, 0.75, and 1; the same samples in reverse; final-stage visibility before/while the menu sticks; no horizontal overflow; static fallback CSS; and a simulated reduced-motion preference. JavaScript syntax passed. Browser crossfade compositing keeps the previous stage opaque beneath the incoming stage so unchanged trunk/soil regions do not dim halfway through a transition.

## About layout and editable placeholders

Preserved the user’s About copy in a left text column and added a right portrait placeholder, with inactive LinkedIn, Google Scholar, and downloadable-CV slots underneath. HTML comments and the root README explain how to insert the actual portrait, URLs, and PDF. No personal links, photos, or CV content were invented.

Firefox layout checks passed at 1440, 768, 390, and 320 px: desktop/tablet columns do not overlap, mobile stacks the portrait below the text, profile placeholders follow the complete layout, and there is no horizontal overflow. Confirmed all three pending links have no href and are marked disabled. Visually inspected the desktop layout.
