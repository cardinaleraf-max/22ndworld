import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/site/product-view";
import { ALL_HANDLES, findVariant } from "@/lib/catalog";

export function generateStaticParams() {
  return ALL_HANDLES.map((handle) => ({ handle }));
}

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await params;
  const hit = findVariant(handle);
  if (!hit) return {};
  const title = hit.variant.page?.title ?? hit.family.name;
  const color = hit.variant.page?.colorLabel ?? hit.variant.color;
  return {
    title: `${title} · ${color} — 22ND`,
    description: hit.variant.page?.description ?? hit.family.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const hit = findVariant(handle);
  if (!hit) notFound();
  return <ProductView familyId={hit.family.id} handle={handle} />;
}
