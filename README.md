# My Step Abroad — Website

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS

## Project Structure
```
src/
├── app/
│   ├── layout.tsx       ← SEO metadata, font
│   ├── page.tsx         ← Main page (assembles all sections)
│   └── globals.css      ← Global styles & animations
├── components/
│   ├── Navbar.tsx        ← Top navigation bar
│   ├── Hero.tsx          ← Hero / banner section
│   ├── Services.tsx      ← Services cards
│   ├── Countries.tsx     ← Countries grid
│   ├── WhyUs.tsx         ← Why choose us section
│   ├── Testimonials.tsx  ← Client reviews
│   ├── FAQ.tsx           ← Accordion FAQ
│   ├── Contact.tsx       ← Contact form + info
│   ├── Footer.tsx        ← Footer
│   └── WhatsAppButton.tsx ← Floating WhatsApp button
└── data/
    └── siteData.ts       ← ⭐ ALL website content lives here
```

## How to Update Content
**Edit `src/data/siteData.ts`** to update:
- Company name, tagline, contact info
- Services and countries list
- Testimonials and FAQ
- Stats (students placed, success rate, etc.)

## Getting Started
```bash
npm install
npm run dev        # Development: http://localhost:3000
npm run build      # Production build
npm start          # Run production build
```
