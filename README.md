# TTD Yatra — Premium Tirupati Pilgrimage & Travel Platform

> **A modern, production-grade pilgrimage planning platform designed for devotees of Lord Sri Venkateswara at Tirupati and Tirumala.**

---

## 🌟 1. Project Overview

**TTD Yatra** is a pilgrimage and travel planning web application built to solve real-world challenges faced by pilgrims traveling to Tirupati. From coordinating verified pure-vegetarian hotel accommodations and private chauffeured ghat-road vehicles to providing senior citizen queue guidance and custom multi-temple circuits, TTD Yatra provides an unhurried, transparent, and spiritually elevating pilgrimage experience.

### Key Value Pillars
* **Trust & Devotion:** Tailored around traditional rituals, sacred timings, and respectful service.
* **Senior Citizen & Family Priority:** Dedicated care, step-free access, wheelchair coordination, and elevator-equipped accommodations.
* **100% Price Transparency:** Upfront, all-inclusive quotes with zero hidden driver or toll surcharges.
* **Local Tirupati Presence:** On-ground coordination desk at Alipiri Bypass Road for 24/7 devotee assistance.

---

## 🛠️ 2. Technology Stack & Technical Rationale

| Technology | Purpose | Architectural Rationale |
| :--- | :--- | :--- |
| **Next.js 16 (App Router)** | Framework | Provides hybrid Server/Client component architecture, optimal SEO metadata handling, automatic code splitting, and sub-second page transitions. |
| **React 19 & TypeScript** | Core UI & Type Safety | Enforces strict end-to-end data contracts across reusable packages, services, destinations, and form structures, preventing runtime bugs. |
| **Tailwind CSS v4** | Design System & Styling | Enables custom design tokens (`temple maroon`, `warm gold`, `cream`, `slate`), fluid responsiveness, and tiny CSS bundle overhead. |
| **Three.js & React Three Fiber** | 3D Interactive Visualization | Powers the custom *"Journey to Tirumala"* 3D sacred hill route and temple shikhara with procedural geometry, glowing waypoints, and stardust particles. |
| **@react-three/drei** | 3D Camera & Controls | Provides optimized orbit damping, perspective framing, and smooth device-aware rendering. |
| **Framer Motion** | Micro-Animations | Smooth scroll reveals, badge entrances, button hover transforms, and layout transitions without compromising frame rates. |
| **Radix UI Primitives (shadcn/ui)** | Accessible Primitives | Fully accessible WAI-ARIA compliant dialogs, accordions, and overlays with keyboard navigation and screen-reader support. |
| **Lucide React** | Consistent Iconography | Clean, featherweight vector icons aligned with pilgrimage, transport, and safety concepts. |

---

## 📁 3. Project Structure

```text
ttd-yatra/
├── app/
│   ├── layout.tsx                # Root layout with Google Fonts, SEO metadata & OpenGraph
│   ├── page.tsx                  # Complete Homepage with 13 comprehensive sections
│   ├── globals.css               # Design tokens, gradients, gold aura, and custom scrollbar
│   ├── packages/
│   │   ├── page.tsx              # All-inclusive packages listing & comparison
│   │   └── [slug]/page.tsx       # Dynamic package detail route with day-by-day itineraries
│   ├── contact/
│   │   └── page.tsx              # Pilgrimage enquiry & 24/7 helpline desk
│   └── about/
│       └── page.tsx              # Local heritage story, philosophy & pillars of trust
├── components/
│   ├── navbar/
│   │   ├── Navbar.tsx            # Sticky, scroll-aware navbar with micro-bar & CTA
│   │   └── MobileMenu.tsx        # Mobile slide-over drawer with zero overflow
│   ├── hero/
│   │   └── Hero.tsx              # Cinematic hero with editorial typography & social proof
│   ├── trust/
│   │   └── TrustHighlights.tsx   # 4 core trust highlights (10+ Yrs, Transparent, etc.)
│   ├── services/
│   │   ├── Services.tsx          # 6 core services grid
│   │   └── ServiceCard.tsx       # Interactive card with hover lift & details modal
│   ├── packages/
│   │   ├── Packages.tsx          # 3 featured packages with "Most Popular" ribbon
│   │   ├── PackageCard.tsx       # Reusable package card with pricing & modal trigger
│   │   └── PackageDetailsDialog.tsx # Interactive day-by-day itinerary & inclusions modal
│   ├── why-choose-us/
│   │   └── WhyChooseUs.tsx       # Editorial layout with 01-04 numbers & scroll reveals
│   ├── three-scene/
│   │   ├── ThreeScene.tsx        # SSR-safe dynamic wrapper with waypoint selector
│   │   ├── JourneyCanvas.tsx     # Three.js Canvas, temple lighting & camera controls
│   │   ├── TirumalaHills.tsx     # Procedural 7-hill 3D terrain, glowing spline & temple
│   │   └── JourneyFallback.tsx   # Accessible non-WebGL / reduced-motion fallback
│   ├── destinations/
│   │   ├── Destinations.tsx      # Sacred Tirupati & Tirumala attractions
│   │   └── DestinationCard.tsx   # Image zoom card with holy significance dialog
│   ├── how-it-works/
│   │   └── HowItWorks.tsx        # 3-step timeline with desktop connecting golden line
│   ├── testimonials/
│   │   └── Testimonials.tsx      # Genuine devotee reviews, ratings & pilgrim tags
│   ├── faq/
│   │   └── FAQ.tsx               # Categorized accordion FAQ with live filter tabs
│   ├── contact/
│   │   └── ContactForm.tsx       # Validated booking form with celebratory state & pre-fill
│   ├── footer/
│   │   └── Footer.tsx            # Multi-column footer with office info & devotional blessing
│   └── ui/
│       ├── button.tsx            # Reusable button variants (gold, temple, outline, etc.)
│       ├── badge.tsx             # Badges for durations, popular flags & categories
│       ├── card.tsx              # Semantic card containers
│       ├── dialog.tsx            # Accessible modal dialog
│       └── accordion.tsx         # Accessible collapsible accordion
└── lib/
    ├── utils.ts                  # cn() class utility
    └── data/
        ├── services.ts           # 6 typed services
        ├── packages.ts           # 3 detailed packages with day-by-day itineraries
        ├── destinations.ts       # 6 sacred destinations with timings & significance
        ├── testimonials.ts       # Verified pilgrim experiences
        ├── faq.ts                # Categorized FAQs
        └── navigation.ts         # Links, contact info, office address & helplines
```

---

## ⚡ 4. Installation & Getting Started

### Prerequisites
* **Node.js**: v18.17.0 or newer (tested on Node v24)
* **npm**: v9.0 or newer

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

### 4. Start Production Server
```bash
npm start
```

---

## 💡 5. Technical Challenges & Solutions

### Challenge 1: SSR Hydration & Next.js 3D Canvas Integration
* **Issue:** Three.js and `@react-three/fiber` rely heavily on WebGL contexts and browser-only `window`/`canvas` objects, which trigger hydration mismatch errors during Next.js Server-Side Rendering (SSR).
* **Solution:** Used `next/dynamic` with `ssr: false` in `components/three-scene/ThreeScene.tsx` paired with a mounted state gate and a rich fallback component (`JourneyFallback.tsx`). This ensures instant initial server render, zero layout shift, and clean WebGL mounting.

### Challenge 2: 3D Performance & Mobile Optimization
* **Issue:** High-poly 3D models and unconstrained particle systems cause GPU lag on mobile devices and drain battery.
* **Solution:** Replaced external heavy glTF assets with optimized procedural geometries (low-poly cones for the 7 hills, smooth tube spline for the glowing pilgrimage route, and instanced particle buffers). Limited OrbitControls polar/azimuth angles to constrain compute to visible viewports and capped frame updates using delta time.

### Challenge 3: Component Reusability & Modal Data Passing
* **Issue:** Presenting complex day-by-day itineraries, inclusions, exclusions, and booking actions across both Homepage cards and dedicated `/packages/[slug]` routes without duplicating markup.
* **Solution:** Created a centralized strongly typed data schema in `lib/data/packages.ts` and reusable presentation components (`PackageCard`, `PackageDetailsDialog`). Supported direct booking deep-links (`/contact?package=...`) that automatically pre-select the chosen package in the booking form.

---

## 🎤 6. Technical Interview & Demo Walkthrough Guide

When explaining this application during a technical interview or code review:

1. **Why Next.js App Router?**
   * Enables Server Components by default for fast TTFB (Time to First Byte) and SEO-optimized markup, while isolating `"use client"` only to interactive subtrees (like the 3D scene, contact form, and mobile navigation).
2. **Why React Three Fiber instead of raw Three.js?**
   * R3F provides a declarative, reactive scene graph that integrates naturally with React lifecycle, props, and hooks (`useFrame`, `useMemo`), avoiding imperative DOM queries and memory leak hazards.
3. **Design System Philosophy:**
   * Built on a custom devotional color palette inspired by South Indian temple architecture (Temple Maroon `#75141D`, Warm Gold `#C98A2C`, Sand Cream `#FDFBF7`) without overwhelming the user, balancing modern premium travel aesthetics with spiritual sanctity.
4. **Zero Layout Shifts & Mobile Optimization:**
   * Tested across standard breakpoints (1440px desktop, 1024px laptop, 768px tablet, 390px mobile) with zero horizontal overflow, touch-friendly tap targets, and graceful responsive downscaling.
