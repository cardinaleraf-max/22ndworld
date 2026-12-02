"use client";

import * as React from "react";
import Link from "next/link";
import { Glass } from "@/components/ui/liquid-glass";
import { COMPANY, RETURN_FORM } from "@/lib/site-info";

const field = "h-12 w-full rounded-2xl bg-white/70 px-4 text-sm outline-none ring-1 ring-foreground/10 transition focus:ring-2 focus:ring-sky";

/** Modulo reso: senza backend apre l'email del cliente già compilata verso l'assistenza. */
export function ReturnForm() {
  const [sent, setSent] = React.useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [
      `Numero ordine: ${d.get("order")}`,
      `Email: ${d.get("email")}`,
      `Tipo di richiesta: ${d.get("type")}`,
      `Motivo: ${d.get("reason")}`,
      `Note: ${d.get("notes") || "-"}`,
    ].join("\n");
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(`Richiesta reso ${d.get("order")}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <Glass refract className="rounded-[28px] p-6 sm:p-8" style={{ ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.78)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.58)" }}>
      <form onSubmit={onSubmit} className="grid gap-5">
        <label className="grid gap-2">
          <span className="label text-muted-foreground">Numero ordine *</span>
          <input name="order" required placeholder="#1001" pattern="#.+" className={field} />
          <span className="text-[11px] text-muted-foreground">{RETURN_FORM.orderHint}</span>
        </label>
        <label className="grid gap-2">
          <span className="label text-muted-foreground">Email *</span>
          <input name="email" type="email" required placeholder="la-tua@email.com" className={field} />
        </label>
        <fieldset className="grid gap-2">
          <legend className="label mb-2 text-muted-foreground">Richiesta *</legend>
          <div className="grid grid-cols-2 gap-2">
            {["Reso con rimborso", "Sostituzione"].map((t, i) => (
              <label key={t} className="flex h-12 cursor-pointer items-center justify-center rounded-2xl bg-white/70 text-xs ring-1 ring-foreground/10 has-[:checked]:bg-ink has-[:checked]:text-white">
                <input type="radio" name="type" value={t} defaultChecked={i === 0} className="sr-only" />
                {t}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="grid gap-2">
          <span className="label text-muted-foreground">Motivo *</span>
          <input name="reason" required className={field} />
        </label>
        <label className="grid gap-2">
          <span className="label text-muted-foreground">Note</span>
          <textarea name="notes" rows={4} className={`${field} h-auto py-3`} />
          <span className="text-[11px] text-muted-foreground">{RETURN_FORM.exchangeHint}</span>
        </label>
        <button type="submit" className="lg-press h-14 rounded-full bg-ink text-[12px] font-semibold uppercase tracking-[0.18em] text-white">Invia richiesta</button>
        <p role="status" className="text-[12px] text-muted-foreground">
          {sent
            ? `Si è aperta la tua app email con la richiesta pronta: inviala a ${COMPANY.email}.`
            : <>Il reso è possibile entro 14 giorni dal ricevimento. Leggi le <Link href="/policies/refund-policy" className="underline underline-offset-4">condizioni di reso</Link>.</>}
        </p>
      </form>
    </Glass>
  );
}
