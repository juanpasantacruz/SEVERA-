import Link from "next/link";
import { MessageCircle, Mail, MapPin, Phone, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contacto" className="bg-charcoal text-stone-300">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="mx-auto max-w-xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Newsletter
            </span>
            <h3 className="mt-3 font-serif text-2xl text-white">
              Únete al círculo SEVERA
            </h3>
            <p className="mt-2 text-sm text-stone-400">
              Sé la primera en enterarte de nuevas colecciones, ediciones limitadas
              y eventos exclusivos.
            </p>
            <div className="mt-6 flex gap-3">
              <input
                type="email"
                placeholder="Tu correo electrónico"
                className="flex-1 border border-white/20 bg-white/5 px-5 py-3 text-sm text-white placeholder:text-stone-500 focus:outline-none focus:border-gold transition-colors"
              />
              <button className="bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-gold-dark cursor-pointer">
                Suscribirme
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <span className="font-serif text-2xl font-bold tracking-[0.25em] text-white">
              SEVERA
            </span>
            <p className="mt-4 text-sm leading-relaxed text-stone-400">
              Joyería de lujo artesanal. Cada pieza es creada con pasión y
              dedicación para celebrar los momentos más especiales de la vida.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a href="#" className="text-stone-400 transition-colors hover:text-gold" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" className="text-stone-400 transition-colors hover:text-gold" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="text-stone-400 transition-colors hover:text-gold" aria-label="TikTok">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
              </a>
              <a
                href="https://wa.me/525512345678"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 transition-colors hover:text-gold"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.15em] text-white">
              Categorías
            </h4>
            <ul className="space-y-3 text-sm">
              {["Anillos", "Collares", "Pulseras", "Aretes", "Sets", "Ediciones Especiales"].map(
                (cat) => (
                  <li key={cat}>
                    <Link
                      href={`/productos?categoria=${cat.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}
                      className="text-stone-400 transition-colors hover:text-gold"
                    >
                      {cat}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.15em] text-white">
              Contacto
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                <span className="text-stone-400">
                  Av. Presidente Masaryk 123<br />
                  Polanco, CDMX, México
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 text-gold" />
                <a href="tel:+525512345678" className="text-stone-400 transition-colors hover:text-gold">
                  +52 55 1234 5678
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-gold" />
                <a href="mailto:hola@severa.mx" className="text-stone-400 transition-colors hover:text-gold">
                  hola@severa.mx
                </a>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.15em] text-white">
              Políticas
            </h4>
            <ul className="space-y-3 text-sm">
              {["Envíos y devoluciones", "Cuidado de joyas", "Garantía", "Certificados"].map(
                (item) => (
                  <li key={item}>
                    <span className="text-stone-400 transition-colors hover:text-gold cursor-pointer">
                      {item}
                    </span>
                  </li>
                )
              )}
            </ul>
            <div className="mt-6">
              <Link
                href="/"
                className="text-xs text-stone-500 underline transition-colors hover:text-stone-300"
              >
                Aviso de privacidad
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-6 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center text-xs text-stone-500 sm:flex-row sm:text-left">
          <p>&copy; {new Date().getFullYear()} SEVERA Joyería. Todos los derechos reservados.</p>
          <p>Hecho con amor en México</p>
        </div>
      </div>
    </footer>
  );
}
