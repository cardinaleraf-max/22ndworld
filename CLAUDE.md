@AGENTS.md

# 22ND World — memoria del progetto

Restyling del negozio Shopify **22ndworld.com** (streetwear, DADDATO OPERATIONS S.R.L., Barletta).
Sito nuovo: Next.js 16 (cacheComponents attivo) + Tailwind 4 + shadcn, pubblicato su **Vercel dal branch `main`**.

## Come lavorare con l'utente
- Rispondere in italiano, sintetico, senza preamboli; l'utente sta imparando: spiegare in modo chiaro.
- Guidare tu le scelte complesse. Prompt da copiare sempre in un blocco unico.
- Continuità: questo file è la memoria tra le chat. Aggiornare il "Diario" a fine lavoro.
- Regola d'oro: **dati prodotto identici al sito originale, niente di inventato**. Se un dato manca, dirlo.
- Non aggirare la protezione anti-bot del sito vecchio (Cloudflare) e non usare il connettore Shopify (l'utente ha detto no).
  Il sito si legge solo con l'agente `web-fetch`; i file del CDN (`/cdn/shop/files/...`) si scaricano con curl.

## Brand (dal tema originale Wokiee, t/9)
- Colori: sfondo `#f6f6f6`, titoli `#191919`, testo `#777777`, bordi `#e9e7e7`, azzurro brand `#86b4d6`, turchese ricamo `#20aec7`.
- Font: testo "SF Mono" (fallback Geist Mono); titoli Archivo 900 condensato (poster "Twenty Second").
- Tono: "WEAR YOUR MOMENT", "EVERY SECOND COUNTS.", "Everyday uniform". Lingua del sito: italiano (About in inglese come l'originale).
- Stile: futuristico, **liquid glass** (`components/ui/liquid-glass.tsx`), niente AI slop.

## Struttura
- `app/page.tsx` home: hero, rella 3D, shop, new chapter, about.
- `app/products/[handle]` 78 schede (handle identici a Shopify). `app/collections/[handle]` all, first-drop, accessories.
- `app/policies/[slug]` 5 informative; `app/pages/about`, `app/pages/modulo-reso` (invio via email precompilata).
- `components/ui/product-rail-gallery.tsx` rella da 21st.dev (modificati `REST = -42`, larghezza capi foto 0.5, gesti touch, dettaglio che lascia spazio alla barra d'acquisto via `--buybar-h`).
- `lib/catalog.ts` + `lib/catalog.json` + `lib/product-pages.json`: catalogo. `lib/site-info.ts`: azienda, spedizioni, policy.
- `content/policies/*.md`: testi legali integrali (vuoti: da incollare dall'admin Shopify).

## Dati e script (`scripts/`)
- `data/pages-*.{json,tsv}`: dati letti dalle 78 schede (colore, SKU, taglie, composizione, made in, galleria).
- `download_assets.py` → `.assets-raw/` (non versionato). `process_assets.py` + `cutout.py` → ritagli senza aloni
  (`public/products`, `public/rail`). `build_product_pages.py` → `public/gallery` + `lib/product-pages.json`.
- `optimize-images.mjs` (sharp): `public/brand` jpg/png → WebP, originali in `archive/brand-originals/`.
- **Immagini: mai `next/image`** (`images.unoptimized: true`): solo `<img>` da `/public`, già WebP. `fetchPriority="high"` solo sopra la piega, il resto `loading="lazy"`. Account Vercel Hobby: limite 5.000 trasformazioni/mese.
- `archive_originals.py` → `archive/originals/`: **tutte le foto originali a piena risoluzione** (backup permanente).

## Da fare / aperto
- Descrizioni prodotto: c'è solo la prima frase (limite di lettura 125 caratteri). Servono i testi completi:
  export CSV Shopify (Prodotti → Esporta) oppure l'utente incolla le 11 descrizioni (una per tipo di capo).
- Testi legali integrali in `content/policies/*.md`.
- Checkout/carrello reale: Shopify Storefront API (oggi carrello locale). Disponibilità per taglia: da Shopify.
- Newsletter da collegare al servizio email del negozio.
- Sito vecchio: barra fissa delle schede mostra "$278 $400" (errore del tema da segnalare al cliente).

## Diario
- Restyling iniziale: brand originale, rella 3D con capi veri ritagliati, liquid glass, shop, carrello con soglie omaggi 99/169/299€.
- Ritagli rifatti senza aloni bianchi (unmixing del bordo). Rella a ventaglio (capi non più schiacciati).
- Dati prodotto allineati al sito (titoli, prezzi €xx,xx, taglie XS–XXL/Taglia Unica/41/45, colori, Saldi/Sold Out, size guide).
- Schede prodotto interne per tutte le 78 varianti con 242 foto originali; nessun link al sito vecchio.
- Pagine collezioni, policy, modulo reso, about. Archivio foto originali nel repo.
- Scheda prodotto: "Altri colori" in griglia su desktop (tutti visibili), carosello con frecce su mobile.
- Mobile: altezze schermo fisse (skill schermo-stabile, `--vh`), vetro più leggero su touch (niente distorsione SVG, blur 12px, bottoni card pieni), orologio hero a 12 fps su touch.
- Rella touch: swipe veloce scorre più capi, effetto elastico ai bordi, il tocco ferma l'autoplay, tocco su capo laterale lo porta al centro e tocco sul centrale lo apre; dettaglio mobile non più coperto dalla barra d'acquisto.
- Giro ottimizzazione mobile: dettaglio rella dimensionato sull'altezza reale della barra d'acquisto (`--buybar-h`, titolo e Fronte/Retro sempre visibili, anche su iPhone SE); header che sale dopo la barra annunci; card shop con prezzo sotto al nome; scheda prodotto con barra fissa "Scegli la taglia / Aggiungi" su mobile; tabella spedizioni a schede su mobile.
- Vercel Image Optimization a zero: tolto `next/image` (3.358 trasformazioni in 3 giorni da shop/schede/gallerie), `<img>` statici, brand in WebP (2,97 → 1,14 MB).
