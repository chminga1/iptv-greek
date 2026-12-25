# Blog Writing & SEO Strategy

The mandatory standard for every blog article on this site. It replaces every earlier way of writing articles.

**Trigger:** the owner provides one main keyword.
**Result:** after the owner approves a report, two complete articles — English for `/en/blog/` and Greek for `/gr/blog/` — covering the same topic.

| Part | Contains | Changes when |
| --- | --- | --- |
| Workflow | The five steps, in order | The owner decides |
| Part A | Permanent writing rules | The owner decides |
| Part B | Project conventions: routes, file format, clusters, existing content | The code or content changes (last checked 23 December 2026) |
| Part C | Technical limits, and how to work within them | The code changes |
| Appendix | How the pillar and cluster wiring works in the code | The code changes |

If Part B no longer matches the code, follow the code and tell the owner.

> **This site is bilingual.** Every page exists at `/en/...` and `/gr/...`. One approved
> keyword produces **two articles**, English and Greek, sharing one slug. The Greek version
> is written for Greek readers and Greek search demand — adapted, not machine-translated.

---

# Workflow

## Step 1: Analyse

- Search intent (A2).
- Keyword opportunities (A3).
- Overlap with existing content (A4, B5).
- Correct existing cluster and its pillar page (A2, B3).
- Current topic opportunities, researched on the web (A4).

## Step 2: Send the pre-writing report

1. Search intent.
2. Main and secondary keywords.
3. Recommended existing cluster.
4. Relevant pillar page.
5. Existing articles, pages and FAQs that overlap.
6. Fresh opportunities found through research, with sources.
7. Proposed article angle.
8. Potential issues or missing information.

## Step 3: Wait for approval

**Do not write the article until the owner approves the report.**

## Step 4: Write

Deliver all of these together:

- The complete article, with internal links and its own FAQ section.
- SEO metadata (A10).
- Exactly 3 image suggestions (A9).
- Research sources (A8).

## Step 5: Validate

Check the article against the final checklist. If article files were added or changed, run `npm run build`. Report any issue.

---

# Part A: Permanent writing rules

## A1. Two complete versions

- Every approved keyword produces one English article **and** one Greek article.
- Both cover the same topic and search intent, with equivalent structure, depth and information.
- **3,000 to 4,500 words each**, counted separately: article text only, not front matter or metadata.
- Never add filler or repetition to reach the length.
- The Greek version is adapted, never a mechanical translation: titles, headings, examples and
  FAQs are optimised separately for Greek readers.
- Never change the topic when producing the second language.

## A2. Search intent and cluster

- Identify the real subject and search intent of the keyword: devices, setup, pricing, subscriptions, troubleshooting, streaming quality or another topic.
- Choose the most relevant of the three existing clusters (B3) by search intent, never because the keyword contains a related word.
- **If the keyword fits none of them, report it and wait for the owner's decision.** Never force a classification or create a cluster.

## A3. Keywords

Research:

- The main keyword, and the phrasing readers actually search for rather than the phrasing the business uses internally.
- Relevant secondary keywords, natural variations and synonyms.

Use them naturally:

- Main keyword in the title and in the introduction, preferably within the first 100 words.
- Relevant variations in H2 and H3 headings, where appropriate.
- Secondary keywords, synonyms and related terms throughout the text.

**Never use a fixed keyword-density percentage, and never stuff keywords.** Give search volumes only when they come from a real source.

## A4. Topic research and originality

Research on the web before writing:

- Look for current developments, technical changes, trending questions, fresh opportunities and real user problems.
- Call something a trend only when evidence supports it.

Then review the existing articles, pages and FAQs (B3, B5):

- Do not duplicate an article or compete with a page for the same search (keyword cannibalization).
- Find a distinct and useful angle.
- If the keyword is too broad or overlaps heavily with existing content, explain this in the report.

## A5. Structure

- One H1, which comes from the `title` field (B2).
- A useful introduction that directly answers the search intent.
- About 8 to 12 H2 sections when appropriate. The subject decides the final number.
- H3 subsections when they improve readability or explain something complex.
- Detailed explanations, practical examples and useful information.
- A logical conclusion.
- A dedicated FAQ section.

Avoid repetitive headings, and sections that explain the same thing in different words.

## A6. FAQ

- Review the existing FAQs on the website and in all published articles first (B5).
- Write questions specific to the new article.
- Never repeat a question already answered elsewhere, even with slightly different wording.
- If an existing article already answers a question, link to it naturally instead.

## A7. Internal links

- Link to the appropriate pillar page.
- Link to existing articles that are genuinely related, and to other pages when useful.
- Use natural, descriptive anchor text. Do not force or repeat links.
- Never invent a URL, and never link to a draft or a page that does not exist.

## A8. Accuracy and sources

- Use reliable sources for current and technical information, and verify facts before including them.
- Give a source for factual claims that need evidence.
- Separate confirmed information from estimates and opinions.
- Never invent prices, features, statistics, guarantees, payment methods, channel availability, broadcasting rights or other business claims. Check the confirmed business information first (B6).

## A9. Images

**Exactly 3 unique images per article.** Do not generate images: the owner does that.

**The first of the three is the cover**: it goes in the `cover` front-matter field, not in the body, and the site shows it on the article card and at the top of the article. The other two sit in the body at their placements.

**Both languages share the same three image files**, at the same placements. Only `coverAlt` and the Markdown alt text change with the language, so avoid readable text inside the picture.

Each of the 3 suggestions contains:

1. One detailed, ready-to-use image-generation prompt.
2. One `.webp` filename, in Latin letters.
3. ALT text.
4. One recommended placement.

Rules:

- Images must fit the surrounding content. Avoid logos, trademarks and watermarks.
- Add the Markdown image to the article only once the file exists in `public/` (C1).

```text
Image 1 of 3
Prompt:
Filename: example-name.webp
ALT:
Placement: after the section about ...
```

## A10. SEO metadata

Provide, written naturally:

- SEO Title
- Meta Description
- URL Slug
- Main Keyword
- Secondary Keywords
- Search Intent
- Content Cluster
- Related Pillar Page

---

# Part B: Project conventions

These describe how the website works. Follow them as they are: writing an article never changes routes, clusters, components or configuration.

## B1. Routes

| | English | Greek |
| --- | --- | --- |
| URL prefix | `/en/` | `/gr/` |
| Language code for Google | `en` | `el` |
| Article file | `src/content/blog/en/<slug>.md` | `src/content/blog/gr/<slug>.md` |
| Article URL | `/en/blog/<slug>` | `/gr/blog/<slug>` |

**Both versions share one file name**, which is how the language switcher pairs them. The URL
segment is `gr`; the hreflang code is `el` (`gr` is the country). Languages are defined in
`src/i18n.ts`.

Linkable pages, in both languages: `/`, `/features`, `/pricing`, `/devices`, `/faq`,
`/contact`, `/blog`, `/about`, `/terms`, `/refund`, `/privacy`.
Device tabs: `/devices#smart-tv`, `#fire-stick`, `#mobile`, `#computer`, `#mag-apple-tv`.
FAQ anchors: `/pricing#faq`, `/devices#faq`.

Every page listed above exists in both languages. Never link to a path without its language prefix: `/pricing` is a dead URL, `/en/pricing` and `/gr/pricing` are real.

## B2. Article file format

The fields are defined in `src/content.config.ts`:

```yaml
---
title: 'Article title'
description: 'Meta description'
pubDate: 2026-12-20
updatedDate: 2026-12-22    # optional
cluster: 'devices-setup'   # id from B3
cover: '/images/blog/my-picture.webp'   # first of the 3 images (A9); same file in both languages
coverAlt: 'What the cover shows'        # in THIS file's language; required whenever cover is set
author: 'IPTV Greek Team'  # optional; this is already the default
featured: false            # optional
draft: false               # optional; true keeps the article off the site
---
```

- **`title` is both the H1 and the SEO title.** Never write a `#` heading in the body. Start with the introduction, then use `##`.
- The site adds ` · IPTV Greek` to the SEO title, which is 13 characters. Keep `title` near 50 characters or less so search results are less likely to cut it.
- **`description` is the meta description and also appears on the page**, under the H1 and on the blog cards. Aim for about 150 characters.
- **The file name is the slug.** Use Latin letters, lowercase, with hyphens.
- **Article images live in `public/images/blog/`** and are referenced root-relative, e.g. `/images/blog/name.webp`. Never write the cover into the body as well — the page already renders it.
- Do not write a table of contents. The page builds it from the `##` headings, so keep them short and clear.
- Do not write these in the body, because the page adds them: the closing link to the pillar page, the free trial box and "Keep reading". The closing pillar link does not replace a natural link inside the text.
- Write the FAQ as the last `##` section, after the conclusion, with each question as `###`. Articles have no FAQ field and no FAQ structured data.
- Reading time is estimated from the word count at ~220 words per minute. It is not a field.

## B3. Pillars and clusters

**These three clusters are fixed.** Do not create, rename, remove or modify them. They are defined only in `src/data/pillars.ts`, and the build fails on an unknown id.

| Cluster id | What belongs here | Pillar page |
| --- | --- | --- |
| `devices-setup` | Installing and using the service on a device or player app | `/devices` |
| `choosing-buying` | Comparing providers and plans before buying | `/pricing` |
| `quality-troubleshooting` | Picture quality, internet speed, buffering and other fixes | `/` (home) |

Some subjects have no clear cluster, for example channels and sport, legality, or watching Greek TV abroad. Follow the rule in A2.

Clusters are internal. Never show their names to visitors.

Main pages already own these searches, so articles must target something more specific:

| Page | Owns |
| --- | --- |
| Home | IPTV Greek / Greek IPTV |
| `/features` | IPTV Greek features |
| `/pricing` | IPTV Greek plans and prices |
| `/devices` | IPTV Greek devices and setup |
| `/faq` | IPTV Greek FAQ |
| `/contact` | IPTV Greek trial and contact |

## B4. Internal link format

- **Always write the language in the path.** English articles link only to `/en/...`;
  Greek articles link only to `/gr/...`.
- `[plans and prices](/en/pricing)` · `[πακέτα και τιμές](/gr/pricing)`.
- Link to the home page as `/en/` or `/gr/`, never `/`.
- Markdown links are **not** converted between languages. A wrong prefix stays wrong and will 404.
- Link to an article only if it exists in that language and is not a draft.

## B5. Content that already exists

Always check both folders for newer articles. On 23 December 2026 the three articles below exist **in both languages**, sharing one slug each.

They are below the 3,000-word floor in A1 — treat their research, structure and FAQs as the standard, but not their length. The Greek versions were produced as structural translations of the English, so they target the same angles rather than independent Greek keyword research; a future pass may re-optimise them. Check them for overlap, and do not rewrite or delete them unless the owner asks.

| Slug (same file in `en/` and `gr/`) | Cluster | Words (EN/GR) | Already covers |
| --- | --- | --- | --- |
| `which-iptv-player-app-to-use` | `devices-setup` | 2,328 / 2,254 | What a player app does, device-by-device choice, TiviMate, Smarters, IBO Player, VLC, EPG handling, paid vs free tiers, setup mistakes, when the app is not the cause |
| `iptv-vs-cable-cost` | `choosing-buying` | 1,830 / 1,757 | Reading your own bill, equipment and add-on costs, cost per channel watched, fair vs unfair comparisons, where traditional TV wins, what switching involves |
| `why-iptv-buffers-during-live-sport` | `quality-troubleshooting` | 2,065 / 2,031 | Why live sport is hardest, what the timing of a fault tells you, Wi-Fi vs wired, speed testing properly, ISP peak management, what to send support |

The 21 existing FAQ questions are in `src/data/faqs.ts`. Do not repeat any of them:

- **Home** (`pillarFaqs.home`): receiving login details, trying before paying, what is needed to start, 4K content.
- **Pricing** (`pillarFaqs.pricing`): plan length, payment, money-back guarantee (confirmed: 7-day refund), automatic renewal, upgrades and extra devices.
- **Devices** (`pillarFaqs.devices`): supported devices, recommended player app, watching on several devices, setup help.
- **FAQ page** (`faqCategories`): contacting support, reporting a problem, "invalid login", Xtream Codes or M3U, empty TV guide, internet speed, buffering, VPN.

Check the FAQ section of every published article too.

## B6. Facts about the service

- Take plans and prices from `src/data/siteConfig.ts`, and other business facts from `src/data/business.ts`. Never use a figure from memory.
- An empty value (`null` or `[]`) means **not confirmed**. Do not state it in an article. Currently empty: trial length, delivery time and channel, payment methods, renewal policy, plan change policy, guarantee, support hours, response time and server facts.
- The catalogue numbers in `business.ts` are **confirmed**: 45,000+ live channels, 75,000+ movies and series, 7 days of catch-up, 90+ countries. Use these exact figures; never a number from memory.
- Do not claim that the service carries a named channel, competition or broadcasting right unless the owner has confirmed it.

---

# Part C: Technical limits

Work within these limits. Do not change the code to remove them unless the owner asks.

| # | Limit | How to work with it |
| --- | --- | --- |
| C1 | Images are plain files in `public/images/blog/`; there is no build-time image optimisation for them. | Size and compress before saving: 16:9, about 1600px wide. Add Markdown for a body image only once the file exists. |
| C2 | The `title` field is both the H1 and the SEO title. | Write one title that works as both. |
| C3 | There are no fields for keywords, search intent or pillar page. The pillar follows from the cluster. | Deliver these with the article, not in the file. |
| C4 | Articles have no FAQ structured data. | Write the FAQ as plain `##` / `###` Markdown. |

---

# Appendix: how the pillar and cluster wiring works

Audited against the code on 21 December 2026. Nothing here needs to be configured per article: naming the cluster in the front matter is the only input.

**One source of truth.** `src/data/pillars.ts` exports `pillars` (3) and `clusters` (3). Every cluster names exactly one pillar. `clusterIds` is derived from that object.

**The build enforces it.** `src/content.config.ts` types the front-matter field as `z.enum(clusterIds)`, so an article with an unknown cluster fails `astro check` rather than publishing wrong.

**Three links are then generated** by `src/utils/blog.ts`:

| Direction | Function | Where it shows |
| --- | --- | --- |
| pillar → articles | `getPillarPosts(pillar)` | the guides list on a pillar page |
| article → pillar | `pillarOf(cluster)` | the closing link at the end of an article |
| article → articles | `relatedPosts(post, all)` | "Keep reading", same cluster first, then newest |

**Where each one renders:**

- `src/components/PillarGuides.astro` calls `getPillarPosts()` and shows up to 4 articles. It is used on `/devices` (`pillar="devices"`) and `/pricing` (`pillar="pricing"`).
- The **home pillar has no `PillarGuides` block.** Instead `src/pages/index.astro` calls `getPillarPosts('home')` and mixes those articles with the newest others into the three-card "Guides & Streaming Tips" section. The effect is the same; the component differs.
- `src/pages/blog/[slug].astro` calls `pillarOf(cluster)` for the closing link and `relatedPosts()` for "Keep reading".
- Drafts are filtered out at the source, in `getPublishedPosts()`, so a draft never appears in any of the three.

**Visitors only ever see one blog list**, newest first, at `/blog`. Clusters are never printed on a page.

**To change the structure** (owner's decision, not a writer's): edit `clusters` in `pillars.ts`, then update `cluster:` in every affected article. To add a pillar, add it to `pillars`, add its list to `pillarFaqs` in `faqs.ts`, then place `<Accordion items={pillarFaqs.<id>} />` and `<PillarGuides pillar="<id>" />` on that page.

---

# Final checklist

**Before writing**

- [ ] Report with all 8 points sent, and approved by the owner
- [ ] One of the three existing clusters fits the search intent
- [ ] No overlap with an existing article, page or FAQ

**Each version**

- [ ] 3,000 to 4,500 words, without filler
- [ ] Main keyword in the title and introduction, natural everywhere else
- [ ] No `#` heading and no table of contents in the body
- [ ] Introduction answers the search intent
- [ ] Logical conclusion, followed by a FAQ with no repeated questions
- [ ] Every linked page exists and is not a draft
- [ ] Facts verified, sources given, no unconfirmed business claims
- [ ] All 8 metadata items delivered
- [ ] Exactly 3 image suggestions, each with one prompt, one filename, ALT text and one placement
- [ ] `npm run build` passes

**Both versions together**

- [ ] Same file name, same cluster, same three images at the same placements
- [ ] Same topic and search intent; equivalent depth
- [ ] Greek reads as original Greek, not as a translation
- [ ] English links use `/en/`, Greek links use `/gr/`, and every linked page exists
