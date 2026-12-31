# Kritansh Chilwal — portfolio

A React and Vite portfolio with a scroll-controlled Three.js camera, project previews and a poster gallery.

## Local development

Use Node 22.12+ or Node 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` before publishing. Use `npm run preview` to inspect the production build. Deploy the contents of `dist/` at the site root.

## Add a design

1. Add a JPG, PNG, WebP or AVIF to [public/posters](public/posters). Use a descriptive filename such as `Monsoon-Study.webp`. In GitHub, open that folder on the branch you want to update and use **Add file → Upload files**.
2. Commit the image and rebuild the site. The gallery reads the folder at build time. New files appear first, in alphabetical order. The orbit shows up to eight at a time. The previous and next arrows move across groups. Grid shows the entire collection.
3. Optionally add a title and category in [src/data/posters.js](src/data/posters.js). The order of the caption entries sets the order of captioned work. The alternate export `poster-07.png` is excluded to avoid duplicating Star Trails.

There is no public upload form. Only contributors with repository access can change the collection.

## Edit the portfolio

- [Project entries](src/data/projects.js) include the short GitHub repository name when a source link is available. The first four projects have custom cover layouts in [Projects.jsx](src/components/Projects.jsx). Other entries expand from text rows. Add new cover art to [public/projects](public/projects).
- [About.jsx](src/components/About.jsx) contains the bio. [techstack.js](src/data/techstack.js) lists skills. Replace [resume.pdf](public/resume/resume.pdf) to update the download.
- [Contact.jsx](src/components/Contact.jsx) contains the email and social profiles. Both the hero and footer use those profiles.
- [Hero.jsx](src/components/Hero.jsx) connects native scrolling to [the procedural ring and camera](src/components/scenes/sculpture.js). The 3D renderer loads asynchronously and stops rendering offscreen. The reduced-motion layout uses a still frame and skips the camera move. Browsers without WebGL use the same still image with a CSS transition.

## Visual credits

The mountain background is an AI-generated landscape. The ring is generated from a parametric surface and custom shaders. The project covers incorporate the village render from [Rebuild](https://github.com/krtxnsh/rebuild), the home screen from [QuickPool](https://github.com/krtxnsh/QuickPool) and demo photos from [MemoryBridge](https://github.com/krtxnsh/memorybridge-final). The [Spatial Dome](https://github.com/krtxnsh/spiral-dome) preview is a CSS interpretation of the photo sphere. The gallery uses the original portfolio artwork.
