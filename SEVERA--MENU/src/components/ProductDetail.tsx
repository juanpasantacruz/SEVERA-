"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Shield, Truck, RotateCcw } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const imageRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((s) => s.addItem);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const handleAddToCart = () => {
    addItem(product, quantity);
    setQuantity(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Image gallery */}
        <div className="space-y-4">
          <div
            ref={imageRef}
            className="relative aspect-square overflow-hidden bg-stone-50 cursor-crosshair"
            onMouseEnter={() => setZoomed(true)}
            onMouseLeave={() => setZoomed(false)}
            onMouseMove={handleMouseMove}
          >
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              className={`object-cover transition-transform duration-300 ${
                zoomed ? "scale-150" : "scale-100"
              }`}
              style={
                zoomed
                  ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` }
                  : undefined
              }
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {product.isNew && (
              <Badge variant="gold" className="absolute top-4 left-4">
                Nuevo
              </Badge>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative h-20 w-20 overflow-hidden border-2 transition-all cursor-pointer ${
                    selectedImage === i
                      ? "border-green-mate"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product info */}
        <div className="flex flex-col justify-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-mate">
            {product.category.name}
          </p>
          <h1 className="mt-3 font-serif text-3xl text-charcoal sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-charcoal">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-stone-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <Separator className="my-6 bg-stone-200" />

          <p className="text-sm leading-relaxed text-stone-600">
            {product.description}
          </p>

          <div className="mt-6 space-y-3">
            <div className="flex gap-2">
              <span className="text-xs font-medium uppercase tracking-[0.1em] text-stone-400 w-24">
                Materiales
              </span>
              <span className="text-sm text-charcoal">
                {product.materials.join(", ")}
              </span>
            </div>
            <div className="flex gap-2">
              <span className="text-xs font-medium uppercase tracking-[0.1em] text-stone-400 w-24">
                Disponibilidad
              </span>
              <span
                className={`text-sm font-medium ${
                  product.availability ? "text-green-dark" : "text-red-500"
                }`}
              >
                {product.availability ? "En existencia" : "Agotado"}
              </span>
            </div>
          </div>

          <Separator className="my-6 bg-stone-200" />

          {product.availability && (
            <>
              <div className="flex items-center gap-4">
                <span className="text-xs font-medium uppercase tracking-[0.1em] text-stone-400">
                  Cantidad
                </span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="flex h-10 w-10 items-center justify-center border border-stone-200 text-stone-600 transition-colors hover:border-green-mate hover:text-green-mate cursor-pointer"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-8 text-center text-lg font-medium">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="flex h-10 w-10 items-center justify-center border border-stone-200 text-stone-600 transition-colors hover:border-green-mate hover:text-green-mate cursor-pointer"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              <Button
                variant="primary"
                size="xl"
                className="mt-6 w-full"
                onClick={handleAddToCart}
              >
                <ShoppingBag size={20} className="mr-2" />
                Agregar al carrito — {formatPrice(product.price * quantity)}
              </Button>
            </>
          )}

          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="flex flex-col items-center gap-2 bg-stone-50 p-4 text-center">
              <Truck size={18} className="text-green-mate" />
              <span className="text-[11px] text-stone-600 leading-relaxed">Envío gratis +$5,000</span>
            </div>
            <div className="flex flex-col items-center gap-2 bg-stone-50 p-4 text-center">
              <Shield size={18} className="text-green-mate" />
              <span className="text-[11px] text-stone-600 leading-relaxed">Autenticidad garantizada</span>
            </div>
            <div className="flex flex-col items-center gap-2 bg-stone-50 p-4 text-center">
              <RotateCcw size={18} className="text-green-mate" />
              <span className="text-[11px] text-stone-600 leading-relaxed">Devolución en 30 días</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
