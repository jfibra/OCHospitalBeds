import type React from "react"
import type { Metadata, Viewport } from "next"
import { Nunito_Sans, Poppins } from "next/font/google"
import "./globals.css"
import Header from "./components/Header"
import Footer from "./components/Footer"
import ScrollToTop from "./components/ScrollToTop"
import PageTransition from "./components/PageTransition"
import MobileCallBar from "./components/MobileCallBar"
import { GoogleTagManagerBody, GoogleTagManagerHead } from "./components/GoogleTagManager"
import { SITE } from "@/lib/site"
import { resolveSeo, resolveThemeColor, toSiteBrandingMetadata } from "@/lib/mydailykit"

// Poppins (from the existing brand) for headings; Nunito Sans for easy-to-read body text.
const headingFont = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-heading",
})

const bodyFont = Nunito_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
})

// Local defaults. Pages override these via MyDailyKit in their own generateMetadata().
const baseMetadata: Metadata = {
  title: {
    default: "Hospital Bed Rental in Southern California",
    template: "%s | OCHospitalBeds.com",
  },
  applicationName: "OCHospitalBeds.com",
  description: SITE.description,
  keywords: [
    "hospital bed rental",
    "medical equipment rental",
    "Southern California",
    "Orange County",
    "Los Angeles",
    "San Diego",
    "home healthcare",
    "senior care",
    "medical bed rental",
    "adjustable bed rental",
    "pressure relief mattress",
    "overbed table",
    "trapeze bar",
    "mobility aids",
  ].join(", "),
  authors: [{ name: "OCHospitalBeds Team" }],
  creator: "OCHospitalBeds.com",
  publisher: "OCHospitalBeds.com",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(SITE.url),
  openGraph: {
    title: "Hospital Bed Rental in Southern California",
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/hero-image.png",
        width: 1200,
        height: 630,
        alt: "OCHospitalBeds - Medical Equipment Rentals",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hospital Bed Rental in Southern California",
    description: SITE.description,
    images: ["/hero-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Healthcare",
}

// Branding (favicon, Apple touch icon, theme color) and search verification are site-wide
// in MyDailyKit and come back on every resolve; "/" shares its cached fetch with the homepage.
export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo("/", { locale: "en" })
  return { ...baseMetadata, ...toSiteBrandingMetadata(seo) }
}

export async function generateViewport(): Promise<Viewport> {
  const seo = await resolveSeo("/", { locale: "en" })
  return { themeColor: resolveThemeColor(seo) }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <head>
        <GoogleTagManagerHead />
        <link rel="manifest" href="/manifest.json" />
        <meta name="geo.region" content="US-CA" />
        <meta name="geo.placename" content="Southern California" />
        <meta name="geo.position" content="34.0522;-118.2437" />
        <meta name="ICBM" content="34.0522, -118.2437" />
      </head>
      <body className="bg-white font-sans text-ink antialiased">
        <GoogleTagManagerBody />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-navy-900 focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <PageTransition />
        <Header />
        {/* No Suspense wrapper here: it delayed revealing page content (and #anchor
            scrolling) until after the header. The contact form has its own boundary. */}
        <main id="main" className="min-h-[60vh]">
          {children}
        </main>
        <Footer />
        <ScrollToTop />
        <MobileCallBar />
      </body>
    </html>
  )
}
