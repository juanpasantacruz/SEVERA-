"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import type { Order } from "@/lib/types";

const SAMPLE_ORDERS: Order[] = [
  {
    id: "ORD-001",
    items: [],
    customer: { name: "María García", phone: "5512345678", email: "maria@email.com", address: "Av. Reforma 123", city: "CDMX", state: "CDMX", zipCode: "11550" },
    subtotal: 28900,
    shipping: 0,
    total: 28900,
    status: "confirmed",
    paymentMethod: "stripe",
    createdAt: "2026-06-15",
  },
  {
    id: "ORD-002",
    items: [],
    customer: { name: "Carlos López", phone: "5587654321", email: "carlos@email.com", address: "Insurgentes 456", city: "CDMX", state: "CDMX", zipCode: "11560" },
    subtotal: 18400,
    shipping: 299,
    total: 18699,
    status: "shipped",
    paymentMethod: "paypal",
    createdAt: "2026-06-14",
  },
  {
    id: "ORD-003",
    items: [],
    customer: { name: "Ana Rodríguez", phone: "5511112233", email: "ana@email.com", address: "Av. Universidad 789", city: "CDMX", state: "CDMX", zipCode: "11570" },
    subtotal: 7200,
    shipping: 299,
    total: 7499,
    status: "pending",
    paymentMethod: "mercadopago",
    createdAt: "2026-06-16",
  },
];

const STATUS_COLORS: Record<string, "warning" | "success" | "primary" | "default" | "danger"> = {
  pending: "warning",
  confirmed: "primary",
  shipped: "success",
  delivered: "success",
  cancelled: "danger",
};

const STATUS_LABELS: Record<string, string> = {
  pending: "Pendiente",
  confirmed: "Confirmado",
  shipped: "Enviado",
  delivered: "Entregado",
  cancelled: "Cancelado",
};

export default function AdminOrdersPage() {
  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState(SAMPLE_ORDERS);

  const filtered = orders.filter(
    (o) =>
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(search.toLowerCase())
  );

  const updateStatus = (id: string, status: Order["status"]) => {
    setOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)));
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
            { href: "/admin/categorias", label: "Categorías" },
            { href: "/admin/pedidos", label: "Pedidos", active: true },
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
        <div>
          <Link href="/admin" className="inline-flex items-center gap-1 text-sm text-charcoal-500 hover:text-gold-500 mb-2">
            <ArrowLeft size={14} /> Volver
          </Link>
          <h1 className="text-2xl font-bold text-charcoal-800">Pedidos</h1>
        </div>

        <div className="mt-4 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400" />
          <Input
            placeholder="Buscar por ID o cliente..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 max-w-sm"
          />
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-charcoal-100 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-charcoal-100 bg-charcoal-50">
                  <th className="px-4 py-3 text-left font-medium text-charcoal-500">Pedido</th>
                  <th className="px-4 py-3 text-left font-medium text-charcoal-500">Cliente</th>
                  <th className="px-4 py-3 text-left font-medium text-charcoal-500">Total</th>
                  <th className="px-4 py-3 text-left font-medium text-charcoal-500">Estado</th>
                  <th className="px-4 py-3 text-left font-medium text-charcoal-500">Fecha</th>
                  <th className="px-4 py-3 text-right font-medium text-charcoal-500">Acción</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((o) => (
                  <tr key={o.id} className="border-b border-charcoal-50 transition-colors hover:bg-charcoal-50/50">
                    <td className="px-4 py-3 font-mono font-medium text-charcoal-800">{o.id}</td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-charcoal-800">{o.customer.name}</p>
                      <p className="text-xs text-charcoal-400">{o.customer.email}</p>
                    </td>
                    <td className="px-4 py-3 font-medium">{formatPrice(o.total)}</td>
                    <td className="px-4 py-3">
                      <Badge variant={STATUS_COLORS[o.status]}>
                        {STATUS_LABELS[o.status]}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-charcoal-500">{o.createdAt}</td>
                    <td className="px-4 py-3 text-right">
                      <select
                        value={o.status}
                        onChange={(e) => updateStatus(o.id, e.target.value as Order["status"])}
                        className="rounded-lg border border-charcoal-200 bg-white px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-gold-400"
                      >
                        {Object.entries(STATUS_LABELS).map(([value, label]) => (
                          <option key={value} value={value}>{label}</option>
                        ))}
                      </select>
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
