"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { Glass } from "@/components/ui/liquid-glass";
import { SIZE_GUIDE } from "@/lib/catalog";

/** Link "Size guide" + tabella misure del sito originale. */
export function SizeGuideLink({ className }: { className?: string }) {
  const [open, setOpen] = React.useState(false);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className ?? "whitespace-nowrap text-[11px] uppercase tracking-[0.14em] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"}>
        Size guide
      </button>
      {open && createPortal(
        <div className="fixed inset-0 z-[80] grid place-items-center p-3" role="dialog" aria-modal="true" aria-label="Size guide">
          <div className="absolute inset-0 bg-ink/30 animate-in fade-in" onClick={() => setOpen(false)} />
          <Glass refract blur={30} className="relative w-full max-w-[560px] rounded-[28px] p-6 animate-in fade-in zoom-in-95 duration-300 sm:p-8" style={{ ["--lg-tint-top" as string]: "rgb(246 246 246 / 0.86)", ["--lg-tint-bottom" as string]: "rgb(246 246 246 / 0.76)" }}>
            <div className="flex items-start justify-between">
              <p className="display text-4xl">Size guide</p>
              <button ref={closeRef} type="button" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-full bg-foreground/5 hover:bg-foreground/10" aria-label="Chiudi"><X className="size-4" /></button>
            </div>
            <div className="no-scrollbar mt-6 overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-[12px] tabular-nums">
                <thead>
                  <tr className="border-b border-foreground/15">
                    <th className="py-3 pr-3 font-semibold">Misura</th>
                    {SIZE_GUIDE.sizes.map((s) => <th key={s} className="px-2 py-3 text-center font-semibold">{s}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE.rows.map((r) => (
                    <tr key={r.label} className="border-b border-foreground/10 last:border-0">
                      <td className="py-3 pr-3 text-muted-foreground">{r.label}</td>
                      {r.values.map((v, i) => <td key={i} className="px-2 py-3 text-center">{v}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Glass>
        </div>,
        document.body,
      )}
    </>
  );
}
