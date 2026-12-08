import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Check, ChevronRight, Phone, ShieldCheck, Sparkles, Star, Truck } from "lucide-react"
import ProductImageGallery from "@/app/components/ProductImageGallery"
import ContactBand from "@/app/components/ContactBand"
import MyDailyKitJsonLd from "@/app/components/MyDailyKitJsonLd"
import {
  SPEC_LABELS,
  formatDeliveryPickup,
  formatPrice,
  getProductBySlug,
  productContactHref,
  productHref,
  visibleProducts,
  type ProductSpecifications,
} from "@/lib/products"
import { SITE, SITE_CONTACT } from "@/lib/site"
import { resolvePageMetadata } from "@/lib/seo"
import { resolveLogoUrl, resolveSeo } from "@/lib/mydailykit"
import { CUSTOMER_REVIEWS } from "@/lib/reviews"
import { buildProductSchema } from "@/lib/structured-data"

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return visibleProducts.map((product) => ({
    slug: product.id,
  }))
}

function buildProductContext(product: NonNullable<ReturnType<typeof getProductBySlug>>) {
  return {
    name: product.name,
    slug: product.id,
    category: product.categoryName,
    price: formatPrice(product.price),
    priceNumber: product.price,
    deliveryFee: typeof product.deliveryFee === "number" ? formatPrice(product.deliveryFee) : undefined,
    pickupFee: typeof product.pickupFee === "number" ? formatPrice(product.pickupFee) : undefined,
    description: product.description,
    bedSize: product.specifications.bedSize,
    maxWeight: product.specifications.maxWeight,
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    }
  }

  const feeSummary = formatDeliveryPickup(product)
  const priceLine = feeSummary
    ? `${formatPrice(product.price)}/mo (${feeSummary})`
    : `${formatPrice(product.price)}/mo`
  const fallbackDescription = `Rent the ${product.name} for ${priceLine} in Southern California. Sanitized home medical equipment with local support.`

  return resolvePageMetadata({
    title: `${product.name} Rental in Southern California`,
    description: fallbackDescription,
    path: productHref(product),
    image: product.images[0]?.src ?? "/hero-image.png",
    keywords: [
      `${product.name.toLowerCase()} rental`,
      `${product.name.toLowerCase()} southern california`,
      ...product.keywords,
    ],
    context: buildProductContext(product),
  })
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const path = productHref(product)
  const seo = await resolveSeo(path, {
    locale: "en",
    context: buildProductContext(product),
  })

  const specs = Object.entries(product.specifications) as [keyof ProductSpecifications, string][]
  const deliveryPickupText = formatDeliveryPickup(product)
  const relatedProducts = visibleProducts.filter((item) => item.id !== product.id)

  const productUrl = `${SITE.url}${path}`
  const productImageUrls = product.images.map((img) => `${SITE.url}${img.src}`)
  const productSchema = buildProductSchema(product, resolveLogoUrl(seo))

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Equipment", item: `${SITE.url}/products` },
      { "@type": "ListItem", position: 3, name: product.name, item: productUrl },
    ],
  }

  const hasRemoteJsonLd = Boolean(seo?.structuredData && seo.structuredData.length > 0)

  return (
    <>
      {hasRemoteJsonLd ? (
        <MyDailyKitJsonLd structuredData={seo?.structuredData} productImages={productImageUrls} />
      ) : (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([productSchema, breadcrumbSchema]),
          }}
        />
      )}

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="border-b border-sand-200 bg-sand-50">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-3.5 text-sm">
          <ol className="flex flex-wrap items-center gap-1.5 text-ink-muted">
            <li>
              <Link href="/" className="hover:text-navy-900 hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-4 w-4" />
            </li>
            <li>
              <Link href="/products" className="hover:text-navy-900 hover:underline">
                Equipment
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-4 w-4" />
            </li>
            <li aria-current="page" className="font-semibold text-navy-900">
              {product.name}
            </li>
          </ol>

          <Link href="/products" className="text-link inline-flex items-center gap-1.5 text-sm">
            <ArrowLeft aria-hidden className="h-4 w-4" />
            All equipment
          </Link>
        </div>
      </nav>

      {/* Main Product Section */}
      <section className="py-10 md:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-14">
          <div className="surface overflow-hidden">
            <ProductImageGallery
              images={product.images}
              productName={product.name}
              productHref="/products"
              productLinkLabel="All products"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="eyebrow">{product.categoryName}</p>
              {product.isBundle && (
                <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 ring-1 ring-inset ring-brand-200">
                  Complete bundle
                </span>
              )}
              {product.bundleId && (
                <Link
                  href={productHref({ id: product.bundleId })}
                  className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900 ring-1 ring-inset ring-emerald-200 hover:bg-emerald-100"
                >
                  Included in care bundles
                </Link>
              )}
            </div>

            <h1 className="mt-3 text-3xl font-semibold sm:text-4xl md:text-[2.65rem] md:leading-[1.15]">
              {product.name}
            </h1>

            <div className="mt-5 rounded-2xl border border-sand-200 bg-sand-50 p-5">
              <p className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
                  {formatPrice(product.price)}
                </span>
                <span className="text-lg text-ink-muted">
                  {product.bundleId ? "/month individually" : "/month rent"}
                </span>
              </p>
              {deliveryPickupText && (
                <p className="mt-2 flex items-center gap-2 text-[0.95rem] font-semibold text-navy-900">
                  <Truck aria-hidden className="h-4 w-4 text-brand-600" />
                  {deliveryPickupText}
                </p>
              )}
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-muted">
                <li className="flex items-center gap-1.5">
                  <Sparkles aria-hidden className="h-4 w-4 text-brand-600" />
                  Sanitized before each rental
                </li>
                <li className="flex items-center gap-1.5">
                  <ShieldCheck aria-hidden className="h-4 w-4 text-brand-600" />
                  24/7 local support
                </li>
              </ul>
            </div>

            <p className="mt-6 text-lg leading-relaxed text-ink-muted">{product.description}</p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href={productContactHref(product)} className="btn btn-primary btn-lg flex-1">
                Request a quote
                <ArrowRight aria-hidden className="h-5 w-5" />
              </Link>
              <a href={SITE_CONTACT.phoneHref} className="btn btn-secondary btn-lg">
                <Phone aria-hidden className="h-5 w-5" />
                Call {SITE_CONTACT.phoneDisplay}
              </a>
            </div>

            {specs.length > 0 && (
              <div className="mt-8">
                <h2 className="text-sm font-semibold tracking-wider text-ink-muted uppercase">Specifications</h2>
                <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                  {specs.map(([key, value]) => (
                    <div key={key} className="rounded-xl bg-sand-100 px-4 py-3">
                      <dt className="text-xs font-semibold tracking-wide text-ink-muted uppercase">
                        {SPEC_LABELS[key]}
                      </dt>
                      <dd className="mt-0.5 font-display font-semibold text-navy-900">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className="mt-8">
              <h2 className="text-sm font-semibold tracking-wider text-ink-muted uppercase">What&apos;s included</h2>
              <ul className="mt-3 space-y-2.5">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[1.02rem]">
                    <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section aria-labelledby="product-reviews-title" className="border-t border-sand-200 bg-white py-14 md:py-20">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Customer reviews</p>
              <h2 id="product-reviews-title" className="mt-2 text-2xl font-semibold md:text-3xl">
                Trusted by Southern California families
              </h2>
            </div>
            <div className="flex items-center gap-2.5 rounded-full border border-sand-200 bg-sand-50 px-4 py-2 text-sm font-semibold text-navy-900">
              <div role="img" aria-label="Rated 5 out of 5" className="flex gap-0.5">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} aria-hidden className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span>5.0 / 5 · Based on {CUSTOMER_REVIEWS.length} Southern California customer reviews</span>
            </div>
          </div>

          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {CUSTOMER_REVIEWS.map((review) => (
              <li key={review.name}>
                <figure className="surface flex h-full flex-col p-6">
                  <div role="img" aria-label={`Rated ${review.rating} out of 5`} className="flex gap-1">
                    {Array.from({ length: review.rating }, (_, i) => (
                      <Star key={i} aria-hidden className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <blockquote className="mt-3 flex-1 leading-relaxed text-ink">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 border-t border-sand-200 pt-3.5">
                    <span className="block font-display font-semibold text-navy-900">{review.name}</span>
                    <span className="block text-sm text-ink-muted">{review.location}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related Equipment */}
      {relatedProducts.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-sand-200 bg-sand-50 py-14 md:py-20">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Explore more</p>
                <h2 id="related-title" className="mt-2 text-2xl font-semibold md:text-3xl">
                  Other medical equipment rentals
                </h2>
              </div>
              <Link href="/products" className="btn btn-secondary btn-sm">
                View all equipment
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedProducts.map((item) => {
                const fees = formatDeliveryPickup(item)
                return (
                  <article key={item.id} className="surface flex flex-col overflow-hidden">
                    <ProductImageGallery
                      images={item.images}
                      productName={item.name}
                      productHref={productHref(item)}
                      showThumbnails={false}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="flex flex-1 flex-col border-t border-sand-200 p-5">
                      <p className="text-xs font-semibold tracking-wide text-ink-muted uppercase">
                        {item.categoryName}
                      </p>
                      <h3 className="mt-1.5 text-lg font-semibold">
                        <Link href={productHref(item)} className="hover:text-brand-700 hover:underline">
                          {item.name}
                        </Link>
                      </h3>
                      <p className="mt-1">
                        <span className="font-display text-xl font-semibold text-navy-900">
                          {formatPrice(item.price)}
                        </span>
                        <span className="text-sm text-ink-muted">/month</span>
                      </p>
                      {fees && <p className="mt-1 text-xs font-semibold text-ink-muted">{fees}</p>}
                      <div className="mt-auto pt-4">
                        <Link href={productHref(item)} className="text-link inline-flex items-center gap-1 text-sm">
                          View product page
                          <ArrowRight aria-hidden className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      )}

      <ContactBand
        title={`Questions about the ${product.name}?`}
        description="Call or message our Southern California team for same-day or next-day delivery availability and help choosing the right setup."
      />
    </>
  )
}
