# Quasar-Automation

Official precision engineering and CNC/VMC job-work website for **QUASAR AUTOMATION** (Coimbatore, Tamil Nadu, India), built with Next.js App Router, TypeScript, Tailwind CSS, Three.js / React Three Fiber, Framer Motion, and GSAP.

## Features
- Interactive 3D VMC machining center hero with open-bay view, 4th-axis rotary chuck, mouse parallax, OrbitControls, and WebGL fallback
- Full bilingual **English & Tamil (`EN | தமிழ்`)** language switching
- Original shop-floor machinery gallery & lightbox + VMC axis comparison (`FEELER VMP-40A`, `GLOBAL VMC 800`)
- Searchable & filterable 13 measuring instruments table
- Workforce, infrastructure, strategy, quality policy, and downloadable Company Profile PDF
- Validated enquiry form (`React Hook Form` + `Zod`) with spam protection, optional MongoDB persistence, and optional Nodemailer SMTP notification
- Technical & Local SEO (`sitemap.xml`, `robots.txt`, canonical metadata, Open Graph, JSON-LD schemas, automated `npm run seo:check`)

## Development
```bash
npm install
npm run dev
```

## Production Build & Checks
```bash
npx tsc --noEmit
npm run lint
npm run build
npm run seo:check
```
