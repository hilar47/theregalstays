"use client";

import { useEffect, useState } from "react";

type Slide = {
  src: string;
  alt: string;
};

type Props = {
  slides: Slide[];
  intervalMs?: number;
  children: React.ReactNode;
};

export function HeroSlider({ slides, intervalMs = 6000, children }: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [slides.length, intervalMs]);

  return (
    <section className="relative h-[70vh] min-h-[480px] flex items-center justify-center text-white overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 bg-cover bg-center hero-kenburns transition-opacity duration-1000 ease-in-out ${
            i === index ? "opacity-100 z-[1]" : "opacity-0 z-0"
          }`}
          style={{ backgroundImage: `url('${slide.src}')` }}
          role="img"
          aria-label={slide.alt}
          aria-hidden={i !== index}
        />
      ))}
      <div className="absolute inset-0 hero-overlay z-[2]" />
      <div className="relative z-10 text-center px-4 max-w-3xl">{children}</div>

      {slides.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-8 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
