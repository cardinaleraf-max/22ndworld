"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { Minus, Plus, X, Gift } from "lucide-react";
import { Glass } from "@/components/ui/liquid-glass";
import { SHIPPING_NOTE, formatPrice } from "@/lib/catalog";
import { FREE_SHIPPING_IT } from "@/lib/site-info";
import { cn } from "@/lib/utils";

export interface CartLine {
  key: string;
  handle: string;
  name: string;
  color: string;
  size: string;
  price: number;
  image: string;
  qty: number;
}

type CartApi = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (line: Omit<CartLine, "key" | "qty">) => void;
  setQty: (key: string, qty: number) => void;
};

const CartContext = React.createContext<CartApi | null>(null);
export const useCart = () => {
  const ctx = React.useContext(CartContext);
  if (!ctx) throw new Error("useCart fuori da CartProvider");
  return ctx;
};

/** Soglie omaggi dal sito originale: "Spendi 99€, 169€ o 299€ e ricevi omaggi esclusivi". */
export const GIFT_TIERS = [99, 169, 299];

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = React.useState<CartLine[]>([]);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem("22nd-cart");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- ripristino del carrello salvato dopo l'idratazione
      if (saved) setLines(JSON.parse(saved));
    } catch {}
  }, []);
  React.useEffect(() => {
    try { localStorage.setItem("22nd-cart", JSON.stringify(lines)); } catch {}
  }, [lines]);

  const add = React.useCallback((line: Omit<CartLine, "key" | "qty">) => {
    const key = `${line.handle}:${line.size}`;
    setLines((old) => {
      const hit = old.find((l) => l.key === key);
      if (hit) return old.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
      return [...old, { ...line, key, qty: 1 }];
    });
    setOpen(true);
  }, []);
  const setQty = React.useCallback((key: string, qty: number) => {
    setLines((old) => (qty <= 0 ? old.filter((l) => l.key !== key) : old.map((l) => (l.key === key ? { ...l, qty } : l))));
  }, []);

  const value = React.useMemo<CartApi>(() => ({
    lines,
    count: lines.reduce((n, l) => n + l.qty, 0),
    subtotal: lines.reduce((n, l) => n + l.qty * l.price, 0),
    open,
    setOpen,
    add,
    setQty,
  }), [lines, open, add, setQty]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}

function GiftMeter({ subtotal }: { subtotal: number }) {
  const next = GIFT_TIERS.find((t) => subtotal < t);
  const unlocked = GIFT_TIERS.filter((t) => subtotal >= t).length;
  const max = GIFT_TIERS[GIFT_TIERS.length - 1];
  return (
    <div className="space-y-3">
      <p className="flex items-center gap-2 text-xs text-foreground">
        <Gift className="size-3.5 text-sky-deep" aria-hidden />
        {next
          ? <>Ti mancano <strong className="font-semibold">{formatPrice(next - subtotal)}</strong> per l&apos;omaggio {String(unlocked + 1).padStart(2, "0")}</>
          : <>Hai sbloccato tutti e tre gli omaggi esclusivi.</>}
      </p>
      <div className="relative h-1.5 rounded-full bg-foreground/10">
        <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-sky to-signal transition-[width] duration-700 ease-out-quint" style={{ width: `${Math.min(100, (subtotal / max) * 100)}%` }} />
        {GIFT_TIERS.map((t) => (
          <span key={t} className={cn("absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background transition-colors", subtotal >= t ? "bg-signal" : "bg-foreground/20")} style={{ left: `${(t / max) * 100}%` }} />
        ))}
      </div>
      <div className="relative h-4 text-[10px] text-muted-foreground">
        {GIFT_TIERS.map((t) => (
          <span key={t} className="absolute -translate-x-full" style={{ left: `${(t / max) * 100}%` }}>{t}€</span>
        ))}
      </div>
    </div>
  );
}

function CartDrawer() {
  const { lines, open, setOpen, setQty, subtotal } = useCart();
  const [mounted, setMounted] = React.useState(false);
  const [notice, setNotice] = React.useState(false);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- il portal richiede document.body (solo client)
  React.useEffect(() => setMounted(true), []);
  React.useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = overflow; };
  }, [open, setOpen]);
  if (!mounted) return null;

  return createPortal(
    <div className={cn("fixed inset-0 z-[70] overflow-hidden", open ? "pointer-events-auto" : "pointer-events-none")} aria-hidden={!open}>
      <div className={cn("absolute inset-0 bg-ink/25 backdrop-blur-[2px] transition-opacity duration-500", open ? "opacity-100" : "opacity-0")} onClick={() => setOpen(false)} />
      <Glass
        as="aside"
        role="dialog"
        aria-modal="true"
        aria-label="Carrello"
        refract
        blur={28}
        className={cn(
          "absolute inset-y-2 right-2 flex w-[min(420px,calc(100%-16px))] flex-col rounded-[28px] transition-transform duration-700 ease-out-quint",
          open ? "translate-x-0" : "translate-x-[calc(100%+24px)]",
        )}
        style={{ ["--lg-tint-top" as string]: "rgb(246 246 246 / 0.78)", ["--lg-tint-bottom" as string]: "rgb(246 246 246 / 0.66)" }}
      >
        <header className="flex items-center justify-between px-6 pb-4 pt-6">
          <div>
            <p className="label text-muted-foreground">Carrello</p>
            <p className="display text-4xl">{lines.length ? (() => { const n = lines.reduce((a, l) => a + l.qty, 0); return `${n} ${n === 1 ? "pezzo" : "pezzi"}`; })() : "Vuoto"}</p>
          </div>
          <button ref={closeRef} type="button" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-full bg-foreground/5 transition-colors hover:bg-foreground/10" aria-label="Chiudi carrello">
            <X className="size-4" />
          </button>
        </header>

        <div className="px-6 pb-5"><GiftMeter subtotal={subtotal} /></div>

        <ul className="no-scrollbar flex-1 space-y-2 overflow-y-auto px-3">
          {lines.length === 0 && (
            <li className="px-3 py-10 text-center text-sm text-muted-foreground">
              Ogni secondo conta. Scegli il tuo primo pezzo dalla rella.
            </li>
          )}
          {lines.map((line) => (
            <li key={line.key} className="flex gap-3 rounded-2xl bg-white/55 p-2.5">
              <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-gradient-to-b from-white to-[#eceaea]">
                <img src={line.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-contain p-1.5 drop-shadow-[0_6px_8px_rgb(0_0_0/0.15)]" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                <div>
                  <p className="truncate text-[13px] font-semibold text-foreground">{line.name}</p>
                  <p className="text-[11px] uppercase text-muted-foreground">{line.color} / {line.size}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 rounded-full bg-foreground/5 p-0.5">
                    <button type="button" className="grid size-7 place-items-center rounded-full hover:bg-white" onClick={() => setQty(line.key, line.qty - 1)} aria-label="Rimuovi uno"><Minus className="size-3" /></button>
                    <span className="w-5 text-center text-xs tabular-nums">{line.qty}</span>
                    <button type="button" className="grid size-7 place-items-center rounded-full hover:bg-white" onClick={() => setQty(line.key, line.qty + 1)} aria-label="Aggiungi uno"><Plus className="size-3" /></button>
                  </div>
                  <span className="text-sm font-semibold tabular-nums text-foreground">{formatPrice(line.price * line.qty)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <footer className="space-y-3 p-6">
          <div className="flex items-baseline justify-between">
            <span className="label text-muted-foreground">Subtotale</span>
            <span className="display text-3xl tabular-nums">{formatPrice(subtotal)}</span>
          </div>
          <p className="text-[11px] text-muted-foreground">
            {SHIPPING_NOTE}{" "}
            {subtotal >= FREE_SHIPPING_IT ? "Spedizione gratuita in Italia." : `Spedizione gratuita in Italia per ordini superiori a ${formatPrice(FREE_SHIPPING_IT)}.`}
          </p>
          <button
            type="button"
            disabled={!lines.length}
            onClick={() => setNotice(true)}
            className="lg-press w-full rounded-full bg-ink py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white disabled:opacity-40"
          >
            Vai al checkout
          </button>
          <p className={cn("text-center text-[11px] text-muted-foreground transition-opacity", notice ? "opacity-100" : "opacity-0")} role="status">
            Anteprima: il checkout verrà collegato a Shopify.
          </p>
        </footer>
      </Glass>
    </div>,
    document.body,
  );
}
