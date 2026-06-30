"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Diamond, Shield, Gift, CreditCard, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import HeroSlider from "@/components/HeroSlider";
import Testimonials from "@/components/Testimonials";
import { products } from "@/lib/data";

import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";

const BENEFITS = [
  { icon: Diamond, title: "Diseños Exclusivos", desc: "Piezas únicas de diseñadores mexicanos" },
  { icon: Shield, title: "Calidad Premium", desc: "Materiales de alta calidad" },
  { icon: Gift, title: "Presentación Especial", desc: "Empaque de lujo listo para regalar" },
  { icon: CreditCard, title: "Compra Segura", desc: "Pagos protegidos con encriptación SSL" },
];

const STORE_IMAGE = "/severa-store-front.jpeg";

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
  const aretes = byCategory("aretes");
  const collares = byCategory("collares");
  const pulseras = byCategory("pulseras");

  const featuredProducts = products.filter((p) => p.featured);
  const setsProduct = products.find((p) => p.category.slug === "sets");
  const unifiedProducts = [...featuredProducts, ...(setsProduct ? [setsProduct] : [])];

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

      {/* ── DESCUBRE SEVERA ── */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
              Colección
            </span>
            <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
              Descubre SEVERA
            </h2>
            <p className="mt-4 text-sm text-stone-500 max-w-lg mx-auto leading-relaxed">
              Una colección creada para destacar con carácter, sofisticación y estilo propio.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {unifiedProducts.map((p, i) => (
              <div key={p.id} className={`transition-all duration-700 delay-${i * 150} ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/productos">
                Ver colección completa <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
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


      {/* ── NUESTRA HISTORIA MAS QUE UNA JOYERIA IMAGEN── */}
      <section id="historia" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1758995116106-113264be5365?w=800&q= "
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
                <span className="ml-2 text-sm text-stone-500">Empresa 100% Mexicana</span>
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
                      C. Goméz Palacio 411 A <br />Zona Centro, Durango, México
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
                      Lun - Vie: 13:00 - 16:00<br />
                      Sab - 11:00 - 3:00
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://maps.app.goo.gl/GzgUuHsLH9ZFAik2A"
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

            <div className="relative aspect-[4/3] overflow-hidden bg-stone-10000">
              <Image
                src={STORE_IMAGE}
                alt="Boutique SEVERA"
                fill
                className="object-contain opacity-80"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-sm uppercase tracking-[0.15em] text-white/80">
                    []
                  </p>
                  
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
          <span className="text-[15px] font-semibold uppercase tracking-[0.25em] text-gold">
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
