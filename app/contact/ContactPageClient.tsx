"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Clock, Mail, MapPin, Phone, Truck } from "lucide-react"
import ContactForm from "../components/ContactForm"
import { SITE, SITE_CONTACT, SITE_HOURS } from "@/lib/site"

function ContactFormWrapper() {
  const search = useSearchParams()
  const type = search.get("type") ?? undefined
  const product = search.get("product") ?? undefined

  // Remount when the query changes so the title and product field update.
  return <ContactForm key={`${type}|${product}`} initialType={type} initialProduct={product} />
}

export default function ContactPageClient() {
  return (
    <>
      <section className="border-b border-sand-200 bg-sand-50">
        <div className="shell py-10 md:py-14">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 text-4xl font-semibold md:text-5xl">Contact us</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-muted">
            Ready to get the medical equipment you need? We&apos;re here to help. Call, email, or send us a message
            below.
          </p>
        </div>
      </section>

      <div className="shell grid gap-8 py-10 md:py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <aside aria-label="Contact details" className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <a
            href={SITE_CONTACT.phoneHref}
            className="surface group flex items-center gap-4 p-5 transition-colors hover:border-brand-300 sm:p-6"
          >
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white">
              <Phone aria-hidden className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-display text-sm font-semibold text-ink-muted">Call us</span>
              <span className="block font-display text-2xl font-semibold text-navy-900 group-hover:text-brand-700">
                {SITE_CONTACT.phoneDisplay}
              </span>
              <span className="block text-[0.95rem] text-ink-muted">Speak with our team directly</span>
            </span>
          </a>

          <a
            href={SITE_CONTACT.emailHref}
            className="surface group flex items-center gap-4 p-5 transition-colors hover:border-brand-300 sm:p-6"
          >
            <span className="icon-chip">
              <Mail aria-hidden className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-sm font-semibold text-ink-muted">Email us</span>
              <span className="block font-display text-lg font-semibold break-all text-navy-900 group-hover:text-brand-700">
                {SITE_CONTACT.email}
              </span>
              <span className="block text-[0.95rem] text-ink-muted">Send us your questions anytime</span>
            </span>
          </a>

          <div className="surface grid gap-6 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-1">
            <div className="flex gap-4">
              <span className="icon-chip">
                <MapPin aria-hidden className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-semibold">Service area</h2>
                <p className="mt-1 text-ink-muted">All of Southern California, including:</p>
                <p className="mt-1 text-[0.95rem] text-navy-900">
                  {SITE.serviceAreas.map((county) => county.replace(" County", "")).join(", ")} counties
                </p>
                <p className="mt-2 flex items-center gap-2 text-[0.95rem] font-semibold text-brand-700">
                  <Truck aria-hidden className="h-4 w-4" />
                  $100 delivery &amp; setup · $100 pickup
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="icon-chip">
                <Clock aria-hidden className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-semibold">Hours</h2>
                <p className="mt-1 text-ink-muted">{SITE_HOURS.weekdays}</p>
                <p className="text-ink-muted">{SITE_HOURS.emergency}</p>
              </div>
            </div>
          </div>
        </aside>

        <div>
          <Suspense fallback={<div className="surface p-8 text-center text-ink-muted">Loading contact form…</div>}>
            <ContactFormWrapper />
          </Suspense>
        </div>
      </div>
    </>
  )
}
