import type { Metadata, MetadataRoute } from "next"
import { SITE } from "@/lib/site"

if (typeof window !== "undefined") {
  throw new Error("lib/mydailykit.ts is server-only and must never be imported in client components.")
}

const REQUEST_TIMEOUT_MS = 4000
const DEFAULT_REVALIDATE_SECONDS = 300

export interface MyDailyKitRobots {
  index?: boolean
  follow?: boolean
}

export interface MyDailyKitOpenGraph {
  type?: string
  title?: string | null
  description?: string | null
  image?: string | null
  imageAlt?: string | null
  siteName?: string | null
  url?: string | null
}

export interface MyDailyKitTwitter {
  card?: "summary" | "summary_large_image" | "player" | "app"
  title?: string | null
  description?: string | null
  image?: string | null
  site?: string | null
  creator?: string | null
}

export interface MyDailyKitBranding {
  favicon?: string | null
  appleTouchIcon?: string | null
  logo?: string | null
  themeColor?: string | null
}

export interface MyDailyKitVerification {
  google?: string | null
  bing?: string | null
}

export interface MyDailyKitHreflang {
  locale: string
  url: string
}

export interface MyDailyKitCustomMeta {
  name?: string
  property?: string
  content: string
}

export interface MyDailyKitSeo {
  path: string
  locale?: string
  title?: string | null
  description?: string | null
  canonical?: string | null
  robots?: MyDailyKitRobots | null
  openGraph?: MyDailyKitOpenGraph | null
  twitter?: MyDailyKitTwitter | null
  branding?: MyDailyKitBranding | null
  verification?: MyDailyKitVerification | null
  keywords?: string[] | null
  structuredData?: Array<Record<string, unknown>> | null
  hreflang?: MyDailyKitHreflang[] | null
  author?: string | null
  publisher?: string | null
  customMeta?: MyDailyKitCustomMeta[] | null
  source?: string
  pageId?: string | null
  updatedAt?: string | null
}

interface MyDailyKitResolveResponse {
  apiVersion?: string
  site?: {
    id: string
    name: string
    domain: string
  }
  seo?: MyDailyKitSeo | null
}

export interface MyDailyKitSitemapUrl {
  path: string
  lastmod?: string | null
  changefreq?: MetadataRoute.Sitemap[number]["changeFrequency"] | null
  priority?: number | null
}

interface MyDailyKitSitemapResponse {
  apiVersion?: string
  siteId?: string
  baseUrl?: string
  urls?: MyDailyKitSitemapUrl[]
}

function getConfig() {
  const baseUrl = process.env.MYDAILYKIT_URL?.replace(/\/+$/, "")
  const siteId = process.env.MYDAILYKIT_SITE_ID
  const apiKey = process.env.MYDAILYKIT_API_KEY

  if (!baseUrl || !siteId || !apiKey) {
    return null
  }

  return { baseUrl, siteId, apiKey }
}

export function normalizeSeoPath(path: string): string {
  if (!path || path === "/") return "/"
  const withLeadingSlash = path.startsWith("/") ? path : `/${path}`
  return withLeadingSlash.replace(/\/+$/, "") || "/"
}

export interface ResolveSeoOptions {
  locale?: string
  context?: Record<string, unknown>
}

export async function resolveSeo(path: string, options: ResolveSeoOptions = {}): Promise<MyDailyKitSeo | null> {
  const config = getConfig()
  if (!config) return null

  const normalizedPath = normalizeSeoPath(path)
  const params = new URLSearchParams({ path: normalizedPath })
  if (options.locale) {
    params.set("locale", options.locale)
  }
  if (options.context && Object.keys(options.context).length > 0) {
    params.set("context", JSON.stringify(options.context))
  }

  const url = `${config.baseUrl}/api/v1/seo/resolve?${params.toString()}`
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "X-Site-ID": config.siteId,
        Accept: "application/json",
      },
      signal: controller.signal,
      next: {
        revalidate: DEFAULT_REVALIDATE_SECONDS,
        tags: ["mydailykit-seo", `mydailykit-seo:${normalizedPath}`],
      },
    })

    if (!response.ok) {
      return null
    }

    const data = (await response.json()) as MyDailyKitResolveResponse
    return data?.seo ?? null
  } catch {
    return null
  } finally {
    clearTimeout(timeoutId)
  }
}

// MyDailyKit page titles often already include the brand; render those as-is so the
// layout's title template doesn't append the brand a second time.
const BRAND_PATTERN = /OC\s?Hospital\s?Beds/i

function toNextTitle(title: string | null | undefined): Metadata["title"] | undefined {
  if (!title) return undefined
  return BRAND_PATTERN.test(title) ? { absolute: title } : title
}

// Local fallbacks served from public/ (public/icon.png and public/apple-icon.png).
const LOCAL_FAVICON = "/icon.png"
const LOCAL_APPLE_TOUCH_ICON = "/apple-icon.png"
export const DEFAULT_THEME_COLOR = "#1e40af"

export function resolveThemeColor(seo: MyDailyKitSeo | null): string {
  return seo?.branding?.themeColor || DEFAULT_THEME_COLOR
}

/** Organization logo for Organization / Publisher JSON-LD. */
export function resolveLogoUrl(seo: MyDailyKitSeo | null): string {
  return seo?.branding?.logo || `${SITE.url}/logo.png`
}

/** Site-wide icons and search verification tags (set once, in the root layout). */
export function toSiteBrandingMetadata(seo: MyDailyKitSeo | null): Metadata {
  const favicon = seo?.branding?.favicon || LOCAL_FAVICON
  const appleTouchIcon = seo?.branding?.appleTouchIcon || LOCAL_APPLE_TOUCH_ICON

  const metadata: Metadata = {
    icons: {
      icon: favicon,
      shortcut: favicon,
      apple: appleTouchIcon,
    },
  }

  const google = seo?.verification?.google
  const bing = seo?.verification?.bing
  if (google || bing) {
    metadata.verification = {
      ...(google ? { google } : {}),
      ...(bing ? { other: { "msvalidate.01": bing } } : {}),
    }
  }

  return metadata
}

function buildSocialMetadata(
  seo: MyDailyKitSeo,
  fallbackOg: Metadata["openGraph"],
  fallbackTwitter: Metadata["twitter"],
  plainTitle?: string,
  description?: string,
): Pick<Metadata, "openGraph" | "twitter"> {
  const ogTitle = seo.openGraph?.title || plainTitle || fallbackOg?.title
  const ogDescription = seo.openGraph?.description || description || fallbackOg?.description
  const ogUrl = seo.openGraph?.url || seo.canonical || fallbackOg?.url
  const ogImages = seo.openGraph?.image
    ? [
        {
          url: seo.openGraph.image,
          width: 1200,
          height: 630,
          alt:
            seo.openGraph.imageAlt ||
            seo.openGraph.title ||
            (typeof ogTitle === "string" ? ogTitle : SITE.name),
        },
      ]
    : fallbackOg?.images

  const openGraph: Metadata["openGraph"] = {
    ...fallbackOg,
    ...(seo.openGraph?.siteName ? { siteName: seo.openGraph.siteName } : {}),
    ...(seo.openGraph?.type ? { type: seo.openGraph.type as "website" | "article" } : {}),
    ...(ogTitle ? { title: ogTitle } : {}),
    ...(ogDescription ? { description: ogDescription } : {}),
    ...(ogUrl ? { url: ogUrl } : {}),
    ...(ogImages ? { images: ogImages } : {}),
  }

  const twitterTitle = seo.twitter?.title || plainTitle || fallbackTwitter?.title
  const twitterDescription = seo.twitter?.description || description || fallbackTwitter?.description
  const twitterImage = seo.twitter?.image || seo.openGraph?.image
  const twitterImages = twitterImage ? [twitterImage] : fallbackTwitter?.images

  const twitter: Metadata["twitter"] = {
    ...fallbackTwitter,
    card: seo.twitter?.card || "summary_large_image",
    ...(seo.twitter?.site ? { site: seo.twitter.site } : {}),
    ...(seo.twitter?.creator ? { creator: seo.twitter.creator } : {}),
    ...(twitterTitle ? { title: twitterTitle } : {}),
    ...(twitterDescription ? { description: twitterDescription } : {}),
    ...(twitterImages ? { images: twitterImages } : {}),
  }

  return { openGraph, twitter }
}

/** Root layout metadata preserving base title template & metadataBase while applying dynamic branding and social defaults. */
export function toRootLayoutMetadata(seo: MyDailyKitSeo | null, baseMetadata: Metadata): Metadata {
  const branding = toSiteBrandingMetadata(seo)
  if (!seo) {
    return { ...baseMetadata, ...branding }
  }

  const baseTitleDefault =
    typeof baseMetadata.title === "object" && baseMetadata.title && "default" in baseMetadata.title
      ? baseMetadata.title.default
      : typeof baseMetadata.title === "string"
        ? baseMetadata.title
        : undefined
  const plainTitle = seo.title || baseTitleDefault
  const description = seo.description || baseMetadata.description || undefined
  const social = buildSocialMetadata(
    seo,
    baseMetadata.openGraph,
    baseMetadata.twitter,
    plainTitle,
    description,
  )

  return {
    ...baseMetadata,
    ...branding,
    ...social,
  }
}

export function toNextMetadata(seo: MyDailyKitSeo | null, fallback: Metadata): Metadata {
  if (!seo) return fallback

  const title = toNextTitle(seo.title) || fallback.title
  const plainTitle = seo.title || (typeof fallback.title === "string" ? fallback.title : undefined)
  const description = seo.description || fallback.description || undefined
  const keywords =
    seo.keywords && seo.keywords.length > 0 ? seo.keywords.join(", ") : fallback.keywords

  const hreflangEntries = (seo.hreflang ?? []).filter((entry) => entry.locale && entry.url)
  const languages =
    hreflangEntries.length > 0
      ? Object.fromEntries(hreflangEntries.map((entry) => [entry.locale, entry.url]))
      : fallback.alternates?.languages

  const alternates: Metadata["alternates"] = {
    ...fallback.alternates,
    canonical: seo.canonical || fallback.alternates?.canonical,
    ...(languages ? { languages } : {}),
  }

  const { openGraph, twitter } = buildSocialMetadata(
    seo,
    fallback.openGraph,
    fallback.twitter,
    plainTitle,
    description,
  )

  const robots: Metadata["robots"] = seo.robots
    ? {
      index: seo.robots.index ?? true,
      follow: seo.robots.follow ?? true,
      googleBot: {
        index: seo.robots.index ?? true,
        follow: seo.robots.follow ?? true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    }
    : fallback.robots

  const otherMeta: Record<string, string> = {}
  for (const item of seo.customMeta ?? []) {
    const key = item.name || item.property
    if (key && item.content) {
      otherMeta[key] = item.content
    }
  }

  return {
    ...fallback,
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    ...(keywords ? { keywords } : {}),
    alternates,
    openGraph,
    twitter,
    ...(robots ? { robots } : {}),
    ...(seo.author ? { authors: [{ name: seo.author }] } : {}),
    ...(seo.publisher ? { publisher: seo.publisher } : {}),
    ...(Object.keys(otherMeta).length > 0 ? { other: otherMeta } : {}),
  }
}

export async function fetchMyDailyKitSitemap(): Promise<MetadataRoute.Sitemap | null> {
  const config = getConfig()
  if (!config) return null

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(`${config.baseUrl}/api/v1/seo/sitemap?format=json`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "X-Site-ID": config.siteId,
        Accept: "application/json",
      },
      signal: controller.signal,
      next: {
        revalidate: DEFAULT_REVALIDATE_SECONDS,
        tags: ["mydailykit-seo", "mydailykit-seo:/sitemap.xml"],
      },
    })

    if (!response.ok) return null

    const data = (await response.json()) as MyDailyKitSitemapResponse
    if (!data?.urls || data.urls.length === 0) return null

    const baseUrl = (data.baseUrl || SITE.url).replace(/\/+$/, "")
    const byPath = new Map<string, MetadataRoute.Sitemap[number]>()

    for (const entry of data.urls) {
      if (!entry.path) continue
      const normalizedPath = normalizeSeoPath(entry.path)
      const url = normalizedPath === "/" ? baseUrl : `${baseUrl}${normalizedPath}`
      const candidate: MetadataRoute.Sitemap[number] = {
        url,
        lastModified: entry.lastmod ? new Date(entry.lastmod) : new Date(),
        ...(entry.changefreq ? { changeFrequency: entry.changefreq } : {}),
        ...(typeof entry.priority === "number" ? { priority: entry.priority } : {}),
      }

      const existing = byPath.get(normalizedPath)
      if (!existing || (candidate.priority ?? 0) >= (existing.priority ?? 0)) {
        byPath.set(normalizedPath, candidate)
      }
    }

    return Array.from(byPath.values())
  } catch {
    return null
  } finally {
    clearTimeout(timeoutId)
  }
}

export async function fetchMyDailyKitRobots(): Promise<MetadataRoute.Robots | null> {
  const config = getConfig()
  if (!config) return null

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(`${config.baseUrl}/api/v1/seo/robots`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "X-Site-ID": config.siteId,
        Accept: "text/plain",
      },
      signal: controller.signal,
      next: {
        revalidate: DEFAULT_REVALIDATE_SECONDS,
        tags: ["mydailykit-seo", "mydailykit-seo:/robots.txt"],
      },
    })

    if (!response.ok) return null

    const text = await response.text()
    if (!text.trim()) return null

    type RobotsRule = {
      userAgent: string
      allow?: string[]
      disallow?: string[]
      crawlDelay?: number
    }

    const rules: RobotsRule[] = []
    const sitemaps: string[] = []
    let host: string | undefined
    let currentRule: RobotsRule | null = null

    for (const rawLine of text.split(/\r?\n/)) {
      const line = rawLine.replace(/#.*$/, "").trim()
      if (!line) continue
      const colonIdx = line.indexOf(":")
      if (colonIdx === -1) continue

      const directive = line.slice(0, colonIdx).trim().toLowerCase()
      const value = line.slice(colonIdx + 1).trim()
      if (!value) continue

      if (directive === "user-agent") {
        currentRule = { userAgent: value }
        rules.push(currentRule)
      } else if (directive === "allow" && currentRule) {
        currentRule.allow = [...(currentRule.allow ?? []), value]
      } else if (directive === "disallow" && currentRule) {
        currentRule.disallow = [...(currentRule.disallow ?? []), value]
      } else if (directive === "crawl-delay" && currentRule) {
        const delay = Number(value)
        if (!Number.isNaN(delay)) {
          currentRule.crawlDelay = delay
        }
      } else if (directive === "sitemap") {
        sitemaps.push(value)
      } else if (directive === "host") {
        host = value
      }
    }

    if (rules.length === 0) return null

    return {
      rules,
      ...(sitemaps.length === 1 ? { sitemap: sitemaps[0] } : sitemaps.length > 1 ? { sitemap: sitemaps } : {}),
      ...(host ? { host } : {}),
    }
  } catch {
    return null
  } finally {
    clearTimeout(timeoutId)
  }
}
