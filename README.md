# IPTV Website Template — Editorial Green

A light-first, editorial-luxury IPTV service website built with **Astro 7** and **Tailwind CSS 4**.

## Quick start

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check (astro check) + static build to dist/
npm run preview
```

## Rebranding

| What | Where |
| --- | --- |
| Business facts: catalogue size, trial, delivery, payment methods, renewal, guarantee, support hours, server facts | `src/data/business.ts` |
| Brand name, tagline, logo, contacts (email, WhatsApp, Telegram), plans, plan comparison, nav & footer links | `src/data/siteConfig.ts` |
| Production domain (canonical / OpenGraph URLs) | `astro.config.mjs` → `site` |
| Colours & fonts (design tokens) | `src/styles/global.css` → `@theme` |
| Pillar pages, article clusters and how they link | `src/data/pillars.ts` |
| FAQs (`pillarFaqs` per pillar page, `faqCategories` for `/faq`) | `src/data/faqs.ts` |
| Device setup guides (tabs, apps, 4 steps) | `src/data/devices.ts` |
| Features, channel categories, cable comparison | `src/data/content.ts` |
| Blog articles (Markdown) | `src/content/blog/*.md` |
| Favicon / social image | `public/favicon.svg`, `public/og-image.png` (1200×630) |

Pricing savings (`Save 56%`) and per-month prices are calculated automatically from `price` and `months`.

### Business facts

This is a template, so `src/data/business.ts` ships with unconfirmed facts left empty. An empty value hides that claim on every page, FAQ and footer. Fill in only what is true for the project, and never type these facts directly in a page.

### Contact form (unresolved in the template)

The form has no backend. While `siteConfig.forms.contactEndpoint` is empty, the form is hidden, the contact page shows working WhatsApp links instead, and every build prints a warning.
Set the endpoint to any URL that accepts a JSON `POST` and the form appears. Success is shown only when the endpoint confirms it.
The form pre-fills from `?plan=<plan-id>` and `?trial=1`.

### Before launch (each cloned project)

- [ ] `siteConfig.ts`: brand, WhatsApp number, plans and prices, email and Telegram (empty = hidden)
- [ ] `business.ts`: replace the sample catalogue numbers and fill in confirmed facts
- [ ] `content.ts`: replace the sample channel counts and cable comparison figures
- [ ] `devices.ts`: the Smart TV and MAG guides say your team loads the playlist or activates the box. Confirm or edit.
- [ ] Contact form: connect an endpoint and send a real test, or keep the WhatsApp links
- [ ] Terms and Privacy pages: create them, then add their URLs in the footer links
- [ ] Articles in `content/blog`: sample content, so rewrite them for the project
- [ ] `astro.config.mjs`: real domain. `public/og-image.png`: new image (its text is part of the picture)

### Blog posts

Front-matter schema (`src/content.config.ts`):

```yaml
title: 'Post title'
description: 'Summary used on cards and meta tags'
pubDate: 2026-11-18
cluster: 'devices-setup' # internal id from src/data/pillars.ts, never shown to visitors
featured: false          # optional
draft: false             # optional — drafts are excluded from the build
```

Reading time is estimated from the word count, and the table of contents is generated from `##` headings.

## Pillars and clusters

`src/data/pillars.ts` is the only file that defines the structure. Each cluster supports one pillar, and each article belongs to one cluster. Pages, article links and "Keep reading" follow from it automatically. Visitors only ever see one blog list, newest first.

In a cloned project:

- **Rename, add or remove a cluster:** edit `clusters`, then update `cluster:` in the affected articles. The build fails on any article left with an unknown id.
- **Move a cluster to another pillar:** change its `pillar` value.
- **Add a pillar:** add it to `pillars`, add its list to `pillarFaqs`, then use `<Accordion items={pillarFaqs.<id>} />` and `<PillarGuides pillar="<id>" />` on its page.
- **FAQs:** keep each question in one list only, so pages do not repeat each other.

## Structure

```
src/
  components/   Navbar, Footer, WhatsAppWidget, PricingCard/Grid, Accordion, BlogCard, CtaBanner, Icon…
  content/blog/ Markdown articles
  data/         siteConfig.ts + content data
  layouts/      BaseLayout.astro (SEO, OpenGraph, Twitter cards)
  pages/        index, features, pricing, devices, faq, contact, blog/, 404
  styles/       global.css (Tailwind theme + component classes)
```

Interactivity uses small vanilla TypeScript `<script>` blocks: mobile drawer, accordions, FAQ search, device tabs (deep-linkable, e.g. `/devices#fire-stick`), table-of-contents highlighting and the contact form.
