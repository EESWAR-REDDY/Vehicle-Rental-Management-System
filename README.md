# DriveEasy — Vehicle Rental Platform

Production-style **React + Vite** web app for a corporate vehicle rental experience: fleet catalogue, booking flow, authentication (demo), user dashboard, and admin operations console.

## Stack

- **React 18** + **Vite 5**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router 6**
- **Lucide React** icons
- **Framer Motion** (page transitions)
- **react-hot-toast** (notifications)
- **react-helmet-async** (page titles / meta)
- **Recharts** (admin revenue chart)
- **date-fns** (booking + availability calendar)
- **Context API** — theme, auth, rental/booking state

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Demo credentials

| Role  | Email                 | Password   |
| ----- | --------------------- | ---------- |
| Admin | `admin@driveeasy.com` | `Admin@123` |

Regular users are created via **Sign up** (stored in `localStorage`).

## Coupon codes (booking)

- `SAVE10` — 10% off subtotal + driver add-on (before tax)
- `WELCOME` — up to **₹2,000** off

## Project layout

```
src/
  components/   # UI, layout, vehicle widgets, auth helpers
  pages/        # Route screens + pages/admin/*
  context/      # Theme, Auth, Rental state
  data/         # vehicles.json (20 seed vehicles)
  assets/       # Static assets
  App.jsx
  main.jsx
```

## Build

```bash
npm run build
npm run preview   # local production preview
```


## Deployed on Vercel (DriveEasy)

Link - https://vehicle-rental-management-system-tawny.vercel.app/


## Licence / images

Placeholder vehicle photography uses **Unsplash** URLs (see `src/data/vehicles.json`). Review Unsplash licence terms for production redistribution.

---

Built for interview-ready UI polish: restrained navy/slate palette, responsive layouts, skeleton loaders, and accessible routing structure.
