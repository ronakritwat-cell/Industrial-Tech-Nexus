# InstruTech Corporate Website

## Overview

A bilingual (Thai/English) corporate website for an industrial and scientific instrument company called **InstruTech Co., Ltd.** (บริษัท อินสตรูเทค จำกัด). The site has a modern industrial-tech design with all 10 pages fully implemented.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React 19 + Vite (artifacts/corporate-website)
- **Backend**: Express 5 (artifacts/api-server)
- **Database**: PostgreSQL + Drizzle ORM
- **API**: OpenAPI 3.1 contract-first + Orval codegen
- **Validation**: Zod (zod/v4), drizzle-zod
- **State management**: Zustand (quotation cart)
- **Forms**: React Hook Form + @hookform/resolvers
- **Animations**: Framer Motion
- **Carousel**: Embla Carousel
- **Icons**: Lucide React
- **UI components**: shadcn/ui (Tailwind v4)

## Site Map

1. `/` — Home (hero, categories, product slider, services, activities, partners, CTA)
2. `/about` — About Us (overview, mission/vision, why choose us, industries, timeline)
3. `/products` — Products listing (category filter tabs, search bar, product cards)
4. `/products/:slug` — Product Detail (tabs: overview, tech specs, video, downloads, related)
5. `/services` — Services listing (service cards with icons)
6. `/services/:slug` — Service Detail (description, process, scope, CTA)
7. `/activity` — News/Activity/Promotions (featured post hero, grid cards, type filters)
8. `/activity/:slug` — Activity Detail (full content)
9. `/contact` — Contact Us (form, contact cards, map placeholder)
10. `/quotation` — Quotation Request (cart items + customer info form)

## Key Features

- **Quotation Cart**: Global Zustand store, persisted in localStorage, cart icon in header with badge
- **Add to Quotation**: On product detail page, adds item to cart without payment flow
- **Contact Form**: Stores submissions in PostgreSQL `contact_submissions` table
- **Quotation Form**: Stores requests in PostgreSQL `quotation_requests` table
- **Bilingual**: Thai text primary, English as subtitle/label throughout
- **Responsive**: Desktop, tablet, mobile
- **Sticky header**: Transparent on hero, solid on scroll

## Structure

```text
artifacts/
  corporate-website/          # React + Vite frontend
    src/
      pages/                  # Home, About, Products, ProductDetail, Services, ServiceDetail, Activity, ActivityDetail, Contact, Quotation
      components/
        layout/               # Header, Footer, Breadcrumbs, Layout
        ui/                   # shadcn/ui components + PageHeader, LoadingSpinner
      lib/
        store.ts              # Zustand quotation cart store
        mock-data.ts          # Fallback mock data
  api-server/                 # Express 5 backend
    src/
      routes/                 # health, products, services, activities, contact, quotation
      data/                   # Static seed data: categories, products, services, activities
lib/
  api-spec/openapi.yaml       # OpenAPI 3.1 spec (source of truth)
  api-client-react/           # Generated React Query hooks
  api-zod/                    # Generated Zod schemas
  db/
    src/schema/               # contact.ts, quotation.ts (Drizzle tables)
```

## Database Schema

- `contact_submissions` — stores contact form submissions
- `quotation_requests` — stores quotation requests with JSONB items array

## API Endpoints

- `GET /api/categories` — Product categories
- `GET /api/products` — Products (filters: categoryId, search, featured, limit, offset)
- `GET /api/products/:id` — Single product with related products
- `GET /api/services` — Services (filter: featured)
- `GET /api/services/:id` — Single service
- `GET /api/activities` — Activities/News (filters: type, featured, limit, offset)
- `GET /api/activities/:id` — Single activity
- `POST /api/contact` — Submit contact form
- `POST /api/quotation` — Submit quotation request

## Design

- **Color palette**: Deep navy primary (214 70% 35%), bright blue accent (210 85% 50%), clean white background
- **Typography**: Inter font, strong display hierarchy
- **Cards**: Rounded corners (rounded-2xl), subtle shadows, hover lift effects
- **Animations**: Framer Motion entrance animations, smooth transitions

## Codegen

Run after OpenAPI spec changes:
```bash
pnpm --filter @workspace/api-spec run codegen
```

## Database

Push schema changes:
```bash
pnpm --filter @workspace/db run push
```
