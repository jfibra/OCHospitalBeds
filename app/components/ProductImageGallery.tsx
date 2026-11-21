"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Expand } from "lucide-react"
import ImageZoom from "./ImageZoom"
import type { ProductImage } from "@/lib/products"

interface ProductImageGalleryProps {
  images: ProductImage[]
  productName: string
  productHref?: string
  productLinkLabel?: string
  sizes?: string
  showThumbnails?: boolean
}

// On touch screens the arrows are always visible; with a mouse they appear on hover or keyboard focus.
const arrowClass =
  "absolute top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow-md ring-1 ring-sand-200 transition-opacity hover:bg-white pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-within:opacity-100"

export default function ProductImageGallery({
  images,
  productName,
  productHref,
  productLinkLabel,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px",
  showThumbnails = true,
}: ProductImageGalleryProps) {
  const [index, setIndex] = useState(0)
  const [isZoomOpen, setIsZoomOpen] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const count = images.length
  const current = images[index] ?? images[0]
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count)

  return (
    <div>
      <div
        className="group relative aspect-[4/3] overflow-hidden bg-white"
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0].clientX
        }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null || count < 2) return
          const deltaX = event.changedTouches[0].clientX - touchStartX.current
          if (Math.abs(deltaX) > 40) go(deltaX < 0 ? 1 : -1)
          touchStartX.current = null
        }}
      >
        <button
          type="button"
          onClick={() => setIsZoomOpen(true)}
          className="relative block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-inset"
          aria-label={`Open photo gallery for ${productName}`}
        >
          <Image src={current.src} alt={current.alt} fill sizes={sizes} className="object-contain p-4 sm:p-6" />
        </button>

        <button
          type="button"
          onClick={() => setIsZoomOpen(true)}
          className="absolute top-3 right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow-md ring-1 ring-sand-200 hover:bg-white"
          aria-label={`View larger photos of ${productName}`}
        >
          <Expand aria-hidden className="h-5 w-5" />
        </button>

        {count > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} className={`${arrowClass} left-3`} aria-label="Previous photo">
              <ChevronLeft aria-hidden className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => go(1)} className={`${arrowClass} right-3`} aria-label="Next photo">
              <ChevronRight aria-hidden className="h-5 w-5" />
            </button>
            <p
              aria-live="polite"
              className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-navy-900/80 px-2.5 py-1 text-xs font-semibold text-white"
            >
              <span className="sr-only">Photo </span>
              {index + 1} / {count}
            </p>
          </>
        )}
      </div>

      {showThumbnails && count > 1 && (
        <div
          role="group"
          aria-label={`${productName} photos`}
          className="flex gap-2 overflow-x-auto border-t border-sand-200 px-4 py-3"
        >
          {images.map((image, i) => (
            <button
              key={`${image.src}-${i}`}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}: ${image.alt}`}
              aria-current={i === index ? "true" : undefined}
              className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border bg-white transition-colors ${
                i === index ? "border-brand-600 ring-2 ring-brand-200" : "border-sand-200 hover:border-sand-300"
              }`}
            >
              <Image src={image.src} alt="" fill sizes="56px" className="object-contain p-1" />
            </button>
          ))}
        </div>
      )}

      {isZoomOpen && (
        <ImageZoom
          images={images}
          initialIndex={index}
          productName={productName}
          productHref={productHref}
          productLinkLabel={productLinkLabel}
          onClose={() => setIsZoomOpen(false)}
        />
      )}
    </div>
  )
}
