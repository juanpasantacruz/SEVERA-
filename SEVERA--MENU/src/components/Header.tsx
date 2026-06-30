"use client";

import Link from "next/link";
import { Search, User, ShoppingBag, Heart, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useCartStore } from "@/lib/store";
import { useWishlistStore } from "@/lib/wishlist-store";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/productos?categoria=aretes", label: "Aretes" },
  { href: "/productos?categoria=collares", label: "Collares" },
  { href: "/productos?categoria=pulseras", label: "Pulseras" },
  { href: "/#tienda", label: "Boutique" },
  { href: "/#contacto", label: "Contacto" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { items, openCart } = useCartStore();
  const wishlistItems = useWishlistStore((s) => s.items);
  const totalItems = items.reduce((acc, i) => acc + i.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-sm" : "bg-white"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-6">
        {/* Mobile menu */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-[#111] hover:text-[#66735A] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Desktop nav left */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.slice(0, 3).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#111]/60 transition-colors hover:text-[#66735A]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
          <span className="font-serif text-2xl font-bold tracking-[0.3em] text-[#111]">
            SEVERA
          </span>
        </Link>

        {/* Desktop nav right */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.slice(3).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#111]/60 transition-colors hover:text-[#66735A]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-1">
          <button className="hidden sm:flex p-2 text-[#111]/50 transition-colors hover:text-[#66735A] cursor-pointer">
            <Search size={18} />
          </button>
          <Link
            href="/favoritos"
            className="relative hidden sm:flex p-2 text-[#111]/50 transition-colors hover:text-[#66735A] cursor-pointer"
          >
            <Heart size={18} />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] font-bold text-white">
                {wishlistItems.length > 9 ? "9+" : wishlistItems.length}
              </span>
            )}
          </Link>
          <button className="hidden sm:flex p-2 text-[#111]/50 transition-colors hover:text-[#66735A] cursor-pointer">
            <User size={18} />
          </button>
          <button
            onClick={openCart}
            className="relative p-2 text-[#111]/50 transition-colors hover:text-[#66735A] cursor-pointer"
          >
            <ShoppingBag size={18} />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#66735A] text-[9px] font-bold text-white">
                {totalItems > 9 ? "9+" : totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="lg:hidden border-t border-stone-100 bg-white px-6 py-6 animate-fade-in">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium uppercase tracking-[0.15em] text-[#111]/70 transition-colors hover:text-[#66735A] py-1"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-4 pt-4 border-t border-stone-100">
              <Link href="/favoritos" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-xs text-[#111]/50 cursor-pointer">
                <Heart size={16} /> Favoritos ({wishlistItems.length})
              </Link>
              <button className="flex items-center gap-2 text-xs text-[#111]/50 cursor-pointer">
                <User size={16} /> Cuenta
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
