import type { ReactNode } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Check,
  Clock,
  HeartHandshake,
  Headphones,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  Truck,
} from "lucide-react"
import StructuredData from "./components/StructuredData"
import MyDailyKitJsonLd from "./components/MyDailyKitJsonLd"
import ContactBand from "./components/ContactBand"
import ProductImageGallery from "./components/ProductImageGallery"
import { SITE_CONTACT, SITE_HOURS } from "@/lib/site"
import { bundles, formatDeliveryPickup, formatPrice, productHref } from "@/lib/products"
import { resolvePageMetadata } from "@/lib/seo"
import { resolveLogoUrl, resolveSeo } from "@/lib/mydailykit"

export async function generateMetadata(): Promise<Metadata> {
  return resolvePageMetadata({
    title: "Hospital Bed Rental in Southern California",
    description:
      "Hospital bed rentals across Orange County, LA, San Diego, Riverside & San Bernardino. $100 delivery & setup, $100 pickup, and 24/7 local support.",
    path: "/",
    image: "/hero-image.png",
    keywords: [
      "hospital bed rental southern california",
      "hospital bed rental orange county",
      "medical equipment rental los angeles",
      "home hospital bed rental san diego",
      "pressure relief mattress rental",
      "hospital bed delivery and setup",
    ],
  })
}

const STEPS = [
  {
    icon: MessageCircle,
    title: "Tell us what you need",
    text: "Call, email, or request a quote. We'll help you choose the right bed, mattress, and accessories.",
  },
  {
    icon: Truck,
    title: "We deliver and set up",
    text: "$100 delivery & setup across Southern California (and $100 pickup), typically same-day or next-day.",
  },
  {
    icon: Headphones,
    title: "Support when you need it",
    text: "Questions after setup? Our team is available around the clock to help.",
  },
]

const TRUST_POINTS = [
  {
    icon: Truck,
    title: "Fast delivery, setup & pickup",
    text: "Professional delivery and setup ($100) plus pickup ($100) throughout Southern California.",
  },
  {
    icon: Sparkles,
    title: "Sanitized & safe",
    text: "All equipment is thoroughly cleaned and sanitized before each rental for your safety.",
  },
  {
    icon: Clock,
    title: "24/7 support",
    text: "Our team is available around the clock to help with any questions or concerns.",
  },
  {
    icon: HeartHandshake,
    title: "Local since 2020",
    text: "A local business serving Southern California families, caregivers, and patients since 2020.",
  },
]

const REVIEWS = [
  {
    quote:
      "The team at OCHospitalBeds made everything so easy. They delivered the hospital bed the same day and set it up perfectly for my mother.",
    name: "Sarah M.",
    location: "Orange County",
  },
  {
    quote: "Professional service and clean equipment. The bed was exactly what we needed for dad's recovery at home.",
    name: "Michael R.",
    location: "Los Angeles",
  },
  {
    quote:
      "Great customer service and fair prices. They were available whenever we had questions about the equipment.",
    name: "Linda K.",
    location: "San Diego",
  },
]

function SectionIntro({
  eyebrow,
  title,
  id,
  children,
}: {
  eyebrow: string
  title: string
  id: string
  children?: ReactNode
}) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-3xl font-semibold md:text-4xl">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg text-ink-muted">{children}</p>}
    </div>
  )
}

export default async function HomePage() {
  const seo = await resolveSeo("/", { locale: "en" })
  const hasRemoteJsonLd = Boolean(seo?.structuredData && seo.structuredData.length > 0)

  return (
    <>
      {hasRemoteJsonLd ? <MyDailyKitJsonLd structuredData={seo?.structuredData} /> : <StructuredData logo={resolveLogoUrl(seo)} />}

      {/* Hero */}
      <section className="bg-sand-50">
        <div className="shell grid items-center gap-12 pt-10 pb-16 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <MapPin aria-hidden className="h-4 w-4" />
              Serving all of Southern California
            </p>
            <h1 className="mt-4 text-[2.375rem] leading-[1.12] font-semibold sm:text-5xl lg:text-[3.4rem]">
              Hospital bed rentals delivered to your Southern California home
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-muted sm:text-xl">
              Quality hospital beds, mattresses, and accessories for families, caregivers, and patients — with
              professional delivery, setup, and pickup.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={SITE_CONTACT.phoneHref} className="btn btn-primary btn-lg">
                <Phone aria-hidden className="h-5 w-5" />
                Call {SITE_CONTACT.phoneDisplay}
              </a>
              <Link href="/products" className="btn btn-secondary btn-lg">
                Browse equipment
                <ArrowRight aria-hidden className="h-5 w-5" />
              </Link>
            </div>

            <ul className="mt-8 grid gap-3 text-[0.975rem] text-navy-900 sm:grid-cols-2">
              <li className="flex items-start gap-2.5">
                <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
                $100 delivery &amp; setup · $100 pickup
              </li>
              <li className="flex items-start gap-2.5">
                <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
                Typically same-day or next-day delivery
              </li>
              <li className="flex items-start gap-2.5 sm:col-span-2">
                <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
                Orange, Los Angeles, San Diego, Riverside &amp; San Bernardino counties
              </li>
            </ul>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-sand-200 shadow-xl shadow-navy-900/10">
              <Image
                src="/hero-image.png"
                alt="Professional hospital bed set up in a clean, bright home living room"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="surface absolute right-4 -bottom-8 left-4 flex items-center gap-4 p-4 sm:right-auto sm:left-6 sm:max-w-sm">
              <span className="icon-chip">
                <Clock aria-hidden className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display font-semibold text-navy-900">We&apos;re here to help</p>
                <p className="text-sm text-ink-muted">
                  {SITE_HOURS.weekdays} · {SITE_HOURS.emergency}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How renting works */}
      <section aria-labelledby="how-title" className="py-16 md:py-24">
        <div className="shell">
          <SectionIntro eyebrow="How renting works" title="The right equipment at home in three steps" id="how-title" />
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="surface p-6 md:p-7">
                <div className="flex items-center gap-3">
                  <span className="icon-chip">
                    <Icon aria-hidden className="h-5 w-5" />
                  </span>
                  <span className="font-display text-sm font-semibold text-ink-muted">Step {i + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-ink-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Trust points */}
      <section aria-labelledby="why-title" className="bg-sand-50 py-16 md:py-24">
        <div className="shell grid items-center gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div>
            <SectionIntro eyebrow="Why choose us" title="Why families choose OCHospitalBeds" id="why-title">
              We&apos;re committed to providing Southern California families with reliable, clean, and affordable
              medical equipment rentals.
            </SectionIntro>
            <div className="relative mt-8 aspect-[3/2] overflow-hidden rounded-3xl bg-sand-200">
              <Image
                src="/senior-care-home.jpg"
                alt="Patient resting comfortably and reading in an adjustable hospital bed"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {TRUST_POINTS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="surface p-6">
                <span className="icon-chip">
                  <Icon aria-hidden className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-ink-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured bundles */}
      <section aria-labelledby="featured-title" className="py-16 md:py-24">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionIntro eyebrow="Featured equipment" title="Complete care bundles" id="featured-title">
              Best value — everything you need in one package.
            </SectionIntro>
            <Link href="/products" className="btn btn-secondary">
              See all equipment
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {bundles.map((bundle) => {
              const detailUrl = productHref(bundle)
              const fees = formatDeliveryPickup(bundle)
              return (
                <article key={bundle.id} className="surface flex flex-col overflow-hidden">
                  <div className="border-b border-sand-200 bg-white">
                    <ProductImageGallery
                      images={bundle.images}
                      productName={bundle.name}
                      productHref={detailUrl}
                      showThumbnails={false}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-semibold sm:text-2xl">
                      <Link href={detailUrl} className="hover:text-brand-700 hover:underline">
                        {bundle.name}
                      </Link>
                    </h3>
                    <p className="mt-1">
                      <span className="font-display text-2xl font-semibold text-navy-900">
                        {formatPrice(bundle.price)}
                      </span>
                      <span className="text-ink-muted">/month</span>
                    </p>
                    {fees && <p className="mt-0.5 text-sm font-semibold text-ink-muted">{fees}</p>}
                    <ul className="mt-4 space-y-2">
                      {bundle.features.slice(0, 3).map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-sm text-ink-muted">
                      Bed size {bundle.specifications.bedSize} · Max weight {bundle.specifications.maxWeight}
                    </p>
                    <div className="mt-auto pt-6">
                      <Link href={detailUrl} className="btn btn-primary w-full sm:w-auto">
                        View bundle details
                        <span className="sr-only">: {bundle.name}</span>
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <p className="mt-8 text-ink-muted">
            Also available:{" "}
            <Link href="/products#mattresses" className="text-link">
              medical mattresses
            </Link>{" "}
            and{" "}
            <Link href="/products#accessories" className="text-link">
              bed accessories
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Reviews */}
      <section aria-labelledby="reviews-title" className="bg-sand-50 py-16 md:py-24">
        <div className="shell">
          <SectionIntro eyebrow="Reviews" title="What our customers say" id="reviews-title" />
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <li key={review.name}>
                <figure className="surface flex h-full flex-col p-6 md:p-7">
                  <div role="img" aria-label="Rated 5 out of 5" className="flex gap-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} aria-hidden className="h-5 w-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 border-t border-sand-200 pt-4">
                    <span className="block font-display font-semibold text-navy-900">{review.name}</span>
                    <span className="block text-sm text-ink-muted">{review.location}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand />
    </>
  )
}
