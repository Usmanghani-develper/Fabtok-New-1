export const DEFAULT_ORIGIN = 'https://ffabtoknew-flame.vercel.app';

export const SITEMAP_PATHS = [
  { path: '/', lastmod: '2026-12-09', changefreq: 'weekly', priority: '1.0' },
  { path: '/about', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.8' },
  { path: '/blog', lastmod: '2026-12-09', changefreq: 'weekly', priority: '0.8' },
  { path: '/blog/research-tiktok-trends-usa', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/find-trending-tiktok-content-uk', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/research-tiktok-competitors-different-countries', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/discover-viral-tiktok-content-early', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/research-tiktok-niches-content-creation', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/how-american-tiktok-creators-find-ideas', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/research-international-tiktok-content-ideas', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/analyze-tiktok-trends-across-markets', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/why-content-creators-use-vpns-research', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/best-vpn-features-tiktok-creators', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/usa-vpn-android-content-creators', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/uk-vpn-android-content-creators', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/how-to-choose-vpn-content-research', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/free-vpn-vs-paid-vpn-content-creators', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/what-to-look-for-android-vpn', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/find-profitable-tiktok-niches-2026', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/find-tiktok-content-ideas-any-niche', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/analyze-successful-tiktok-creators', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/build-tiktok-content-research-strategy', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/identify-emerging-tiktok-trends', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/research-tiktok-hashtags-niche', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/how-to-set-up-vpn-android', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/connect-usa-vpn-server-android', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/connect-uk-vpn-server-android', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/common-vpn-problems-android-troubleshoot', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/getting-started-with-fabtok-vpn-on-android', lastmod: '2026-11-26', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.8' },
  { path: '/faq', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.8' },
  { path: '/install', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.8' },
  { path: '/privacy', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.5' },
  { path: '/terms', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.5' },
  { path: '/refund', lastmod: '2026-12-09', changefreq: 'monthly', priority: '0.5' },
];

/**
 * Resolve the request origin safely from forwarded or host headers.
 * @param {Record<string, string | string[] | undefined>} headers
 * @returns {string}
 */
export function resolveRequestOrigin(headers) {
  const rawForwardedHost = headers['x-forwarded-host'];
  const rawHost = Array.isArray(rawForwardedHost)
    ? rawForwardedHost[0]
    : rawForwardedHost || (Array.isArray(headers.host) ? headers.host[0] : headers.host);

  const hostCandidate = typeof rawHost === 'string' ? rawHost.split(',')[0].trim() : '';
  if (!hostCandidate || !/^[a-zA-Z0-9.-]+(:\d+)?$/.test(hostCandidate)) {
    return DEFAULT_ORIGIN;
  }

  const rawProto = headers['x-forwarded-proto'];
  const protoCandidate = (Array.isArray(rawProto) ? rawProto[0] : rawProto || '')
    .split(',')[0]
    .trim()
    .toLowerCase();

  const isLocal =
    hostCandidate.startsWith('localhost') || hostCandidate.startsWith('127.0.0.1');
  const proto =
    protoCandidate === 'http' || protoCandidate === 'https'
      ? protoCandidate
      : isLocal
        ? 'http'
        : 'https';

  return `${proto}://${hostCandidate}`;
}

/**
 * @param {string} str
 * @returns {string}
 */
function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Build valid Sitemaps 0.9 XML string for a given origin.
 * @param {string} origin
 * @returns {string}
 */
export function buildSitemapXml(origin) {
  const base = origin.replace(/\/+$/, '');
  const urls = SITEMAP_PATHS.map(
    (item) => `  <url>
    <loc>${escapeXml(`${base}${item.path}`)}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  ).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

/**
 * Build robots.txt content pointing to the matching sitemap origin.
 * @param {string} origin
 * @returns {string}
 */
export function buildRobotsTxt(origin) {
  const base = origin.replace(/\/+$/, '');
  return `User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`;
}
