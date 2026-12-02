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

// Altezza schermo fissa su mobile: la barra del browser non fa più saltare la pagina (skill "schermo-stabile").
const VH_SCRIPT = `(function(){var d=document.documentElement,w=-1,s=0,l=0,t=matchMedia("(pointer: coarse)").matches,p=document.createElement("div");p.style.cssText="position:absolute;height:100lvh;width:0";d.appendChild(p);var L=p.offsetHeight;d.removeChild(p);function m(){var W=innerWidth,H=innerHeight;if(W!==w||!t){w=W;s=H;l=Math.max(H,L);L=0}else if(H>l){l=H}d.style.setProperty("--vh",s/100+"px");d.style.setProperty("--vhl",l/100+"px")}m();addEventListener("resize",m)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${archivo.variable} ${mono.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: VH_SCRIPT }} />
      </head>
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
