import type { MetadataRoute } from "next"
import { SITE } from "@/lib/site"
import { fetchMyDailyKitSitemap } from "@/lib/mydailykit"
import { productHref, visibleProducts } from "@/lib/products"

export const revalidate = 300

function getFallbackSitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    {
      url: SITE.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE.url}/products`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...visibleProducts.map((product) => ({
      url: `${SITE.url}${productHref(product)}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    {
      url: `${SITE.url}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE.url}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ]
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const remoteSitemap = await fetchMyDailyKitSitemap()
  if (remoteSitemap && remoteSitemap.length > 0) {
    return remoteSitemap
  }

  return getFallbackSitemap()
}
