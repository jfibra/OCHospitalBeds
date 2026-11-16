import Link from "next/link"
import { ArrowRight, Home, Mail, Phone } from "lucide-react"
import { SITE_CONTACT } from "@/lib/site"

export default function NotFound() {
  return (
    <section className="bg-sand-50">
      <div className="shell flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-3 text-4xl font-semibold md:text-5xl">Page not found</h1>
        <p className="mt-4 max-w-xl text-lg text-ink-muted">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved or doesn&apos;t exist.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            <Home aria-hidden className="h-5 w-5" />
            Go to the homepage
          </Link>
          <Link href="/products" className="btn btn-secondary">
            Browse equipment
            <ArrowRight aria-hidden className="h-5 w-5" />
          </Link>
        </div>

        <div className="surface mt-12 w-full max-w-md p-6 text-left">
          <h2 className="text-lg font-semibold">Need help?</h2>
          <p className="mt-1 text-ink-muted">If you&apos;re looking for medical equipment rentals, we&apos;re here to help.</p>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={SITE_CONTACT.phoneHref} className="text-link inline-flex items-center gap-2">
                <Phone aria-hidden className="h-4 w-4" />
                Call {SITE_CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={SITE_CONTACT.emailHref} className="text-link inline-flex items-center gap-2 break-all">
                <Mail aria-hidden className="h-4 w-4" />
                {SITE_CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
