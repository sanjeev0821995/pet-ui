# PET Precision Engineering Website

A conversion-focused, industrial-themed business website built with **Next.js App Router**, **Tailwind CSS**, and **Framer Motion**.

## Features

- 10 business pages with responsive, mobile-first design
- Animated hero, parallax effect, reveal transitions, counters, and card hover interactions
- Dynamic product detail pages (`/products/[slug]`) powered by structured JSON data
- SEO metadata per page + product schema markup (JSON-LD)
- Sticky navbar with desktop dropdown navigation and mobile menu
- Breadcrumbs across routed pages
- Machine parts quote flow (add-to-quote interaction)
- Inquiry API route with SMTP support + mailto fallback
- Floating WhatsApp CTA
- Dark/light theme toggle

## Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- Framer Motion

## Run Locally

```bash
npm install
npm run dev
```

Visit: `http://localhost:3000`

## Production Build

```bash
npm run build
npm run start
```

## Inquiry Email Configuration (Optional)

Set these environment variables to enable SMTP sending in `/api/inquiry`:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM` (optional)
- `INQUIRY_TO_EMAIL` (optional, default `sales@petprecision.in`)

If SMTP variables are not set, the API returns a `mailto:` link fallback.

## Key Directories

- `app/` - App Router routes and API endpoints
- `components/` - reusable UI + animated components
- `lib/` - shared business data and SEO utilities
- `public/images/` - website image assets (SVG)
- `styles/` - custom animation styles
