# CloughCDA (`cloughcda.github.io`) — Product Requirements Document (v1.0)

## 1. Product Identity & Core Objectives
- **Product Name:** CloughCDA
- **Tagline (EN):** Critical Discourse Analysis, decoded in 3 minutes.
- **Tagline (ID):** Analisis Wacana Kritis, dipahami dalam 3 menit.
- **Production URL:** https://cloughcda.github.io
- **GitHub Repository:** https://github.com/cloughcda/cloughcda.github.io
- **Primary Subject:** Norman Fairclough (Emeritus Professor of Linguistics, Lancaster University) and his Critical Discourse Analysis (CDA) methodology.
- **Target Audience:** General readers and Gen Z learners seeking practical, visual, plain-language explanations of CDA, alongside students and researchers who need accurate bibliographic links and copyable citations.
- **Technical Priority:** Maximum Technical & On-Page SEO across both English (default, unprefixed) and Bahasa Indonesia (static `/id/` routes).

### Verified Authoritative External References
- Wikipedia: https://en.wikipedia.org/wiki/Norman_Fairclough
- Goodreads: https://www.goodreads.com/author/list/345425.Norman_Fairclough
- Google Scholar: https://scholar.google.com/citations?user=v_YEleIAAAAJ&hl=en

## 2. Production Tech Stack (100% Free)
- **Framework:** Astro 5.x (Static output, strict TypeScript)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` + `@tailwindcss/typography`)
- **Sitemap:** `@astrojs/sitemap` with i18n locale mapping (`en` and `id`)
- **Static Search:** `pagefind` (`astro build && npx pagefind --site dist`)
- **Fonts:** Self-hosted `@fontsource/plus-jakarta-sans`, `@fontsource/inter`, `@fontsource/jetbrains-mono`
- **Hosting & CI/CD:** GitHub Pages + GitHub Actions (`.github/workflows/deploy.yml`)
- **Optional Analytics:** Cloudflare Web Analytics (`PUBLIC_CF_BEACON_TOKEN`) & Microsoft Clarity (`PUBLIC_CLARITY_ID`) injected only when defined.

## 3. Technical SEO & Bilingual Architecture
- **English Routes:** `/`, `/start-here/`, `/framework/`, `/fairclough/`, `/books/`, `/books/<slug>/`, `/case-studies/`, `/case-studies/<slug>/`, `/glossary/`, `/glossary/<slug>/`
- **Indonesian Routes:** `/id/`, `/id/start-here/`, `/id/framework/`, `/id/fairclough/`, `/id/books/`, `/id/books/<slug>/`, `/id/case-studies/`, `/id/case-studies/<slug>/`, `/id/glossary/`, `/id/glossary/<slug>/`
- **SEO Head:** `<html lang>`, unique 50–60 char title (`| CloughCDA`), 140–155 char description, self-referencing trailing-slash canonical, bidirectional `hreflang` (`en`, `id`, `x-default`), Open Graph (`1200x630` `/og-default.png`), Twitter Card.
- **Structured Data (JSON-LD):** `WebSite`, `Person` (with `sameAs`), `Book`, `Article`, `FAQPage`, `BreadcrumbList`.

## 4. Content Layer & Initial Seed Content (24 Bilingual Markdown Files)
- **Books (4 × 2 = 8):** `language-and-power`, `discourse-and-social-change`, `media-discourse`, `analysing-discourse`
- **Case Studies (2 × 2 = 4):** `passive-voice-news-headlines`, `corporate-apology-synthetic-personalisation`
- **Glossary (6 × 2 = 12):** `critical-discourse-analysis`, `three-dimensional-model`, `synthetic-personalisation`, `intertextuality`, `hegemony`, `technologisation-of-discourse`

## 5. Verification Gates
1. `npx astro check` exits with 0 errors.
2. `npm run build` generates `dist/sitemap-index.xml`, `dist/sitemap-0.xml` (with `xhtml:link` hreflang), `dist/robots.txt`, `dist/pagefind/pagefind.js`, and `dist/pagefind/pagefind-ui.js`.
3. Automated HTML SEO Audit confirms single `<h1>`, unique metadata, canonicals, bidirectional `hreflang`, valid JSON-LD, zero broken internal links, and all 3 `sameAs` URLs on EN and ID Fairclough pages.
4. Local preview smoke test confirms desktop + mobile layout, dark/light toggle, 3D CDA interactive tabs, EN ↔ ID switching, citation copy, and Pagefind `Ctrl+K` search.
