"use client";

import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="py-20 bg-ivory-dark/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-green-mate">
            Testimonios
          </span>
          <h2 className="mt-3 font-serif text-3xl text-charcoal sm:text-4xl">
            Lo que dicen nuestras clientas
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white p-8 border border-stone-100 transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < t.rating
                        ? "fill-gold text-gold"
                        : "text-stone-200"
                    }
                  />
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-stone-600">
                &ldquo;{t.text}&rdquo;
              </p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.1em] text-charcoal">
                {t.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
