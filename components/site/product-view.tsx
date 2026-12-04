"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Glass } from "@/components/ui/liquid-glass";
import { useCart } from "@/components/site/cart";
import { SizeGuideLink } from "@/components/site/size-guide";
import { CATEGORIES, FAMILIES, SHIPPING_NOTE, formatPrice, type FamilyId } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function ProductView({ familyId, handle }: { familyId: FamilyId; handle: string }) {
  const family = FAMILIES.find((f) => f.id === familyId)!;
  const variant = family.variants.find((v) => v.handle === handle)!;
  const page = variant.page;
  const { add } = useCart();

  const title = page?.title ?? family.name;
  const colorLabel = page?.colorLabel ?? variant.color;
  const sizes = page?.sizes?.length ? page.sizes : family.sizes.map((label) => ({ label, available: null }));
  const images = page?.images?.length ? page.images : [variant.front, variant.back];
  const description = page?.description ?? family.description;
  const category = CATEGORIES.find((c) => c.id === family.category)?.label;

  const [size, setSize] = React.useState<string | null>(sizes.length === 1 ? sizes[0].label : null);
  const [slide, setSlide] = React.useState(0);
  const sold = variant.soldOut;
  const addToCart = () => size && add({ handle: variant.handle, name: title, color: colorLabel, size, price: variant.price, image: variant.front });

  // Mobile: barra d'acquisto fissa in basso finché il pulsante principale non è sullo schermo
  const ctaRef = React.useRef<HTMLButtonElement>(null);
  const sizesRef = React.useRef<HTMLDivElement>(null);
  const [ctaVisible, setCtaVisible] = React.useState(true);
  const [footerVisible, setFooterVisible] = React.useState(false);
  React.useEffect(() => {
    const cta = ctaRef.current;
    const footer = document.querySelector("footer");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === cta) setCtaVisible(e.isIntersecting);
        else setFooterVisible(e.isIntersecting);
      }
    });
    if (cta) io.observe(cta);
    if (footer) io.observe(footer);
    return () => io.disconnect();
  }, []);
  const showBar = !ctaVisible && !footerVisible;

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    setSlide(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <main className="mx-auto max-w-[1440px] px-4 pb-24 pt-28 sm:px-8 sm:pt-32">
      <nav aria-label="Percorso" className="label mb-6 flex items-center gap-2 text-muted-foreground">
        <Link href="/#shop" className="inline-flex items-center gap-1.5 hover:text-foreground"><ArrowLeft className="size-3.5" /> Shop all</Link>
        <span aria-hidden>/</span>
        <span>{category}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12">
        {/* Galleria: carosello su mobile, griglia su desktop */}
        <section aria-label="Foto prodotto">
          <div className="relative lg:hidden">
            <div className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-[22px]" onScroll={onScroll}>
              {images.map((src, i) => (
                <div key={src} className="relative aspect-[2/3] w-full shrink-0 snap-center bg-[#f6f6f6]">
                  <img src={src} alt={`${title} ${colorLabel} — foto ${i + 1}`} {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} decoding="async" className="absolute inset-0 size-full object-cover" />
                </div>
              ))}
            </div>
            <Glass refract className="label absolute bottom-3 left-3 rounded-full px-3 py-1.5 text-[10px]" style={{ ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.6)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.4)" }}>
              <span className="tabular-nums">{String(slide + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
            </Glass>
          </div>
          <div className="hidden grid-cols-2 gap-3 lg:grid">
            {images.map((src, i) => (
              <div key={src} className={cn("relative overflow-hidden rounded-[22px] bg-[#f6f6f6]", i === 0 ? "col-span-2 aspect-[4/5]" : "aspect-[2/3]")}>
                <img src={src} alt={`${title} ${colorLabel} — foto ${i + 1}`} {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} decoding="async" className="absolute inset-0 size-full object-cover" />
              </div>
            ))}
          </div>
        </section>

        {/* Info */}
        <section aria-label="Dettagli prodotto" className="lg:sticky lg:top-28 lg:self-start">
          <Glass refract interactive className="rounded-[28px] p-6 sm:p-8" style={{ ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.72)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.5)" }}>
            <div className="flex gap-1.5">
              <span className="label rounded-full bg-sky px-2.5 py-1 text-[10px] text-ink">Saldi</span>
              {sold && <span className="label rounded-full bg-ink px-2.5 py-1 text-[10px] text-white">Sold Out</span>}
            </div>
            <h1 className="display mt-4 text-[clamp(2.4rem,4.4vw,4rem)]">{title}</h1>
            <p className="mt-4 text-xl font-semibold tabular-nums">{page?.price ?? formatPrice(variant.price)}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">{SHIPPING_NOTE}</p>

            <div className="mt-7">
              <p className="label text-muted-foreground">Colore · <span className="text-foreground">{colorLabel}</span></p>
              <div className="mt-3 flex flex-wrap gap-2" role="list">
                {family.variants.map((v) => (
                  <Link
                    key={v.handle}
                    href={v.url}
                    scroll={false}
                    role="listitem"
                    aria-label={`${v.page?.colorLabel ?? v.color}${v.soldOut ? " (Sold Out)" : ""}`}
                    aria-current={v.handle === handle ? "true" : undefined}
                    title={v.page?.colorLabel ?? v.color}
                    className={cn(
                      "relative size-8 rounded-full ring-offset-2 ring-offset-white transition-transform hover:scale-110",
                      v.handle === handle ? "ring-1 ring-ink" : "",
                      v.soldOut && "opacity-45 after:absolute after:inset-0 after:m-auto after:h-px after:w-[130%] after:-translate-x-[12%] after:rotate-45 after:bg-ink",
                    )}
                    style={{ background: v.swatch, boxShadow: "inset 0 0 0 1px rgb(0 0 0 / 0.12), inset 0 1px 1px rgb(255 255 255 / 0.5)" }}
                  />
                ))}
              </div>
            </div>

            <div className="mt-7">
              <div className="flex items-center justify-between">
                <p className="label text-muted-foreground">Taglia{size ? <> · <span className="text-foreground">{size}</span></> : null}</p>
                <SizeGuideLink />
              </div>
              <div ref={sizesRef} role="radiogroup" aria-label="Taglia" className={cn("mt-3 grid scroll-mt-40 gap-1.5", sizes.length > 3 ? "grid-cols-6" : "grid-cols-3")}>
                {sizes.map((s) => {
                  const off = sold || s.available === false;
                  return (
                    <button
                      key={s.label}
                      type="button"
                      role="radio"
                      aria-checked={size === s.label}
                      disabled={off}
                      onClick={() => setSize(s.label)}
                      className={cn(
                        "h-11 rounded-full px-1 text-xs transition-colors",
                        size === s.label ? "bg-ink text-white" : "bg-foreground/5 hover:bg-foreground/10",
                        off && "cursor-not-allowed text-muted-foreground line-through opacity-50",
                      )}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              ref={ctaRef}
              type="button"
              disabled={!size || sold}
              onClick={addToCart}
              className="lg-press mt-6 h-14 w-full rounded-full bg-ink text-[12px] font-semibold uppercase tracking-[0.18em] text-white disabled:opacity-35"
            >
              {sold ? "Sold Out" : "Aggiungi al carrello"}
            </button>

            {description && <p className="mt-8 text-[13px] leading-relaxed text-foreground/80">{description}</p>}

            <dl className="mt-6 divide-y divide-foreground/10 border-y border-foreground/10 text-[12px]">
              {page?.composition && (
                <div className="flex justify-between py-3"><dt className="text-muted-foreground">Composizione</dt><dd>{page.composition}</dd></div>
              )}
              {page?.madeIn && (
                <div className="flex justify-between py-3"><dt className="text-muted-foreground">Made in</dt><dd>{page.madeIn}</dd></div>
              )}
              {page?.sku && (
                <div className="flex justify-between py-3"><dt className="text-muted-foreground">SKU</dt><dd className="tabular-nums">{page.sku}</dd></div>
              )}
            </dl>
          </Glass>
        </section>
      </div>

      {family.variants.length > 1 && <OtherColors familyId={family.id} handle={handle} title={title} />}

      <div
        aria-hidden={!showBar}
        inert={!showBar}
        className={cn(
          "pointer-events-none fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-3 transition-[opacity,transform] duration-500 ease-out-quint lg:hidden",
          showBar ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        )}
      >
        <Glass refract className="pointer-events-auto flex w-full max-w-[520px] items-center gap-3 rounded-full p-1.5 pl-5" style={{ ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.78)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.6)" }}>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] uppercase tracking-[0.06em] text-muted-foreground">{colorLabel}{size ? ` · ${size}` : ""}</p>
            <p className="text-[13px] font-semibold tabular-nums">{page?.price ?? formatPrice(variant.price)}</p>
          </div>
          <button
            type="button"
            disabled={sold}
            onClick={() => (size ? addToCart() : sizesRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }))}
            className="lg-press h-12 shrink-0 rounded-full bg-ink px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-white disabled:opacity-35"
          >
            {sold ? "Sold Out" : size ? "Aggiungi" : "Scegli la taglia"}
          </button>
        </Glass>
      </div>
    </main>
  );
}

/** Altri colori: griglia su desktop (tutti visibili), carosello con frecce su mobile. */
function OtherColors({ familyId, handle, title }: { familyId: FamilyId; handle: string; title: string }) {
  const family = FAMILIES.find((f) => f.id === familyId)!;
  const others = family.variants.filter((v) => v.handle !== handle);
  const ref = React.useRef<HTMLDivElement>(null);
  const [edge, setEdge] = React.useState({ start: true, end: others.length <= 2 });
  const update = () => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  const go = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section aria-label="Altri colori" className="mt-24">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="label text-muted-foreground">{title} · {others.length} {others.length === 1 ? "colore" : "colori"}</p>
          <h2 className="display mt-3 text-[clamp(2.4rem,6vw,5rem)]">Altri colori<span className="text-sky">.</span></h2>
        </div>
        <div className="flex gap-2 md:hidden">
          {([-1, 1] as const).map((dir) => (
            <Glass
              key={dir}
              as="button"
              type="button"
              refract
              onClick={() => go(dir)}
              disabled={dir === -1 ? edge.start : edge.end}
              aria-label={dir === -1 ? "Colori precedenti" : "Colori successivi"}
              className="lg-press grid size-11 place-items-center rounded-full disabled:opacity-35"
              style={{ ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.8)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.6)" }}
            >
              {dir === -1 ? <ChevronLeft className="size-5" /> : <ChevronRight className="size-5" />}
            </Glass>
          ))}
        </div>
      </div>
      <div
        ref={ref}
        onScroll={update}
        className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 md:mx-0 md:grid md:snap-none md:grid-cols-4 md:gap-x-4 md:gap-y-10 md:overflow-visible md:px-0 lg:grid-cols-5 xl:grid-cols-6"
      >
        {others.map((v) => (
          <Link key={v.handle} href={v.url} className="group w-[42vw] max-w-[240px] shrink-0 snap-start md:w-auto md:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[radial-gradient(90%_70%_at_50%_38%,#ffffff_0%,#f0efee_60%,#e6e5e3_100%)]">
              <img src={v.front} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-contain p-[7%] transition-transform duration-700 ease-out-quint group-hover:-translate-y-1.5" />
              {v.soldOut && <span className="label absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[10px] text-white">Sold Out</span>}
            </div>
            <p className="mt-3 text-[11px] uppercase tracking-[0.04em] text-muted-foreground">{v.page?.colorLabel ?? v.color}</p>
            <p className="text-[13px] font-semibold tabular-nums">{formatPrice(v.price)}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
