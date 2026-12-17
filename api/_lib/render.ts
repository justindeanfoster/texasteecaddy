/**
 * Renders a customer's caddy design (leather + thread + monogram) to a JPEG,
 * matching the live preview on /customize.
 *
 * The monogram is drawn as vector glyph outlines from the same font files the
 * page uses, so there is no dependency on fonts installed on the server.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import opentype from "opentype.js";
import sharp, { type OverlayOptions } from "sharp";
import {
  DEBOSS,
  monogramStyles,
  threadOverlay,
  type Colorway,
  type MonogramStyleId,
  type ThreadId,
} from "../../src/data/product.js";

const PHOTO_W = 1152;
const PHOTO_H = 864;
const PCT = PHOTO_W / 100; // 1cqw in photo pixels

/** Reads a file from /public, falling back to fetching it from the deployment. */
async function loadPublic(rel: string, origin: string): Promise<Buffer> {
  try {
    return await readFile(path.join(process.cwd(), "public", rel));
  } catch {
    const res = await fetch(new URL(rel, origin));
    if (!res.ok) throw new Error(`Could not load ${rel} (${res.status})`);
    return Buffer.from(await res.arrayBuffer());
  }
}

const fontCache = new Map<string, opentype.Font>();
async function loadFont(file: string, origin: string) {
  let font = fontCache.get(file);
  if (!font) {
    const buf = await loadPublic(`/fonts/${file}`, origin);
    font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
    fontCache.set(file, font);
  }
  return font;
}

/** "rgba(1,2,3,0.5)" -> { color: "rgb(1,2,3)", opacity: 0.5 } (SVG-safe). */
function splitRgba(value: string) {
  const m = value.match(/rgba?\(([^)]+)\)/);
  if (!m) return { color: value, opacity: 1 };
  const [r, g, b, a = "1"] = m[1].split(",").map((v) => v.trim());
  return { color: `rgb(${r},${g},${b})`, opacity: Number(a) };
}

async function monogramSvg(
  color: Colorway,
  text: string,
  styleId: MonogramStyleId,
  origin: string
): Promise<string> {
  const style = monogramStyles.find((s) => s.id === styleId) ?? monogramStyles[0];
  const font = await loadFont(style.fontFile, origin);
  const fontSize = style.size * PCT;
  const scale = fontSize / font.unitsPerEm;
  const tracking = (parseFloat(style.tracking) || 0) * fontSize;

  // Lay out glyphs on a baseline at y=0, with kerning and letter-spacing like the browser.
  const glyphs = font.stringToGlyphs(text);
  let x = 0;
  let d = "";
  let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
  glyphs.forEach((glyph, i) => {
    const p = glyph.getPath(x, 0, fontSize);
    const bb = p.getBoundingBox();
    if (bb.x1 < bb.x2) {
      x1 = Math.min(x1, bb.x1); x2 = Math.max(x2, bb.x2);
      y1 = Math.min(y1, bb.y1); y2 = Math.max(y2, bb.y2);
    }
    d += p.toPathData(2);
    x += (glyph.advanceWidth ?? 0) * scale + tracking;
    if (i < glyphs.length - 1) x += font.getKerningValue(glyph, glyphs[i + 1]) * scale;
  });
  if (!d || !Number.isFinite(x1)) return "";

  // Horizontal: center the visible ink on the spot (same as the page).
  // Vertical: the page centers a 1em line box on the spot; the baseline sits
  // (ascender + descender) / 2 below that point.
  const spot = color.monogram;
  const cx = (spot.x / 100) * PHOTO_W;
  const cy = (spot.y / 100) * PHOTO_H;
  const tx = cx - (x1 + x2) / 2;
  const ty = cy + ((font.ascender + font.descender) * scale) / 2;

  const ink = splitRgba(spot.ink);
  const hi = splitRgba(spot.highlight);
  const shade = splitRgba(DEBOSS.shade.color);
  // CSS text-shadow blur radius ≈ 2 × Gaussian standard deviation.
  const hiBlur = (DEBOSS.highlight.blur * PCT) / 2;
  const shadeBlur = (DEBOSS.shade.blur * PCT) / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${PHOTO_W}" height="${PHOTO_H}" viewBox="0 0 ${PHOTO_W} ${PHOTO_H}">
  <defs>
    <filter id="hi" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="${hiBlur.toFixed(2)}"/></filter>
    <filter id="sh" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="${shadeBlur.toFixed(2)}"/></filter>
  </defs>
  <g transform="rotate(${spot.rotate} ${cx} ${cy}) translate(${tx.toFixed(2)} ${ty.toFixed(2)})">
    <path d="${d}" transform="translate(0 ${(DEBOSS.highlight.dy * PCT).toFixed(2)})" fill="${hi.color}" fill-opacity="${hi.opacity}" filter="url(#hi)"/>
    <path d="${d}" transform="translate(0 ${(DEBOSS.shade.dy * PCT).toFixed(2)})" fill="${shade.color}" fill-opacity="${shade.opacity}" filter="url(#sh)"/>
    <path d="${d}" fill="${ink.color}" fill-opacity="${ink.opacity}"/>
  </g>
</svg>`;
}

export type Design = {
  color: Colorway;
  thread: ThreadId;
  monogram: string;
  monogramStyle: MonogramStyleId;
};

/** Returns a JPEG of the design. `origin` is only used if /public files can't be read from disk. */
export async function renderDesign(design: Design, origin: string): Promise<Buffer> {
  const { color, thread, monogram, monogramStyle } = design;
  const layers: OverlayOptions[] = [];

  const overlay = threadOverlay(color.id, color.stockThread, thread);
  if (overlay) layers.push({ input: await loadPublic(overlay, origin) });

  if (monogram) {
    const svg = await monogramSvg(color, monogram, monogramStyle, origin);
    if (svg) layers.push({ input: Buffer.from(svg) });
  }

  return sharp(await loadPublic(color.image, origin))
    .resize(PHOTO_W, PHOTO_H)
    .composite(layers)
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();
}
