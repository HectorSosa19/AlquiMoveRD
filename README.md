# AlquiMove RD

Web app prototype for renting mobility equipment in the Dominican Republic: motorcycles, electric scooters, bicycles, ATVs and more.

**[Live demo](https://alqui-move-rd.vercel.app/)**

![Equipment catalog](docs/catalog.jpg)

![Home page](docs/home.jpg)

## Features

- Catalog with search, filters, and a simulated map view
- Equipment details and booking flow
- Separate areas for renters, owners, hotels and administrators
- Favorites, bookings and profile pages

Data and login are simulated in `lib/data.ts` and `lib/auth-context.tsx`; there is no backend yet. Reviews, ratings and booking figures shown in the app are sample content.

## Stack

Next.js 13 (App Router), TypeScript, Tailwind CSS, Radix UI

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.
