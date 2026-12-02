import type { Metadata } from "next";
import { ReturnForm } from "@/components/site/return-form";

export const metadata: Metadata = { title: "Modulo reso — 22ND" };

export default function ModuloResoPage() {
  return (
    <main className="mx-auto grid max-w-[1100px] gap-10 px-4 pb-28 pt-36 sm:px-8 sm:pt-40 lg:grid-cols-[1fr_1.1fr] lg:items-start">
      <div>
        <p className="label text-muted-foreground">Assistenza</p>
        <h1 className="display mt-4 text-[clamp(3rem,8vw,6.5rem)]">Modulo reso<span className="text-sky">.</span></h1>
      </div>
      <ReturnForm />
    </main>
  );
}
