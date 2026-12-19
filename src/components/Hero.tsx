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

function AnimatedWords({
  text,
  className,
  baseDelay = 0,
  stepDelay = 0.08,
}: {
  text: string;
  className?: string;
  baseDelay?: number;
  stepDelay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: baseDelay + idx * stepDelay, ease: "easeOut" }}
          className="inline-block mr-[0.28em] last:mr-0"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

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

      {/* Animated Logo & Word-by-Word Editorial Text Overlays */}
      <AnimatePresence mode="wait">
        {currentIndex === 0 && (
          <motion.div
            key="slide-1-logo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute inset-0 z-[3] flex flex-col items-center justify-center px-6 pointer-events-none"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[220px] sm:w-[290px] md:w-[360px] aspect-[2/1] drop-shadow-[0_12px_32px_rgba(0,0,0,0.85)]"
            >
              <Image
                src="/images/logo-transparent.webp"
                alt="Malabar Bakery LLC"
                fill
                priority
                className="object-contain"
                sizes="(max-width: 768px) 260px, 360px"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
              className="flex items-center justify-center gap-3 md:gap-4 mt-2 md:mt-3 drop-shadow-[0_2px_10px_rgba(26,17,14,0.95)]"
            >
              <span className="w-6 md:w-12 h-[1px] bg-gradient-to-r from-transparent to-[#E5A93B]" />
              <span className="text-[10px] sm:text-xs md:text-sm tracking-[0.34em] uppercase text-[#F8F1E8] font-medium">
                Taste &middot; Tradition &middot; Trust
              </span>
              <span className="w-6 md:w-12 h-[1px] bg-gradient-to-l from-transparent to-[#E5A93B]" />
            </motion.div>
          </motion.div>
        )}

        {currentIndex === 1 && (
          <motion.div
            key="slide-2-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute inset-0 z-[3] flex items-center justify-center px-6 pointer-events-none"
          >
            <div className="text-center max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center justify-center gap-3 md:gap-4 mb-4 md:mb-5 drop-shadow-[0_2px_10px_rgba(26,17,14,0.95)]"
              >
                <span className="w-8 md:w-14 h-[1px] bg-gradient-to-r from-transparent to-[#E5A93B]" />
                <span className="text-[10px] md:text-xs tracking-[0.34em] uppercase text-[#E5A93B] font-semibold">
                  Every Day We Bake
                </span>
                <span className="w-8 md:w-14 h-[1px] bg-gradient-to-l from-transparent to-[#E5A93B]" />
              </motion.div>

              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-[-0.02em] leading-[1.08] mb-4 md:mb-5 drop-shadow-[0_4px_22px_rgba(26,17,14,0.98)]">
                <AnimatedWords text="Authentic" className="text-[#FFFDF9]" baseDelay={0.22} stepDelay={0.12} />{" "}
                <AnimatedWords text="Breakfast." className="italic text-[#E5A93B]" baseDelay={0.36} stepDelay={0.12} />
              </h2>

              <p className="font-serif italic text-sm sm:text-base md:text-xl text-[#F8F1E8]/95 font-light tracking-wide leading-relaxed max-w-xl mx-auto drop-shadow-[0_2px_14px_rgba(26,17,14,0.98)]">
                <AnimatedWords
                  text="Traditional Idly, Dosa, Appam, Idiyappam, Parotta and Chapati crafted fresh every morning."
                  baseDelay={0.6}
                  stepDelay={0.05}
                />
              </p>
            </div>
          </motion.div>
        )}

        {currentIndex === 2 && (
          <motion.div
            key="slide-3-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute inset-0 z-[3] flex items-center justify-center px-6 pointer-events-none"
          >
            <div className="text-center max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center justify-center gap-3 md:gap-4 mb-4 md:mb-5 drop-shadow-[0_2px_10px_rgba(26,17,14,0.95)]"
              >
                <span className="w-8 md:w-14 h-[1px] bg-gradient-to-r from-transparent to-[#E5A93B]" />
                <span className="text-[10px] md:text-xs tracking-[0.34em] uppercase text-[#E5A93B] font-semibold">
                  Authentic Flavours
                </span>
                <span className="w-8 md:w-14 h-[1px] bg-gradient-to-l from-transparent to-[#E5A93B]" />
              </motion.div>

              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-[-0.02em] leading-[1.08] mb-4 md:mb-5 drop-shadow-[0_4px_22px_rgba(26,17,14,0.98)]">
                <AnimatedWords text="Savouries," className="text-[#FFFDF9]" baseDelay={0.22} stepDelay={0.12} />{" "}
                <AnimatedWords text="Cakes & Tea." className="italic text-[#E5A93B]" baseDelay={0.36} stepDelay={0.12} />
              </h2>

              <p className="font-serif italic text-sm sm:text-base md:text-xl text-[#F8F1E8]/95 font-light tracking-wide leading-relaxed max-w-xl mx-auto drop-shadow-[0_2px_14px_rgba(26,17,14,0.98)]">
                <AnimatedWords
                  text="Crispy samosas, flaky puffs, and freshly baked treats crafted to bring every table together."
                  baseDelay={0.6}
                  stepDelay={0.05}
                />
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Logo & Word-by-Word Editorial Text Overlays */}
      <AnimatePresence mode="wait">
        {currentIndex === 0 && (
          <motion.div
            key="slide-1-logo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute inset-0 z-[3] flex flex-col items-center justify-center px-6 pointer-events-none"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[220px] sm:w-[290px] md:w-[360px] aspect-[2/1] drop-shadow-[0_12px_32px_rgba(0,0,0,0.85)]"
            >
              <Image
                src="/images/logo-transparent.webp"
                alt="Malabar Bakery LLC"
                fill
                priority
                className="object-contain"
                sizes="(max-width: 768px) 260px, 360px"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
              className="flex items-center justify-center gap-3 md:gap-4 mt-2 md:mt-3 drop-shadow-[0_2px_10px_rgba(26,17,14,0.95)]"
            >
              <span className="w-6 md:w-12 h-[1px] bg-gradient-to-r from-transparent to-[#E5A93B]" />
              <span className="text-[10px] sm:text-xs md:text-sm tracking-[0.34em] uppercase text-[#F8F1E8] font-medium">
                Taste &middot; Tradition &middot; Trust
              </span>
              <span className="w-6 md:w-12 h-[1px] bg-gradient-to-l from-transparent to-[#E5A93B]" />
            </motion.div>
          </motion.div>
        )}

        {currentIndex === 1 && (
          <motion.div
            key="slide-2-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute inset-0 z-[3] flex items-center justify-center px-6 pointer-events-none"
          >
            <div className="text-center max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center justify-center gap-3 md:gap-4 mb-4 md:mb-5 drop-shadow-[0_2px_10px_rgba(26,17,14,0.95)]"
              >
                <span className="w-8 md:w-14 h-[1px] bg-gradient-to-r from-transparent to-[#E5A93B]" />
                <span className="text-[10px] md:text-xs tracking-[0.34em] uppercase text-[#E5A93B] font-semibold">
                  Every Day We Bake
                </span>
                <span className="w-8 md:w-14 h-[1px] bg-gradient-to-l from-transparent to-[#E5A93B]" />
              </motion.div>

              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-[-0.02em] leading-[1.08] mb-4 md:mb-5 drop-shadow-[0_4px_22px_rgba(26,17,14,0.98)]">
                <AnimatedWords text="Authentic" className="text-[#FFFDF9]" baseDelay={0.22} stepDelay={0.12} />{" "}
                <AnimatedWords text="Breakfast." className="italic text-[#E5A93B]" baseDelay={0.36} stepDelay={0.12} />
              </h2>

              <p className="font-serif italic text-sm sm:text-base md:text-xl text-[#F8F1E8]/95 font-light tracking-wide leading-relaxed max-w-xl mx-auto drop-shadow-[0_2px_14px_rgba(26,17,14,0.98)]">
                <AnimatedWords
                  text="Traditional Idly, Dosa, Appam, Idiyappam, Parotta and Chapati crafted fresh every morning."
                  baseDelay={0.6}
                  stepDelay={0.05}
                />
              </p>
            </div>
          </motion.div>
        )}

        {currentIndex === 2 && (
          <motion.div
            key="slide-3-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute inset-0 z-[3] flex items-center justify-center px-6 pointer-events-none"
          >
            <div className="text-center max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center justify-center gap-3 md:gap-4 mb-4 md:mb-5 drop-shadow-[0_2px_10px_rgba(26,17,14,0.95)]"
              >
                <span className="w-8 md:w-14 h-[1px] bg-gradient-to-r from-transparent to-[#E5A93B]" />
                <span className="text-[10px] md:text-xs tracking-[0.34em] uppercase text-[#E5A93B] font-semibold">
                  Authentic Flavours
                </span>
                <span className="w-8 md:w-14 h-[1px] bg-gradient-to-l from-transparent to-[#E5A93B]" />
              </motion.div>

              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-[-0.02em] leading-[1.08] mb-4 md:mb-5 drop-shadow-[0_4px_22px_rgba(26,17,14,0.98)]">
                <AnimatedWords text="Savouries," className="text-[#FFFDF9]" baseDelay={0.22} stepDelay={0.12} />{" "}
                <AnimatedWords text="Cakes & Tea." className="italic text-[#E5A93B]" baseDelay={0.36} stepDelay={0.12} />
              </h2>

              <p className="font-serif italic text-sm sm:text-base md:text-xl text-[#F8F1E8]/95 font-light tracking-wide leading-relaxed max-w-xl mx-auto drop-shadow-[0_2px_14px_rgba(26,17,14,0.98)]">
                <AnimatedWords
                  text="Crispy samosas, flaky puffs, and freshly baked treats crafted to bring every table together."
                  baseDelay={0.6}
                  stepDelay={0.05}
                />
              </p>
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
