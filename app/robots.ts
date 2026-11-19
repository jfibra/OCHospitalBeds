import type { MetadataRoute } from "next"
import { SITE } from "@/lib/site"
import { fetchMyDailyKitRobots } from "@/lib/mydailykit"

export const revalidate = 300

function getFallbackRobots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  }
}

export default async function robots(): Promise<MetadataRoute.Robots> {
  const remoteRobots = await fetchMyDailyKitRobots()
  if (remoteRobots) {
    return remoteRobots
  }

  return getFallbackRobots()
}
