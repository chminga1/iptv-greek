/**
 * ============================================================================
 *  LANGUAGES: every page exists as /en/... and /gr/...
 *
 *  Text is written in both languages, side by side: t('English', 'Ελληνικά').
 *  The URL uses "gr", but the language code for browsers and Google is "el"
 *  (the official code for Greek; "gr" is the country code).
 * ============================================================================
 */
export const languages = {
  en: { label: 'EN', name: 'English', htmlLang: 'en', ogLocale: 'en_US', dateLocale: 'en-US' },
  gr: { label: 'EL', name: 'Ελληνικά', htmlLang: 'el', ogLocale: 'el_GR', dateLocale: 'el-GR' },
} as const;

export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];
export const defaultLang: Lang = 'en';

/** getStaticPaths for every page under src/pages/[lang]. */
export const langPaths = () => langs.map((lang) => ({ params: { lang } }));

export type Translate = (en: string, gr: string) => string;
export const translator =
  (lang: Lang): Translate =>
  (en, gr) =>
    lang === 'gr' ? gr : en;

/** Adds the language to an internal path: '/pricing' -> '/gr/pricing'. */
export const localPath = (lang: Lang, path: string): string => `/${lang}${path === '/' ? '/' : path}`;

/** The same page in the other language: '/en/pricing' -> '/gr/pricing'. */
export const swapLang = (pathname: string, lang: Lang): string => pathname.replace(/^\/[^/]+/, `/${lang}`);

/** The language that is not the current one. With two languages, the toggle target. */
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'gr' : 'en');

/**
 * Language helpers for a page or component:
 *   const { lang, t, link } = useLang(Astro.url);
 */
export function useLang(url: URL) {
  const lang = langs.find((l) => url.pathname.split('/')[1] === l) ?? defaultLang;
  return { lang, t: translator(lang), link: (path: string) => localPath(lang, path) };
}
