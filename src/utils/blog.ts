import { getCollection, type CollectionEntry } from 'astro:content';
import { clusters, type PillarId } from '../data/pillars';
import { languages, type Lang } from '../i18n';

export type BlogPost = CollectionEntry<'blog'>;

/**
 * Articles live in src/content/blog/<lang>/<slug>.md, so a post id looks like
 * "en/why-iptv-buffers". The language is the folder; the slug is the rest, and
 * both languages share one slug so the switcher can pair them up.
 */
export function postLang(post: BlogPost): Lang {
  const [folder] = post.id.split('/');
  return folder === 'gr' ? 'gr' : 'en';
}

/** The article's slug, without its language folder. */
export function postSlug(post: BlogPost): string {
  const parts = post.id.split('/');
  return parts.length > 1 ? parts.slice(1).join('/') : post.id;
}

/** Published posts in one language, newest first. */
export async function getPublishedPosts(lang: Lang): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts
    .filter((p) => postLang(p) === lang)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Every published post, in every language. Used for routing and the sitemap. */
export async function getAllPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** True when the same slug is also published in the other language. */
export async function hasTranslation(slug: string, lang: Lang): Promise<boolean> {
  const posts = await getPublishedPosts(lang);
  return posts.some((p) => postSlug(p) === slug);
}

/** Estimated reading time in whole minutes (~220 words per minute). */
export function readingTime(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(languages[lang].dateLocale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/** Articles in one language that support a pillar page, newest first. */
export async function getPillarPosts(pillar: PillarId, lang: Lang): Promise<BlogPost[]> {
  const posts = await getPublishedPosts(lang);
  return posts.filter((p) => clusters[p.data.cluster].pillar === pillar);
}

/** "Keep reading": same cluster first, then the newest other articles. */
export function relatedPosts(post: BlogPost, all: BlogPost[], limit = 2): BlogPost[] {
  const others = all.filter((p) => p.id !== post.id);
  const same = others.filter((p) => p.data.cluster === post.data.cluster);
  const rest = others.filter((p) => p.data.cluster !== post.data.cluster);
  return [...same, ...rest].slice(0, limit);
}
