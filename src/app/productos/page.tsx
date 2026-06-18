"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, useMemo } from "react";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/lib/data";
import type { Product } from "@/lib/types";

const SORT_OPTIONS = [
  { value: "default", label: "Relevancia" },
  { value: "price-asc", label: "Precio: menor a mayor" },
  { value: "price-desc", label: "Precio: mayor a menor" },
  { value: "name", label: "Nombre: A-Z" },
];

function CatalogContent() {
  const searchParams = useSearchParams();
  const categoria = searchParams.get("categoria");

  const [sortBy, setSortBy] = useState("default");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const categoryName = categoria
    ? categories.find((c) => c.slug === categoria)?.name || categoria
    : null;

  const filtered = useMemo(() => {
    let result: Product[];
    if (categoria) {
      result = products.filter((p) => p.category.slug === categoria);
    } else {
      result = [...products];
    }
    switch (sortBy) {
      case "price-asc":
        return result.sort((a, b) => a.price - b.price);
      case "price-desc":
        return result.sort((a, b) => b.price - a.price);
      case "name":
        return result.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return result;
    }
  }, [categoria, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-500">
            {categoryName || "Catálogo"}
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-charcoal-800 sm:text-4xl">
            {categoryName || "Todos los productos"}
          </h1>
          <p className="mt-2 text-sm text-charcoal-500">
            {filtered.length} producto{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <label className="text-xs font-medium text-charcoal-500">Ordenar por:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-charcoal-200 bg-white px-3 py-2 text-sm text-charcoal-700 focus:outline-none focus:ring-2 focus:ring-gold-400"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-20 text-center">
          <p className="text-charcoal-500">No se encontraron productos en esta categoría.</p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, i) => (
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

export default function CatalogPage() {
  return (
    <Suspense fallback={
      <div className="mx-auto max-w-7xl px-6 py-20 text-center">
        <p className="text-charcoal-500">Cargando productos...</p>
      </div>
    }>
      <CatalogContent />
    </Suspense>
  );
}
