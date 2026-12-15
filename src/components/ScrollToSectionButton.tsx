"use client";

import type { MouseEvent, ReactNode } from "react";
import Button, { type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { smoothScrollTo } from "@/lib/scroll";

/**
 * Same-page "#section" link, but scrolled to with smoothScrollTo's slower
 * easing instead of the browser's native (fixed-pace) `scroll-behavior:
 * smooth` set in globals.css. Falls back to a plain anchor jump if the
 * target id isn't found (shouldn't happen, but keeps the href usable).
 */
export default function ScrollToSectionButton({
  targetId,
  variant,
  size,
  className,
  children,
}: {
  targetId: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}) {
  function handleClick(event: MouseEvent) {
    const target = document.getElementById(targetId);
    if (!target) return;
    event.preventDefault();
    const headerOffset = 96;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    smoothScrollTo(top);
  }

  return (
    <Button href={`#${targetId}`} onClick={handleClick} variant={variant} size={size} className={className}>
      {children}
    </Button>
  );
}
