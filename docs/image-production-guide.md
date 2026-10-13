# Tree artwork and asset production guide

## Current supplied SVG artwork

The working prototype now uses the supplied vector artwork. The original raster production brief below remains a reference; its separate ground/root exports and mobile composition rules are superseded by the implementation documented in [the artwork guide](../prototype/artwork/README.md#ground-root-ends-and-custom-navigation).

- `tree_bottom.svg` (1920 × 357) combines the ground transition and first roots.
- `menu_bar_background.svg` (1920 × 100) finishes the roots and stays with the sticky menu.
- `button_1.svg` through `button_4.svg` provide the menu shapes; HTML provides their text and links.
- Menu button bottom-left coordinates on the native canvas are (330.2, 100), (650.4, 100), (971.9, 100), and (1293.4, 100). Narrow viewports reflow the links.
- Underground background: **#79675C**. Accents: **#F0EAD2**.

## Original art direction

Create one mature broadleaf tree in a quietly wondrous, painterly natural-history style. Dense green leaves, warm textured bark, soft daylight from the upper left, readable branching roots, and a clean cutaway into warm dark soil. Sophisticated and welcoming across ages; avoid a preschool mascot style, photorealistic clutter, or a fantasy face in the trunk.

There is no requirement to generate images now. This guide is for the illustrations you plan to supply. The prototype contains editable schematic art to test layout while the illustrations are being made.

## Produce a master before separate pieces

1. Sketch the entire descent, including the root navigation's empty spaces.
2. Approve tree species/style, light direction, centerline, bark scale, and colors.
3. Make a desktop master at 2,400 px wide and a separate portrait master at 1,080 px wide. Masters can be assembled from layers; they do not need to be a single exportable giant image.
4. Use the same master/reference to derive each piece. Do not independently regenerate every segment from its text prompt alone.
5. Export matching overlap collars around every join. Keep a copy of the exact neighboring edge as a visual reference during editing/outpainting.
6. Assemble low-resolution exports in the browser and approve the joins before final rendering.

A repeated seed, palette, or prompt is helpful but is not a guarantee of matching geometry. Edge matching and compositing are an explicit production step.

## Required asset inventory

Dimensions below describe source/export canvases, not the CSS height of each scene. `d` means desktop/landscape and `m` means mobile/portrait. These are working dimensions; changing them is fine if the shared geometry is updated consistently.

| Asset ID / filenames | Desktop source | Mobile source | Transparency | Job |
| --- | --- | --- | --- | --- |
| `crown-d.webp`, `crown-m.webp` | 2400 × 1600 | 1080 × 1600 | No | Fill the opening viewport with green foliage; leave calm space for HTML text |
| `crown-edge-d.webp`, `crown-edge-m.webp` | 2400 × 800 | 1080 × 640 | Yes | Lower canopy silhouette, exposing sky and the upper trunk |
| `trunk-tile-d.webp`, `trunk-tile-m.webp` | 2400 × 800 | 1080 × 640 | Yes | Full-width transparent canvas containing a centered trunk; repeats vertically |
| `tree_bottom.svg` | 1920 × 357 | Same SVG, cropped | Partial | Supplied combined trunk flare, ground boundary, and initial roots |
| `menu_bar_background.svg` | 1920 × 100 | Same SVG, cropped | No | Supplied root ends and sticky menu background |
| `button_1.svg` … `button_4.svg` | 322 × 84; 323 × 91; 323 × 84; 319 × 86 | Same SVGs, responsive layout | Yes | Supplied custom shapes behind the four HTML links |
| `favicon.svg` | Vector, 32 × 32 viewBox | Same | Yes | Simple leaf/branch or EF monogram; must remain legible at small sizes |
| `social-card.jpg` | 1200 × 630 | Same | No | Share image: cropped crown, studio name, short tagline |

The supplied SVGs replace the original separate ground, roots, and root-end raster sets. The favicon and social image can be prepared from the approved brand direction. Sky and soil backgrounds can be CSS colors/gradients; optional tileable texture is not required.

Optional later assets: one 1600 × 1000 concept illustration per game. Label these as concept art if they are not actual game screenshots. Do not imitate another game's screenshot or imply the game already exists.

Keep layered masters/PNG source files separately from the deployable assets. Export sRGB WebP with alpha for transparent pieces, no baked checkerboard, no unintended transparent padding beyond the agreed canvas, and no opaque white fringes.

## Alignment contract

### Desktop world

- All connected scene canvases share a 2,400 px width and an x-centerline of 1,200 px.
- At a straight trunk join, the outer bark edges are x=1,080 and x=1,320 (240 px wide, 10% of the canvas).
- Crown-edge's final trunk collar, trunk tile's top/bottom, and ground's opening trunk collar use the same geometry, bark detail, and light direction.
- Preserve a 120 px collar at each connecting edge. In assembly, overlap the pair by 120 source pixels × the current scene scale. Count the overlapped region only once in the layout.
- The trunk tile repeats on its own clean edge; its top and bottom must be truly periodic. Do not add an overlap at every CSS repeat, which would create doubled bark.
- Ground to roots and roots to root-ends must reuse the exact same branch paths within their respective 120 px collars. Do not merely align their center points.

### Portrait world

- Use 1,080 px-wide canvases and an x-centerline of 540 px.
- Straight trunk join edges: x=464 and x=616 (152 px wide, approximately 14% of the canvas).
- Use 80 px shared collars at scene joins; build a seamless trunk tile separately.
- Recompose the lower roots around four links arranged in two rows. The portrait scene is a new composition, not a crop of the desktop root network.

### Browser assembly

For each responsive composition, define **one** `--world-width`. Every connected foreground layer is rendered at that width, centered with the same x-offset. Its scale is `rendered world width / source canvas width`. Transparent outer areas can be cropped; the trunk and joining branches cannot change scale independently.

On desktop, cap the world near 1,600 CSS px; beyond that, extend sky, soil, and peripheral foliage. On phones, use the portrait world at the container width. Test in the 720–1024 px transition range and adjust the breakpoint if the art requires it.

Use `background-repeat: repeat-y` for the trunk only. Set `background-size` to the shared world width and retain its aspect ratio. For connecting image layers, reserve their scaled dimensions and use deliberate overlap containers. If a scene needs more vertical space, add trunk repeat or background space; do not stretch a finished root network to fill a variable-height section.

The opening crown is the exception: it can fill a minimum viewport-height hero with `object-fit: cover`, provided the leaf-only edge blends into the fixed-scale lower-crown piece. Allow 15–20% compositional bleed around its perimeter. Use an overlapping foliage collar to conceal modest differences in the crown crop; don't place a visible trunk connection within that crop-dependent region.

The supplied root-end art is positioned inside the navigation container, aligned with its buttons. It travels with the menu when the navigation becomes sticky.

## Text and navigation safe zones

**Crown:** keep the central area quiet, approximately x=22–78%, y=25–72% on desktop and x=8–92%, y=25–72% on mobile. No major branch behind the welcome. HTML adds an accessible dark surface if the art has too much contrast variation.

**Trunk:** do not place unique visual storytelling under the planned text panels. Desktop copy alternates around the center; portrait copy may cover part of the trunk.

**Root navigation:** normalized coordinates refer to the navigation's own width, not the entire browser:

| Layout | Link centers | Clear space around each link |
| --- | --- | --- |
| Desktop, one row | x=12.5%, 37.5%, 62.5%, 87.5%; y=50% | At least the full link box plus 16 CSS px on every side |
| Mobile, two rows | x=25%, 75%; y=25%, 75% | At least the full link box plus 12 CSS px on every side |

Desktop branches should end near the boundaries between link boxes, not under their labels. Mobile root art may need shallow horizontal branching between the two rows. The links themselves have opaque or mostly opaque backgrounds; legibility must not depend on perfectly uniform soil.

At large text sizes, let the navigation grow. Root positions become decorative rather than exact; readable, reachable links take precedence over pixel-perfect alignment.

## Reusable generation brief

Prepend this to each image-specific brief, and attach the approved master or preceding slice as a reference when the image tool supports it:

> A continuous website illustration of the same mature broadleaf tree, in a painterly natural-history style. Rich forest-green leaves, warm brown bark, cream-tinted soft daylight from upper left, gentle depth, restrained texture, an inviting but sophisticated atmosphere. Front-facing orthographic-like cutaway composition, centered trunk, consistent tree scale and material across all pieces. No typography, lettering, logos, people, interfaces, arrows, watermarks, or embedded buttons. Match the supplied reference exactly in light, bark pattern, palette, and connecting geometry. Leave the specified text and navigation areas calm and uncluttered.

### 1. Crown

> Fill the image with the lush green crown of this tree, seen straight on. Leaf clusters reach every edge. Create depth with darker interior foliage and soft highlights. Keep the center calm and dark enough to support cream HTML lettering. Do not show the ground, roots, or a large exposed trunk. Allow cropping around the outer edges. Landscape 3:2 composition for desktop; separately recompose at 1080:1600 for portrait. Use the approved foliage reference to maintain continuity with the lower edge.

### 2. Crown edge

> Continue the exact lower edge of the crown reference. Dense matching foliage across the upper part falls into an irregular leafy silhouette, revealing transparent space below. The same centered trunk emerges and ends at the agreed straight join width. Keep all area outside foliage and trunk transparent. Preserve the shared collar at both joins. The trunk must continue beyond the bottom boundary without tapering to a point.

### 3. Trunk tile

> Isolate a straight vertical segment of the same trunk against transparency, centered on the full-width canvas. Keep a constant outer width through both boundaries. Detailed but quiet warm bark, soft light from upper left, no branches, knots with strong repetition cues, ground, or leaves. Make the top and bottom bark pattern and silhouette match seamlessly for vertical tiling. Preserve the empty transparent side margins.

Generation often fails to produce a truly seamless tile. Inspect the stacked repeat and repair it in an image editor before export. Cropping a narrow trunk into a wider export canvas must retain the specified center and join width.

### 4. Ground transition

> Continue the supplied straight trunk collar at the top. Broaden it naturally into the base of the tree. Introduce a soft grass-and-earth horizon around the middle of the frame, with an exposed cutaway below. The first major roots spread from the trunk into the soil. Keep sky and unoccupied soil transparent so website colors can show behind them. Use the agreed outgoing root paths at the lower collar. No stones or grass obscuring the silhouette of those connecting roots.

### 5. Roots

> Continue the exact branching paths from the ground reference. A readable, elegant root network spreads through a soil cutaway, branching downward and outward with gently thinning roots. Transparent background. Reserve generous open spaces for four navigation destinations lower in the composition. Preserve the outgoing root geometry in the final collar so a separate root-end piece can attach. Produce separate desktop and portrait compositions using the provided link-position guides.

### 6. Root ends

> Continue the supplied root-network collar and finish in slender organic root tips. Arrange the tips around four empty HTML navigation zones, with no root crossing any label zone. Desktop: four zones in one horizontal row. Portrait: four zones in a two-by-two grid. Transparent background with a gentle organic taper; no text or button shapes. End roots naturally so the dark soil can continue as the website's content background.

## Naming and export handoff

Put final illustrations in `site/assets/images/tree/` in the production project. This directory does not yet exist because the current deliverable is a planning kit.

Use lower-case filenames exactly as listed in the inventory. Additional width variants append their pixel width, for example `crown-d-1600.webp` and `crown-d-2400.webp`. Responsive source variants must preserve the same aspect ratio and composition for that asset. Keep portrait variants in a separate `<source media="(max-width: 719px)">`.

Illustrative hero markup for the future build (these files are not included):

```html
<picture class="crown-art" aria-hidden="true">
  <source media="(max-width: 719px)" srcset="/assets/images/tree/crown-m.webp">
  <img src="/assets/images/tree/crown-d.webp"
       width="2400" height="1600" alt=""
       fetchpriority="high" loading="eager">
</picture>
```

Before accepting each export, test on both pale sky and dark earth backgrounds for halos, inspect joined edges at 100% and at actual screen size, compare bark scales, and check that every navigation safe zone survives responsive layout. Capture a full descent at phone, tablet, laptop, and wide desktop widths for final art approval.
