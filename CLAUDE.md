# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **template** for IT service company websites, part of a template library. A bot reads `template.config.json` and replaces `{{PLACEHOLDER}}` tokens with client-specific data before deployment.

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start dev server (Next.js)
npm run build        # Production build
npm run lint         # ESLint (next/core-web-vitals)
```

## Template Placeholder System

Text placeholders use `{{VARIABLE}}` syntax in JSX and config files:
- `{{COMPANY_NAME}}`, `{{DOMAIN}}`, `{{EMAIL}}`, `{{PHONE}}`, `{{ADDRESS}}`
- `{{PRIMARY_COLOR}}`, `{{SECONDARY_COLOR}}` (used in `tailwind.config.js`)
- `{{HERO_HEADLINE}}`, `{{HERO_SUBTITLE}}`, `{{ABOUT_US}}`
- `{{CTA_PRIMARY}}`, `{{CTA_SECONDARY}}`
- `{{META_TITLE}}`, `{{META_DESCRIPTION}}`, `{{FOOTER_TAGLINE}}`
- `{{YEAR}}` (auto-filled)

Array placeholders are marked with `/* {{ARRAY_NAME}} */` comments above their data constants:
- `SERVICES` in `Services.jsx`
- `WHY_CHOOSE_US` in `WhyChooseUs.jsx`
- `TESTIMONIALS` in `Testimonials.jsx`
- `FAQ` (as `FAQ_ITEMS`) in `FAQ.jsx`

Asset placeholders in `public/`: `logo.png`, `favicon.ico`, `og-image.png`

## Architecture

- **Framework**: Next.js 14 App Router, JSX (no TypeScript), Tailwind CSS 3
- **Single-page layout**: All sections rendered on `page.jsx`, navigation uses anchor links (`#about`, `#services`, etc.)
- **Path alias**: `@/*` maps to `./src/*` (configured in `jsconfig.json`)

### File Map

| File | Purpose |
|------|---------|
| `template.config.json` | Template metadata + placeholder manifest (bot reads this) |
| `tailwind.config.js` | Theme colors use `{{PRIMARY_COLOR}}`/`{{SECONDARY_COLOR}}` |
| `src/app/layout.jsx` | Root layout with Header, Footer, Google Fonts, metadata |
| `src/app/page.jsx` | Composes all section components |
| `src/app/api/contact/route.js` | POST handler for contact form (logs to console) |
| `src/components/Header.jsx` | Sticky nav with mobile menu (client component) |
| `src/components/Hero.jsx` | Hero with animated badge, headline, dual CTAs |
| `src/components/About.jsx` | Company intro with stats grid |
| `src/components/Services.jsx` | Service cards grid (6 items) |
| `src/components/WhyChooseUs.jsx` | Differentiator cards (6 items) |
| `src/components/Testimonials.jsx` | Testimonial slider with dots (client component) |
| `src/components/FAQ.jsx` | Accordion FAQ (client component) |
| `src/components/CTA.jsx` | Call-to-action banner |
| `src/components/Contact.jsx` | Contact form + info (client component) |
| `src/components/Footer.jsx` | Footer with links, copyright |

## Design System

- **Dark theme**: `darkMode: 'class'`, always-on via `<html class="dark">`
- **Colors**: `primary` (amber CTA), `secondary` (teal accent), `bg-dark` (#1A1A2E), `card-dark` (#24243e)
- **Fonts**: Plus Jakarta Sans (`font-display`) for headings, Inter (`font-sans`) for body
- **Icons**: Material Symbols Outlined via `<span className="material-symbols-outlined">`
- **Hover pattern**: `hover:shadow-lg hover:-translate-y-1 transition-all`
