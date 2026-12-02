# 22ND World — restyling

Restyling di [22ndworld.com](https://www.22ndworld.com) in Next.js 16 + Tailwind 4 + shadcn.

- **Brand originale**: colori e font presi dal tema Shopify attuale (`#f6f6f6`, `#191919`, `#777777`, azzurro `#86b4d6`, font `SF Mono`), loghi, foto campagna e foto prodotto scaricate dal CDN del negozio.
- **Rella 3D** (`components/ui/product-rail-gallery.tsx`, da 21st.dev) con i capi veri ritagliati.
- **Liquid glass** (`components/ui/liquid-glass.tsx`): vetro sfocato + rifrazione SVG su Chromium.

## Avvio

```bash
npm install
npm run dev
```

## Asset

```bash
python3 scripts/download_assets.py   # scarica foto e loghi in alta qualità in .assets-raw/
python3 scripts/process_assets.py    # ritagli trasparenti senza aloni -> public/products, public/rail
```

`scripts/cutout.py` rimuove lo sfondo `#f6f6f6` delle foto e "pulisce" il bordo (niente aloni bianchi).

## Da collegare

- Checkout e varianti reali: Shopify Storefront API (ora il carrello è locale).
- Taglie: XS–XL di default, da allineare al catalogo.
- Newsletter: da collegare al servizio email usato dal negozio.
