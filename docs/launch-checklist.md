# Build and launch checklist

These are acceptance criteria for the future production site. They are not a claim that the finished site has been built or tested.

## Story and imagery

- [ ] The first screen is filled by a green tree crown and contains the exact requested welcome as HTML.
- [ ] The crown edge, trunk, ground, roots, and root ends form a continuous tree at all supported sizes.
- [ ] The trunk spans roughly the agreed number of screens, with a shorter mobile journey.
- [ ] Bark repeats cleanly; image joins do not expose white seams, doubled branches, or sudden scale changes.
- [ ] Ground visibly separates air from soil.
- [ ] Root tips frame the four navigation links and never obscure their text or hit areas.
- [ ] Transparent image edges remain clean against both sky and soil colors.
- [ ] Artwork or placeholders cannot be mistaken for screenshots of released games.

## Navigation and routes

- [ ] The first screen offers a working direct path to Games.
- [ ] The root navigation moves with the page, sticks at the top, and stays there through the remaining content.
- [ ] Scrolling back up returns the same navigation to the roots.
- [ ] Navigation state changes do not move the page, duplicate focusable links, or steal focus.
- [ ] Games, Our approach, Studio, and Contact resolve to real pages in production.
- [ ] Each game detail route works on direct load and reload.
- [ ] Inner pages open with compact navigation and do not repeat the tree journey.
- [ ] Back/forward navigation preserves normal browser scroll behavior.
- [ ] Hash targets and focused controls are not covered by the pinned navigation.
- [ ] Invalid URLs show the custom not-found page with an actual 404 response.

## Accessibility and resilience

- [ ] All content and primary navigation remain usable without JavaScript.
- [ ] The site remains understandable when decorative images fail to load.
- [ ] The skip link becomes visible on focus and reaches the main content.
- [ ] Every link can be reached and activated with the keyboard; focus order follows reading order.
- [ ] The navigation uses ordinary links; page links use `aria-current="page"` where applicable.
- [ ] Each page has one descriptive h1, logical headings, and named navigation.
- [ ] Decorative art has empty alt text; informative images have appropriate alternatives.
- [ ] Body text meets 4.5:1 contrast and large text 3:1; controls/focus indicators meet applicable contrast requirements.
- [ ] Controls meet the project's 44 × 44 CSS px target where practical, including mobile navigation.
- [ ] At 200% zoom and at 320 CSS px reflow, text is readable, controls remain available, and the page has no unwanted horizontal scroll.
- [ ] Reduced motion removes smooth scrolling and decorative motion without removing content.
- [ ] Test a screen reader such as VoiceOver or NVDA; the decorative journey must not create dozens of meaningless stops.

## Responsive browser matrix

| Size / condition | Primary checks |
| --- | --- |
| 320 × 568 | Navigation wrapping, heading fit, touch target sizes, no horizontal overflow |
| 390 × 844 | Portrait composition, shortened trunk, mobile root grid |
| 844 × 390 | Short landscape hero, enough room for controls, no clipped text |
| 768 × 1024 | Breakpoint transition, trunk scale, page content layout |
| 1440 × 900 | Full intended desktop descent and sticky navigation |
| 2560 × 1440 | World-width cap, extended backgrounds, no fuzzy over-enlargement |
| 200% / 400% zoom | Reflow, enlarged nav height, unobscured anchor targets |
| Reduced motion | No optional motion, immediate anchor jumps |
| Slow network / JS disabled | Readable first screen, functional links, reserved image dimensions |

Check current Safari on iOS, Chrome on Android, and desktop Firefox, Chrome, and Safari where available. A desktop viewport emulation does not replace all real-device checks, especially mobile browser toolbar behavior.

## Performance

- [ ] Crown is discovered from HTML and loads eagerly; lower images load at an appropriate time.
- [ ] Portrait devices receive portrait imagery, not unnecessarily large desktop files.
- [ ] Asset transfer sizes fit the agreed budgets or an explicit revised budget.
- [ ] No large source PNGs or layered masters are deployed.
- [ ] Images and fonts do not cause noticeable layout shifts.
- [ ] No per-scroll heavy JavaScript, wheel interception, or blocking animation library.
- [ ] Test the final illustrated site with Lighthouse or equivalent; record device/network settings with results.
- [ ] Investigate failures against LCP 2.5 s, CLS 0.1, and INP 200 ms targets. Do not describe lab measurements as field validation.

## Content and contact

- [ ] All game status labels are confirmed; no “Play” action points to a nonexistent demo.
- [ ] Founder name, biography, credentials, partners, and scientific review claims are supplied or omitted.
- [ ] No unverified educational effectiveness claims or incomplete academic references are published.
- [ ] Contact address is real and the mail link opens with the intended recipient.
- [ ] Concept art is labeled when it could be confused with in-game imagery.
- [ ] No broken links, empty pages, prototype notes, or internal TODO markers remain.

## Deployment

- [ ] Configure domain and HTTPS for the selected static host.
- [ ] Test every production route by entering it directly into a fresh browser session.
- [ ] Set unique page titles/descriptions, canonical URLs, a favicon, and a 1200 × 630 social card.
- [ ] Generate `sitemap.xml` and `robots.txt` using the actual domain.
- [ ] Remove staging `noindex` when the public site is approved for indexing.
- [ ] Configure asset caching and compress text responses through the host.
- [ ] Check the sharing preview using the deployed URL and real artwork.
- [ ] Supply any applicable business/privacy information using the real operating context.
- [ ] Keep a source copy and document a rollback/deployment procedure.

## Prototype checks versus launch checks

The local prototype can demonstrate ordinary scrolling, anchors, responsive layouts, and native sticky navigation. It cannot validate final image seams, final image weight, hosted routing, email delivery, legal content, or real game functionality. Those remain production checks after the missing inputs are supplied.
