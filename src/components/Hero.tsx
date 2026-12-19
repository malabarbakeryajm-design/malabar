"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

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

      {/* Animated Editorial Text Overlay on Second Slide */}
      <AnimatePresence>
        {currentIndex === 1 && (
          <motion.div
            key="slide-2-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute inset-0 z-[3] flex items-center justify-center px-6 pointer-events-none"
          >
            <div className="text-center max-w-3xl mx-auto px-6 py-8 rounded-2xl bg-[#1A110E]/45 backdrop-blur-[2px]">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="flex items-center justify-center gap-3 md:gap-4 mb-3 md:mb-4"
              >
                <span className="w-8 md:w-12 h-[1px] bg-[#D49A35]" />
                <span className="text-[10px] md:text-xs tracking-[0.26em] uppercase text-[#EAD8C5] font-medium">
                  Every Day We Bake
                </span>
                <span className="w-8 md:w-12 h-[1px] bg-[#D49A35]" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-[#F8F1E8] font-normal tracking-tight mb-3 md:mb-4 drop-shadow-md"
              >
                Freshly Baked Bread
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="font-serif text-sm sm:text-base md:text-xl text-[#EAD8C5]/95 font-light leading-relaxed max-w-xl mx-auto drop-shadow"
              >
                Crafted with the finest ingredients, baked fresh daily
                <br className="hidden sm:inline" /> for a naturally delicious experience.
              </motion.p>
            </div>
          </motion.div>
        )}

        {currentIndex === 2 && (
          <motion.div
            key="slide-3-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute inset-0 z-[3] flex items-center justify-center px-6 pointer-events-none"
          >
            <div className="text-center max-w-3xl mx-auto px-6 py-8 rounded-2xl bg-[#1A110E]/45 backdrop-blur-[2px]">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="flex items-center justify-center gap-3 md:gap-4 mb-3 md:mb-4"
              >
                <span className="w-8 md:w-12 h-[1px] bg-[#D49A35]" />
                <span className="text-[10px] md:text-xs tracking-[0.26em] uppercase text-[#EAD8C5] font-medium">
                  Authentic Flavours
                </span>
                <span className="w-8 md:w-12 h-[1px] bg-[#D49A35]" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-[#F8F1E8] font-normal tracking-tight mb-3 md:mb-4 drop-shadow-md"
              >
                Savouries, Cakes &amp; Tea
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="font-serif text-sm sm:text-base md:text-xl text-[#EAD8C5]/95 font-light leading-relaxed max-w-xl mx-auto drop-shadow"
              >
                Crispy samosas, flaky puffs, and freshly baked treats
                <br className="hidden sm:inline" /> crafted to bring every table together.
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Cinematic Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/75 via-transparent to-brand-dark/40 pointer-events-none z-[2]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(26,17,14,0.45)_100%)] pointer-events-none z-[2]" />
    </section>
  );
}
