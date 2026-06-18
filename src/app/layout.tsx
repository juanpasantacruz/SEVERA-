import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppButton from "@/components/WhatsAppButton";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: "SEVERA — Joyería de Lujo",
    template: "%s | SEVERA",
  },
  description:
    "Joyería de lujo artesanal. Descubre anillos, collares, pulseras y aretes en oro y plata con diseños exclusivos. Envío gratis en compras mayores a $5,000 MXN.",
  keywords: [
    "joyería", "lujo", "anillos", "collares", "pulseras", "aretes",
    "oro", "plata", "diamantes", "SEVERA", "joyería fina",
  ],
  openGraph: {
    title: "SEVERA — Joyería de Lujo",
    description:
      "Joyería de lujo artesanal. Piezas únicas creadas para celebrar la vida.",
    type: "website",
    locale: "es_MX",
    siteName: "SEVERA",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${poppins.variable} ${playfair.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <CartDrawer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
