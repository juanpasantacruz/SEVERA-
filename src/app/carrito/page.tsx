"use client";

import Link from "next/link";
import Image from "next/image";
import { X, Plus, Minus, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal, getShipping, getTotal } =
    useCartStore();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <ShoppingBag size={64} className="mx-auto text-stone-300" />
        <h1 className="mt-6 font-serif text-3xl text-charcoal">
          Tu carrito está vacío
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          Agrega productos para continuar con tu compra.
        </p>
        <Button variant="primary" size="lg" className="mt-6" asChild>
          <Link href="/productos">Explorar productos</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <Link
        href="/productos"
        className="mb-8 inline-flex items-center gap-2 text-sm text-stone-500 transition-colors hover:text-green-mate"
      >
        <ArrowLeft size={16} />
        Seguir comprando
      </Link>

      <h1 className="font-serif text-3xl text-charcoal">Carrito de compras</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.product.id}
              className="flex gap-4 bg-white border border-stone-100 p-4"
            >
              <Link
                href={`/productos/${item.product.slug}`}
                className="relative h-24 w-24 shrink-0 overflow-hidden bg-stone-50"
              >
                <Image
                  src={item.product.images[0]}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between">
                  <div>
                    <Link
                      href={`/productos/${item.product.slug}`}
                      className="text-sm font-medium text-charcoal transition-colors hover:text-green-mate"
                    >
                      {item.product.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-stone-400">
                      {item.product.category.name}
                    </p>
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="p-1 text-stone-300 transition-colors hover:text-red-500 cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="flex h-8 w-8 items-center justify-center border border-stone-200 text-stone-600 transition-colors hover:border-green-mate hover:text-green-mate cursor-pointer"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="flex h-8 w-8 items-center justify-center border border-stone-200 text-stone-600 transition-colors hover:border-green-mate hover:text-green-mate cursor-pointer"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="text-base font-semibold text-charcoal">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-36 border border-stone-100 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-charcoal">
              Resumen de compra
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between text-stone-500">
                <span>Subtotal ({items.reduce((a, i) => a + i.quantity, 0)} productos)</span>
                <span>{formatPrice(getSubtotal())}</span>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Envío</span>
                <span>{getShipping() === 0 ? "Gratis" : formatPrice(getShipping())}</span>
              </div>
              {getShipping() > 0 && (
                <p className="text-xs text-stone-400">
                  Agrega {formatPrice(5000 - getSubtotal())} más para envío gratis
                </p>
              )}
              <Separator className="bg-stone-200" />
              <div className="flex justify-between text-base font-bold text-charcoal">
                <span>Total</span>
                <span>{formatPrice(getTotal())}</span>
              </div>
            </div>
            <Button variant="primary" size="lg" className="mt-6 w-full" asChild>
              <Link href="/checkout">Finalizar compra</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
