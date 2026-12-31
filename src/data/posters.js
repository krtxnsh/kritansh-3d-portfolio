// Files added to public/posters appear automatically at the next build.
// Optional caption overrides are keyed by filename.
const captions = {
  "banternuss.webp": ["Banternuss", "Event poster"],
  "lets-talk-dsatm.webp": ["Let’s Talk DSATM", "Event poster"],
  "nvidia.webp": ["The Man Who Saw the Future", "Editorial collage"],
  "poster-01.jpg": ["Paul’s Flower Bouquet", "Violet · Fern study"],
  "poster-05.jpg": ["Beauty of the Gods", "Poster design"],
  "poster-08.jpg": ["Choco Latte", "Advertising"],
  "poster-03.jpg": ["Paul’s Flower Bouquet", "Olive · Leaf study"],
  "poster-07.jpg": ["Star Trails", "Astronomy Week"],
  "poster-04.jpg": ["Paul’s Flower Bouquet", "Blue · Leaf study"],
  "poster-06.jpg": ["Placements", "Digital collage"],
  "poster-02.jpg": ["Paul’s Flower Bouquet", "Green · Fern study"],
  "500-days-of-summer.webp": ["(500) Days of Summer", "Film poster"],
};

const thumbnails = new Set(Object.keys(import.meta.glob("/public/posters/thumbs/*.webp")));
const files = Object.keys(import.meta.glob("/public/posters/*.{jpg,png,jpeg,webp,avif,JPG,JPEG,PNG,WEBP}"))
  .map(path => path.split("/").pop())
  .filter(name => name !== "poster-07.png"); // Alternative export of Star Trails.
const newFiles = files.filter(name => !captions[name]).sort();
export const posters = [...newFiles, ...Object.keys(captions).filter(name => files.includes(name))].map(name => {
  const [title, category] = captions[name] ?? [name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "), "Graphic design"];
  const image = "/posters/" + encodeURIComponent(name);
  const path = "/posters/thumbs/" + name.replace(/\.[^.]+$/, ".webp");
  return { title, category, image, thumbnail: thumbnails.has("/public" + path) ? path : image };
});
