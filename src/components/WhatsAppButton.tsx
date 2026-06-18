"use client";

import { MessageCircle, MapPin } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <>
      {/* WhatsApp fixed button */}
      <a
        href="https://wa.me/525512345678?text=Hola%20SEVERA%2C%20quiero%20informaci%C3%B3n%20sobre%20sus%20joyas"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-mate text-white shadow-lg transition-all duration-300 hover:bg-green-dark hover:scale-105 hover:shadow-xl"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle size={26} />
      </a>

      {/* How to get there button (mobile) */}
      <a
        href="https://maps.google.com/?q=Av.+Presidente+Masaryk+123,+Polanco,+CDMX"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-white shadow-lg transition-all duration-300 hover:bg-gold-dark hover:scale-105 hover:shadow-xl md:hidden"
        aria-label="Cómo llegar a la tienda"
      >
        <MapPin size={24} />
      </a>
    </>
  );
}
