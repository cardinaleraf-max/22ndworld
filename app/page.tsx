import { Hero } from "@/components/site/hero";
import { RailSection } from "@/components/site/rail-section";
import { ShopGrid } from "@/components/site/shop-grid";
import { Manifesto, NewChapter } from "@/components/site/story";

export default function Home() {
  return (
    <main>
      <Hero />
      <RailSection />
      <ShopGrid />
      <NewChapter />
      <Manifesto />
    </main>
  );
}
