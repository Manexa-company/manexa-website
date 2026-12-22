import { LogoMark } from "./Logo";

const C = { navy: "#1b417c", blue: "#4d79bf", cyan: "#4cc2df", teal: "#2a8fa8", dark: "#14254a" };

/** Small square clusters placed in section corners (signature motif). */
export function Cluster({ pos, pattern = "a" }: { pos: "tr" | "bl" | "tl" | "br"; pattern?: "a" | "b" }) {
  const cells =
    pattern === "a"
      ? [C.cyan, null, C.blue, null, C.navy, C.teal]
      : [C.navy, C.cyan, null, null, C.blue, null];
  return (
    <div className={`cluster ${pos}`} aria-hidden="true">
      {cells.map((c, i) => (
        <span key={i} style={c ? { background: c } : undefined} />
      ))}
    </div>
  );
}

/** Thin line made of brand-coloured segments; segments slide in on scroll (data-seg). */
export function SegmentDivider() {
  return (
    <div className="seg" data-anim="seg" aria-hidden="true">
      <span style={{ background: C.dark }} />
      <span style={{ background: C.blue }} />
      <span style={{ background: C.cyan }} />
      <span style={{ background: C.teal }} />
    </div>
  );
}

// Deterministic colour pattern for the pixel band (no randomness: same HTML on every build).
const PALETTE = [C.dark, C.navy, C.blue, C.cyan, C.teal];
function colorAt(r: number, c: number) {
  const v = (r * 7 + c * 13 + ((r * c) % 5)) % 11;
  return PALETTE[v % PALETTE.length];
}

/**
 * Full-width band of rounded squares that light up on scroll and gather into the logo.
 * Static final state (no JS / reduced motion): squares lit, logo in the centre.
 */
export function PixelBand({ id, rows = 5, cols = 36, label }: { id: string; rows?: number; cols?: number; label?: string }) {
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      cells.push(<span key={`${r}-${c}`} data-col={c} style={{ background: colorAt(r, c) }} />);
    }
  }
  return (
    <div className="pixel-band" data-anim="pixel-band" style={{ ["--cols" as string]: cols, ["--rows" as string]: rows }} aria-hidden={label ? undefined : true} role={label ? "img" : undefined} aria-label={label}>
      <div className="pixel-grid">{cells}</div>
      <div className="pixel-logo">
        <LogoMark id={id} decorative />
      </div>
    </div>
  );
}
