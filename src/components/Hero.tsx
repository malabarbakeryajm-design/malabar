"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const DESKTOP_IMAGES = [
  { src: "/images/hero-desktop.webp", alt: "Malabar Bakery Signature Spread" },
  { src: "/images/hero-desktop-2.webp", alt: "Malabar Bakery Master Craft" },
];

const MOBILE_IMAGES = [
  { src: "/images/hero-mobile.webp", alt: "Malabar Bakery Signature Spread" },
  { src: "/images/hero-mobile-2.webp", alt: "Malabar Bakery Master Craft" },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === 0 ? 1 : 0));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-screen h-[100dvh] overflow-hidden bg-brand-dark">
      {/* Mobile Portrait Hero Slideshow */}
      <div className="block md:hidden absolute inset-0 z-0">
        {MOBILE_IMAGES.map((img, idx) => (
          <div
            key={img.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              activeIndex === idx ? "opacity-100" : "opacity-0"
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
      <div className="hidden md:block absolute inset-0 z-0">
        {DESKTOP_IMAGES.map((img, idx) => (
          <div
            key={img.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              activeIndex === idx ? "opacity-100" : "opacity-0"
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
