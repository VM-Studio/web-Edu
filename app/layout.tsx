import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abogado Reclamos Cirugías Maxilofaciales Buenos Aires | Estudio Legal",
  description: "Abogado especialista en reclamos de cobertura para cirugías maxilofaciales, ortognáticas y mentoplastia. Te ayudamos a que tu obra social o prepaga cubra tu cirugía.",
  keywords: ["abogado cirugías maxilofaciales", "reclamo cobertura", "amparo salud", "Buenos Aires", "cirugía ortognática", "mentoplastia", "obra social"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${cormorant.variable} antialiased bg-slate-50 text-slate-900`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
