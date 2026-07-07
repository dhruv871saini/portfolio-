# Dhruv Saini — Portfolio v2

Production-grade personal portfolio built with **Next.js 14 App Router**, **TypeScript**, and **Tailwind CSS**.

## Features

- 🎨 **Dark / Light theme toggle** with smooth icon transition
- 🖱️ **Custom magnetic cursor** with lag ring
- 📡 **Scan-line + ambient glow** background (signature aesthetic)
- 🔤 **Mixed typeface hero** — Outfit (display) + Fraunces (italic serif)
- 📊 **Animated stat counters** triggered on scroll
- 🎞️ **Scrolling tech ticker** in Skills section
- 🃏 **Featured project cards** with large faded number watermark
- 🗂️ **Compact project grid** for additional projects
- 💡 **Experience highlight cards** — each with metric pill
- 🔄 **Scroll-reveal animations** on every section
- 📱 Fully responsive — mobile + desktop
- ⚡ SEO-ready with Next.js metadata + Open Graph

## Stack

| Tool | Role |
|------|------|
| Next.js 14 App Router | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Utility base |
| next-themes | Dark/light toggle |
| Outfit + JetBrains Mono + Fraunces | Google Fonts |

## Quickstart

```bash
unzip portfolio-nextjs-v2.zip
cd portfolio
npm install
npm run dev
# → http://localhost:3000
```

## Updating Content

All content is in **`lib/data.ts`** — one file controls everything:
- `person` — name, contact, tagline
- `stats` — hero counter numbers
- `skills` — categories + tags
- `experience` — company, role, highlight cards
- `projects` — name, desc, stack, links, accent color
- `education` — degree, school, period

## Deploy to Vercel

```bash
# Option 1: CLI
npx vercel

# Option 2: GitHub
# Push to GitHub → import at vercel.com → auto-deploy on every push
```

No env variables needed. Zero config.

## File Structure

```
portfolio/
├── app/
│   ├── layout.tsx       # Fonts + metadata + providers
│   ├── page.tsx         # Assembles all sections
│   ├── providers.tsx    # ThemeProvider
│   └── globals.css      # Design tokens + global styles
├── components/
│   ├── Cursor.tsx       # Magnetic cursor
│   ├── Navbar.tsx       # Sticky nav + active state
│   ├── ThemeToggle.tsx  # Dark/light button
│   ├── Reveal.tsx       # Scroll animation wrapper
│   ├── Hero.tsx         # Hero + counter stats
│   ├── About.tsx        # Bio + terminal card
│   ├── Skills.tsx       # Ticker + skill grid
│   ├── Experience.tsx   # Work timeline + highlight cards
│   ├── Projects.tsx     # Featured cards + compact grid
│   ├── Education.tsx    # Education card
│   └── Contact.tsx      # Contact grid + footer
└── lib/
    └── data.ts          # ← Edit all content here
```
