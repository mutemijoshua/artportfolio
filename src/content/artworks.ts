// ─────────────────────────────────────────────────────────────
// Your artworks. To add a piece:
//   1. Put the image in src/content/images/  (jpg, png or webp)
//   2. Import it below, like the others
//   3. Add an entry to the `artworks` list
// The order of the list is the order on the site (newest first works well),
// and the first pieces in the list are the ones that turn in the home page hero.
//
// The images here now are generated placeholders — replace them with your work.
// ─────────────────────────────────────────────────────────────

import type { StaticImageData } from "next/image";

import tideStudy from "./images/tide-study.jpg";
import marketNoon from "./images/market-noon.jpg";
import redSoil from "./images/red-soil.jpg";
import nightMatatu from "./images/night-matatu.jpg";
import acaciaLine from "./images/acacia-line.jpg";
import rainWindow from "./images/rain-window.jpg";
import indigoCloth from "./images/indigo-cloth.jpg";
import saltFlats from "./images/salt-flats.jpg";

export type Artwork = {
  /** Used in the URL: /work/<slug>. Lowercase, words joined with hyphens, must be unique. */
  slug: string;
  title: string;
  year: number;
  /** e.g. "Oil on canvas", "Ink on paper", "Digital" */
  medium: string;
  /** Optional, e.g. "60 × 80 cm" */
  dimensions?: string;
  /** Groups work on the gallery filter, e.g. "Paintings", "Studies" */
  series: string;
  /** Short description for screen readers and search engines. Describe what is visible. */
  alt: string;
  /**
   * Optional longer text shown on the artwork's own page. Each string is a paragraph.
   * The first paragraph also appears under the painting in the home page hero.
   */
  description?: string[];
  /** Optional: "Available", "Sold", "Private collection"… */
  status?: string;
  /** Show this piece in "Selected work" on the home page (pick about three). */
  featured?: boolean;
  image: StaticImageData;
};

export const artworks: Artwork[] = [
  {
    slug: "night-matatu",
    title: "Night Matatu",
    year: 2026,
    medium: "Acrylic on canvas",
    dimensions: "75 × 105 cm",
    series: "Paintings",
    alt: "Looping dark lines over a warm yellow field with deep navy blocks and small turquoise shapes.",
    description: [
      "A matatu at a stage after dark: neon, noise and the yellow light spilling out of the door as it pulls away.",
    ],
    status: "Available",
    image: nightMatatu,
  },
  {
    slug: "market-noon",
    featured: true,
    title: "Market, Noon",
    year: 2026,
    medium: "Acrylic on canvas",
    dimensions: "100 × 75 cm",
    series: "Paintings",
    alt: "Abstract composition of saturated orange, mustard and dark teal shapes with gestural lines.",
    description: ["The hour when the market is loudest and the shadows almost disappear."],
    status: "Available",
    image: marketNoon,
  },
  {
    slug: "tide-study",
    featured: true,
    title: "Tide Study",
    year: 2025,
    medium: "Gouache on paper",
    dimensions: "32 × 40 cm",
    series: "Studies",
    alt: "Blurred blue and pale aqua shapes crossed by flowing lines, like water at low tide.",
    description: ["Painted quickly at the shore, trying to keep up with the water going out."],
    image: tideStudy,
  },
  {
    slug: "red-soil",
    featured: true,
    title: "Red Soil",
    year: 2025,
    medium: "Oil on board",
    dimensions: "60 × 60 cm",
    series: "Paintings",
    alt: "Square composition of rust red, terracotta and sand-coloured forms.",
    description: ["The colour of the ground after the first rain of the season."],
    status: "Sold",
    image: redSoil,
  },
  {
    slug: "acacia-line",
    title: "Acacia Line",
    year: 2025,
    medium: "Ink and wash on paper",
    dimensions: "42 × 28 cm",
    series: "Studies",
    alt: "Wide landscape format with olive and dark green masses and ochre highlights.",
    image: acaciaLine,
  },
  {
    slug: "rain-window",
    title: "Rain Window",
    year: 2024,
    medium: "Watercolour on paper",
    dimensions: "30 × 38 cm",
    series: "Studies",
    alt: "Soft grey-green and blush shapes with thin lines, like a view through a wet window.",
    image: rainWindow,
  },
  {
    slug: "indigo-cloth",
    title: "Indigo Cloth",
    year: 2024,
    medium: "Digital",
    series: "Digital",
    alt: "Square composition of indigo, plum and dusty rose layered shapes.",
    image: indigoCloth,
  },
  {
    slug: "salt-flats",
    title: "Salt Flats",
    year: 2024,
    medium: "Digital",
    series: "Digital",
    alt: "Pale grey wide composition with a few coral accents and fine dark lines.",
    image: saltFlats,
  },
];
