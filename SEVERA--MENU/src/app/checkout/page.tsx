"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { formatPrice, generateId } from "@/lib/utils";
import { ArrowLeft, CreditCard, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, getShipping, getTotal, clearCart } = useCartStore();
  const [form, setForm] = useState({
    name: "", phone: "", email: "", address: "", city: "", state: "", zipCode: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("stripe");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email || !form.address || !form.city || !form.state || !form.zipCode) return;
    setSubmitted(true);
  };

  if (items.length === 0 && !submitted) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="font-serif text-2xl text-charcoal">No hay productos en tu carrito</h1>
        <Button variant="primary" size="lg" className="mt-6" asChild>
          <Link href="/productos">Ir al catálogo</Link>
        </Button>
      </div>
    );
  }

  if (submitted) {
    const orderId = generateId().toUpperCase();
    return (
      <div className="mx-auto max-w-2xl px-6 py-20 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <ShieldCheck size={40} className="text-green-dark" />
        </div>
        <h1 className="mt-6 font-serif text-3xl text-charcoal">¡Compra confirmada!</h1>
        <p className="mt-3 text-sm text-stone-500">
          Gracias por tu compra, {form.name}. Te hemos enviado un correo con los detalles de tu pedido.
        </p>
        <p className="mt-2 text-xs text-stone-400">
          Número de pedido: <span className="font-mono font-bold">{orderId}</span>
        </p>
        <div className="mt-4 bg-stone-50 p-4 text-sm text-stone-600">
          <p className="font-medium">Dirección de envío:</p>
          <p>{form.address}, {form.city}, {form.state} CP {form.zipCode}</p>
        </div>
        <Button variant="primary" size="lg" className="mt-8" onClick={() => { clearCart(); router.push("/productos"); }}>
          Seguir comprando
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <Link href="/carrito" className="mb-8 inline-flex items-center gap-2 text-sm text-stone-500 transition-colors hover:text-green-mate">
        <ArrowLeft size={16} /> Volver al carrito
      </Link>

      <h1 className="font-serif text-3xl text-charcoal">Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div className="mt-10 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3 space-y-8">
            <div className="border border-stone-100 bg-white p-8">
              <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-charcoal">Datos del cliente</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="name">Nombre completo</Label>
                  <Input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Ej. María García López" required className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="Ej. 5512345678" required className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="email">Correo electrónico</Label>
                  <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="ejemplo@correo.com" required className="mt-1.5" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="address">Dirección</Label>
                  <Input id="address" name="address" value={form.address} onChange={handleChange} placeholder="Calle, número, colonia" required className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="city">Ciudad</Label>
                  <Input id="city" name="city" value={form.city} onChange={handleChange} placeholder="Ej. CDMX" required className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="state">Estado</Label>
                  <Input id="state" name="state" value={form.state} onChange={handleChange} placeholder="Ej. CDMX" required className="mt-1.5" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="zipCode">Código postal</Label>
                  <Input id="zipCode" name="zipCode" value={form.zipCode} onChange={handleChange} placeholder="Ej. 11550" required className="mt-1.5" />
                </div>
              </div>
            </div>

            <div className="border border-stone-100 bg-white p-8">
              <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-charcoal">Método de pago</h2>
              <div className="mt-6 grid gap-3">
                {[
                  { value: "stripe", label: "Tarjeta de crédito/débito", desc: "Visa, Mastercard, American Express" },
                  { value: "paypal", label: "PayPal", desc: "Paga con tu cuenta de PayPal" },
                  { value: "mercadopago", label: "Mercado Pago", desc: "Paga con Mercado Pago o tus tarjetas" },
                ].map((method) => (
                  <label key={method.value} className={`flex items-center gap-4 border p-4 cursor-pointer transition-all ${
                    paymentMethod === method.value ? "border-green-mate bg-green-mate/5" : "border-stone-100 hover:border-stone-200"
                  }`}>
                    <input type="radio" name="payment" value={method.value} checked={paymentMethod === method.value}
                      onChange={() => setPaymentMethod(method.value)} className="accent-green-mate" />
                    <div>
                      <span className="text-sm font-medium text-charcoal">{method.label}</span>
                      <p className="text-xs text-stone-400">{method.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-36 border border-stone-100 bg-white p-8">
              <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-charcoal">Resumen de compra</h2>
              <div className="mt-6 space-y-3">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden bg-stone-50">
                      <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="56px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-charcoal truncate">{item.product.name}</p>
                      <p className="text-xs text-stone-400">Qty: {item.quantity}</p>
                      <p className="text-sm font-semibold text-charcoal">{formatPrice(item.product.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Separator className="my-4 bg-stone-200" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-stone-500">
                  <span>Subtotal</span><span>{formatPrice(getSubtotal())}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Envío</span>
                  <span>{getShipping() === 0 ? "Gratis" : formatPrice(getShipping())}</span>
                </div>
                <Separator className="bg-stone-200" />
                <div className="flex justify-between text-base font-bold text-charcoal">
                  <span>Total</span><span>{formatPrice(getTotal())}</span>
                </div>
              </div>
              <Button type="submit" variant="primary" size="lg" className="mt-6 w-full">
                <CreditCard size={18} className="mr-2" /> Pagar {formatPrice(getTotal())}
              </Button>
              <p className="mt-4 text-xs text-center text-stone-400">
                Tus datos están protegidos con encriptación SSL.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
