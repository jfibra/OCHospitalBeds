"use client"

import { useMemo, useState } from "react"
import { Search, ShieldCheck, Sparkles, Truck, X } from "lucide-react"
import ProductCard from "../components/ProductCard"
import ContactBand from "../components/ContactBand"
import { bundles, formatDeliveryPickup, formatPrice, visibleCategories, type ProductCategory } from "@/lib/products"

const FILTERS = [
  { value: "all", label: "All equipment" },
  { value: "hospital-bed-bundles", label: "Care bundles" },
  { value: "mattresses", label: "Mattresses" },
  { value: "accessories", label: "Accessories" },
] as const

type FilterValue = (typeof FILTERS)[number]["value"]

const CATEGORY_INTROS: Record<string, string> = {
  "hospital-bed-bundles": "Best value — everything you need in one package.",
}

function itemCount(categories: ProductCategory[]) {
  return categories.reduce((total, category) => total + category.items.length, 0)
}

function matchesQuery(category: ProductCategory, query: string): ProductCategory {
  return {
    ...category,
    items: category.items.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.keywords.some((keyword) => keyword.toLowerCase().includes(query)) ||
        item.features.some((feature) => feature.toLowerCase().includes(query)),
    ),
  }
}

/** Side-by-side comparison built from the bundles' own feature lists. */
function BundleComparison() {
  const [comfio, professional] = bundles
  const rows: { label: string; values: [string, string] }[] = [
    { label: "Monthly rent", values: [`${formatPrice(comfio.price)}/month`, `${formatPrice(professional.price)}/month`] },
    {
      label: "Delivery & pickup",
      values: [formatDeliveryPickup(comfio), formatDeliveryPickup(professional)],
    },
    { label: "Bed", values: [comfio.features[0], professional.features[0]] },
    {
      label: "Bed size",
      values: [comfio.specifications.bedSize ?? "", professional.specifications.bedSize ?? ""],
    },
    {
      label: "Max weight",
      values: [comfio.specifications.maxWeight ?? "", professional.specifications.maxWeight ?? ""],
    },
    { label: "Mattress", values: [comfio.features[1], professional.features[1]] },
    { label: "Overbed table", values: [comfio.features[2], professional.features[2]] },
    { label: "Highlights", values: [`${comfio.features[3]}; ${comfio.features[4]}`, `${professional.features[3]}; ${professional.features[4]}`] },
    { label: "Service", values: [comfio.features[5], professional.features[5]] },
  ]

  return (
    <div className="surface mt-8 overflow-hidden">
      <div className="border-b border-sand-200 px-5 py-4 sm:px-6">
        <h3 className="text-lg font-semibold">Compare the bundles</h3>
      </div>
      {/* Phones: one block per feature, bundles side by side */}
      <dl className="divide-y divide-sand-200 sm:hidden">
        {rows.map((row) => (
          <div key={row.label} className="px-5 py-4">
            <dt className="text-xs font-semibold tracking-wide text-ink-muted uppercase">{row.label}</dt>
            <dd className="mt-2 grid grid-cols-2 gap-4 text-[0.95rem]">
              {row.values.map((value, i) => (
                <div key={i}>
                  <span className="block font-display text-xs font-semibold text-navy-900">
                    {[comfio, professional][i].name.split(" ")[0]}
                  </span>
                  {value}
                </div>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full text-left text-[0.95rem]">
          <thead className="bg-sand-50">
            <tr>
              <th scope="col" className="w-[28%] px-5 py-3 font-display text-sm font-semibold text-ink-muted sm:px-6">
                <span className="sr-only">Feature</span>
              </th>
              <th scope="col" className="px-4 py-3 font-display font-semibold text-navy-900">
                {comfio.name}
              </th>
              <th scope="col" className="px-4 py-3 font-display font-semibold text-navy-900">
                {professional.name}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-sand-200 align-top">
                <th scope="row" className="px-5 py-3 font-semibold text-ink-muted sm:px-6">
                  {row.label}
                </th>
                {row.values.map((value, i) => (
                  <td key={i} className="px-4 py-3 text-ink">
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function ProductsClientPage() {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const query = searchQuery.trim().toLowerCase()

  const filteredCategories = useMemo(() => {
    let filtered = visibleCategories
    if (selectedCategory !== "all") {
      filtered = filtered.filter((category) => category.id === selectedCategory)
    }
    if (query) {
      filtered = filtered.map((category) => matchesQuery(category, query)).filter((c) => c.items.length > 0)
    }
    return filtered
  }, [selectedCategory, query])

  const countFor = (value: FilterValue) =>
    itemCount(value === "all" ? visibleCategories : visibleCategories.filter((c) => c.id === value))

  const resultCount = itemCount(filteredCategories)
  const hasActiveFilters = selectedCategory !== "all" || query !== ""

  const resetFilters = () => {
    setSelectedCategory("all")
    setSearchQuery("")
  }

  const showBundles = () => {
    resetFilters()
    // Wait for the filtered list to re-render, then jump to the bundles.
    setTimeout(() => document.getElementById("hospital-bed-bundles")?.scrollIntoView({ block: "start" }), 0)
  }

  return (
    <>
      {/* Page header */}
      <section className="border-b border-sand-200 bg-sand-50">
        <div className="shell py-10 md:py-14">
          <p className="eyebrow">Equipment</p>
          <h1 className="mt-3 text-4xl font-semibold md:text-5xl">Our medical equipment</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-muted">
            Quality hospital beds and medical equipment rentals for your home care needs. All equipment is
            professionally cleaned and maintained.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-navy-900">
            <li className="flex items-center gap-2">
              <Truck aria-hidden className="h-4 w-4 text-brand-600" />
              $100 delivery &amp; setup · $100 pickup
            </li>
            <li className="flex items-center gap-2">
              <Sparkles aria-hidden className="h-4 w-4 text-brand-600" />
              Cleaned &amp; sanitized before each rental
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck aria-hidden className="h-4 w-4 text-brand-600" />
              Monthly rental pricing
            </li>
          </ul>
        </div>
      </section>

      {/* Filters: sticky below the header on larger screens */}
      <div className="z-30 border-b border-sand-200 bg-white/95 backdrop-blur md:sticky md:top-20">
        <div className="shell flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="Filter by category"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 md:pb-0"
          >
            {FILTERS.map((filter) => {
              const active = selectedCategory === filter.value
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setSelectedCategory(filter.value)}
                  aria-pressed={active}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 font-display text-[0.95rem] font-medium transition-colors ${
                    active
                      ? "border-navy-900 bg-navy-900 text-white"
                      : "border-sand-300 bg-white text-navy-900 hover:border-navy-700"
                  }`}
                >
                  {filter.label}
                  <span
                    className={`rounded-full px-2 text-xs font-semibold ${active ? "bg-white/15 text-white" : "bg-sand-100 text-ink-muted"}`}
                  >
                    {countFor(filter.value)}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="relative md:w-80">
            <label htmlFor="product-search" className="sr-only">
              Search equipment
            </label>
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-ink-muted" />
            <input
              id="product-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search equipment…"
              className="field-input rounded-full pr-12 pl-12 [&::-webkit-search-cancel-button]:hidden"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute top-1/2 right-1.5 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted hover:bg-sand-100 hover:text-navy-900"
                aria-label="Clear search"
              >
                <X aria-hidden className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="shell py-10 md:py-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-ink-muted">
            {hasActiveFilters ? (
              <>
                {resultCount} {resultCount === 1 ? "item" : "items"} found
                {query && (
                  <>
                    {" "}
                    for <span className="font-semibold text-navy-900">&ldquo;{searchQuery.trim()}&rdquo;</span>
                  </>
                )}
              </>
            ) : (
              <>Showing all {resultCount} items</>
            )}
          </p>
          {hasActiveFilters && (
            <button type="button" onClick={resetFilters} className="text-link text-[0.95rem]">
              Clear filters
            </button>
          )}
        </div>

        {filteredCategories.length > 0 ? (
          filteredCategories.map((category) => (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`${category.id}-title`}
              className="mt-10 scroll-mt-20 md:mt-14"
            >
              <div className="flex flex-wrap items-end justify-between gap-2 border-b border-sand-200 pb-4">
                <div>
                  <h2 id={`${category.id}-title`} className="text-2xl font-semibold md:text-3xl">
                    {category.category}
                  </h2>
                  {CATEGORY_INTROS[category.id] && (
                    <p className="mt-1 text-ink-muted">{CATEGORY_INTROS[category.id]}</p>
                  )}
                </div>
                <p className="text-sm font-semibold text-ink-muted">
                  {category.items.length} {category.items.length === 1 ? "item" : "items"}
                </p>
              </div>

              <div
                className={`mt-6 grid gap-6 ${
                  category.featured || category.items.length < 3 ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3"
                }`}
              >
                {category.items.map((item) => (
                  <ProductCard key={item.id} product={item} onShowBundles={showBundles} />
                ))}
              </div>

              {category.id === "hospital-bed-bundles" && category.items.length === bundles.length && (
                <BundleComparison />
              )}
            </section>
          ))
        ) : (
          <div className="surface mt-10 px-6 py-14 text-center">
            <Search aria-hidden className="mx-auto h-10 w-10 text-ink-muted" />
            <h2 className="mt-4 text-2xl font-semibold">No equipment found</h2>
            <p className="mt-2 text-ink-muted">Try a different search term or category.</p>
            <button type="button" onClick={resetFilters} className="btn btn-primary mt-6">
              Show all equipment
            </button>
          </div>
        )}
      </div>

      <ContactBand
        title="Need help choosing the right equipment?"
        description="Our experienced team understands that every patient's needs are unique. We'll help you select the perfect equipment and ensure proper setup in your home."
      />
    </>
  )
}
