import raw from "./catalog.json";
import pagesRaw from "./product-pages.json";
import type { GarmentKind, RailGarment } from "@/components/ui/product-rail-gallery";

export const STORE_URL = "https://www.22ndworld.com";

type RawVariant = (typeof raw)[number];

export type FamilyId = "tee" | "crew" | "hoodie" | "zip" | "cuffed" | "wide" | "beanie" | "shirt" | "socks" | "bandana" | "boxer";
export type CategoryId = "all" | "top" | "felpe" | "hoodie" | "pantaloni" | "accessori";

export interface SizeOption {
  label: string;
  /** null = il sito non indica la disponibilità per taglia */
  available: boolean | null;
}

/** Dati letti dalla scheda prodotto del sito (lib/product-pages.json). */
export interface ProductPageData {
  title: string | null;
  price: string | null;
  colorLabel: string | null;
  sku: string | null;
  sizes: SizeOption[];
  composition: string | null;
  madeIn: string | null;
  description: string | null;
  /** foto della galleria, scaricate in public/gallery */
  images: string[];
}

const PAGES = pagesRaw as Record<string, ProductPageData>;

export interface Variant {
  handle: string;
  color: string;
  swatch: string;
  price: number;
  soldOut: boolean;
  front: string;
  back: string;
  /** pagina prodotto interna */
  url: string;
  page: ProductPageData | null;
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

// Dati presi dalle schede prodotto di 22ndworld.com (titoli, descrizioni, taglie, composizione: testo originale).
// Le descrizioni complete arriveranno da Shopify quando colleghiamo la Storefront API.
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const ONE = ["Taglia Unica"];

const META: Record<FamilyId, Omit<Family, "id" | "variants">> = {
  tee: { name: "T-Shirt Boxy con Logo Ricamato", category: "top", kind: "tee", description: "Questa t-shirt in jersey di cotone con boxy fit offre una vestibilità ampia e rilassata.", details: ["100% CO", "MADE IN ITALY"], sizes: SIZES },
  crew: { name: "Felpa Girocollo dal Fit Boxy", category: "felpe", kind: "knit", description: "Felpa girocollo con boxy fit offre un look moderno e rilassato, arricchito da rifiniture a costina per una vestibilità perfetta.", details: ["100% CO"], sizes: SIZES },
  hoodie: { name: "Boxy Fit Hoodie", category: "hoodie", kind: "hoodie", description: "Scopri la combinazione perfetta di stile e comfort con questa felpa con cappuccio dal design boxy fit strutturato.", details: ["100% CO"], sizes: SIZES },
  zip: { name: "Zip Hoodie", category: "hoodie", kind: "hoodie", description: "Felpa zip con cappuccio boxy fit, offre un look moderno e rilassato, arricchito da rifiniture a costina per una vestibilità perfetta.", details: ["100% CO"], sizes: SIZES },
  cuffed: { name: "Cuffed Joggers", category: "pantaloni", kind: "tee", description: "Con un design moderno a gamba aperta e una cintura elasticizzata in vita e sul fondo della gamba per il massimo comfort.", details: ["100% CO"], sizes: SIZES },
  wide: { name: "Wide Legs Joggers", category: "pantaloni", kind: "tee", description: "Con un design moderno a gamba aperta e vita elasticizzata per il massimo comfort, questo jogger offre una lunghezza ideale che si poggia perfettamente sulle sneaker.", details: ["100% CO"], sizes: SIZES },
  shirt: { name: "Camicia In Popeline", category: "top", kind: "shirt", description: "Camicia a maniche lunghe in popeline di cotone, caratterizzata da un pattern a righe verticali in tonalità azzurre.", details: ["100% CO"], sizes: SIZES },
  beanie: { name: "Beanie in Lana 22ND", category: "accessori", kind: "tee", description: "Cappello beanie in lana con logo jaquard a contrasti sul fronte.", details: ["100% CO", "MADE IN ITALY"], sizes: ONE },
  socks: { name: "Calza Bipack 22nd", category: "accessori", kind: "tee", description: "Calza in cotone con logo jaquard a contrasto.", details: ["100% CO", "MADE IN ITALY"], sizes: ["41/45"] },
  bandana: { name: "Bandana Logo", category: "accessori", kind: "tee", description: "Bandana quadrata in tessuto leggero con stampa all-over.", details: [], sizes: ONE },
  boxer: { name: "Boxer In Popeline 22nd", category: "accessori", kind: "tee", description: "Realizzato in morbido popeline di cotone, questo boxer offre leggerezza, traspirabilità e massimo comfort per l'uso quotidiano.", details: [], sizes: SIZES },
};

/** Guida taglie del sito (uguale su tutte le schede). */
export const SIZE_GUIDE = {
  sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  rows: [
    { label: "Torace (cm)", values: [88, 92, 96, 100, 104, 106] },
    { label: "Vita (cm)", values: [76, 80, 84, 88, 92, 96] },
    { label: "Bacino (cm)", values: [92, 96, 100, 104, 108, 112] },
  ],
};

export const SHIPPING_NOTE = "Iva inclusa. Costo di spedizione calcolato al checkout.";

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
    url: `/products/${v.handle}`,
    page: PAGES[v.handle] ?? null,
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

/** Formato prezzi del sito: "€39,00". */
export const formatPrice = (value: number) => `€${value.toFixed(2).replace(".", ",")}`;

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

export function findVariant(handle: string) {
  for (const family of FAMILIES) {
    const variant = family.variants.find((v) => v.handle === handle);
    if (variant) return { family, variant };
  }
  return null;
}

export const ALL_HANDLES = FAMILIES.flatMap((f) => f.variants.map((v) => v.handle));
