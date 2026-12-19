"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full aspect-[3/4] md:aspect-auto md:h-screen md:h-[100dvh] overflow-hidden bg-[#1A110E]">
      {/* Mobile Portrait Hero Image */}
      <div className="block md:hidden relative w-full h-full z-0">
        <Image
          src="/images/hero-mobile-1.webp"
          alt="Malabar Bakery LLC — Taste. Tradition. Trust."
          fill
          priority
          loading="eager"
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Desktop Landscape Hero Image */}
      <div className="hidden md:block relative w-full h-full z-0">
        <Image
          src="/images/hero-desktop-1.webp"
          alt="Malabar Bakery LLC — Taste. Tradition. Trust."
          fill
          priority
          loading="eager"
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Subtle Cinematic Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/75 via-transparent to-brand-dark/40 pointer-events-none z-[2]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(26,17,14,0.45)_100%)] pointer-events-none z-[2]" />
    </section>
  );
}
