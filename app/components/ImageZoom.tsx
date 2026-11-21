"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react"
import { createPortal } from "react-dom"

interface ProductImage {
  src: string
  alt: string
  caption?: string
}

interface ImageZoomProps {
  images: ProductImage[]
  initialIndex: number
  productName: string
  productHref?: string
  productLinkLabel?: string
  onClose: () => void
}

export default function ImageZoom({
  images,
  initialIndex,
  productName,
  productHref,
  productLinkLabel = "Go to product page",
  onClose,
}: ImageZoomProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [scale, setScale] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [mounted, setMounted] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  const currentImage = images[currentIndex] ?? images[0]

  useEffect(() => {
    setMounted(true)
    document.body.style.overflow = "hidden"

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [])

  const zoomIn = () => {
    setScale((prev) => Math.min(prev * 1.5, 4))
  }

  const zoomOut = () => {
    setScale((prev) => {
      const next = Math.max(prev / 1.5, 1)
      if (next === 1) setPosition({ x: 0, y: 0 })
      return next
    })
  }

  const resetZoom = () => {
    setScale(1)
    setPosition({ x: 0, y: 0 })
  }

  const selectImage = (nextIndex: number) => {
    setCurrentIndex((nextIndex + images.length) % images.length)
    resetZoom()
  }

  const nextImage = () => {
    if (images.length > 1) selectImage(currentIndex + 1)
  }

  const prevImage = () => {
    if (images.length > 1) selectImage(currentIndex - 1)
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          onClose()
          break
        case "ArrowLeft":
          if (images.length > 1) {
            setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
            setScale(1)
            setPosition({ x: 0, y: 0 })
          }
          break
        case "ArrowRight":
          if (images.length > 1) {
            setCurrentIndex((prev) => (prev + 1) % images.length)
            setScale(1)
            setPosition({ x: 0, y: 0 })
          }
          break
        case "+":
        case "=":
          setScale((prev) => Math.min(prev * 1.5, 4))
          break
        case "-":
          setScale((prev) => {
            const next = Math.max(prev / 1.5, 1)
            if (next === 1) setPosition({ x: 0, y: 0 })
            return next
          })
          break
        case "0":
          setScale(1)
          setPosition({ x: 0, y: 0 })
          break
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [images.length, onClose])

  const handleMouseDown = (e: React.MouseEvent) => {
    if (scale > 1) {
      setIsDragging(true)
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && scale > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    if (e.deltaY < 0) {
      zoomIn()
    } else {
      zoomOut()
    }
  }

  if (!mounted) return null

  const modal = (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${productName} photo gallery`}
    >
      {/* Top Bar */}
      <div className="z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/60 px-4 py-3 sm:px-6 sm:py-4">
        <div className="min-w-0 flex-1 text-white">
          <p className="truncate font-display text-base font-semibold sm:text-lg">{productName}</p>
          <p className="truncate text-xs text-white/75 sm:text-sm">
            {currentImage.caption || currentImage.alt}
            {images.length > 1 ? ` · ${currentIndex + 1} / ${images.length}` : ""}
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {productHref && (
            <Link
              href={productHref}
              onClick={onClose}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 font-display text-sm font-semibold text-white transition-colors hover:bg-brand-500"
            >
              {productLinkLabel}
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          )}

          <div className="hidden items-center gap-1 rounded-full bg-white/10 p-1 sm:flex">
            <button
              type="button"
              onClick={zoomOut}
              disabled={scale <= 1}
              className="rounded-full p-2 text-white transition-colors hover:bg-white/15 disabled:opacity-40"
              aria-label="Zoom out"
              title="Zoom out (-)"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="min-w-[3.25rem] text-center text-xs font-semibold text-white">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={zoomIn}
              disabled={scale >= 4}
              className="rounded-full p-2 text-white transition-colors hover:bg-white/15 disabled:opacity-40"
              aria-label="Zoom in"
              title="Zoom in (+)"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            {scale > 1 && (
              <button
                type="button"
                onClick={resetZoom}
                className="rounded-full p-2 text-white transition-colors hover:bg-white/15"
                aria-label="Reset zoom"
                title="Reset zoom (0)"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close lightbox"
            title="Close (Esc)"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
        onTouchStart={(event) => {
          if (scale === 1) touchStartX.current = event.touches[0].clientX
        }}
        onTouchEnd={(event) => {
          if (scale !== 1 || touchStartX.current === null || images.length < 2) return
          const deltaX = event.changedTouches[0].clientX - touchStartX.current
          if (Math.abs(deltaX) > 40) {
            if (deltaX < 0) nextImage()
            else prevImage()
          }
          touchStartX.current = null
        }}
      >
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevImage}
              className="absolute top-1/2 left-3 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white ring-1 ring-white/20 transition-colors hover:bg-black/80 sm:left-6"
              aria-label="Previous image"
              title="Previous image (←)"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              className="absolute top-1/2 right-3 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white ring-1 ring-white/20 transition-colors hover:bg-black/80 sm:right-6"
              aria-label="Next image"
              title="Next image (→)"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}

        <div
          ref={imageRef}
          className={`relative transition-transform duration-200 ease-out ${
            scale > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"
          }`}
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
          onClick={() => {
            if (scale === 1) zoomIn()
          }}
        >
          <Image
            src={currentImage.src || "/placeholder.svg"}
            alt={currentImage.alt}
            width={1200}
            height={900}
            className="max-h-[72vh] max-w-[88vw] rounded-xl bg-white object-contain p-2 sm:max-h-[75vh] sm:max-w-[82vw]"
            priority
          />
        </div>
      </div>

      {/* Bottom Thumbnail Strip */}
      {images.length > 1 && (
        <div className="z-20 border-t border-white/10 bg-black/70 px-4 py-3">
          <div className="mx-auto flex max-w-3xl items-center justify-center gap-2 overflow-x-auto">
            {images.map((image, i) => (
              <button
                key={`${image.src}-${i}`}
                type="button"
                onClick={() => selectImage(i)}
                aria-label={`View photo ${i + 1}: ${image.alt}`}
                aria-current={i === currentIndex ? "true" : undefined}
                className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 bg-white transition-all sm:h-16 sm:w-16 ${
                  i === currentIndex
                    ? "border-brand-500 ring-2 ring-brand-400/60"
                    : "border-transparent opacity-65 hover:opacity-100"
                }`}
              >
                <Image src={image.src} alt="" fill sizes="64px" className="object-contain p-1" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )

  return createPortal(modal, document.body)
}
