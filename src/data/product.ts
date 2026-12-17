export const threads = [
  { id: "natural", name: "Natural", swatch: "#e9dcc0" },
  { id: "tan", name: "Tan", swatch: "#c48c52" },
  { id: "brown", name: "Brown", swatch: "#704e34" },
  { id: "black", name: "Black", swatch: "#201f1e" },
  { id: "red", name: "Texas Red", swatch: "#b5312f" },
  { id: "navy", name: "Navy", swatch: "#24364d" },
] as const;

export type ThreadId = (typeof threads)[number]["id"];

/** Transparent overlay that recolors the stitching on a colorway photo (null = the photo as shot). */
export function threadOverlay(colorId: string, stockThread: ThreadId, thread: ThreadId) {
  return thread === stockThread ? null : `/images/thread/ttc-thread-${colorId}-${thread}.webp`;
}

export type Colorway = {
  id: string;
  name: string;
  swatch: string;
  image: string;
  alt: string;
  /** Thread color the photo was shot with; other threads use a recolor overlay. */
  stockThread: ThreadId;
  /**
   * Monogram center on `image`, in percent of width/height.
   * x = ball marker center; y = vertical center of the divot sleeve's middle stitch.
   */
  monogram: { x: number; y: number; rotate: number; ink: string; highlight: string };
};

export const colorways: Colorway[] = [
  {
    id: "chestnut",
    name: "Chestnut",
    swatch: "#5a3422",
    image: "/images/ttc-color-chestnut.webp",
    alt: "Texas Tee Caddy in chestnut leather with three tees, star-cut divot tool, and ball marker",
    stockThread: "brown",
    monogram: { x: 74.83, y: 61.11, rotate: 0, ink: "rgba(20,8,4,0.72)", highlight: "rgba(255,215,180,0.38)" },
  },
  {
    id: "saddle",
    name: "Saddle Tan",
    swatch: "#a8622f",
    image: "/images/ttc-color-saddle.webp",
    alt: "Texas Tee Caddy in saddle tan leather with cream stitching",
    stockThread: "natural",
    monogram: { x: 71.44, y: 60.82, rotate: 0, ink: "rgba(60,24,6,0.66)", highlight: "rgba(255,230,200,0.5)" },
  },
  {
    id: "black",
    name: "Black",
    swatch: "#1d1b1a",
    image: "/images/ttc-color-black.webp",
    alt: "Texas Tee Caddy in black leather with tan contrast stitching",
    stockThread: "tan",
    monogram: { x: 73.0, y: 60.82, rotate: 0, ink: "rgba(0,0,0,0.88)", highlight: "rgba(255,238,215,0.3)" },
  },
  {
    id: "oxblood",
    name: "Oxblood",
    swatch: "#5b1f1f",
    image: "/images/ttc-color-oxblood.webp",
    alt: "Texas Tee Caddy in oxblood leather with dark stitching",
    stockThread: "black",
    monogram: { x: 73.0, y: 59.95, rotate: 0, ink: "rgba(25,3,3,0.75)", highlight: "rgba(255,200,200,0.32)" },
  },
];

export const galleryExtras = [
  {
    image: "/images/ttc-closed-wordmark.webp",
    alt: "Texas Tee Caddy closed, showing the debossed wordmark on the leather flap",
  },
  {
    image: "/images/ttc-standing-workbench.webp",
    alt: "Texas Tee Caddy standing open on a leatherworking bench",
  },
  {
    image: "/images/ttc-oncourse-tee.webp",
    alt: "Golfer pulling a tee from the Texas Tee Caddy clipped to his belt",
  },
];

export const included = [
  "Hand-stitched leather caddy",
  "3 wooden tees",
  "Lone Star divot tool",
  "Magnetic ball marker",
];

/**
 * Monogram lettering. `size` is in percent of the photo width (cqw in the page preview);
 * `fontFile` is used by the server to draw the same letters into the email image.
 */
export const monogramStyles = [
  { id: "serif", name: "Classic", font: "'Playfair Display', Georgia, serif", weight: 700, tracking: "0.06em", size: 4.8, fontFile: "playfair-display-latin-700-normal.woff" },
  { id: "block", name: "Block", font: "'Bebas Neue', system-ui, sans-serif", weight: 400, tracking: "0.12em", size: 5.6, fontFile: "bebas-neue-latin-400-normal.woff" },
  { id: "script", name: "Script", font: "'Great Vibes', cursive", weight: 400, tracking: "0", size: 4.8, fontFile: "great-vibes-latin-400-normal.woff" },
] as const;

/** Debossed-lettering shadows, in percent of the photo width (matches the page's text-shadow). */
export const DEBOSS = {
  highlight: { dy: 0.15, blur: 0.05 },
  shade: { dy: -0.1, blur: 0.12, color: "rgba(0,0,0,0.45)" },
} as const;

export type MonogramStyleId = (typeof monogramStyles)[number]["id"];

export const MONOGRAM_MAX = 3;
