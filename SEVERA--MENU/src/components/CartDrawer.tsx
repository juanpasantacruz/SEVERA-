"use client";

import Link from "next/link";
import Image from "next/image";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/utils";
import { useEffect } from "react";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal, getShipping, getTotal } =
    useCartStore();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          onClick={closeCart}
        />
      )}

      <div
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-ivory shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-stone-100 px-6 py-5">
            <div className="flex items-center gap-3">
              <ShoppingBag size={20} className="text-charcoal/60" />
              <span className="text-sm font-semibold uppercase tracking-[0.1em] text-charcoal">
                Carrito
              </span>
              <span className="text-xs text-stone-400">
                ({items.reduce((a, i) => a + i.quantity, 0)})
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-1 text-stone-400 transition-colors hover:text-charcoal cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6">
              <ShoppingBag size={48} className="text-stone-300" />
              <p className="text-sm text-stone-500">Tu carrito está vacío</p>
              <Button variant="primary" onClick={closeCart} asChild>
                <Link href="/productos">Explorar productos</Link>
              </Button>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-6 py-4">
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex gap-4 border-b border-stone-100 pb-4"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-stone-50">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex justify-between">
                          <div>
                            <Link
                              href={`/productos/${item.product.slug}`}
                              onClick={closeCart}
                              className="text-sm font-medium text-charcoal transition-colors hover:text-green-mate"
                            >
                              {item.product.name}
                            </Link>
                            <p className="mt-0.5 text-xs text-stone-400">
                              {formatPrice(item.product.price)}
                            </p>
                          </div>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="p-1 text-stone-300 transition-colors hover:text-red-500 cursor-pointer"
                          >
                            <X size={16} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity - 1)
                              }
                              className="flex h-7 w-7 items-center justify-center border border-stone-200 text-stone-600 transition-colors hover:border-green-mate hover:text-green-mate cursor-pointer"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-6 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity + 1)
                              }
                              className="flex h-7 w-7 items-center justify-center border border-stone-200 text-stone-600 transition-colors hover:border-green-mate hover:text-green-mate cursor-pointer"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <p className="text-sm font-semibold text-charcoal">
                            {formatPrice(item.product.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-stone-100 px-6 py-5">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-stone-500">
                    <span>Subtotal</span>
                    <span>{formatPrice(getSubtotal())}</span>
                  </div>
                  <div className="flex justify-between text-stone-500">
                    <span>Envío</span>
                    <span>
                      {getShipping() === 0 ? "Gratis" : formatPrice(getShipping())}
                    </span>
                  </div>
                  <Separator className="my-2 bg-stone-200" />
                  <div className="flex justify-between text-base font-semibold text-charcoal">
                    <span>Total</span>
                    <span>{formatPrice(getTotal())}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  <Button variant="primary" size="lg" className="w-full" asChild onClick={closeCart}>
                    <Link href="/checkout">Finalizar compra</Link>
                  </Button>
                  <Button variant="ghost" size="lg" className="w-full" onClick={closeCart}>
                    Seguir comprando
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
