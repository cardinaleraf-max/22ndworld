"use client";

import * as React from "react";
import Image from "next/image";
import { Plus, ArrowUpRight } from "lucide-react";
import { Glass } from "@/components/ui/liquid-glass";
import { useCart } from "@/components/site/cart";
import { CATEGORIES, FAMILIES, formatPrice, type CategoryId, type Family } from "@/lib/catalog";
import { cn } from "@/lib/utils";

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
        {/* "pavimento" con ombra di contatto */}
        <div aria-hidden className="absolute inset-x-[18%] bottom-[5%] h-[7%] rounded-[50%] bg-ink/25 blur-xl transition-transform duration-700 ease-out-quint group-hover:scale-x-90" />
        <Image
          key={`${v.handle}-f`}
          src={v.front}
          alt={`${family.name} — ${v.color}, fronte`}
          fill
          priority={priority}
          sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 50vw"
          className="object-contain p-[6%] transition-[opacity,transform] duration-700 ease-out-quint group-hover:-translate-y-1.5 group-hover:opacity-0 animate-in fade-in"
        />
        <Image
          key={`${v.handle}-b`}
          src={v.back}
          alt=""
          fill
          sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 50vw"
          className="object-contain p-[6%] opacity-0 transition-[opacity,transform] duration-700 ease-out-quint group-hover:-translate-y-1.5 group-hover:opacity-100"
        />

        <div className="absolute left-3 top-3 flex gap-1.5">
          <span className="label rounded-full bg-white/70 px-2.5 py-1 text-[10px] text-foreground backdrop-blur">{family.variants.length} {family.variants.length === 1 ? "colore" : "colori"}</span>
          {v.soldOut && <span className="label rounded-full bg-ink px-2.5 py-1 text-[10px] text-white">Sold out</span>}
        </div>

        {/* quick add in vetro */}
        <div className="absolute inset-x-3 bottom-3 flex justify-end">
          <Glass
            refract
            className={cn(
              "flex items-center overflow-hidden rounded-full transition-[width] duration-500 ease-out-quint",
              picking ? "w-full" : "w-12",
            )}
            style={{ ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.55)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.3)" }}
          >
            {picking ? (
              <div className="flex h-12 w-full items-center justify-between gap-1 px-1.5" role="group" aria-label="Scegli la taglia">
                {family.sizes.map((s) => (
                  <button key={s} type="button" onClick={() => addSize(s)} className="h-9 min-w-9 flex-1 rounded-full text-[11px] hover:bg-ink hover:text-white">
                    {s}
                  </button>
                ))}
                <button type="button" onClick={() => setPicking(false)} className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground hover:text-foreground" aria-label="Annulla">
                  <Plus className="size-4 rotate-45" />
                </button>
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

      <div className="mt-4 flex items-start justify-between gap-3 px-1">
        <div className="min-w-0">
          <h3 className="text-[13px] font-semibold leading-snug text-foreground">{family.name}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{v.color}</p>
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
              "relative size-5 rounded-full ring-offset-2 ring-offset-background transition-[box-shadow,transform] hover:scale-110",
              i === vi ? "ring-1 ring-ink" : "ring-0",
              x.soldOut && "opacity-45 after:absolute after:inset-0 after:m-auto after:h-px after:w-[130%] after:-translate-x-[12%] after:rotate-45 after:bg-ink",
            )}
            style={{ background: x.swatch, boxShadow: "inset 0 0 0 1px rgb(0 0 0 / 0.12), inset 0 1px 1px rgb(255 255 255 / 0.5)" }}
          />
        ))}
      </div>
      <a href={v.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex w-fit items-center gap-1 px-1 text-[11px] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground">
        Scheda prodotto <ArrowUpRight className="size-3" />
      </a>
    </article>
  );
}

export function ShopGrid() {
  const [cat, setCat] = React.useState<CategoryId>("all");
  const list = FAMILIES.filter((f) => cat === "all" || f.category === cat);
  return (
    <section id="shop" className="relative scroll-mt-28 bg-background py-24 sm:py-32">
      <span id="accessori" className="absolute top-0" aria-hidden />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="reveal">
            <p className="label mb-4 text-muted-foreground">The Everyday Edit</p>
            <h2 className="display text-[clamp(3rem,9vw,8.5rem)]">
              Everyday
              <br />
              uniform<span className="text-sky">.</span>
            </h2>
          </div>
          <Glass refract className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto rounded-full p-1.5 sm:mx-0 sm:w-fit" style={{ ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.75)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.5)" }} role="tablist" aria-label="Categorie">
            {CATEGORIES.map((c) => (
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
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
          {list.map((f, i) => <ProductCard key={f.id} family={f} priority={i < 4} />)}
        </div>
      </div>
    </section>
  );
}
