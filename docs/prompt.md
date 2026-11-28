# Project Brief — Sterling & Co.

> Law firm website. Fictional brand, built as a portfolio project by **queencdn**.

## 1. Tech Stack

- **Framework:** Astro (latest), static output
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Icons:** Lucide
- **Fonts:** self-hosted via Fontsource (see `docs/design.md`)
- **Content:** practice areas, cases, team and blog posts live in content collections (`src/content/`), each practice area and post has its own page
- **Forms:** Netlify Forms
- **Animations:** CSS and minimal JS, no heavy libraries
- **Language of the site:** English. Keep the structure ready for RU / TR (Astro i18n), translations are optional
- No backend in this version

## 2. Hosting

- **Netlify**, auto-deploy from GitHub (`main` branch)
- Build command: `npm run build`, publish directory: `dist`
- Forms handled by Netlify Forms (`data-netlify="true"`)
- Deploy previews for pull requests

## 3. Concept & Vision

**Idea:** a law firm for business and private clients: company law, real estate deals, immigration and residence permits, family law. The site should feel serious, solid and expensive, like an old firm with modern thinking. Classic serif type, deep navy and ivory, lots of calm space.

**Audience:** business owners, investors and foreigners who need reliable legal help.

**Personality:** serious, precise, discreet, confident.

**Key message:** "Clear legal answers. Strong protection."

**What makes it stand out:** clear practice area pages, real case results with numbers and an easy way to book a consultation.

## 4. Pages

### Home
- Hero: strong headline, short subtext, "Book a consultation" button
- Practice areas overview
- Numbers: years, cases won, clients
- Selected case results
- How we work (4 steps)
- Team preview
- Reviews
- Consultation call to action

### Practice Areas
- List of areas with short descriptions

### Practice Area Page
- What we help with, typical situations, process, price format, related cases, consultation form

### Cases
- Case results: situation, what we did, result

### Team
- Lawyer profiles: photo, name, position, practice areas, languages, education

### Blog
- Article list and article page (legal updates, guides)

### Consultation
- Form: name, email, phone, practice area, short description of the situation, preferred contact method
- Success state after submit

### Contacts
- Office address, map, hours, phone, email

### 404
- Styled not-found page

## 5. Key Components

- Header with sticky navigation and "Book a consultation" button
- Footer with contacts, links and a short legal disclaimer
- Practice area card, case card, lawyer card, step item, review card
- Consultation form (Netlify Forms)

## 6. Content & Assets

- Fictional but realistic content: 6 practice areas, 6–8 cases, 4–5 lawyers, 3–4 blog posts
- Photos from Unsplash / Pexels: office, meetings, city, people in business clothes
- No real brand names or logos

## 7. Definition of Done

- [ ] All pages from section 4 are built
- [ ] Every practice area and blog post has its own generated page
- [ ] Responsive: 360px, 768px, 1280px, 1920px
- [ ] Lighthouse 90+ (Performance, Accessibility, Best Practices, SEO)
- [ ] Meta title, description, Open Graph image and favicon on every page
- [ ] Forms submit to Netlify Forms and show a success state
- [ ] No placeholder text left
- [ ] Live link added to `README.md`

## 8. Rules for the AI

1. Read `docs/design.md` before writing any code and follow it strictly.
2. Build one section at a time and wait for review before moving on.
3. Do not add pages or features that are not in this brief.
4. Write real content for the fictional brand, never placeholders.
5. Keep components reusable (`src/components/`) and content in data files.
