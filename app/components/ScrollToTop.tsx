"use client"

import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 600)
    window.addEventListener("scroll", toggleVisibility, { passive: true })
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  if (!isVisible) return null

  return (
    <button
      type="button"
      // Uses the page's CSS scroll-behavior, so it jumps instantly for reduced-motion users.
      onClick={() => window.scrollTo({ top: 0 })}
      // Hidden on phones, where it would cover content next to the call bar.
      className="fixed right-8 bottom-8 z-40 hidden h-12 w-12 items-center justify-center rounded-full border border-sand-300 bg-white text-navy-900 shadow-lg hover:bg-sand-50 md:inline-flex"
      aria-label="Back to top"
    >
      <ArrowUp aria-hidden className="h-5 w-5" />
    </button>
  )
}
