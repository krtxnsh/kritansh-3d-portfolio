# Kritansh Chilwal — portfolio

[Live portfolio](https://kritansh.vercel.app/)

A React and Vite portfolio with reflective Three.js name blocks, scroll-revealed typography, a floating poster archive and an interactive creative toolkit.

## Local development

Use Node 22.12+ or Node 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` before publishing. Use `npm run preview` to inspect the production build. Deploy the contents of `dist/` at the site root.

## Add a design

1. Add a JPG, PNG, WebP or AVIF to [public/posters](public/posters). Use a descriptive filename such as `Monsoon-Study.webp`. In GitHub, open that folder on the branch you want to update and use **Add file → Upload files**.
2. Commit the image and rebuild the site. The gallery reads the folder at build time. New files appear first, in alphabetical order. Float shows circular previews. Hover or focus a preview to highlight it, then click or tap to open the complete poster. Category filters work in both Float and Grid views. Use the arrow keys or the viewer buttons to browse an open collection.
3. Optionally add a title and category in [src/data/posters.js](src/data/posters.js). The order of the caption entries sets the order of captioned work. The alternate export `poster-07.png` is excluded to avoid duplicating Star Trails.

For faster loading, optionally include a smaller WebP preview with the same base filename in `public/posters/thumbs/`. When replacing an existing design, update or remove its thumbnail too.

There is no public upload form. Only contributors with repository access can change the collection.

## Edit the portfolio

- [Project entries](src/data/projects.js) include the short GitHub repository name when a source link is available. The projects have custom cover layouts in [Projects.jsx](src/components/Projects.jsx). Add new cover art to [public/projects](public/projects).
- [About.jsx](src/components/About.jsx) contains the bio. [techstack.js](src/data/techstack.js) lists skills. Replace [resume.pdf](public/resume/resume.pdf) to update the download.
- [Contact.jsx](src/components/Contact.jsx) contains the email and social profiles. Both the hero and footer use those profiles.
- [Hero.jsx](src/components/Hero.jsx) uses a scrolling name and a reflective 3D nameplate. [Discover.jsx](src/components/Discover.jsx) reveals the portfolio heading with scroll progress. [Nameplate.jsx](src/components/Nameplate.jsx) loads Three.js on entry and provides a CSS fallback when WebGL is unavailable.
- [SkillCloud.jsx](src/components/SkillCloud.jsx) defines the floating tool tiles. [Motion.jsx](src/components/Motion.jsx) provides shared pause controls and respects the system reduced-motion preference. Renderers pause offscreen and when the tab is hidden.
- [experience.css](src/experience.css) controls the nameplates, reveal, floating archive and toolkit layout. [red.css](src/red.css) defines the red, black and white art direction.

## Visual credits

The nameplates use original rounded geometry and text textures, lit with Three.js RoomEnvironment. The Bengaluru globe derives from public-domain Natural Earth land geometry. The project covers incorporate the village render from [Rebuild](https://github.com/krtxnsh/rebuild), an original route illustration for RideConnect and a locally captured Mira landing-page screenshot from [MemoryBridge](https://github.com/krtxnsh/memorybridge-final). The [Spatial Dome](https://github.com/krtxnsh/spiral-dome) preview is a CSS interpretation of the photo sphere. The gallery uses the user's original portfolio artwork. Motion and layout references are [ARCO](https://arco-landing.webflow.io/) and [Mila Stone](https://milastone.framer.website/).
