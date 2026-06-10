# 🍽️ Savoria Restaurant

A modern, full-featured restaurant website built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **GSAP animations**. Designed with a complete design system, dark/light theming, smooth scroll animations, and a fully validated reservation form.

---

## ✨ Features

- **6 Pages** — Home, About, Menu, Reservation, Gallery, Contact
- **Dark / Light Theme** — powered by `next-themes`
- **GSAP Animations** — scroll-triggered entrance animations and interactive hover effects
- **Reservation Form** — React Hook Form + Zod schema validation
- **Swiper.js Sliders** — responsive carousels for menu and gallery sections
- **SEO Ready** — JSON-LD structured data, auto-generated sitemap, and `robots.ts`
- **Reusable Design System** — consistent typography, color tokens, and component patterns
- **Fully Responsive** — mobile-first layout with Tailwind CSS v4

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Animation | GSAP 3 + ScrollTrigger |
| Forms | React Hook Form + Zod |
| Slider | Swiper.js |
| Theming | next-themes |
| Icons | Lucide React |
| Utilities | clsx, tailwind-merge |

---

## 📁 Project Structure

```
src/
├── animations/        # GSAP animation configs
├── app/               # Next.js App Router pages
│   ├── about/
│   ├── contact/
│   ├── gallery/
│   ├── menu/
│   ├── reservation/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── sitemap.ts
│   └── robots.ts
├── components/        # Reusable UI components
├── constants/         # Static data and config
├── data/              # Page content / mock data
├── hooks/             # Custom React hooks
├── lib/               # Utility libraries
├── providers/         # Context and theme providers
├── schemas/           # Zod validation schemas
├── services/          # API / data service layer
├── types/             # TypeScript type definitions
└── utils/             # Helper functions
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm

### Installation

```bash
git clone https://github.com/your-username/savoria-restaurant.git
cd savoria-restaurant
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm run start
```

---

## 📄 License

This project is for educational and portfolio purposes.
