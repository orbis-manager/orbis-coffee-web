import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Our custom type-scale keys (components/ui/Text.tsx) are plain words like
// "display-lg" or "headline-sm". tailwind-merge's default config resolves
// `color: [isAny]`, so any unrecognized "text-{word}" class — including our
// scale names — also satisfies the text-color group and gets deduped against
// a real color class like "text-on-surface", silently dropping one of them.
// Registering the scale names under "font-size" resolves them there first.
const fontSizeScale = [
  "display-xl",
  "display-lg",
  "display-lg-mobile",
  "display-xl-mobile",
  "headline-lg",
  "headline-lg-mobile",
  "headline-md",
  "headline-sm",
  "title-lg",
  "title-md",
  "body-lg",
  "body-md",
  "body-sm",
  "label-lg",
  "label-md",
  "label-sm",
];

// Same pitfall as above, for our spacing scale ("space-xs".."space-3xl"):
// tailwind-merge doesn't recognize these as padding/gap values out of the
// box, so e.g. `px-space-xl px-space-sm` on the same element keeps BOTH
// classes instead of dropping the first — whichever rule Tailwind happens to
// emit later in the stylesheet silently wins, not the one later in the
// className string. Registering the scale under "p"/"px"/"py"/"gap" fixes
// overrides via `cn()` project-wide.
const spacingScale = [
  "space-xs",
  "space-sm",
  "space-md",
  "space-lg",
  "space-xl",
  "space-2xl",
  "space-3xl",
];

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: fontSizeScale }],
      p: [{ p: spacingScale }],
      px: [{ px: spacingScale }],
      py: [{ py: spacingScale }],
      pt: [{ pt: spacingScale }],
      pr: [{ pr: spacingScale }],
      pb: [{ pb: spacingScale }],
      pl: [{ pl: spacingScale }],
      gap: [{ gap: spacingScale }],
      "gap-x": [{ "gap-x": spacingScale }],
      "gap-y": [{ "gap-y": spacingScale }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString("vi-VN")} ₫`;
}
