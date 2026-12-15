import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { getDict } from "@/content/dictionary";
import { getProduct, getProducts, productsSource } from "@/content/products";
import { isLocale, locales } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.flatMap((locale) => productsSource.map((product) => ({ locale, slug: product.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const product = getProduct(slug, locale);
  if (!product) return {};

  return {
    title: `${product.name} | ANH COFFEE`,
    description: product.subtitle,
    openGraph: {
      title: product.name,
      description: product.subtitle,
      images: product.images[0] ? [product.images[0].src] : [],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) notFound();
  const product = getProduct(slug, localeParam);
  if (!product) notFound();

  const relatedProducts = getProducts(localeParam).filter((item) => item.slug !== product.slug).slice(0, 3);
  const dict = getDict(localeParam);

  return <ProductDetail product={product} relatedProducts={relatedProducts} locale={localeParam} viewDetailLabel={dict.products.viewDetail} />;
}
