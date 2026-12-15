"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import ProductCard from "@/components/ProductCard";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import SocialIcon from "@/components/ui/SocialIcon";
import Text from "@/components/ui/Text";
import HeroIntro from "@/components/HeroIntro";
import type { Product } from "@/content/products";
import type { Locale } from "@/lib/i18n";

function formatPhone(phone: string) {
  return phone.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3");
}

const copy = {
  vi: {
    eyebrow: "Tuyển chọn • Thổ nhưỡng cà phê Việt Nam",
    title: "Bộ sưu tập cà phê ANH COFFEE",
    titleLine1: "Bộ Sưu Tập",
    titleLine2Before: "",
    titleMark: "Cà Phê Việt",
    titleLine2After: ".",
    intro: "Từ đất đỏ bazan Buôn Ma Thuột đến cao nguyên sương mây Cầu Đất, mỗi dòng cà phê lưu giữ một sắc thái riêng của vùng đất Việt.",
    facts: [
      { value: "2", label: "Vùng trồng" },
      { value: "1.650m", label: "Độ cao tối đa", count: 1650, suffix: "m" },
      { value: "100%", label: "Hái chín thủ công" },
    ],
    count: "sản phẩm được tuyển chọn",
    orderEyebrow: "Cách đặt hàng",
    orderTitlePrefix: "Đặt cà phê ",
    orderTitleEm: "trong 3 bước",
    orderIntro: "Chọn dòng cà phê, quy cách và hình thức bạn muốn, rồi gọi hoặc nhắn Zalo cho chúng tôi.",
    step1Title: "Chọn dòng cà phê",
    step2Title: "Chọn quy cách & hình thức",
    step3Title: "Liên hệ mua ngay",
    zalo: "Nhắn Zalo",
    moreContact: "Thông tin liên hệ khác",
  },
  en: {
    eyebrow: "Curated selection • Vietnamese coffee terroir",
    title: "The ANH COFFEE collection",
    titleLine1: "ANH COFFEE",
    titleLine2Before: "",
    titleMark: "Collection",
    titleLine2After: ".",
    intro: "From Buôn Ma Thuột’s red basalt soil to the misty Cầu Đất highlands, every coffee captures a distinct expression of Vietnam.",
    facts: [
      { value: "2", label: "Growing regions" },
      { value: "1,650m", label: "Peak elevation", count: 1650, suffix: "m" },
      { value: "100%", label: "Hand-picked" },
    ],
    count: "curated coffees",
    orderEyebrow: "How to order",
    orderTitlePrefix: "Order coffee ",
    orderTitleEm: "in 3 steps",
    orderIntro: "Pick your coffee, size, and grind, then call or message us on Zalo.",
    step1Title: "Choose your coffee",
    step2Title: "Choose size & grind",
    step3Title: "Contact to order",
    zalo: "Message Zalo",
    moreContact: "Other contact info",
  },
};

export default function ProductCollection({
  products,
  locale,
  viewDetailLabel,
}: {
  products: Product[];
  locale: Locale;
  viewDetailLabel: string;
}) {
  const labels = copy[locale];

  // Cards fade/stagger in on first paint, mirroring sample/web/product-list-header.html.
  // Each card is rendered with "plp-card-pre" (hidden) already present in its
  // JSX, so the very first paint — SSR or a freshly-mounted card after a
  // filter change — is guaranteed to show the hidden state. This effect only
  // ever *removes* that class, staggered per card; because useEffect always
  // runs after the browser has painted, there is no race to lose (unlike
  // adding the hidden class imperatively here and immediately racing to
  // remove it again, which is what made the very first card's reveal
  // disappear entirely while later ones merely "popped" instead of fading).
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".plp-card"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cards.forEach((card) => card.classList.remove("plp-card-pre"));
      return;
    }

    const timeouts = cards.map((card, i) =>
      setTimeout(() => card.classList.remove("plp-card-pre"), i * 90)
    );
    return () => timeouts.forEach(clearTimeout);
  }, [products]);

  return (
    <div className="flex flex-col w-full">
      <HeroIntro className="plp-intro contents" countLocale={locale === "vi" ? "vi-VN" : "en-US"}>
        <section className="w-full max-w-[1200px] mx-auto px-margin md:px-margin-tablet lg:px-gutter-desktop pt-space-xl pb-space-2xl">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto gap-space-md">
          <div
            data-reveal
            style={{ "--hero-d": "0s" } as React.CSSProperties}
            className="inline-flex items-center gap-space-xs"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <Text as="span" scale="label-sm" className="text-primary uppercase tracking-[0.2em]">{labels.eyebrow}</Text>
          </div>
          <Text as="h1" scale="headline-lg" className="text-on-surface text-balance" aria-label={labels.title}>
            <span className="plp-line" aria-hidden="true">
              <span style={{ "--hero-d": "0.1s" } as React.CSSProperties}>{labels.titleLine1}</span>
            </span>
            <span className="plp-line" aria-hidden="true">
              <span style={{ "--hero-d": "0.22s" } as React.CSSProperties}>
                {labels.titleLine2Before}
                <em className="plp-mark not-italic text-primary italic">{labels.titleMark}</em>
                {labels.titleLine2After}
              </span>
            </span>
          </Text>
          <Text
            as="p"
            scale="body-lg"
            data-reveal
            style={{ "--hero-d": "0.55s" } as React.CSSProperties}
            className="text-on-surface-variant leading-relaxed"
          >
            {labels.intro}
          </Text>
          <div
            data-reveal
            style={{ "--hero-d": "0.7s" } as React.CSSProperties}
            className="grid grid-cols-3 w-fit mx-auto divide-x divide-outline-variant/40 mt-space-sm"
          >
            {labels.facts.map((fact) => (
              <div key={fact.label} className="px-space-sm sm:px-space-lg text-center">
                <Text
                  as="span"
                  scale="headline-sm"
                  className="font-display text-primary leading-none"
                  {...("count" in fact ? { "data-count": fact.count, "data-suffix": fact.suffix } : {})}
                >
                  {fact.value}
                </Text>
                <Text as="span" scale="label-sm" className="block mt-1 text-on-surface-variant uppercase tracking-wider">
                  {fact.label}
                </Text>
              </div>
            ))}
          </div>
        </div>
        </section>

      <section aria-label={labels.title} className="w-full max-w-[1200px] mx-auto px-margin md:px-margin-tablet lg:px-gutter-desktop mb-space-3xl">
        <div
          data-reveal
          style={{ "--hero-d": "0.85s" } as React.CSSProperties}
          className="flex items-center justify-between py-space-md border-y border-outline-variant/30 mb-space-xl"
        >
          <Text as="span" scale="label-md" className="text-outline uppercase tracking-wider whitespace-nowrap"><strong className="text-on-surface">{products.length}</strong> {labels.count}</Text>
        </div>
        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-3 gap-space-xl items-stretch">
          {products.map((product) => (
            <div key={product.slug} className="plp-card plp-card-pre h-full">
              <ProductCard product={product} locale={locale} viewDetailLabel={viewDetailLabel} horizontalOnTablet />
            </div>
          ))}
        </div>
      </section>
      </HeroIntro>

      <section className="order-steps w-full bg-surface-container-low py-space-3xl mb-space-3xl overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-margin md:px-margin-tablet lg:px-gutter-desktop">
          <div className="flex flex-wrap items-end justify-between gap-space-lg mb-space-2xl">
            <div>
              <Text as="span" scale="label-sm" className="text-primary uppercase tracking-[0.2em]">{labels.orderEyebrow}</Text>
              <Text as="h2" scale="headline-lg" className="mt-space-xs text-on-surface">
                {labels.orderTitlePrefix}
                <em className="italic text-primary">{labels.orderTitleEm}</em>
              </Text>
            </div>
            <Text as="p" scale="body-md" className="max-w-sm text-on-surface-variant leading-relaxed">
              {labels.orderIntro}
            </Text>
          </div>

          <ol className="relative grid grid-cols-1 lg:grid-cols-3 gap-space-2xl list-none m-0 p-0">
            <span
              data-anim
              aria-hidden="true"
              className="order-line hidden lg:block absolute top-[34px] left-[34px] right-[34px] h-0 border-t border-dashed border-[#d2b98a]"
            />
            <span
              data-anim
              aria-hidden="true"
              className="order-line-v lg:hidden absolute top-[34px] left-[34px] bottom-16 w-0 border-l border-dashed border-[#d2b98a]"
            />

            <li data-anim style={{ "--d": "0.1s", "--lit": "0.5s" } as React.CSSProperties} className="relative pl-[92px] lg:pl-0">
              <span className="order-num absolute left-0 top-0 lg:static lg:mb-space-lg inline-grid place-items-center w-[68px] h-[68px] rounded-[9999px] bg-surface-container-lowest border border-[#e3cfa3] font-display italic text-[1.7rem] text-primary">
                1
              </span>
              <Text as="h3" scale="title-lg" className="font-display text-on-surface mb-space-lg">{labels.step1Title}</Text>
              <div className="flex flex-wrap gap-space-xs">
                {products.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/${locale}/san-pham/${product.slug}`}
                    className="px-[14px] py-2 rounded-[9999px] border border-outline-variant/40 bg-surface-container-lowest font-display text-body-md text-on-surface transition-colors duration-300 hover:bg-primary hover:border-primary hover:text-on-primary"
                  >
                    {product.name}
                  </Link>
                ))}
              </div>
            </li>

            <li data-anim style={{ "--d": "0.25s", "--lit": "1s" } as React.CSSProperties} className="relative pl-[92px] lg:pl-0">
              <span className="order-num absolute left-0 top-0 lg:static lg:mb-space-lg inline-grid place-items-center w-[68px] h-[68px] rounded-[9999px] bg-surface-container-lowest border border-[#e3cfa3] font-display italic text-[1.7rem] text-primary">
                2
              </span>
              <Text as="h3" scale="title-lg" className="font-display text-on-surface mb-space-lg">{labels.step2Title}</Text>
              <div className="flex flex-wrap gap-space-xs">
                {(products[0]?.sizes ?? []).map((size) => (
                  <span key={size} className="px-[14px] py-2 rounded-[9999px] border border-outline-variant/40 bg-surface-container-lowest font-display text-body-md text-on-surface">
                    {size}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-space-xs mt-space-xs">
                {(products[0]?.forms ?? []).map((form) => (
                  <span key={form} className="px-[14px] py-2 rounded-[9999px] border border-outline-variant/40 bg-surface-container-lowest font-display italic text-body-md text-on-surface">
                    {form}
                  </span>
                ))}
              </div>
            </li>

            <li data-anim style={{ "--d": "0.4s", "--lit": "1.5s" } as React.CSSProperties} className="relative pl-[92px] lg:pl-0">
              <span className="order-num absolute left-0 top-0 lg:static lg:mb-space-lg inline-grid place-items-center w-[68px] h-[68px] rounded-[9999px] bg-surface-container-lowest border border-[#e3cfa3] font-display italic text-[1.7rem] text-primary">
                3
              </span>
              <Text as="h3" scale="title-lg" className="font-display text-on-surface mb-space-lg">{labels.step3Title}</Text>
              <div className="grid gap-space-sm">
                <Button href={`tel:${products[0]?.phone}`} variant="primary" size="lg" className="order-call-ring">
                  <Icon name="phone" className="w-[18px] h-[18px]" />
                  {formatPhone(products[0]?.phone ?? "")}
                </Button>
                <Button
                  href={`https://zalo.me/${products[0]?.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="lg"
                  className="bg-surface-container-lowest"
                >
                  <SocialIcon name="zalo" className="w-[18px] h-[18px]" />
                  {labels.zalo}
                </Button>
              </div>
              <Link href={`/${locale}/lien-he`} className="group inline-flex items-center gap-space-xs mt-space-sm font-sans text-label-sm uppercase tracking-[0.12em] text-primary">
                {labels.moreContact}
                <Icon name="arrowForward" className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
}
