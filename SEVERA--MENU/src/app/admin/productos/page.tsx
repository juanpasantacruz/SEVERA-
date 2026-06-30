"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Package, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import { products as initialProducts } from "@/lib/data";
import type { Product } from "@/lib/types";

export default function AdminProductsPage() {
  const [productsList, setProductsList] = useState(initialProducts);
  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    description: "",
    shortDescription: "",
    price: "",
    originalPrice: "",
    materials: "",
  });

  const handleEdit = (product: Product) => {
    setEditing(product.id);
    setForm({
      name: product.name,
      description: product.description,
      shortDescription: product.shortDescription,
      price: product.price.toString(),
      originalPrice: product.originalPrice?.toString() || "",
      materials: product.materials.join(", "),
    });
    setShowForm(true);
  };

  const handleNew = () => {
    setEditing(null);
    setForm({ name: "", description: "", shortDescription: "", price: "", originalPrice: "", materials: "" });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("¿Estás seguro de eliminar este producto?")) {
      setProductsList(productsList.filter((p) => p.id !== id));
    }
  };

  const handleSave = () => {
    if (!form.name || !form.price) return;
    if (editing) {
      setProductsList(
        productsList.map((p) =>
          p.id === editing
            ? {
                ...p,
                name: form.name,
                description: form.description,
                shortDescription: form.shortDescription,
                price: parseFloat(form.price),
                originalPrice: form.originalPrice ? parseFloat(form.originalPrice) : undefined,
                materials: form.materials.split(",").map((m) => m.trim()),
              }
            : p
        )
      );
    }
    setShowForm(false);
    setEditing(null);
  };

  return (
    <div className="flex min-h-[calc(100vh-5rem)]">
      <aside className="hidden w-64 shrink-0 border-r border-charcoal-100 bg-white lg:block p-6">
        <Link href="/admin" className="text-lg font-bold tracking-[0.2em] text-charcoal-800">
          SEVERA ADMIN
        </Link>
        <nav className="mt-6 space-y-1">
          {[
            { href: "/admin", label: "Dashboard" },
            { href: "/admin/productos", label: "Productos", active: true },
            { href: "/admin/categorias", label: "Categorías" },
            { href: "/admin/pedidos", label: "Pedidos" },
            { href: "/admin/clientes", label: "Clientes" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                l.active ? "bg-gold-50 text-gold-600" : "text-charcoal-600 hover:bg-charcoal-50"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex-1 p-6 lg:p-10">
        <div className="flex items-center justify-between">
          <div>
            <Link href="/admin" className="inline-flex items-center gap-1 text-sm text-charcoal-500 hover:text-gold-500 mb-2">
              <ArrowLeft size={14} /> Volver
            </Link>
            <h1 className="text-2xl font-bold text-charcoal-800">Productos</h1>
          </div>
          <Button variant="primary" onClick={handleNew}>
            <Plus size={16} className="mr-2" /> Nuevo producto
          </Button>
        </div>

        {showForm && (
          <div className="mt-6 rounded-xl border border-charcoal-100 bg-white p-6">
            <h2 className="text-lg font-semibold text-charcoal-800 mb-4">
              {editing ? "Editar producto" : "Nuevo producto"}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label>Nombre</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1" />
              </div>
              <div className="sm:col-span-2">
                <Label>Descripción corta</Label>
                <Input value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} className="mt-1" />
              </div>
              <div className="sm:col-span-2">
                <Label>Descripción completa</Label>
                <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="mt-1" rows={3} />
              </div>
              <div>
                <Label>Precio</Label>
                <Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="mt-1" />
              </div>
              <div>
                <Label>Precio original (opcional)</Label>
                <Input type="number" value={form.originalPrice} onChange={(e) => setForm({ ...form, originalPrice: e.target.value })} className="mt-1" />
              </div>
              <div className="sm:col-span-2">
                <Label>Materiales (separados por coma)</Label>
                <Input value={form.materials} onChange={(e) => setForm({ ...form, materials: e.target.value })} className="mt-1" placeholder="Oro 18k, Diamante 1ct" />
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <Button variant="primary" onClick={handleSave}>Guardar</Button>
              <Button variant="outline" onClick={() => { setShowForm(false); setEditing(null); }}>Cancelar</Button>
            </div>
          </div>
        )}

        <div className="mt-6 overflow-hidden rounded-xl border border-charcoal-100 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-charcoal-100 bg-charcoal-50">
                  <th className="px-4 py-3 text-left font-medium text-charcoal-500">Producto</th>
                  <th className="px-4 py-3 text-left font-medium text-charcoal-500">Categoría</th>
                  <th className="px-4 py-3 text-left font-medium text-charcoal-500">Precio</th>
                  <th className="px-4 py-3 text-left font-medium text-charcoal-500">Estado</th>
                  <th className="px-4 py-3 text-right font-medium text-charcoal-500">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productsList.map((p) => (
                  <tr key={p.id} className="border-b border-charcoal-50 transition-colors hover:bg-charcoal-50/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-charcoal-100" />
                        <div>
                          <p className="font-medium text-charcoal-800">{p.name}</p>
                          <p className="text-xs text-charcoal-400">{p.shortDescription.slice(0, 40)}...</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-charcoal-600">{p.category.name}</td>
                    <td className="px-4 py-3 font-medium">{formatPrice(p.price)}</td>
                    <td className="px-4 py-3">
                      <Badge variant={p.availability ? "success" : "danger"}>
                        {p.availability ? "Disponible" : "Agotado"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleEdit(p)} className="p-1 text-charcoal-400 hover:text-gold-500 cursor-pointer"><Pencil size={16} /></button>
                        <button onClick={() => handleDelete(p.id)} className="p-1 text-charcoal-400 hover:text-red-500 cursor-pointer"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
