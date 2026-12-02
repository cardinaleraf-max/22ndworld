import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono } from "next/font/google";
import { GlassDefs } from "@/components/ui/liquid-glass";
import { CartProvider } from "@/components/site/cart";
import { Announcement, Header } from "@/components/site/header";
import { Footer } from "@/components/site/story";
import "./globals.css";

// Display: grottesco pesante dei poster "Twenty Second" (Archivo, asse wdth per la versione condensata)
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"], display: "swap" });
// Testo: il tema originale usa 'SF Mono'. Su Apple viene usato quello (ui-monospace); altrove Geist Mono.
const mono = Geist_Mono({ variable: "--font-mono-fallback", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "22ND — Wear your moment",
  description: "22ND streetwear: felpe, hoodie, t-shirt e jogger dal fit boxy. Every second counts.",
};

export const viewport: Viewport = { themeColor: "#191919" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${archivo.variable} ${mono.variable} antialiased`}>
      <body>
        <GlassDefs />
        <CartProvider>
          <Announcement />
          <Header />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
