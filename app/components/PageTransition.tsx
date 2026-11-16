"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

export default function PageTransition() {
  const pathname = usePathname()

  useEffect(() => {
    // For #anchor links such as /products#mattresses, make sure the target is
    // in view once the page is interactive; otherwise start at the top.
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) {
      document.getElementById(id)?.scrollIntoView({ block: "start" })
      return
    }
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
