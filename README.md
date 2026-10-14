# Educational Foundry — website build kit

A plan and working scroll study for the journey from tree crown to roots. Based on your supplied studio concept: build engaging games around simulated natural processes, then help players discover the science through their experience.

## Start here

- [Implementation plan](docs/implementation-plan.md): page structure, visual direction, scroll behavior, technical architecture, and delivery sequence.
- [Image production guide](docs/image-production-guide.md): every required illustration, dimensions, alignment rules, export names, and generation briefs.
- [Website copy](docs/website-copy.md): draft text for the introduction, four main pages, and three game concepts.
- [Launch checklist](docs/launch-checklist.md): responsive, accessibility, performance, content, and deployment checks.
- [Prototype verification](docs/prototype-verification.md): completed browser checks and their limits.
- [Scroll prototype](prototype/index.html): an interactive, dependency-free demonstration of the tree journey and root navigation becoming sticky.
- [Editing the crown pattern](prototype/artwork/README.md): saved SVG leaf arrangements and the configuration used to rebuild them.

Open `prototype/index.html` in a browser. No installation or build step is needed. Alternatively, from this directory:

```sh
python3 -m http.server 8000 --directory prototype
```

Then open `http://localhost:8000`. Stop the server with `Ctrl+C`.

The prototype combines your supplied crown, trunk, root, and menu SVG artwork with schematic game icons. Its four navigation links jump to sample sections to keep the demonstration self-contained. The production plan uses separate pages. JavaScript fits whole leaves to the canopy edge, aligns the trunk repeat, and enhances navigation appearance and anchor offsets; ordinary scrolling and links work without it.

## Decisions used in this kit

- Audience assumption: curious players first, with a secondary path for educators and collaborators.
- Four main destinations: Games, Our approach, Studio, Contact.
- The tree introduction appears on the homepage. Inner pages begin with normal navigation.
- The green crown fills the opening screen; the trunk spans roughly two screens on desktop; the ground and roots reveal the navigation.
- A visible “Explore the games” link lets visitors skip the introduction.
- All games are described as concepts. No release dates, demos, scientific validation, or development progress are invented.

## Still needed from you before production

1. Final tree artwork using the [image guide](docs/image-production-guide.md), including a portrait composition.
2. Your preferred public contact address and any public name/bio you want included.
3. Confirmation of each game's name, current status, and any real screenshots or playable links.
4. A domain and hosting choice when it is time to launch.

The kit is local planning material. No website has been registered or published.

## About photo and profiles

The About section in `prototype/index.html` uses `prototype/assets/image1.png`, your LinkedIn and Google Scholar URLs, and `prototype/assets/CV_Zsurka_2026.pdf` for the downloadable CV. The supplied files are copied unchanged from the project root. Update the copies in `prototype/assets/` when replacing them. The portrait slot uses a 4:5 crop.
