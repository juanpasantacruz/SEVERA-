"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Heart } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { useWishlistStore } from "@/lib/wishlist-store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const toggleItem = useWishlistStore((s) => s.toggleItem);
  const isFavorite = useWishlistStore((s) => s.isFavorite(product.id));

  return (
    <div className="group flex flex-col bg-white transition-all duration-300 hover:shadow-lg">
      <Link
        href={`/productos/${product.slug}`}
        className="relative aspect-square overflow-hidden bg-stone-50"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {product.isNew && (
          <Badge variant="gold" className="absolute top-3 left-3">
            Nuevo
          </Badge>
        )}
        {product.originalPrice && (
          <Badge variant="warning" className="absolute bottom-3 left-3">
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </Badge>
        )}
        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/5" />

        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleItem(product);
          }}
          className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm transition-all duration-300 hover:bg-white hover:scale-110 cursor-pointer"
          aria-label={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
        >
          <Heart
            size={16}
            className={`transition-all duration-300 ${
              isFavorite
                ? "fill-gold text-gold"
                : "text-stone-500 group-hover:text-stone-700"
            }`}
          />
        </button>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link
          href={`/productos/${product.slug}`}
          className="text-xs uppercase tracking-[0.1em] text-stone-400 transition-colors hover:text-green-mate"
        >
          {product.category.name}
        </Link>
        <Link
          href={`/productos/${product.slug}`}
          className="mt-1.5 text-sm font-medium text-charcoal transition-colors hover:text-green-mate"
        >
          {product.name}
        </Link>

        <div className="mt-auto flex items-center justify-between pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-charcoal">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-stone-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

        <Button
          variant="primary"
          size="sm"
          className="mt-3 w-full opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
          onClick={() => addItem(product)}
        >
          <ShoppingBag size={14} className="mr-2" />
          Agregar
        </Button>
      </div>
    </div>
  );
}
