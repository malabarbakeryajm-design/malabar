"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const DESKTOP_IMAGES = [
  { src: "/images/hero-desktop-1.webp", alt: "Malabar Bakery LLC — Taste. Tradition. Trust." },
  { src: "/images/hero-desktop-2.webp", alt: "Malabar Bakery — Authentic South Indian Breakfast" },
  { src: "/images/hero-desktop-3.webp", alt: "Malabar Bakery — Signature Savouries, Cakes & Tea" },
];

const MOBILE_IMAGES = [
  { src: "/images/hero-mobile-1.webp", alt: "Malabar Bakery LLC — Taste. Tradition. Trust." },
  { src: "/images/hero-mobile-2.webp", alt: "Malabar Bakery — Authentic South Indian Breakfast" },
  { src: "/images/hero-mobile-3.webp", alt: "Malabar Bakery — Signature Savouries, Cakes & Tea" },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DESKTOP_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentIndex = activeIndex % DESKTOP_IMAGES.length;

  return (
    <section className="relative w-full aspect-[3/4] md:aspect-auto md:h-screen md:h-[100dvh] overflow-hidden bg-[#1A110E]">
      {/* Mobile Portrait Hero Slideshow */}
      <div className="block md:hidden relative w-full h-full z-0">
        {MOBILE_IMAGES.map((img, idx) => (
          <div
            key={img.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentIndex === idx ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority
              loading="eager"
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
        ))}
      </div>

      {/* Desktop Landscape Hero Slideshow */}
      <div className="hidden md:block relative w-full h-full z-0">
        {DESKTOP_IMAGES.map((img, idx) => (
          <div
            key={img.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentIndex === idx ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority
              loading="eager"
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
        ))}
      </div>

      {/* Subtle Cinematic Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/75 via-transparent to-brand-dark/40 pointer-events-none z-[2]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(26,17,14,0.45)_100%)] pointer-events-none z-[2]" />
    </section>
  );
}
