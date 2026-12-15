import type { ComponentPropsWithoutRef } from "react";

const paths = {
  arrowForward: "M5 12h14M13 6l6 6-6 6",
  east: "M4 12h16M14 6l6 6-6 6",
  leaf: "M5 21c0-9 6-15 15-15-1 9-7 15-15 15Zm0 0c2-4 5-7 9-9",
  // sample/web/story-badges-options.html's eyebrow mark — a different,
  // more hand-drawn leaf than the one above, used only on that eyebrow.
  terroir: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 1 9.6A7 7 0 0 1 11 20Z M2 21c0-3 1.9-5.4 5-6",
  star: "M12 3l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1L6.6 19.3l1.3-6-4.6-4.1 6.1-.6Z",
  handPick: "M7 11V6a2 2 0 1 1 4 0v5M11 11V5a2 2 0 1 1 4 0v6M15 11V7a2 2 0 1 1 4 0v7c0 3.9-3.1 7-7 7h-1c-2.2 0-4-1-5.5-3L3 13.5c-.6-.8-.4-2 .5-2.5s2-.2 2.5.6L7 13",
  sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-15v2m0 12v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2m16 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
  flame:
    "M12 2c1 3-2 4-2 7a3 3 0 0 0 6 0c0-1-.5-2-1-2.5 2 1 3 3.5 3 5.5a6 6 0 0 1-12 0c0-4 2-6 2-6s0 2 1 2c0-3-1-4 3-6Z",
  lock: "M6 11V8a6 6 0 1 1 12 0v3M5 11h14v9H5v-9Zm7 4v2",
  storefront: "M3 10h18l-1.5-6h-15L3 10Zm1 0v10h16V10M8 20v-6h8v6M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0",
  mail: "M3 5h18v14H3V5Zm0 1 9 7 9-7",
  phone: "M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-5-2-2 3a14 14 0 0 1-6-6l3-2-2-5Z",
  mapPin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-16v6l4 2",
  coffee: "M4 8h13v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Zm13 2h2a2 2 0 1 1 0 4h-2M7 4c-1 1 1 1 0 3m5-3c-1 1 1 1 0 3",
  check: "m5 12 4 4L19 6",
  arrowUpRight: "M7 17 17 7M7 7h10v10",
  shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-3-11 2 2 4-4",
  dashboard: "M3 3h8v8H3V3Zm10 0h8v5h-8V3Zm0 7h8v11h-8V10ZM3 13h8v8H3v-8Z",
  inventory: "M3 7h18v14H3V7Zm3 0V4h12v3M3 11h18M10 11v3h4v-3",
  article: "M5 3h14v18H5V3Zm3 5h8m-8 4h8m-8 4h5",
  edit: "m14 5 5 5M4 20l4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z",
  logout: "M10 17l5-5-5-5m5 5H3m9-9h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7",
  search: "m20 20-4.5-4.5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z",
  plus: "M12 5v14m-7-7h14",
  download: "M12 3v12m-5-5 5 5 5-5M4 20h16",
  refresh: "M20 7v5h-5M4 17v-5h5m-3.5-3A7 7 0 0 1 18 6l2 1m-16 10 2 1a7 7 0 0 0 12.5-3",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  alert: "M12 3 2 21h20L12 3Zm0 6v5m0 3h.01",
  globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-9-10h18M12 2a15 15 0 0 1 0 20m0-20a15 15 0 0 0 0 20",
  calendar: "M4 5h16v16H4V5Zm4-3v6m8-6v6M4 10h16",
  chart: "M4 19V5m0 14h17M8 15l4-4 3 2 5-6",
  close: "m6 6 12 12M18 6 6 18",
  menu: "M4 7h16M4 12h16M4 17h16",
  chevronDown: "m6 9 6 6 6-6",
  upload: "M12 16V4m-5 5 5-5 5 5M4 15v5h16v-5",
  archive: "M3 4h18v5H3V4Zm2 5v11h14V9m-9 4h4",
} as const;

// Brewing-method icons from sample/web/product-detail-final.html use a 48×48
// viewBox and several <path>/<rect> shapes each, unlike the single-path 24×24
// set above — kept as raw markup rather than forced into one path string.
const multiPaths = {
  phin: '<path d="M14 10h20l-2 12H16z"/><path d="M10 22h28"/><path d="M17 10V7h14v3"/><path d="M15 27h18l-1.5 14h-15z"/><path d="M24 23v2"/>',
  iced: '<path d="M13 12h22l-3 30H16z"/><path d="M14.5 24h19"/><rect x="18" y="15" width="5" height="5" rx="1"/><rect x="25" y="17" width="5" height="5" rx="1"/><path d="M28 12l4-6"/>',
  espresso: '<path d="M12 20h20v8a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8z"/><path d="M32 23h3a3 3 0 0 1 0 6h-3"/><path d="M8 40h30"/><path d="M18 9c0 2 2 2 2 4M24 9c0 2 2 2 2 4"/>',
  moka: '<path d="M16 22l-2 20h20l-2-20z"/><path d="M17 22l2-10h10l2 10"/><path d="M21 12V8h6v4"/><path d="M14 22h20"/><path d="M33 14h4l-2 6"/>',
  pour: '<path d="M12 12h24l-9 13h-6z"/><path d="M21 25v3h6v-3"/><path d="M15 31h18l-2 11H17z"/><path d="M33 7c-3 0-5 2-6 5"/>',
  cold: '<path d="M17 8h14v6l3 5v21a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2V19l3-5z"/><path d="M14 22h20"/><path d="M20 30h8M24 26v8M21 27l6 6M27 27l-6 6"/>',
  bean: '<ellipse cx="12" cy="12" rx="7" ry="9.5" transform="rotate(-24 12 12)"/><path d="M14.5 3.6c-3.8 3.6 1.2 8.6-2.9 16.4"/>',
  // Flavor-note icons from sample/web/product-detail-redesign-hvdt.html's
  // flavorIcon(label) — picked by keyword match against the flavor label text.
  aroma: '<path d="M8 20c-2-3 2-5 0-8s2-5 0-8"/><path d="M13 20c-2-3 2-5 0-8s2-5 0-8"/><path d="M18 20c-2-3 2-5 0-8"/>',
  acidity: '<path d="M12 3c3 4.5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 3-6.5 6-11z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>',
  bitter: '<ellipse cx="12" cy="12" rx="6.5" ry="9" transform="rotate(-24 12 12)"/><path d="M14.3 4c-3.5 3.4 1.1 8.1-2.7 15.6"/>',
  body: '<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M4 12.5h13"/>',
  ripple: '<path d="M3 9c3-3 6 3 9 0s6 3 9 0"/><path d="M3 14c3-3 6 3 9 0s6 3 9 0" opacity=".65"/><path d="M5 19c2.5-2 5 2 7 0s4.5 2 7 0" opacity=".4"/>',
} as const;

const multiViewBox: Record<string, string> = {
  bean: "0 0 24 24",
  aroma: "0 0 24 24",
  acidity: "0 0 24 24",
  bitter: "0 0 24 24",
  body: "0 0 24 24",
  ripple: "0 0 24 24",
};
const defaultMultiViewBox = "0 0 48 48";

export type IconName = keyof typeof paths | keyof typeof multiPaths;

export default function Icon({
  name,
  className,
  ...props
}: ComponentPropsWithoutRef<"svg"> & { name: IconName }) {
  if (name in multiPaths) {
    return (
      <svg
        viewBox={multiViewBox[name] ?? defaultMultiViewBox}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        {...props}
        dangerouslySetInnerHTML={{ __html: multiPaths[name as keyof typeof multiPaths] }}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d={paths[name as keyof typeof paths]} />
    </svg>
  );
}
