import * as React from "react";

/** Markdown minimo per i testi legali: # titoli, - elenchi, paragrafi, **grassetto**. */
function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") ? <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong> : part,
  );
}

export function Markdown({ source }: { source: string }) {
  const blocks = source.replace(/\r/g, "").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="space-y-4 text-[13px] leading-relaxed text-foreground/80">
      {blocks.map((b, i) => {
        if (b.startsWith("## ")) return <h3 key={i} className="pt-4 text-sm font-semibold uppercase tracking-[0.08em] text-foreground">{inline(b.slice(3))}</h3>;
        if (b.startsWith("# ")) return <h2 key={i} className="display pt-8 text-3xl text-foreground">{inline(b.slice(2))}</h2>;
        const lines = b.split("\n");
        if (lines.every((l) => l.startsWith("- "))) {
          return <ul key={i} className="list-disc space-y-1 pl-5">{lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>;
        }
        return <p key={i}>{lines.map((l, j) => <React.Fragment key={j}>{j > 0 && <br />}{inline(l)}</React.Fragment>)}</p>;
      })}
    </div>
  );
}
