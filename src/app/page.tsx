"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Diamond, Shield, Gift, CreditCard, Star, ChevronDown, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ProductCard from "@/components/ProductCard";
import HeroSlider from "@/components/HeroSlider";
import Testimonials from "@/components/Testimonials";
import { products, jewelrySets } from "@/lib/data";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";

const BENEFITS = [
  { icon: Diamond, title: "Diseños Exclusivos", desc: "Piezas únicas de diseñadores mexicanos" },
  { icon: Shield, title: "Calidad Premium", desc: "Materiales certificados con garantía de por vida" },
  { icon: Gift, title: "Presentación Especial", desc: "Empaque de lujo listo para regalar" },
  { icon: CreditCard, title: "Compra Segura", desc: "Pagos protegidos con encriptación SSL" },
];

const COVER_IMAGE = "https://images.unsplash.com/photo-1515562141589-677acb0d5c5e?w=1920&q=80";
const STORE_IMAGE = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80";

/* ── helpers ── */
function byCategory(slug: string): Product[] {
  return products.filter((p) => p.category.slug === slug && p.availability);
}

function CategoryRow({
  title,
  slug,
  items,
}: {
  title: string;
  slug: string;
  items: Product[];
}) {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
              {title}
            </span>
            <h2 className="mt-2 font-serif text-2xl text-charcoal sm:text-3xl">
              {title}
            </h2>
          </div>
          <Link
            href={`/productos?categoria=${slug}`}
            className="hidden sm:flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.15em] text-green-mate transition-colors hover:text-green-dark"
          >
            Ver todos los {title.toLowerCase()} <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Button variant="secondary" size="sm" asChild>
            <Link href={`/productos?categoria=${slug}`}>
              Ver todos <ArrowRight size={14} className="ml-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ── page ── */
export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const addItem = useCartStore((s) => s.addItem);

  const aretes = byCategory("aretes");
  const collares = byCategory("collares");
  const pulseras = byCategory("pulseras");
  const sets = byCategory("sets");

  const destacados = products.filter((p) => p.featured).slice(0, 4);

  /* combo para "Completa tu look" – usamos productos reales */
  const eclipseRing = products.find((p) => p.id === "1");
  const eclipseNecklace = products.find((p) => p.id === "2");
  const eclipseBracelet = products.find((p) => p.id === "3");
  const comboProducts = [eclipseRing, eclipseNecklace, eclipseBracelet].filter(Boolean) as Product[];
  const comboPrice = comboProducts.reduce((s, p) => s + p.price, 0);

  return (
    <>
      {/* ── HERO SLIDER ── */}
      <HeroSlider />

      {/* ── BENEFITS ── */}
      <section className="py-14 border-b border-stone-100">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {BENEFITS.map((b) => (
              <div key={b.title} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-mate/10 text-green-mate">
                  <b.icon size={20} />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-charcoal">{b.title}</h3>
                <p className="mt-1 text-xs text-stone-400 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DESTACADOS ── */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-10">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
              Destacados
            </span>
            <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
              Piezas seleccionadas
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destacados.map((p, i) => (
              <div key={p.id} className={`transition-all duration-700 delay-${i * 150} ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ARETES ── */}
      <section className="bg-ivory-dark/30 py-16">
        <CategoryRow title="ARETES" slug="aretes" items={aretes} />
      </section>

      {/* ── COLLARES ── */}
      <CategoryRow title="COLLARES" slug="collares" items={collares} />

      {/* ── PULSERAS ── */}
      <section className="bg-ivory-dark/30 py-16">
        <CategoryRow title="PULSERAS" slug="pulseras" items={pulseras} />
      </section>

      {/* ── CONJUNTOS ── */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-10">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
              Conjuntos
            </span>
            <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
              Sets completos
            </h2>
            <p className="mt-3 text-sm text-stone-500 max-w-md mx-auto">
              Juegos coordinados cuidadosamente seleccionados para un look impecable.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {jewelrySets.map((set) => (
              <div key={set.id} className="group bg-white border border-stone-100 transition-all duration-300 hover:shadow-lg">
                <div className="relative aspect-square overflow-hidden bg-stone-50">
                  <Image
                    src={set.image}
                    alt={set.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  {!set.available && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="text-white text-xs uppercase tracking-[0.15em]">Agotado</span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg text-charcoal">{set.name}</h3>
                  <p className="mt-1 text-xs text-stone-400">{set.description}</p>
                  <ul className="mt-3 space-y-1">
                    {set.items.map((item) => (
                      <li key={item.name} className="flex items-center gap-2 text-xs text-stone-500">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                        {item.type}: {item.name}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-base font-semibold text-charcoal">{formatPrice(set.price)}</span>
                    <Button
                      variant="primary"
                      size="sm"
                      disabled={!set.available}
                      onClick={() => {
                        const p = products.find((x) => x.category.slug === "sets");
                        if (p) addItem(p);
                      }}
                    >
                      {set.available ? "Comprar conjunto" : "Agotado"}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/productos?categoria=sets">
                Ver todos los conjuntos <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── COMPLETA TU LOOK ── */}
      <section className="py-16 bg-green-mate/5 border-y border-stone-100">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-10">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
              Completa tu look
            </span>
            <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
              Combínalo todo
            </h2>
            <p className="mt-3 text-sm text-stone-500 max-w-md mx-auto">
              Crea un look armonioso con nuestras combinaciones recomendadas.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2 items-center">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80"
                alt="Look SEVERA"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-white/70 text-xs uppercase tracking-[0.15em]">Colección Eclipse</p>
                <h3 className="font-serif text-xl text-white mt-1">Look completo</h3>
              </div>
            </div>

            <div className="space-y-5">
              {comboProducts.map((p) => (
                <div key={p.id} className="flex items-center gap-4 bg-white border border-stone-100 p-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-stone-50">
                    <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="64px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs uppercase tracking-[0.1em] text-stone-400">{p.category.name}</p>
                    <p className="text-sm font-medium text-charcoal truncate">{p.name}</p>
                    <p className="text-sm font-semibold text-charcoal">{formatPrice(p.price)}</p>
                  </div>
                </div>
              ))}

              <div className="flex items-center justify-between pt-2">
                <div>
                  <p className="text-xs text-stone-400">Total conjunto</p>
                  <p className="text-xl font-bold text-charcoal">{formatPrice(comboPrice)}</p>
                </div>
                <Button variant="primary" size="lg" onClick={() => comboProducts.forEach((p) => addItem(p))}>
                  <ShoppingBag size={16} className="mr-2" />
                  Añadir conjunto completo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BRAND STORY ── */}
      <section id="historia" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1758995116106-113264be5365?w=800&q=80"
                alt="Joyería SEVERA artesanal"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="max-w-lg">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
                Nuestra Historia
              </span>
              <h2 className="mt-3 font-serif text-3xl text-charcoal sm:text-4xl">
                Más que joyería
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-stone-600">
                Cada pieza es seleccionada para acompañar momentos importantes y reflejar
                la personalidad de quien la lleva. En SEVERA creemos que la verdadera
                elegancia no necesita ser explicada.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-stone-500">
                Trabajamos con maestros joyeros mexicanos que heredaron el oficio de
                generación en generación, fusionando técnicas tradicionales con diseño
                contemporáneo.
              </p>
              <div className="mt-6 flex items-center gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className="fill-gold text-gold" />
                ))}
                <span className="ml-2 text-sm text-stone-500">Reconocidos por Vogue México</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BOUTIQUE SEVERA ── */}
      <section id="tienda" className="py-20 bg-charcoal">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
                Boutique SEVERA
              </span>
              <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">
                Visita nuestra boutique
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone-400">
                Descubre personalmente la experiencia SEVERA. Nuestras asesoras te
                atenderán de forma personalizada para encontrar la pieza perfecta para ti.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 shrink-0">
                    <span className="text-gold text-sm font-bold">📍</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Dirección</p>
                    <p className="text-sm text-stone-400">
                      Av. Presidente Masaryk 123<br />Polanco, CDMX, México
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 shrink-0">
                    <span className="text-gold text-sm font-bold">🕐</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Horarios</p>
                    <p className="text-sm text-stone-400">
                      Lun - Sáb: 10:00 - 19:00<br />
                      Dom: 11:00 - 17:00
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://maps.google.com/?q=Av.+Presidente+Masaryk+123,+Polanco,+CDMX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-gold-dark"
                >
                  Cómo llegar
                </a>
                <a
                  href="https://wa.me/525512345678"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-white/10"
                >
                  Agendar cita
                </a>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden bg-stone-800">
              <Image
                src={STORE_IMAGE}
                alt="Boutique SEVERA"
                fill
                className="object-cover opacity-80"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-sm uppercase tracking-[0.15em] text-white/80">
                    [Google Maps]
                  </p>
                  <p className="mt-1 text-[10px] text-white/40">Reemplazar con mapa real</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <Testimonials />

      {/* ── FINAL CTA ── */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
            SEVERA
          </span>
          <h2 className="mt-4 font-serif text-3xl text-charcoal sm:text-4xl">
            ¿Lista para encontrar tu pieza perfecta?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-stone-500">
            Descubre una colección diseñada para mujeres que saben lo que quieren.
          </p>
          <Button variant="primary" size="xl" className="mt-8" asChild>
            <Link href="/productos">
              Comenzar ahora <ArrowRight size={20} className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
