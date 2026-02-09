# Grow-My-Therapy

A fully responsive therapist homepage built with **Next.js 16**, **Tailwind CSS v4**, and **TypeScript** — featuring a pixel-accurate clone and a modern redesign.

---

## 📋 Project Overview

This project is a **3-phase internship assignment** for Grow My Therapy:

### Phase 1 — Pixel-Accurate Clone (`/clone`)
A faithful recreation of the **Lilac Squarespace template** featuring:
- Arch and circle image masks
- Accordion FAQ & credentials sections
- Warm beige / lavender / olive color palette
- Fully responsive layout

### Phase 2 — Redesigned Homepage (`/`)
A modern redesign for **Dr. Maya Reynolds, PsyD** — a licensed clinical psychologist in Santa Monica, CA:
- Custom sage / cream / terracotta color palette
- Hero, Services, Who I Help, About, Approach, Testimonials, FAQ, CTA sections
- SEO-optimized metadata
- Smooth scroll and responsive navigation

### Phase 3 — Custom "Our Office" Section
A dedicated section showcasing the therapy office with a gallery layout.

---

## 🛠 Tech Stack

| Technology | Version |
|---|---|
| Next.js (App Router) | 16.1.6 |
| React | 19.2.3 |
| TypeScript | 5.x |
| Tailwind CSS | 4.x |
| Heroicons | 2.2.0 |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Redesigned homepage
│   ├── layout.tsx            # Root layout with fonts & metadata
│   ├── globals.css           # Tailwind v4 theme tokens
│   └── clone/
│       ├── page.tsx          # Pixel-accurate Lilac clone
│       ├── clone.module.css  # Scoped clone styles
│       └── layout.tsx        # Clone metadata
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── WhoIHelp.tsx
│   ├── About.tsx
│   ├── Approach.tsx
│   ├── Testimonials.tsx
│   ├── OurOffice.tsx
│   ├── FAQ.tsx
│   ├── CTABanner.tsx
│   └── Footer.tsx
public/
├── images/          # Redesigned site images
└── cloneimg/        # Clone template images
```

---

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/Anonymousarceus/Grow-My-Therapy.git
cd Grow-My-Therapy

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the redesigned site.
Open [http://localhost:3000/clone](http://localhost:3000/clone) for the Lilac template clone.

---

## 🏗 Build for Production

```bash
npm run build
npm start
```

---

## 📄 Routes

| Route | Description |
|---|---|
| `/` | Redesigned therapist homepage |
| `/clone` | Pixel-accurate Lilac template clone |

---

## 👤 Author

Built by **Anonymousarceus** as part of the Grow My Therapy internship assignment.
