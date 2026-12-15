"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Icon, { type IconName } from "@/components/ui/Icon";
import SocialIcon from "@/components/ui/SocialIcon";
import Text from "@/components/ui/Text";
import FlavorNotes from "@/components/FlavorNotes";
import HeroIntro from "@/components/HeroIntro";
import ProductGallery from "@/components/ProductGallery";
import type { Product } from "@/content/products";
import type { Locale } from "@/lib/i18n";
import { smoothScrollTo } from "@/lib/scroll";

/**
 * UI chrome only — the product's own content (name, subtitle, flavor,
 * why-copy, brew notes, spec values, closing quote) is Vietnamese-only,
 * copied verbatim from the client's Word docs, and is shown as-is regardless
 * of locale (no English source exists for it yet).
 */
const copy = {
  vi: {
    home: "Trang chủ",
    products: "Sản phẩm",
    contactLabel: "Liên hệ mua ngay",
    call: "Gọi",
    zalo: "Nhắn Zalo",
    moreContact: "Thông tin liên hệ khác",
    flavorTitle: "Hương vị đặc trưng",
    brewEyebrow: "Cách pha",
    brewTitle: "Gợi ý pha chế",
    specTitle: "Thông tin sản phẩm",
    contactUp: "Liên hệ mua ngay",
    otherEyebrow: "Sản phẩm",
    otherTitle: "Những dòng cà phê khác",
  },
  en: {
    home: "Home",
    products: "Products",
    contactLabel: "Contact to order",
    call: "Call",
    zalo: "Message Zalo",
    moreContact: "Other contact info",
    flavorTitle: "Flavor profile",
    brewEyebrow: "Brewing",
    brewTitle: "Brewing suggestions",
    specTitle: "Product information",
    contactUp: "Contact to order",
    otherEyebrow: "Products",
    otherTitle: "More coffees from us",
  },
};

function formatPhone(phone: string) {
  return phone.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3");
}

function Beans({ locale }: { locale: Locale }) {
  return (
    <div className="flex items-end justify-center gap-space-2xl rounded-2xl bg-inverse-surface px-space-xl py-space-2xl" aria-hidden="true">
      <figure className="pdp-bean m-0 text-center">
        <svg width="96" height="84" viewBox="0 0 96 84">
          <g transform="rotate(-8 30 42)">
            <ellipse cx="30" cy="42" rx="22" ry="34" fill="#a8763f" />
            <path d="M30 10c-6 14 6 30 0 64" stroke="#382018" strokeWidth={3} fill="none" />
          </g>
          <g transform="rotate(8 66 42)">
            <ellipse cx="66" cy="42" rx="22" ry="34" fill="#c08a4e" />
            <path d="M66 10c6 14-6 30 0 64" stroke="#382018" strokeWidth={3} fill="none" />
          </g>
        </svg>
        <figcaption className="mt-space-sm font-sans text-label-sm uppercase tracking-[0.14em] text-primary-fixed">
          {locale === "vi" ? "Hai nhân dẹt" : "Two flat beans"}
        </figcaption>
      </figure>
      <figure className="pdp-bean m-0 text-center">
        <svg width="76" height="84" viewBox="0 0 76 84">
          <ellipse cx="38" cy="44" rx="26" ry="30" fill="#e7cc8b" />
          <path d="M30 18c10 12-6 24 6 50" stroke="#382018" strokeWidth={3} fill="none" strokeLinecap="round" />
        </svg>
        <figcaption className="mt-space-sm font-sans text-label-sm uppercase tracking-[0.14em] text-primary-fixed">
          {locale === "vi" ? "Một nhân · Culi" : "Single bean · Culi"}
        </figcaption>
      </figure>
    </div>
  );
}

export default function ProductDetail({
  product,
  relatedProducts,
  locale,
  viewDetailLabel,
}: {
  product: Product;
  relatedProducts: Product[];
  locale: Locale;
  viewDetailLabel: string;
}) {
  const labels = copy[locale];

  // Every product's specs array is built the same way: [name, ...details,
  // size, form] — the last two (size/form) are long values pulled out to the
  // end of the product-info card and span both columns; everything else
  // (minus the name, shown elsewhere) fills the grid two-up, with an odd one
  // out spanning the full row too (mirrors
  // sample/web/product-detail-redesign.html's labelRows()). Matched by
  // position rather than label text since labels are now localized.
  const shortSpecs = product.specs.slice(1, -2);
  const [sizeSpec, formSpec] = product.specs.slice(-2);
  const infoRows = [
    ...shortSpecs.map((spec, index) => ({ ...spec, wide: index === shortSpecs.length - 1 && shortSpecs.length % 2 === 1, isSize: false })),
    { ...sizeSpec, wide: true, isSize: true },
    { ...formSpec, wide: true, isSize: false },
  ];

  const contactRef = useRef<HTMLDivElement>(null);
  const mobileBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = contactRef.current;
    const bar = mobileBarRef.current;
    if (!box || !bar) return;
    const io = new IntersectionObserver(([entry]) => {
      bar.classList.toggle("show", !entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    io.observe(box);
    return () => io.disconnect();
  }, []);

  function jumpToContact() {
    const box = contactRef.current;
    if (!box) return;
    const headerOffset = 96;
    const top = box.getBoundingClientRect().top + window.scrollY - headerOffset;
    smoothScrollTo(top);

    box.classList.remove("flash");
    setTimeout(() => box.classList.add("flash"), 450);
    setTimeout(() => box.querySelector("a")?.focus({ preventScroll: true }), 900);
  }

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-surface-container-low py-space-sm">
        <Container>
          <nav aria-label="Breadcrumb" className="flex items-center gap-space-xs font-sans text-label-md text-on-surface-variant uppercase tracking-wider">
            <Link href={`/${locale}`} className="hover:text-primary">{labels.home}</Link>
            <span className="text-outline-variant">/</span>
            <Link href={`/${locale}/san-pham`} className="hover:text-primary">{labels.products}</Link>
            <span className="text-outline-variant">/</span>
            <span aria-current="page" className="text-on-surface font-semibold truncate max-w-[220px] md:max-w-none">{product.name}</span>
          </nav>
        </Container>
      </section>

      <HeroIntro className="pdp-intro contents">
        <section className="w-full py-space-xl lg:py-space-2xl">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-space-2xl items-start">
              <div className="lg:sticky lg:top-24">
                <ProductGallery images={product.images} productName={product.name} locale={locale} />
                <div className="mt-space-md flex items-center gap-space-md rounded-xl bg-inverse-surface px-space-lg py-space-md text-primary-fixed">
                  <Text as="span" scale="display-xl-mobile" className="font-display whitespace-nowrap">{product.fact.value}</Text>
                  <Text as="span" scale="body-sm" className="leading-relaxed text-primary-fixed/80">{product.fact.text}</Text>
                </div>
              </div>

              <div className="flex flex-col gap-space-md">
                <div data-reveal style={{ "--hero-d": "0.05s" } as React.CSSProperties} className="flex flex-wrap gap-space-xs">
                  {product.pills.map((pill) => (
                    <span key={pill} className="px-space-sm py-1.5 rounded-[9999px] bg-surface-container-high font-sans text-label-sm uppercase tracking-[0.14em] text-primary">
                      {pill}
                    </span>
                  ))}
                </div>
                <Text as="h1" scale="display-lg" className="pdp-line text-on-surface tracking-tight" aria-label={product.name}>
                  <span>{product.name}</span>
                </Text>
                <Text as="p" data-reveal style={{ "--hero-d": "0.25s" } as React.CSSProperties} scale="title-lg" className="font-display italic text-primary">
                  {product.subtitle}
                </Text>
                {product.tagline && (
                  <Text as="p" data-reveal style={{ "--hero-d": "0.3s" } as React.CSSProperties} scale="label-md" className="uppercase tracking-[0.12em] text-primary">
                    {product.tagline}
                  </Text>
                )}
                {product.intro.map((paragraph, index) => (
                  <Text key={index} as="p" data-reveal style={{ "--hero-d": "0.35s" } as React.CSSProperties} scale="body-md" className="text-on-surface-variant leading-relaxed">
                    {paragraph}
                  </Text>
                ))}

                <div
                  data-reveal
                  style={{ "--hero-d": "0.45s" } as React.CSSProperties}
                  className="relative mt-space-xs p-space-lg rounded-xl bg-[#f7ecd2] border border-[#ead9b2] after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-[-1px] after:w-[22px] after:h-[11px] after:bg-surface after:border after:border-[#ead9b2] after:border-b-0 after:rounded-t-[11px]"
                >
                  <div className="flex items-center justify-between pb-space-sm border-b border-[#e3cfa3]">
                    <Text as="span" scale="label-sm" className="uppercase tracking-[0.16em] text-primary">{labels.specTitle}</Text>
                    <Icon name="bean" className="w-[22px] h-[22px] text-primary" />
                  </div>
                  <dl className="grid grid-cols-2 gap-x-space-xl">
                    {infoRows.map(({ label, value, wide, isSize }) => (
                      <div
                        key={label}
                        className={`py-space-sm border-b border-dashed border-[#e0cb9c] last:border-b-0 last:pb-0 ${wide ? "col-span-2" : ""}`}
                      >
                        <dt className="font-sans text-label-sm uppercase tracking-[0.16em] text-outline">{label}</dt>
                        {isSize ? (
                          <dd className="flex flex-wrap gap-space-xs mt-space-xs">
                            {value.split("/").map((part) => (
                              <span key={part} className="px-space-md py-space-xs rounded-[9999px] bg-[#fffdf8] border border-[#e3cfa3] font-display text-title-md [font-variant-numeric:lining-nums] tracking-normal">
                                {part.trim()}
                              </span>
                            ))}
                          </dd>
                        ) : (
                          <dd className="mt-space-xs font-display text-title-md [font-variant-numeric:lining-nums] text-on-surface">{value}</dd>
                        )}
                      </div>
                    ))}
                  </dl>
                </div>

                <div
                  ref={contactRef}
                  id="mua"
                  data-reveal
                  style={{ "--hero-d": "0.6s" } as React.CSSProperties}
                  className="pdp-contact mt-space-xs p-space-lg rounded-xl bg-surface-container-low border border-outline-variant/40"
                >
                  <Text as="span" scale="label-sm" className="uppercase tracking-[0.16em] text-primary">{labels.contactLabel}</Text>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm mt-space-md">
                    <Button
                      href={`tel:${product.phone}`}
                      variant="primary"
                      size="lg"
                      className="px-space-sm text-label-md tracking-normal whitespace-nowrap"
                    >
                      <Icon name="phone" className="w-[18px] h-[18px] shrink-0" />
                      {labels.call} {formatPhone(product.phone)}
                    </Button>
                    <Button
                      href={`https://zalo.me/${product.phone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      size="lg"
                      className="bg-surface-container-lowest px-space-sm text-label-md tracking-normal whitespace-nowrap"
                    >
                      <SocialIcon name="zalo" className="w-[18px] h-[18px] shrink-0" />
                      {labels.zalo}
                    </Button>
                  </div>
                  <Link href={`/${locale}/lien-he`} className="group inline-flex items-center gap-space-xs mt-space-md font-sans text-label-md uppercase tracking-[0.1em] text-primary hover:text-secondary">
                    {labels.moreContact}
                    <Icon name="arrowForward" className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </HeroIntro>

      <FlavorNotes flavor={product.flavor} eyebrow={product.name} title={labels.flavorTitle} />

      {product.explain && (
        <section className="w-full py-space-3xl max-[520px]:py-[72px]">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-2xl items-center">
              <div data-anim><Beans locale={locale} /></div>
              <div data-anim style={{ "--d": "0.12s" } as React.CSSProperties}>
                <Text as="span" scale="label-sm" className="uppercase tracking-[0.2em] text-primary">{product.name}</Text>
                <Text as="h2" scale="headline-lg" className="mt-space-xs mb-space-md text-on-surface">{product.explain.title}</Text>
                <div className="flex flex-col gap-space-sm">
                  {product.explain.text.map((paragraph, index) => (
                    <Text key={index} as="p" scale="body-md" className="text-on-surface-variant leading-relaxed">{paragraph}</Text>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      <section className={`w-full py-space-3xl max-[520px]:py-[72px] ${product.explain ? "bg-surface-container-low" : ""}`}>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-2xl items-start">
            <div data-anim>
              <Text as="span" scale="label-sm" className="uppercase tracking-[0.2em] text-primary">{product.name}</Text>
              <Text as="h2" scale="headline-lg" className="mt-space-xs mb-space-md text-on-surface">{product.why.title}</Text>
              {product.why.text.map((paragraph, index) => (
                <Text key={index} as="p" scale="body-md" className="text-on-surface-variant leading-relaxed">{paragraph}</Text>
              ))}
            </div>
            <ul className="flex flex-col gap-space-sm">
              {product.why.items.map((item, index) => (
                <li
                  key={index}
                  data-anim
                  style={{ "--d": `${index * 0.1}s` } as React.CSSProperties}
                  className="flex items-start gap-space-sm p-space-md rounded-lg bg-surface-container-lowest shadow-sm"
                >
                  <span aria-hidden="true" style={{ "--i": index } as React.CSSProperties} className="pdp-reason-dot shrink-0 mt-[0.55em] w-2 h-2 rounded-full bg-primary-container" />
                  <Text as="span" scale="body-md" className="text-on-surface-variant leading-relaxed">{item}</Text>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className={`w-full py-space-3xl max-[520px]:py-[72px] ${product.explain ? "" : "bg-surface-container-low"}`}>
        <Container>
          <div data-anim className="max-w-2xl mb-space-xl">
            <Text as="span" scale="label-sm" className="uppercase tracking-[0.2em] text-primary">{labels.brewEyebrow}</Text>
            <Text as="h2" scale="headline-lg" className="mt-space-xs text-on-surface">{labels.brewTitle}</Text>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {product.brews.map((brew, index) => (
              <article key={brew.method} data-anim style={{ "--d": `${index * 0.1}s` } as React.CSSProperties} className="group p-space-lg rounded-xl bg-surface-container-lowest shadow-sm transition-shadow duration-300 hover:shadow-md">
                <Icon name={brew.icon as IconName} className="w-10 h-10 text-primary transition-transform duration-500 group-hover:-rotate-[8deg] group-hover:scale-110" />
                <Text as="h3" scale="title-lg" className="font-display mt-space-md mb-space-xs text-on-surface">{brew.method}</Text>
                <Text as="p" scale="body-sm" className="text-on-surface-variant leading-relaxed">{brew.note}</Text>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="w-full py-space-xl">
        <Container>
          <div data-anim className="rounded-2xl bg-inverse-surface text-primary-fixed p-space-xl lg:p-space-2xl grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-space-xl items-center">
            <Text as="blockquote" scale="title-lg" className="font-display italic m-0">{product.closing}</Text>
            <Button type="button" onClick={jumpToContact} variant="primary" size="lg" className="w-full justify-self-center bg-primary-fixed text-inverse-surface hover:bg-primary-fixed-dim">
              {labels.contactUp}
              <Icon name="arrowForward" className="w-4 h-4 -rotate-90" />
            </Button>
          </div>
        </Container>
      </section>

      {relatedProducts.length > 0 && (
        <section className="w-full bg-surface-container-low py-space-3xl max-[520px]:py-[72px]">
          <Container>
            <div data-anim className="max-w-2xl mb-space-xl">
              <Text as="span" scale="label-sm" className="uppercase tracking-[0.2em] text-primary">{labels.otherEyebrow}</Text>
              <Text as="h2" scale="headline-lg" className="mt-space-xs text-on-surface">{labels.otherTitle}</Text>
            </div>
            <div className="grid grid-cols-1 gap-space-md max-w-[840px]">
              {relatedProducts.map((related, index) => (
                <Link
                  key={related.slug}
                  href={`/${locale}/san-pham/${related.slug}`}
                  aria-label={`${viewDetailLabel}: ${related.name}`}
                  data-anim
                  style={{ "--d": `${index * 0.1}s` } as React.CSSProperties}
                  className="grid grid-cols-[110px_1fr] gap-[18px] items-center p-[14px] rounded-xl bg-[#fffdf8] shadow-sm transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-surface-container-low">
                    {related.images[0] && (
                      <Image src={related.images[0].src} alt="" fill sizes="110px" className="object-cover" priority />
                    )}
                  </div>
                  <div>
                    <Text as="h3" scale="title-lg" className="font-display text-on-surface">{related.name}</Text>
                    <Text as="p" scale="body-sm" className="mt-space-xs text-on-surface-variant">{related.subtitle}</Text>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <div ref={mobileBarRef} className="pdp-mbar lg:hidden fixed left-3 right-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-[35]">
        <button
          type="button"
          onClick={jumpToContact}
          className="flex w-full items-center justify-center gap-space-sm h-[52px] rounded-[9999px] bg-primary text-on-primary font-sans text-label-md uppercase tracking-[0.1em] shadow-[0_12px_28px_-8px_rgba(56,32,24,0.55)]"
        >
          {labels.contactUp}
        </button>
      </div>
    </div>
  );
}
