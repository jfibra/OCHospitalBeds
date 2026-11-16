"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { FileText, Mail, Phone } from "lucide-react"
import { SITE_CONTACT } from "@/lib/site"

/**
 * Phone-only bar fixed to the bottom of the screen so calling is always one
 * tap away. The footer adds matching bottom padding so nothing is covered.
 */
export default function MobileCallBar() {
  const pathname = usePathname()
  const onContactPage = pathname.startsWith("/contact")

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-sand-200 bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgb(15_42_71/0.2)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a href={SITE_CONTACT.phoneHref} className="btn btn-primary">
          <Phone aria-hidden className="h-4 w-4" />
          Call now
        </a>
        {onContactPage ? (
          <a href={SITE_CONTACT.emailHref} className="btn btn-secondary">
            <Mail aria-hidden className="h-4 w-4" />
            Email us
          </a>
        ) : (
          <Link href="/contact?type=quote" className="btn btn-secondary">
            <FileText aria-hidden className="h-4 w-4" />
            Get a quote
          </Link>
        )}
      </div>
    </div>
  )
}
