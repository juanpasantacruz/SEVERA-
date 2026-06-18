"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { categories as initialCategories } from "@/lib/data";
import type { Category } from "@/lib/types";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState(initialCategories);
  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", description: "" });

  const handleEdit = (cat: Category) => {
    setEditing(cat.id);
    setForm({ name: cat.name, description: cat.description });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("¿Eliminar categoría?")) {
      setCategories(categories.filter((c) => c.id !== id));
    }
  };

  const handleSave = () => {
    if (!form.name) return;
    if (editing) {
      setCategories(
        categories.map((c) =>
          c.id === editing ? { ...c, name: form.name, description: form.description } : c
        )
      );
    } else {
      setCategories([
        ...categories,
        {
          id: String(Date.now()),
          name: form.name,
          slug: form.name.toLowerCase().replace(/\s+/g, "-"),
          image: "",
          description: form.description,
        },
      ]);
    }
    setShowForm(false);
    setEditing(null);
    setForm({ name: "", description: "" });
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
            { href: "/admin/productos", label: "Productos" },
            { href: "/admin/categorias", label: "Categorías", active: true },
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
            <h1 className="text-2xl font-bold text-charcoal-800">Categorías</h1>
          </div>
          <Button variant="primary" onClick={() => { setEditing(null); setForm({ name: "", description: "" }); setShowForm(true); }}>
            <Plus size={16} className="mr-2" /> Nueva categoría
          </Button>
        </div>

        {showForm && (
          <div className="mt-6 rounded-xl border border-charcoal-100 bg-white p-6">
            <h2 className="text-lg font-semibold text-charcoal-800 mb-4">
              {editing ? "Editar categoría" : "Nueva categoría"}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Nombre</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1" />
              </div>
              <div>
                <Label>Descripción</Label>
                <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="mt-1" />
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <Button variant="primary" onClick={handleSave}>Guardar</Button>
              <Button variant="outline" onClick={() => setShowForm(false)}>Cancelar</Button>
            </div>
          </div>
        )}

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div key={cat.id} className="rounded-xl border border-charcoal-100 bg-white p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-charcoal-800">{cat.name}</h3>
                  <p className="mt-1 text-sm text-charcoal-400">{cat.description}</p>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => handleEdit(cat)} className="p-1.5 text-charcoal-400 hover:text-gold-500 cursor-pointer"><Pencil size={14} /></button>
                  <button onClick={() => handleDelete(cat.id)} className="p-1.5 text-charcoal-400 hover:text-red-500 cursor-pointer"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
