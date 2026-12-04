import { SITE, SITE_CONTACT } from "@/lib/site"
import { productHref, visibleProducts } from "@/lib/products"

interface ProductCatalogStructuredDataProps {
  /** Organization logo URL (MyDailyKit `seo.branding.logo`). */
  logo?: string
}

export default function ProductCatalogStructuredData({
  logo = `${SITE.url}/logo.png`,
}: ProductCatalogStructuredDataProps) {
  const catalogUrl = `${SITE.url}/products`

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Hospital Bed Rental and Medical Equipment Catalog",
    url: catalogUrl,
    itemListElement: visibleProducts.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE.url}${productHref(product)}`,
      item: {
        "@type": "Product",
        name: product.name,
        category: product.categoryName,
        description: product.description,
        image: `${SITE.url}${product.images[0]?.src ?? "/hero-image.png"}`,
      },
    })),
  }

  const productSchemas = visibleProducts.map((product) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    category: product.categoryName,
    description: product.description,
    image: `${SITE.url}${product.images[0]?.src ?? "/hero-image.png"}`,
    brand: {
      "@type": "Brand",
      name: SITE.shortName,
    },
    offers: {
      "@type": "Offer",
      url: `${SITE.url}${productHref(product)}`,
      priceCurrency: "USD",
      price: product.price,
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "MedicalBusiness",
        name: SITE.shortName,
        telephone: SITE_CONTACT.phonePlain,
        logo,
      },
    },
  }))

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify([itemListSchema, ...productSchemas]),
      }}
    />
  )
}
