"use client";

import * as React from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Glass } from "@/components/ui/liquid-glass";

/** "Every second counts": orologio a 25 fotogrammi (hh:mm:ss:ff), aggiornato senza re-render. */
function Timecode() {
  const ref = React.useRef<HTMLSpanElement>(null);
  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let interval = 0;
    const pad = (n: number) => String(n).padStart(2, "0");
    const tick = () => {
      const d = new Date();
      const ff = Math.floor((d.getMilliseconds() / 1000) * 25);
      if (ref.current) ref.current.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}${reduce ? "" : `:${pad(ff)}`}`;
    };
    // Su touch aggiorniamo ~12 volte al secondo invece che a ogni frame: il vetro dietro non va ridisegnato 60 volte al secondo.
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce) { tick(); interval = window.setInterval(tick, 1000); }
    else if (coarse) { tick(); interval = window.setInterval(tick, 80); }
    else { const loop = () => { tick(); raf = requestAnimationFrame(loop); }; loop(); }
    return () => { cancelAnimationFrame(raf); clearInterval(interval); };
  }, []);
  return <span ref={ref} className="tabular-nums" suppressHydrationWarning>--:--:--:--</span>;
}

export function Hero() {
  return (
    <section id="hero" className="relative isolate flex min-h-[calc(var(--vh)*100)] flex-col justify-end overflow-hidden bg-ink text-white">
      <img
        src="/brand/hero-wall.webp"
        alt="Campagna Twenty Second: poster su un muro con capi 22ND in tutti i colori"
        width={1672}
        height={941}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover object-[50%_40%]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(25_25_25/0.55)_0%,rgb(25_25_25/0.2)_45%,transparent_70%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(25_25_25/0.55)_0%,rgb(25_25_25/0.05)_28%,rgb(25_25_25/0.15)_52%,rgb(25_25_25/0.88)_100%)]" />

      <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-4 pb-8 pt-40 sm:px-8 lg:grid-cols-[1fr_380px] lg:items-end lg:pb-12">
        <div>
          <p className="label mb-5 flex items-center gap-3 text-white/80">
            <span className="inline-block size-2 animate-pulse rounded-full bg-signal" aria-hidden />
            22ND — Everyday uniform
          </p>
          <h1 className="display text-[clamp(4.2rem,15.5vw,15rem)]">
            Wear your
            <br />
            moment<span className="text-sky">.</span>
          </h1>
        </div>

        <Glass tone="dark" refract interactive className="rounded-[28px] p-6">
          <div className="flex items-center justify-between">
            <span className="label text-white/60">Every second counts</span>
            <span className="label flex items-center gap-2 text-white">
              <span className="size-1.5 rounded-full bg-[#f8353e]" aria-hidden />
              <Timecode />
            </span>
          </div>
          <p className="mt-5 text-[13px] leading-relaxed text-white/85">
            Non è solo quello che indossi. È il modo in cui vivi ogni momento. Benvenuto nel mondo 22ND.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href="#rail" className="lg-press inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink">
              Entra nel 22ND World <ArrowUpRight className="size-4" />
            </a>
            <a href="#shop" className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-[12px] uppercase tracking-[0.16em] text-white/80 hover:text-white">
              Shop all
            </a>
          </div>
        </Glass>
      </div>

      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-white/15 px-4 py-4 text-white/60 sm:px-8">
        <span className="label">First Drop</span>
        <a href="#rail" className="label flex items-center gap-2 hover:text-white">
          Scorri <ArrowDown className="size-3.5" />
        </a>
        <span className="label hidden sm:block">Barletta · Italia</span>
      </div>
    </section>
  );
}
