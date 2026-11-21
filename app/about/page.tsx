import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { CalendarCheck, Heart, HeartHandshake, MapPin, Shield, ShieldCheck, Truck, Users } from "lucide-react"
import ContactBand from "../components/ContactBand"
import MyDailyKitJsonLd from "../components/MyDailyKitJsonLd"
import { SITE } from "@/lib/site"
import { resolvePageMetadata } from "@/lib/seo"
import { resolveSeo } from "@/lib/mydailykit"

export async function generateMetadata(): Promise<Metadata> {
  return resolvePageMetadata({
    title: "About Our Hospital Bed Rental Service in Southern California",
    description:
      "Learn how OCHospitalBeds supports families, caregivers, and patients with hospital bed rental, delivery, setup, and home medical equipment service across Southern California.",
    path: "/about",
    image: "/healthcare-team.jpg",
    keywords: [
      "about hospital bed rental southern california",
      "orange county medical equipment company",
      "hospital bed delivery and setup",
      "home care equipment team",
    ],
  })
}

const QUICK_FACTS = [
  { icon: CalendarCheck, text: "Serving the community since 2020" },
  { icon: Truck, text: "$100 delivery & setup · $100 pickup" },
  { icon: MapPin, text: "Five Southern California counties" },
]

const AUDIENCES = [
  {
    icon: Users,
    title: "Seniors & families",
    text: "Supporting seniors who want to age in place and families caring for elderly loved ones at home.",
  },
  {
    icon: Heart,
    title: "Caregivers",
    text: "Helping professional and family caregivers provide the best possible care with proper equipment.",
  },
  {
    icon: Shield,
    title: "Recovery patients",
    text: "Supporting patients recovering from surgery or illness who need temporary medical equipment.",
  },
]

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Safety first",
    text: "Every piece of equipment is thoroughly cleaned, sanitized, and inspected before delivery to ensure your safety and peace of mind.",
  },
  {
    icon: Heart,
    title: "Compassionate service",
    text: "We understand that medical equipment needs often come during difficult times. Our team approaches every interaction with empathy and care.",
  },
  {
    icon: HeartHandshake,
    title: "Community focus",
    text: "As a local business, we're committed to serving our community and building lasting relationships with our customers.",
  },
  {
    icon: Truck,
    title: "Reliable delivery",
    text: "When you need medical equipment, timing matters. We pride ourselves on prompt, reliable delivery and setup service.",
  },
]

export default async function AboutPage() {
  const seo = await resolveSeo("/about", { locale: "en" })

  return (
    <>
      <MyDailyKitJsonLd structuredData={seo?.structuredData} />
      {/* Intro */}
      <section className="bg-sand-50">
        <div className="shell grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:py-20">
          <div>
            <p className="eyebrow">About us</p>
            <h1 className="mt-3 text-4xl font-semibold md:text-5xl">About OCHospitalBeds</h1>
            <p className="mt-5 max-w-xl text-lg text-ink-muted sm:text-xl">
              We&apos;re dedicated to helping families and caregivers provide the best possible care at home with
              quality medical equipment rentals.
            </p>
            <ul className="mt-8 grid max-w-md gap-3">
              {QUICK_FACTS.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-sand-200">
                  <span className="icon-chip h-10 w-10">
                    <Icon aria-hidden className="h-5 w-5" />
                  </span>
                  <span className="text-[0.95rem] font-semibold text-navy-900">{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-sand-200 shadow-xl shadow-navy-900/10">
            <Image
              src="/senior-care-home.jpg"
              alt="Patient resting comfortably and reading in an adjustable hospital bed"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission */}
      <section aria-labelledby="mission-title" className="py-16 md:py-24">
        <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-last aspect-[3/2] overflow-hidden rounded-3xl bg-sand-200 lg:order-first">
            <Image
              src="/healthcare-team.jpg"
              alt="Professional healthcare team at OCHospitalBeds"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow">Our mission</p>
            <h2 id="mission-title" className="mt-3 text-3xl font-semibold md:text-4xl">
              Quality care, in the comfort of home
            </h2>
            <div className="mt-5 space-y-4 text-lg text-ink-muted">
              <p>
                At OCHospitalBeds, we believe that quality healthcare should be accessible in the comfort of your own
                home. Since 2020, we&apos;ve been serving the community by providing clean, reliable, and affordable
                medical equipment rentals.
              </p>
              <p>
                Our team understands the challenges that come with caring for loved ones, especially seniors who
                prefer to recover and age in place. That&apos;s why we&apos;ve made it our mission to remove the
                barriers to accessing quality medical equipment.
              </p>
            </div>
            <ul className="mt-6 flex flex-wrap gap-3">
              <li className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 font-semibold text-brand-800">
                <ShieldCheck aria-hidden className="h-4 w-4" />
                Quality assured
              </li>
              <li className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 font-semibold text-brand-800">
                <Heart aria-hidden className="h-4 w-4" />
                Compassionate care
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Who we help */}
      <section aria-labelledby="audience-title" className="bg-sand-50 py-16 md:py-24">
        <div className="shell">
          <div className="max-w-2xl">
            <p className="eyebrow">Who we help</p>
            <h2 id="audience-title" className="mt-3 text-3xl font-semibold md:text-4xl">
              Supporting care at every stage
            </h2>
            <p className="mt-4 text-lg text-ink-muted">
              We&apos;re proud to serve diverse members of the community with their medical equipment needs.
            </p>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {AUDIENCES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="surface p-6 md:p-7">
                <span className="icon-chip">
                  <Icon aria-hidden className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-ink-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Service area */}
      <section aria-labelledby="area-title" className="py-16 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow">Service area</p>
            <h2 id="area-title" className="mt-3 text-3xl font-semibold md:text-4xl">
              Delivering across Southern California
            </h2>
            <p className="mt-5 text-lg text-ink-muted">
              We proudly serve Southern California and the surrounding metropolitan area. Our delivery team knows the
              area well and can typically provide same-day or next-day delivery and setup.
            </p>
            <p className="mt-5 text-lg text-ink-muted">
              Don&apos;t see your area listed?{" "}
              <Link href="/contact" className="text-link">
                Contact us
              </Link>{" "}
              — we may still be able to help!
            </p>
          </div>
          <div className="surface p-6 md:p-8">
            <h3 className="text-lg font-semibold">Counties we serve</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {SITE.serviceAreas.map((county) => (
                <li key={county} className="flex items-center gap-3 rounded-xl bg-sand-50 px-4 py-3">
                  <MapPin aria-hidden className="h-5 w-5 shrink-0 text-brand-600" />
                  <span className="font-semibold text-navy-900">{county}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex items-center gap-2 text-ink-muted">
              <Truck aria-hidden className="h-5 w-5 text-brand-600" />
              $100 delivery &amp; setup and $100 pickup throughout Southern California
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="bg-sand-50 py-16 md:py-24">
        <div className="shell">
          <div className="max-w-2xl">
            <p className="eyebrow">Our values</p>
            <h2 id="values-title" className="mt-3 text-3xl font-semibold md:text-4xl">
              What guides our work
            </h2>
            <p className="mt-4 text-lg text-ink-muted">These core values guide everything we do at OCHospitalBeds.</p>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="surface flex gap-5 p-6 md:p-7">
                <span className="icon-chip">
                  <Icon aria-hidden className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-ink-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand />
    </>
  )
}
