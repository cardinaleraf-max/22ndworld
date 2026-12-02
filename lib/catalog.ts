import raw from "./catalog.json";
import type { GarmentKind, RailGarment } from "@/components/ui/product-rail-gallery";

export const STORE_URL = "https://www.22ndworld.com";

type RawVariant = (typeof raw)[number];

export type FamilyId = "tee" | "crew" | "hoodie" | "zip" | "cuffed" | "wide" | "beanie" | "shirt" | "socks" | "bandana" | "boxer";
export type CategoryId = "all" | "top" | "felpe" | "hoodie" | "pantaloni" | "accessori";

export interface Variant {
  handle: string;
  color: string;
  swatch: string;
  price: number;
  soldOut: boolean;
  front: string;
  back: string;
  url: string;
}

export interface Family {
  id: FamilyId;
  name: string;
  category: Exclude<CategoryId, "all">;
  kind: GarmentKind;
  description: string;
  details: string[];
  sizes: string[];
  variants: Variant[];
}

const APPAREL = ["XS", "S", "M", "L", "XL"];
const ONE = ["Unica"];

const META: Record<FamilyId, Omit<Family, "id" | "variants">> = {
  tee: { name: "T-Shirt Boxy con Logo Ricamato", category: "top", kind: "tee", description: "T-shirt in jersey di cotone con boxy fit: vestibilità ampia e rilassata, logo 22ND ricamato sul petto.", details: ["Jersey di cotone", "Boxy fit", "Logo ricamato"], sizes: APPAREL },
  crew: { name: "Felpa Girocollo dal Fit Boxy", category: "felpe", kind: "knit", description: "Felpa girocollo unisex dal fit boxy, con polsini e fondo a costine e logo 22ND ricamato sul petto.", details: ["Unisex", "Boxy fit", "Logo ricamato"], sizes: APPAREL },
  hoodie: { name: "Boxy Fit Hoodie", category: "hoodie", kind: "hoodie", description: "Felpa con cappuccio unisex dal fit boxy, tasca a marsupio e logo 22ND ricamato.", details: ["Unisex", "Boxy fit", "Tasca a marsupio"], sizes: APPAREL },
  zip: { name: "Zip Hoodie", category: "hoodie", kind: "hoodie", description: "Felpa con cappuccio e zip intera, fit boxy, tasche frontali e logo 22ND ricamato.", details: ["Unisex", "Zip intera", "Logo ricamato"], sizes: APPAREL },
  cuffed: { name: "Cuffed Joggers", category: "pantaloni", kind: "tee", description: "Jogger unisex con elastico in vita e fondo a costine.", details: ["Unisex", "Fondo a costine", "Elastico in vita"], sizes: APPAREL },
  wide: { name: "Wide Legs Joggers", category: "pantaloni", kind: "tee", description: "Pantalone dalla gamba ampia con elastico in vita, coordinato con felpe e hoodie.", details: ["Unisex", "Gamba ampia", "Elastico in vita"], sizes: APPAREL },
  shirt: { name: "Camicia in Popeline", category: "top", kind: "shirt", description: "Camicia a maniche lunghe in popeline di cotone.", details: ["Popeline di cotone", "Maniche lunghe"], sizes: APPAREL },
  beanie: { name: "Beanie in Lana 22ND", category: "accessori", kind: "tee", description: "Berretto in maglia con logo 22ND in jacquard. Made in Italy.", details: ["Made in Italy", "Logo jacquard"], sizes: ONE },
  socks: { name: "Calza Bipack", category: "accessori", kind: "tee", description: "Confezione da due paia di calze con logo 22ND.", details: ["2 paia", "Logo 22ND"], sizes: ONE },
  bandana: { name: "Bandana Logo", category: "accessori", kind: "tee", description: "Bandana con motivo paisley e logo 22ND al centro.", details: ["Paisley", "Logo 22ND"], sizes: ONE },
  boxer: { name: "Boxer in Popeline", category: "accessori", kind: "tee", description: "Boxer in popeline con elastico logato TWENTYsecond.", details: ["Popeline", "Elastico logato"], sizes: APPAREL },
};

const ORDER: FamilyId[] = ["crew", "hoodie", "zip", "tee", "wide", "cuffed", "shirt", "beanie", "bandana", "socks", "boxer"];

function variant(v: RawVariant): Variant {
  const base = `/products/${v.handle}`;
  const hasFront = Boolean(v.front);
  return {
    handle: v.handle,
    color: v.color,
    swatch: v.swatch,
    price: v.price,
    soldOut: v.soldOut,
    front: hasFront ? `${base}-f.webp` : `${base}-b.webp`,
    back: `${base}-b.webp`,
    url: `${STORE_URL}/collections/all/products/${v.handle}`,
  };
}

export const FAMILIES: Family[] = ORDER.map((id) => ({
  id,
  ...META[id],
  variants: raw.filter((v) => v.family === id).map(variant),
}));

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "all", label: "Tutto" },
  { id: "felpe", label: "Felpe" },
  { id: "hoodie", label: "Hoodie" },
  { id: "top", label: "Tee & Camicie" },
  { id: "pantaloni", label: "Pantaloni" },
  { id: "accessori", label: "Accessori" },
];

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", minimumFractionDigits: value % 1 ? 2 : 0 }).format(value);

const RAIL_ORDER = [
  "jersey-t-shirt-unisex-off-white-f4ttmath004-002",
  "sweatshirt-unisex-cielo-sky-f4ttmasw003-186",
  "hoodie-unisex-bordeaux-f4ttmahs002-177",
  "sweatshirt-unisex-tiffany-f4ttmasw003-114",
  "hoodie-zip-unisex-grigio-melange-melange-gray-f4ttmazh001-101",
  "jersey-t-shirt-unisex-nero-black-f4ttmath004-110",
  "hoodie-unisex-tabacco-tobacco-f4ttmahs002-097",
  "sweatshirt-unisex-verde-green-f4ttmasw003-080",
  "hoodie-unisex-crema-cream-f4ttmahs002-013",
  "hoodie-zip-unisex-blu-blue-f4ttmazh001-060",
];

export interface RailPiece extends RailGarment {
  family: Family;
  variant: Variant;
}

export const RAIL_PIECES: RailPiece[] = RAIL_ORDER.map((handle) => {
  const family = FAMILIES.find((f) => f.variants.some((v) => v.handle === handle))!;
  const v = family.variants.find((x) => x.handle === handle)!;
  return {
    id: handle,
    name: `${family.name} · ${v.color}`,
    description: family.description,
    kind: family.kind,
    color: v.swatch,
    tag: formatPrice(v.price),
    details: family.details,
    image: `/rail/${handle}-f.webp`,
    backImage: `/rail/${handle}-b.webp`,
    family,
    variant: v,
  };
});
