# Neemuch NutriBites

Premium superfoods, natural seeds, herbal powders & dry fruits from Neemuch, Madhya Pradesh.

**Live:** https://neemuchnutribites.com

## Local Setup

```bash
npm install
cp .env.example .env.local   # then fill in real values
npm run dev                   # → http://localhost:3000
```

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_WA_NUMBER` | WhatsApp number (format: `919XXXXXXXXX`, no `+`) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics measurement ID |
| `NEXT_PUBLIC_FORMSPREE_ID` | Formspree form ID for contact form |
| `NEXT_PUBLIC_SITE_URL` | Site URL for SEO/sitemap |

## Adding a New Product

1. Add the product image to `/public/images/products/`
2. Add a new entry to the `products` array in `/src/lib/products.ts`
3. Rebuild — the product page is auto-generated via `generateStaticParams`

## Updating WhatsApp Number

Change `NEXT_PUBLIC_WA_NUMBER` in `.env.local` (format: `919XXXXXXXXX`).

## Deploy to Vercel

```bash
npx vercel --prod
```

## DNS Setup (GoDaddy → Vercel)

1. Add custom domain `neemuchnutribites.com` in [Vercel Dashboard](https://vercel.com/dashboard) → Project Settings → Domains
2. In GoDaddy DNS, add **A record**: `@` → `76.76.21.21`
3. In GoDaddy DNS, add **CNAME record**: `www` → `cname.vercel-dns.com`
4. SSL auto-provisions within 5–10 minutes after DNS propagation
5. Full propagation: 24–48 hours

## Tech Stack

- Next.js 16 (App Router, Static Export)
- Tailwind CSS v4
- Framer Motion
- TypeScript
