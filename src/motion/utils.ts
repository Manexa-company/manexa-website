/** Shared motion helpers (no imports: avoids cycles). */
export const MQ = {
  // big pinned scenes need room
  desktop: "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023px), (max-height: 699px)",
  motion: "(prefers-reduced-motion: no-preference)",
  mobileMotion: "(max-width: 1023px) and (prefers-reduced-motion: no-preference), (max-height: 699px) and (prefers-reduced-motion: no-preference)",
};

export function isRtl() {
  return document.documentElement.dir === "rtl";
}

export function headerOffset() {
  return (document.querySelector(".site-header") as HTMLElement | null)?.offsetHeight ?? 72;
}

/** Prepare SVG paths for a "draw" animation; returns their lengths. */
export function prepareDraw(paths: SVGGeometryElement[]) {
  paths.forEach((p) => {
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`;
    p.style.strokeDashoffset = "0";
    (p as unknown as { _len: number })._len = len;
  });
}
export function drawFrom(_paths?: SVGGeometryElement[]) {
  return { strokeDashoffset: (_i: number, el: Element) => (el as unknown as { _len: number })._len };
}

