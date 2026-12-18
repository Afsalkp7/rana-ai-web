const paths = {
  add: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z",
  "arrow-forward": "M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z",
  "arrow-outward": "M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z",
  check: "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z",
  play: "M8 5v14l11-7z",
  pause: "M6 19h4V5H6v14zm8-14v14h4V5h-4z",
  "expand-more": "M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z",
  menu: "M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z",
  close:
    "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
};

export type IconName = keyof typeof paths;

/** Decorative icon; the control around it must carry the accessible name. */
export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`size-6 shrink-0 fill-current ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}
