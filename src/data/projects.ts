import { images, type ImageAsset } from "./images";

export type Project = {
  id: string;
  name: string;
  description: string;
  location: string;
  size: string;
  highlight: string;
  image: ImageAsset;
  /** Set to the brochure PDF path (e.g. "/brochures/prime-estate.pdf") once supplied. */
  brochureUrl: string | null;
  /** Set once a project / listing page exists. */
  projectUrl: string | null;
};

export const projects: Project[] = [
  {
    id: "prime-estate",
    name: "Prime Estate",
    description:
      "Discover Prime Estate —premium villa plots in a well-connected, established Trichy neighborhood, offering the perfect setting to build your dream home.",
    location: "Woraiyur, Trichy",
    size: "800-1410 Sq. Ft",
    highlight: "Premium villa plots",
    image: images.projectEstate,
    brochureUrl: "/estate-brochure.pdf",
    projectUrl: null,
  },
  {
    id: "prime-meadows",
    name: "Prime Meadows",
    description:
      "Discover Prime Meadows—premium villa plots in a well-connected, established Trichy neighborhood, offering the perfect setting to build your dream home.",
    location: "Thiruvalarchipatti, Trichy",
    size: "600-2,400 Sq. Ft",
    highlight: "Premium villa plots",
    image: images.projectMeadows,
    brochureUrl: null,
    projectUrl: null,
  },
  {
    id: "prime-garden",
    name: "Prime Garden",
    description:
      "Discover Prime Garden—premium villa plots in Maruthandakurichi, Trichy, offering the ideal residential setting to build a comfortable home for your family.",
    location: "Maruthandakurichi, Trichy",
    size: "1,000-2,400 Sq. Ft",
    highlight: "Premium villa plots",
    image: images.projectGarden,
    brochureUrl: null,
    projectUrl: null,
  },
];
