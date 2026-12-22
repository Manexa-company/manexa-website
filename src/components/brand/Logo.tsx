/**
 * Manexa mark rebuilt as SVG from the original PNG (src/assets/brand/manexa-logo.png).
 * Every square, bar and the dot is a separate element with an id (prefixed, so the mark can
 * appear several times on a page) and a data-part attribute used by the animations.
 * The mark never mirrors in RTL (it is a brand mark).
 */
export const LOGO_COLORS = {
  tl: "#4d79bf",
  tr: "#1b417c",
  bl: "#1b417c",
  br: "#4cc2df",
  barTop: "#2a5594",
  barLeft: "#1b417c",
  barRight: "#2a8fa8",
  barBottom: "#2a8fa8",
  dot: "#3c66b8",
} as const;

type Props = {
  id: string;
  title?: string;
  className?: string;
  /** decorative = aria-hidden */
  decorative?: boolean;
};

export function LogoMark({ id, title, className, decorative }: Props) {
  const p = (name: string) => `${id}-${name}`;
  return (
    <svg
      viewBox="-2 -2 104 104"
      className={className}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title}
      data-logo={id}
      style={{ overflow: "visible" }}
    >
      <rect id={p("bar-top")} data-part="bar-top" x="40" y="18.8" width="20" height="4.3" fill={LOGO_COLORS.barTop} />
      <rect id={p("bar-left")} data-part="bar-left" x="18.7" y="40" width="4.3" height="20" fill={LOGO_COLORS.barLeft} />
      <rect id={p("bar-right")} data-part="bar-right" x="77" y="40" width="4.3" height="20" fill={LOGO_COLORS.barRight} />
      <rect id={p("bar-bottom")} data-part="bar-bottom" x="40" y="77" width="20" height="4.3" fill={LOGO_COLORS.barBottom} />
      <rect id={p("sq-tl")} data-part="sq-tl" x="0" y="0" width="42" height="42" rx="8.4" fill={LOGO_COLORS.tl} />
      <rect id={p("sq-tr")} data-part="sq-tr" x="58" y="0" width="42" height="42" rx="8.4" fill={LOGO_COLORS.tr} />
      <rect id={p("sq-bl")} data-part="sq-bl" x="0" y="58" width="42" height="42" rx="8.4" fill={LOGO_COLORS.bl} />
      <rect id={p("sq-br")} data-part="sq-br" x="58" y="58" width="42" height="42" rx="8.4" fill={LOGO_COLORS.br} />
      <circle id={p("dot")} data-part="dot" cx="50" cy="50" r="6.2" fill={LOGO_COLORS.dot} />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return <b className={className}>Manexa</b>;
}
