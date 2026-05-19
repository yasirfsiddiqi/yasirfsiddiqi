'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'

interface ImageGalleryProps {
  images: string[]
  alt: string
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 4l14 14M18 4L4 18" />
    </svg>
  )
}

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {direction === 'left' ? <path d="M14 5l-7 6 7 6" /> : <path d="M8 5l7 6-7 6" />}
    </svg>
  )
}

export default function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  const prev = useCallback(() => {
    setLightboxIndex((i) => (i !== null ? (i - 1 + images.length) % images.length : null))
  }, [images.length])

  const next = useCallback(() => {
    setLightboxIndex((i) => (i !== null ? (i + 1) % images.length : null))
  }, [images.length])

  useEffect(() => {
    if (lightboxIndex === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [lightboxIndex, closeLightbox, prev, next])

  if (!images || images.length === 0) return null

  const [primary, ...rest] = images

  return (
    <>
      <div className="grid grid-cols-4 grid-rows-2 gap-2 rounded-xl overflow-hidden aspect-[16/7]">
        {/* Primary image — spans 2 cols and both rows */}
        <button
          onClick={() => setLightboxIndex(0)}
          className="col-span-2 row-span-2 relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust focus-visible:ring-inset"
          aria-label={`View photo 1 of ${alt}`}
        >
          <Image
            src={primary}
            alt={`${alt} — photo 1`}
            fill
            className="object-cover hover:scale-105 transition-transform duration-300"
            sizes="(min-width: 1024px) 40vw, 60vw"
            priority
          />
        </button>

        {/* Secondary images — up to 4 in 2x2 grid */}
        {rest.slice(0, 4).map((src, idx) => (
          <button
            key={src}
            onClick={() => setLightboxIndex(idx + 1)}
            className="relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust focus-visible:ring-inset"
            aria-label={`View photo ${idx + 2} of ${alt}`}
          >
            <Image
              src={src}
              alt={`${alt} — photo ${idx + 2}`}
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
              sizes="(min-width: 1024px) 20vw, 30vw"
            />
            {/* "X more" overlay on last visible thumbnail if more exist */}
            {idx === 3 && images.length > 5 && (
              <div className="absolute inset-0 bg-offblack/60 flex items-center justify-center">
                <span className="text-white font-semibold text-lg">+{images.length - 5}</span>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-offblack/95"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo gallery: ${alt}`}
        >
          {/* Backdrop close */}
          <div className="absolute inset-0" onClick={closeLightbox} aria-hidden="true" />

          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-10 p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Close gallery"
          >
            <CloseIcon />
          </button>

          {/* Counter */}
          <p className="absolute top-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            {lightboxIndex + 1} / {images.length}
          </p>

          {/* Prev */}
          {images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); prev() }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Previous photo"
            >
              <ChevronIcon direction="left" />
            </button>
          )}

          {/* Image */}
          <div className="relative w-full max-w-5xl mx-16 aspect-[16/10]">
            <Image
              src={images[lightboxIndex]}
              alt={`${alt} — photo ${lightboxIndex + 1}`}
              fill
              className="object-contain"
              sizes="90vw"
              priority
            />
          </div>

          {/* Next */}
          {images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); next() }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Next photo"
            >
              <ChevronIcon direction="right" />
            </button>
          )}

          {/* Thumbnail strip */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 px-4 overflow-x-auto">
              {images.map((src, idx) => (
                <button
                  key={src}
                  onClick={(e) => { e.stopPropagation(); setLightboxIndex(idx) }}
                  className={`relative w-14 h-10 flex-shrink-0 rounded overflow-hidden border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    idx === lightboxIndex ? 'border-rust opacity-100' : 'border-transparent opacity-50 hover:opacity-80'
                  }`}
                  aria-label={`Go to photo ${idx + 1}`}
                  aria-current={idx === lightboxIndex}
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  )
}
