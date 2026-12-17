import { useEffect, useState } from "react";
import type { Colorway, ThreadId } from "../data/product";
import { DEBOSS, monogramStyles, threadOverlay } from "../data/product";

type Style = (typeof monogramStyles)[number];

/**
 * How far (in em) the visible ink of `text` sits from the center of its text box.
 * Letter-spacing adds a trailing gap and script capitals overhang their box, so
 * centering the box alone leaves the letters visibly off-center.
 */
function useInkOffsetEm(text: string, style: Style) {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    if (!text) return;
    let cancelled = false;
    const font = `${style.weight} 100px ${style.font}`;
    const measure = () => {
      const ctx = document.createElement("canvas").getContext("2d");
      if (!ctx || cancelled) return;
      ctx.font = font;
      const m = ctx.measureText(text);
      const tracking = parseFloat(style.tracking) * 100 || 0; // px at 100px font
      // ink spans [-left, right + tracking*(n-1)]; box spans [0, width + tracking*n]
      const inkMinusBox = (m.actualBoundingBoxRight - m.actualBoundingBoxLeft - m.width - tracking) / 2;
      setOffset(inkMinusBox / 100);
    };
    measure();
    document.fonts?.load(font, text).then(measure, () => undefined);
    return () => {
      cancelled = true;
    };
  }, [text, style]);
  return text ? offset : 0;
}

type Props = {
  color: Colorway;
  monogram: string;
  style: Style;
  thread?: ThreadId;
  /** Close-up: zoom in on the monogram spot instead of showing the whole caddy. */
  zoom?: number;
};

/** The colorway photo with the monogram pressed into the leather below the ball marker. */
function CaddyPreview({ color, monogram, style, thread, zoom }: Props) {
  const spot = color.monogram;
  const overlay = threadOverlay(color.id, color.stockThread, thread ?? color.stockThread);
  const fontSize = style.size; // cqw
  const shift = -useInkOffsetEm(monogram, style) * fontSize; // cqw

  const canvas = (
    <div
      className="relative [container-type:inline-size]"
      style={
        zoom
          ? {
              position: "absolute",
              width: "100%",
              left: `${50 - spot.x}cqw`,
              top: `${25 - spot.y * 0.75}cqw`,
              transform: `scale(${zoom})`,
              transformOrigin: `${spot.x}% ${spot.y}%`,
            }
          : undefined
      }
    >
      <img
        src={color.image}
        alt={zoom ? "" : `${color.alt}${monogram ? `, monogrammed ${monogram}` : ""}`}
        width={1152}
        height={864}
        className="aspect-[4/3] w-full object-cover"
      />
      {overlay && (
        <img
          key={overlay}
          src={overlay}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      )}
      {monogram && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute select-none whitespace-nowrap leading-none"
          style={{
            left: `${spot.x}%`,
            top: `${spot.y}%`,
            transform: `translate(calc(-50% + ${shift.toFixed(3)}cqw), -50%) rotate(${spot.rotate}deg)`,
            fontFamily: style.font,
            fontWeight: style.weight,
            letterSpacing: style.tracking,
            fontSize: `${style.size}cqw`,
            color: spot.ink,
            // Debossed look: dark press with a light lip on the lower edge.
            textShadow: `0 ${DEBOSS.highlight.dy}cqw ${DEBOSS.highlight.blur}cqw ${spot.highlight}, 0 ${DEBOSS.shade.dy}cqw ${DEBOSS.shade.blur}cqw ${DEBOSS.shade.color}`,
          }}
        >
          {monogram}
        </span>
      )}
    </div>
  );

  if (!zoom) return canvas;

  // 2:1 window; the canvas inside is positioned so the monogram spot sits dead center.
  return (
    <div className="relative aspect-[2/1] overflow-hidden [container-type:inline-size]">
      {canvas}
    </div>
  );
}

export default CaddyPreview;
