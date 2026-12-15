"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Container from "@/components/ui/Container";
import Icon, { type IconName } from "@/components/ui/Icon";
import Text from "@/components/ui/Text";

/**
 * "Hương vị đặc trưng" — ports the espresso-panel layout + scroll-linked
 * timeline from sample/web/product-detail-redesign-hvdt.html's initTaste():
 * a slowly spinning coffee-cup illustration on the left, and a vertical line
 * next to the flavor notes on the right that fills as the section scrolls
 * into view, lighting up each note's icon as the line reaches it.
 */
const CUP = (
  <svg className="w-full max-w-[420px] mx-auto block" viewBox="0 0 400 400" aria-hidden="true">
    <g className="pdp-steam" fill="none" stroke="#e7cc8b" strokeWidth={2.2} strokeLinecap="round" opacity={0.9}>
      <path d="M168 92c-12 14 12 24 0 40" />
      <path d="M200 78c-12 16 12 28 0 46" />
      <path d="M232 92c-12 14 12 24 0 40" />
    </g>
    <ellipse cx="200" cy="330" rx="150" ry="26" fill="#2a1710" />
    <circle cx="200" cy="214" r="132" fill="#f3e6c8" />
    <circle cx="200" cy="214" r="132" fill="none" stroke="#cca365" strokeWidth={2} />
    <path d="M332 214c26 0 40 14 40 30s-14 30-40 30" fill="none" stroke="#f3e6c8" strokeWidth={16} strokeLinecap="round" />
    <circle cx="200" cy="214" r="104" fill="#3b2416" />
    <g className="pdp-cup-ring">
      <circle cx="200" cy="214" r="92" fill="#6b4024" />
      <circle cx="200" cy="214" r="74" fill="#8a5a33" />
      <path d="M200 140c40 18 50 60 10 92s-10 60 30 62" fill="none" stroke="#c99a62" strokeWidth={7} strokeLinecap="round" opacity={0.85} />
      <path d="M150 180c20-10 40-6 48 8" fill="none" stroke="#e7cc8b" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
      <circle cx="200" cy="214" r="30" fill="#a06d3e" />
    </g>
  </svg>
);

function flavorIconName(label: string): IconName {
  const l = label.toLowerCase();
  if (l.includes("thơm") || l.includes("aroma")) return "aroma";
  if (l.includes("chua") || l.includes("acid")) return "acidity";
  if (l.includes("đắng") || l.includes("bitter")) return "bitter";
  if (l.includes("thể chất") || l.includes("body")) return "body";
  return "ripple";
}

export default function FlavorNotes({
  flavor,
  eyebrow,
  title,
}: {
  flavor: { label: string; text: string }[];
  eyebrow: string;
  title: string;
}) {
  const notesRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const box = notesRef.current;
    const line = box?.querySelector<HTMLElement>(".pdp-notes-line i");
    if (!box || !line) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const notes = [...box.querySelectorAll<HTMLElement>(".pdp-note")];

    function tick() {
      const rect = box!.getBoundingClientRect();
      const vh = window.innerHeight;
      // Spread the fill over a taller span than the notes list itself so it
      // takes more scrolling to complete — reads as a slower, gentler run.
      const p = reduced ? 1 : Math.min(Math.max((vh * 0.7 - rect.top) / (rect.height * 1.6), 0), 1);
      line!.style.setProperty("--p", p.toFixed(3));
      notes.forEach((note) => {
        const noteRect = note.getBoundingClientRect();
        note.classList.toggle("lit", reduced || rect.top + rect.height * p >= noteRect.top + 28);
      });
    }

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [flavor]);

  return (
    <section className="w-full overflow-hidden bg-inverse-surface py-space-3xl max-[520px]:py-[72px]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-space-2xl items-center">
          <div data-anim className="text-center lg:text-left">
            <Text as="span" scale="label-sm" className="uppercase tracking-[0.2em] text-primary-container">{eyebrow}</Text>
            <Text as="h2" scale="headline-lg" className="mt-space-xs text-primary-fixed">{title}</Text>
            {CUP}
          </div>

          <ol ref={notesRef} className="relative grid gap-space-xs m-0 p-0 list-none">
            <span className="pdp-notes-line absolute left-[27px] top-[28px] bottom-[28px] w-[1.5px] bg-primary-fixed/15" aria-hidden="true">
              <i className="absolute inset-0 origin-top bg-primary-container" />
            </span>
            {flavor.map((item, index) => (
              <li
                key={item.label}
                data-anim
                style={{ "--d": `${index * 0.08}s` } as CSSProperties}
                className="pdp-note relative grid grid-cols-[56px_1fr] gap-space-lg items-start rounded-2xl py-space-sm pr-space-md"
              >
                <span className="pdp-note-ic relative z-[1] grid place-items-center w-14 h-14 rounded-full bg-[#4a2d1f] border-[1.5px] border-primary-fixed/25 text-primary-fixed">
                  <Icon name={flavorIconName(item.label)} className="w-[26px] h-[26px]" />
                </span>
                <div>
                  <Text as="span" scale="body-sm" aria-hidden="true" className="font-display italic text-primary-container">
                    {String(index + 1).padStart(2, "0")}
                  </Text>
                  <Text as="h3" scale="label-md" className="mt-space-xs mb-space-xs uppercase tracking-[0.18em] text-primary-fixed/75">
                    {item.label}
                  </Text>
                  <Text as="p" scale="title-md" className="font-display text-primary-fixed">
                    {item.text}
                  </Text>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
