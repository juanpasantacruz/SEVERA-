"use client";

import Link from "next/link";
import { Package, ShoppingBag, Users, BarChart3, Tag, LogOut } from "lucide-react";

const SIDEBAR_LINKS = [
  { href: "/admin", label: "Dashboard", icon: BarChart3 },
  { href: "/admin/productos", label: "Productos", icon: Package },
  { href: "/admin/categorias", label: "Categorías", icon: Tag },
  { href: "/admin/pedidos", label: "Pedidos", icon: ShoppingBag },
  { href: "/admin/clientes", label: "Clientes", icon: Users },
];

export default function AdminPage() {
  return (
    <div className="flex min-h-[calc(100vh-5rem)]">
      <aside className="hidden w-64 shrink-0 border-r border-charcoal-100 bg-white lg:block">
        <div className="p-6">
          <span className="text-lg font-bold tracking-[0.2em] text-charcoal-800">
            SEVERA ADMIN
          </span>
        </div>
        <nav className="px-3">
          {SIDEBAR_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal-600 transition-colors hover:bg-charcoal-50 hover:text-gold-500"
            >
              <link.icon size={18} />
              {link.label}
            </Link>
          ))}
          <Link
            href="/"
            className="mt-6 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-500 transition-colors hover:bg-red-50"
          >
            <LogOut size={18} />
            Salir del panel
          </Link>
        </nav>
      </aside>

      <div className="flex-1 p-6 lg:p-10">
        <h1 className="text-2xl font-bold text-charcoal-800">Dashboard</h1>
        <p className="mt-1 text-sm text-charcoal-500">
          Bienvenido al panel de administración de SEVERA.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Productos", value: "12", icon: Package, color: "bg-blue-50 text-blue-600" },
            { label: "Pedidos", value: "8", icon: ShoppingBag, color: "bg-green-50 text-green-600" },
            { label: "Clientes", value: "45", icon: Users, color: "bg-purple-50 text-purple-600" },
            { label: "Ingresos", value: "$342,800", icon: BarChart3, color: "bg-gold-50 text-gold-600" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-charcoal-100 bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-charcoal-500">{stat.label}</p>
                  <p className="mt-1 text-2xl font-bold text-charcoal-800">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.color}`}
                >
                  <stat.icon size={22} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="mt-10">
          <h2 className="text-lg font-semibold text-charcoal-800">
            Acciones rápidas
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <Link
              href="/admin/productos"
              className="rounded-xl border border-charcoal-100 bg-white p-6 transition-all hover:shadow-md"
            >
              <Package size={24} className="text-gold-500" />
              <h3 className="mt-3 font-medium text-charcoal-800">
                Gestionar productos
              </h3>
              <p className="mt-1 text-sm text-charcoal-400">
                Agregar, editar o eliminar productos del catálogo.
              </p>
            </Link>
            <Link
              href="/admin/pedidos"
              className="rounded-xl border border-charcoal-100 bg-white p-6 transition-all hover:shadow-md"
            >
              <ShoppingBag size={24} className="text-gold-500" />
              <h3 className="mt-3 font-medium text-charcoal-800">
                Ver pedidos
              </h3>
              <p className="mt-1 text-sm text-charcoal-400">
                Revisar y actualizar el estado de los pedidos.
              </p>
            </Link>
            <Link
              href="/admin/categorias"
              className="rounded-xl border border-charcoal-100 bg-white p-6 transition-all hover:shadow-md"
            >
              <Tag size={24} className="text-gold-500" />
              <h3 className="mt-3 font-medium text-charcoal-800">
                Categorías
              </h3>
              <p className="mt-1 text-sm text-charcoal-400">
                Administrar las categorías del catálogo.
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
