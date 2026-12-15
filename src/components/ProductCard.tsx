import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import Text from "@/components/ui/Text";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/content/products";
import type { Locale } from "@/lib/i18n";

export default function ProductCard({
  product,
  locale,
  viewDetailLabel,
  horizontalOnTablet = false,
}: {
  product: Product;
  locale: Locale;
  viewDetailLabel: string;
  /**
   * Lays the card on its side (image as a fixed-width side panel) between
   * md and lg — ports sample/web/responsive-home-products.html's tablet fix
   * for the /san-pham grid, where a plain 3-item grid otherwise breaks to an
   * awkward "2 + 1" layout at that width. Only ProductCollection's single-
   * column tablet grid wants this; ProductCarousel stays a 3-up grid at md+
   * and must keep the normal vertical card there.
   */
  horizontalOnTablet?: boolean;
}) {
  const front = product.images[0];

  return (
    <Link
      href={`/${locale}/san-pham/${product.slug}`}
      aria-label={`${viewDetailLabel}: ${product.name}`}
      className="block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
    >
      <Card
        hoverLift
        className={`group flex flex-col h-full ${horizontalOnTablet ? "md:flex-row lg:flex-col" : ""}`}
      >
        <div
          className={`relative w-full aspect-[4/5] bg-surface-container-low overflow-hidden ${
            horizontalOnTablet ? "md:w-[42%] md:aspect-auto md:shrink-0 lg:w-full lg:aspect-[4/5]" : ""
          }`}
        >
          {front && (
            <Image
              src={front.src}
              alt={`${product.name} — ${front.alt}`}
              fill
              // All 3 products share one photo set (see CLAUDE.md), so every
              // card on a given page resolves to the same underlying file.
              // Next's dev-only LCP-vs-lazy bookkeeping keys on that shared
              // URL, so a lazy instance elsewhere on the page clobbers the
              // record for the one that's actually the LCP candidate. With
              // only 3 cards ever rendered on any page, eager-loading all of
              // them is cheap and avoids that false-positive warning.
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
        </div>
        <div
          className={`flex flex-col flex-1 p-space-lg justify-between gap-space-md ${
            horizontalOnTablet ? "md:justify-center lg:justify-between" : ""
          }`}
        >
          <div className="flex flex-col gap-space-xs">
            <div className="flex flex-wrap gap-1.5">
              {product.pills.slice(0, 2).map((pill) => (
                <span
                  key={pill}
                  className="px-space-sm py-1 rounded-[9999px] bg-secondary-container/40 font-sans text-label-sm text-on-secondary-container"
                >
                  {pill}
                </span>
              ))}
            </div>
            <Text as="h3" scale="headline-sm" className="leading-snug">
              {product.name}
            </Text>
            <Text as="p" scale="body-sm" className="font-display italic text-primary">
              {product.subtitle}
            </Text>
          </div>
          <div className="pt-space-md flex items-center justify-end border-t border-outline-variant/20">
            <span className="inline-flex items-center gap-space-xs font-sans text-label-md font-semibold uppercase tracking-[0.1em] text-primary">
              {viewDetailLabel}
              <Icon name="arrowForward" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
