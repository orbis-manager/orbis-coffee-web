"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Homepage hero title: lines slide up, the brush underline draws in, then the
 * mountain ridges self-draw behind whichever line has the most free space to
 * its right (preferring the last line). Ported from sample/web/HeroTitle_1.tsx
 * + HeroTitle.module_1.css, but kept inside this project's existing
 * `.hero-intro`/`.is-ready` reveal convention (see HeroIntro.tsx) instead of
 * the sample's own CSS Modules animations, so it replays cleanly across
 * client-side navigations like every other hero element.
 */
type Spot = { left: number; top: number; width: number; height: number } | null;

const GAP = 0.35; // gap between the text and the foot of the ridges (em)
const MIN_W = 3.2; // minimum free width needed to draw the ridges (em)
const MAX_W = 6.5; // maximum width the ridges will stretch to (em)

export default function HeroTitle({
  title,
  lead1,
  brush,
  suffix,
  line2,
  className,
}: {
  title: string;
  lead1: string;
  brush: string;
  suffix: string;
  line2: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [spot, setSpot] = useState<Spot>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => {
      const box = el.getBoundingClientRect();
      const em = parseFloat(getComputedStyle(el).fontSize);
      // Each line can wrap again on narrow screens, so measure every rendered
      // row via getClientRects rather than assuming one row per line. The
      // text may still be mid slide-up (translateY), so subtract that offset
      // to find where it sits at rest.
      const rows: { right: number; bottom: number }[] = [];
      el.querySelectorAll<HTMLElement>("[data-hero-text]").forEach((t) => {
        const parent = t.parentElement as HTMLElement;
        const offset = t.getBoundingClientRect().top - parent.getBoundingClientRect().top;
        const range = document.createRange();
        range.selectNodeContents(t);
        const byRow = new Map<number, { right: number; bottom: number }>();
        Array.from(range.getClientRects()).forEach((rc) => {
          if (rc.width < 1) return;
          const key = Math.round(rc.bottom / 4); // group fragments on the same row
          const prev = byRow.get(key);
          byRow.set(key, {
            right: Math.max(prev?.right ?? -Infinity, rc.right),
            bottom: Math.max(prev?.bottom ?? -Infinity, rc.bottom - offset),
          });
        });
        rows.push(...Array.from(byRow.values()).sort((a, b) => a.bottom - b.bottom));
      });
      if (!rows.length) return setSpot(null);

      const candidates = rows.map((rc) => ({ rc, free: box.right - rc.right - GAP * em }));
      const last = candidates[candidates.length - 1];
      const best = last.free >= MIN_W * em ? last : candidates.reduce((a, b) => (b.free > a.free ? b : a));
      if (best.free < MIN_W * em) return setSpot(null);

      const width = Math.min(best.free, MAX_W * em);
      const height = 1.06 * em;
      setSpot({
        left: best.rc.right - box.left + GAP * em,
        top: best.rc.bottom - box.top - height + 0.08 * em, // foot of the ridges near the foot of the text
        width,
        height,
      });
    };

    const run = () => requestAnimationFrame(measure);
    (document.fonts?.ready ?? Promise.resolve()).then(run);
    const ro = new ResizeObserver(run);
    ro.observe(el);
    return () => ro.disconnect();
  }, [lead1, brush, suffix, line2]);

  return (
    <h1 ref={ref} className={className} aria-label={title}>
      {spot && (
        <svg
          className="hero-ridges"
          style={{ left: spot.left, top: spot.top, width: spot.width, height: spot.height }}
          viewBox="0 0 520 110"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="hero-ridge-far"
            pathLength={1}
            style={{ "--ridge-d": "1.1s", "--ridge-t": "2.4s" } as CSSProperties}
            d="M 0,110 C 50,102 86,60 116,34 C 136,16 154,16 172,34 C 192,54 210,62 234,48 C 262,30 284,8 312,6 C 340,4 362,28 388,46 C 416,64 456,58 520,42"
          />
          <path
            className="hero-ridge-mid"
            pathLength={1}
            style={{ "--ridge-d": "1.35s", "--ridge-t": "2.2s" } as CSSProperties}
            d="M 60,110 C 110,100 146,72 180,62 C 210,54 232,76 262,72 C 294,68 320,42 356,44 C 392,46 422,76 520,68"
          />
          <path
            className="hero-ridge-near"
            pathLength={1}
            style={{ "--ridge-d": "1.6s", "--ridge-t": "2s" } as CSSProperties}
            d="M 140,110 C 190,103 232,90 274,92 C 324,95 366,78 412,80 C 456,82 488,98 520,96"
          />
          <g className="hero-ridge-mist">
            <path pathLength={1} style={{ "--ridge-d": "2.4s", "--ridge-t": "1.4s" } as CSSProperties} d="M 120,72 h 70" />
            <path pathLength={1} style={{ "--ridge-d": "2.6s", "--ridge-t": "1.4s" } as CSSProperties} d="M 340,24 h 80" />
          </g>
        </svg>
      )}

      <span className="hero-line" aria-hidden="true">
        <span data-hero-text style={{ "--hero-d": "0.15s" } as CSSProperties}>
          {lead1}
          <span className="hero-brush">
            {brush}
            <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength={1} d="M2 15 C 46 7, 88 17, 136 10 C 178 5, 224 16, 296 8" />
            </svg>
          </span>
          {suffix}
        </span>
      </span>
      <span className="hero-line" aria-hidden="true">
        <span data-hero-text style={{ "--hero-d": "0.3s" } as CSSProperties}>
          {line2}
        </span>
      </span>
    </h1>
  );
}
