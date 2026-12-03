import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Glass } from "@/components/ui/liquid-glass";
import { Markdown } from "@/lib/markdown";
import { COMPANY, DELIVERY_TIMES, POLICIES, SHIPPING_TABLE } from "@/lib/site-info";

export function generateStaticParams() {
  return POLICIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = POLICIES.find((x) => x.slug === slug);
  return p ? { title: `${p.title} — 22ND` } : {};
}

/** Testo legale integrale: content/policies/<slug>.md (da incollare dall'admin Shopify → Impostazioni → Informative). */
function fullText(slug: string) {
  const file = path.join(process.cwd(), "content", "policies", `${slug}.md`);
  try {
    const text = fs.readFileSync(file, "utf8").trim();
    return text.length > 0 ? text : null;
  } catch {
    return null;
  }
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy = POLICIES.find((p) => p.slug === slug);
  if (!policy) notFound();
  const text = fullText(slug);

  return (
    <main className="relative mx-auto max-w-[1100px] px-4 pb-28 pt-36 sm:px-8 sm:pt-40">
      <nav aria-label="Informazioni legali" className="no-scrollbar -mx-4 mb-10 flex gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {POLICIES.map((p) => (
          <Link key={p.slug} href={`/policies/${p.slug}`} aria-current={p.slug === slug ? "page" : undefined} className={`shrink-0 rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.14em] ${p.slug === slug ? "bg-ink text-white" : "bg-foreground/5 text-foreground/70 hover:text-foreground"}`}>
            {p.label}
          </Link>
        ))}
      </nav>

      <p className="label text-muted-foreground">22ndworld{policy.updated ? ` · Ultimo aggiornamento: ${policy.updated}` : ""}</p>
      <h1 className="display mt-4 text-[clamp(2.8rem,8vw,6.5rem)]">{policy.title}<span className="text-sky">.</span></h1>

      {slug === "shipping-policy" && (
        <section aria-label="Tabella costi e destinazioni" className="mt-12 space-y-6">
          {/* mobile: una scheda per destinazione (la tabella non entra in larghezza) */}
          <ul className="space-y-3 md:hidden">
            {SHIPPING_TABLE.map((r) => (
              <li key={r.destination}>
                <Glass refract className="rounded-[22px] p-5 text-[12px]" style={{ ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.8)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.6)" }}>
                  <p className="font-semibold leading-relaxed">{r.destination}</p>
                  <dl className="mt-3 divide-y divide-foreground/10 border-t border-foreground/10 tabular-nums">
                    <div className="flex justify-between py-2.5"><dt className="text-muted-foreground">Ordine {r.under}</dt><dd>{r.cost}</dd></div>
                    <div className="flex justify-between pt-2.5"><dt className="text-muted-foreground">Ordine {r.over}</dt><dd className="font-semibold text-sky-deep">Gratis</dd></div>
                  </dl>
                </Glass>
              </li>
            ))}
          </ul>
          <Glass refract className="hidden overflow-hidden rounded-[24px] md:block" style={{ ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.8)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.6)" }}>
            <div className="no-scrollbar overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-[12px]">
                <thead>
                  <tr className="border-b border-foreground/10">
                    <th className="p-4 font-semibold">Destinazione</th>
                    <th className="p-4 font-semibold">Ordine</th>
                    <th className="p-4 font-semibold">Costo</th>
                    <th className="p-4 font-semibold">Ordine</th>
                    <th className="p-4 font-semibold">Costo</th>
                  </tr>
                </thead>
                <tbody>
                  {SHIPPING_TABLE.map((r) => (
                    <tr key={r.destination} className="border-b border-foreground/5 last:border-0">
                      <td className="max-w-[260px] p-4">{r.destination}</td>
                      <td className="p-4 tabular-nums text-muted-foreground">{r.under}</td>
                      <td className="p-4 tabular-nums">{r.cost}</td>
                      <td className="p-4 tabular-nums text-muted-foreground">{r.over}</td>
                      <td className="p-4 font-semibold text-sky-deep">Gratis</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Glass>
          <div className="grid gap-3 sm:grid-cols-3">
            {DELIVERY_TIMES.map((d) => (
              <Glass key={d.area} refract className="rounded-[22px] p-5" style={{ ["--lg-tint-top" as string]: "rgb(255 255 255 / 0.8)", ["--lg-tint-bottom" as string]: "rgb(255 255 255 / 0.6)" }}>
                <p className="label text-muted-foreground">{d.area}</p>
                <p className="display mt-2 text-4xl">{d.days}</p>
                <p className="text-[11px] text-muted-foreground">giorni lavorativi</p>
              </Glass>
            ))}
          </div>
        </section>
      )}

      <section aria-label="Punti principali" className="mt-12">
        <dl className="divide-y divide-foreground/10 border-y border-foreground/10">
          {policy.facts.map((f) => (
            <div key={f.label} className="grid gap-1 py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
              <dt className="label text-muted-foreground">{f.label}</dt>
              <dd className="text-[13px] leading-relaxed">
                {f.value.includes("@") && !f.value.includes(" ") ? <a href={`mailto:${f.value}`} className="underline underline-offset-4">{f.value}</a> : f.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {text ? (
        <article className="mt-14"><Markdown source={text} /></article>
      ) : (
        policy.headings.length > 1 && (
          <section aria-label="Indice del documento" className="mt-14">
            <p className="label text-muted-foreground">Il documento completo comprende</p>
            <ol className="mt-4 grid gap-2 text-[13px] sm:grid-cols-2">
              {policy.headings.map((h) => <li key={h} className="rounded-2xl bg-foreground/[0.04] px-4 py-3">{h}</li>)}
            </ol>
            <p className="mt-6 text-[12px] text-muted-foreground">
              Per ricevere il testo integrale scrivi a <a href={`mailto:${COMPANY.email}`} className="underline underline-offset-4">{COMPANY.email}</a>.
            </p>
          </section>
        )
      )}
    </main>
  );
}
