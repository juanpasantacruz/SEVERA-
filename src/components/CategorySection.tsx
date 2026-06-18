import Link from "next/link";
import Image from "next/image";
import type { Category } from "@/lib/types";
import { categories } from "@/lib/data";

const iconMap: Record<string, string> = {
  anillos: "💍",
  collares: "📿",
  pulseras: "✨",
  aretes: "💎",
  sets: "🎀",
  "ediciones-especiales": "🏆",
};

export default function CategorySection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-500">
            Categorías
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-charcoal-800 sm:text-4xl">
            Explora por tipo de joya
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-charcoal-500">
            Desde anillos de compromiso hasta ediciones limitadas, cada pieza
            está diseñada para ser tan única como quien la lleva.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/productos?categoria=${category.slug}`}
              className="group relative overflow-hidden rounded-xl bg-charcoal-50 transition-all duration-300 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-white">
                  {category.name}
                </h3>
                <p className="mt-1 text-sm text-white/80 line-clamp-1">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
