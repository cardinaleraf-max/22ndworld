"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { Glass } from "@/components/ui/liquid-glass";
import { Logo } from "@/components/site/header";
import Link from "next/link";
import { COMPANY } from "@/lib/site-info";

export function NewChapter() {
  return (
    <section className="relative isolate overflow-hidden bg-ink px-3 py-3 sm:px-4">
      <div className="relative min-h-[calc(var(--vh)*88)] overflow-hidden rounded-[32px]">
        <img
          src="/brand/new-chapter.webp"
          alt="Poster Twenty Second con hoodie bordeaux, tenuto davanti a un muro di graffiti"
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
          className="parallax-img absolute inset-0 size-full object-cover object-[50%_30%]"
        />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgb(25_25_25/0.15),rgb(25_25_25/0)_40%,rgb(25_25_25/0.35))]" />
        <div className="absolute inset-0 flex items-end justify-end p-3 sm:p-6 lg:p-10">
          <Glass tone="dark" refract interactive className="reveal w-full max-w-[440px] rounded-[28px] p-7 sm:p-8">
            <p className="label text-white/60">The New Chapter / 22ND</p>
            <h2 className="display mt-4 text-[clamp(2.8rem,6vw,5rem)] text-white">
              Made for
              <br />
              everyday<span className="text-sky">.</span>
            </h2>
            <p className="mt-5 text-[13px] leading-relaxed text-white/80">
              Una nuova prospettiva sull&apos;everyday uniform. Colori, carattere e street culture: ogni secondo conta.
            </p>
            <a href="#shop" className="lg-press mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink">
              Discover the world <ArrowUpRight className="size-4" />
            </a>
          </Glass>
        </div>
      </div>
    </section>
  );
}

export function Manifesto() {
  return (
    <section id="about" className="relative isolate scroll-mt-24 overflow-hidden bg-sky py-24 text-ink sm:py-36">
      <Logo className="pointer-events-none absolute -right-[8vw] top-1/2 -z-10 w-[min(1100px,95vw)] -translate-y-1/2 text-white/35" />
      <div className="mx-auto grid max-w-[1440px] gap-14 px-4 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div className="reveal">
          <p className="label mb-6 text-ink/60">About</p>
          <p className="display text-[clamp(2.4rem,5.6vw,5.6rem)]">
            The number 22 represents a dreamer who can turn their goals and dreams into reality.
          </p>
        </div>
        <Glass refract interactive className="reveal rounded-[28px] p-7 sm:p-8" style={{ ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.4)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.18)" }}>
          <p className="text-[13px] leading-relaxed text-ink/85">
            Worn by the young generation of streetwear enthusiasts, 22nd celebrates urban culture with designs that are fresh, versatile, and always on point. Born from the idea that fashion should be accessible, our streetwear breaks down the barriers between everyday style and the vision of a fashionable future. Every fit is designed to match your daily flow, with colors and designs that speak your language.
          </p>
          <p className="display-wide mt-6 text-lg leading-tight">22nd is for those who live for the future but own the present.</p>
        </Glass>
      </div>
    </section>
  );
}

const LEGAL = [
  ["Privacy Policy", "/policies/privacy-policy"],
  ["Termini di servizio", "/policies/terms-of-service"],
  ["Spedizioni", "/policies/shipping-policy"],
  ["Contatti", "/policies/contact-information"],
  ["Resi", "/policies/refund-policy"],
  ["Modulo di reso", "/pages/modulo-reso"],
];

export function Footer() {
  const [sent, setSent] = React.useState(false);
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="mx-auto max-w-[1440px] px-4 pt-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="label text-white/50">Follow the movement</p>
            <p className="display mt-4 text-[clamp(2.6rem,6vw,5.5rem)]">
              22ND on
              <br />
              Instagram<span className="text-sky">.</span>
            </p>
            <p className="mt-4 text-[13px] text-white/70">Everyday uniform. Everyday culture.</p>
          </div>
          <div className="lg:pt-10">
            <p className="text-[13px] leading-relaxed text-white/70">
              Sign up for our e-mail and be the first who know our special offers!
            </p>
            <form
              className="mt-6"
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            >
              <Glass tone="dark" refract className="flex items-center rounded-full p-1.5 pl-5">
                <label htmlFor="nl-email" className="sr-only">Email</label>
                <input id="nl-email" type="email" required placeholder="la-tua@email.com" className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none" />
                <button type="submit" className="lg-press rounded-full bg-sky px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink">Join us</button>
              </Glass>
              <p role="status" className="mt-3 h-4 text-xs text-sky">{sent ? "Anteprima: l'iscrizione verrà collegata al servizio email del negozio." : ""}</p>
            </form>
            <div className="mt-6 flex gap-2">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] text-white/80 hover:border-white/50 hover:text-white">
                Instagram <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-8 border-t border-white/10 py-10 text-[11px] text-white/50 md:grid-cols-[1fr_auto] md:items-end">
          <nav aria-label="Informazioni legali" className="flex flex-wrap gap-x-6 gap-y-2 uppercase tracking-[0.14em]">
            {LEGAL.map(([label, href]) => (
              <Link key={href} href={href} className="hover:text-white">{label}</Link>
            ))}
            <a href={`mailto:${COMPANY.email}`} className="hover:text-white">{COMPANY.email}</a>
          </nav>
          <p className="leading-relaxed md:text-right">
            © 22ndworld. All Rights Reserved
            <br />
            {COMPANY.name} · {COMPANY.address} · P.IVA {COMPANY.vat}
          </p>
        </div>
      </div>
      <Logo className="mx-auto -mb-[3%] w-[92%] max-w-[1400px] text-white/[0.06]" />
    </footer>
  );
}
