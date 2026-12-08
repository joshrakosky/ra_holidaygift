# Republic Airways Holiday Appreciation Gift Store (`ra_holidaygift`)

One-product holiday gift ordering. Four backpacks, color-only selection, locked RepHQ ship-to. Order numbers: `RAHG-###`.

## Flow

1. Enter email (`/`)
2. Instructions (`/instructions`)
3. Pick 1 backpack + color (`/products`) — no size picker; OS stored on the order
4. Name + locked RepHQ ship-to (`/shipping`)
5. Review → submit → confirmation (`RAHG-###`)

## Setup

```bash
npm install
cp .env.local.example .env.local   # same Supabase project as MOC/SOC
```

Copy `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from `ra_moc` (shared project).

Run SQL in Supabase (new `ra_holidaygift_*` tables alongside existing stores):

1. `migrations/01-ra-holidaygift-schema.sql`
2. `migrations/02-ra-holidaygift-seed-products.sql`
3. `migrations/03-allow-multi-order-test-email.sql` (optional; keeps test multi-order exception)

Regenerate seed from the spreadsheet (optional):

```bash
npm run generate-seed
# or: node scripts/generate-catalog-seed.mjs "C:\path\to\RA-HOLIDAY.GIFT-PRODUCTS.xlsx"
```

```bash
npm run dev
```

## Assets

- Republic logo: `public/images/RA-Logo.png`
- Product photos: drop ZIP files into `public/images/` as `RA_{ItemNumber}_{ColorToken}.jpg`
  - Example: `RA_48553_SMOLDER.BLUE.jpg`
  - `Hthr` in source art = Heather → token `HTHR` (e.g. `TNF.BLACK.HTHR`)
- Until photos are dropped, the UI falls back to `placeholder-product.svg`
- Background video: `/videos/mpp-demo-background.mp4` (from `mpp_demo_store`)

## Shipping

Locked RepHQ destination in `lib/shipping-locations.ts`:

- Republic Airways HQ
- Attn: Program Manager
- 2 Brickyard Lane, Carmel, IN 46032

## Catalog notes

- All listed colors are in stock
- No size options in the UI
- Spec sheets for TNF / OGIO / UA; Patagonia has none
- OGIO description currently mirrors the TNF blurb from the spreadsheet — update when corrected
