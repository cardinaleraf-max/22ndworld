import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopGrid } from "@/components/site/shop-grid";
import type { CategoryId } from "@/lib/catalog";

// Collezioni come sul sito originale: /collections/all, /collections/first-drop, /collections/accessories
const COLLECTIONS: Record<string, { title: string; eyebrow: string; lines: string[]; only?: CategoryId[] }> = {
  all: { title: "Shop all", eyebrow: "Shop all", lines: ["Shop", "all"] },
  "first-drop": { title: "First Drop", eyebrow: "First Drop", lines: ["First", "drop"] },
  accessories: { title: "Accessori", eyebrow: "Accessori", lines: ["Accessori"], only: ["accessori"] },
};

export function generateStaticParams() {
  return Object.keys(COLLECTIONS).map((handle) => ({ handle }));
}

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const c = COLLECTIONS[(await params).handle];
  return c ? { title: `${c.title} — 22ND` } : {};
}

export default async function CollectionPage({ params }: { params: Promise<{ handle: string }> }) {
  const c = COLLECTIONS[(await params).handle];
  if (!c) notFound();
  return (
    <main>
      <ShopGrid as="h1" eyebrow={c.eyebrow} title={c.lines} only={c.only} className="pt-36 sm:pt-40" />
    </main>
  );
}
