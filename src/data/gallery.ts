export type GalleryItem = {
  title: string;
  image: string;
  alt: string;
  /** square = 1:1 tile, rectangle = taller 4:5 tile */
  shape: "square" | "rectangle";
};

const titles: [string, GalleryItem["shape"]][] = [
  ["Premium villa plots", "square"],
  ["DTCP-approved layout", "rectangle"],
  ["Gated community", "square"],
  ["Blacktop roads", "rectangle"],
  ["Beautiful parks", "square"],
  ["Solar streetlights", "rectangle"],
  ["24/7 security", "square"],
  ["Quality ground water", "rectangle"],
  ["Tree-lined avenues", "rectangle"],
];

// Images: public/images/gallery/1.webp … 9.webp (same order as above).
export const gallery: GalleryItem[] = titles.map(([title, shape], i) => ({
  title,
  shape,
  image: `/images/gallery/${i + 1}.webp`,
  alt: title,
}));