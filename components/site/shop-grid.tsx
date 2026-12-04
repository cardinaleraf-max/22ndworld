"use client";

import * as React from "react";
import { Plus, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Glass } from "@/components/ui/liquid-glass";
import { useCart } from "@/components/site/cart";
import { CATEGORIES, FAMILIES, formatPrice, type CategoryId, type Family } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { SizeGuideLink } from "@/components/site/size-guide";

function ProductCard({ family, priority }: { family: Family; priority?: boolean }) {
  const { add } = useCart();
  const firstAvailable = Math.max(0, family.variants.findIndex((v) => !v.soldOut));
  const [vi, setVi] = React.useState(firstAvailable);
  const [picking, setPicking] = React.useState(false);
  const v = family.variants[vi];
  const single = family.sizes.length === 1;

  const addSize = (size: string) => {
    add({ handle: v.handle, name: family.name, color: v.color, size, price: v.price, image: v.front });
    setPicking(false);
  };

  return (
    <article className="reveal group relative flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-[radial-gradient(90%_70%_at_50%_38%,#ffffff_0%,#f0efee_60%,#e6e5e3_100%)]">
        <Link href={v.url} aria-label={`${family.name} ${v.color} — scheda prodotto`} className="absolute inset-0 z-0" />
        {/* "pavimento" con ombra di contatto */}
        <div aria-hidden className="pointer-events-none absolute inset-x-[18%] bottom-[5%] h-[7%] rounded-[50%] bg-ink/25 blur-xl transition-transform duration-700 ease-out-quint group-hover:scale-x-90" />
        <img
          key={`${v.handle}-f`}
          src={v.front}
          alt={`${family.name} — ${v.color}, fronte`}
          {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
          decoding="async"
          className="pointer-events-none absolute inset-0 size-full object-contain p-[6%] transition-[opacity,transform] duration-700 ease-out-quint group-hover:-translate-y-1.5 group-hover:opacity-0 animate-in fade-in"
        />
        <img
          key={`${v.handle}-b`}
          src={v.back}
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 size-full object-contain p-[6%] opacity-0 transition-[opacity,transform] duration-700 ease-out-quint group-hover:-translate-y-1.5 group-hover:opacity-100"
        />

        <div className="pointer-events-none absolute left-3 top-3 flex gap-1.5">
          <span className="label rounded-full bg-sky px-2.5 py-1 text-[10px] text-ink">Saldi</span>
          {v.soldOut && <span className="label rounded-full bg-ink px-2.5 py-1 text-[10px] text-white">Sold Out</span>}
        </div>

        {/* quick add in vetro */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-end">
          <Glass
            refract
            className={cn(
              "lg-solid pointer-events-auto flex items-center overflow-hidden transition-[width,border-radius] duration-500 ease-out-quint",
              picking ? "w-full rounded-[20px]" : "w-12 rounded-full",
            )}
            style={{ ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.55)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.3)" }}
          >
            {picking ? (
              <div className="w-full p-1.5" role="group" aria-label="Scegli la taglia">
                <div className="flex items-center justify-between pl-2.5">
                  <span className="label text-[10px] text-foreground/70">Taglia</span>
                  <button type="button" onClick={() => setPicking(false)} className="grid size-8 place-items-center rounded-full text-muted-foreground hover:text-foreground" aria-label="Annulla">
                    <Plus className="size-4 rotate-45" />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-1 lg:grid-cols-6">
                  {family.sizes.map((s) => (
                    <button key={s} type="button" onClick={() => addSize(s)} className="h-9 rounded-full bg-white/45 text-[11px] hover:bg-ink hover:text-white">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <button
                type="button"
                disabled={v.soldOut}
                onClick={() => (single ? addSize(family.sizes[0]) : setPicking(true))}
                className="grid size-12 shrink-0 place-items-center disabled:opacity-40"
                aria-label={`Aggiungi ${family.name} ${v.color} al carrello`}
              >
                <Plus className="size-5" />
              </button>
            )}
          </Glass>
        </div>
      </div>

      <div className="mt-3.5 flex flex-col gap-1 px-1 sm:mt-4 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        <div className="min-w-0">
          <h3 className="text-[13px] font-semibold leading-snug text-foreground"><Link href={v.url} className="hover:underline underline-offset-4">{family.name}</Link></h3>
          <p className="mt-0.5 text-[11px] uppercase tracking-[0.04em] text-muted-foreground">{v.color}</p>
        </div>
        <p className="text-[13px] font-semibold tabular-nums text-foreground">{formatPrice(v.price)}</p>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5 px-1" role="radiogroup" aria-label={`Colori ${family.name}`}>
        {family.variants.map((x, i) => (
          <button
            key={x.handle}
            type="button"
            role="radio"
            aria-checked={i === vi}
            aria-label={`${x.color}${x.soldOut ? " (sold out)" : ""}`}
            title={x.color}
            onClick={() => { setVi(i); setPicking(false); }}
            className={cn(
              "relative size-5 rounded-full ring-offset-2 before:absolute before:-inset-1 before:content-[''] ring-offset-background transition-[box-shadow,transform] hover:scale-110",
              i === vi ? "ring-1 ring-ink" : "ring-0",
              x.soldOut && "opacity-45 after:absolute after:inset-0 after:m-auto after:h-px after:w-[130%] after:-translate-x-[12%] after:rotate-45 after:bg-ink",
            )}
            style={{ background: x.swatch, boxShadow: "inset 0 0 0 1px rgb(0 0 0 / 0.12), inset 0 1px 1px rgb(255 255 255 / 0.5)" }}
          />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 px-1">
        <Link href={v.url} className="inline-flex w-fit items-center gap-1 whitespace-nowrap text-[11px] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground">
          Scheda prodotto <ArrowRight className="size-3" />
        </Link>
        <SizeGuideLink className="whitespace-nowrap text-[11px] uppercase tracking-[0.14em] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline" />
      </div>
    </article>
  );
}

export function ShopGrid({
  eyebrow = "The Everyday Edit · 22ND — Everyday uniform",
  title = ["Everyday", "uniform"],
  only,
  as: Heading = "h2",
  className,
}: {
  eyebrow?: string;
  title?: string[];
  /** limita la griglia a queste categorie (pagina collezione) */
  only?: CategoryId[];
  as?: "h1" | "h2";
  className?: string;
}) {
  const [cat, setCat] = React.useState<CategoryId>("all");
  const pool = FAMILIES.filter((f) => !only || only.includes(f.category));
  const tabs = CATEGORIES.filter((c) => c.id === "all" || pool.some((f) => f.category === c.id));
  const list = pool.filter((f) => cat === "all" || f.category === cat);
  const count = list.reduce((n, f) => n + f.variants.length, 0);
  return (
    <section id="shop" className={cn("relative scroll-mt-28 bg-background py-24 sm:py-32", className)}>
      <span id="accessori" className="absolute top-0" aria-hidden />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="reveal">
            <p className="label mb-4 text-muted-foreground">{eyebrow} · {count} prodotti</p>
            <Heading className="display text-[clamp(3rem,9vw,8.5rem)]">
              {title.map((line, i) => (
                <React.Fragment key={line}>
                  {i > 0 && <br />}
                  {line}
                  {i === title.length - 1 && <span className="text-sky">.</span>}
                </React.Fragment>
              ))}
            </Heading>
          </div>
          {tabs.length > 2 && (
            <Glass refract className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto rounded-full p-1.5 sm:mx-0 sm:w-fit" style={{ ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.75)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.5)" }} role="tablist" aria-label="Categorie">
              {tabs.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={cat === c.id}
                  onClick={() => setCat(c.id)}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] transition-colors duration-300",
                    cat === c.id ? "bg-ink text-white" : "text-foreground/70 hover:text-foreground",
                  )}
                >
                  {c.label}
                </button>
              ))}
            </Glass>
          )}
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
          {list.map((f, i) => <ProductCard key={f.id} family={f} priority={Heading === "h1" && i < 4} />)}
        </div>
      </div>
    </section>
  );
}
