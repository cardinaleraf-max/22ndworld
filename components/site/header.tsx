"use client";

import * as React from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Glass } from "@/components/ui/liquid-glass";
import { useCart } from "@/components/site/cart";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/collections/first-drop", label: "First Drop" },
  { href: "/collections/all", label: "Shop" },
  { href: "/collections/accessories", label: "Accessori" },
  { href: "/pages/about", label: "About" },
];

export function Logo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="22nd"
      className={cn("block aspect-[3000/1216] bg-current", className)}
      style={{ WebkitMask: "url(/brand/logo-22nd-dark.webp) center / contain no-repeat", mask: "url(/brand/logo-22nd-dark.webp) center / contain no-repeat" }}
    />
  );
}

export function Announcement() {
  const items = ["Sblocca i tuoi regali", "Spendi 99€ · 169€ · 299€", "Omaggi esclusivi con il tuo ordine", "Every second counts"];
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-6 px-6">
          <span>{t}</span>
          <span aria-hidden className="text-sky">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative z-40 overflow-hidden bg-ink py-2 text-[11px] uppercase tracking-[0.2em] text-white/85">
      <p className="sr-only">Sblocca i tuoi regali: spendi 99€, 169€ o 299€ e ricevi omaggi esclusivi con il tuo ordine.</p>
      <div aria-hidden className="marquee flex w-max">{row}{row}{row}{row}</div>
    </div>
  );
}

export function Header() {
  const { count, setOpen } = useCart();
  const isHome = usePathname() === "/";
  const [heroVisible, setHeroVisible] = React.useState(true);
  const onDark = isHome && heroVisible;
  const [menu, setMenu] = React.useState(false);
  // superata la barra annunci, l'header sale vicino al bordo (più spazio utile su mobile)
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const on = () => setScrolled(window.scrollY > 32);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  React.useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting), { rootMargin: "-64px 0px -100% 0px" });
    io.observe(hero);
    return () => io.disconnect();
  }, [isHome]);

  return (
    <>
    <div className={cn("pointer-events-none fixed inset-x-0 top-9 z-50 flex justify-center px-3 transition-transform duration-500 ease-out-quint sm:top-10", scrolled && "-translate-y-6 sm:-translate-y-7")}>
      <Glass
        as="header"
        refract
        interactive
        tone={onDark ? "dark" : "light"}
        className={cn(
          "pointer-events-auto flex h-14 w-full max-w-[1180px] items-center justify-between rounded-full pl-2 pr-2 transition-colors duration-500",
          onDark ? "text-white" : "text-foreground",
        )}
        style={onDark ? undefined : { ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.55)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.32)" }}
      >
        <nav aria-label="Principale" className="hidden items-center md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-full px-4 py-2 text-[12px] uppercase tracking-[0.16em] opacity-80 transition hover:bg-current/10 hover:opacity-100">
              {n.label}
            </Link>
          ))}
        </nav>
        <button type="button" onClick={() => setMenu(true)} className="grid size-10 place-items-center rounded-full md:hidden" aria-label="Apri menu">
          <Menu className="size-5" />
        </button>

        <Link href="/" aria-label="22nd — home" className="absolute left-1/2 -translate-x-1/2">
          <Logo className="h-7" />
        </Link>

        <div className="flex items-center gap-1">
          <span className="hidden px-3 text-[11px] uppercase tracking-[0.16em] opacity-70 sm:block">IT · EUR</span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={cn("lg-press flex h-10 items-center gap-2 rounded-full px-4 text-[12px] uppercase tracking-[0.14em]", onDark ? "bg-white text-ink" : "bg-ink text-white")}
            aria-label={`Carrello, ${count} articoli`}
          >
            <ShoppingBag className="size-4" />
            <span className="tabular-nums">{count}</span>
          </button>
        </div>
      </Glass>
    </div>

      {menu && (
        <div className="pointer-events-auto fixed inset-0 z-[60] md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-ink/30" onClick={() => setMenu(false)} />
          <Glass refract blur={30} className="absolute inset-x-3 top-3 rounded-[28px] p-6" style={{ ["--lg-tint-top" as string]: "rgb(246 246 246 / 0.8)", ["--lg-tint-bottom" as string]: "rgb(246 246 246 / 0.7)" }}>
            <div className="flex items-center justify-between">
              <Logo className="h-7 text-foreground" />
              <button type="button" onClick={() => setMenu(false)} className="grid size-10 place-items-center rounded-full bg-foreground/5" aria-label="Chiudi menu"><X className="size-4" /></button>
            </div>
            <nav aria-label="Menu mobile" className="mt-8 flex flex-col">
              {NAV.map((n, i) => (
                <Link key={n.href} href={n.href} onClick={() => setMenu(false)} className="flex items-baseline justify-between border-t border-foreground/10 py-4">
                  <span className="display text-5xl">{n.label}</span>
                  <span className="label text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                </Link>
              ))}
            </nav>
          </Glass>
        </div>
      )}
    </>
  );
}
