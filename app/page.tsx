import { CartProvider } from "@/components/site/cart";
import { Announcement, Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { RailSection } from "@/components/site/rail-section";
import { ShopGrid } from "@/components/site/shop-grid";
import { Footer, Manifesto, NewChapter } from "@/components/site/story";

export default function Home() {
  return (
    <CartProvider>
      <div id="top" />
      <Announcement />
      <Header />
      <main>
        <Hero />
        <RailSection />
        <ShopGrid />
        <NewChapter />
        <Manifesto />
      </main>
      <Footer />
    </CartProvider>
  );
}
