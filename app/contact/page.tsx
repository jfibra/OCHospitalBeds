import type { Metadata } from "next"
import ContactPageClient from "./ContactPageClient"
import MyDailyKitJsonLd from "../components/MyDailyKitJsonLd"
import { resolvePageMetadata } from "@/lib/seo"
import { resolveSeo } from "@/lib/mydailykit"

export async function generateMetadata(): Promise<Metadata> {
  return resolvePageMetadata({
    title: "Contact Our Southern California Hospital Bed Rental Team",
    description:
      "Contact OCHospitalBeds for hospital bed rental pricing, delivery and setup questions, and medical equipment availability across Southern California.",
    path: "/contact",
    image: "/hero-image.png",
    keywords: [
      "contact hospital bed rental orange county",
      "hospital bed pricing southern california",
      "medical equipment delivery contact",
      "hospital bed setup support",
    ],
  })
}

export default async function ContactPage() {
  const seo = await resolveSeo("/contact", { locale: "en" })

  return (
    <>
      <MyDailyKitJsonLd structuredData={seo?.structuredData} />
      <ContactPageClient />
    </>
  )
}
