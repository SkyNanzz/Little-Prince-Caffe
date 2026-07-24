"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const heroImages = [
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1600&q=80",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80",
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1600&q=80",
];

export default function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden">
      {/* Background Images */}
      {heroImages.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === currentImage ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${src})` }}
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 via-stone-950/40 to-stone-950/80" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 sm:px-6">
        <div className="animate-fade-in-up max-w-3xl">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-amber-200 bg-amber-900/40 backdrop-blur-sm rounded-full">
            Surabaya &bull; Since 2018
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-amber-50 leading-tight">
            The Little Prince
            <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-amber-200/90 mt-2 sm:mt-3">
              Coffee
            </span>
          </h1>

          <p className="mt-6 sm:mt-8 text-lg sm:text-xl md:text-2xl text-amber-50/80 font-light tracking-wide">
            &ldquo;Properly Caffeinated&rdquo;
          </p>

          <p className="mt-4 text-base sm:text-lg text-amber-50/60 max-w-md mx-auto leading-relaxed">
            A specialty coffee laboratory where every cup tells a story.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/reservation"
              className="w-full sm:w-auto px-8 py-3.5 bg-amber-700 hover:bg-amber-600 text-amber-50 text-base font-semibold rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-amber-900/30 active:scale-95 text-center"
            >
              Reserve a Table
            </Link>
            <Link
              href="/menu"
              className="w-full sm:w-auto px-8 py-3.5 border-2 border-amber-50/30 hover:border-amber-50/60 text-amber-50 text-base font-medium rounded-full transition-all duration-200 hover:bg-amber-50/10 active:scale-95 text-center"
            >
              Explore Our Menu
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-amber-50/30 flex items-start justify-center p-1.5">
            <div className="w-1 h-3 rounded-full bg-amber-50/60 animate-scroll-indicator" />
          </div>
        </div>
      </div>

      {/* Image indicators */}
      <div className="absolute bottom-24 right-4 sm:right-8 flex flex-col gap-2 z-20">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentImage(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === currentImage ? "bg-amber-400 h-4" : "bg-amber-50/40 hover:bg-amber-50/60"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
