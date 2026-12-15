"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const DURATION = 4500;

/**
 * Sticky product photo carousel — ports initGallery() from
 * sample/web/product-detail-final.html: images crossfade on a timer, each
 * thumbnail shows a caramel progress bar while its image is active, autoplay
 * pauses on hover/focus/tab-hidden, and clicking a thumbnail jumps instantly.
 */
export default function ProductGallery({
  images,
  productName,
  locale,
}: {
  images: { src: string; alt: string }[];
  productName: string;
  locale: "vi" | "en";
}) {
  const [active, setActive] = useState(0);
  const mediaRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pausedRef = useRef(false);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    function schedule() {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (reducedRef.current || pausedRef.current || document.hidden) return;
      timerRef.current = setTimeout(() => {
        setActive((i) => (i + 1) % images.length);
      }, DURATION);
    }

    thumbRefs.current.forEach((button, index) => {
      if (!button) return;
      button.classList.remove("run");
      if (index === active && !reducedRef.current) {
        void button.offsetWidth;
        button.style.setProperty("--dur", `${DURATION}ms`);
        button.classList.add("run");
      }
    });

    schedule();

    function onVisibilityChange() {
      if (document.hidden) {
        if (timerRef.current) clearTimeout(timerRef.current);
      } else {
        schedule();
      }
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [active, images.length]);

  function pause() {
    pausedRef.current = true;
    mediaRef.current?.classList.add("paused");
    if (timerRef.current) clearTimeout(timerRef.current);
  }

  function resume() {
    pausedRef.current = false;
    mediaRef.current?.classList.remove("paused");
    setActive((i) => (reducedRef.current ? i : (i + 1) % images.length));
  }

  return (
    <div ref={mediaRef} className="pdp-media">
      <div
        className="photo relative aspect-[4/5] rounded-xl overflow-hidden bg-surface-container-low shadow-[0_20px_48px_-22px_rgba(89,64,29,0.25)]"
        role="group"
        aria-roledescription="carousel"
        aria-label={`Ảnh ${productName}`}
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocus={pause}
        onBlur={resume}
      >
        {images.map((image, index) => (
          <Image
            key={image.src + index}
            src={image.src}
            alt={`${productName} — ${image.alt}`}
            fill
            // All 3 images are eager/priority, not just the active one: the
            // autoplay crossfade reveals the next one within ~4.5s, so a
            // lazy-loaded slide would otherwise flag Next's own LCP-vs-lazy
            // dev warning the moment it fades in and becomes the largest
            // recent paint.
            priority
            aria-hidden={index !== active}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={`pdp-photo-img object-cover ${index === active ? "on" : ""}`}
          />
        ))}
      </div>
      <div className="pdp-thumbs flex gap-space-sm mt-space-sm" role="group" aria-label={locale === "vi" ? "Ảnh sản phẩm" : "Product photos"}>
        {images.map((image, index) => (
          <button
            key={image.src + index}
            ref={(el) => {
              thumbRefs.current[index] = el;
            }}
            type="button"
            aria-pressed={index === active}
            aria-label={image.alt}
            onClick={() => {
              setActive(index);
            }}
            className={`pdp-thumb relative w-16 aspect-[4/5] rounded-lg overflow-hidden border-[1.5px] transition-opacity duration-200 ${index === active ? "border-inverse-surface opacity-100" : "border-outline-variant opacity-75"}`}
          >
            {/* priority: avoids colliding with the main photos' shared-src LCP bookkeeping (see comment above) */}
            <Image src={image.src} alt="" fill sizes="64px" className="object-cover" priority />
          </button>
        ))}
      </div>
    </div>
  );
}
