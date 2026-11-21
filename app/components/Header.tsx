"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Clock, Mail, Menu, Phone, Truck, X } from "lucide-react"
import { SITE_CONTACT, SITE_HOURS } from "@/lib/site"

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Equipment" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href)
}

export default function Header() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!isMenuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-navy-900 text-white">
        <div className="shell flex min-h-10 items-center justify-center gap-6 py-2 text-sm sm:justify-between">
          <p className="flex items-center gap-2">
            <Truck aria-hidden className="h-4 w-4 text-sky-accent" />
            <span>
              $100 delivery &amp; setup · $100 pickup<span className="hidden sm:inline"> across Southern California</span>
            </span>
          </p>
          <div className="hidden items-center gap-6 sm:flex">
            <p className="flex items-center gap-2 text-white/85">
              <Clock aria-hidden className="h-4 w-4 text-sky-accent" />
              {SITE_HOURS.weekdays} · {SITE_HOURS.emergency}
            </p>
            <a
              href={SITE_CONTACT.emailHref}
              className="hidden items-center gap-2 text-white/85 hover:text-white lg:flex"
            >
              <Mail aria-hidden className="h-4 w-4 text-sky-accent" />
              {SITE_CONTACT.email}
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-sand-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="shell flex h-16 items-center justify-between gap-4 md:h-20">
          <Link href="/" className="flex items-center gap-3" onClick={closeMenu}>
            <Image
              src="/logo.png"
              alt=""
              width={44}
              height={44}
              className="h-10 w-10 rounded-lg md:h-11 md:w-11"
              priority
            />
            <span className="leading-tight">
              <span className="block font-display text-lg font-semibold text-navy-900">OCHospitalBeds</span>
              <span className="block text-xs text-ink-muted md:text-sm">Hospital Bed Rentals</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1 lg:gap-2">
              {NAV_LINKS.map((link) => {
                const active = isActive(pathname, link.href)
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative rounded-full px-4 py-2 font-display text-[0.95rem] font-medium transition-colors ${
                        active ? "bg-brand-50 text-brand-800" : "text-navy-900 hover:bg-sand-100"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={SITE_CONTACT.phoneHref} className="btn btn-primary btn-sm hidden lg:inline-flex">
              <Phone aria-hidden className="h-4 w-4" />
              {SITE_CONTACT.phoneDisplay}
            </a>
            {/* Tablet only: phones have the bottom call bar, desktops the full button. */}
            <a
              href={SITE_CONTACT.phoneHref}
              className="hidden h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-white md:inline-flex lg:hidden"
              aria-label={`Call ${SITE_CONTACT.phoneDisplay}`}
            >
              <Phone aria-hidden className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sand-300 text-navy-900 md:hidden"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div id="mobile-menu" hidden={!isMenuOpen} className="border-t border-sand-200 bg-white md:hidden">
          <nav aria-label="Mobile" className="shell py-3">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => {
                const active = isActive(pathname, link.href)
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-12 items-center rounded-xl px-3 font-display text-lg font-medium ${
                        active ? "bg-brand-50 text-brand-800" : "text-navy-900"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
            <div className="mt-3 grid gap-2 border-t border-sand-200 pt-4 pb-2">
              <a href={SITE_CONTACT.phoneHref} className="btn btn-primary w-full">
                <Phone aria-hidden className="h-4 w-4" />
                Call {SITE_CONTACT.phoneDisplay}
              </a>
              <a href={SITE_CONTACT.emailHref} className="btn btn-secondary w-full">
                <Mail aria-hidden className="h-4 w-4" />
                Email us
              </a>
              <p className="mt-1 text-center text-sm text-ink-muted">
                {SITE_HOURS.weekdays} · {SITE_HOURS.emergency}
              </p>
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}
