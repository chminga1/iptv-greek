# Bilingual migration status

The site serves every page at `/en/...` and `/gr/...`. URL uses `gr`; the
language code for browsers and Google is `el` (`gr` is the country).

## Done

| Pass | What |
| --- | --- |
| 1 | Data layer: `getBusiness/getSite/getContent/getFaqs/getDeviceGuides(lang)` |
| 2 | Components: all read `useLang(Astro.url)`; no prop drilling |
| 3 | Routing: `src/pages/[lang]/`, `getStaticPaths = langPaths` |
| 4 | `LanguageSwitcher.astro` — header (inline) and drawer (stacked) |
| 5 | SEO: `lang` attribute, canonical, reciprocal hreflang + `x-default`, bilingual sitemap |
| 6 | Links: every internal link language-prefixed; production domain set |

Root `/` always redirects to `/en/` with a meta refresh. There is deliberately
no browser-language or Accept-Language detection and no stored preference: a
visitor from Greece and one from England get the same page, and `/gr/` is
reached by choosing it. The page is `noindex, follow` and lists both languages.

### Switcher rules

- Static pages map one-to-one: `/en/pricing` <-> `/gr/pricing`.
- An article route is only generated for a language that actually has the
  article, so no link can point at a missing page.
- Switching language on an article with no counterpart goes to that language's
  blog index instead of a 404.

## Remaining — pass 6: page body copy

The data layer, navigation, footer, plans, FAQs and device guides are
translated. **The body copy inside each page template is still English on
`/gr/`.** Each page already has `t` and `link` from `useLang`, so the work is
wrapping strings, file by file:

| Page | Approx. strings |
| --- | --- |
| `[lang]/index.astro` | ~60 |
| `[lang]/contact.astro` | ~50, including form labels and validation messages |
| `[lang]/features.astro` | ~40 |
| `[lang]/devices.astro` | ~25 |
| `[lang]/pricing.astro` | ~25 |
| `[lang]/about.astro` | ~30 |
| `[lang]/refund.astro` | ~25 |
| `[lang]/terms.astro`, `[lang]/privacy.astro` | ~60 — legal text, have it reviewed |
| `[lang]/faq.astro`, `[lang]/blog/*` | ~20 |

## Remaining — Greek articles

All three articles now exist in both languages, sharing one slug each. They were
produced as structural translations at the owner's request, so the Greek ones
target the same angles as the English rather than independent Greek keyword
research. New articles follow the two-version workflow in
`BLOG-WRITING-SEO-STRATEGY.md`.

## Compatibility shims

Removed. The data files export only the `getX(lang)` factories.
