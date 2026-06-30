"use client";

import Link from "next/link";
import { ArrowLeft, Search, Mail, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const SAMPLE_CLIENTS = [
  { id: "1", name: "María García", email: "maria@email.com", phone: "5512345678", orders: 3, total: 89400, lastPurchase: "2026-06-15" },
  { id: "2", name: "Carlos López", email: "carlos@email.com", phone: "5587654321", orders: 1, total: 18699, lastPurchase: "2026-06-14" },
  { id: "3", name: "Ana Rodríguez", email: "ana@email.com", phone: "5511112233", orders: 2, total: 35700, lastPurchase: "2026-06-16" },
  { id: "4", name: "Ricardo Mendoza", email: "rmendoza@email.com", phone: "5598765432", orders: 5, total: 245800, lastPurchase: "2026-06-10" },
  { id: "5", name: "Valentina Paz", email: "valepaz@email.com", phone: "5544332211", orders: 2, total: 52800, lastPurchase: "2026-06-08" },
];

export default function AdminClientsPage() {
  const [search, setSearch] = useState("");
  const filtered = SAMPLE_CLIENTS.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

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
            { href: "/admin/categorias", label: "Categorías" },
            { href: "/admin/pedidos", label: "Pedidos" },
            { href: "/admin/clientes", label: "Clientes", active: true },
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
        <div>
          <Link href="/admin" className="inline-flex items-center gap-1 text-sm text-charcoal-500 hover:text-gold-500 mb-2">
            <ArrowLeft size={14} /> Volver
          </Link>
          <h1 className="text-2xl font-bold text-charcoal-800">Clientes</h1>
        </div>

        <div className="mt-4 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400" />
          <Input
            placeholder="Buscar clientes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 max-w-sm"
          />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((client) => (
            <div key={client.id} className="rounded-xl border border-charcoal-100 bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-50 text-gold-600 font-bold">
                  {client.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <h3 className="font-semibold text-charcoal-800">{client.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-charcoal-400 mt-0.5">
                    <Mail size={12} /> {client.email}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-charcoal-400">
                    <Phone size={12} /> {client.phone}
                  </div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 border-t border-charcoal-100 pt-4 text-center text-sm">
                <div>
                  <p className="font-bold text-charcoal-800">{client.orders}</p>
                  <p className="text-xs text-charcoal-400">Pedidos</p>
                </div>
                <div>
                  <p className="font-bold text-charcoal-800">${(client.total / 1000).toFixed(0)}k</p>
                  <p className="text-xs text-charcoal-400">Gasto total</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-charcoal-500">{client.lastPurchase}</p>
                  <p className="text-xs text-charcoal-400">Última compra</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
