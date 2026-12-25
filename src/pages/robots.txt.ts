import type { APIRoute } from 'astro';

/** robots.txt, pointing crawlers at the sitemap on the configured domain. */
export const GET: APIRoute = ({ site }) => {
  const sitemap = site ? new URL('/sitemap.xml', site).href : '/sitemap.xml';

  return new Response(
    `User-agent: *
Allow: /

Sitemap: ${sitemap}
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  );
};
