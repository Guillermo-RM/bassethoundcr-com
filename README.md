# Cachorros Petchochos — Basset Hound Breeder Platform

![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?style=flat&logo=vite&logoColor=white)
![PapaParse](https://img.shields.io/badge/PapaParse-5.5-green?style=flat)
![Google Sheets](https://img.shields.io/badge/Google_Sheets-CMS-34A853?style=flat&logo=google-sheets&logoColor=white)
![WhatsApp](https://img.shields.io/badge/WhatsApp-Integration-25D366?style=flat&logo=whatsapp&logoColor=white)
![Mobile First](https://img.shields.io/badge/Design-Mobile--First-FF6B6B?style=flat)

A production-level React application built for a real Basset Hound breeding business in Costa Rica. This project showcases real-world frontend engineering: dynamic inventory management using **Google Sheets as a headless CMS**, seamless **WhatsApp Business integration**, a **mobile-first responsive design**, and **SEO-optimized semantic markup** — all delivered and deployed for an actual paying client.

> **Live use case:** The client manages puppy listings directly in a Google Spreadsheet. The website reflects changes automatically — no developer intervention, no redeployment needed.

---

## Overview

Cachorros Petchochos is a full-featured marketing and sales platform for a dog breeding operation. It guides visitors through a complete customer journey: from brand storytelling and content marketing (blog), through social proof (testimonials), to real-time inventory browsing (available puppies) — all with a frictionless WhatsApp-based conversion flow.

---

## What This Project Demonstrates

- **Real client delivery** — Built and shipped for an active business since 2020, not a portfolio exercise
- **Creative data architecture** — Google Sheets as a serverless, zero-cost CMS via CSV export and a custom React hook
- **Business-driven UX** — WhatsApp deep links pre-populated with each puppy's details for maximum conversion rate
- **Custom React Hooks** — `useSheetCsv` encapsulates async fetching, CSV parsing, data normalization, and state management in a single composable unit
- **SEO Engineering** — Schema.org `Product` / `Offer` microdata, semantic HTML5, lazy image loading, and structured metadata for rich Google results
- **Mobile-first design** — Responsive across all breakpoints using CSS Grid, Flexbox, and smooth CSS animations with no external UI library

---

## Features

- **Dynamic Puppy Inventory** — Real-time data from Google Sheets with status filtering (available / reserved / sold)
- **WhatsApp Conversion Flow** — One-click contact with a pre-filled message per puppy (name, gender, age, color, temperament)
- **Sold Puppies Carousel** — Horizontal scroll carousel with manual navigation and smooth transitions
- **Blog Section** — 6 educational articles for content marketing and long-tail SEO targeting
- **Customer Testimonials** — Real reviews with buyer location data from Costa Rica and El Salvador
- **How It Works** — Visual 4-step process flow designed for conversion funnel clarity
- **Trust Signals** — Info cards highlighting health certifications (vaccinated, dewormed, microchipped, house-trained)
- **Fixed WhatsApp Button** — Always-visible floating CTA present across every section of the page

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19.2 |
| Build Tool | Vite 7.3 |
| Data Layer | Google Sheets CSV + PapaParse 5.5 |
| Styling | CSS3 (Grid, Flexbox, Custom Properties, Animations) |
| SEO | Schema.org microdata, Semantic HTML5, Lazy Loading |
| Integration | WhatsApp Business API (deep links) |
| Code Quality | ESLint 9 (flat config) |

---

## Project Structure

```
bassethoundcr.com/
├── public/
├── src/
│   ├── assets/                  # Optimized breed photography
│   ├── components/              # Modular, reusable UI components
│   │   ├── AvailableCard.jsx         # Puppy listing card with WhatsApp CTA
│   │   ├── SoldCard.jsx              # Sold puppy card for carousel display
│   │   ├── BlogCard.jsx              # Content marketing article cards
│   │   ├── TestimonialCard.jsx       # Social proof component
│   │   ├── Step.jsx                  # Process step visualization
│   │   ├── Footer.jsx                # Site footer
│   │   └── WhatsappIcon.jsx          # Fixed floating CTA button
│   ├── hooks/
│   │   └── useSheetCsv.js            # Custom hook: fetch → parse → normalize → state
│   ├── App.jsx                  # Main component & section orchestration
│   ├── main.jsx                 # React entry point
│   └── index.css                # Complete design system & styles
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

---

## Architecture Highlights

### Google Sheets as a Headless CMS

The standout architectural decision of this project: the client manages their entire puppy inventory in a Google Spreadsheet. The custom `useSheetCsv` hook fetches the publicly published CSV endpoint, pipes it through PapaParse, and normalizes column names to support both Spanish and English header variations — no backend, no database, no deployment required when inventory changes.

```js
// hooks/useSheetCsv.js — fetch, parse, normalize, expose state
const columnMap = {
  nombre:      ["nombre", "name", "puppy name"],
  sexo:        ["sexo", "gender", "sex"],
  estado:      ["estado", "status", "disponible"],
  descripcion: ["descripcion", "description", "temperamento"],
  // ...
};
```

### WhatsApp Conversion Deep Links

Every puppy card generates a pre-populated WhatsApp message with that specific puppy's details, removing all friction from the sales funnel:

```js
const msg = `Hola! Me interesa el cachorro: ${name}, ${gender}, ${age}, ${color}. Temperamento: ${description}`;
const url = `https://wa.me/50672006675?text=${encodeURIComponent(msg)}`;
```

### Multi-Vocabulary Data Normalization

The CSV parsing layer handles multi-language column headers and normalizes inventory status across a wide vocabulary of accepted values:

| Raw Input | Normalized Status |
|---|---|
| `vendido`, `no disponible`, `agotado` | `sold` |
| `apartado`, `reservado` | `reserved` |
| `disponible`, `available`, `sí`, `1` | `available` |

### SEO Microdata

Product listings use Schema.org structured data for enhanced Google indexing and rich search results:

```html
<article itemscope itemtype="https://schema.org/Product">
  <span itemprop="name">Cachorro Basset</span>
  <div itemprop="offers" itemscope itemtype="https://schema.org/Offer">
    <span itemprop="availability">https://schema.org/InStock</span>
  </div>
</article>
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/Guillermo-RM/bassethoundcr-com.git
cd bassethoundcr-com
npm install
npm run dev
```

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Production build with optimizations |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint with flat config (ESLint 9) |

---

## Business Use Case

**The Challenge:** A dog breeder needed a professional web presence with daily-changing inventory — managed entirely without technical knowledge and without requiring developer involvement for every update.

**The Solution:** Google Sheets as the content source. The client edits their spreadsheet; the website reflects changes on the next page load. Zero backend infrastructure. Zero deployment pipeline for content updates.

**The Result:** A live business platform actively serving clients across Costa Rica and Central America, with documented sales to buyers in multiple countries.

---

## Design System

### Color Palette

| Role | Purpose |
|---|---|
| Primary Teal | CTAs, interactive elements, trust |
| Warm Pink / Coral | Accents, warmth, emotional connection |
| Yellow | Energy, highlights, attention |
| Deep Dark | Text, contrast, readability |

### Typography

- **Baloo 2** — Headings (friendly, rounded, approachable)
- **Nunito** — Body copy (readable, warm, humanist)

### Design Principles

- Mobile-first with progressive enhancement across all breakpoints
- Soft rounded corners and layered shadows for approachability
- Color-coded status pills for instant visual inventory scanning
- Lazy-loaded images for Core Web Vitals performance
- Accessible semantic HTML with ARIA labels throughout
