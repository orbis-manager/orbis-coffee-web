import arabicaCauDat from "./data/products/arabica-cau-dat.json";
import robustaVietNam from "./data/products/robusta-viet-nam.json";
import caPheCuli from "./data/products/ca-phe-culi.json";
import type { Locale } from "@/lib/i18n";

export type BrewIcon = "phin" | "iced" | "espresso" | "moka" | "pour" | "cold";

type Localized<T> = { vi: T; en: T };

/**
 * Bilingual source shape — matches the per-product JSON files. Every
 * client-facing string field carries both a `vi` and `en` value (sourced
 * verbatim from the client's Word docs for `vi`, translated by the client
 * for `en`). Use `localizeProduct`/`getProducts`/`getProduct` to resolve a
 * flat, locale-specific `Product` for rendering.
 */
export type ProductSource = {
  slug: "arabica-cau-dat" | "robusta-viet-nam" | "ca-phe-culi";
  name: Localized<string>;
  subtitle: Localized<string>;
  tagline?: Localized<string>;
  pills: Localized<string>[];
  intro: Localized<string>[];
  fact: { value: string; text: Localized<string> };
  flavor: { label: Localized<string>; text: Localized<string> }[];
  explain?: { title: Localized<string>; text: Localized<string>[] };
  why: { title: Localized<string>; text: Localized<string>[]; items: Localized<string>[] };
  brews: { icon: BrewIcon; method: Localized<string>; note: Localized<string> }[];
  specs: { label: Localized<string>; value: Localized<string> }[];
  sizes: string[];
  forms: string[];
  closing: Localized<string>;
  phone: string;
  images: { src: string; alt: Localized<string> }[];
};

export type Product = {
  slug: ProductSource["slug"];
  name: string;
  subtitle: string;
  tagline?: string;
  pills: string[];
  intro: string[];
  fact: { value: string; text: string };
  flavor: { label: string; text: string }[];
  explain?: { title: string; text: string[] };
  why: { title: string; text: string[]; items: string[] };
  brews: { icon: BrewIcon; method: string; note: string }[];
  specs: { label: string; value: string }[];
  sizes: string[];
  forms: string[];
  closing: string;
  phone: string;
  images: { src: string; alt: string }[];
};

function t<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

export function localizeProduct(product: ProductSource, locale: Locale): Product {
  return {
    slug: product.slug,
    name: t(product.name, locale),
    subtitle: t(product.subtitle, locale),
    tagline: product.tagline ? t(product.tagline, locale) : undefined,
    pills: product.pills.map((pill) => t(pill, locale)),
    intro: product.intro.map((line) => t(line, locale)),
    fact: { value: product.fact.value, text: t(product.fact.text, locale) },
    flavor: product.flavor.map((item) => ({ label: t(item.label, locale), text: t(item.text, locale) })),
    explain: product.explain
      ? { title: t(product.explain.title, locale), text: product.explain.text.map((line) => t(line, locale)) }
      : undefined,
    why: {
      title: t(product.why.title, locale),
      text: product.why.text.map((line) => t(line, locale)),
      items: product.why.items.map((line) => t(line, locale)),
    },
    brews: product.brews.map((brew) => ({ icon: brew.icon, method: t(brew.method, locale), note: t(brew.note, locale) })),
    specs: product.specs.map((spec) => ({ label: t(spec.label, locale), value: t(spec.value, locale) })),
    sizes: product.sizes,
    forms: product.forms,
    closing: t(product.closing, locale),
    phone: product.phone,
    images: product.images.map((image) => ({ src: image.src, alt: t(image.alt, locale) })),
  };
}

export const productsSource = [arabicaCauDat, robustaVietNam, caPheCuli] as ProductSource[];

export function getProducts(locale: Locale): Product[] {
  return productsSource.map((product) => localizeProduct(product, locale));
}

export function getProduct(slug: string, locale: Locale): Product | undefined {
  const source = productsSource.find((product) => product.slug === slug);
  return source ? localizeProduct(source, locale) : undefined;
}

/**
 * Flat, locale-independent product list for the `/admin` mock UI, which has
 * no locale prefix (see CLAUDE.md). Defaults to `vi`.
 */
export const products: Product[] = getProducts("vi");
