"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
}

const SLIDES: Slide[] = [
  {
    image: "https://images.unsplash.com/photo-1758995115682-1452a1a9e35b?w=1920&q=80",
    title: "NO PASES\nDESAPERCIBIDA.",
    subtitle: "Piezas que hablan por ti. Una colección diseñada para quienes dejan huella.",
    cta: "EXPLORAR",
    href: "/productos",
  },
  {
    image: "https://images.unsplash.com/photo-1774110101478-bb066db7ccf0?w=1920&q=80",
    title: "LOS DETALLES HACEN\nLA DIFERENCIA.",
    subtitle: "Cada par de aretes cuenta una historia. Descubre la tuya.",
    cta: "VER ARETES",
    href: "/productos?categoria=aretes",
  },
  {
    image: "https://images.unsplash.com/photo-1723361656145-b481be3f9e05?w=1920&q=80",
    title: "COMPLETA\nTU PRESENCIA.",
    subtitle: "Sets cuidadosamente seleccionados para un look impecable de principio a fin.",
    cta: "VER CONJUNTOS",
    href: "/productos?categoria=sets",
  },
];

const AUTOPLAY_INTERVAL = 6000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 700);
    },
    [isTransitioning]
  );

  const next = useCallback(() => {
    goTo((current + 1) % SLIDES.length);
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            i === current ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        >
          <Image
            src={slide.image}
            alt={`Slide ${i + 1}`}
            fill
            className="object-cover"
            priority={i === 0}
            sizes="100vw"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/25 to-black/50" />

      {SLIDES.map((slide, i) => (
        <div
          key={`content-${i}`}
          className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-all duration-700 ease-in-out ${
            i === current
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-white/50">
            SEVERA
          </span>
          <h1 className="mt-6 whitespace-pre-line font-serif text-5xl leading-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
            {slide.title}
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
            {slide.subtitle}
          </p>
          <Button
            variant="gold"
            size="xl"
            className="mt-10 shadow-2xl shadow-black/10"
            asChild
          >
            <Link href={slide.href}>
              {slide.cta}
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </Button>
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-24 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
              i === current
                ? "w-10 bg-gold"
                : "w-1.5 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Ir a slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/40 animate-fade-in">
        <span className="text-[9px] font-semibold uppercase tracking-[0.3em]">Descubre</span>
        <ChevronDown size={16} className="animate-bounce" />
      </div>

      {/* Transition gradient to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ivory to-transparent pointer-events-none z-10" />
    </section>
  );
}
