"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type GlassTone = "light" | "dark" | "sky";

type GlassProps<T extends React.ElementType> = {
  as?: T;
  tone?: GlassTone;
  /** Distorsione "liquida" dello sfondo (solo Chromium; altrove resta il vetro sfocato). */
  refract?: boolean;
  /** Il riflesso speculare segue il puntatore. */
  interactive?: boolean;
  flat?: boolean;
  blur?: number;
} & Omit<React.ComponentPropsWithoutRef<T>, "as">;

export function Glass<T extends React.ElementType = "div">({
  as,
  tone = "light",
  refract = false,
  interactive = false,
  flat = false,
  blur,
  className,
  style,
  children,
  onPointerMove,
  ...props
}: GlassProps<T>) {
  const Tag = (as ?? "div") as React.ElementType;
  const handleMove = (event: React.PointerEvent<HTMLElement>) => {
    if (interactive) {
      const box = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
      event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
    }
    (onPointerMove as ((e: React.PointerEvent<HTMLElement>) => void) | undefined)?.(event);
  };
  return (
    <Tag
      className={cn("lg", tone === "dark" && "lg-dark", tone === "sky" && "lg-sky", refract && "lg-refract", flat && "lg-flat", className)}
      style={blur ? { ...style, ["--lg-blur" as string]: `${blur}px` } : style}
      onPointerMove={handleMove}
      {...props}
    >
      <span aria-hidden="true" className="lg-backdrop"><span className="lg-glass" /></span>
      <span aria-hidden="true" className="lg-rim" />
      {children}
    </Tag>
  );
}

/** Filtro SVG condiviso per la rifrazione. Va montato una volta nel layout. */
export function GlassDefs() {
  React.useEffect(() => {
    // backdrop + filter SVG funziona bene solo su Chromium: lì attiviamo la rifrazione.
    const ua = navigator.userAgent;
    const chromium = /Chrome\//.test(ua) && !/Firefox\//.test(ua);
    // Su telefoni e tablet (puntatore touch) la distorsione SVG è troppo pesante: resta il vetro sfocato.
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (chromium && finePointer) document.documentElement.dataset.refract = "";
  }, []);
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }} focusable="false">
      <filter id="lg-distort" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="2" seed="22" result="noise" />
        <feGaussianBlur in="noise" stdDeviation="2.5" result="soft" />
        <feDisplacementMap in="SourceGraphic" in2="soft" scale="28" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
