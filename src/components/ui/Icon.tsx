/** Minimal line icon set (24×24, stroke = currentColor). No brand logos on purpose. */
const PATHS: Record<string, string> = {
  chat: "M4 5h16v11H9l-5 4z M8 9.5h8 M8 12.5h5",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  arrowDown: "M12 5v14 M6 13l6 6 6-6",
  arrow: "M5 12h14 M13 6l6 6-6 6",
  download: "M12 4v11 M7 10l5 5 5-5 M5 20h14",
  check: "M5 12.5l4.5 4.5L19 7.5",
  copy: "M9 9h10v10H9z M5 15V5h10",
  pause: "M8 5v14 M16 5v14",
  play: "M7 5l12 7-12 7z",
  mail: "M3 6h18v12H3z M3 7l9 7 9-7",
  pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
  menu: "M4 7h16 M4 12h16 M4 17h16",
  external: "M14 4h6v6 M20 4l-9 9 M18 14v6H4V6h6",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4z M10 20a2 2 0 0 0 4 0",
  // business types
  shop: "M4 9l1.5-5h13L20 9 M4 9h16v11H4z M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0 M10 20v-5h4v5",
  cup: "M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z M16 10h2a2 2 0 0 1 0 4h-2 M8 3v2 M11 3v2",
  clinic: "M4 20V8l8-4 8 4v12z M12 9v6 M9 12h6 M4 20h16",
  scissors: "M6 7a2.5 2.5 0 1 0 0 .1 M6 17a2.5 2.5 0 1 0 0 .1 M8 8.5 20 18 M8 15.5 20 6",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M12 2v3 M12 19v3 M2 12h3 M19 12h3 M4.9 4.9l2.1 2.1 M17 17l2.1 2.1 M4.9 19.1 7 17 M17 7l2.1-2.1",
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z M4 21V5 M8 7h7",
  briefcase: "M4 8h16v11H4z M9 8V5h6v3 M4 13h16",
  scan: "M4 8V5h3 M17 5h3v3 M20 16v3h-3 M7 19H4v-3 M8 8v8 M11 8v8 M14 8v8 M17 8v8",
  printer: "M7 9V4h10v5 M5 9h14v7H5z M7 14h10v6H7z",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3c3 3.5 3 14.5 0 18 M12 3c-3 3.5-3 14.5 0 18",
};

export type IconName = keyof typeof PATHS;

export function Icon({ name, className, title }: { name: IconName; className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      aria-label={title}
    >
      {PATHS[name].split(" M").map((d, i) => (
        <path key={i} d={i === 0 ? d : `M${d}`} />
      ))}
    </svg>
  );
}
