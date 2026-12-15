# ZELORA

### Your Style. Your Wardrobe. Your AI Stylist.

ZELORA is a luxury editorial product showcase for an AI-powered personal fashion assistant designed to transform an ordinary smartphone into an intelligent personal stylist. It presents how users can organize existing clothes into a digital wardrobe, discover tailored outfit combinations, explore new complementary pieces, chat with a conversational style assistant, and preview garments via pose-aware virtual try-on concepts.

> **Product Scope Note:** This repository is a front-end presentation and interactive product showcase—not a live AI inference backend, camera-tracking engine, or live e-commerce checkout platform. All wardrobe, recommendation, chat, voice, and virtual try-on controls are clearly framed as interactive concept previews.

---

## Table of Contents

- [Technology Stack](#technology-stack)
- [Visual Identity](#visual-identity)
- [Project Structure](#project-structure)
- [Website Sections & Interactive Features](#website-sections--interactive-features)
- [Motion & Accessibility](#motion--accessibility)
- [Running Locally](#running-locally)

---

## Technology Stack

Built cleanly without frameworks or CSS libraries:

- **Markup & Styling:** HTML5, CSS3 (custom properties, CSS Grid, Flexbox, responsive media queries)
- **Scripting:** Vanilla JavaScript (`ES6+`, IIFE module pattern)
- **Motion & Smooth Scrolling:**
  - [GSAP 3.12.5](https://greensock.com/gsap/) + `ScrollTrigger`
  - [Lenis 1.1.18](https://lenis.darkroom.engineering/) smooth scrolling synchronized with GSAP's ticker
- **Icons & Typography:**
  - [Lucide Icons 0.468.0](https://lucide.dev/) + custom minimal hairline SVG icons
  - Google Fonts: **Cormorant Garamond** (editorial headlines) and **Manrope** (UI & body text), with system serif/sans fallbacks

---

## Visual Identity

### Colour Palette

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--bg-primary` | `#F6F3EE` | Warm ivory primary canvas |
| `--bg-secondary` | `#EAE5DC` | Secondary alternating editorial bands & surfaces |
| `--bg-dark` | `#171715` | High-contrast dark charcoal showcase sections |
| `--text-primary` | `#191919` | Primary headlines and body copy |
| `--text-secondary` | `#77736D` | Supporting copy and metadata |
| `--accent` | `#987B5A` | Champagne-bronze highlights, markers, and active states |
| `--border-light` | `rgba(25, 25, 25, 0.14)` | Crisp architectural hairline borders |

### Typography

- **Display / Editorial Headlines:** `Cormorant Garamond` (weights `300`–`600`, light italic contrast)
- **Body & Micro-Labels:** `Manrope` (weights `300`–`600`, wide-tracked uppercase section labels)

---

## Project Structure

```text
.
├── README.md
└── zelora/
    ├── index.html                  # Semantic 12-section single-page markup
    ├── style.css                   # Editorial design system & responsive layouts
    ├── script.js                   # Lenis, GSAP/ScrollTrigger, and UI interactions
    └── assets/
        ├── icons/
        │   ├── zelora-mark.svg
        │   ├── step-01-capture.svg
        │   ├── step-02-organize.svg
        │   ├── step-03-discover.svg
        │   ├── step-04-tryon.svg
        │   └── step-05-save.svg
        ├── images/
        │   ├── hero-zelora.jpg
        │   ├── problem-wardrobe.jpg
        │   ├── problem-combinations.jpg
        │   ├── problem-shopping.jpg
        │   ├── world-wardrobe.jpg
        │   ├── world-shop.jpg
        │   ├── look-casual.jpg
        │   ├── look-formal.jpg
        │   ├── look-evening.jpg
        │   ├── tryon-model.jpg
        │   ├── phone-zelora.jpg
        │   ├── audience-students.jpg
        │   ├── audience-professionals.jpg
        │   ├── audience-enthusiasts.jpg
        │   ├── audience-shoppers.jpg
        │   ├── future-collage.jpg
        │   └── cta-fabric.jpg
        └── videos/                 # Reserved media folder (Section 12 uses animated image + canvas)
```

---

## Website Sections & Interactive Features

1. **Section 01 — Cinematic Hero (`#home`):** Full-viewport editorial opener with preloader curtain reveal, line-by-line headline clip animation (`"YOUR STYLE. REIMAGINED."`), slow background zoom, and scroll indicator.
2. **Section 02 — The Everyday Fashion Problem (`#problem`):** Three sequential editorial cards addressing *The Daily Dilemma*, *The Style Confusion*, and *The Online Shopping Guess*.
3. **Section 03 — Introducing ZELORA (`#features`):** Dark section featuring an interactive smartphone mockup with switchable tabs (`WARDROBE`, `OUTFIT`, `TRY-ON`, `STYLIST`) and parallax floating UI panels.
4. **Section 04 — Two Worlds, One Personal Stylist (`#ecosystem`):** Side-by-side interactive showcase connecting **My Wardrobe** (7-category inventory explorer: `T-shirts`, `Shirts`, `Jeans`, `Trousers`, `Jackets`, `Shoes`, `Accessories`) and **Explore & Shop** (catalog comparison preview: `Fashion Jackets`, `Shoes`, `Shirts`) bridged by an animated synergy connector.
5. **Section 05 — AI Outfit Intelligence (`#outfit-intelligence`):** Interactive occasion, weather, and style selector highlighting matching looks (`Look 01 — Everyday Casual`, `Look 02 — Smart Formal`, `Look 03 — Evening Style`) with functional **Save Outfit** toggles and a live saved-look counter.
6. **Section 06 — Virtual Try-On Experience (`#try-on`):** Dark concept preview featuring animated MediaPipe-style SVG body pose landmarks, Previous/Next garment variation controls, and 4 interactive colour swatches (`Camel Bronze`, `Obsidian Charcoal`, `Warm Ivory`, `Forest Olive`).
7. **Section 07 — Conversational AI Stylist (`#ai-stylist`):** Natural dialogue thread with staggered message animations, a **Replay Dialogue** trigger, and a **Voice Interaction** microphone toggle with animated sound waves.
8. **Section 08 — How ZELORA Works (`#how-it-works`):** Five-step progression timeline (*Capture → Organize → Discover → Try On → Save Your Style*) transitioning from horizontal on desktop to vertical on mobile.
9. **Section 09 — Powered by Your Phone (`#technology`):** Smartphone editorial showcase detailing *Smart Camera*, *Computer Vision*, *Pose Estimation*, *Voice Interaction*, and *On-Device Processing*.
10. **Section 10 — Who Is ZELORA For? (`#about`):** Four editorial profile cards for *Students*, *Working Professionals*, *Fashion Enthusiasts*, and *Online Shoppers*.
11. **Section 11 — Future of Personal Styling (`#future`):** Dark architectural collage uniting digital wardrobe, virtual try-on, outfit combinations, AI stylist interface, and product discovery.
12. **Section 12 — Final CTA & Footer (`#contact`):** Full-screen dark editorial closer with animated flowing fabric, subtle HTML5 canvas light waves, footer directory links, and an interactive **Explore ZELORA** waitlist preview modal.

---

## Motion & Accessibility

- **Graceful Degradation:** External CDN scripts (`gsap`, `ScrollTrigger`, `Lenis`, `lucide`) are guarded with runtime checks; a CSS keyframe failsafe dismisses the preloader even if scripts fail or run offline so all content remains readable.
- **Reduced Motion:** Respects `@media (prefers-reduced-motion: reduce)` in both CSS and JS, disabling parallax, smooth-scroll hijacking, and continuous canvas loops.
- **Navigation & Keyboard Support:** Adaptive light/dark top bar contrast based on scroll position, active section highlighting, responsive mobile drawer, and `Escape` key dismissal for drawers and modals.

---

## Running Locally

### Option 1: Local Static Server (Recommended)

From the repository root, start any static HTTP server (for example with Python):

```powershell
python -m http.server 8123 --bind 127.0.0.1 --directory "zelora"
```

Then open **`http://127.0.0.1:8123/`** in your browser.

### Option 2: Direct File Open

Open `zelora/index.html` directly in any modern browser (Chrome, Edge, Firefox, or Safari).
