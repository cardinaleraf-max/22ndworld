import type { Metadata } from "next";
import { Manifesto } from "@/components/site/story";

export const metadata: Metadata = { title: "About — 22ND" };

export default function AboutPage() {
  return (
    <main>
      <section className="relative isolate flex min-h-[calc(var(--vh)*70)] items-end overflow-hidden bg-ink px-4 pb-12 pt-40 text-white sm:px-8">
        <img src="/brand/hero-wall.webp" alt="Campagna Twenty Second" width={1672} height={941} fetchPriority="high" decoding="async" className="absolute inset-0 -z-20 size-full object-cover object-[50%_40%] opacity-70" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(25_25_25/0.4),rgb(25_25_25/0.85))]" />
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="label text-white/70">About</p>
          <h1 className="display mt-4 text-[clamp(4rem,14vw,13rem)]">22nd<span className="text-sky">.</span></h1>
        </div>
      </section>
      <Manifesto />
    </main>
  );
}
