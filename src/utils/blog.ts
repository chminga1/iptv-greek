import { getCollection, type CollectionEntry } from 'astro:content';
import { clusters, type PillarId } from '../data/pillars';

export type BlogPost = CollectionEntry<'blog'>;

/** Published posts, newest first. */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Estimated reading time in whole minutes (~220 words per minute). */
export function readingTime(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

/** Articles that support a pillar page, newest first. */
export async function getPillarPosts(pillar: PillarId): Promise<BlogPost[]> {
  const posts = await getPublishedPosts();
  return posts.filter((p) => clusters[p.data.cluster].pillar === pillar);
}

/** "Keep reading": same cluster first, then the newest other articles. */
export function relatedPosts(post: BlogPost, all: BlogPost[], limit = 2): BlogPost[] {
  const others = all.filter((p) => p.id !== post.id);
  const same = others.filter((p) => p.data.cluster === post.data.cluster);
  const rest = others.filter((p) => p.data.cluster !== post.data.cluster);
  return [...same, ...rest].slice(0, limit);
}
