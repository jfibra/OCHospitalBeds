import type { ReactNode } from "react"
import Link from "next/link"
import Image from "next/image"
import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { SITE_CONTACT, SITE_HOURS } from "@/lib/site"

const EQUIPMENT_LINKS = [
  { href: "/products#hospital-bed-bundles", label: "Complete care bundles" },
  { href: "/products#mattresses", label: "Medical mattresses" },
  { href: "/products#accessories", label: "Bed accessories" },
]

const COMPANY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
]

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-sm font-semibold tracking-wider text-white uppercase">{children}</h2>
  )
}

export default function Footer() {
  return (
    // Extra bottom padding on mobile keeps content clear of the fixed call bar.
    <footer className="bg-navy-950 pb-28 text-white/80 md:pb-0">
      <div className="shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr] lg:gap-12">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 rounded-lg ring-1 ring-white/15"
            />
            <div className="leading-tight">
              <p className="font-display text-lg font-semibold text-white">OCHospitalBeds</p>
              <p className="text-sm text-white/70">Hospital Bed Rentals</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm leading-relaxed">
            Providing reliable hospital bed and medical equipment rentals to families and caregivers since 2020.
          </p>
        </div>

        <nav aria-label="Equipment">
          <FooterHeading>Equipment</FooterHeading>
          <ul className="mt-4 space-y-3">
            {EQUIPMENT_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <FooterHeading>Company</FooterHeading>
          <ul className="mt-4 space-y-3">
            {COMPANY_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <FooterHeading>Contact us</FooterHeading>
          <ul className="mt-4 space-y-3">
            <li className="flex items-start gap-3">
              <Phone aria-hidden className="mt-1 h-4 w-4 shrink-0 text-sky-accent" />
              <a href={SITE_CONTACT.phoneHref} className="font-semibold text-white hover:underline">
                {SITE_CONTACT.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail aria-hidden className="mt-1 h-4 w-4 shrink-0 text-sky-accent" />
              <a href={SITE_CONTACT.emailHref} className="break-all hover:text-white hover:underline">
                {SITE_CONTACT.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin aria-hidden className="mt-1 h-4 w-4 shrink-0 text-sky-accent" />
              <span>Serving all of Southern California</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock aria-hidden className="mt-1 h-4 w-4 shrink-0 text-sky-accent" />
              <span>
                {SITE_HOURS.weekdays}
                <br />
                {SITE_HOURS.emergency}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="shell py-6 text-sm text-white/65">
          © {new Date().getFullYear()} OCHospitalBeds.com. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
