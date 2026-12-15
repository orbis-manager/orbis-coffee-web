function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

/**
 * Eased scroll-to-Y, used instead of native `scroll-behavior: smooth` /
 * `scrollIntoView` wherever we want a slower, gentler pace than the browser's
 * fixed default.
 *
 * `scrollTo({ behavior: "instant" })` isn't supported everywhere; browsers
 * that don't recognize it fall back to the element's CSS scroll-behavior,
 * which globals.css sets to `smooth` — so every single rAF-frame scrollTo
 * call would get its own native smooth-scroll animation stacked on top of
 * this easing, causing visible stutter. Temporarily forcing <html>'s
 * scroll-behavior to "auto" for the duration sidesteps that everywhere.
 */
export function smoothScrollTo(targetY: number, duration = 1100) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: targetY });
    return;
  }

  const root = document.documentElement;
  const previousScrollBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";

  const start = window.scrollY;
  const distance = targetY - start;
  const startTime = performance.now();

  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1);
    window.scrollTo(0, start + distance * easeInOutCubic(progress));
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      root.style.scrollBehavior = previousScrollBehavior;
    }
  };
  requestAnimationFrame(step);
}
