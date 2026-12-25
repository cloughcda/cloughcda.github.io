# CloughCDA (`cloughcda.github.io`)

**Critical Discourse Analysis, decoded in 3 minutes.** / **Analisis Wacana Kritis, dipahami dalam 3 menit.**

An independent, bilingual (English + Bahasa Indonesia), SEO-optimized static knowledge hub dedicated to **Norman Fairclough** and **Critical Discourse Analysis (CDA)**. Built with Astro 5, Tailwind CSS v4, `@astrojs/sitemap`, self-hosted Fontsource typography, and Pagefind static search—hosted 100% free on GitHub Pages.

## Tech Stack

- **Framework:** Astro 5 (static output, strict TypeScript)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` + `@tailwindcss/typography`)
- **Search:** Pagefind (`astro build && npx pagefind --site dist`)
- **Sitemap & i18n:** Static bilingual routing (`/` for English, `/id/` for Bahasa Indonesia) with bidirectional `hreflang` alternates (`en`, `id`, `x-default`)
- **Fonts:** Self-hosted `@fontsource/plus-jakarta-sans`, `@fontsource/inter`, `@fontsource/jetbrains-mono`
- **Deployment:** Automated GitHub Pages CI/CD via `.github/workflows/deploy.yml`

## Local Development

```bash
npm install
npm run dev       # Local dev server (Pagefind requires a production build first)
npm run check     # Run Astro + TypeScript strict checks
npm run build     # Build static HTML + generate Pagefind search index
npm run preview   # Preview production build with Pagefind Ctrl+K search enabled
```

## Adding New Content (Markdown Collections)

All content collections are validated strictly via Zod in `src/content.config.ts`. To keep full EN ↔ ID parity and automatic language switching, always add matching files in both `en/` and `id/` with the exact same `translationKey`.

### 1. Add a New Case Study
Create two files:
- `src/content/case-studies/en/<slug>.md`
- `src/content/case-studies/id/<slug>.md`

Required frontmatter fields:
```yaml
---
title: "Case Study Title"
lang: en # or id
translationKey: your-shared-key
slugId: your-slug
description: "140-155 character SEO summary (max 160 chars)."
pubDate: 2026-12-25
updatedDate: 2026-12-25
readTimeMinutes: 5
category: Media # Media | Corporate PR | Social Media | Politics
tldr:
  - "Takeaway 1"
  - "Takeaway 2"
  - "Takeaway 3"
layerSummary:
  text: "Layer 1 (Text) highlight"
  discursive: "Layer 2 (Discursive Practice) highlight"
  social: "Layer 3 (Social Practice) highlight"
faqs:
  - question: "Question 1?"
    answer: "Answer 1."
  - question: "Question 2?"
    answer: "Answer 2."
  - question: "Question 3?"
    answer: "Answer 3."
featured: true
---
```

### 2. Add a New Book Guide
Create matching EN and ID files in `src/content/books/{en,id}/<slug>.md` with `title`, `lang`, `translationKey`, `slugId`, `year`, `description`, `readTimeMinutes`, `tldr` (3 items), `keyConcepts`, `goodreadsUrl`, `scholarUrl`, `citationApa`, `citationMla`, and `featured`.

### 3. Add a New Glossary Term
Create matching EN and ID files in `src/content/glossary/{en,id}/<slug>.md` with `term`, `lang`, `translationKey`, `slugId`, `description`, `oneLiner` (under 25 words), `everydayExample`, `academicNote`, and `relatedTerms` (array of valid glossary `slugId`s).

## GitHub Pages Deployment & Optional Analytics

Every push to `main` triggers `.github/workflows/deploy.yml`, which runs `npm run build` (Astro static build + Pagefind indexing) and deploys `dist/` to `https://cloughcda.github.io`.

To activate optional free analytics, add either repository variable under **Settings → Secrets and variables → Actions → Variables**:
- `PUBLIC_CF_BEACON_TOKEN` (Cloudflare Web Analytics)
- `PUBLIC_CLARITY_ID` (Microsoft Clarity)

When unset, zero analytics scripts are rendered.
