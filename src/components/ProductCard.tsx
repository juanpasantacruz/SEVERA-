"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);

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
          <Badge variant="warning" className="absolute top-3 right-3">
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </Badge>
        )}
        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/5" />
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
