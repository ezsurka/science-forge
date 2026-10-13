# Implementation plan

## 1. The experience

Build a continuous illustrated descent through one tree. At the top, visitors encounter a lush green canopy and **“Welcome to the educational foundry”**. As they scroll, the crown opens, the trunk carries a short statement of the studio's purpose, and the ground reveals a branching root system. Four ordinary navigation links sit in the spaces between the root ends. Continued scrolling brings those links to the top, where they remain available above the homepage content.

The tree is a visual metaphor for connected fields of science, not a claim that every game is about ecology. Make the atomic, nuclear, and flight concepts visible in the content immediately after the roots. Use the trunk copy to explain the connection: many different games, each growing from a natural process.

Treat this as a studio introduction. The simulations themselves are future game projects; building them is outside the website scope.

## 2. Information architecture

| Destination | URL | Purpose | Main action |
| --- | --- | --- | --- |
| Home | `/` | Tree journey, a short game preview, the studio's purpose | Explore the games |
| Games | `/games/` | Three named concepts and their current status | Read a concept |
| Atomic Playground | `/games/atomic-playground/` | Chemistry and crystal formation concept | Contact the studio about this concept |
| Nuclear Assembly | `/games/nuclear-assembly/` | Isotopes, stability, and nuclear transformations concept | Contact the studio about this concept |
| Flight concept | `/games/flight-concept/` | Flight through visible air currents and turbulence | Contact the studio about this concept |
| Our approach | `/approach/` | Simulation, game design, guidance, model limitations | Explore the game concepts |
| Studio | `/studio/` | Mission and, when supplied, founder background | Get in touch |
| Contact | `/contact/` | A verified email address and reasons to write | Send an email |
| Not found | `/404.html` | Recover from an invalid URL | Return home / Games |

Root navigation contains **Games · Our approach · Studio · Contact**. The wordmark links home. These are links between pages, not ARIA tabs: there is no need for tab-widget keyboard behavior or hidden panels.

The prototype uses `#games`, `#approach`, `#studio`, and `#contact` in one document to demonstrate scrolling. Replace these with the routes above when assembling the production pages. Each inner page starts with the same compact navigation already at the top; users should not repeat the tree descent to reach another page.

Omit an empty journal, accounts, a shop, and newsletter signup from the first release. Add those when there is content or a working service behind them.

## 3. Visual direction

**A warm, illustrated natural-history world with the clarity of a science notebook.** Use a broadleaf tree, rich but restrained greens, warm bark, cream text panels, and copper details that gently connect the nature motif to the Foundry name. Keep atoms, nuclear imagery, and airflow on the game pages rather than crowding the opening tree.

| Token | Value | Use |
| --- | --- | --- |
| Deep forest | `#142C24` | Canopy shadows and dark surfaces |
| Leaf | `#3F6747` | Foliage and decorative accents |
| Pale sky | `#E4EEE5` | Air around the trunk |
| Bark | `#74503C` | Tree illustration reference |
| Earth | `#29241F` | Underground background |
| Warm paper | `#F6F1E5` | Main text on dark backgrounds; light content panels |
| Ink | `#20342B` | Text on paper and pale sky |
| Copper | `#D6AD72` | Focus, small accents, rules |

Colors are starting design tokens. Check final text/background combinations against the actual artwork. Do not assume that a palette alone guarantees contrast.

- Headings: an expressive serif; the prototype uses Georgia to avoid font dependencies. A licensed, self-hosted serif can replace it later.
- Body/navigation: system sans-serif, minimum 16 px; body typically 18–20 px with 1.5–1.65 line height.
- Hero heading: responsive 40–96 px, centered, with a readable opaque or sufficiently dark panel behind it.
- Text columns: about 60–68 characters wide. Overall content width: about 1,120 px.
- Controls: at least 44 × 44 CSS px in this design, with visible keyboard focus.
- Keep the welcome, labels, and copy as real HTML. Do not generate text into the illustrations.

## 4. Scroll storyboard

Distances are starting design targets, not a count of mouse-wheel gestures. `svh` refers to the small viewport height and helps keep the scene stable when mobile browser controls appear.

| Scene | Desktop starting length | Mobile starting length | Visitor sees | Copy/action |
| --- | --- | --- | --- | --- |
| Crown | Minimum 100svh | Minimum 100svh | Green foliage fills the screen; calm center | Welcome, one-line premise, Explore the games, Scroll to discover |
| Lower crown | About 35svh | About 25svh | Irregular leaf edge revealing sky and trunk | No extra paragraph |
| Trunk | Minimum 180svh | Minimum 90svh | The same trunk continues vertically | Two brief statements, spaced along the descent |
| Ground | About 50svh | About 40svh | Trunk widens into a flare; air becomes earth | “Different worlds. Shared roots in science.” |
| Roots | About 65svh | About 50svh | Roots spread; clear gaps accommodate navigation | “Choose a path.” and the four page links |
| Content | Intrinsic height | Intrinsic height | Navigation sticks; three game previews, approach teaser, footer | Read a concept / Get in touch |

This is approximately 4.3 desktop viewport heights of scrolling before the navigation reaches the top, and 3.1 on mobile, plus any extra height required by text. At increased text size, content takes priority over the intended scene length. Adjust pacing after trying the prototype; do not pad out the trunk with empty scrolling merely to reach a number.

### Crown

The welcome sits near the center of a leafy full-screen composition. A small wordmark and “Explore the games” shortcut remain visible from the first screen. The scroll cue is an ordinary link to the next scene. Avoid bouncing arrows, video, or instructions that rely only on scrolling; touch, keyboard, and direct links must work.

### Trunk

Align the trunk on the same centerline throughout. On desktop, set the two statements alternately to the left and right of it. On narrow screens, place them on readable panels over or beside the trunk. The introduction explains the studio in two thoughts:

1. “Nature makes the rules.”
2. “Play reveals the possibilities.”

Use the repeatable bark segment to extend the trunk. Changing scene height should not stretch the bark texture vertically.

### Ground and roots

The horizon crosses the tree at one agreed location. Soil gradually darkens beneath it, with roots spreading outward. Reserve four generous spaces between the root ends on desktop. On mobile, recompose the roots around a two-by-two link grid. Do not simply crop the desktop root navigation down to a phone width.

### Sticky navigation behavior

Keep **one navigation element** in the document flow, immediately after the roots scene and before all remaining homepage content. Visually, the root artwork extends behind its initial position. CSS `position: sticky; top: 0` then handles the transition as it reaches the top. The same links remain focused and interactive; they are not cloned or reparented.

```text
body
├── skip link → main-content
├── main
│   ├── intro-scenes
│   │   ├── crown
│   │   ├── lower-crown
│   │   ├── trunk
│   │   ├── ground
│   │   └── roots (art can extend behind the following nav)
│   ├── navigation-sentinel
│   ├── nav.root-navigation (sticky; top: 0)
│   └── main-content
│       ├── featured game concepts
│       ├── approach teaser
│       └── contact teaser
└── footer
```

The `main` containing the navigation must extend through the content. Putting the sticky element inside a short roots-only wrapper would stop it sticking at that wrapper's end. Avoid `overflow: hidden/auto/scroll` on its ancestors; apply clipping to individual decorative scene layers instead. This follows the browser's [sticky positioning rules](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position).

Use a small passive scroll listener, coalesced with `requestAnimationFrame`, to check the sentinel position and add a solid earth-colored background and subtle border once the navigation is pinned. This also handles anchor jumps that cross the whole viewport; an intersection-only observer can miss that transition. The enhancement changes appearance only. Without JavaScript, the navigation keeps an opaque readable background and native sticky behavior.

Measure the navigation height with `ResizeObserver` and set a CSS custom property used for anchor spacing. Supply a conservative CSS fallback for no-JavaScript use. On mobile the two-row navigation stays two rows when pinned, avoiding a layout jump.

When visitors scroll upward, the same nav naturally returns to its original place among the roots. Do not intercept wheel or touch events, implement scroll snapping, or move the user's scroll position automatically.

### Returning and direct-link visitors

- The hero shortcut opens `/games/` directly in production.
- Browser back/forward restoration is left to the browser; never force `scrollTo(0, 0)` on load.
- Inner pages do not include the long tree introduction.
- Hash targets remain visible below the sticky bar. Keyboard focus must also remain visible.
- Do not hide the tree on repeat visits through local storage in the initial release; a visible shortcut is more predictable.

## 5. Image system and continuity

The visual risk is mismatched joins between separately produced images. Solve this before polishing the site: assemble a rough full-height tree first, approve its geometry, and use it as the reference for each image. The [image guide](image-production-guide.md) defines a shared centerline, trunk widths, overlapping collars, and separate desktop/mobile compositions.

Separate backgrounds (sky/soil) from the transparent tree layers where practical. Use full-bleed backgrounds freely, but keep each connected tree layer at the **same world scale and x-offset**. Independent `object-fit: cover` on each tree segment changes trunk widths and breaks the joins. The prototype is only a geometry study and does not implement the final image loader.

At the hero, foliage may crop to fill the screen because no trunk join is visible in its center. At the crown edge, trunk, and ground, preserve the agreed geometry. Use the bark repeat for adjustable length. Root tips should align to the navigation's content container, not stretch to arbitrary browser edges.

## 6. Responsive and accessible behavior

- Desktop: four root links in one row, alternating trunk text, spacious scene composition.
- Below 720 px: portrait artwork, shorter trunk, text panels, four root links in a two-by-two grid.
- Wide screens: constrain the illustrated tree's world width; extend sky/soil through CSS. Do not upscale the tree without bound.
- Short landscape screens: let headings and controls increase scene height. They must not be clipped to a fixed viewport.
- Keep all links usable at 320 CSS px wide and at 200% zoom. Reflow at the equivalent of 320 CSS px when testing 400% zoom.
- Treat tree art as decorative (`alt=""`, and `aria-hidden="true"` for purely decorative SVGs). Meaningful future game screenshots get descriptive alternative text.
- Add a keyboard-visible skip link, semantic landmarks, one h1 per page, and a logical heading sequence.
- Prefer native anchors and links over clickable `div` elements.
- Use a high-contrast focus indicator and ensure the sticky bar does not cover focused controls.
- Honor [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion): disable smooth scrolling and any optional drifting/parallax. All content remains available.
- Start with ordinary page scrolling. Optional leaf movement or slight parallax belongs after the static experience is sound; neither is required for this design.

The 44 px control target is a project design target. WCAG 2.2's AA minimum target criterion is 24 CSS px with specific exceptions; see the [W3C explanation](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum).

## 7. Technology and project structure

Use a **static HTML/CSS website with a small JavaScript enhancement** for the first version. There are only a handful of content pages and the interaction is predominantly layout. A game engine, WebGL, physics library, database, and animation framework are unnecessary for this site.

Suggested production structure:

```text
site/
  index.html
  games/
    index.html
    atomic-playground/index.html
    nuclear-assembly/index.html
    flight-concept/index.html
  approach/index.html
  studio/index.html
  contact/index.html
  404.html
  assets/
    css/site.css
    js/tree-navigation.js
    images/tree/…
    images/games/…
    icons/favicon.svg
    social/educational-foundry.jpg
  robots.txt
  sitemap.xml
```

If the game catalog or journal later becomes large, move the repeated layout into a static site generator. That migration need not change the image system or browser behavior.

**Implementation components:** hero/crown; lower-crown bridge; repeatable trunk; ground transition; roots scene; root navigation; game concept preview; interior-page header; footer. Share navigation labels, colors, spacing, and game status terms across pages.

## 8. Loading and performance

- Render text, scene dimensions, and navigation from HTML/CSS, before images or JavaScript finish loading.
- Deliver appropriate portrait/landscape images with `<picture>` and responsive `srcset`; reserve aspect ratios or explicit dimensions for each layer.
- Load the opening crown eagerly with `fetchpriority="high"`. It is likely the largest visible element. Do not lazy-load it; see [web.dev's LCP guidance](https://web.dev/articles/optimize-lcp).
- Lazy-load lower scenes, but test fast scrolling and hash navigation. CSS background images do not support native `loading="lazy"`; use `<img>` layers or a deliberately tested loader.
- Use WebP for transparent tree exports, with PNG masters kept outside the deployed directory. AVIF variants are optional after visual checks.
- Begin with these budgets: mobile crown ≤250 KB, desktop crown ≤450 KB, initial mobile transfer ≤500 KB, full desktop tree set ≤2 MB, and JavaScript ≤15 KB compressed. These are targets to check against the final artwork, not measured results.
- Target LCP ≤2.5 s, CLS ≤0.1, and INP ≤200 ms. Lab tests guide improvements; field percentiles require real traffic after launch.
- If artwork exceeds the budget, simplify or lower its resolution before adding more loading effects. Avoid one enormous tall bitmap.

## 9. Production sequence

| Step | Deliverable | Done when |
| --- | --- | --- |
| 1. Confirm structure | Approved page names, audience, game statuses | Every primary link has a destination and clear purpose |
| 2. Test the journey | Review this prototype on phone and desktop | Pacing feels intentional; shortcut and sticky navigation work |
| 3. Establish art geometry | One desktop and one portrait master composition | Crown-to-trunk-to-ground joins and navigation gaps are agreed |
| 4. Produce artwork | Export every required asset in the image guide | Joins work at supported sizes; text remains readable |
| 5. Build page templates | Shared nav, footer, content layout, tree homepage | All routes exist and work without JavaScript |
| 6. Add final content | Approved copy, real contact details, concept status | No placeholder links, unsupported claims, or empty destinations |
| 7. Integrate and optimize | Responsive image layers and navigation enhancement | No visual seams, layout shifts, or unexpected motion |
| 8. Validate | Completed launch checklist | Required manual and browser checks pass |
| 9. Launch | Configured static hosting, domain, metadata | HTTPS, direct routes, 404, share image, and contact links work |

An initial planning estimate for one developer is 4–7 working days after approved artwork and content are available. Artwork production and revision are a separate dependency. Treat this as a scope estimate, not a schedule commitment.

## 10. Boundaries and open decisions

This kit provides the plan, copy, asset briefs, and demonstrator. The final tree images, contact details, game-specific screenshots, production routes, and deployment still need to be supplied or implemented.

Use a verified `mailto:` link for the initial contact page. A contact form or mailing list would need a real receiving service, success/error states, spam controls, and an appropriate data-handling plan; do not publish a form that only simulates success.

Choose hosting after the static build exists. Configure the selected provider to serve directory index pages and return a true 404 status for missing routes. Add a canonical URL, sitemap, social metadata, and any jurisdiction-appropriate business/privacy information using the real studio identity. Do not invent registration details or assume a particular legal regime.

No commercial art generation, public hosting, analytics integration, contact address, or scientific reviewer is assumed in this plan.
