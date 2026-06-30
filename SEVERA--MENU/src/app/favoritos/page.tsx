"use client";

import Link from "next/link";
import { Heart, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { useWishlistStore } from "@/lib/wishlist-store";
import { Button } from "@/components/ui/button";

export default function FavoritesPage() {
  const items = useWishlistStore((s) => s.items);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="mx-auto max-w-7xl px-6 pt-32 pb-20 min-h-screen">
      <div className="mb-10">
        <Link
          href="/productos"
          className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-stone-400 transition-colors hover:text-green-mate"
        >
          <ArrowLeft size={14} /> Seguir comprando
        </Link>
        <div className="mt-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
            Wishlist
          </span>
          <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
            Tus favoritos
          </h1>
          <p className="mt-2 text-sm text-stone-500">
            {items.length === 0
              ? "Aún no has guardado ninguna pieza."
              : `${items.length} pieza${items.length !== 1 ? "s" : ""} guardada${items.length !== 1 ? "s" : ""}`}
          </p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-stone-100 mb-6">
            <Heart size={24} className="text-stone-300" />
          </div>
          <p className="text-sm text-stone-500 max-w-xs">
            Explora nuestra colección y guarda tus piezas favoritas para encontrarlas fácilmente.
          </p>
          <Button variant="primary" size="lg" className="mt-8" asChild>
            <Link href="/productos">Explorar colección</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((product, i) => (
            <div
              key={product.id}
              className={`transition-all duration-700 delay-${(i % 4) * 100} ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
