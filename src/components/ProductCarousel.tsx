"use client";

import { useEffect, useRef, useState } from "react";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/content/products";
import type { Locale } from "@/lib/i18n";

const DURATION = 4500;

/**
 * Desktop/tablet (md+): plain 3-col grid, same as before — the catalog is a
 * fixed set of 3 items, nothing to scroll through there.
 *
 * Narrow screens (below md, where the grid would otherwise stack to 1
 * column): a horizontal scroll-snap strip that auto-advances every few
 * seconds, pauses on hover/touch/focus and tab-hidden, and respects
 * prefers-reduced-motion — same autoplay/pause conventions as
 * ProductGallery.tsx's crossfade carousel on the product detail page.
 */
export default function ProductCarousel({
  products,
  locale,
  viewDetailLabel,
}: {
  products: Product[];
  locale: Locale;
  viewDetailLabel: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pausedRef = useRef(false);
  const scheduleRef = useRef<() => void>(() => {});
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.matchMedia("(max-width: 767px)");

    function scrollToIndex(index: number) {
      const child = track!.children[index] as HTMLElement | undefined;
      if (!child) return;
      track!.scrollTo({ left: child.offsetLeft, behavior: "smooth" });
    }

    function schedule() {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (reduced || pausedRef.current || document.hidden || !narrow.matches) return;
      timerRef.current = setTimeout(() => {
        setActive((i) => {
          const next = (i + 1) % products.length;
          scrollToIndex(next);
          return next;
        });
      }, DURATION);
    }
    scheduleRef.current = schedule;

    schedule();

    function onVisibilityChange() {
      if (document.hidden) {
        if (timerRef.current) clearTimeout(timerRef.current);
      } else {
        schedule();
      }
    }
    function onNarrowChange() {
      schedule();
    }
    document.addEventListener("visibilitychange", onVisibilityChange);
    narrow.addEventListener("change", onNarrowChange);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      narrow.removeEventListener("change", onNarrowChange);
    };
  }, [active, products.length]);

  function pause() {
    pausedRef.current = true;
    if (timerRef.current) clearTimeout(timerRef.current);
  }

  function resume() {
    pausedRef.current = false;
    scheduleRef.current();
  }

  function goTo(index: number) {
    const child = trackRef.current?.children[index] as HTMLElement | undefined;
    if (!child || !trackRef.current) return;
    trackRef.current.scrollTo({ left: child.offsetLeft, behavior: "smooth" });
    setActive(index);
  }

  return (
    <div>
      <div
        ref={trackRef}
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocus={pause}
        onBlur={resume}
        onTouchStart={pause}
        className="flex md:grid md:grid-cols-3 gap-gutter-desktop overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product) => (
          <div
            key={product.slug}
            className="shrink-0 basis-full md:basis-auto snap-start"
          >
            <ProductCard
              product={product}
              locale={locale}
              viewDetailLabel={viewDetailLabel}
            />
          </div>
        ))}
      </div>

      {products.length > 1 && (
        <div className="flex md:hidden justify-center gap-space-xs mt-space-md" role="tablist" aria-label={viewDetailLabel}>
          {products.map((product, index) => (
            <button
              key={product.slug}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={product.name}
              onClick={() => goTo(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === active ? "w-6 bg-primary" : "w-1.5 bg-outline-variant"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
