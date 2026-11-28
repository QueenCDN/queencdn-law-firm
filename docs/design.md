# Design Rules

> Read this file before writing any code. These rules are mandatory for every page and component.
> The design direction (palette, fonts, references) will be added below after the design session.

## ❌ Forbidden

- Purple-blue (or any "AI startup") gradients
- Emojis used as icons
- Three identical cards in a row as the default layout for every section
- Everything centered on every section
- Glassmorphism, frosted glass cards, 3D blobs and abstract "AI" shapes
- Generic marketing copy: "Revolutionize your experience", "Unlock your potential", "Seamless solutions", "Elevate your…"
- Lorem ipsum or any placeholder text
- Random stock illustrations (3D characters, flat people)
- More than 2 font families
- More than 3 main colors plus 1 accent
- Heavy shadows, glowing borders, neon outlines (unless the design direction asks for it)
- Animations on every element, autoplay carousels, parallax overload
- Inventing extra pages, sections or features that are not in `docs/prompt.md`

## ✅ Required

- A limited palette: 2–3 main colors and 1 accent, used consistently
- Strong, expressive typography: large headings, clear size hierarchy
- Asymmetric and varied layouts: alternate section structures, use grids with intent
- Real photos (Unsplash / Pexels) that match the brand mood
- Icons only from one set (Lucide)
- Concrete, believable content: names, prices, addresses, hours, numbers
- Generous whitespace and a consistent spacing scale
- Subtle motion only: fade/slide on scroll, smooth hover states
- Mobile first: every section must look intentional on a 360px screen
- Accessible contrast (WCAG AA), visible focus states, alt text on images

## Design Direction

### Mood / References

- Old City-of-London chambers meets a modern boutique practice: calm, precise, discreet, expensive.
- The site reads like a well-typeset legal document: hairline rules, margin notes, quiet small-caps labels, generous white space.
- Two moods alternate: warm ivory "paper" sections and deep navy "evening office" sections; burgundy appears like a wax seal, rarely and with intent.
- No references supplied; direction proposed by the developer and approved by the client.

### Colors

| Role | Name | HEX |
|------|------|-----|
| Background | Ivory | #F6F1E7 |
| Text | Sterling Navy | #13233A |
| Primary | Sterling Navy (blocks, buttons) + Burgundy | #13233A / #6B1F2A |
| Accent | Brass | #A57C35 (on ivory: #8A6526 for text, AA) / #C9A35E on navy |

Support tones (tints of the above, not new colors): line `#D9D0BF` (ivory rules), muted text `#5A6170`, navy-2 `#1C3150` for hover on navy.

Three main colors: ivory, navy, burgundy (added at the client's request instead of a separate ink tone). Burgundy is for quote marks, link hover, the consultation CTA block and small details.

Usage: ivory ≈ 65%, navy ≈ 25%, burgundy ≈ 5%, brass ≈ 5% (rules, numbers, small labels, focus ring). Brass is never a large fill.

### Typography

| Use | Font | Weights |
|-----|------|---------|
| Headings | Libre Caslon Text | 400, 400 italic, 700 |
| Body | Source Sans 3 (variable) | 400, 600 |

- H1 56–88px, tight leading (1.05), one key phrase in italic: "Clear legal answers. *Strong protection.*"
- H2 36–52px, H3 22–26px serif.
- Labels / eyebrows: Source Sans 3, 12–13px, uppercase, letter-spacing 0.14em.
- Body 17–18px, line-height 1.65, max 68 characters per line.
- Figures (case results, stats) set large in serif with lining numerals.

### Spacing & Radius

- 8px scale: 8, 16, 24, 32, 48, 64, 96, 128.
- Section padding: 128px desktop, 96px tablet, 64px mobile. Container max 1240px, 24px side gutter (16px at 360px).
- Radius 0 everywhere (buttons, cards, images, inputs). Square corners = solid and formal.
- No shadows. Separation by 1px hairline rules and color blocks only.

### Photo Style

- Real photos: stone facades, office interiors with wood and paper, hands over documents, people in dark business clothes, quiet meetings.
- Warm desaturated treatment (slight grayscale + warm tone via CSS filter), never bright stock smiles.
- Lawyer portraits: same crop (4:5), neutral background, consistent tone.

### Signature Techniques

1. **Document headers.** Every section opens with a small-caps brass label (e.g. `Practice Areas`) above a full-width hairline rule, as in a formal letter. No section numbers.
2. **Margin-note grid.** Asymmetric 12-column layout: a narrow left column (3 cols) holds the section label and a short note, content sits in the right 8 cols. Breaks to a single column on mobile.
3. **Ledger of results.** Case results are shown as table-like rows (area · situation · result figure), with big serif numbers like "£2.4M recovered", not as cards.
4. **Ivory ↔ navy rhythm.** Sections alternate paper and navy; the stats strip and the consultation CTA are navy with brass figures.
5. **Underline motion.** Hover = brass underline that draws in from the left; on scroll, rules draw across and text fades up once. Nothing else moves.

### Components Notes

- Buttons: rectangular, 1px border. Primary = navy fill / ivory text (on navy: ivory fill / navy text). Secondary = text link with brass underline and arrow icon.
- Header: ivory, sticky, thin bottom rule; wordmark "Sterling & Co." in serif with "Est. 1998" small caps; "Book a consultation" button on the right.
- Footer: navy, three columns (office, links, contacts) + legal disclaimer in small muted text.
- Practice area cards: list rows with title, one-line summary and arrow, not a 3-card grid.
- Lawyer card: portrait 4:5, name in serif, role and languages in small caps.
- Review card: large serif quote mark in burgundy, quote in italic serif.
- Forms: underline-only inputs on ivory, labels above, brass focus line.
