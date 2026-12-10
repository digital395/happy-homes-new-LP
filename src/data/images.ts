// EVERY image path lives here. All of these are labelled placeholders:
// drop your real files into /public/images (or /public/videos) and update the path below.
// width/height are only used for layout, so keep them close to your real file's ratio.
export type ImageAsset = { src: string; width: number; height: number; alt: string };

const img = (name: string, width: number, height: number, alt: string): ImageAsset => ({
  src: `/images/${name}.webp`,
  width,
  height,
  alt,
});

/**
 * Hero videos (10s, muted, looping). Replace these files, or change the paths.
 * Phones (up to 767px wide) get the mobile file. Posters show while a video loads.
 */
export const heroVideo = {
  desktop: { src: "/videos/hero.mp4", poster: "/images/hero-poster.webp" },
  mobile: { src: "/videos/hero-mobile.mp4", poster: "/images/hero-poster-mobile.webp" },
  type: "video/mp4",
} as const;



export const images = {
  logo: img("logo-happy-homes", 370, 264, "Happy Homes"), // real logo from the PDF
  investSingle: { src: "/images/about.jpg", width: 1816, height: 778, alt: "Happy family at home" },
  projectEstate: img("project-estate", 1244, 1020, "Prime Estate entrance"),
  projectMeadows: img("project-meadows", 1244, 1020, "Prime Meadows entrance"),
  projectGarden: img("project-garden", 1244, 1020, "Prime Garden entrance"),
  chooseFamily: {src: "/images/choose-family.jpg", width: 1200, height: 750, alt: "A smiling family of four"},
  interior1: img("interior-1", 1200, 750, "Interior design showcase"),
  interior2: img("interior-2", 1200, 750, "The Cozy Studio"),
  interior3: img("interior-3", 1200, 750, "The Nook Alcove"),
  // One combined image: family + blurred background (top of the file is transparent so heads rise above the panel).
  ctaImage: img("cta-single", 6912, 2892, "Parents swinging their daughter between them"),
  arches: [
    { src: "/images/estate-arch.jpg", width: 1244, height: 1020, alt: "Prime Estate arch" },
    { src: "/images/meadows-arch.jpg", width: 1244, height: 1020, alt: "Prime Meadows arch" },
    { src: "/images/garden-arch.jpg", width: 1244, height: 1020, alt: "Prime Garden arch" },
  ],
  // Order must match projects.ts: Prime Estate, Prime Meadows, Prime Garden. Keep the files square.
  hangingLogos: [
    {src: "/images/estate-logo.png", width: 400, height: 400, alt: "Prime Estate logo"},
    {src: "/images/meadows-logo.png", width: 400, height: 400, alt: "Prime Meadows logo"},
    {src: "/images/garden-logo.png", width: 400, height: 400, alt: "Prime Garden logo"},
  ],
} as const;
