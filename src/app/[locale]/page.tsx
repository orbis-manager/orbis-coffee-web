import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Icon, { type IconName } from "@/components/ui/Icon";
import Text from "@/components/ui/Text";
import HeroIntro from "@/components/HeroIntro";
import HeroTitle from "@/components/HeroTitle";
import ProductCarousel from "@/components/ProductCarousel";
import ScrollToSectionButton from "@/components/ScrollToSectionButton";
import { getDict } from "@/content/dictionary";
import { getProducts } from "@/content/products";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

const processIcons: Record<string, IconName> = {
  pan_tool_alt: "handPick",
  wb_sunny: "sun",
  local_fire_department: "flame",
  lock: "lock",
};

function parseStatCount(value: string): { count: number; suffix: string } | null {
  const match = value.match(/^([\d,]+)(.*)$/);
  if (!match) return null;
  const count = Number(match[1].replace(/,/g, ""));
  return Number.isNaN(count) ? null : { count, suffix: match[2] };
}

// Ports sample/web/responsive-home-products.html's eyebrow .full/.short
// toggle: on narrow phones the badge's "Cà Phê Đặc Sản Việt Nam — Buôn Ma
// Thuột & Đà Lạt" wraps to 2 lines, so it shortens to just the place names
// after the em dash. Derived from the existing dictionary string (no new
// translation key) — falls back to the full text if there's no dash.
function shortenEyebrow(eyebrow: string): string {
  const parts = eyebrow.split(" — ");
  return parts.length > 1 ? parts[parts.length - 1] : eyebrow;
}

// Purely presentational: italicizes the standout word/phrase in the "Our
// Story" feature titles, matching sample/web/story-badges-options.html's
// option A (<em>). Falls back to plain text if neither keyword is present
// (e.g. an English title that doesn't contain either phrase).
const FEATURE_EMPHASIS = ["100%", "thủ công"];
function renderFeatureTitle(title: string) {
  const match = FEATURE_EMPHASIS.find((word) => title.includes(word));
  if (!match) return title;
  const index = title.indexOf(match);
  return (
    <>
      {title.slice(0, index)}
      <em className="italic text-primary">{match}</em>
      {title.slice(index + match.length)}
    </>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale: Locale = localeParam;
  const dict = getDict(locale);
  const products = getProducts(locale);

  return (
    <div className="flex flex-col w-full">
      {/* HERO */}
      <section className="relative w-full max-w-[1200px] mx-auto px-margin md:px-margin-tablet lg:px-gutter-desktop pt-space-xl pb-space-3xl overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary-fixed-dim/20 blur-3xl pointer-events-none" />
        <HeroIntro className="hero-intro grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-center">
          <div className="lg:col-span-7 flex flex-col items-start z-10">
            <div
              data-reveal
              style={{ "--hero-d": "0s" } as React.CSSProperties}
              className="inline-flex items-center gap-space-xs px-space-sm py-1 bg-surface-container rounded mb-space-md shadow-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              <Text as="span" scale="label-sm" className="text-primary font-semibold">
                <span className="sm:hidden">{shortenEyebrow(dict.hero.eyebrow)}</span>
                <span className="hidden sm:inline">{dict.hero.eyebrow}</span>
              </Text>
            </div>
            <HeroTitle
              title={dict.hero.title}
              lead1={dict.hero.titleLead1}
              brush={dict.hero.titleBrush}
              suffix={dict.hero.titleLine1Suffix}
              line2={dict.hero.titleLine2}
              className="font-display text-display-lg-mobile lg:text-display-lg relative isolate text-on-surface leading-[1.08] mb-space-md tracking-tight"
            />
            <Text
              as="p"
              scale="body-lg"
              data-reveal
              style={{ "--hero-d": "0.65s" } as React.CSSProperties}
              className="text-on-surface-variant max-w-xl mb-space-xl"
            >
              {dict.hero.description}
            </Text>
            <div
              data-reveal
              style={{ "--hero-d": "0.8s" } as React.CSSProperties}
              className="flex flex-wrap items-center gap-space-md mb-space-2xl"
            >
              <Button href={`/${locale}/san-pham`} variant="primary" size="lg">
                {dict.hero.ctaPrimary}
              </Button>
              <ScrollToSectionButton targetId="our-story" variant="text" size="lg">
                <span>{dict.hero.ctaSecondary}</span>
                <Icon name="arrowForward" className="w-4 h-4" />
              </ScrollToSectionButton>
            </div>
            <div
              data-reveal
              style={{ "--hero-d": "0.95s" } as React.CSSProperties}
              className="w-full pt-space-md bg-surface-container-low/70 rounded-lg p-space-md shadow-sm"
            >
              <div className="grid grid-cols-3 gap-space-sm divide-x divide-outline-variant/40">
                {dict.hero.stats.map((stat) => {
                  const parsed = parseStatCount(stat.value);
                  return (
                    <div key={stat.label} className="flex flex-col px-space-xs first:pl-0 pl-space-md">
                      <span
                        className="font-display text-headline-sm text-primary leading-none mb-1"
                        {...(parsed ? { "data-count": parsed.count, "data-suffix": parsed.suffix } : {})}
                      >
                        {stat.value}
                      </span>
                      <Text as="span" scale="label-sm" className="text-on-surface-variant">
                        {stat.label}
                      </Text>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div
            data-reveal
            style={{ "--hero-d": "0.2s" } as React.CSSProperties}
            className="lg:col-span-5 relative flex justify-center mt-space-lg lg:mt-0"
          >
            <div className="relative w-full lg:max-w-[440px]">
              <div className="group relative aspect-[3/2] lg:aspect-[4/5] rounded-xl overflow-hidden shadow-[0_20px_48px_-12px_rgba(89,64,29,0.15)] bg-surface-container">
                <div className="hero-settle absolute inset-0">
                  <Image
                    src="/images/products/anh-coffee-trio-1600x2000.webp"
                    alt="ANH COFFEE — A product of ORBIS"
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </HeroIntro>
      </section>

      {/* OUR STORY */}
      <section className="w-full bg-surface-container-low py-space-3xl shadow-[0_4px_24px_-4px_rgba(89,64,29,0.03)]" id="our-story">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-center">
            <div data-anim className="lg:col-span-5 relative">
              <div className="group relative rounded-xl overflow-hidden shadow-[0_12px_36px_-6px_rgba(89,64,29,0.12)] bg-surface-container aspect-[4/5] w-full">
                <Image
                  src="/images/terroir-farmer-1122x1402.jpg"
                  alt={dict.story.terroirText}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            <div data-anim style={{ "--d": "0.15s" } as React.CSSProperties} className="lg:col-span-7 flex flex-col items-start lg:pl-space-xl mt-space-xl lg:mt-0">
              <div className="inline-flex items-center gap-2 mb-space-xs">
                <Icon name="terroir" className="w-4 h-4 text-primary" />
                <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.06em] text-primary">
                  {dict.story.eyebrow}
                </span>
              </div>
              <Text as="h2" scale="headline-lg" className="text-on-surface mb-space-lg leading-tight">
                {dict.story.title}
              </Text>
              <div className="space-y-space-md font-sans text-body-md text-on-surface-variant leading-relaxed">
                {dict.story.paragraphs.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-space-lg sm:gap-y-0 w-full mt-space-xl">
                {dict.story.features.map((feature, index) => (
                  <div
                    key={feature.title}
                    className={`relative pt-space-lg pr-space-lg pb-1 ${index > 0 ? "sm:pl-space-lg sm:border-l sm:border-outline-variant/40" : ""}`}
                  >
                    <span className="absolute top-0 inset-x-0 h-px bg-outline-variant/40" aria-hidden="true" />
                    <span
                      className={`absolute -top-px left-0 h-[3px] w-11 bg-primary-container ${index > 0 ? "sm:left-space-lg" : ""}`}
                      aria-hidden="true"
                    />
                    <Text as="h3" scale="headline-sm" className="font-display text-on-surface">
                      {renderFeatureTitle(feature.title)}
                    </Text>
                    <Text as="p" scale="body-sm" className="mt-space-sm text-on-surface-variant">
                      {feature.description}
                    </Text>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="w-full max-w-[1200px] mx-auto px-margin md:px-margin-tablet lg:px-gutter-desktop py-space-3xl" id="products">
        <div data-anim className="flex flex-col items-center text-center max-w-2xl mx-auto mb-space-2xl">
          <Text as="span" scale="label-sm" className="text-primary font-bold mb-space-xs">
            {dict.products.eyebrow}
          </Text>
          <Text as="h2" scale="headline-lg" className="text-on-surface mb-space-xs">
            {dict.products.title}
          </Text>
          <Text as="p" scale="body-md" className="text-on-surface-variant">
            {dict.products.description}
          </Text>
        </div>

        <div data-anim style={{ "--d": "0.1s" } as React.CSSProperties}>
          <ProductCarousel
            products={products}
            locale={locale}
            viewDetailLabel={dict.products.viewDetail}
          />
        </div>

        <div data-anim style={{ "--d": "0.2s" } as React.CSSProperties} className="flex justify-center mt-space-2xl">
          <Button href={`/${locale}/san-pham`} variant="ghost" size="lg">
            <span>{dict.products.viewAll}</span>
            <Icon name="east" className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* OUR PROCESS */}
      <section className="w-full bg-surface-container py-space-3xl">
        <Container>
          <div data-anim className="flex flex-col items-center text-center max-w-2xl mx-auto mb-space-2xl">
            <Text as="span" scale="label-sm" className="text-primary font-bold mb-space-xs">
              {dict.process.eyebrow}
            </Text>
            <Text as="h2" scale="headline-lg" className="text-on-surface mb-space-xs">
              {dict.process.title}
            </Text>
            <Text as="p" scale="body-md" className="text-on-surface-variant">
              {dict.process.description}
            </Text>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-desktop">
            {dict.process.steps.map((step, i) => (
              <div
                key={step.title}
                data-anim
                style={{ "--d": `${i * 0.12}s` } as React.CSSProperties}
                className="flex flex-col justify-between h-full bg-surface rounded-xl p-space-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col">
                  <div className="flex items-center justify-between mb-space-md">
                    <Text
                      as="span"
                      scale="headline-md"
                      className={i === 2 ? "text-primary font-bold" : "text-primary/40 font-bold"}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </Text>
                    <Icon name={processIcons[step.icon]} className="w-6 h-6 text-primary" />
                  </div>
                  <Text as="h3" scale="title-lg" className="font-display text-on-surface mb-space-xs">
                    {step.title}
                  </Text>
                  <Text as="p" scale="body-sm" className="text-on-surface-variant">
                    {step.description}
                  </Text>
                </div>
                <div className="mt-space-lg pt-space-md border-t border-outline-variant/20 flex items-center gap-space-xs text-secondary">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <Text as="span" scale="label-sm" className="uppercase tracking-wider">
                    {step.tag}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FINAL CTA */}
      <section className="w-full py-space-3xl px-margin md:px-margin-tablet lg:px-gutter-desktop">
        <div data-anim className="max-w-[1200px] mx-auto rounded-xl bg-gradient-to-r from-secondary-container/60 via-surface-container to-secondary-container/40 p-space-2xl md:p-space-3xl shadow-[0_8px_32px_-8px_rgba(89,64,29,0.08)] relative overflow-hidden">
          <div className="max-w-2xl relative z-10">
            <Text as="span" scale="label-sm" className="text-primary font-bold mb-space-xs block">
              {dict.cta.eyebrow}
            </Text>
            <Text as="h2" scale="headline-lg" className="text-on-surface mb-space-md">
              {dict.cta.title}
            </Text>
            <Text as="p" scale="body-lg" className="text-on-surface-variant mb-space-xl">
              {dict.cta.description}
            </Text>
            <div className="flex flex-wrap items-center gap-space-md">
              <Button href={`/${locale}/san-pham`} variant="primary" size="lg">
                {dict.cta.ctaPrimary}
              </Button>
              <Button href={`/${locale}/lien-he`} variant="outline" size="lg">
                {dict.cta.ctaSecondary}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
