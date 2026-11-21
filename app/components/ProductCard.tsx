import Link from "next/link"
import { ArrowRight, Check, ChevronDown, Phone } from "lucide-react"
import ProductImageGallery from "./ProductImageGallery"
import {
  SPEC_LABELS,
  formatDeliveryPickup,
  formatPrice,
  productContactHref,
  productHref,
  type Product,
  type ProductSpecifications,
} from "@/lib/products"
import { SITE_CONTACT } from "@/lib/site"

// Size and capacity are shown on the card; everything else is in the expandable details.
const KEY_SPECS: (keyof ProductSpecifications)[] = ["bedSize", "maxWeight", "dimensions", "weightCapacity"]

function ProductBadge({ product }: { product: Product }) {
  const base = "inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ring-1 ring-inset"
  if (product.isBundle) return <span className={`${base} bg-brand-50 text-brand-800 ring-brand-200`}>Complete bundle</span>
  if (product.bundleAddon)
    return <span className={`${base} bg-amber-50 text-amber-900 ring-amber-200`}>Bundle add-on</span>
  if (product.bundleId)
    return <span className={`${base} bg-emerald-50 text-emerald-900 ring-emerald-200`}>Included in care bundles</span>
  return null
}

function ProductPrice({ product }: { product: Product }) {
  const amount = <span className="font-display text-2xl font-semibold text-navy-900">{formatPrice(product.price)}</span>
  const deliveryPickup = formatDeliveryPickup(product)

  return (
    <div>
      {product.bundleAddon ? (
        <p>
          {amount} <span className="text-ink-muted">additional/month</span>
        </p>
      ) : product.bundleId ? (
        <p>
          {amount}
          <span className="text-ink-muted">/month individually</span>
        </p>
      ) : (
        <p>
          {amount}
          <span className="text-ink-muted">/month</span>
        </p>
      )}
      {deliveryPickup && <p className="mt-0.5 text-sm font-semibold text-ink-muted">{deliveryPickup}</p>}
    </div>
  )
}

interface ProductCardProps {
  product: Product
  /** Shows a "See the bundles" link for items included in the care bundles. */
  onShowBundles?: () => void
}

export default function ProductCard({ product, onShowBundles }: ProductCardProps) {
  const specs = Object.entries(product.specifications) as [keyof ProductSpecifications, string][]
  const keySpecs = KEY_SPECS.filter((key) => product.specifications[key]).slice(0, 2)
  const detailUrl = productHref(product)

  return (
    <article id={product.id} className="surface flex scroll-mt-20 flex-col overflow-hidden">
      <ProductImageGallery images={product.images} productName={product.name} productHref={detailUrl} />

      <div className="flex flex-1 flex-col border-t border-sand-200 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <ProductBadge product={product} />
          {product.bundleId && onShowBundles && (
            <button type="button" onClick={onShowBundles} className="text-link text-sm">
              See the bundles
            </button>
          )}
        </div>

        <h3 className="mt-3 text-xl font-semibold sm:text-[1.375rem]">
          <Link href={detailUrl} className="hover:text-brand-700 hover:underline">
            {product.name}
          </Link>
        </h3>
        <div className="mt-1">
          <ProductPrice product={product} />
        </div>

        <p className="mt-3 text-ink-muted">{product.description}</p>

        {keySpecs.length > 0 && (
          <dl className="mt-5 grid grid-cols-2 gap-3">
            {keySpecs.map((key) => (
              <div key={key} className="rounded-xl bg-sand-100 px-4 py-3">
                <dt className="text-xs font-semibold tracking-wide text-ink-muted uppercase">{SPEC_LABELS[key]}</dt>
                <dd className="mt-0.5 font-display font-semibold text-navy-900">{product.specifications[key]}</dd>
              </div>
            ))}
          </dl>
        )}

        <ul className="mt-5 space-y-2">
          {product.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <details className="group mt-5 rounded-xl border border-sand-200">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 font-display text-[0.95rem] font-semibold text-navy-900 hover:bg-sand-50 [&::-webkit-details-marker]:hidden">
            All features &amp; specifications
            <ChevronDown aria-hidden className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <div className="space-y-5 border-t border-sand-200 px-4 py-4 text-[0.95rem]">
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-ink-muted uppercase">Specifications</h4>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
                {specs.map(([key, value]) => (
                  <div key={key} className="contents">
                    <dt className="text-ink-muted">{SPEC_LABELS[key]}</dt>
                    <dd className="font-semibold text-navy-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-ink-muted uppercase">Features</h4>
              <ul className="mt-2 space-y-1.5">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </details>

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <Link href={detailUrl} className="btn btn-primary flex-1">
            View product
            <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
          <Link href={productContactHref(product)} className="btn btn-secondary">
            Quote
          </Link>
          <a href={SITE_CONTACT.phoneHref} className="btn btn-secondary" aria-label={`Call about the ${product.name}`}>
            <Phone aria-hidden className="h-4 w-4" />
            Call
          </a>
        </div>
      </div>
    </article>
  )
}
