"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full h-screen h-[100dvh] overflow-hidden bg-brand-dark">
      {/* Mobile Portrait Hero Image */}
      <div className="block md:hidden absolute inset-0 z-0">
        <Image
          src="/images/hero-mobile.webp"
          alt="Malabar Bakery"
          fill
          priority
          loading="eager"
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Desktop Landscape Hero Image */}
      <div className="hidden md:block absolute inset-0 z-0">
        <Image
          src="/images/hero-desktop.webp"
          alt="Malabar Bakery"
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
