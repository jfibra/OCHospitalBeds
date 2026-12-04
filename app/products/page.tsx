import type { Metadata } from "next"
import ProductsClientPage from "./ProductsClientPage"
import ProductCatalogStructuredData from "../components/ProductCatalogStructuredData"
import MyDailyKitJsonLd from "../components/MyDailyKitJsonLd"
import { resolvePageMetadata } from "@/lib/seo"
import { resolveLogoUrl, resolveSeo } from "@/lib/mydailykit"

export async function generateMetadata(): Promise<Metadata> {
  return resolvePageMetadata({
    title: "Hospital Bed Rental Products in Southern California",
    description:
      "Compare hospital bed bundles from $250/mo, medical mattresses & overbed tables with $100 delivery & setup and $100 pickup in Southern California.",
    path: "/products",
    image: "/comfio-bundle-offer-primary.png",
    keywords: [
      "hospital bed rental products southern california",
      "hospital bed rental orange county",
      "medical mattress rental los angeles",
      "overbed table rental southern california",
      "hospital bed delivery and setup",
    ],
  })
}

export default async function ProductsPage() {
  const seo = await resolveSeo("/products", { locale: "en" })
  const hasRemoteJsonLd = Boolean(seo?.structuredData && seo.structuredData.length > 0)

  return (
    <>
      {hasRemoteJsonLd ? (
        <MyDailyKitJsonLd structuredData={seo?.structuredData} />
      ) : (
        <ProductCatalogStructuredData logo={resolveLogoUrl(seo)} />
      )}
      <ProductsClientPage />
    </>
  )
}
