import { buildRobotsTxt, resolveRequestOrigin } from './_sitemapData.js';

/**
 * @param {import('node:http').IncomingMessage} req
 * @param {import('node:http').ServerResponse} res
 */
export default function handler(req, res) {
  const origin = resolveRequestOrigin(req.headers || {});
  const txt = buildRobotsTxt(origin);

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400');
  res.end(txt);
}
