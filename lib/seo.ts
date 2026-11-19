import type { Metadata } from "next"
import { SITE } from "@/lib/site"
import { resolveSeo, toNextMetadata, type ResolveSeoOptions } from "@/lib/mydailykit"

export interface PageMetadataOptions {
  title: string
  description: string
  path: string
  image?: string
  keywords?: string[]
  locale?: string
  context?: Record<string, unknown>
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/hero-image.png",
  keywords = [],
}: PageMetadataOptions): Metadata {
  const url = path === "/" ? SITE.url : `${SITE.url}${path}`

  return {
    title,
    description,
    keywords: keywords.join(", "),
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  }
}

export async function resolvePageMetadata(options: PageMetadataOptions): Promise<Metadata> {
  const fallback = buildPageMetadata(options)
  const resolveOptions: ResolveSeoOptions = {
    locale: options.locale ?? "en",
    context: options.context,
  }
  const seo = await resolveSeo(options.path, resolveOptions)
  return toNextMetadata(seo, fallback)
}
