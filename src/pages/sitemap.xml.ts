import type { APIRoute } from 'astro';
import { getAllPublishedPosts, postLang, postSlug } from '../utils/blog';
import { langs, localPath } from '../i18n';

/**
 * ============================================================================
 *  SITEMAP
 *
 *  Built from the real routes, so it cannot drift from the site:
 *  static pages are listed below, articles come from the blog collection.
 *
 *  The absolute URLs come from `site` in astro.config.mjs. While that is still
 *  the placeholder domain, the sitemap is generated but points at the wrong
 *  host — set the real domain before submitting it anywhere.
 * ============================================================================
 */

/** Every page that is not generated from content, with its relative weight. */
const staticPages: { path: string; priority: number; changefreq: string }[] = [
  { path: '/', priority: 1.0, changefreq: 'weekly' },
  { path: '/pricing', priority: 0.9, changefreq: 'weekly' },
  { path: '/devices', priority: 0.8, changefreq: 'monthly' },
  { path: '/features', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog', priority: 0.7, changefreq: 'weekly' },
  { path: '/faq', priority: 0.7, changefreq: 'monthly' },
  { path: '/contact', priority: 0.7, changefreq: 'monthly' },
  { path: '/refund', priority: 0.5, changefreq: 'yearly' },
  { path: '/about', priority: 0.5, changefreq: 'yearly' },
  { path: '/terms', priority: 0.3, changefreq: 'yearly' },
  { path: '/privacy', priority: 0.3, changefreq: 'yearly' },
];

const escape = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const isoDate = (date: Date): string => date.toISOString().split('T')[0]!;

export const GET: APIRoute = async ({ site }) => {
  if (!site) {
    throw new Error('A `site` must be set in astro.config.mjs to build the sitemap.');
  }

  const posts = await getAllPublishedPosts();

  /** Newest article date, used as the last change of the blog index. */
  const newestPost = posts[0];
  const blogUpdated = newestPost ? (newestPost.data.updatedDate ?? newestPost.data.pubDate) : undefined;

  /* Every static page exists in every language; articles only in the language
     they were written in, so a URL here always resolves to a real page. */
  const entries = [
    ...langs.flatMap((lang) =>
      staticPages.map((page) => ({
        loc: new URL(localPath(lang, page.path), site).href,
        lastmod: page.path === '/blog' ? blogUpdated : undefined,
        changefreq: page.changefreq,
        priority: page.priority,
      }))
    ),
    ...posts.map((post) => ({
      loc: new URL(localPath(postLang(post), `/blog/${postSlug(post)}`), site).href,
      lastmod: post.data.updatedDate ?? post.data.pubDate,
      changefreq: 'monthly',
      priority: 0.6,
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map((entry) =>
    [
      '  <url>',
      `    <loc>${escape(entry.loc)}</loc>`,
      entry.lastmod ? `    <lastmod>${isoDate(entry.lastmod)}</lastmod>` : null,
      `    <changefreq>${entry.changefreq}</changefreq>`,
      `    <priority>${entry.priority.toFixed(1)}</priority>`,
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n')
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
