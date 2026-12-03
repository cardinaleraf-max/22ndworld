"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import ClothingRailHero from "@/components/ui/product-rail-gallery";
import { Glass } from "@/components/ui/liquid-glass";
import { useCart } from "@/components/site/cart";
import { RAIL_PIECES, SHIPPING_NOTE, formatPrice } from "@/lib/catalog";
import { SizeGuideLink } from "@/components/site/size-guide";
import { cn } from "@/lib/utils";

const LABELS = { front: "Fronte", back: "Retro", close: "Chiudi", show: "Mostra" };

function BuyBar({ index }: { index: number }) {
  const piece = RAIL_PIECES[index];
  const { add } = useCart();
  const [size, setSize] = React.useState<string | null>(null);
  const barRef = React.useRef<HTMLDivElement>(null);
  // altezza reale della barra: il dettaglio della rella lascia questo spazio libero (titolo mai coperto)
  React.useLayoutEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--buybar-h", `${Math.ceil(el.getBoundingClientRect().height) + 16}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  if (!piece) return null;
  const v = piece.variant;
  return createPortal(
    <div ref={barRef} className="pointer-events-none fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[60] flex justify-center px-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Glass refract interactive className="pointer-events-auto w-full max-w-[680px] rounded-[24px] p-2 sm:rounded-[26px] sm:p-2.5" style={{ ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.66)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.46)" }}>
        <div className="flex items-start justify-between gap-3 px-3 pb-1.5 pt-1">
          <div className="min-w-0">
            <p className="truncate text-[12px] font-semibold uppercase tracking-[0.06em]">{v.color}</p>
            <p className="text-[13px] font-semibold tabular-nums">{formatPrice(v.price)}</p>
            <p className="hidden text-[10px] leading-snug text-muted-foreground sm:block">{SHIPPING_NOTE}</p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <SizeGuideLink />
            <Link href={v.url} className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"><span className="sm:hidden">Scheda</span><span className="hidden sm:inline">Scheda completa</span></Link>
          </div>
        </div>
        <p className="-mt-0.5 px-3 pb-2 text-[10px] leading-snug text-muted-foreground sm:hidden">{SHIPPING_NOTE}</p>
        <div className="flex flex-wrap items-center gap-1.5 sm:flex-nowrap sm:gap-2">
          <div role="radiogroup" aria-label="Taglia" className="flex flex-1 gap-1">
            {piece.family.sizes.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={size === s}
                onClick={() => setSize(s)}
                className={cn("h-10 min-w-0 flex-1 rounded-full px-1 text-xs transition-colors sm:h-11", size === s ? "bg-ink text-white" : "bg-foreground/5 hover:bg-foreground/10")}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            type="button"
            disabled={!size || v.soldOut}
            onClick={() => size && add({ handle: v.handle, name: piece.family.name, color: v.color, size, price: v.price, image: v.front })}
            className="lg-press h-11 w-full rounded-full bg-ink px-6 sm:h-12 text-[12px] font-semibold uppercase tracking-[0.16em] text-white disabled:opacity-35 sm:w-auto"
          >
            {v.soldOut ? "Sold Out" : "Aggiungi al carrello"}
          </button>
        </div>
      </Glass>
    </div>,
    document.body,
  );
}

export function RailSection() {
  const [open, setOpen] = React.useState<number | null>(null);
  return (
    <section id="rail" className="relative scroll-mt-24 overflow-hidden bg-background pt-28">
      <div aria-hidden className="tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(80%_70%_at_50%_45%,black,transparent)]" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[38%] h-[520px] w-[min(1100px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(134_180_214/0.35),transparent)] blur-2xl" />

      <div className="relative mx-auto grid max-w-[1440px] gap-6 px-4 sm:px-8 md:grid-cols-[1fr_auto] md:items-end">
        <div className="reveal">
          <p className="label mb-4 text-muted-foreground">First Drop · 10 pezzi sulla rella</p>
          <h2 className="display text-[clamp(3rem,9vw,8.5rem)]">
            Sfiora la rella<span className="text-sky">.</span>
          </h2>
        </div>
        <p className="reveal max-w-[34ch] pb-2 text-[13px] leading-relaxed text-muted-foreground">
          <span className="[@media(pointer:coarse)]:hidden">Passa sopra ai capi per girarli, trascina una gruccia, apri un pezzo per vedere il retro.</span>
          <span className="hidden [@media(pointer:coarse)]:inline">Scorri la rella col dito: tocca un capo per portarlo al centro, toccalo ancora per aprirlo e vedere il retro.</span>{" "}
          Colori, carattere e street culture.
        </p>
      </div>

      <ClothingRailHero
        items={RAIL_PIECES}
        hanger="matte"
        autoplay
        interval={2400}
        labels={LABELS}
        caption="Tutti i colori del First Drop. Ogni secondo conta."
        onOpenChange={setOpen}
        className="relative mt-6 bg-transparent! [&>div.-z-10]:hidden"
        action={
          <Glass as="a" href="#shop" refract interactive className="lg-press inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em]" style={{ ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.7)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.45)" }}>
            <span>Acquista il drop</span>
          </Glass>
        }
      />
      {open !== null && <BuyBar key={open} index={open} />}
    </section>
  );
}
