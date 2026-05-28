"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"

const SLIDES = [
  { src: "/images/hero_slide_1.jpg", alt: "Premium Anime Figures Collection" },
  { src: "/images/hero_slide_2.jpg", alt: "Authentic Japanese Figures" },
  { src: "/images/hero_slide_3.jpg", alt: "Limited Edition Collectibles" },
  { src: "/images/hero_slide_4.jpg", alt: "Pre-order Latest Releases" },
  { src: "/images/hero_slide_5.jpg", alt: "Official Licensed Merchandise" },
]

export function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const goToSlide = useCallback((index: number) => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrent(index)
    setTimeout(() => setIsTransitioning(false), 1000)
  }, [isTransitioning])

  useEffect(() => {
    const timer = setInterval(() => {
      goToSlide((current + 1) % SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [current, goToSlide])

  return (
    <section className="relative w-full h-[calc(100vh-70px)] overflow-hidden bg-primary">
      {SLIDES.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            i === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            className="object-cover"
            priority={i === 0}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
        </div>
      ))}

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              i === current
                ? "bg-accent w-8"
                : "bg-gray-400/60 hover:bg-gray-400"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
