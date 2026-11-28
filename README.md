# Sterling & Co. — Law Firm Website

A premium website for a London law firm: practice areas, case results, lawyer profiles, legal guides and a consultation request form.

> Portfolio project by **queencdn**. "Sterling & Co." is a fictional brand created for demonstration purposes. Photos: Unsplash.

**Live site:** https://sterling-fonerge.netlify.app

## Design

Old City-of-London chambers meets a modern boutique practice. Ivory paper and deep navy sections, burgundy details like a wax seal, brass hairlines and labels. Libre Caslon Text for headings, Source Sans 3 for body text. Square corners, no shadows, case results set as a ledger.

## Pages

| Page | Description |
|------|-------------|
| Home | Hero, practice areas, numbers, case results, how we work, team, reviews, consultation call to action |
| Practice Areas | Overview of six practice areas with fees |
| Practice Area (×6) | What we help with, typical situations, process, fees, related cases, consultation form |
| Cases | Seven case results: situation, what we did, result |
| Team | Five lawyer profiles: areas, languages, education, year admitted |
| Insights | Article list and article pages (guides and legal updates) |
| Consultation | Consultation request form (Netlify Forms) and thank-you page |
| Contacts | Office address, map, hours, directions |
| 404 | Styled not-found page |

## Tech Stack

- **Astro 7** (static output) + **TypeScript**
- **Tailwind CSS v4**, design tokens in `src/styles/global.css`
- Content collections for practice areas, cases, team and blog posts
- **Lucide** icons, fonts self-hosted via **Fontsource**
- **Netlify** hosting and **Netlify Forms**
- SEO: unique titles and descriptions, Open Graph, sitemap, robots.txt, schema.org (LegalService, Service, Article, BreadcrumbList)

## Getting Started

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # production build to dist/
npm run preview   # preview the build
```

## Author

**queencdn** — turnkey web development
